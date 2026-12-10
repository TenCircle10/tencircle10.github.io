/* 把访问统计明文打包加密成 assets/stats/vault.enc。
 *
 * 密码来自环境变量 PASSWORD（GitHub Actions Repository secrets），
 * 只用于加密；密文提交到公开仓库，访客在 /stats/ 输入同一密码，
 * 由浏览器 Web Crypto 在本机解密，密码不发送到任何服务器。
 *
 * 明文 stats/YYYY-MM-DD.md、assets/stats/history.json 不入库（见 .gitignore），
 * assets/stats/today.json 是首页「今日访客」公开小字，仍保留明文。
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
const ASSET_DIR = path.join(ROOT, "assets", "stats");
const VAULT = path.join(ASSET_DIR, "vault.enc");
const ITERATIONS = 200000;

// 报表元数据：数据源、统计口径、更新频率等「 fundamental 信息」随密文一起打包，
// 由 unlock.js 在统计页展示。与 assets/stats/unlock.js 里的 META 默认值保持一致。
const META = {
  source: "Cloudflare Web Analytics",
  host: "tencircle10.github.io",
  interval: "UTC 自然日 00:00–24:00，按页面加载事件统计",
  schedule: "每天北京时间 11:00 主触发、11:17 错峰补漏，统计前一天；\n也支持在 Actions 页面手动补跑某天",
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

function loadDays() {
  let days = [];
  const hp = path.join(ASSET_DIR, "history.json");
  if (fs.existsSync(hp)) {
    try {
      days = JSON.parse(fs.readFileSync(hp, "utf8")).days || [];
    } catch (e) {
      days = [];   // 文件坏了就当空表，不让一次失败卡住整套流程
    }
  }
  for (const d of days) {
    d.report_html = "";
    const mp = path.join(STATS_DIR, (d.date || "") + ".md");
    if (fs.existsSync(mp)) {
      d.report_html = mdToHtml(fs.readFileSync(mp, "utf8"));
    }
  }
  return days;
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
    days: loadDays(),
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
