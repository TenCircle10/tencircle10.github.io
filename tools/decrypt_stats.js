/* 在**本机**解密 assets/stats/vault.enc，生成可双击打开的离线日报 HTML。
 *
 * 与 tools/encrypt_stats.js / assets/stats/unlock.js 参数严格对齐：
 *   PBKDF2-HMAC-SHA256 / 200000 轮 / salt 16B → AES-256-GCM / nonce 12B / tag 16B。
 * 密码从环境变量 PASSWORD 读取，通常由仓库根目录的 view-stats-report.bat
 * 双击后用不回显的方式传入；脚本本身不联网、不上传任何内容。
 *
 * 用法：PASSWORD='你的密码' node tools/decrypt_stats.js
 * 产物：stats-local-report.html（明文，已加入 .gitignore，绝不入库）。
 */
"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.resolve(__dirname, "..");
const VAULT = path.join(ROOT, "assets", "stats", "vault.enc");
const OUT = path.join(ROOT, "stats-local-report.html");

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[c]);
}

function main() {
  const pwd = process.env.PASSWORD || "";
  if (!pwd) {
    console.error("PASSWORD 为空，未生成日报。");
    process.exit(2);
  }
  if (!fs.existsSync(VAULT)) {
    console.error("找不到密文：" + VAULT);
    process.exit(3);
  }

  const vault = JSON.parse(fs.readFileSync(VAULT, "utf8"));
  if (!vault.ct || !vault.salt || !vault.nonce) {
    console.error("密文文件结构不完整。");
    process.exit(4);
  }

  const salt = Buffer.from(vault.salt, "base64");
  const nonce = Buffer.from(vault.nonce, "base64");
  const packed = Buffer.from(vault.ct, "base64");
  if (packed.length < 16) {
    console.error("密文长度异常。");
    process.exit(4);
  }
  const tag = packed.subarray(packed.length - 16);   // Web Crypto 把 GCM tag 拼在尾部
  const enc = packed.subarray(0, packed.length - 16);

  let key;
  try {
    key = crypto.pbkdf2Sync(
      Buffer.from(pwd, "utf8"), salt, vault.iter || 200000, 32, "sha256"
    );
  } catch (err) {
    console.error("密钥派生失败：" + err.message);
    process.exit(5);
  }

  let plain;
  try {
    const decipher = crypto.createDecipheriv("aes-256-gcm", key, nonce);
    decipher.setAuthTag(tag);
    plain = Buffer.concat([decipher.update(enc), decipher.final()]);
  } catch (err) {
    console.error("解密失败：密码错误，或密文文件损坏。");
    process.exit(6);
  }

  let data;
  try {
    data = JSON.parse(plain.toString("utf8"));
  } catch (err) {
    console.error("解密结果不是有效的报表数据。");
    process.exit(7);
  }

  const days = (data.days || []).slice().sort((a, b) =>
    String(a.date).localeCompare(String(b.date)));
  const latest = days.length ? days[days.length - 1].date : "report";

  // 内嵌 JSON 时把 < 转义，避免日报正文里的 </script> 提前闭合脚本标签
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  const html = [
    "<!DOCTYPE html>",
    '<html lang="zh-CN"><head><meta charset="UTF-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    "<title>站点访问日报 · " + esc(latest) + "</title>",
    '<link rel="stylesheet" href="assets/stats/stats.css">',
    "</head>",
    '<body style="margin:0;padding:24px 16px;background:var(--stats-card);' +
      'color:var(--stats-text);font-family:system-ui,-apple-system,Segoe UI,sans-serif">',
    '<div class="stats-shell">',
    '<div id="stats-meta"></div>',
    '<div id="stats-view"></div>',
    "</div>",
    '<script src="assets/stats/render.js"></script>',
    "<script>StatsReport.render(" + json + ', { local: true });</script>',
    "</body></html>",
  ].join("\n");

  fs.writeFileSync(OUT, html, "utf8");
  console.log("已生成 " + path.relative(ROOT, OUT));
  console.log("共 " + days.length + " 天日报，最新 " + latest + "，双击 HTML 即可离线查看。");
}

main();
