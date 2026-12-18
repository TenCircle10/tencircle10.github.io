/* 报表显示页：接收解锁页 /stats/ 经 postMessage 传来的明文数据并渲染。
   安全约束：只接受同源消息、且来自本页 opener 的消息；数据不落盘，
   刷新即失效。显示页不含任何解密逻辑与密码。 */
(function () {
  var wait = document.getElementById("stats-wait");
  var waitMsg = document.getElementById("stats-wait-msg");
  var meta = document.getElementById("stats-meta");
  var view = document.getElementById("stats-view");
  if (!wait || !waitMsg || !meta || !view) return;

  var targetOrigin = window.location.origin;
  var readySent = false;

  function signalReady() {
    if (readySent || !window.opener) return;
    /*  opener 已关闭、或跨源打开时，postMessage 可能抛错，忽略即可 */
    try { window.opener.postMessage({ type: "stats-ready" }, targetOrigin); } catch (e) {}
    readySent = true;
  }

  window.addEventListener("message", function (e) {
    if (e.origin !== targetOrigin) return;
    if (e.source !== window.opener) return;
    var d = e.data;
    if (!d) return;
    if (d.type === "stats-error") {
      waitMsg.textContent = d.message || "解锁失败，请返回解锁页重试。";
      return;
    }
    if (d.type !== "stats-data" || !d.data) return;
    if (!window.StatsReport) {
      waitMsg.textContent = "渲染脚本未加载，请刷新重试。";
      return;
    }
    /* 渲染报表：render.js 只按传入数据画图，不碰密码与密文 */
    StatsReport.render(d.data);
    meta.hidden = false;
    view.hidden = false;
    wait.hidden = true;
    signalReady();
  });

  /* 本页脚本已就位，通知解锁页可以投递数据了 */
  signalReady();

  /* 一段时间仍没收到数据，给出明确提示，避免停在「正在接收…」 */
  setTimeout(function () {
    if (!view.hidden) return;
    waitMsg.textContent = "等待解锁页传入数据…若刚才是从解锁页打开的，请切回该标签确认是否拦截了弹窗。";
  }, 4000);
})();
