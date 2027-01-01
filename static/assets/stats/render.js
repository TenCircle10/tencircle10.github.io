/* 统计报表渲染层：解锁后的浏览器与本地解密脚本共用同一套逻辑。
   暴露 window.StatsReport，页面里调用 render(data)；不依赖任何第三方库。
   图表是内联 SVG，导出的离线 HTML 里原样保留。 */
(function () {
  var META = {
    source: "Cloudflare Web Analytics",
    host: "tencircle10.github.io",
    interval: "北京时间自然日 00:00–次日 00:00（UTC+8），按页面加载事件统计",
    schedule: "每天北京时间 01:23 / 02:47 / 09:37 / 17:41 四个点尝试，统计前一天；\n已生成当天则自动跳过，也支持在 Actions 页面手动补跑某天",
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

  /* ---------- 周期聚合：按周 / 月 / 年 / 全部汇总 ---------- */

  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  /* 只取日期字符串的年月日部分，用 UTC getter，避免本地时区把日期挪一天。 */
  function isoWeekKey(s) {
    var d = new Date(String(s).slice(0, 10) + "T00:00:00Z");
    if (isNaN(d.getTime())) return String(s).slice(0, 10);
    var t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
    var day = t.getUTCDay() || 7;                    // 周一=1 … 周日=7
    t.setUTCDate(t.getUTCDate() + 4 - day);          // 移到本周四，ISO 周归属稳定
    var yearStart = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
    var week = Math.ceil((((t - yearStart) / 86400000) + 1) / 7);
    return t.getUTCFullYear() + "-W" + pad2(week);
  }

  function periodKey(s, gran) {
    var d = String(s).slice(0, 10);
    if (gran === "year") return d.slice(0, 4) + " 年";
    if (gran === "month") return d.slice(0, 7);
    if (gran === "week") return isoWeekKey(d);
    return "全部";
  }

  var AGG_DIMS = ["pages", "referrers", "countries", "devices"];

  /* 把每日数据按周期分组：PV/页面数直接求和，维度明细按 label 累加。
     性能(perf)是毫秒数、不可相加，故不纳入聚合。 */
  function aggregateBy(days, gran) {
    var groups = {};
    days.forEach(function (d) {
      var key = periodKey(d.date, gran);
      var g = groups[key];
      if (!g) {
        g = groups[key] = { key: key, n: 0, pv: 0, pages: 0,
          dims: { pages: {}, referrers: {}, countries: {}, devices: {} }, withReport: 0 };
      }
      g.n++;
      g.pv += int(d.pv);
      g.pages += int(d.pages);
      var dim = parseReport(d.report_html);
      var has = false;
      AGG_DIMS.forEach(function (k) {
        (dim[k] || []).forEach(function (r) {
          g.dims[k][r.label] = (g.dims[k][r.label] || 0) + int(r.count);
          if (int(r.count)) has = true;
        });
      });
      if (has) g.withReport++;
    });
    var list = Object.keys(groups).sort().map(function (k) {
      var g = groups[k];
      g.rows = {};
      AGG_DIMS.forEach(function (k2) {
        g.rows[k2] = Object.keys(g.dims[k2]).map(function (l) {
          return { label: l, count: g.dims[k2][l] };
        }).sort(function (a, b) { return b.count - a.count; });
      });
      g.avg = g.n ? Math.round(g.pv / g.n) : 0;
      return g;
    });
    return list;
  }

  function aggregateTable(groups) {
    if (!groups.length) return '<p class="stats-empty">暂无数据</p>';
    var h = '<div class="stats-table-wrap"><table class="stats-table"><thead><tr>' +
      "<th>周期</th><th class=\"num\">天数</th><th class=\"num\">浏览量</th>" +
      '<th class="num">日均</th><th class="num">页面数</th></tr></thead><tbody>';
    groups.forEach(function (g) {
      h += "<tr><td>" + esc(g.key) + '</td><td class="num">' + g.n +
        '</td><td class="num">' + g.pv + '</td><td class="num">' + g.avg +
        '</td><td class="num">' + g.pages + "</td></tr>";
    });
    return h + "</tbody></table></div>";
  }

  /* ---------- SVG 图表 ---------- */

  function trendSvg(days, full) {
    if (!days.length) return '<p class="stats-empty">暂无趋势数据</p>';
    var W = 720, H = 280, PL = 46, PR = 16, PT = 44, PB = 34;
    var iw = W - PL - PR, ih = H - PT - PB;
    var n = days.length;
    var max = 0, peakIdx = 0;
    days.forEach(function (d, i) {
      var v = int(d.pv);
      if (v > max) { max = v; peakIdx = i; }
    });
    if (max <= 0) max = 1;

    /* 全量区间天数多时省略柱状与密集圆点，只保留折线与关键标注，
       避免 100+ 天的数据挤成一片；所有数据点仍完整进入折线。 */
    var lineOnly = full || n > 45;
    var crossYear = String(days[0].date || "").slice(0, 4) !==
      String(days[n - 1].date || "").slice(0, 4);
    function axisDate(s) {
      return crossYear ? String(s || "").slice(2) : shortDate(s);
    }

    function x(i) { return PL + (n === 1 ? iw / 2 : i * iw / (n - 1)); }
    function y(v) { return PT + ih - (v / max) * ih; }
    var baseY = PT + ih;

    /* 五条淡网格线，让数值更易对齐 */
    var grid = "";
    [0, 0.25, 0.5, 0.75, 1].forEach(function (f) {
      var gy = baseY - ih * f;
      grid += '<line class="stats-svg-grid' + (f === 0 ? ' stats-svg-grid--base' : '') +
        '" x1="' + PL + '" y1="' + gy + '" x2="' + (W - PR) + '" y2="' + gy + '"></line>' +
        '<text class="stats-svg-axis" x="' + (PL - 9) + '" y="' + (gy + 4) +
        '" text-anchor="end">' + Math.round(max * f) + "</text>";
    });

    var pts = days.map(function (d, i) { return { x: x(i), y: y(int(d.pv)), v: int(d.pv), d: d }; });

    /* 柱状图：槽宽自适应，柱子最多 34px；PV 为 0 时留 2px 可见底边 */
    var bars = "";
    if (!lineOnly) {
      var slot = n > 1 ? iw / (n - 1) : iw;
      var barW = Math.max(3, Math.min(34, slot * 0.6));
      bars = pts.map(function (p) {
        var h = Math.max(p.v > 0 ? 2 : 0, baseY - p.y);
        return '<rect class="stats-trend-bar" x="' + (p.x - barW / 2) + '" y="' + p.y +
          '" width="' + barW + '" height="' + h + '" rx="3" style="fill:url(#statsTrendBar)"><title>' +
          esc(p.d.date) + " · PV " + esc(p.v) + "</title></rect>";
      }).join("");
    }

    /* 纯折线：直线段依次连接各点，不做平滑（平滑曲线待数据量足够再启用） */
    function linePath(p) {
      if (!p.length) return "";
      var s = "M " + p[0].x + " " + p[0].y;
      for (var i = 1; i < p.length; i++) {
        s += " L " + p[i].x + " " + p[i].y;
      }
      return s;
    }
    var line = linePath(pts);

    /* 数值标注：按可用宽度算步长，标签间隔至少 30px 防重叠，最新点始终标注 */
    var maxLabels = Math.max(2, Math.floor(iw / 30));
    var labelStep = Math.ceil(n / maxLabels);
    var marks = "";
    pts.forEach(function (p, i) {
      var last = i === n - 1;
      var peak = i === peakIdx;
      if (lineOnly && !last && !peak && (n > 60 || i % Math.ceil(n / 30) !== 0)) return;
      marks += '<circle class="stats-dot' + (last ? ' stats-dot--last' : '') +
        '" cx="' + p.x + '" cy="' + p.y + '" r="' + (last ? 4.5 : 3) +
        '"><title>' + esc(p.d.date) + " · PV " + esc(p.v) + "</title></circle>";
      if (lineOnly ? (last || peak) : (last || i % labelStep === 0)) {
        marks += '<text class="stats-point-value' + (last ? ' stats-point-value--last' : '') +
          '" x="' + p.x + '" y="' + (p.y - 11) + '" text-anchor="middle">' + p.v + "</text>";
      }
    });

    /* X 轴日期标签最多 6 个 */
    var step = Math.ceil(n / 6);
    var labels = days.map(function (d, i) {
      if (i % step !== 0 && i !== n - 1) return "";
      return '<text class="stats-svg-axis" x="' + x(i) + '" y="' + (H - 10) +
        '" text-anchor="middle">' + esc(axisDate(d.date)) + "</text>";
    }).join("");

    return '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' +
      (lineOnly ? "每日浏览量折线趋势" : "每日浏览量柱状与折线趋势") + '">' +
      '<defs><linearGradient id="statsTrendBar" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" style="stop-color:var(--stats-accent);stop-opacity:.5"></stop>' +
      '<stop offset="100%" style="stop-color:var(--stats-accent);stop-opacity:.1"></stop>' +
      "</linearGradient></defs>" + grid + bars +
      '<path d="' + line + '" class="stats-trend-line"></path>' +
      marks + labels + "</svg>";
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

  /* 兜底：旧密文里的日报 HTML 是早期 mdToHtml 转的，开头带一段由 YAML front
     matter 变成的 <p>---</p><p>layout: ...</p>…<p>---</p>，展开会看到原始配置。
     这里在渲染前剥掉这段（从首个 --- 到收尾 ---），新密文已无此问题。 */
  function stripFrontMatter(html) {
    if (!html) return html;
    return html.replace(/^\s*<p>\s*---\s*<\/p>(?:[\s\S]*?<p>\s*---\s*<\/p>)?/, "");
  }

  function reports(days) {
    var list = days.slice().reverse();
    if (!list.length) return '<p class="stats-empty">暂无报告</p>';
    return list.map(function (d) {
      return '<details class="stats-report"><summary><span>' + esc(d.date) +
        "</span><span>PV " + esc(d.pv) + (d.uv == null ? "" : " · UV " + esc(d.uv)) +
        '</span></summary><div class="stats-report__body">' +
        (stripFrontMatter(d.report_html) || '<p class="stats-empty">（当天无明细）</p>') +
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
      '<button type="button" data-days="all">全部</button>' +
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

    /* 周期聚合：周 / 月 / 年 / 全部，PV 求和 + 维度明细累加 */
    if (days.length) {
      h += '<div class="stats-panel"><div class="stats-panel__head">' +
        '<h3 class="stats-panel__title">周期聚合<span class="stats-panel__sub">按周 / 月 / 年 / 全部汇总</span></h3>' +
        '<div class="stats-seg" id="stats-agg-seg">' +
        '<button type="button" data-gran="week">按周</button>' +
        '<button type="button" data-gran="month">按月</button>' +
        '<button type="button" data-gran="year">按年</button>' +
        '<button type="button" data-gran="all">全部</button>' +
        "</div></div><div id=\"stats-agg-body\"></div></div>";
    }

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
      var all = n === "all";
      box.innerHTML = trendSvg(all ? days : days.slice(-n), all);
      var seg = document.getElementById("stats-trend-seg");
      if (!seg) return;
      var bs = seg.querySelectorAll("button");
      for (var i = 0; i < bs.length; i++) {
        bs[i].classList.toggle("is-active", String(bs[i].getAttribute("data-days")) === String(n));
      }
    }
    drawTrend(14);

    /* 周期聚合切换：先画选中周期的 PV 柱图 + 汇总表，再列该周期合并后的维度明细 */
    function drawAgg(gran) {
      var box = document.getElementById("stats-agg-body");
      if (!box) return;
      var groups = aggregateBy(days, gran);
      if (!groups.length) { box.innerHTML = '<p class="stats-empty">暂无数据</p>'; return; }

      /* 柱图行数等于周期数，最多取最近 12 个，避免图太长 */
      var chartRows = groups.slice(-12).map(function (g) {
        return { label: g.key, count: g.pv };
      });
      var h = barSvg(chartRows, 12) + aggregateTable(groups);

      /* 维度明细：把选中周期里所有日报的明细合并；周期跨度大时才列，
         「按周」且只有一天时与页面顶部重复，仍展示以保持一致。 */
      var merged = { pages: [], referrers: [], countries: [], devices: [] };
      AGG_DIMS.forEach(function (k) {
        var m = {};
        groups.forEach(function (g) {
          (g.rows[k] || []).forEach(function (r) { m[r.label] = (m[r.label] || 0) + r.count; });
        });
        merged[k] = Object.keys(m).map(function (l) {
          return { label: l, count: m[l] };
        }).sort(function (a, b) { return b.count - a.count; });
      });
      var withReport = groups.reduce(function (s, g) { return s + g.withReport; }, 0);
      var sub = withReport ? "合并 " + withReport + " 天日报明细" : "该周期日报无维度明细";
      h += '<div class="stats-grid">';
      h += panel("设备构成 · " + granName(gran), sub, donutBlock(merged.devices));
      h += panel("流量来源 · " + granName(gran), sub, barSvg(merged.referrers, 8));
      h += "</div><div class=\"stats-grid\">";
      h += panel("热门页面 · " + granName(gran), sub, barSvg(merged.pages, 8));
      h += panel("国家 / 地区 · " + granName(gran), sub, barSvg(merged.countries, 8));
      h += "</div>";
      box.innerHTML = h;

      var seg = document.getElementById("stats-agg-seg");
      if (seg) {
        var bs = seg.querySelectorAll("button");
        for (var i = 0; i < bs.length; i++) {
          bs[i].classList.toggle("is-active", bs[i].getAttribute("data-gran") === gran);
        }
      }
    }
    function granName(gran) {
      return { week: "周", month: "月", year: "年", all: "全部" }[gran] || gran;
    }
    if (days.length) drawAgg("month");

    view.addEventListener("click", function (e) {
      var t = e.target && e.target.closest ? e.target : null;
      var a = t && t.closest("button[data-gran]") ? t.closest("button[data-gran]") : null;
      if (a) { drawAgg(a.getAttribute("data-gran")); return; }
      var b = t && t.closest("button[data-days]") ? t.closest("button[data-days]") : null;
      if (b) { drawTrend(int(b.getAttribute("data-days")) || 14); return; }
      var x = t && t.closest("#stats-export") ? t.closest("#stats-export") : null;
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
