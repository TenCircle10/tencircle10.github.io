/* 导航页索引渲染：读取 sync_notes.py 生成的 notes-index.json，
   按 data-kind 过滤并替换容器内的静态回退条目。只做文本转义，不改写原文。 */
(function () {
  var box = document.getElementById("notesIndex");
  if (!box) return;
  var kind = box.getAttribute("data-kind");
  if (!kind) return;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // 摘要里的行内公式不交给 MathJax，转成等宽 code，避免 $ 符号裸露或渲染崩坏
  function summaryHtml(s) {
    return esc(s).replace(/\$([^$]+)\$/g, function (_, m) {
      return "<code>" + m + "</code>";
    });
  }

  function render(entries) {
    var list = entries.filter(function (e) { return e.kind === kind; });
    if (!list.length) return;
    var h = "";
    list.forEach(function (e, i) {
      h += '<article class="entry-card" style="--i:' + i + '">';
      h += '<div class="entry-head"><a class="entry-title" href="' + esc(e.url) + '">' +
        esc(e.title) + "</a>";
      h += '<span class="entry-meta">约 ' + esc(e.words) + " 字 · 约 " + esc(e.minutes) + " 分钟</span></div>";
      if (e.summary) {
        h += '<p class="entry-summary">' + summaryHtml(e.summary) + "</p>";
      }
      if (e.headings && e.headings.length) {
        h += '<div class="entry-headings"><span class="entry-headings-label">章节</span><ul>';
        e.headings.forEach(function (t) {
          h += "<li>" + esc(t) + "</li>";
        });
        h += "</ul></div>";
      }
      h += "</article>";
    });
    box.innerHTML = h;
  }

  // 线上用根路径；本地预览时回退到相对路径
  fetch("/assets/data/notes-index.json", { cache: "no-store" })
    .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
    .catch(function () { return fetch("../assets/data/notes-index.json").then(function (r) { return r.json(); }); })
    .then(render)
    .catch(function () { /* 保留静态回退条目 */ });
})();
