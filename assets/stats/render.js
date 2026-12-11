/* 统计报表渲染层：解锁后的浏览器与本地解密脚本共用同一套逻辑。
   暴露 window.StatsReport，页面里调用 render(data)；不依赖任何第三方库。
   图表是内联 SVG，导出的离线 HTML 里原样保留。 */
(function () {
  var META = {
    source: "Cloudflare Web Analytics",
    host: "tencircle10.github.io",
    interval: "北京时间自然日 00:00–次日 00:00（UTC+8），按页面加载事件统计",
    schedule: "每天北京时间 01:00 主触发、01:17 错峰补漏，统计北京时间前一天；\n也支持在 Actions 页面手动补跑某天",
    retention: "CF 原始明细约 7 天后被采样；本地密文保留最近 90 天汇总与日报",
    uv: "该数据集不提供 uniq 聚合，独立访客数显示为「—」"
  };

  var SERIES = [
    "var(--stats-s1)", "var(--stats-s2)", "var(--stats-s3)",
    "var(--stats-s4)", "var(--stats-s5)", "var(--stats-s6)"
  ];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function dash(v) { return v == null || v === "" ? "—" : String(v); }
  function shortDate(s) { return s ? String(s).slice(5) : ""; }
  function int(v) { var n = parseInt(v, 10); return isFinite(n) ? n : 0; }

  function fmtTime(iso) {
    if (!iso) return "—";
    var d = new Date(iso);
    if (isNaN(d.getTime())) return esc(iso);
    return esc(d.toLocaleString("zh-CN", { timeZone: "Asia/Shanghai", hour12: false })) +
      "（北京时间）";
  }

  function metaItem(label, value) {
    return '<div class="stats-meta-item"><span class="stats-meta-label">' + esc(label) +
      '</span><span class="stats-meta-value">' + value + "</span></div>";
  }

  function renderMeta(m, data, days) {
    var box = document.getElementById("stats-meta");
    if (!box) return;
    m = m || META;
    var h = "";
    h += metaItem("数据源", esc(m.source || META.source));
    h += metaItem("统计主机", "<code>" + esc(m.host || META.host) + "</code>");
    h += metaItem("统计口径", esc(m.interval || META.interval));
    h += metaItem("更新频率", esc(m.schedule || META.schedule).replace(/\n/g, "<br>"));
    h += metaItem("数据留存", esc(m.retention || META.retention));
    h += metaItem("UV 说明", esc(m.uv || META.uv));

    if (data && days && days.length) {
      h += metaItem("数据区间", esc(days[0].date) + " — " + esc(days[days.length - 1].date));
      h += metaItem("覆盖天数", esc(days.length) + " 天");
      h += metaItem("报表打包于", fmtTime(data.generated));
    }
    box.innerHTML = h;
  }

  /* 日报 MD 由 encrypt_stats.js 转成固定结构的 HTML，这里只取各维度表格。
     不依赖新密文里的结构化字段：旧 vault.enc 也能画出同样的图。 */
  function parseReport(html) {
    var out = { pages: [], countries: [], referrers: [], devices: [], perf: [] };
    if (!html || !window.DOMParser) return out;
    var doc = new DOMParser().parseFromString(html, "text/html");
    var heads = doc.querySelectorAll("h3");
    for (var i = 0; i < heads.length; i++) {
      var title = heads[i].textContent || "";
      var key = null;
      if (title.indexOf("逐页") >= 0) key = "pages";
      else if (title.indexOf("国家") >= 0) key = "countries";
      else if (title.indexOf("来源") >= 0) key = "referrers";
      else if (title.indexOf("设备") >= 0) key = "devices";
      else if (title.indexOf("性能") >= 0) key = "perf";
      if (!key) continue;

      var table = heads[i].nextElementSibling;
      while (table && table.tagName !== "TABLE") table = table.nextElementSibling;
      if (!table) continue;

      var trs = table.querySelectorAll("tr");
      for (var j = 1; j < trs.length; j++) {
        var tds = trs[j].querySelectorAll("td");
        if (tds.length < 2) continue;
        var label = (tds[0].textContent || "").trim();
        var raw = (tds[1].textContent || "").trim();
        if (!label || label.indexOf("无数据") >= 0 || raw.indexOf("—") >= 0) continue;
        var m = /\d+/.exec(raw.replace(/,/g, ""));
        if (!m) continue;
        out[key].push({ label: label, count: parseInt(m[0], 10) });
      }
    }
    return out;
  }

  /* ---------- SVG 图表 ---------- */

  function trendSvg(days) {
    if (!days.length) return '<p class="stats-empty">暂无趋势数据</p>';
    var W = 720, H = 220, PL = 42, PR = 14, PT = 18, PB = 30;
    var iw = W - PL - PR, ih = H - PT - PB;
    var n = days.length;
    var max = 0;
    days.forEach(function (d) { max = Math.max(max, int(d.pv)); });
    if (max <= 0) max = 1;

    function x(i) { return PL + (n === 1 ? iw / 2 : i * iw / (n - 1)); }
    function y(v) { return PT + ih - (v / max) * ih; }

    var grid = "";
    [0, 0.5, 1].forEach(function (f) {
      var gy = PT + ih * (1 - f);
      grid += '<line class="stats-svg-grid" x1="' + PL + '" y1="' + gy + '" x2="' +
        (W - PR) + '" y2="' + gy + '"></line>' +
        '<text class="stats-svg-axis" x="' + (PL - 8) + '" y="' + (gy + 4) +
        '" text-anchor="end">' + Math.round(max * f) + "</text>";
    });

    var pts = days.map(function (d, i) { return x(i) + "," + y(int(d.pv)); });
    var area = "M " + PL + " " + (PT + ih) + " L " + pts.join(" L ") +
      " L " + x(n - 1) + " " + (PT + ih) + " Z";
    var dots = days.map(function (d, i) {
      var last = i === n - 1;
      return '<circle cx="' + x(i) + '" cy="' + y(int(d.pv)) + '" r="' +
        (last ? 4.5 : 3) + '" style="fill:var(--stats-accent);stroke:var(--stats-card)" stroke-width="' +
        (last ? 2 : 1) + '"><title>' + esc(d.date) + " · PV " + esc(d.pv) + "</title></circle>";
    }).join("");

    var step = Math.ceil(n / 6);
    var labels = days.map(function (d, i) {
      if (i % step !== 0 && i !== n - 1) return "";
      return '<text class="stats-svg-axis" x="' + x(i) + '" y="' + (H - 8) +
        '" text-anchor="middle">' + esc(shortDate(d.date)) + "</text>";
    }).join("");

    return '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="每日浏览量趋势">' +
      '<defs><linearGradient id="statsTrendFill" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" style="stop-color:var(--stats-accent);stop-opacity:.28"></stop>' +
      '<stop offset="100%" style="stop-color:var(--stats-accent);stop-opacity:0"></stop>' +
      "</linearGradient></defs>" + grid +
      '<path d="' + area + '" style="fill:url(#statsTrendFill)"></path>' +
      '<path d="M ' + pts.join(" L ") +
      '" style="fill:none;stroke:var(--stats-accent);stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round"></path>' +
      dots + labels + "</svg>";
  }

  function barSvg(rows, limit) {
    rows = (rows || []).slice(0, limit || 8);
    if (!rows.length) return '<p class="stats-empty">暂无明细数据</p>';
    var W = 720, rowH = 38, PT = 6, labelW = 200, valueW = 64;
    var barW = W - labelW - valueW - 16;
    var H = rows.length * rowH + PT * 2;
    var max = 0;
    rows.forEach(function (r) { max = Math.max(max, int(r.count)); });
    if (max <= 0) max = 1;

    var out = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="分布条形图">';
    rows.forEach(function (r, i) {
      var y = PT + i * rowH;
      var w = Math.max(2, int(r.count) / max * barW);
      var label = String(r.label || "");
      var short = label.length > 12 ? label.slice(0, 11) + "…" : label;
      out += '<text class="stats-svg-label" x="0" y="' + (y + 24) + '"><title>' +
        esc(label) + "</title>" + esc(short) + "</text>" +
        '<rect class="stats-bar-track" x="' + labelW + '" y="' + (y + 9) +
        '" width="' + barW + '" height="20" rx="5"></rect>' +
        '<rect x="' + labelW + '" y="' + (y + 9) + '" width="' + w +
        '" height="20" rx="5" style="fill:' + SERIES[i % SERIES.length] + '"><title>' +
        esc(label) + " · " + esc(r.count) + "</title></rect>" +
        '<text class="stats-svg-value" x="' + (W - 2) + '" y="' + (y + 24) +
        '" text-anchor="end">' + esc(r.count) + "</text>";
    });
    return out + "</svg>";
  }

  function donutBlock(rows) {
    rows = rows || [];
    var total = 0;
    rows.forEach(function (r) { total += int(r.count); });
    if (!total) return '<p class="stats-empty">暂无明细数据</p>';

    var R = 52, C = 2 * Math.PI * R, off = 0, circles = "";
    rows.forEach(function (r, i) {
      var v = int(r.count), len = v / total * C;
      circles += '<circle cx="70" cy="70" r="' + R + '" fill="none" stroke-width="18" ' +
        'style="stroke:' + SERIES[i % SERIES.length] + '" stroke-dasharray="' + len + " " +
        (C - len) + '" stroke-dashoffset="' + (-off) +
        '" transform="rotate(-90 70 70)"><title>' + esc(r.label) + " · " + v +
        "</title></circle>";
      off += len;
    });

    var legend = rows.map(function (r, i) {
      var v = int(r.count);
      return '<span class="stats-legend-item"><i style="background:' +
        SERIES[i % SERIES.length] + '"></i>' + esc(r.label) + " <b>" + v +
        "</b> <small>" + (v / total * 100).toFixed(1) + "%</small></span>";
    }).join("");

    return '<div class="stats-donut-wrap"><svg class="stats-donut" viewBox="0 0 140 140" ' +
      'role="img" aria-label="设备类型占比">' + circles +
      '<text class="stats-donut-total" x="70" y="67" text-anchor="middle">' + total + "</text>" +
      '<text class="stats-donut-cap" x="70" y="85" text-anchor="middle">浏览量</text>' +
      "</svg><div class=\"stats-legend\">" + legend + "</div></div>";
  }

  function perfBlock(rows) {
    rows = rows || [];
    if (!rows.length) return '<p class="stats-empty">暂无性能数据</p>';
    var max = 0;
    rows.forEach(function (r) { max = Math.max(max, int(r.count)); });
    if (max <= 0) max = 1;
    return '<div class="stats-perf">' + rows.map(function (r, i) {
      return '<div class="stats-perf-row"><span>' + esc(r.label) +
        '</span><div class="stats-progress"><span style="width:' +
        Math.round(int(r.count) / max * 100) + "%;background:" +
        SERIES[i % SERIES.length] + '"></span></div><b>' + esc(r.count) + " ms</b></div>";
    }).join("") + "</div>";
  }

  /* 面板一律用 <div> 而非 <section>：主题 _sass 里有元素选择器
     `section { width:650px; float:right; ... }`（>960px 生效），
     用 <section> 会被命中，桌面端面板全部右浮动互相重叠。 */
  function panel(title, sub, body) {
    return '<div class="stats-panel"><div class="stats-panel__head"><h3 class="stats-panel__title">' +
      esc(title) + (sub ? '<span class="stats-panel__sub">' + esc(sub) + "</span>" : "") +
      "</h3></div>" + body + "</div>";
  }

  function dayTable(days) {
    var rows = days.slice(-14).reverse();
    if (!rows.length) return '<p class="stats-empty">暂无数据</p>';
    var h = '<table class="stats-table"><thead><tr><th>日期</th><th class="num">浏览量</th>' +
      '<th class="num">独立访客</th><th class="num">页面数</th></tr></thead><tbody>';
    rows.forEach(function (d) {
      h += "<tr><td>" + esc(d.date) + '</td><td class="num">' + esc(d.pv) +
        '</td><td class="num">' + dash(d.uv) + '</td><td class="num">' +
        esc(d.pages) + "</td></tr>";
    });
    return '<div class="stats-table-wrap">' + h + "</tbody></table></div>";
  }

  function reports(days) {
    var list = days.slice().reverse();
    if (!list.length) return '<p class="stats-empty">暂无报告</p>';
    return list.map(function (d) {
      return '<details class="stats-report"><summary><span>' + esc(d.date) +
        "</span><span>PV " + esc(d.pv) + (d.uv == null ? "" : " · UV " + esc(d.uv)) +
        '</span></summary><div class="stats-report__body">' +
        (d.report_html || '<p class="stats-empty">（当天无明细）</p>') +
        "</div></details>";
    }).join("");
  }

  /* ---------- 导出离线日报 ---------- */

  function exportHtml(data, days) {
    var view = document.getElementById("stats-view");
    var meta = document.getElementById("stats-meta");
    var css = "";
    function build() {
      var body = '<div class="stats-shell">' + (meta ? meta.innerHTML : "") +
        (view ? view.innerHTML : "") + "</div>";
      var day = days && days.length ? days[days.length - 1].date : "report";
      var html = "<!DOCTYPE html>\n<html lang=\"zh-CN\"><head><meta charset=\"UTF-8\">" +
        '<meta name="viewport" content="width=device-width, initial-scale=1">' +
        "<title>站点访问日报 · " + esc(day) + "</title><style>" + css +
        "\n.stats-seg,.stats-actions{display:none!important}</style></head>" +
        '<body style="margin:0;padding:24px 16px;background:var(--stats-card);color:var(--stats-text);' +
        'font-family:system-ui,-apple-system,Segoe UI,sans-serif">' + body + "</body></html>";
      var blob = new Blob([html], { type: "text/html;charset=utf-8" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "stats-report-" + day + ".html";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    }
    // 同源拉取样式内嵌进去；失败也照常导出，只是样式会退化
    if (window.fetch) {
      fetch("/assets/stats/stats.css?t=" + Date.now(), { cache: "no-store" })
        .then(function (r) { return r.ok ? r.text() : ""; })
        .then(function (t) { css = t; build(); }, build);
    } else {
      build();
    }
  }

  function render(data, opts) {
    var view = (opts && opts.view) || document.getElementById("stats-view");
    if (!view) return;
    var local = !!(opts && opts.local);
    var days = (data.days || []).slice().sort(function (a, b) {
      return String(a.date).localeCompare(String(b.date));
    });
    var total = 0, peak = null;
    days.forEach(function (d) {
      total += int(d.pv);
      if (!peak || int(d.pv) > int(peak.pv)) peak = d;
    });
    var latest = days[days.length - 1];
    var dim = parseReport(latest && latest.report_html);
    var h = "";

    if (!local) {
      h += '<div class="stats-actions"><button type="button" class="stats-export" ' +
        'id="stats-export">下载本地日报（HTML）</button>' +
        '<span class="stats-actions__hint">保存后双击即可离线查看，无需密码</span></div>';
    }

    /* 概览数字 */
    h += '<div class="stats-kpis">';
    function kpi(value, label, hint) {
      return '<div class="stats-kpi"><span class="stats-kpi__value">' + value +
        '</span><span class="stats-kpi__label">' + esc(label) + "</span>" +
        (hint ? '<span class="stats-kpi__hint">' + esc(hint) + "</span>" : "") + "</div>";
    }
    h += kpi(esc(total), "累计浏览量", "全部日报合计");
    h += kpi(days.length ? esc(Math.round(total / days.length)) : "0", "日均浏览量", "按已归档天数");
    h += kpi(peak ? esc(peak.pv) : "0", "最高单日", peak ? esc(peak.date) : "—");
    h += kpi(latest ? esc(latest.pv) : "0", "最新一日浏览", latest ? esc(latest.date) : "—");
    h += kpi(esc(days.length), "归档天数", days.length ? esc(days[0].date) + " 起" : "—");
    var uvDay = null;
    days.forEach(function (d) { if (d.uv != null && !uvDay) uvDay = d; });
    if (uvDay) h += kpi(esc(uvDay.uv), "独立访客", esc(uvDay.date) + " · 该口径部分日期可用");
    h += "</div>";

    /* 趋势：按钮切换 7 / 14 / 30 天 */
    h += '<div class="stats-panel"><div class="stats-panel__head">' +
      '<h3 class="stats-panel__title">访问趋势<span class="stats-panel__sub">页面浏览量（PV）</span></h3>' +
      '<div class="stats-seg" id="stats-trend-seg">' +
      '<button type="button" data-days="7">7 天</button>' +
      '<button type="button" data-days="14">14 天</button>' +
      '<button type="button" data-days="30">30 天</button>' +
      "</div></div>" +
      '<div id="stats-trend-chart" class="stats-chart"></div></div>';

    h += '<div class="stats-grid">';
    h += panel("设备构成", latest ? "截至 " + latest.date : "", donutBlock(dim.devices));
    h += panel("流量来源", latest ? "截至 " + latest.date : "", barSvg(dim.referrers, 8));
    h += "</div>";

    h += '<div class="stats-grid">';
    h += panel("热门页面", "Top 8", barSvg(dim.pages, 8));
    h += panel("国家 / 地区", "Top 8", barSvg(dim.countries, 8));
    h += "</div>";

    h += panel("加载性能", latest ? "截至 " + latest.date : "", perfBlock(dim.perf));
    h += panel("每日明细", "最近 14 天", dayTable(days));
    h += '<div class="stats-panel"><div class="stats-panel__head">' +
      '<h3 class="stats-panel__title">全部日报<span class="stats-panel__sub">点击展开逐页明细</span></h3>' +
      "</div>" + reports(days) + "</div>";

    h += '<p class="stats-footer">数据源 Cloudflare Web Analytics · 报表打包于 ' +
      fmtTime(data.generated) + " · 密码不落盘，刷新需重新输入</p>";
    view.innerHTML = h;

    function drawTrend(n) {
      var box = document.getElementById("stats-trend-chart");
      if (!box) return;
      box.innerHTML = trendSvg(days.slice(-n));
      var seg = document.getElementById("stats-trend-seg");
      if (!seg) return;
      var bs = seg.querySelectorAll("button");
      for (var i = 0; i < bs.length; i++) {
        bs[i].classList.toggle("is-active", int(bs[i].getAttribute("data-days")) === n);
      }
    }
    drawTrend(14);
    view.addEventListener("click", function (e) {
      var b = e.target && e.target.closest ? e.target.closest("button[data-days]") : null;
      if (b) { drawTrend(int(b.getAttribute("data-days")) || 14); return; }
      var x = e.target && e.target.closest ? e.target.closest("#stats-export") : null;
      if (x) exportHtml(data, days);
    });

    renderMeta(data.meta, data, days);
  }

  window.StatsReport = {
    render: render,
    renderMeta: renderMeta,
    META: META
  };
})();
