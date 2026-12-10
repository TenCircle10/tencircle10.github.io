/* 访问统计密文解锁：PBKDF2-HMAC-SHA256 派生密钥 + AES-256-GCM 解密。
   与 tools/encrypt_stats.js 的参数严格对应（salt 16B / nonce 12B / 200000 轮）。
   密码只在本次解密的内存里用，不请求任何接口、不写 localStorage/cookie。
   渲染逻辑在 render.js，解锁后的页面与本地解密脚本共用同一套图表。 */
(function () {
  var form = document.getElementById("stats-unlock");
  var pass = document.getElementById("stats-pass");
  var msg = document.getElementById("stats-msg");
  var view = document.getElementById("stats-view");
  if (!form || !pass || !msg || !view) return;

  function b64ToBytes(s) {
    var bin = atob(s.trim());
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  /* 解锁前就展示数据源 / 更新频率等说明（不含任何统计数字） */
  if (window.StatsReport) {
    StatsReport.renderMeta(StatsReport.META, null, null);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var pwd = pass.value;
    if (!pwd) { msg.textContent = "请输入密码"; return; }
    msg.textContent = "解密中…";

    fetch("/assets/stats/vault.enc?t=" + Date.now(), { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (v) {
        if (!v || !v.ct) throw new Error("no-vault");
        if (!v.salt || !v.nonce) throw new Error("bad-vault");
        return crypto.subtle.importKey(
          "raw",
          new TextEncoder().encode(pwd),
          "PBKDF2",
          false,
          ["deriveKey"]
        ).then(function (baseKey) {
          return crypto.subtle.deriveKey(
            { name: "PBKDF2", salt: b64ToBytes(v.salt), iterations: v.iter || 200000, hash: "SHA-256" },
            baseKey,
            { name: "AES-GCM", length: 256 },
            false,
            ["decrypt"]
          );
        }).then(function (key) {
          return crypto.subtle.decrypt(
            { name: "AES-GCM", iv: b64ToBytes(v.nonce) },
            key,
            b64ToBytes(v.ct)
          );
        });
      })
      .then(function (plain) {
        var data = JSON.parse(new TextDecoder().decode(plain));
        if (!window.StatsReport) throw new Error("no-renderer");
        StatsReport.render(data);
        form.hidden = true;
        msg.textContent = "";
        view.hidden = false;
        pass.value = "";   // 用完即清，不留明文在输入框
      })
      .catch(function (err) {
        msg.textContent = (err && err.message === "no-vault")
          ? "报表尚未生成，请稍后再试。"
          : "密码错误，或报表文件损坏。";
        pass.value = "";
      });
  });
})();
