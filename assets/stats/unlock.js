/* 访问统计解锁页：PBKDF2-HMAC-SHA256 派生密钥 + AES-256-GCM 解密。
   与 tools/encrypt_stats.js 的参数严格对应（salt 16B / nonce 12B / 200000 轮）。
   密码只在本页内存里用，不请求任何接口、不写 localStorage/cookie。
   解锁页只负责解密；成功后用 postMessage 把明文交给显示页 /stats/view/ 渲染。
   显示页是独立网址，布局与登录态彻底分离，也绕开旧 CSS 缓存。 */
(function () {
  var form = document.getElementById("stats-unlock");
  var pass = document.getElementById("stats-pass");
  var msg = document.getElementById("stats-msg");
  if (!form || !pass || !msg) return;

  var VIEW_PATH = "/stats/view/";
  var viewWin = null;      // 显示页窗口引用
  var pending = null;      // 已解密、待投递的数据
  var viewReady = false;   // 显示页脚本是否已就绪
  var targetOrigin = window.location.origin;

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

  /* 开窗必须在 submit 的同步阶段完成（用户手势内），否则会被弹窗拦截。
     用固定窗口名复用同一标签，密码错误重试时不会开出一串标签页。 */
  function openView() {
    if (viewWin && !viewWin.closed) { viewWin.focus(); return true; }
    viewWin = window.open(VIEW_PATH, "stats-view");
    return !!viewWin;
  }

  /* 只接收同源、由本页打开的窗口发来的就绪信号 */
  window.addEventListener("message", function (e) {
    if (e.origin !== targetOrigin) return;
    if (e.source !== viewWin) return;
    if (e.data && e.data.type === "stats-ready") {
      viewReady = true;
      sendData();
    }
  });

  function sendData() {
    if (!pending || !viewReady || !viewWin || viewWin.closed) return;
    viewWin.postMessage({ type: "stats-data", data: pending }, targetOrigin);
    pending = null;
    msg.textContent = "已在新标签页打开报表。";
  }

  function notifyError(text) {
    if (viewWin && !viewWin.closed) {
      try { viewWin.postMessage({ type: "stats-error", message: text }, targetOrigin); } catch (e) {}
    }
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var pwd = pass.value;
    if (!pwd) { msg.textContent = "请输入密码"; return; }

    /* 同步开窗：晚于这一步（进入异步回调）就会被判定为非用户触发而拦截 */
    if (!openView()) { msg.textContent = "浏览器拦截了弹窗，请允许本站弹出窗口后重试。"; return; }
    pending = null;
    viewReady = false;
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
        pending = JSON.parse(new TextDecoder().decode(plain));
        /* 显示页未必已就绪；它发来 stats-ready 时 sendData() 会补投 */
        sendData();
        form.hidden = true;
        pass.value = "";   // 用完即清，不留明文
      })
      .catch(function (err) {
        var text = (err && err.message === "no-vault")
          ? "报表尚未生成，请稍后再试。"
          : "密码错误，或报表文件损坏。";
        msg.textContent = text;
        notifyError(text);
        pass.value = "";
      });
  });
})();
