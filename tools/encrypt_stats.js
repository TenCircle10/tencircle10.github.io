/* 把访问统计明文打包加密成 assets/stats/vault.enc。
 *
 * 密码来自环境变量 PASSWORD（GitHub Actions Repository secrets），
 * 只用于加密；密文提交到公开仓库，访客在 /stats/ 输入同一密码，
 * 由浏览器 Web Crypto 在本机解密，密码不发送到任何服务器。
 *
 * 明文 stats/YYYY-MM-DD.md、assets/stats/history.json 不入库（见 .gitignore），
 * assets/stats/today.json 是首页「今日访客」公开小字，仍保留明文。
 *
 * 历史不能靠 history.json 跨 runner 累积：Actions 每次都是全新 checkout，
 * 那个文件根本不存在。唯一跟着仓库走的是上一版 vault.enc，所以打包前先
 * 解密旧密文、与本次新日志按日期合并，再重新加密（90 天滚动）。
 *
 * 用 Node 内置 crypto（无第三方依赖），与浏览器 Web Crypto 严格对齐：
 *   PBKDF2-HMAC-SHA256 / 200000 轮 / salt 16B → AES-256-GCM / nonce 12B。
 *
 * 用法：
 *   PASSWORD='你的密码' node tools/encrypt_stats.js
 */
"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.resolve(__dirname, "..");
const STATS_DIR = path.join(ROOT, "stats");
// Hugo 迁移后静态资源统一在 static/assets/，前台 /assets/stats/vault.enc 由这里产出
const ASSET_DIR = path.join(ROOT, "static", "assets", "stats");
const VAULT = path.join(ASSET_DIR, "vault.enc");
const ITERATIONS = 200000;

// 报表元数据：数据源、统计口径、更新频率等「 fundamental 信息」随密文一起打包，
// 由 unlock.js 在统计页展示。与 assets/stats/unlock.js 里的 META 默认值保持一致。
const META = {
  source: "Cloudflare Web Analytics",
  host: "tencircle10.github.io",
  interval: "北京时间自然日 00:00–次日 00:00（UTC+8），按页面加载事件统计",
  schedule: "每天北京时间 01:23 / 02:47 / 09:37 / 17:41 四个点尝试，统计前一天；\n已生成当天则自动跳过，也支持在 Actions 页面手动补跑某天",
  retention: "CF 原始明细约 7 天后被采样；本地密文保留最近 90 天汇总与日报",
  uv: "该数据集不提供 uniq 聚合，独立访客数显示为「—」"
};

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[c]);
}

function inline(s) {
  // 转义后把 `code` 还原成 <code>，报表正文里主要是路径。
  const parts = esc(s).split("`");
  for (let k = 1; k < parts.length; k += 2) {
    parts[k] = "<code>" + parts[k] + "</code>";
  }
  return parts.join("");
}

function mdToHtml(md) {
  // 报表 MD 是固定结构（标题/表格/引用/列表/段落），够用的子集转换。
  const lines = md.split(/\r?\n/);
  const out = [];
  let i = 0;
  // 跳过开头的 YAML front matter（--- 包裹的 layout/title/permalink 等配置）。
  // 这些是 Jekyll 用的元数据，不是报表正文，渲染出来就是「看到原数据」。
  if (lines[0] && lines[0].trim() === "---") {
    i = 1;
    while (i < lines.length && lines[i].trim() !== "---") i++;
    if (i < lines.length) i++;   // 越过收尾的 ---
  }
  while (i < lines.length) {
    const line = lines[i].replace(/\s+$/, "");
    if (!line) { i++; continue; }
    if (line.startsWith("|")) {
      const tbl = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        tbl.push(lines[i].trim());
        i++;
      }
      if (tbl.length < 3) continue;
      const head = tbl[0].slice(1, -1).split("|").map((c) => c.trim());
      out.push("<table><thead><tr>" + head.map((c) => "<th>" + inline(c) + "</th>").join("") + "</tr></thead><tbody>");
      for (const r of tbl.slice(2)) {   // 第 2 行是 |---| 分隔线
        const cells = r.slice(1, -1).split("|").map((c) => c.trim());
        out.push("<tr>" + cells.map((c) => "<td>" + inline(c) + "</td>").join("") + "</tr>");
      }
      out.push("</tbody></table>");
      continue;
    }
    if (line.startsWith("## ")) out.push("<h3>" + inline(line.slice(3)) + "</h3>");
    else if (line.startsWith("# ")) out.push("<h2>" + inline(line.slice(2)) + "</h2>");
    else if (line.startsWith("> ")) out.push("<blockquote>" + inline(line.slice(2)) + "</blockquote>");
    else if (line.startsWith("- ")) out.push("<p class='stats-list'>• " + inline(line.slice(2)) + "</p>");
    else out.push("<p>" + inline(line) + "</p>");
    i++;
  }
  return out.join("");
}

const HISTORY_KEEP = 90;   // 与 tools/daily_report.py 的 HISTORY_KEEP 保持一致

// 上一版密文是跨 Actions runner 唯一的历史载体：history.json 明文不入库，
// 每次 runner 都是全新 checkout，只有 vault.enc 会随仓库一起被拉下来。
// 解密失败（首次运行 / 改过密码 / 文件损坏）就当空表，不让一次失败卡住流程。
function decryptPrevious(pwd) {
  if (!fs.existsSync(VAULT)) return [];
  try {
    const v = JSON.parse(fs.readFileSync(VAULT, "utf8"));
    if (v.v !== 1 || !v.ct || !v.salt || !v.nonce) return [];
    const key = crypto.pbkdf2Sync(
      Buffer.from(pwd, "utf8"), Buffer.from(v.salt, "base64"),
      Number(v.iter) || ITERATIONS, 32, "sha256"
    );
    const all = Buffer.from(v.ct, "base64");
    const body = all.subarray(0, all.length - 16);
    const tag = all.subarray(all.length - 16);   // tag 拼在密文尾部，与浏览器端一致
    const decipher = crypto.createDecipheriv(
      "aes-256-gcm", key, Buffer.from(v.nonce, "base64")
    );
    decipher.setAuthTag(tag);
    const raw = Buffer.concat([decipher.update(body), decipher.final()]);
    const old = JSON.parse(raw.toString("utf8"));
    return Array.isArray(old.days) ? old.days : [];
  } catch (e) {
    console.warn("读取上一版密文失败，本次从空历史开始：" + e.message);
    return [];
  }
}

function loadDays(pwd) {
  // 本次 runner 新生成的明文日报（stats/ 与 history.json 都只在本机 / runner 内）
  let fresh = [];
  const hp = path.join(ASSET_DIR, "history.json");
  if (fs.existsSync(hp)) {
    try {
      fresh = JSON.parse(fs.readFileSync(hp, "utf8")).days || [];
    } catch (e) {
      fresh = [];   // 文件坏了就当空表
    }
  }
  for (const d of fresh) {
    d.report_html = "";
    const mp = path.join(STATS_DIR, (d.date || "") + ".md");
    if (fs.existsSync(mp)) {
      d.report_html = mdToHtml(fs.readFileSync(mp, "utf8"));
    }
  }

  // 历史从上一版密文取；同日期用本次数据覆盖（手动补跑某天也走这条路）。
  // 旧日报的 report_html 已在密文里，不需要再读 stats/*.md。
  const byDate = new Map();
  for (const d of decryptPrevious(pwd)) {
    if (d && d.date) byDate.set(d.date, d);
  }
  for (const d of fresh) {
    if (d && d.date) byDate.set(d.date, d);
  }
  return Array.from(byDate.values())
    .sort((a, b) => String(b.date).localeCompare(String(a.date)))
    .slice(0, HISTORY_KEEP);
}

function main() {
  const pwd = process.env.PASSWORD || "";
  if (!pwd) {
    console.error("缺少 PASSWORD（GitHub Actions secrets），跳过加密");
    process.exit(2);
  }

  const salt = crypto.randomBytes(16);
  const nonce = crypto.randomBytes(12);
  const key = crypto.pbkdf2Sync(Buffer.from(pwd, "utf8"), salt, ITERATIONS, 32, "sha256");

  const payload = {
    generated: new Date().toISOString().replace(/\.\d{3}Z$/, "Z"),
    meta: META,
    days: loadDays(pwd),
  };
  const raw = Buffer.from(JSON.stringify(payload), "utf8");

  const cipher = crypto.createCipheriv("aes-256-gcm", key, nonce);
  const enc = Buffer.concat([cipher.update(raw), cipher.final()]);
  const ct = Buffer.concat([enc, cipher.getAuthTag()]);   // Web Crypto 要求 tag 拼在密文尾部

  const vault = {
    v: 1,
    iter: ITERATIONS,
    salt: salt.toString("base64"),
    nonce: nonce.toString("base64"),
    ct: ct.toString("base64"),
  };
  fs.writeFileSync(VAULT, JSON.stringify(vault) + "\n", "utf8");
  console.log(`已生成 ${path.relative(ROOT, VAULT)}（${payload.days.length} 天，密文 ${ct.length} 字节）`);
}

main();
