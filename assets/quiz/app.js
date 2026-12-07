/* ==========================================================================
   题库引擎 · 答题 + 搜索 + 组卷
   依赖 window.QUIZ_DATA（questions.js），具体页面配置见 #quiz-app 的
   data-quiz-* 属性；同一份引擎可以服务多个题库。
   纯静态、无构建链；判分只认 answerLetters，界面上永远只显示答案内容。

   身份标识：题目一律以原卷 id（唯一、稳定）为主键，用于错题集、?q= 链接、
   搜索索引与「去刷这道题」；题号 no 只用于显示（第 N 题）和排序，不当主键。
   id 与 no 的区别见交接文档 §2.2，两者都是一题一值，但只有 id 跨版本稳定。
   ========================================================================== */
(function () {
  "use strict";

  // 配置优先从 #quiz-app 的 data-quiz-* 读取，换题库不用改引擎。
  // 注意：本脚本必须放在 #quiz-app 之后（模板里在 body 末尾）。
  //   data-quiz-data     数据挂到 window 上的变量名（默认 QUIZ_DATA）
  //   data-quiz-base     页面 URL，history.replaceState 用
  //   data-quiz-img      图片目录
  //   data-quiz-storage  localStorage 前缀（默认 quiz -> quizWrongSet）
  var appRoot = document.getElementById("quiz-app");
  function quizAttr(name, fallback) {
    return (appRoot && appRoot.getAttribute(name)) || fallback;
  }
  var STORAGE_PREFIX = quizAttr("data-quiz-storage", "quiz");

  var CONFIG = {
    dataGlobal: quizAttr("data-quiz-data", "QUIZ_DATA"),
    basePath: quizAttr("data-quiz-base", "/quiz/"),
    imgPrefix: quizAttr("data-quiz-img", "/assets/quiz/img/"),
    storageWrong: STORAGE_PREFIX + "WrongSet",
    storageProfile: STORAGE_PREFIX + "Profile",
    storageStats: STORAGE_PREFIX + "Stats",
    storageIntro: STORAGE_PREFIX + "IntroSeen",
    storageTimer: STORAGE_PREFIX + "TimerOn",
    storageTimerMode: STORAGE_PREFIX + "TimerMode",
    storageTimerLimit: STORAGE_PREFIX + "TimerLimit",
    types: ["single", "judge", "numeric", "match", "short"],
    labels: { single: "选择", judge: "判断", numeric: "数值", match: "匹配", short: "简答" },
    searchLimit: 60   // 搜索结果最多渲染多少条；命中更多时摘要会注明
  };

  var DATA = window[CONFIG.dataGlobal];
  if (!DATA || !DATA.questions || !DATA.questions.length) return;

  var QS = DATA.questions;
  var IMG_PREFIX = CONFIG.imgPrefix;
  var WRONG_KEY = CONFIG.storageWrong;
  var PROFILE_KEY = CONFIG.storageProfile;
  var RECORDS_KEY = CONFIG.storageStats;
  var INTRO_KEY = CONFIG.storageIntro;
  var SEARCH_LIMIT = CONFIG.searchLimit;
  var INTRO_LIMIT = 3;   // 引导自动出现 3 次，之后只从首页「项目简介」手动打开

  var TYPE_LABEL = CONFIG.labels;

  /* ---------------------------- 题目索引 ---------------------------- */

  // 主键：原卷 id。no 只为兼容旧链接 / 旧错题记录保留查表能力。
  var byId = {};
  var byNo = {};
  QS.forEach(function (q) {
    byId[q.id] = q;
    byNo[q.no] = q;
  });

  /* ---------------------------- 题干归并 ---------------------------- */

  // 1005 道题只有 442 种题干：同一句话配不同图、或同一张图配不同问法。
  // 归一化去掉空白与标点后归组，用来判断一道题有没有「长得一样的兄弟」。
  function stemKey(q) {
    return String(q.stem || "").toLowerCase()
      .replace(/[\s，。、；：？！,.;:?!（）()「」“”"'\-—/]+/g, "");
  }

  var stemGroups = {};
  var stemSigs = {};
  QS.forEach(function (q) {
    var k = stemKey(q);
    if (!k) return;
    (stemGroups[k] || (stemGroups[k] = [])).push(q);
    (stemSigs[k] || (stemSigs[k] = {}))[(q.stemImgs || []).join("|")] = 1;
  });

  function groupSize(q) {
    var g = stemGroups[stemKey(q)];
    return g ? g.length : 1;
  }

  // 同组题干图完全一样时，大图无法区分，只能靠选项图
  function sharesStemImg(q) {
    var sigs = stemSigs[stemKey(q)];
    return !!sigs && Object.keys(sigs).length === 1 && groupSize(q) > 1;
  }

  function firstOptionImg(q) {
    for (var i = 0; i < (q.options || []).length; i++) {
      var im = q.options[i].imgs;
      if (im && im.length) return im[0];
    }
    return "";
  }

  // 缩略图：优先题干图；组内题干图全一样时换第一张选项图，
  // 否则缩略图彼此一模一样，等于没有区分作用。
  function thumbOf(q) {
    if (q.stemImgs && q.stemImgs.length && !sharesStemImg(q)) return q.stemImgs[0];
    return firstOptionImg(q) || (q.stemImgs && q.stemImgs[0]) || "";
  }

  // 每组缩略图的去重结果：只剩一种图时，说明图本身没法区分这几道题
  var groupThumbs = {};
  QS.forEach(function (q) {
    var k = stemKey(q);
    (groupThumbs[k] || (groupThumbs[k] = {}))[thumbOf(q)] = 1;
  });

  function visuallyAmbiguous(q) {
    var g = stemGroups[stemKey(q)];
    if (!g || g.length < 2) return false;
    return Object.keys(groupThumbs[stemKey(q)] || {}).length === 1;
  }

  /* ---------------------------- 小工具 ---------------------------- */

  function $(id) {
    return document.getElementById(id);
  }

  function ce(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text != null) el.textContent = text;
    return el;
  }

  // 判分比较用：去掉所有空白
  function norm(s) {
    return String(s == null ? "" : s).replace(/\s+/g, "").trim();
  }

  // 「含图」只看题干图与选项图：答案图 / 详解图不算题目本身带图
  function hasImgs(q) {
    if (q.stemImgs && q.stemImgs.length) return true;
    for (var i = 0; i < (q.options || []).length; i++) {
      if (q.options[i].imgs && q.options[i].imgs.length) return true;
    }
    return false;
  }

  function hasSolution(q) {
    return !!(q.solution && q.solution.replace(/\s/g, "")) ||
      !!(q.solutionImgs && q.solutionImgs.length);
  }

  // 选择题里 10 道原卷没给出可用答案；判断/数值里也有个别空答案。
  // 这类题只展示、不判分。
  function isAutoGradable(q) {
    if (q.type === "single") return !!(q.answerLetters && q.answerLetters.length);
    if (q.type === "judge") return !!norm(q.answer);
    if (q.type === "numeric") return !!norm(q.answer);
    if (q.type === "match") return matchRows(q).length > 0;
    return false; // short 自评，不计分
  }

  function answerText(q) {
    var t = (q.answer || "").trim();
    return t || "（原卷未给出答案）";
  }

  function matchRows(q) {
    var raw = String(q.answer || "");
    if (!raw) return [];
    return raw.split(/[,，]/).map(function (seg) {
      var parts = seg.split(/→|->/);
      if (parts.length < 2) return null;
      return {
        left: parts[0].trim(),
        right: parts.slice(1).join("→").trim()
      };
    }).filter(Boolean);
  }

  function matchChoices(rows) {
    var seen = {};
    var out = [];
    rows.forEach(function (r) {
      if (!seen[r.right]) {
        seen[r.right] = 1;
        out.push(r.right);
      }
    });
    return out;
  }

  function imgEl(name, cls) {
    var img = ce("img", cls || "quiz-img");
    img.src = IMG_PREFIX + name;
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    return img;
  }

  function appendImgs(host, names, cls) {
    if (!names || !names.length) return;
    var wrap = ce("div", "quiz-imgs");
    names.forEach(function (n) { wrap.appendChild(imgEl(n, cls)); });
    host.appendChild(wrap);
  }

  /* ---------------------------- 状态 ---------------------------- */

  function loadWrong() {
    var map = {};
    var dropped = 0;
    try {
      var raw = localStorage.getItem(WRONG_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      // 新格式存 id 数组；旧格式存的是题号（数字），读到时换算成 id，
      // 避免升级后把用户攒下的错题集丢掉。
      (arr || []).forEach(function (key) {
        var q = byId[key] || (typeof key === "number" ? byNo[key] : null);
        if (q) map[q.id] = 1;
        else dropped++;
      });
      if (dropped) {
        // 换题库 / 换版本后旧 id 会失效。读到就顺手压实，
        // 否则存储里会一直留着永远点不开的“死数据”。
        try {
          localStorage.setItem(WRONG_KEY, JSON.stringify(Object.keys(map)));
        } catch (err2) { /* 写不进去就保持原样，不影响本次使用 */ }
      }
    } catch (err) {
      return {};
    }
    return map;
  }

  function saveWrong(map) {
    try {
      // id 是字符串主键，不要转成数字：类型一变键就对不上，
      // 非纯数字的 id 还会变成 NaN。直接用 Object.keys 的字符串。
      localStorage.setItem(WRONG_KEY, JSON.stringify(Object.keys(map)));
    } catch (err) { /* 隐私模式下忽略 */ }
  }

  /* ---------------------------- 本机身份 ---------------------------- */

  // 5 位代号，字符集去掉 0/O/1/I 这类肉眼易混的，避免口头/手抄出错。
  // 纯前端生成，约 3300 万种组合；不是账号，只用于区分本机与导出文件。
  var CODE_ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";

  function genCode() {
    var buf = null;
    try {
      if (window.crypto && window.crypto.getRandomValues) {
        buf = new Uint8Array(5);
        window.crypto.getRandomValues(buf);
      }
    } catch (err) { buf = null; }
    var out = "";
    for (var i = 0; i < 5; i++) {
      var v = buf ? buf[i] : Math.floor(Math.random() * 256);
      out += CODE_ALPHABET.charAt(v % CODE_ALPHABET.length);
    }
    return "MQ-" + out;
  }

  function defaultNickname(code) {
    return "访客 " + code.slice(-3);
  }

  function loadProfile() {
    try {
      var raw = localStorage.getItem(PROFILE_KEY);
      var obj = raw ? JSON.parse(raw) : null;
      if (obj && typeof obj.code === "string" && obj.code) {
        var nick = typeof obj.nickname === "string" ? obj.nickname.trim() : "";
        return {
          code: obj.code,
          nickname: nick ? nick.slice(0, 12) : defaultNickname(obj.code)
        };
      }
    } catch (err) { /* 落到新建 */ }
    var code = genCode();
    return { code: code, nickname: defaultNickname(code) };
  }

  function saveProfile(profile) {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    } catch (err) { /* 隐私模式下忽略，本次会话仍可正常用 */ }
  }

  function todayStamp() {
    var d = new Date();
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    return "" + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate());
  }

  /* ---------------------------- 学习统计 ---------------------------- */

  // 每题一条：a = 作答次数，w = 错误次数（后来做对也不清零），
  // t = 最近一次答错的时间戳。只统计能自动判分的题。
  function loadRecords() {
    try {
      var raw = localStorage.getItem(RECORDS_KEY);
      var obj = raw ? JSON.parse(raw) : null;
      if (!obj || typeof obj !== "object" || Array.isArray(obj)) return {};
      var out = {};
      Object.keys(obj).forEach(function (id) {
        var r = obj[id];
        if (!r || typeof r !== "object") return;
        var a = parseInt(r.a, 10);
        var w = parseInt(r.w, 10);
        if (!isFinite(a) || a < 0) a = 0;
        if (!isFinite(w) || w < 0) w = 0;
        if (a || w) out[id] = { a: a, w: w, t: parseInt(r.t, 10) || 0 };
      });
      return out;
    } catch (err) {
      return {};
    }
  }

  function saveRecords(map) {
    try {
      localStorage.setItem(RECORDS_KEY, JSON.stringify(map));
    } catch (err) { /* 隐私模式下忽略 */ }
  }

  function recordAnswer(id, correct) {
    var rec = state.records[id] || { a: 0, w: 0, t: 0 };
    rec.a++;
    if (!correct) {
      rec.w++;
      rec.t = Date.now();
    }
    state.records[id] = rec;
    saveRecords(state.records);
  }

  // 旧版本只有错题集、没有逐题记录：首次升级时按「做过一次、错一次」补种，
  // 之后不再补，避免「清空统计」下次启动又被错题本灌回来。
  function migrateRecords() {
    try {
      if (localStorage.getItem(RECORDS_KEY) !== null) return;
      var seeded = {};
      Object.keys(state.wrong).forEach(function (id) {
        seeded[id] = { a: 1, w: 1, t: 0 };
      });
      state.records = seeded;
      saveRecords(state.records);
    } catch (err) { /* 忽略 */ }
  }

  function computeStats() {
    var total = QS.length;
    var done = 0, wrongQ = 0, attempts = 0, errors = 0;
    var once = 0, twice = 0, more = 0;
    var byType = {};
    CONFIG.types.forEach(function (t) {
      byType[t] = { total: 0, done: 0, wrong: 0, attempts: 0, errors: 0 };
    });

    QS.forEach(function (q) {
      var bucket = byType[q.type];
      if (bucket) bucket.total++;

      var r = state.records[q.id];
      if (!r || !r.a) return;

      done++;
      attempts += r.a;
      errors += r.w;
      if (bucket) {
        bucket.done++;
        bucket.attempts += r.a;
        bucket.errors += r.w;
      }

      if (r.w > 0) {
        wrongQ++;
        if (r.w === 1) once++;
        else if (r.w === 2) twice++;
        else more++;
        if (bucket) bucket.wrong++;
      }
    });

    return {
      total: total,
      done: done,
      undone: total - done,
      wrongQ: wrongQ,
      attempts: attempts,
      errors: errors,
      once: once,
      twice: twice,
      more: more,
      accuracy: attempts ? 1 - errors / attempts : null,
      byType: byType
    };
  }

  function pct(v) {
    return v === null ? "—" : Math.round(v * 1000) / 10 + "%";
  }

  function renderStats() {
    var s = computeStats();

    function setText(id, text) {
      var el = $(id);
      if (el) el.textContent = text;
    }

    setText("quiz-stat-done", String(s.done));
    setText("quiz-stat-undone", String(s.undone));
    setText("quiz-stat-wrong", String(s.wrongQ));
    setText("quiz-stat-acc", pct(s.accuracy));

    var line = $("quiz-stats-errors");
    if (line) {
      line.textContent = "共作答 " + s.attempts + " 次，累计答错 " + s.errors +
        " 次；错 1 次 " + s.once + " 题，错 2 次 " + s.twice +
        " 题，错 3 次以上 " + s.more + " 题。";
    }

    var table = $("quiz-stats-table");
    if (table) {
      table.textContent = "";
      var head = ce("div", "quiz-stats-row quiz-stats-row--head");
      ["题型", "已做 / 总数", "错题", "正确率"].forEach(function (t) {
        head.appendChild(ce("span", null, t));
      });
      table.appendChild(head);

      CONFIG.types.forEach(function (t) {
        var b = s.byType[t];
        if (!b || !b.total) return;
        var row = ce("div", "quiz-stats-row");
        row.appendChild(ce("span", null, TYPE_LABEL[t] || t));
        row.appendChild(ce("span", null, b.done + " / " + b.total));
        row.appendChild(ce("span", null, String(b.wrong)));
        row.appendChild(ce("span", null,
          b.attempts ? pct(1 - b.errors / b.attempts) : "—"));
        table.appendChild(row);
      });
    }
  }

  function bindStats() {
    var host = $("quiz-stats");
    if (!host) return;

    host.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-stats-action]");
      if (!btn) return;
      var action = btn.getAttribute("data-stats-action");

      if (action === "toggle") {
        var detail = $("quiz-stats-detail");
        if (!detail) return;
        detail.hidden = !detail.hidden;
        btn.setAttribute("aria-expanded", detail.hidden ? "false" : "true");
        btn.textContent = detail.hidden ? "详情" : "收起";
        renderStats();
      } else if (action === "reset") {
        resetStats();
      }
    });
  }

  function resetStats() {
    if (!state.records || !Object.keys(state.records).length) {
      homeNote("还没有可清空的统计。");
      return;
    }
    if (!window.confirm("清空作答统计？错题本与代号不受影响。")) return;
    state.records = {};
    saveRecords(state.records);
    renderStats();
    updateHome();
    homeNote("统计已清空，错题本保留。");
  }

  /* ---------------------------- 引导介绍 ---------------------------- */

  function loadIntroCount() {
    try {
      var n = parseInt(localStorage.getItem(INTRO_KEY), 10);
      return isFinite(n) && n > 0 ? n : 0;
    } catch (err) {
      return 0;
    }
  }

  function saveIntroCount(n) {
    try {
      localStorage.setItem(INTRO_KEY, String(n));
    } catch (err) { /* 忽略 */ }
  }

  function showIntro(auto) {
    var layer = $("quiz-intro");
    if (!layer) return;
    state.introAuto = !!auto;
    layer.hidden = false;
    var btn = $("quiz-intro-close");
    if (btn && btn.focus) btn.focus();
  }

  function closeIntro() {
    var layer = $("quiz-intro");
    if (!layer || layer.hidden) return;
    layer.hidden = true;
    if (state.introAuto) {
      state.introCount++;
      saveIntroCount(state.introCount);
      state.introAuto = false;
    }
  }

  function bindIntro() {
    var layer = $("quiz-intro");
    if (!layer) return;

    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-intro-action]");
      if (btn) {
        if (btn.getAttribute("data-intro-action") === "open") showIntro(false);
        else closeIntro();
        return;
      }
      // 点遮罩空白处关闭；点卡片内部不关
      if (e.target === layer) closeIntro();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeIntro();
    });

    // 首次进入自动展示；累计 3 次后不再打扰，但首页「项目简介」随时可看
    if (state.introCount < INTRO_LIMIT) showIntro(true);
  }

  /* ---------------------------- 主页每日一言 ---------------------------- */

  // 与 homepage.html 的内联脚本保持一致：同一个 quotes.md、同一条
  // 「按天取模」规则，所以同一天两处显示同一句。改一处记得改另一处。
  function loadQuote() {
    var el = $("quiz-quote");
    if (!el) return;

    function show(text) {
      el.textContent = "「" + text + "」";
      el.hidden = false;
    }

    var fallback = "所有的伟大，都源于一个勇敢的开始。";
    if (typeof window.fetch !== "function") {
      show(fallback);
      return;
    }

    window.fetch("/assets/data/quotes.md")
      .then(function (response) {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.text();
      })
      .then(function (text) {
        var quotes = text.split("\n")
          .map(function (line) {
            // 兼容 Markdown 列表与纯文本，跳过标题和 HTML 注释
            return line.replace(/^\s*(?:[-*+]|\d+\.)\s+/, "").trim();
          })
          .filter(function (q) {
            return q.length > 0 && q.charAt(0) !== "#" && q.indexOf("<!--") !== 0;
          });
        if (!quotes.length) throw new Error("empty quotes");
        var days = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
        show(quotes[days % quotes.length]);
      })
      .catch(function () { show(fallback); });
  }

  function loadTimerPref() {
    try {
      return localStorage.getItem(CONFIG.storageTimer) === "1";
    } catch (err) {
      return false;
    }
  }

  function saveTimerPref(on) {
    try {
      localStorage.setItem(CONFIG.storageTimer, on ? "1" : "0");
    } catch (err) { /* 隐私模式下忽略 */ }
  }

  // 正计时 / 倒计时；倒计时时长按分钟存，范围 1–180
  var TIMER_LIMIT_DEFAULT = 30;
  var TIMER_LIMIT_MIN = 1;
  var TIMER_LIMIT_MAX = 180;

  function clampLimit(minutes) {
    var n = parseInt(minutes, 10);
    if (!isFinite(n)) n = TIMER_LIMIT_DEFAULT;
    return Math.min(TIMER_LIMIT_MAX, Math.max(TIMER_LIMIT_MIN, n));
  }

  function loadTimerMode() {
    try {
      return localStorage.getItem(CONFIG.storageTimerMode) === "down" ? "down" : "up";
    } catch (err) {
      return "up";
    }
  }

  function saveTimerMode(mode) {
    try {
      localStorage.setItem(CONFIG.storageTimerMode, mode);
    } catch (err) { /* 隐私模式下忽略 */ }
  }

  function loadTimerLimit() {
    try {
      return clampLimit(localStorage.getItem(CONFIG.storageTimerLimit));
    } catch (err) {
      return TIMER_LIMIT_DEFAULT;
    }
  }

  function saveTimerLimit(minutes) {
    try {
      localStorage.setItem(CONFIG.storageTimerLimit, String(minutes));
    } catch (err) { /* 隐私模式下忽略 */ }
  }

  var state = {
    view: "home",        // home | practice | search
    mode: "practice",    // 兼容旧逻辑：practice | search
    type: "",
    onlyImg: false,
    onlySolution: false,
    onlyWrong: false,
    paper: null,         // { counts: {single: 10, ...}, seed: 123 } 或 null
    pool: [],
    pos: 0,
    wrong: loadWrong(),
    profile: loadProfile(),      // { code: "MQ-7F3A2", nickname: "访客 3A2" }
    records: loadRecords(),      // { <id>: { a: 作答次数, w: 错误次数, t: 最近答错 } }
    introCount: loadIntroCount(),
    introAuto: false,
    stats: { answered: 0, correct: 0 },
    current: null,       // 当前题的作答状态
    searchIndex: null,
    timer: {
      on: loadTimerPref(),
      mode: loadTimerMode(),          // up = 正计时；down = 倒计时
      limit: loadTimerLimit() * 60000,
      running: false,
      elapsed: 0,
      startedAt: 0,
      handle: null
    }
  };

  /* ---------------------------- 组卷 ---------------------------- */

  var TYPE_TOTAL = {};
  QS.forEach(function (q) {
    TYPE_TOTAL[q.type] = (TYPE_TOTAL[q.type] || 0) + 1;
  });

  // 固定种子 -> 同一链接每次打开都是同一套题，方便分享与复现
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffled(list, rand) {
    var arr = list.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function parsePaper(str, seed) {
    var counts = {};
    var any = false;
    String(str || "").split(",").forEach(function (seg) {
      var kv = seg.split(":");
      var type = kv[0];
      var n = parseInt(kv[1], 10);
      if (CONFIG.types.indexOf(type) < 0 || !(n > 0)) return;
      var cap = TYPE_TOTAL[type] || 0;
      if (!cap) return;
      counts[type] = Math.min(n, cap);
      any = true;
    });
    if (!any) return null;
    return { counts: counts, seed: parseInt(seed, 10) || 1 };
  }

  function paperParam(paper) {
    return CONFIG.types.map(function (t) {
      return paper.counts[t] ? t + ":" + paper.counts[t] : "";
    }).filter(Boolean).join(",");
  }

  function paperTotal(paper) {
    var n = 0;
    for (var t in paper.counts) {
      if (paper.counts[t]) n += paper.counts[t];
    }
    return n;
  }

  function paperSummary(paper) {
    var parts = CONFIG.types.map(function (t) {
      return paper.counts[t] ? TYPE_LABEL[t] + " " + paper.counts[t] : "";
    }).filter(Boolean);
    return parts.join(" · ") + "，共 " + paperTotal(paper) + " 题";
  }

  function buildPaperPool(paper) {
    var rand = mulberry32(paper.seed);
    var picked = [];
    CONFIG.types.forEach(function (type) {
      var n = paper.counts[type] || 0;
      if (!n) return;
      var group = QS.filter(function (q) { return q.type === type; });
      picked = picked.concat(shuffled(group, rand).slice(0, n));
    });
    return shuffled(picked, rand);   // 题型混合，不按块排列
  }

  /* ---------------------------- 计时 ---------------------------- */

  function fmtDuration(ms) {
    var total = Math.floor(ms / 1000);
    var h = Math.floor(total / 3600);
    var m = Math.floor((total % 3600) / 60);
    var s = total % 60;
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    return h ? h + ":" + pad(m) + ":" + pad(s) : pad(m) + ":" + pad(s);
  }

  function updateTimerUi() {
    var el = $("quiz-timer");
    if (el) {
      el.hidden = !state.timer.on;
      if (state.timer.on) {
        if (state.timer.mode === "down") {
          var remain = Math.max(0, state.timer.limit - state.timer.elapsed);
          el.textContent = fmtDuration(remain);
          el.classList.toggle("is-over", remain <= 0);
          el.setAttribute("aria-label", remain > 0 ? "倒计时剩余" : "倒计时结束");
          el.title = remain > 0 ? "倒计时剩余" : "时间到，可以继续作答";
        } else {
          el.textContent = fmtDuration(state.timer.elapsed);
          el.classList.remove("is-over");
          el.setAttribute("aria-label", "本次用时");
          el.title = "";
        }
      }
    }

    var toggle = $("quiz-timer-toggle");
    if (toggle) toggle.checked = state.timer.on;

    var config = $("quiz-timer-config");
    if (config) config.hidden = !state.timer.on;

    var limitWrap = $("quiz-timer-limit-wrap");
    if (limitWrap) limitWrap.hidden = state.timer.mode !== "down";

    var limitInput = $("quiz-timer-limit");
    // 正在输入时不要回写，否则光标和数值都会被抢走
    if (limitInput && document.activeElement !== limitInput) {
      limitInput.value = String(Math.round(state.timer.limit / 60000));
    }

    var segs = document.querySelectorAll("[data-timer-mode]");
    for (var i = 0; i < segs.length; i++) {
      var on = segs[i].getAttribute("data-timer-mode") === state.timer.mode;
      segs[i].classList.toggle("is-active", on);
      segs[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
  }

  function startTimer() {
    if (!state.timer.on || state.view !== "practice" || state.timer.running) return;
    state.timer.running = true;
    state.timer.startedAt = Date.now() - state.timer.elapsed;
    state.timer.handle = setInterval(function () {
      state.timer.elapsed = Date.now() - state.timer.startedAt;
      updateTimerUi();
    }, 1000);
    updateTimerUi();
  }

  function pauseTimer() {
    if (!state.timer.running) return;
    state.timer.elapsed = Date.now() - state.timer.startedAt;
    state.timer.running = false;
    if (state.timer.handle) clearInterval(state.timer.handle);
    state.timer.handle = null;
    updateTimerUi();
  }

  function resetTimer() {
    pauseTimer();
    state.timer.elapsed = 0;
    updateTimerUi();
  }

  /* ---------------------------- 题池 ---------------------------- */

  function buildPool() {
    if (state.paper) {
      // 组卷：按题型与题数随机抽题，忽略普通筛选
      state.pool = buildPaperPool(state.paper);
    } else {
      state.pool = QS.filter(function (q) {
        if (state.type && q.type !== state.type) return false;
        if (state.onlyImg && !hasImgs(q)) return false;
        if (state.onlySolution && !hasSolution(q)) return false;
        if (state.onlyWrong && !state.wrong[q.id]) return false;
        return true;
      });
    }
    if (state.pos >= state.pool.length) state.pos = 0;
  }

  // 在「当前池」里定位，不改变池的构成（组卷模式下也能用）
  function locateInPool(id) {
    for (var i = 0; i < state.pool.length; i++) {
      if (state.pool[i].id === id) {
        state.pos = i;
        return true;
      }
    }
    return false;
  }

  function buildPoolById(id) {
    state.paper = null;
    state.type = "";
    state.onlyImg = false;
    state.onlySolution = false;
    state.onlyWrong = false;
    syncChips();
    buildPool();
    return locateInPool(id);
  }

  // 链接里的目标：主键 id 优先；兼容旧链接把题号也当 q 传过来（1–N 回退到 byNo）。
  function resolveTarget(raw) {
    if (!raw) return "";
    if (byId[raw]) return raw;
    if (/^\d+$/.test(raw)) {
      var item = byNo[parseInt(raw, 10)];
      if (item) return item.id;
    }
    return "";
  }

  // 目标题不存在时留在首页给一句人话，不白屏也不硬塞第一题
  function showNotice(text) {
    var el = $("quiz-notice");
    if (!el) return;
    el.textContent = text;
    el.hidden = false;
  }

  function hideNotice() {
    var el = $("quiz-notice");
    if (el) el.hidden = true;
  }

  /* ---------------------------- 刷题渲染 ---------------------------- */

  function renderPractice() {
    var host = $("quiz-practice");
    if (!host) return;
    host.textContent = "";

    if (!state.pool.length) {
      host.appendChild(ce("div", "quiz-empty", "当前筛选下没有题目，换一组条件试试。"));
      updateProgress();
      return;
    }

    var q = state.pool[state.pos];
    state.current = {
      q: q,
      selected: [],
      done: false,
      correct: null,
      matchPicks: []
    };

    var card = ce("article", "quiz-card");
    card.setAttribute("data-qid", q.id);   // 稳定标识，便于定位与调试

    // 元信息
    var meta = ce("div", "quiz-meta");
    meta.appendChild(ce("span", null, "第 " + q.no + " 题"));
    meta.appendChild(ce("span", "quiz-badge", TYPE_LABEL[q.type] || q.type));
    if (q.multiple && q.type === "single") meta.appendChild(ce("span", "quiz-badge", "多选"));
    if (hasImgs(q)) meta.appendChild(ce("span", "quiz-badge", "含图"));
    var famSize = groupSize(q);
    if (famSize > 1) {
      var fam = ce("span", "quiz-badge",
        "同题干 " + famSize + " 题" + (visuallyAmbiguous(q) ? " · 选项不同" : ""));
      fam.title = "这句话在题库里出现了 " + famSize + " 次，注意结合图形与选项区分";
      meta.appendChild(fam);
    }
    if (!isAutoGradable(q) && q.type !== "short") {
      meta.appendChild(ce("span", "quiz-badge quiz-badge--warn", "不支持自动判分"));
    }

    // 题干图在组内完全相同时，正文里的大图无法区分，补一张选项图缩略图
    if (sharesStemImg(q)) {
      var oi = firstOptionImg(q);
      if (oi) {
        var tw = ce("span", "quiz-meta-thumb");
        tw.title = "同题干题目的主图相同或缺失，这张选项图才是区分点";
        tw.appendChild(imgEl(oi, "quiz-img quiz-thumb-img"));
        meta.appendChild(tw);
      }
    }
    card.appendChild(meta);

    // 题干
    var stem = ce("p", "quiz-stem", q.stem);
    card.appendChild(stem);
    appendImgs(card, q.stemImgs);

    // 作答区
    if (q.type === "single") {
      renderSingle(card, q);
    } else if (q.type === "judge") {
      renderJudge(card, q);
    } else if (q.type === "numeric") {
      renderNumeric(card, q);
    } else if (q.type === "match") {
      renderMatch(card, q);
    } else {
      renderShort(card, q);
    }

    host.appendChild(card);
    updateProgress();
  }

  function renderSingle(card, q) {
    var list = ce("ul", "quiz-options");
    var multiple = !!(q.multiple && q.answerLetters && q.answerLetters.length > 1);

    q.options.forEach(function (opt) {
      var li = ce("li");
      var btn = ce("button", "quiz-option");
      btn.type = "button";
      btn.setAttribute("data-label", opt.label);

      btn.appendChild(ce("span", "quiz-option-label", opt.label + "."));
      var body = ce("span", "quiz-option-text", opt.text || "");
      btn.appendChild(body);

      if (opt.imgs && opt.imgs.length) {
        var iw = ce("span", "quiz-option-imgs");
        opt.imgs.forEach(function (n) { iw.appendChild(imgEl(n)); });
        body.appendChild(iw);
      }

      btn.addEventListener("click", function () {
        if (state.current.done) return;
        if (multiple) {
          var i = state.current.selected.indexOf(opt.label);
          if (i >= 0) {
            state.current.selected.splice(i, 1);
            btn.classList.remove("is-selected");
          } else {
            state.current.selected.push(opt.label);
            btn.classList.add("is-selected");
          }
        } else {
          state.current.selected = [opt.label];
          finishAnswer();
        }
      });

      li.appendChild(btn);
      list.appendChild(li);
    });

    card.appendChild(list);

    if (multiple) {
      var actions = ce("div", "quiz-actions");
      var submit = ce("button", "quiz-btn quiz-btn--primary", "提交");
      submit.type = "button";
      submit.addEventListener("click", function () {
        if (state.current.done) return;
        if (!state.current.selected.length) return;
        finishAnswer();
      });
      actions.appendChild(submit);
      card.appendChild(actions);
    }
  }

  function renderJudge(card, q) {
    var list = ce("ul", "quiz-options");
    [{ label: "对" }, { label: "错" }].forEach(function (opt) {
      var li = ce("li");
      var btn = ce("button", "quiz-option");
      btn.type = "button";
      btn.setAttribute("data-label", opt.label);
      btn.appendChild(ce("span", "quiz-option-text", opt.label));
      btn.addEventListener("click", function () {
        if (state.current.done) return;
        state.current.selected = [opt.label];
        finishAnswer();
      });
      li.appendChild(btn);
      list.appendChild(li);
    });
    card.appendChild(list);
  }

  function renderNumeric(card, q) {
    var row = ce("div", "quiz-input-row");
    var input = ce("input", "quiz-input");
    input.type = "text";
    input.inputMode = "decimal";
    input.placeholder = "输入答案";
    var submit = ce("button", "quiz-btn quiz-btn--primary", "提交");
    submit.type = "button";

    submit.addEventListener("click", function () {
      if (state.current.done) return;
      if (!input.value.trim()) return;
      state.current.selected = [input.value.trim()];
      finishAnswer();
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") submit.click();
    });

    row.appendChild(input);
    row.appendChild(submit);
    card.appendChild(row);
  }

  function renderMatch(card, q) {
    var rows = matchRows(q);
    var choices = matchChoices(rows);
    if (!rows.length) {
      card.appendChild(ce("div", "quiz-empty", "这题的匹配关系无法结构化，请直接看答案。"));
      return;
    }

    state.current.matchPicks = rows.map(function () { return ""; });

    var table = ce("table", "quiz-match-table");
    var thead = ce("thead");
    var htr = ce("tr");
    htr.appendChild(ce("th", null, "项目"));
    htr.appendChild(ce("th", null, "判定"));
    thead.appendChild(htr);
    table.appendChild(thead);

    var tbody = ce("tbody");
    rows.forEach(function (r, i) {
      var tr = ce("tr");
      tr.appendChild(ce("td", null, r.left));

      var td = ce("td");
      var sel = ce("select", "quiz-select");
      var empty = ce("option", null, "请选择");
      empty.value = "";
      sel.appendChild(empty);
      choices.forEach(function (c) {
        var op = ce("option", null, c);
        op.value = c;
        sel.appendChild(op);
      });
      sel.addEventListener("change", function () {
        state.current.matchPicks[i] = sel.value;
      });
      td.appendChild(sel);
      tr.appendChild(td);
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    card.appendChild(table);

    var actions = ce("div", "quiz-actions");
    var submit = ce("button", "quiz-btn quiz-btn--primary", "提交");
    submit.type = "button";
    submit.addEventListener("click", function () {
      if (state.current.done) return;
      if (state.current.matchPicks.some(function (v) { return !v; })) return;
      finishAnswer();
    });
    actions.appendChild(submit);
    card.appendChild(actions);
  }

  function renderShort(card, q) {
    var actions = ce("div", "quiz-actions");
    ["会", "不会"].forEach(function (label) {
      var btn = ce("button", "quiz-btn", label);
      btn.type = "button";
      btn.addEventListener("click", function () {
        if (state.current.done) return;
        state.current.selected = [label];
        state.current.correct = null;   // 自评不计入正确率
        state.current.done = true;
        showResult(card, q, null, false);
      });
      actions.appendChild(btn);
    });
    card.appendChild(actions);
  }

  /* ---------------------------- 判分 ---------------------------- */

  function finishAnswer() {
    var cur = state.current;
    var q = cur.q;
    if (cur.done) return;

    cur.done = true;

    // 不可判分的题：只展示答案，不显示对错
    if (!isAutoGradable(q)) {
      showResult(cardOf(), q, null, true);
      return;
    }

    var correct = false;

    if (q.type === "single") {
      var want = q.answerLetters.slice().sort().join(",");
      var got = cur.selected.slice().sort().join(",");
      correct = want === got;
    } else if (q.type === "judge") {
      correct = norm(cur.selected[0]) === norm(q.answer);
    } else if (q.type === "numeric") {
      var a = parseFloat(q.answer);
      var b = parseFloat(cur.selected[0]);
      if (!isNaN(a) && !isNaN(b)) {
        correct = Math.abs(a - b) <= 1e-6;
      } else {
        correct = norm(cur.selected[0]) === norm(q.answer);
      }
    } else if (q.type === "match") {
      var rows = matchRows(q);
      correct = rows.every(function (r, i) {
        return norm(cur.matchPicks[i]) === norm(r.right);
      });
    }

    cur.correct = correct;
    recordAnswer(q.id, correct);

    state.stats.answered++;
    if (correct) {
      state.stats.correct++;
      if (state.wrong[q.id]) {
        delete state.wrong[q.id];
        saveWrong(state.wrong);
      }
    } else {
      state.wrong[q.id] = 1;
      saveWrong(state.wrong);
    }

    showResult(cardOf(), q, correct, false);
    updateProgress();
    renderStats();
  }

  function cardOf() {
    return document.querySelector("#quiz-practice .quiz-card");
  }

  function showResult(card, q, correct, ungraded) {
    // 标记选项
    var opts = card.querySelectorAll(".quiz-option");
    for (var i = 0; i < opts.length; i++) {
      var label = opts[i].getAttribute("data-label");
      opts[i].disabled = true;
      if (ungraded) continue;   // 不可判分：只禁用，不标对错
      // 判断题没有 answerLetters，用答案文本匹配「对 / 错」
      var isAns = (q.answerLetters && q.answerLetters.indexOf(label) >= 0) ||
        (q.type === "judge" && norm(label) === norm(q.answer));
      var isSel = state.current.selected.indexOf(label) >= 0;
      if (isAns) opts[i].classList.add("is-correct");
      else if (isSel) opts[i].classList.add("is-wrong");
    }

    // 匹配题逐行标色
    var rows = card.querySelectorAll(".quiz-match-table tbody tr");
    if (rows.length) {
      var expect = matchRows(q);
      for (var j = 0; j < rows.length; j++) {
        var picked = state.current.matchPicks[j];
        rows[j].classList.add(norm(picked) === norm(expect[j].right) ? "is-correct" : "is-wrong");
      }
    }

    // 判定条
    var verdict;
    if (ungraded) {
      verdict = ce("p", "quiz-verdict", "该题不支持自动判分，答案见下方。");
    } else if (correct === null) {
      verdict = ce("p", "quiz-verdict", "已记录你的自评。");
    } else {
      verdict = ce("p", "quiz-verdict " + (correct ? "is-correct" : "is-wrong"),
        correct ? "回答正确" : "回答错误");
    }
    card.appendChild(verdict);

    // 正确答案：只显示内容，不显示 a/b/c 代号
    var ansBlock = ce("div", "quiz-answer-block");
    ansBlock.appendChild(ce("p", "quiz-block-title", "正确答案"));
    ansBlock.appendChild(ce("p", "quiz-answer-text", answerText(q)));
    appendImgs(ansBlock, q.answerImgs);
    card.appendChild(ansBlock);

    // 详解
    if (hasSolution(q)) {
      var solBlock = ce("div", "quiz-solution-block");
      solBlock.appendChild(ce("p", "quiz-block-title", "详解"));
      if (q.solution && q.solution.trim()) {
        solBlock.appendChild(ce("p", "quiz-answer-text", q.solution));
      }
      appendImgs(solBlock, q.solutionImgs);
      card.appendChild(solBlock);
    }

    // 下一题
    var actions = ce("div", "quiz-actions");
    var next = ce("button", "quiz-btn quiz-btn--primary quiz-next", "下一题 →");
    next.type = "button";
    next.addEventListener("click", nextQuestion);
    actions.appendChild(next);
    card.appendChild(actions);

    // 禁用输入
    var input = card.querySelector(".quiz-input");
    if (input) input.disabled = true;
    var selects = card.querySelectorAll(".quiz-select");
    for (var k = 0; k < selects.length; k++) selects[k].disabled = true;
  }

  function nextQuestion() {
    if (!state.pool.length) return;
    state.pos++;
    if (state.pos >= state.pool.length) {
      state.pos = 0;
      renderPractice();
      var host = $("quiz-practice");
      if (host) {
        var tip = ce("div", "quiz-empty", "这一轮做完了，从头再来。");
        host.insertBefore(tip, host.firstChild);
      }
      return;
    }
    renderPractice();
    syncUrl();
    window.scrollTo({ top: 0, behavior: window.siteScrollBehavior ? window.siteScrollBehavior() : "smooth" });
  }

  function updateProgress() {
    var el = $("quiz-progress");
    if (!el) return;
    if (!state.pool.length) {
      el.textContent = "";
      return;
    }
    var pct = state.stats.answered
      ? Math.round(state.stats.correct / state.stats.answered * 100)
      : 0;
    el.textContent = "第 " + (state.pos + 1) + " / " + state.pool.length +
      " 题 · 已答 " + state.stats.answered + " · 正确率 " + pct + "%";
  }

  /* ---------------------------- 筛选 ---------------------------- */

  function bindFilters() {
    var host = $("quiz-filters");
    if (!host) return;
    host.addEventListener("click", function (e) {
      var btn = e.target.closest(".quiz-chip");
      if (!btn) return;

      var filter = btn.getAttribute("data-filter");
      var value = btn.getAttribute("data-value") || "";

      // 点筛选 = 放弃组卷，回到普通题库
      if (state.paper) state.paper = null;

      if (filter === "type") {
        state.type = state.type === value ? "" : value;
      } else if (filter === "img") {
        state.onlyImg = !state.onlyImg;
      } else if (filter === "solution") {
        state.onlySolution = !state.onlySolution;
      } else if (filter === "wrong") {
        state.onlyWrong = !state.onlyWrong;
      }

      state.pos = 0;
      // 高亮只由 state 推导，不在事件里手动 toggle —— 移动端点按后
      // 不会因为残留 class 出现「两个都亮」或「关了还亮」。
      syncChips();
      buildPool();
      renderPractice();
      updatePaperUi();
      syncUrl();
    });
  }

  /* ---------------------------- 视图切换 ---------------------------- */

  function setMode(mode) {
    setView(mode);
  }

  function setView(view) {
    state.view = view;
    state.mode = view === "search" ? "search" : "practice";

    var home = $("quiz-home");
    var toolbar = $("quiz-toolbar");
    var filters = $("quiz-filters");
    var practice = $("quiz-practice");
    var search = $("quiz-search");
    var progress = $("quiz-progress");

    if (home) home.hidden = view !== "home";
    if (view !== "home") hideNotice();
    if (toolbar) toolbar.hidden = view === "home";
    if (practice) practice.hidden = view !== "practice";
    if (search) search.hidden = view !== "search";
    if (progress) progress.hidden = view !== "practice";

    var modes = document.querySelectorAll(".quiz-mode");
    for (var i = 0; i < modes.length; i++) {
      var on = modes[i].getAttribute("data-mode") === state.mode;
      modes[i].classList.toggle("is-active", on);
      modes[i].setAttribute("aria-selected", on ? "true" : "false");
    }

    if (view === "search") {
      buildSearchIndex();
      var input = $("quiz-search-input");
      if (input) input.focus();
      pauseTimer();
    } else if (view === "practice") {
      renderPractice();
      startTimer();
    } else {
      pauseTimer();
    }

    updatePaperUi();
    updateHome();
    updateTimerUi();
    syncUrl();
  }

  function updatePaperUi() {
    var banner = $("quiz-paper-banner");
    if (banner) {
      var on = state.view === "practice" && !!state.paper;
      banner.hidden = !on;
      if (on) {
        var text = $("quiz-paper-banner-text");
        if (text) text.textContent = "组卷：" + paperSummary(state.paper);
      }
    }
    var filters = $("quiz-filters");
    if (filters) filters.hidden = state.view !== "practice" || !!state.paper;
  }

  function homeNote(text) {
    var el = $("quiz-home-note");
    if (el) el.textContent = text;
  }

  function updateHome() {
    var wrongCount = Object.keys(state.wrong).length;
    var count = $("quiz-wrong-count");
    if (count) count.textContent = String(wrongCount);

    // 题量从数据算，换题库时首页文案不用手改
    var stat = $("quiz-home-stat");
    if (stat) stat.textContent = QS.length + " 道题";

    var toggle = $("quiz-timer-toggle");
    if (toggle) toggle.checked = state.timer.on;

    renderStats();

    CONFIG.types.forEach(function (t) {
      var max = document.querySelector('[data-paper-max="' + t + '"]');
      if (max) max.textContent = "/ " + (TYPE_TOTAL[t] || 0);
      var input = document.querySelector('[data-paper-type="' + t + '"]');
      if (input) input.max = String(TYPE_TOTAL[t] || 0);
    });

    if (state.view === "home") homeNote("");
  }

  function syncChips() {
    var chips = document.querySelectorAll(".quiz-chip");
    for (var i = 0; i < chips.length; i++) {
      var f = chips[i].getAttribute("data-filter");
      var v = chips[i].getAttribute("data-value") || "";
      var on = false;
      if (f === "type") on = state.type === v;
      else if (f === "img") on = state.onlyImg;
      else if (f === "solution") on = state.onlySolution;
      else if (f === "wrong") on = state.onlyWrong;
      chips[i].classList.toggle("is-active", on);
      chips[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
  }

  function clearFilters() {
    state.type = "";
    state.onlyImg = false;
    state.onlySolution = false;
    state.onlyWrong = false;
    syncChips();
  }

  function startPractice() {
    state.pos = 0;
    state.current = null;
    state.stats = { answered: 0, correct: 0 };
    resetTimer();
    buildPool();
    if (!state.pool.length) {
      homeNote("这个条件下没有题目，换一组试试。");
      return false;
    }
    setView("practice");
    return true;
  }

  /* ---------------------------- 组卷交互 ---------------------------- */

  function readPaperCounts() {
    var counts = {};
    CONFIG.types.forEach(function (t) {
      var input = document.querySelector('[data-paper-type="' + t + '"]');
      var n = input ? parseInt(input.value, 10) : 0;
      if (!(n > 0)) return;
      counts[t] = Math.min(n, TYPE_TOTAL[t] || 0);
    });
    return counts;
  }

  function paperCountSum(counts) {
    var total = 0;
    for (var t in counts) {
      if (counts[t]) total += counts[t];
    }
    return total;
  }

  function updatePaperTotal() {
    var total = paperCountSum(readPaperCounts());
    var el = $("quiz-paper-total");
    if (el) el.textContent = "共 " + total + " 题";
    var btn = $("quiz-paper-start");
    if (btn) btn.disabled = total === 0;
  }

  function startPaper() {
    var counts = readPaperCounts();
    if (!paperCountSum(counts)) {
      homeNote("先填一个大于 0 的题数。");
      return;
    }
    state.paper = {
      counts: counts,
      seed: Math.floor(Math.random() * 1e9)
    };
    clearFilters();
    var panel = $("quiz-paper");
    if (panel) panel.hidden = true;
    startPractice();
  }

  /* ---------------------------- 搜索 ---------------------------- */

  function bigrams(text) {
    var t = String(text || "").toLowerCase().replace(/[^\u4e00-\u9fa5a-z0-9]/g, "");
    var out = [];
    for (var i = 0; i < t.length - 1; i++) out.push(t.substr(i, 2));
    if (t.length === 1) out.push(t);
    return out;
  }

  function buildSearchIndex() {
    if (state.searchIndex) return;
    var idx = {};
    QS.forEach(function (q) {
      var parts = [q.stem, q.answer, q.solution];
      (q.options || []).forEach(function (o) { parts.push(o.text); });
      var grams = bigrams(parts.join(" "));
      var seen = {};
      grams.forEach(function (g) {
        if (seen[g]) return;
        seen[g] = 1;
        (idx[g] || (idx[g] = [])).push(q.id);
      });
    });
    state.searchIndex = idx;
  }

  function doSearch(text) {
    var query = String(text || "").trim();
    var host = $("quiz-search-results");
    if (!host) return;
    host.textContent = "";

    if (!query) {
      return;   // 空输入交给搜索框下方的提示语，不占结果区
    }

    if (query.length < 2) {
      host.appendChild(ce("div", "quiz-empty", "再输入一个字就能搜。"));
      return;
    }

    var idx = state.searchIndex || {};
    var grams = bigrams(query);
    var score = {};

    grams.forEach(function (g) {
      (idx[g] || []).forEach(function (id) {
        score[id] = (score[id] || 0) + 1;
      });
    });

    var nq = norm(query);
    var ranked = Object.keys(score).map(function (id) {
      var q = byId[id];
      var s = score[id];
      if (norm(q.stem).indexOf(nq) >= 0) s += 8;
      if (norm(q.answer).indexOf(nq) >= 0) s += 3;
      if (norm(q.solution).indexOf(nq) >= 0) s += 2;
      (q.options || []).forEach(function (o) {
        if (norm(o.text).indexOf(nq) >= 0) s += 2;
      });
      return { q: q, score: s };
    }).sort(function (a, b) {
      // 同分按题号，保证同一关键词的结果顺序稳定可复现
      return b.score - a.score || a.q.no - b.q.no;
    });

    var total = ranked.length;
    var hits = ranked.slice(0, SEARCH_LIMIT);

    if (!hits.length) {
      host.appendChild(ce("div", "quiz-empty",
        "没有匹配的题目。换个关键词试试，比如「左视图」「螺纹」「根切」。"));
      return;
    }

    var summary = ce("div", "quiz-progress", "找到 " + total + " 题 · 「" + query + "」" +
      (total > hits.length ? "，显示前 " + hits.length + " 条" : ""));
    summary.setAttribute("role", "status");
    host.appendChild(summary);

    hits.forEach(function (hit) {
      host.appendChild(resultCard(hit.q, query));
    });
  }

  function resultCard(q, query) {
    var wrap = ce("div", "quiz-result");
    wrap.setAttribute("data-qid", q.id);
    var head = ce("button", "quiz-result-head");
    head.type = "button";

    // 同题干 / 相似题靠文字分不出来，列表里直接给缩略图（题干图或选项图）
    var thumb = thumbOf(q);
    if (thumb) {
      var tw = ce("span", "quiz-result-thumb");
      tw.appendChild(imgEl(thumb, "quiz-thumb-img"));
      head.appendChild(tw);
    }

    var body = ce("span", "quiz-result-body");
    var meta = ce("span", "quiz-result-meta");
    meta.appendChild(ce("span", null, "第 " + q.no + " 题"));
    meta.appendChild(ce("span", "quiz-badge", TYPE_LABEL[q.type] || q.type));
    if (hasImgs(q)) meta.appendChild(ce("span", "quiz-badge", "含图"));
    if (visuallyAmbiguous(q)) {
      meta.appendChild(ce("span", "quiz-badge quiz-badge--warn", "同题干·选项不同"));
    }

    // 命中位置提示
    var nq = norm(query);
    if (norm(q.answer).indexOf(nq) >= 0) meta.appendChild(ce("span", "quiz-badge", "命中：答案"));
    if (norm(q.solution).indexOf(nq) >= 0) meta.appendChild(ce("span", "quiz-badge", "命中：详解"));
    (q.options || []).forEach(function (o) {
      if (norm(o.text).indexOf(nq) >= 0) {
        meta.appendChild(ce("span", "quiz-badge", "命中：选项 " + o.label));
      }
    });

    body.appendChild(meta);

    var stemLine = ce("span", "quiz-result-stem");
    stemLine.appendChild(highlight(q.stem, query));
    body.appendChild(stemLine);

    // 同题干且缩略图完全一样：图分不出来，直接把首选项摆出来当区分标记
    if (visuallyAmbiguous(q) && q.options && q.options.length) {
      body.appendChild(ce("span", "quiz-result-hint",
        "区分：选项 " + q.options[0].label + ". " + q.options[0].text));
    }
    head.appendChild(body);

    var preview = ce("div", "quiz-preview");
    preview.hidden = true;

    // 完整题干 + 图
    var full = ce("p", "quiz-stem", q.stem);
    preview.appendChild(full);
    appendImgs(preview, q.stemImgs);

    // 选项
    if (q.options && q.options.length) {
      var list = ce("ul", "quiz-options");
      q.options.forEach(function (o) {
        var li = ce("li");
        var row = ce("div", "quiz-option");
        row.appendChild(ce("span", "quiz-option-label", o.label + "."));
        var body = ce("span", "quiz-option-text", o.text || "");
        row.appendChild(body);
        if (o.imgs && o.imgs.length) {
          var iw = ce("span", "quiz-option-imgs");
          o.imgs.forEach(function (n) { iw.appendChild(imgEl(n)); });
          body.appendChild(iw);
        }
        li.appendChild(row);
        list.appendChild(li);
      });
      preview.appendChild(list);
    }

    // 答案默认折叠
    var ansWrap = ce("div", "quiz-preview-answer");
    var toggle = ce("button", "quiz-preview-toggle", "显示答案");
    toggle.type = "button";
    var ansBody = ce("div");
    ansBody.hidden = true;

    ansBody.appendChild(ce("p", "quiz-block-title", "正确答案"));
    ansBody.appendChild(ce("p", "quiz-answer-text", answerText(q)));
    appendImgs(ansBody, q.answerImgs);
    if (hasSolution(q)) {
      ansBody.appendChild(ce("p", "quiz-block-title", "详解"));
      if (q.solution && q.solution.trim()) {
        ansBody.appendChild(ce("p", "quiz-answer-text", q.solution));
      }
      appendImgs(ansBody, q.solutionImgs);
    }

    toggle.addEventListener("click", function () {
      ansBody.hidden = !ansBody.hidden;
      toggle.textContent = ansBody.hidden ? "显示答案" : "收起答案";
    });

    ansWrap.appendChild(toggle);
    ansWrap.appendChild(ansBody);
    preview.appendChild(ansWrap);

    // 去刷这道题
    var go = ce("button", "quiz-btn", "去刷这道题 →");
    go.type = "button";
    go.addEventListener("click", function () {
      if (buildPoolById(q.id)) {
        state.stats = { answered: 0, correct: 0 };
        resetTimer();
        setMode("practice");
        window.scrollTo({ top: 0, behavior: window.siteScrollBehavior ? window.siteScrollBehavior() : "smooth" });
      }
    });
    preview.appendChild(go);

    head.addEventListener("click", function () {
      preview.hidden = !preview.hidden;
    });

    wrap.appendChild(head);
    wrap.appendChild(preview);
    return wrap;
  }

  function highlight(text, query) {
    var frag = document.createDocumentFragment();
    var t = String(text || "");
    var q = String(query || "");
    if (!q) {
      frag.appendChild(document.createTextNode(t));
      return frag;
    }
    var lower = t.toLowerCase();
    var lq = q.toLowerCase();
    var from = 0;
    while (true) {
      var i = lower.indexOf(lq, from);
      if (i < 0) break;
      if (i > from) frag.appendChild(document.createTextNode(t.slice(from, i)));
      var mark = document.createElement("mark");
      mark.textContent = t.slice(i, i + q.length);
      frag.appendChild(mark);
      from = i + q.length;
    }
    if (from < t.length) frag.appendChild(document.createTextNode(t.slice(from)));
    return frag;
  }

  /* ---------------------------- 事件绑定 ---------------------------- */

  function bindModes() {
    var modes = document.querySelectorAll(".quiz-mode");
    for (var i = 0; i < modes.length; i++) {
      modes[i].addEventListener("click", function () {
        setMode(this.getAttribute("data-mode"));
      });
    }
  }

  function bindHome() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-home-action]");
      if (!btn) return;
      var action = btn.getAttribute("data-home-action");

      if (action === "home") {
        pauseTimer();
        setView("home");
        return;
      }

      if (action === "search") {
        setView("search");
        return;
      }

      if (action === "paper") {
        var panel = $("quiz-paper");
        if (!panel) return;
        panel.hidden = !panel.hidden;
        if (!panel.hidden) {
          updatePaperTotal();
          var first = panel.querySelector(".quiz-paper-input");
          if (first) first.focus();
        }
        return;
      }

      if (action === "start") {
        state.paper = null;
        clearFilters();
        startPractice();
        return;
      }

      if (action === "wrong") {
        if (!Object.keys(state.wrong).length) {
          homeNote("还没有错题，先刷几道吧。");
          return;
        }
        state.paper = null;
        clearFilters();
        state.onlyWrong = true;
        syncChips();
        startPractice();
      }
    });
  }

  function bindPaper() {
    var panel = $("quiz-paper");
    if (panel) {
      panel.addEventListener("input", updatePaperTotal);
      panel.addEventListener("change", updatePaperTotal);
    }
    var start = $("quiz-paper-start");
    if (start) start.addEventListener("click", startPaper);

    var exit = $("quiz-paper-exit");
    if (exit) {
      exit.addEventListener("click", function () {
        state.paper = null;
        state.pos = 0;
        state.stats = { answered: 0, correct: 0 };
        resetTimer();
        buildPool();
        setView("practice");
      });
    }
  }

  function bindTimer() {
    var toggle = $("quiz-timer-toggle");
    if (toggle) {
      toggle.checked = state.timer.on;
      toggle.addEventListener("change", function () {
        state.timer.on = toggle.checked;
        saveTimerPref(state.timer.on);
        // 开关即开新一轮：正计时从 0 起，倒计时从设定时长起
        resetTimer();
        if (state.timer.on && state.view === "practice") startTimer();
        updateTimerUi();
      });
    }

    var segs = document.querySelectorAll("[data-timer-mode]");
    for (var i = 0; i < segs.length; i++) {
      segs[i].addEventListener("click", function () {
        var mode = this.getAttribute("data-timer-mode");
        if (mode !== "up" && mode !== "down") return;
        if (state.timer.mode === mode) return;
        state.timer.mode = mode;
        saveTimerMode(mode);
        resetTimer();
        if (state.timer.on && state.view === "practice") startTimer();
        updateTimerUi();
      });
    }

    var limit = $("quiz-timer-limit");
    if (limit) {
      limit.value = String(Math.round(state.timer.limit / 60000));
      limit.addEventListener("change", function () {
        var minutes = clampLimit(limit.value);
        state.timer.limit = minutes * 60000;
        limit.value = String(minutes);
        saveTimerLimit(minutes);
        resetTimer();
        if (state.timer.on && state.view === "practice") startTimer();
        updateTimerUi();
      });
    }
  }

  /* ------------------- 本机身份：显示 / 导出 / 导入 / 清理 ------------------- */

  function renderProfile() {
    var name = $("quiz-profile-name");
    if (name) {
      name.textContent = state.profile.nickname;
      name.hidden = false;
    }
    var input = $("quiz-profile-input");
    if (input) input.hidden = true;
    var code = $("quiz-profile-code");
    if (code) code.textContent = state.profile.code;
  }

  function exportData() {
    var ids = Object.keys(state.wrong);
    var payload = {
      app: CONFIG.basePath,   // 用页面路径标识题库；换题库后不会混
      version: 1,
      code: state.profile.code,
      nickname: state.profile.nickname,
      wrong: Object.keys(state.wrong),
      stats: state.records,
      exportedAt: new Date().toISOString()
    };
    var text = JSON.stringify(payload, null, 2);
    var blob = null;
    try {
      blob = new Blob([text], { type: "application/json" });
    } catch (err) { blob = null; }
    if (!blob || !window.URL || !window.URL.createObjectURL) {
      homeNote("当前浏览器不支持文件导出，请换一个浏览器再试。");
      return;
    }
    var url = window.URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "quiz-" + state.profile.code + "-" + todayStamp() + ".json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      try { window.URL.revokeObjectURL(url); } catch (err) { /* 忽略 */ }
    }, 1000);
    homeNote("已导出 " + ids.length + " 条错题；文件名里的 " +
      state.profile.code + " 是本机代号。");
  }

  function importFile(file) {
    if (!file) return;
    if (file.size > 1024 * 1024) {
      homeNote("文件超过 1MB，可能不是本页导出的错题文件。");
      return;
    }
    var reader = new FileReader();
    reader.onload = function () {
      var data = null;
      try { data = JSON.parse(String(reader.result)); } catch (err) { data = null; }
      if (!data || !Array.isArray(data.wrong)) {
        homeNote("文件格式不对：缺少 wrong 数组。");
        return;
      }
      var added = 0;
      var skipped = 0;
      data.wrong.forEach(function (id) {
        var key = String(id);
        if (!byId[key]) { skipped++; return; }
        if (!state.wrong[key]) added++;
        state.wrong[key] = 1;
      });

      // 统计按「取较大值」合并：同一文件重复导入不会把次数翻倍
      if (data.stats && typeof data.stats === "object" && !Array.isArray(data.stats)) {
        Object.keys(data.stats).forEach(function (id) {
          if (!byId[id]) return;
          var src = data.stats[id] || {};
          var a = parseInt(src.a, 10) || 0;
          var w = parseInt(src.w, 10) || 0;
          var t = parseInt(src.t, 10) || 0;
          var mine = state.records[id] || { a: 0, w: 0, t: 0 };
          state.records[id] = {
            a: Math.max(mine.a, a),
            w: Math.max(mine.w, w),
            t: Math.max(mine.t, t)
          };
        });
        saveRecords(state.records);
      }

      saveWrong(state.wrong);
      renderStats();
      updateHome();
      var from = data.code ? "（来自 " + data.code + "）" : "";
      var foreign = data.app && data.app !== CONFIG.basePath
        ? "，注意：文件来自另一份题库 " + data.app
        : "";
      homeNote("导入完成" + from + "：新增 " + added + " 条" +
        (skipped ? "，跳过 " + skipped + " 条当前题库没有的题" : "") + foreign + "。");
    };
    reader.onerror = function () { homeNote("读取文件失败。"); };
    reader.readAsText(file, "utf-8");
  }

  function clearLocalData() {
    var total = Object.keys(state.wrong).length;
    var recCount = Object.keys(state.records).length;
    if (!total && !recCount && !state.timer.on) {
      homeNote("本机没有可清除的数据。");
      return;
    }
    var msg = "将清除本机全部错题（" + total + " 条）、作答统计（" + recCount +
      " 题）与计时偏好，代号和昵称保留。确定？";
    if (!window.confirm(msg)) return;
    state.wrong = {};
    saveWrong(state.wrong);
    state.records = {};
    saveRecords(state.records);
    saveRecords(state.records);
    try {
      localStorage.removeItem(CONFIG.storageTimer);
      localStorage.removeItem(CONFIG.storageTimerMode);
      localStorage.removeItem(CONFIG.storageTimerLimit);
    } catch (err) { /* 忽略 */ }
    state.timer.on = false;
    state.timer.mode = "up";
    state.timer.limit = TIMER_LIMIT_DEFAULT * 60000;
    resetTimer();
    updateTimerUi();
    updateHome();
    homeNote("已清除本机数据，代号 " + state.profile.code + " 保持不变。");
  }

  function bindProfile() {
    saveProfile(state.profile);   // 新生成的代号立刻落盘，刷新不换号

    var name = $("quiz-profile-name");
    var input = $("quiz-profile-input");
    var renaming = false;

    function beginRename() {
      if (!input || !name) return;
      renaming = true;
      input.value = state.profile.nickname;
      name.hidden = true;
      input.hidden = false;
      input.focus();
      if (input.select) input.select();
    }

    function commitRename() {
      if (!renaming || !input) return;
      renaming = false;
      var v = String(input.value || "").trim().slice(0, 12);
      state.profile.nickname = v || defaultNickname(state.profile.code);
      saveProfile(state.profile);
      renderProfile();
    }

    function cancelRename() {
      renaming = false;
      renderProfile();
    }

    if (name) name.addEventListener("click", beginRename);
    if (input) {
      input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          commitRename();
        } else if (e.key === "Escape") {
          cancelRename();
        }
      });
      input.addEventListener("blur", commitRename);
    }

    var file = $("quiz-import-file");
    if (file) {
      file.addEventListener("change", function () {
        importFile(file.files && file.files[0]);
        file.value = "";   // 同一个文件可以重复导入
      });
    }

    var host = $("quiz-profile");
    if (host) {
      host.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-profile-action]");
        if (!btn) return;
        var action = btn.getAttribute("data-profile-action");
        if (action === "rename") beginRename();
        else if (action === "export") exportData();
        else if (action === "import" && file) file.click();
        else if (action === "clear") clearLocalData();
      });
    }
  }

  function bindSearch() {
    var input = $("quiz-search-input");
    if (!input) return;
    var clear = $("quiz-search-clear");
    var hint = $("quiz-search-hint");
    var timer = null;

    function syncChrome() {
      var hasText = input.value.trim().length > 0;
      if (clear) clear.hidden = !hasText;
      if (hint) hint.hidden = hasText;
    }

    function run() {
      doSearch(input.value);
      syncChrome();
    }

    input.addEventListener("input", function () {
      syncChrome();
      if (timer) clearTimeout(timer);
      timer = setTimeout(run, 120);
    });

    if (clear) {
      clear.addEventListener("click", function () {
        input.value = "";
        input.focus();
        if (timer) clearTimeout(timer);
        run();
      });
    }

    input.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      input.value = "";
      if (timer) clearTimeout(timer);
      run();
    });

    syncChrome();
  }

  function bindLightbox() {
    var box = $("quiz-lightbox");
    var img = $("quiz-lightbox-img");
    if (!box || !img) return;

    document.addEventListener("click", function (e) {
      var t = e.target;
      if (!t || !t.classList) return;
      if (t.classList.contains("quiz-img") || t.closest(".quiz-option-imgs")) {
        var src = t.tagName === "IMG" ? t.src : null;
        if (!src) {
          var inner = t.querySelector("img");
          src = inner ? inner.src : null;
        }
        if (src) {
          img.src = src;
          box.hidden = false;
        }
      }
    });

    box.addEventListener("click", function () {
      box.hidden = true;
      img.removeAttribute("src");
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !box.hidden) {
        box.hidden = true;
        img.removeAttribute("src");
      }
    });
  }

  function bindKeyboard() {
    document.addEventListener("keydown", function (e) {
      if (state.view !== "practice") return;
      var tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "Enter") {
        var next = document.querySelector("#quiz-practice .quiz-next");
        if (next && state.current && state.current.done) {
          e.preventDefault();
          next.click();
        }
        return;
      }

      if (/^[1-9]$/.test(e.key)) {
        var idx = parseInt(e.key, 10) - 1;
        var opts = document.querySelectorAll("#quiz-practice .quiz-option");
        if (opts[idx] && !opts[idx].disabled) {
          e.preventDefault();
          opts[idx].click();
        }
      }
    });
  }

  /* ---------------------------- URL 同步 ---------------------------- */

  function syncUrl() {
    var params = [];
    if (state.view === "search") params.push("mode=search");
    if (state.view === "practice") {
      if (state.paper) {
        params.push("paper=" + encodeURIComponent(paperParam(state.paper)));
        params.push("seed=" + state.paper.seed);
      } else {
        if (state.type) params.push("type=" + encodeURIComponent(state.type));
        if (state.onlyImg) params.push("img=1");
        if (state.onlySolution) params.push("sol=1");
        if (state.onlyWrong) params.push("wrong=1");
      }
      if (state.pool[state.pos]) {
        // 纯直达用 ?id=主键；带筛选/组卷时沿用 q，重开链接能接着同一个池往下做
        var key = params.length ? "q" : "id";
        params.push(key + "=" + encodeURIComponent(state.pool[state.pos].id));
      }
    }
    var qs = params.length ? "?" + params.join("&") : "";
    try {
      history.replaceState(null, "", CONFIG.basePath + qs);
    } catch (err) { /* 个别内核禁用 history 时忽略 */ }
  }

  function readUrl() {
    var p = {};
    var raw = location.search.replace(/^\?/, "");
    if (!raw) return p;
    raw.split("&").forEach(function (pair) {
      var kv = pair.split("=");
      p[decodeURIComponent(kv[0])] = decodeURIComponent(kv[1] || "");
    });
    return p;
  }

  /* ---------------------------- 初始化 ---------------------------- */

  // 数据集元信息落到页脚：题量按实际数组算，版本 / 来源取自 QUIZ_DATA。
  function renderMeta() {
    var host = $("quiz-foot");
    if (!host) return;
    var bits = ["共 " + QS.length + " 题"];
    if (DATA.generated) bits.push("数据版本 " + DATA.generated);
    if (DATA.source) bits.push("原卷：" + DATA.source);
    host.textContent = bits.join(" · ");
    if (DATA.total && DATA.total !== QS.length) {
      console.warn("QUIZ_DATA.total 与题目数组长度不一致：", DATA.total, QS.length);
    }
  }

  function init() {
    var p = readUrl();

    if (p.type) state.type = p.type;
    if (p.img === "1") state.onlyImg = true;
    if (p.sol === "1") state.onlySolution = true;
    if (p.wrong === "1") state.onlyWrong = true;
    if (p.paper) state.paper = parsePaper(p.paper, p.seed);

    syncChips();
    buildPool();

    // 按 ID 直达：id 优先于 q，且不套筛选条件，直接落到那道题（交接文档 4.1）；
    // q 是旧链接的别名，能落在当前筛选池里就不拆池，否则才退回全库。
    var wantTarget = p.id || p.q;
    var targetId = resolveTarget(wantTarget);
    if (targetId && p.id) {
      buildPoolById(targetId);
    } else if (targetId && !locateInPool(targetId)) {
      buildPoolById(targetId);
    } else if (wantTarget && !targetId) {
      showNotice("没有找到 ID 为 " + wantTarget + " 的题目，可能是题库版本不同。");
    }

    bindModes();
    bindFilters();
    bindHome();
    bindPaper();
    bindTimer();
    bindProfile();
    bindStats();
    bindIntro();
    bindSearch();
    bindLightbox();
    bindKeyboard();

    loadQuote();
    migrateRecords();
    renderMeta();
    renderProfile();
    renderStats();
    updateHome();
    updatePaperTotal();
    updateTimerUi();

    if (wantTarget && !targetId) {
      setView("home");   // 失效 ID：留在首页，让提示可见
    } else if (state.paper) {
      setView("practice");
    } else if (p.mode === "search") {
      setView("search");
    } else if (p.mode === "practice" || targetId || p.type ||
               p.onlyImg || p.onlySolution || p.onlyWrong) {
      setView("practice");
    } else {
      setView("home");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
