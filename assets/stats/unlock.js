/* 访问统计密文解锁：PBKDF2-HMAC-SHA256 派生密钥 + AES-256-GCM 解密。
   与 tools/encrypt_stats.py 的参数严格对应（salt 16B / nonce 12B / 200000 轮）。
   密码只在本次解密的内存里用，不请求任何接口、不写 localStorage/cookie。 */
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

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function render(data) {
    var days = data.days || [];
    var h = "";

    h += "<h2>最近 7 天</h2>";
    h += "<table><thead><tr><th>日期</th><th>浏览量（PV）</th><th>独立访客（UV）</th><th>被访问页面数</th></tr></thead><tbody>";
    var recent = days.slice(0, 7);
    if (recent.length) {
      recent.forEach(function (d) {
        var uv = d.uv == null ? "—" : esc(d.uv);
        h += "<tr><td>" + esc(d.date) + "</td><td>" + esc(d.pv) + "</td><td>" + uv +
             "</td><td>" + esc(d.pages) + "</td></tr>";
      });
    } else {
      h += "<tr><td colspan='4'>（暂无数据）</td></tr>";
    }
    h += "</tbody></table>";

    h += "<h2>全部日报</h2>";
    if (days.length) {
      days.forEach(function (d) {
        h += "<details style='margin:10px 0'><summary>" + esc(d.date) + " · PV " +
             esc(d.pv) + " · UV " + (d.uv == null ? "—" : esc(d.uv)) + "</summary>" +
             (d.report_html || "<p>（当天无明细）</p>") + "</details>";
      });
    } else {
      h += "<p>（暂无报告）</p>";
    }

    if (data.generated) {
      h += "<p><small>报表打包于 " + esc(data.generated) + "（UTC）</small></p>";
    }
    view.innerHTML = h;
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
        render(data);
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
