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
  // 邮箱由用户名 + 域名拼接，@ 走转义，源码里不出现完整地址（防爬）
  function buildEmail(user, domain) {
    return user && domain ? user + "\u0040" + domain : "";
  }
  var STORAGE_PREFIX = quizAttr("data-quiz-storage", "quiz");

  var CONFIG = {
    dataGlobal: quizAttr("data-quiz-data", "QUIZ_DATA"),
    basePath: quizAttr("data-quiz-base", "/quiz/"),
    imgPrefix: quizAttr("data-quiz-img", "/assets/quiz/img/"),
    storageWrong: STORAGE_PREFIX + "WrongSet",
    storageWrongStreak: STORAGE_PREFIX + "WrongStreak",  // 错题连对次数（连对3次移出）
    storageMarks: STORAGE_PREFIX + "Marks",
    storageProfile: STORAGE_PREFIX + "Profile",
    storageStats: STORAGE_PREFIX + "Stats",
    storageIntro: STORAGE_PREFIX + "IntroSeen",
    storageSessions: STORAGE_PREFIX + "Sessions",   // 每次交卷的答卷快照（做题记录）
    storageProgress: STORAGE_PREFIX + "Progress",   // 进行中的断点：题池/位置/作答/筛选
    storageImmersive: STORAGE_PREFIX + "Immersive",   // 沉浸模式开关（刷新后仍保持）
    storageSlowLoad: STORAGE_PREFIX + "SlowLoadSeen",   // 首屏「首次加载慢」提示已说过
    storageTimer: STORAGE_PREFIX + "TimerOn",
    storageAutoNext: STORAGE_PREFIX + "AutoNext",
    storageShuffle: STORAGE_PREFIX + "ShuffleOptions",
    storagePrecise: STORAGE_PREFIX + "PreciseSearch",
    storageTimerMode: STORAGE_PREFIX + "TimerMode",
    storageTimerLimit: STORAGE_PREFIX + "TimerLimit",
    types: ["single", "judge", "numeric", "match", "short"],
    labels: { single: "选择", judge: "判断", numeric: "数值", match: "匹配", short: "填空" },
    // 题目「反馈」跳到独立 /feedback/ 页（刷题页不放反馈区，避免误触），
    // 带题号 / ID / 题干过去。这里只作为「是否显示反馈按钮」的开关：
    // 邮箱两段写在 HTML、@ 用 \u0040 拼接，留空则整站反馈入口不显示。
    email: buildEmail(quizAttr("data-quiz-email-user", ""), quizAttr("data-quiz-email-domain", "")),
    // 搜索空结果时的示例词：由各题库页面自己给，别在引擎里写死某一科的关键词
    searchHints: quizAttr("data-quiz-search-hints", "")
  };

  var DATA = window[CONFIG.dataGlobal];
  if (!DATA || !DATA.questions || !DATA.questions.length) return;

  var QS = DATA.questions;
  // 题库是否带科目分类：只要有一条题有 subject 就启用，机械题库自动关闭
  var HAS_SUBJECT = QS.some(function (q) { return q.subject === "ai" || q.subject === "cs"; });
  var IMG_PREFIX = CONFIG.imgPrefix;
  var WRONG_KEY = CONFIG.storageWrong;
  var MARKS_KEY = CONFIG.storageMarks;
  var PROFILE_KEY = CONFIG.storageProfile;
  var RECORDS_KEY = CONFIG.storageStats;
  var INTRO_KEY = CONFIG.storageIntro;
  var INTRO_LIMIT = 3;   // 引导自动出现 3 次，之后只从首页「项目简介」手动打开

  var TYPE_LABEL = CONFIG.labels;
  // 题库类别标签：只有数据带 subject 字段的题库（AI 题库）才用得到，
  // 机械题库无此字段，筛选行会被 bindFilters 自动隐藏。
  var SUBJECT_LABEL = { ai: "人工智能", cs: "计算机基础" };
  // 章节标签：从题库 chapter 字段动态收集，机械题库无此字段时整行筛选自动隐藏。
  // 顺序沿用题库出现顺序（题库按 c1→c10 排列，天然就是课程章节序）。
  var CHAPTERS = (function () {
    var seen = {}, order = [];
    for (var i = 0; i < QS.length; i++) {
      var c = QS[i].chapter;
      if (c && !seen[c]) { seen[c] = 1; order.push(c); }
    }
    return order;
  })();
  var HAS_CHAPTER = CHAPTERS.length > 0;
  // 知识点按科目分组：AI 与 CS 的知识点键不复用，
  // 因此「全部」模式下选任一知识点也只会命中对应科目的题，不会串科。
  var SUBJECT_POINTS = (function () {
    var map = { ai: [], cs: [] };
    var seen = { ai: {}, cs: {} };
    for (var i = 0; i < QS.length; i++) {
      var q = QS[i];
      var s = q.subject === "cs" ? "cs" : "ai";
      var ps = q.points || [];
      for (var j = 0; j < ps.length; j++) {
        if (ps[j] && !seen[s][ps[j]]) { seen[s][ps[j]] = 1; map[s].push(ps[j]); }
      }
    }
    map.ai.sort(function (a, b) { return a.localeCompare(b, "zh"); });
    map.cs.sort(function (a, b) { return a.localeCompare(b, "zh"); });
    return map;
  })();
  var HAS_POINT = SUBJECT_POINTS.ai.length + SUBJECT_POINTS.cs.length > 0;
  var CHAPTER_LABEL = {
    c1: "第1章 概述", c2: "第2章 数据基础", c3: "第3章 计算基础",
    c4: "第4章 符号智能", c5: "第5章 机器学习", c6: "第6章 神经网络",
    c7: "第7章 生成式", c8: "第8章 行为与群智能", c9: "第9章 系统与应用",
    c10: "综合补充"
  };
  function chapterLabel(c) { return CHAPTER_LABEL[c] || c; }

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

  // 填空判分用的归一化：抽取时答案可能带「：a.」这种选项前缀，题干里也常有全角标点。
  // 统一剥前缀、去空白与标点、全角转半角、大小写归一，再比较。
  function normalizeFill(s) {
    return String(s == null ? "" : s)
      .replace(/^\s*[：:]\s*[a-dA-D]?\s*[.．、]?\s*/, "")
      .replace(/[\s\u3000]/g, "")
      .replace(/[，,。．\.、；;：:！!？?（）()\[\]【】"'“”‘’_—\-]/g, "")
      .replace(/[０-９Ａ-Ｚａ-ｚ]/g, function (c) {
        return String.fromCharCode(c.charCodeAt(0) - 0xFEE0);
      })
      .toLowerCase();
  }

  // 填空题判分：答案可能有多种写法（「//」是操作步骤分隔，「、」，「，」列多个要点），
  // 命中任一种即算对；长答案则允许用户输入其中一个要点（至少 2 字，避免单字误判）。
  function fillCorrect(user, answer) {
    var u = normalizeFill(user);
    if (!u) return false;
    var parts = String(answer || "").split(/\/\/|\/|；|;|，|,|、/)
      .map(normalizeFill).filter(Boolean);
    if (!parts.length) return false;
    return parts.some(function (p) {
      return p === u || (p.length >= 2 && u.length >= 2 &&
        (p.indexOf(u) >= 0 || u.indexOf(p) >= 0));
    });
  }

  // 计算 / 简答题的关键词判分：命中 keyTerms 里至少 keyMin 个即算对。
  // 关键词用 normalizeFill 归一化后做子串匹配，用户答案里包含该关键词即可——
  // 计算题结果写法多样（"0.5,0.5" 也可能写成 "(0.5, 0.5)"），按归一化后的
  // 数字串 / 术语命中，避免要求逐字一致。keyTerms 由题库逐题提供，来自官方答案要点。
  function keyTermsCorrect(user, q) {
    var terms = q.keyTerms || [];
    var need = q.keyMin || 1;
    if (!terms.length) return false;
    var u = normalizeFill(user);
    if (!u) return false;
    var hit = 0;
    for (var i = 0; i < terms.length; i++) {
      var t = normalizeFill(terms[i]);
      if (t && u.indexOf(t) >= 0) hit++;
    }
    return hit >= need;
  }

  // 「含图」只看题干图与选项图：答案图 / 详解图不算题目本身带图
  function hasImgs(q) {
    if (q.stemImgs && q.stemImgs.length) return true;
    for (var i = 0; i < (q.options || []).length; i++) {
      if (q.options[i].imgs && q.options[i].imgs.length) return true;
    }
    return false;
  }

  // 科目徽章：题库带 subject 字段且值合法时，返回一个胶囊元素（AI/计算机基础分色）；
  // 机械题库无此字段，返回 null，题卡/搜索卡都不显示，避免无关标签。
  function subjectBadge(q) {
    if (!q.subject) return null;
    var label = SUBJECT_LABEL[q.subject];
    if (!label) return null;
    var cls = q.subject === "cs" ? "quiz-badge quiz-badge--cs" : "quiz-badge quiz-badge--subject-ai";
    return ce("span", cls, label);
  }

  function hasSolution(q) {
    // 用剥掉旧 AI 前缀后的正文判断：前缀本身不算解析，避免数据里只剩前缀时
    // 渲染出「详解」空块 + 一个孤零零的胶囊。
    var text = solutionText(q);
    return !!text.replace(/\s/g, "") ||
      !!(q.solutionImgs && q.solutionImgs.length);
  }

  // 选择题里 10 道原卷没给出可用答案；判断/数值里也有个别空答案。
  // 这类题只展示、不判分。
  function isAutoGradable(q) {
    if (q.type === "single") return !!(q.answerLetters && q.answerLetters.length);
    if (q.type === "judge") return !!norm(q.answer);
    if (q.type === "numeric") return !!norm(q.answer);
    if (q.type === "match") return matchRows(q).length > 0;
    if (q.type === "short") {
      if (q.keyMode === "terms") return !!(q.keyTerms && q.keyTerms.length);  // 计算/简答按关键词判
      return !!normalizeFill(q.answer);   // 填空，有答案即可判
    }
    return false;
  }

  function answerText(q) {
    // 抽取时有的答案前面带「：a.」这种选项代号，展示时剥掉，不影响判分
    var t = (q.answer || "").trim().replace(/^\s*[：:]\s*[a-dA-D]?\s*[.．、]?\s*/, "");
    if (t) return t;
    // 原卷里有一批答案只给了图、没有文字：不能说「没给答案」，要说清楚是没文字
    return (q.answerImgs && q.answerImgs.length)
      ? "（无文字答案，见下图）"
      : "（原卷未给出答案）";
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

  /* -------------------- 抽题权重与错题掌握度 --------------------
     参考主流组卷引擎的「带约束加权抽取」：候选集先按可判分过滤，
     再用近期作答历史降权、未做/错题加权，最后在分层配额内洗牌。
     不硬排除近期做过的题，避免题库按标签分层后凑不齐配额。 */
  var GRADABLE_QS = QS.filter(isAutoGradable);
  var RECENT_WINDOW = 3;   // 最近 3 次答卷视为「近期做过」

  function recentQuestionIds() {
    var seen = {};
    state.sessions.slice(0, RECENT_WINDOW).forEach(function (s) {
      (s.items || []).forEach(function (it) { seen[it.id] = 1; });
    });
    return seen;
  }

  function questionWeight(q, recent) {
    var w = 1;
    var r = state.records[q.id];
    if (r && r.a) w += 0.35;          // 未做过的题优先
    if (state.wrong[q.id]) w += 0.6;  // 错题加权
    if (recent[q.id]) w *= 0.2;       // 近期做过降权，不硬排除
    return w;
  }

  // Math.random() ** (1 / weight) 排序：权重高的更容易排前
  function weightedShuffle(list, rand, recent) {
    var r = recent || recentQuestionIds();
    return list.map(function (q) {
      return { q: q, key: Math.pow(rand(), 1 / Math.max(0.05, questionWeight(q, r))) };
    }).sort(function (a, b) { return b.key - a.key; }).map(function (x) { return x.q; });
  }

  // 错题三态：待复习（连对 0 次）/ 巩固中（连对 1–2 次）/ 即将掌握（还没移出时）
  function wrongStage(id) {
    var n = state.wrongStreak[id] || 0;
    return n <= 0 ? { key: 0, label: "待复习" } :
           { key: n, label: "巩固中 " + n + "/" + WRONG_STREAK };
  }

  // 错题排序：待复习优先 → 错得多优先 → 最近错优先 → 题号
  function wrongCompare(a, b) {
    var sa = wrongStage(a.id).key, sb = wrongStage(b.id).key;
    if (sa !== sb) return sa - sb;
    var wa = wrongWeight(a.id), wb = wrongWeight(b.id);
    if (wa !== wb) return wb - wa;
    var ta = (state.records[a.id] && state.records[a.id].t) || 0;
    var tb = (state.records[b.id] && state.records[b.id].t) || 0;
    if (ta !== tb) return tb - ta;
    return a.no - b.no;
  }

  // 图片渲染前挂动画占位（CSS 骨架），load 后摘掉；缓存命中则立即摘掉。
  // onError 可选：返回 true 表示已换 src（如缩略图回退原图），继续等下一张加载。
  // 所有题目图片统一走这里，避免每张图各自处理加载态。
  function watchImgLoad(img, onError) {
    // 统一动画占位：加载中挂 .quiz-img-loading（骨架微光），
    // 加载完成后换 .is-loaded（淡入显示）；回退原图时重新进入占位态。
    function done() {
      img.classList.remove("quiz-img-loading");
      img.classList.add("is-loaded");
    }
    function bind() {
      img.classList.remove("is-loaded");
      img.classList.add("quiz-img-loading");
      if (img.complete && img.naturalWidth > 0) { done(); return; }
      img.addEventListener("load", done, { once: true });
      img.addEventListener("error", function () {
        if (onError && onError()) { bind(); return; }  // 换了 src，重新等加载
        done();
      }, { once: true });
    }
    bind();
  }

  function imgEl(name, cls) {
    var img = ce("img", cls || "quiz-img");
    img.src = IMG_PREFIX + name;
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    watchImgLoad(img);
    return img;
  }

  // 缩略图路径拼装抽出来，渲染与预热共用，保证两处 URL 完全一致（预热命中缓存的前提）
  function thumbSrc(name) {
    var base = String(name || "");
    var dot = base.lastIndexOf(".");
    var small = dot > 0 ? base.slice(0, dot) + ".jpg" : base + ".jpg";
    return { thumb: IMG_PREFIX + "thumb/" + small, full: IMG_PREFIX + base };
  }

  // 搜索结果缩略图：加载 img/thumb/ 下的小 JPEG（显示框只有 76×58，原图整页 PNG
  // 单张可达几百 KB，搜索结果全量展示时并发拉原图是卡顿主因）。缩略图缺失时回退原图。
  // 放大查看走展开预览里的完整图，缩略图本身不放大，和原来行为一致。
  function thumbImgEl(name, cls, deferSrc) {
    var img = ce("img", cls || "quiz-img");
    var src = thumbSrc(name);
    // 搜索结果由分级队列统一赋 src，保证「先首屏缩略图、后缓慢加载」的顺序
    if (!deferSrc) img.src = src.thumb;
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    // 缩略图失败就回退原图；占位保持到回退图加载完（watchImgLoad 会重新监听）
    watchImgLoad(img, function () {
      if (img.src !== src.full) { img.src = src.full; return true; }
      return false;
    });
    return img;
  }

  function appendImgs(host, names, cls) {
    if (!names || !names.length) return;
    var wrap = ce("div", "quiz-imgs");
    names.forEach(function (n) { wrap.appendChild(imgEl(n, cls)); });
    host.appendChild(wrap);
  }

  /* ---------------------------- 图片预取 ----------------------------

     题干与选项的图是 loading="lazy" 的，翻到下一题时才去拉，网慢时那一下
     会白一块。这里在渲染当前题时，顺手把「当前题 + 后 2 题」的图用
     new Image() 拉进浏览器缓存 —— 只发请求、不插 DOM，翻页时直接命中缓存。
     当前题也一起拉，是为了答案 / 详解里的图（点「看答案」时不白）。
     同一张图只请求一次；省流量模式与 2G 下不预取。 */

  var PRELOAD_AHEAD = 2;     // 往后预取几题
  var preloaded = {};        // 已经发过请求的 src

  function preloadQImages(q) {
    if (!q) return;
    var names = [].concat(q.stemImgs || [], q.answerImgs || [], q.solutionImgs || []);
    (q.options || []).forEach(function (opt) {
      names = names.concat(opt.imgs || []);
    });
    for (var i = 0; i < names.length; i++) {
      var src = IMG_PREFIX + names[i];
      if (preloaded[src]) continue;
      preloaded[src] = 1;
      var img = new Image();
      img.decoding = "async";
      img.src = src;
    }
  }

  function preloadAhead() {
    var conn = navigator.connection;
    // 省流量 / 2G：不预取，按需加载更划算
    if (conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ""))) return;
    if (!state.pool.length) return;
    for (var i = 0; i <= PRELOAD_AHEAD; i++) {
      preloadQImages(state.pool[state.pos + i]);
    }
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

  // 错题连对次数：与 wrong 分开存，不动原有错题集结构（id:1）。
  // 答对一次 +1，答错清零，连对 3 次把该题移出错题本（与离线题库 / dajiba 口径一致）。
  var STREAK_KEY = CONFIG.storageWrongStreak;
  var WRONG_STREAK = 3;
  function loadWrongStreak() {
    try { return JSON.parse(localStorage.getItem(STREAK_KEY) || "{}") || {}; } catch (err) { return {}; }
  }
  function saveWrongStreak(map) {
    try { localStorage.setItem(STREAK_KEY, JSON.stringify(map)); } catch (err) { /* 忽略 */ }
  }

  // 收藏（标记）与错题分开存：错题是判分结果，收藏是主观想再看
  function loadMarks() {
    var map = {};
    try {
      var raw = localStorage.getItem(MARKS_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      (arr || []).forEach(function (key) {
        if (byId[key]) map[key] = 1;
      });
    } catch (err) {
      return {};
    }
    return map;
  }

  function saveMarks(map) {
    try {
      localStorage.setItem(MARKS_KEY, JSON.stringify(Object.keys(map)));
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

  // 错题本按掌握度拆两档：待复习（连对 0 次）与巩固中（连对 1–2 次）
  function wrongStageCounts() {
    var pending = 0, consolidating = 0;
    Object.keys(state.wrong).forEach(function (id) {
      if ((state.wrongStreak[id] || 0) > 0) consolidating++;
      else pending++;
    });
    return { pending: pending, consolidating: consolidating };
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
      var st = wrongStageCounts();
      line.textContent = "共作答 " + s.attempts + " 次，累计答错 " + s.errors +
        " 次；错 1 次 " + s.once + " 题，错 2 次 " + s.twice +
        " 题，错 3 次以上 " + s.more + " 题。错题本：待复习 " + st.pending +
        " 题、巩固中 " + st.consolidating + " 题（连对 " + WRONG_STREAK + " 次自动移出）。";
    }

    // 按隐性标签给薄弱分布，每项直接带「练 10 题」，让统计落到动作
    var tagHost = $("quiz-stats-tags");
    if (tagHost) {
      var rows = tagStats(state.sessions);
      tagHost.textContent = "";
      tagHost.hidden = !rows.length;
      if (rows.length) {
        tagHost.appendChild(ce("p", "quiz-stats-line", "按题型 / 视图类别的作答分布（从弱到强）："));
        tagHost.appendChild(buildTagDrillList(rows));
      }
    }

    // 错题本为空时，导出 / 打印按钮置灰
    var hasWrong = Object.keys(state.wrong).length > 0;
    ["export-wrong", "print-wrong"].forEach(function (action) {
      var btn = document.querySelector('[data-stats-action="' + action + '"]');
      if (!btn) return;
      btn.disabled = !hasWrong;
      btn.title = hasWrong ? "" : "错题本是空的";
    });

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
      } else if (action === "export-wrong") {
        exportWrongMd();
      } else if (action === "print-wrong") {
        exportWrongPdf();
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

  /* ------------------- 错题本：导出 Markdown / 打印 ------------------- */

  function fmtNow() {
    var d = new Date();
    function p(n) { return (n < 10 ? "0" : "") + n; }
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) +
      " " + p(d.getHours()) + ":" + p(d.getMinutes());
  }

  // 错题按错误次数从多到少；同次数按题号，导出与重刷顺序一致
  function wrongList() {
    var list = QS.filter(function (q) { return !!state.wrong[q.id]; });
    list.sort(function (a, b) {
      return (wrongWeight(b.id) - wrongWeight(a.id)) || (a.no - b.no);
    });
    return list;
  }

  function imgAbs(name) {
    var path = IMG_PREFIX.charAt(0) === "/" ? IMG_PREFIX : "/" + IMG_PREFIX;
    return (location.origin || "") + path + name;
  }

  function downloadText(filename, text, mime) {
    var blob = null;
    // BOM：Windows 记事本打开 md 不会把中文认成乱码
    try { blob = new Blob(["\ufeff" + text], { type: mime }); } catch (err) { blob = null; }
    if (!blob || !window.URL || !window.URL.createObjectURL) {
      homeNote("当前浏览器不支持文件导出，请换一个浏览器再试。");
      return;
    }
    var url = window.URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      try { window.URL.revokeObjectURL(url); } catch (err) { /* 忽略 */ }
    }, 1000);
  }

  function buildWrongMarkdown() {
    var list = wrongList();
    var lines = ["# " + bankName() + " · 错题本", ""];
    lines.push("- 导出时间：" + fmtNow());
    lines.push("- 共 " + list.length + " 题，按错误次数从多到少排");
    lines.push("- 本机代号：" + state.profile.code);
    lines.push("");

    list.forEach(function (q) {
      lines.push("---", "");
      lines.push("## 第 " + q.no + " 题（错 " + wrongWeight(q.id) + " 次）· " +
        (TYPE_LABEL[q.type] || q.type), "");
      if (q.stem) lines.push(q.stem, "");
      (q.stemImgs || []).forEach(function (n) {
        lines.push("![第 " + q.no + " 题图](" + imgAbs(n) + ")", "");
      });
      (q.options || []).forEach(function (opt) {
        lines.push("- " + opt.label + ". " + (opt.text || ""));
        (opt.imgs || []).forEach(function (n) {
          lines.push("  ![](" + imgAbs(n) + ")");
        });
      });
      if (q.options && q.options.length) lines.push("");
      lines.push("**答案**：" + answerText(q), "");
      (q.answerImgs || []).forEach(function (n) { lines.push("![](" + imgAbs(n) + ")", ""); });
      if (hasSolution(q)) {
        var solText = solutionText(q);
        if (solText.trim()) lines.push("**详解**：" + solText, "");
        (q.solutionImgs || []).forEach(function (n) { lines.push("![](" + imgAbs(n) + ")", ""); });
        if (isAiSolution(q)) lines.push("> AI 生成解析，仅供参考", "");
      }
    });

    return lines.join("\n");
  }

  function exportWrongMd() {
    var list = wrongList();
    if (!list.length) {
      homeNote("错题本是空的，先刷几道吧。");
      return;
    }
    downloadText("quiz-wrong-" + state.profile.code + "-" + todayStamp() + ".md",
      buildWrongMarkdown(), "text/markdown;charset=utf-8");
    homeNote("已导出 " + list.length + " 道错题；图片是站点链接，断网时看不到。");
  }

  // 题库名：首页 kicker 就是各页自己的名字（机械工程题库 / 人工智能与计算科学 · 题库），
  // 不要在引擎里写死某个题库的名字。
  function bankName() {
    var el = document.querySelector(".quiz-home-kicker");
    var name = el ? (el.textContent || "").trim() : "";
    return name || "题库";
  }

  // 错题导出 PDF：走浏览器打印 -> 目标选「另存为 PDF」。
  // 不引 jsPDF 之类的库：中文要额外塞几 MB 字体，还不一定能排版公式，
  // 浏览器自带的打印排版对中文和分页反而更稳。
  function exportWrongPdf() {
    var list = wrongList();
    if (!list.length) {
      homeNote("错题本是空的，先刷几道吧。");
      return;
    }
    if (!window.print) {
      homeNote("当前浏览器不支持打印，改用「导出错题 .md」吧。");
      return;
    }

    var old = document.getElementById("quiz-print");
    if (old && old.parentNode) old.parentNode.removeChild(old);

    var wrap = ce("div", "quiz-print");
    wrap.id = "quiz-print";
    wrap.appendChild(ce("h1", null, bankName() + " · 错题本"));
    wrap.appendChild(ce("p", "quiz-print-meta",
      "导出时间：" + fmtNow() + " · 共 " + list.length + " 题 · 按错误次数排序 · 代号 " +
      state.profile.code));

    list.forEach(function (q) {
      var item = ce("article", "quiz-print-item");
      item.appendChild(ce("h2", null, "第 " + q.no + " 题（错 " +
        wrongWeight(q.id) + " 次）· " + (TYPE_LABEL[q.type] || q.type)));
      item.appendChild(ce("p", "quiz-print-stem", q.stem || ""));
      appendImgs(item, q.stemImgs, "quiz-print-img");

      if (q.options && q.options.length) {
        var ul = ce("ul", "quiz-print-options");
        q.options.forEach(function (opt) {
          var li = ce("li", null, opt.label + ". " + (opt.text || ""));
          if (opt.imgs && opt.imgs.length) {
            var iw = ce("span", "quiz-print-opt-imgs");
            opt.imgs.forEach(function (n) { iw.appendChild(imgEl(n, "quiz-print-img")); });
            li.appendChild(iw);
          }
          ul.appendChild(li);
        });
        item.appendChild(ul);
      }

      item.appendChild(ce("p", "quiz-print-answer", "答案：" + answerText(q)));
      appendImgs(item, q.answerImgs, "quiz-print-img");
      if (hasSolution(q)) {
        var solText = solutionText(q);
        if (solText.trim()) {
          item.appendChild(ce("p", "quiz-print-solution", "详解：" + solText));
        }
        appendImgs(item, q.solutionImgs, "quiz-print-img");
        if (isAiSolution(q)) {
          item.appendChild(ce("p", "quiz-print-ai-note", "AI 生成解析 · 仅供参考"));
        }
      }
      wrap.appendChild(item);
    });

    // 打印层平时是 display:none，懒加载图不会去取；改成 eager 并等加载完再调起打印，
    // 否则图片位置会印成空白。
    var imgs = wrap.querySelectorAll("img");
    for (var i = 0; i < imgs.length; i++) imgs[i].loading = "eager";

    document.body.appendChild(wrap);
    document.body.classList.add("quiz-printing");

    // 打印对话框里「另存为 PDF」默认拿 document.title 当文件名，
    // 临时换成一个能认的标题，打印结束（含取消）再还原。
    var oldTitle = document.title;
    document.title = "错题本-" + state.profile.code + "-" + todayStamp();

    var cleanup = function () {
      document.body.classList.remove("quiz-printing");
      document.title = oldTitle;
      if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup);

    var printed = false;
    function goPrint() {
      if (printed) return;
      printed = true;
      // 打印对话框里把「目标 / 打印机」换成「另存为 PDF」就是导出 PDF，
      // 这句只在屏幕上显示（.quiz-print 里没有它），不会印进纸面。
      homeNote("在打印对话框里把「目标」选成「另存为 PDF」，即可得到 PDF。");
      window.print();
    }

    var pending = imgs.length;
    if (!pending) {
      goPrint();
      return;
    }
    var tick = function () {
      pending--;
      if (pending <= 0) goPrint();
    };
    for (var j = 0; j < imgs.length; j++) {
      if (imgs[j].complete) { tick(); continue; }
      imgs[j].addEventListener("load", tick);
      imgs[j].addEventListener("error", tick);
    }
    // 网络慢也最多等 2.5 秒，别让打印按钮看起来没反应
    setTimeout(goPrint, 2500);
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

  /* ------------------------- 首次加载慢提示 ------------------------- */

  // 题库数据整份同步加载，头一回必然慢几秒；提示只在「还没加载过」时出现。
  // 走到这里说明数据已经就绪，把提示撤掉并记一笔，下次连出现都不用出现。
  // 撤销走 html 上的标记（quiz.css 里一条 display:none），不碰 DOM 结构。
  function markSlowLoadSeen() {
    document.documentElement.setAttribute("data-quiz-slow-seen", "1");
    try {
      localStorage.setItem(CONFIG.storageSlowLoad, "1");
    } catch (err) { /* 隐私模式下写不进去，下次照常提示 */ }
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

  // 首页开关与刷题工具栏按钮共用；开关即开新一轮
  function setTimerOn(on) {
    state.timer.on = !!on;
    saveTimerPref(state.timer.on);
    resetTimer();
    if (state.timer.on && state.view === "practice") startTimer();
    updateTimerUi();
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

  function loadAutoNext() {
    try {
      return localStorage.getItem(CONFIG.storageAutoNext) === "1";
    } catch (err) {
      return false;
    }
  }

  function saveAutoNext(on) {
    try {
      localStorage.setItem(CONFIG.storageAutoNext, on ? "1" : "0");
    } catch (err) { /* 隐私模式下忽略 */ }
  }

  // 首页开关与刷题底栏开关都走这里，状态始终一致
  function setAutoNext(on) {
    state.autoNext = !!on;
    saveAutoNext(state.autoNext);
    if (!state.autoNext) clearAutoNext();
    var inputs = document.querySelectorAll("[data-auto-next]");
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].checked = state.autoNext;
      inputs[i].setAttribute("aria-pressed", state.autoNext ? "true" : "false");
    }
    var btn = $("quiz-dock-auto");
    if (btn) {
      btn.classList.toggle("is-on", state.autoNext);
      btn.setAttribute("aria-pressed", state.autoNext ? "true" : "false");
      btn.title = state.autoNext
        ? "答对自动下一题：已开（点击关闭）"
        : "答对自动下一题：已关（点击开启）";
    }
  }

  // 选项打乱开关：与自动跳题同款，首页 checkbox 与工具栏按钮都走这里。
  // 打乱只改「显示顺序」，每个选项的原始 label 始终跟着它自己的内容，
  // 判分仍用 answerLetters 对比 selected（都是原始 label），答案绝不会错乱。
  function loadShuffle() {
    try {
      return localStorage.getItem(CONFIG.storageShuffle) === "1";
    } catch (err) {
      return false;
    }
  }

  function saveShuffle(on) {
    try {
      localStorage.setItem(CONFIG.storageShuffle, on ? "1" : "0");
    } catch (err) { /* 隐私模式下忽略 */ }
  }

  function setShuffle(on) {
    state.shuffleOptions = !!on;
    saveShuffle(state.shuffleOptions);
    var inputs = document.querySelectorAll("[data-shuffle-options]");
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].checked = state.shuffleOptions;
      inputs[i].setAttribute("aria-pressed", state.shuffleOptions ? "true" : "false");
    }
    var btn = $("quiz-shuffle-toggle");
    if (btn) {
      btn.classList.toggle("is-on", state.shuffleOptions);
      btn.setAttribute("aria-pressed", state.shuffleOptions ? "true" : "false");
      btn.title = state.shuffleOptions
        ? "选项顺序：已打乱（点击关闭）"
        : "选项顺序：原题顺序（点击打乱）";
    }
    // 当前题还没作答就立即重排，已作答则等下一题，避免打断作答中的选择
    if (state.view === "practice" && state.current && !state.current.done) {
      renderPractice();
    }
  }

  // 搜索模式切换：精准 = 关键词与某字段严格相等（不多不少）；模糊 = 包含即可。
  // 只在搜索视图可见，状态存 localStorage，切换后立刻用当前输入重搜。
  function loadPrecise() {
    try {
      return localStorage.getItem(CONFIG.storagePrecise) === "1";
    } catch (err) {
      return false;
    }
  }

  function savePrecise(on) {
    try {
      localStorage.setItem(CONFIG.storagePrecise, on ? "1" : "0");
    } catch (err) { /* 隐私模式下忽略 */ }
  }

  function setPrecise(on) {
    state.preciseSearch = !!on;
    savePrecise(state.preciseSearch);
    var btn = $("quiz-precise-toggle");
    if (btn) {
      btn.classList.toggle("is-on", state.preciseSearch);
      btn.setAttribute("aria-pressed", state.preciseSearch ? "true" : "false");
      btn.textContent = state.preciseSearch ? "精准" : "模糊";
      btn.title = state.preciseSearch
        ? "精准搜索：结果与关键词完全一致（点击改模糊）"
        : "模糊搜索：包含关键词或相似即可（点击改精准）";
    }
    var input = $("quiz-search-input");
    if (input && input.value.trim()) doSearch(input.value);
  }

  // 生成当前题的选项显示顺序。原始 label 不动，只在开启时洗牌数组顺序。
  function displayOptionsFor(q) {
    var opts = (q.options || []).slice();
    // 从搜索点进来的那道题按原题顺序展示，不受全局打乱开关影响；只生效一次
    if (state.keepOriginalOnce) {
      state.keepOriginalOnce = false;
      return opts;
    }
    if (state.shuffleOptions && opts.length > 1) {
      opts = shuffled(opts, Math.random);
    }
    return opts;
  }

  var AUTO_NEXT_DELAY = 900;   // 留一点时间让用户看到「回答正确」

  function scheduleAutoNext(correct) {
    clearAutoNext();
    if (!correct || !state.autoNext) return;
    state.autoTimer = setTimeout(function () {
      state.autoTimer = null;
      nextQuestion();
    }, AUTO_NEXT_DELAY);
  }

  function clearAutoNext() {
    if (state.autoTimer) {
      clearTimeout(state.autoTimer);
      state.autoTimer = null;
    }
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

  var GROUP_SIZE = 50;
  // 随机抽题预设模板：每项合计 50 题，复用 buildPaperPool 按题型配额随机抽
  var GROUP_TEMPLATES = [
    { key: "standard", name: "标准 50", desc: "选择 30 · 判断 15 · 数值填空 5",
      counts: { single: 30, judge: 15, numeric: 5 } },
    { key: "choice", name: "选择为主", desc: "选择 40 · 判断 8 · 数值填空 2",
      counts: { single: 40, judge: 8, numeric: 2 } },
    { key: "balanced", name: "均衡覆盖", desc: "选择 20 · 判断 20 · 数值填空 10",
      counts: { single: 20, judge: 20, numeric: 10 } }
  ];

  var state = {
    view: "home",        // home | practice | search | records | session | list
    mode: "practice",    // 兼容旧逻辑：practice | search
    type: "",
    subject: "",         // 科目筛选："" 全部 | ai 人工智能 | cs 计算机基础
    chapter: "",         // 章节筛选："" 全部 | c1..c10
    point: "",           // 细知识点筛选："" 全部 | 具体知识点（随 chapter 联动）
    onlyImg: false,
    onlySolution: false,
    onlyWrong: false,
    onlyMark: false,
    onlyUndone: false,  // 只刷未做过的题
    filtersOpen: false,  // 筛选条是否展开：默认收起，把屏幕留给题目
    immersive: loadImmersive(),  // 沉浸模式：隐藏一切干扰只留题目（刷新后保持）
    paper: null,         // { counts: {single: 10, ...}, seed: 123 } 或 null
    pool: [],
    pos: 0,
    group: 0,                    // 当前组号（0 起，固定 50 题一组）
    templateKey: loadTemplateKey(),  // 随机抽题预设模板
    exam: null,                      // 模拟考试：{ total, minutes, mode, templateKey, seed, deadline, handle }
    wrong: loadWrong(),
    wrongStreak: loadWrongStreak(),  // 错题连对次数 {id: n}
    marks: loadMarks(),          // { <id>: 1 } 收藏
    profile: loadProfile(),      // { code: "MQ-7F3A2", nickname: "访客 3A2" }
    records: loadRecords(),      // { <id>: { a: 作答次数, w: 错误次数, t: 最近答错 } }
    introCount: loadIntroCount(),
    introAuto: false,
    stats: { answered: 0, correct: 0 },
    sessions: loadSessions(),   // 历史答卷（最近 MAX_SESSIONS 次）
    session: null,              // 本次练习的作答快照；交卷后归档进 sessions
    viewing: null,              // 正在回看的那份答卷
    listKind: "wrong",          // list 视图在看哪张清单：wrong | marks
    current: null,       // 当前题的作答状态
    searchIndex: null,
    autoNext: loadAutoNext(),   // 答对后自动进入下一题（可选，默认关）
    shuffleOptions: loadShuffle(),  // 打乱选项顺序（可选，默认关）
    keepOriginalOnce: false,   // 从搜索「去刷这道题」进入时首题保持原序，用一次即清
    preciseSearch: loadPrecise(),   // 精准搜索：关键词严格等于某字段（默认关=模糊）
    autoTimer: null,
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

  /* ---------------------------- 分组刷题（固定 50 题一组，共 21 组） ---------------------------- */

  function loadTemplateKey() {
    try {
      var k = localStorage.getItem("quizTemplateKey");
      if (k) {
        for (var i = 0; i < GROUP_TEMPLATES.length; i++) {
          if (GROUP_TEMPLATES[i].key === k) return k;
        }
      }
    } catch (err) { /* 隐私模式忽略 */ }
    return GROUP_TEMPLATES[0].key;
  }

  function saveTemplateKey(k) {
    try { localStorage.setItem("quizTemplateKey", k); } catch (err) {}
  }

  function templateName(key) {
    for (var i = 0; i < GROUP_TEMPLATES.length; i++) {
      if (GROUP_TEMPLATES[i].key === key) return GROUP_TEMPLATES[i].name;
    }
    return GROUP_TEMPLATES[0].name;
  }

  function loadLastGroup() {
    try {
      var v = parseInt(localStorage.getItem("quizLastGroup"), 10);
      if (v >= 0 && v < Math.ceil(QS.length / GROUP_SIZE)) return v;
    } catch (err) {}
    return 0;
  }

  function saveLastGroup(g) {
    try { localStorage.setItem("quizLastGroup", String(g)); } catch (err) {}
  }

  function groupTotal() {
    return (state.exam || state.paper) ? 1 : Math.max(1, Math.ceil(QS.length / GROUP_SIZE));
  }

  function groupStart() {
    return state.exam ? 0 : state.group * GROUP_SIZE;
  }

  function groupEnd() {
    if (state.exam) return state.pool.length;
    return Math.min(groupStart() + GROUP_SIZE, state.paper ? state.pool.length : QS.length);
  }

  // 组号始终由当前绝对题号推导：断点恢复 / URL 直达 / 答题卡跳转都不会落错组
  function syncGroupToPos() {
    if (state.exam) { state.group = 0; return; }
    if (!state.pool.length) { state.group = 0; state.pos = 0; return; }
    state.group = Math.floor(state.pos / GROUP_SIZE);
    clampGroup();
  }

  function clampGroup() {
    if (state.exam) {
      state.group = 0;
      if (state.pos < 0 || state.pos >= state.pool.length) state.pos = 0;
      return;
    }
    var total = groupTotal();
    if (state.group >= total) state.group = total - 1;
    if (state.group < 0) state.group = 0;
    var start = groupStart(), end = groupEnd();
    if (state.pos < start || state.pos >= end) state.pos = start;
  }

  function groupTip(text) {
    var el = $("quiz-group-tip");
    if (!el) return;
    el.textContent = text || "";
    el.hidden = !text;
  }

  function refreshGroupBar() {
    var bar = $("quiz-group-bar");
    if (!bar) return;
    bar.hidden = state.view !== "practice" || !state.pool.length;
    if (bar.hidden) return;

    var start = groupStart(), end = groupEnd(), total = groupTotal();
    var cur = end > start ? (state.pos - start + 1) : 0;
    var len = end - start;
    var label = $("quiz-group-label");
    if (label) {
      label.textContent = state.exam
        ? "模拟考试 · 第 " + cur + " / " + len + " 题"
        : (state.paper
          ? "随机 50 题 · 第 " + cur + " / " + len + " 题"
          : "第 " + (state.group + 1) + " / " + total + " 组 · 本组 " + cur + " / " + len + " 题");
    }
    var badge = $("quiz-group-badge");
    if (badge) {
      badge.textContent = state.exam
        ? (state.exam.mode === "stratified" ? "均匀分层抽样" :
           state.exam.mode === "template" ? "模板：" + templateName(state.exam.templateKey) : "纯随机抽样")
        : (state.paper ? "模板：" + templateName(state.templateKey) : "顺序 50 题/组");
    }
    var pct = len ? Math.round(cur / len * 100) : 0;
    var fill = $("quiz-group-fill");
    if (fill) fill.style.width = pct + "%";
    var track = $("quiz-group-track");
    if (track) {
      track.setAttribute("aria-valuenow", String(pct));
      track.setAttribute("aria-valuetext", "本组第 " + cur + " / " + len + " 题");
    }
  }

  // 选一组做：fresh=true 从首页新开一组练习；false 为组末询问后接着做下一组
  function gotoGroup(groupIndex, fresh) {
    var total = groupTotal();
    if (groupIndex < 0 || groupIndex >= total) return;
    clearAutoNext();
    closeReveal();
    closeGroupFinish();
    groupTip("");
    if (fresh) {
      state.paper = null;
      clearFilters();
      startPractice();
    }
    state.group = groupIndex;
    state.pos = groupStart();
    state.current = null;
    saveLastGroup(groupIndex);
    renderPractice();
    syncUrl();
    window.scrollTo({ top: 0, behavior: window.siteScrollBehavior ? window.siteScrollBehavior() : "smooth" });
  }

  function startTemplate(key) {
    var tmpl = null;
    for (var i = 0; i < GROUP_TEMPLATES.length; i++) {
      if (GROUP_TEMPLATES[i].key === key) { tmpl = GROUP_TEMPLATES[i]; break; }
    }
    if (!tmpl) tmpl = GROUP_TEMPLATES[0];
    state.templateKey = tmpl.key;
    saveTemplateKey(tmpl.key);
    state.paper = { counts: tmpl.counts, seed: Math.floor(Math.random() * 1e9) };
    clearFilters();
    startPractice();
    syncTemplateUi();
  }

  function renderGroupPicker() {
    var grid = $("quiz-groups-grid");
    if (!grid) return;
    var total = Math.ceil(QS.length / GROUP_SIZE);
    var frag = document.createDocumentFragment();
    for (var i = 0; i < total; i++) {
      var b = ce("button", "quiz-group-cell");
      b.type = "button";
      b.setAttribute("data-group-pick", String(i));
      b.appendChild(ce("span", null, "第 " + (i + 1) + " 组"));
      b.appendChild(ce("span", "quiz-group-cell-sub",
        (i * GROUP_SIZE + 1) + "–" + Math.min((i + 1) * GROUP_SIZE, QS.length)));
      frag.appendChild(b);
    }
    grid.textContent = "";
    grid.appendChild(frag);
    var sub = $("quiz-groups-sub");
    if (sub) sub.textContent = "全库 " + QS.length + " 题 · " + total + " 组 · 每组 50 题";
    syncGroupPickerUi();
  }

  function syncGroupPickerUi() {
    var cells = document.querySelectorAll("[data-group-pick]");
    var active = state.view === "home" ? loadLastGroup() : state.group;
    for (var i = 0; i < cells.length; i++) {
      var on = parseInt(cells[i].getAttribute("data-group-pick"), 10) === active;
      cells[i].classList.toggle("is-current", on);
    }
  }

  function renderTemplates() {
    var list = $("quiz-templates-list");
    if (!list) return;
    var frag = document.createDocumentFragment();
    GROUP_TEMPLATES.forEach(function (tmpl) {
      var b = ce("button", "quiz-template-btn");
      b.type = "button";
      b.setAttribute("data-template", tmpl.key);
      b.appendChild(ce("strong", null, tmpl.name));
      b.appendChild(ce("span", "quiz-template-desc", tmpl.desc));
      frag.appendChild(b);
    });
    list.textContent = "";
    list.appendChild(frag);
    syncTemplateUi();
  }

  function syncTemplateUi() {
    var btns = document.querySelectorAll("[data-template]");
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute("data-template") === state.templateKey;
      btns[i].classList.toggle("is-active", on);
      btns[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
  }

  function bindGroupPicker() {
    renderGroupPicker();
    renderTemplates();
    var grid = $("quiz-groups-grid");
    if (grid) grid.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-group-pick]");
      if (btn) gotoGroup(parseInt(btn.getAttribute("data-group-pick"), 10), true);
    });
    var list = $("quiz-templates-list");
    if (list) list.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-template]");
      if (btn) {
        state.templateKey = btn.getAttribute("data-template");
        saveTemplateKey(state.templateKey);
        syncTemplateUi();
      }
    });
    var start = $("quiz-template-start");
    if (start) start.addEventListener("click", function () { startTemplate(state.templateKey); });
  }

  // 做完一组后询问：进入下一组 / 再抽一组 / 回到首页
  function openGroupFinish() {
    var layer = $("quiz-group-finish");
    if (!layer) return;
    var title = $("quiz-group-finish-title");
    var desc = $("quiz-group-finish-desc");
    var nextBtn = $("quiz-group-finish-next");
    var total = groupTotal();
    if (state.exam) {
      if (title) title.textContent = "已到最后一题";
      if (desc) desc.textContent = "模拟考试共 " + state.exam.total +
        " 题，交卷后出成绩；也可以点「返回检查」再看一遍。";
      if (nextBtn) {
        nextBtn.textContent = "交卷";
        nextBtn.setAttribute("data-finish-action", "submit");
      }
    } else if (state.paper) {
      if (title) title.textContent = "这一组 50 题做完了";
      if (desc) desc.textContent = "按「" + templateName(state.templateKey) +
        "」抽的题已经到底。要再抽一组，还是回到首页？";
      if (nextBtn) {
        nextBtn.textContent = "再抽一组 50 题";
        nextBtn.setAttribute("data-finish-action", "reroll");
      }
    } else if (state.group + 1 < total) {
      if (title) title.textContent = "第 " + (state.group + 1) + " 组做完了";
      if (desc) desc.textContent = "共 " + total + " 组，每组 50 题。继续做第 " +
        (state.group + 2) + " 组，还是回到首页？";
      if (nextBtn) {
        nextBtn.textContent = "进入第 " + (state.group + 2) + " 组 →";
        nextBtn.setAttribute("data-finish-action", "next-group");
      }
    } else {
      if (title) title.textContent = "第 " + total + " 组做完了";
      if (desc) desc.textContent = "全部 " + total + " 组都走完了。回到首页可以选组重刷，或者随机抽一组。";
      if (nextBtn) {
        nextBtn.textContent = "随机抽 50 题";
        nextBtn.setAttribute("data-finish-action", "reroll");
      }
    }
    layer.hidden = false;
    if (nextBtn) nextBtn.focus();
  }

  function closeGroupFinish() {
    var layer = $("quiz-group-finish");
    if (layer) layer.hidden = true;
  }

  function bindGroupFinish() {
    var layer = $("quiz-group-finish");
    if (!layer) return;
    layer.addEventListener("click", function (e) {
      if (e.target === layer) { closeGroupFinish(); return; }
      var btn = e.target.closest("[data-finish-action]");
      if (!btn) return;
      var act = btn.getAttribute("data-finish-action");
      if (act === "close") { closeGroupFinish(); return; }
      if (act === "home") { closeGroupFinish(); setView("home"); return; }
      if (act === "next-group") { gotoGroup(state.group + 1, false); return; }
      if (act === "reroll") { closeGroupFinish(); startTemplate(state.templateKey); }
      if (act === "submit") { closeGroupFinish(); submitSession(); }
    });
  }

  function bindGroupBar() {
    var bar = $("quiz-group-bar");
    if (bar) bar.addEventListener("click", function (e) {
      if (e.target.closest('[data-group-nav="home"]')) setView("home");
    });
    // 非常用设置折叠面板
    var toggle = $("quiz-more-toggle");
    var panel = $("quiz-more-panel");
    if (!toggle || !panel) return;
    function close() {
      panel.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    }
    toggle.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = panel.hidden;
      panel.hidden = !open;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", function (e) {
      if (panel.hidden) return;
      if (e.target.closest("#quiz-more")) return;
      close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !panel.hidden) close();
    });
  }

  /* ---------------------------- 隐性标签与模拟考试 ---------------------------- */

  // 隐性标签：不展示给做题者，只用于模拟考试分层抽样，让「左视图 / 主视图 / 俯视图」
  // 与「剖视 / 断面」「补画线段」「尺寸标注」等类别均匀出现，避免抽样一边倒。
  var HIDDEN_TAGS = ["section", "left-view", "front-view", "top-view", "line", "dimension", "other"];
  var TAG_LABEL = {
    section: "剖视 / 断面", "left-view": "左视图", "front-view": "主视图",
    "top-view": "俯视图", line: "补画线段", dimension: "尺寸标注", other: "综合"
  };

  // 从答卷记录按隐性标签汇总正确率，按正确率从低到高排（薄弱优先）
  function tagStats(sessions) {
    var acc = {};
    (sessions || []).forEach(function (s) {
      (s.items || []).forEach(function (it) {
        if (it.ungraded) return;
        var q = byId[it.id];
        if (!q) return;
        var tag = hiddenTag(q);
        var b = acc[tag] || (acc[tag] = { tag: tag, done: 0, right: 0 });
        b.done++;
        if (it.ok) b.right++;
      });
    });
    return Object.keys(acc).map(function (k) {
      var b = acc[k];
      b.acc = b.done ? b.right / b.done : 0;
      return b;
    }).sort(function (a, b) { return a.acc - b.acc || b.done - a.done; });
  }

  // 某个隐性标签的针对性练习：从可判分题中按权重抽 n 道
  function startTagDrill(tag, n) {
    var pool = GRADABLE_QS.filter(function (q) { return hiddenTag(q) === tag; });
    if (!pool.length) { homeNote("这个类别暂时没有题。"); return; }
    pool = weightedShuffle(pool, Math.random).slice(0, Math.max(1, n || 10));
    state.paper = null;
    state.exam = null;
    clearFilters();
    state.pool = pool;
    state.pos = 0;
    state.current = null;
    state.stats = { answered: 0, correct: 0 };
    resetTimer();
    beginSession("tag", "薄弱专练 · " + (TAG_LABEL[tag] || tag));
    setView("practice");
  }

  // 薄弱类别列表：显示正确率，并给每类一个「练 10 题」直达按钮
  function buildTagDrillList(rows) {
    var grid = ce("div", "quiz-tag-drill-list");
    rows.forEach(function (r) {
      var item = ce("div", "quiz-tag-drill-row");
      item.appendChild(ce("span", "quiz-tag-drill-name", TAG_LABEL[r.tag] || r.tag));
      item.appendChild(ce("span", "quiz-tag-drill-acc", pct(r.acc) + "（" + r.right + "/" + r.done + "）"));
      var drill = ce("button", "quiz-link-btn quiz-tag-drill-btn", "练 10 题");
      drill.type = "button";
      drill.setAttribute("data-tag-drill", r.tag);
      item.appendChild(drill);
      grid.appendChild(item);
    });
    return grid;
  }

  function hiddenTag(q) {
    var t = String(q.stem || "");
    var opts = q.options || [];
    for (var i = 0; i < opts.length; i++) t += " " + String(opts[i].text || "");
    if (/剖视|断面|剖面/.test(t)) return "section";
    if (t.indexOf("左视图") >= 0) return "left-view";
    if (t.indexOf("主视图") >= 0 || t.indexOf("正视图") >= 0) return "front-view";
    if (t.indexOf("俯视图") >= 0) return "top-view";
    if (/补画|补线|线段|粗实线/.test(t)) return "line";
    if (/尺寸|标注/.test(t)) return "dimension";
    return "other";
  }

  // 层内按题型轮转抽题，避免某一层全是单选或全是判断；同题型内按权重取高优先
  function pickBalanced(group, n, rand, recent) {
    var byType = {};
    group.forEach(function (q) { (byType[q.type] || (byType[q.type] = [])).push(q); });
    var keys = Object.keys(byType);
    keys.forEach(function (k) { byType[k] = weightedShuffle(byType[k], rand, recent); });
    var out = [];
    while (out.length < n) {
      var moved = false;
      for (var i = 0; i < keys.length && out.length < n; i++) {
        var g = byType[keys[i]];
        if (g.length) { out.push(g.shift()); moved = true; }
      }
      if (!moved) break;
    }
    return out;
  }

  function buildExamPool(exam) {
    var rand = mulberry32(exam.seed || 1);
    var recent = recentQuestionIds();
    var total = Math.min(exam.total || 70, GRADABLE_QS.length);
    if (exam.mode === "template") {
      var tmpl = GROUP_TEMPLATES.filter(function (t) { return t.key === exam.templateKey; })[0] || GROUP_TEMPLATES[0];
      var scale = total / 50;
      var counts = {};
      for (var t in tmpl.counts) counts[t] = Math.round(tmpl.counts[t] * scale);
      return weightedShuffle(buildPaperPool({ counts: counts, seed: exam.seed }), rand, recent).slice(0, total);
    }
    if (exam.mode === "random") return weightedShuffle(GRADABLE_QS.slice(), rand, recent).slice(0, total);

    // 默认：按隐性标签等额分层均匀抽样，层内按题型轮转 + 权重优先
    var layers = {};
    HIDDEN_TAGS.forEach(function (tag) { layers[tag] = []; });
    GRADABLE_QS.forEach(function (q) { layers[hiddenTag(q)].push(q); });
    var base = Math.floor(total / HIDDEN_TAGS.length);
    var rem = total % HIDDEN_TAGS.length;
    var out = [];
    HIDDEN_TAGS.forEach(function (tag, i) {
      var want = base + (i < rem ? 1 : 0);
      if (!want) return;
      out = out.concat(pickBalanced(layers[tag], Math.min(want, layers[tag].length), rand, recent));
    });
    // 某层不足时从全库补齐到目标题量
    if (out.length < total) {
      var used = {};
      out.forEach(function (q) { used[q.id] = 1; });
      var rest = weightedShuffle(GRADABLE_QS.filter(function (q) { return !used[q.id]; }), rand, recent);
      out = out.concat(rest.slice(0, total - out.length));
    }
    return weightedShuffle(out, rand, recent);
  }

  function clampExamInt(v, lo, hi, def) {
    var n = parseInt(v, 10);
    return isNaN(n) ? def : Math.max(lo, Math.min(hi, n));
  }

  function loadExamConfig() {
    var def = { total: 70, minutes: 120, mode: "stratified", templateKey: GROUP_TEMPLATES[0].key };
    try {
      var raw = localStorage.getItem(STORAGE_PREFIX + "ExamConfig");
      if (!raw) return def;
      var c = JSON.parse(raw);
      return {
        total: clampExamInt(c.total, 10, 200, 70),
        minutes: clampExamInt(c.minutes, 10, 240, 120),
        mode: ["stratified", "template", "random"].indexOf(c.mode) >= 0 ? c.mode : "stratified",
        templateKey: c.templateKey || def.templateKey
      };
    } catch (err) { return def; }
  }

  function saveExamConfig(c) {
    try { localStorage.setItem(STORAGE_PREFIX + "ExamConfig", JSON.stringify(c)); } catch (err) {}
  }

  function fmtExamClock(ms) {
    var sec = Math.max(0, Math.ceil(ms / 1000));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    return h ? h + ":" + pad(m) + ":" + pad(s) : pad(m) + ":" + pad(s);
  }

  function syncExamClock() {
    var clock = $("quiz-exam-clock"), time = $("quiz-exam-clock-time");
    if (!clock || !time || !state.exam) return;
    var remain = Math.max(0, state.exam.deadline - Date.now());
    time.textContent = fmtExamClock(remain);
    clock.classList.toggle("is-urgent", remain <= 10 * 60000);
    if (remain <= 0) {
      var cfg = state.exam;
      stopExamClock();
      state.exam = null;
      submitSession("模拟考试 · " + cfg.total + " 题 / " + cfg.minutes + " 分钟（时间到）");
    }
  }

  function startExamClock() {
    stopExamClock();
    var clock = $("quiz-exam-clock");
    if (!clock) return;
    clock.hidden = false;
    state.exam.deadline = Date.now() + state.exam.minutes * 60000;
    try { localStorage.setItem(STORAGE_PREFIX + "ExamDeadline", String(state.exam.deadline)); } catch (err) {}
    state.exam.handle = setInterval(syncExamClock, 1000);
    syncExamClock();
  }

  function stopExamClock() {
    if (state.exam && state.exam.handle) clearInterval(state.exam.handle);
    if (state.exam) state.exam.handle = null;
    var clock = $("quiz-exam-clock");
    if (clock) clock.hidden = true;
    try { localStorage.removeItem(STORAGE_PREFIX + "ExamDeadline"); } catch (err) {}
  }

  function startExam(cfg) {
    saveExamConfig(cfg);
    state.exam = {
      total: clampExamInt(cfg.total, 10, 200, 70),
      minutes: clampExamInt(cfg.minutes, 10, 240, 120),
      mode: cfg.mode,
      templateKey: cfg.templateKey,
      seed: Math.floor(Math.random() * 1e9),
      deadline: 0,
      handle: null
    };
    state.paper = null;
    clearFilters();
    startPractice();
    startExamClock();
  }

  function renderExamTemplates() {
    var host = $("quiz-exam-templates");
    if (!host) return;
    var frag = document.createDocumentFragment();
    GROUP_TEMPLATES.forEach(function (tmpl) {
      var b = ce("button", "quiz-exam-template");
      b.type = "button";
      b.setAttribute("data-exam-template", tmpl.key);
      b.textContent = tmpl.name + "（" + tmpl.desc + "）";
      frag.appendChild(b);
    });
    host.textContent = "";
    host.appendChild(frag);
  }

  function readExamConfig() {
    var cfg = loadExamConfig();
    var total = $("quiz-exam-total"), minutes = $("quiz-exam-minutes"), mode = $("quiz-exam-mode");
    if (total) cfg.total = clampExamInt(total.value, 10, 200, 70);
    if (minutes) cfg.minutes = clampExamInt(minutes.value, 10, 240, 120);
    if (mode) cfg.mode = mode.value;
    var active = document.querySelector("#quiz-exam-templates .is-active");
    if (active) cfg.templateKey = active.getAttribute("data-exam-template");
    return cfg;
  }

  function syncExamConfigUi(cfg) {
    var total = $("quiz-exam-total"), minutes = $("quiz-exam-minutes"), mode = $("quiz-exam-mode");
    if (total) total.value = String(cfg.total);
    if (minutes) minutes.value = String(cfg.minutes);
    if (mode) mode.value = cfg.mode;
    var box = $("quiz-exam-templates");
    if (box) box.hidden = cfg.mode !== "template";
    var btns = document.querySelectorAll("[data-exam-template]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle("is-active", btns[i].getAttribute("data-exam-template") === cfg.templateKey);
    }
  }

  function bindExam() {
    renderExamTemplates();
    syncExamConfigUi(loadExamConfig());
    var toggle = document.querySelector('[data-exam-action="toggle"]');
    var panel = $("quiz-exam-config");
    if (toggle && panel) toggle.addEventListener("click", function () {
      panel.hidden = !panel.hidden;
      toggle.setAttribute("aria-expanded", panel.hidden ? "false" : "true");
    });
    var mode = $("quiz-exam-mode");
    if (mode) mode.addEventListener("change", function () {
      var box = $("quiz-exam-templates");
      if (box) box.hidden = mode.value !== "template";
    });
    var tpl = $("quiz-exam-templates");
    if (tpl) tpl.addEventListener("click", function (e) {
      var b = e.target.closest("[data-exam-template]");
      if (!b) return;
      var btns = tpl.querySelectorAll("[data-exam-template]");
      for (var i = 0; i < btns.length; i++) btns[i].classList.remove("is-active");
      b.classList.add("is-active");
    });
    var start = $("quiz-exam-start");
    if (start) start.addEventListener("click", function () { startExam(readExamConfig()); });
  }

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
    var recent = recentQuestionIds();
    var picked = [];
    CONFIG.types.forEach(function (type) {
      var n = paper.counts[type] || 0;
      if (!n) return;
      var group = GRADABLE_QS.filter(function (q) { return q.type === type; });
      picked = picked.concat(weightedShuffle(group, rand, recent).slice(0, n));
    });
    return weightedShuffle(picked, rand, recent);   // 题型混合，不按块排列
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

    var timerBtn = $("quiz-timer-toggle-btn");
    if (timerBtn) {
      timerBtn.classList.toggle("is-on", state.timer.on);
      timerBtn.setAttribute("aria-pressed", state.timer.on ? "true" : "false");
      timerBtn.title = state.timer.on ? "计时中，点击关闭" : "点击开启计时";
    }

    var autoNext = $("quiz-auto-next");
    if (autoNext) autoNext.checked = state.autoNext;

    var shuffleOpt = $("quiz-shuffle-options");
    if (shuffleOpt) shuffleOpt.checked = state.shuffleOptions;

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

  // 错题权重：历史错误次数，决定「错题重刷」的先后
  function wrongWeight(id) {
    var r = state.records[id];
    return r && r.w ? r.w : 0;
  }

  function buildPool() {
    if (state.exam) {
      // 模拟考试：按隐性标签分层均匀抽样（或用户所选抽样方式）
      state.pool = buildExamPool(state.exam);
      state.group = 0;
      state.pos = 0;
      return;
    }
    if (state.paper) {
      // 组卷：按题型与题数随机抽题，忽略普通筛选
      state.pool = buildPaperPool(state.paper);
    } else {
      state.pool = QS.filter(function (q) {
        if (state.type && q.type !== state.type) return false;
        if (state.subject && q.subject !== state.subject) return false;
        // 章节是 AI 专属；CS 学科（或残留的 cs 章节值）不受章节条件约束
        if (state.subject !== "cs" && state.chapter && q.chapter !== state.chapter) return false;
        if (state.point && !(q.points || []).some(function (p) { return p === state.point; })) return false;
        if (state.onlyImg && !hasImgs(q)) return false;
        if (state.onlySolution && !hasSolution(q)) return false;
        if (state.onlyWrong && !state.wrong[q.id]) return false;
        if (state.onlyMark && !state.marks[q.id]) return false;
        if (state.onlyUndone) { var rr = state.records[q.id]; if (rr && rr.a) return false; }
        return true;
      });
      // 错题排序：待复习优先 → 错得多 → 最近错 → 题号
      if (state.onlyWrong) state.pool.sort(wrongCompare);
    }
    state.group = 0;
    if (state.pos >= state.pool.length) state.pos = 0;
    clampGroup();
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
    state.subject = "";
    state.chapter = "";
    state.point = "";
    state.onlyImg = false;
    state.onlySolution = false;
    state.onlyWrong = false;
    state.onlyMark = false;
    state.onlyUndone = false;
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

  /* ---------------------------- 收藏与反馈 ---------------------------- */

  // 收藏按钮的外观与切换统一走这里。筛选行工具用文字（☆ 收藏），搜索结果卡
  // 用图标（☆），靠 data-mark-icon 区分；所有带同一个 data-mark-id 的按钮
  // 一起同步，于是「搜索里收藏 / 刷题里取消」两处状态永远一致。
  function markVisual(btn, on) {
    var icon = btn.getAttribute("data-mark-icon") === "1";
    var base = icon ? "quiz-result-mark" : "quiz-mark";
    btn.className = base + (on ? " is-on" : "");
    btn.textContent = icon ? (on ? "★" : "☆") : (on ? "★ 已收藏" : "☆ 收藏");
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    btn.title = on ? "取消收藏" : "收藏这道题，之后可从首页「收藏重刷」只看收藏";
  }

  function toggleMark(q) {
    if (state.marks[q.id]) delete state.marks[q.id];
    else state.marks[q.id] = 1;
    saveMarks(state.marks);
    var on = !!state.marks[q.id];
    var all = document.querySelectorAll('[data-mark-id="' + q.id + '"]');
    for (var i = 0; i < all.length; i++) markVisual(all[i], on);
    updateHome();
  }

  function markButton(q, iconOnly) {
    var on = !!state.marks[q.id];
    var btn = ce("button", "quiz-mark");
    btn.type = "button";
    if (iconOnly) btn.setAttribute("data-mark-icon", "1");
    btn.setAttribute("data-mark-id", q.id);
    markVisual(btn, on);
    btn.addEventListener("click", function () { toggleMark(q); });
    return btn;
  }

  // 反馈跳到独立的 /feedback/ 页，不在刷题页底部堆邮箱和评论区——
  // 底部一有可点的东西，手指滑动时就容易误触、打断刷题。
  // 题号 / ID / 题型 / 题干摘要 / 来源页都带过去，反馈页回显并预填邮件正文，
  // 作者拿到就能定位。页面没配 data-quiz-email 就不渲染（沿用原开关）。
  function feedbackButton(q) {
    if (!CONFIG.email) return null;
    var query = "no=" + encodeURIComponent(q.no) +
      "&id=" + encodeURIComponent(q.id) +
      "&type=" + encodeURIComponent(TYPE_LABEL[q.type] || q.type) +
      "&stem=" + encodeURIComponent(String(q.stem || "").replace(/\s+/g, " ").slice(0, 80)) +
      "&from=" + encodeURIComponent(location.pathname);
    var a = ce("a", "quiz-feedback", "反馈");
    a.href = "/feedback/?" + query;
    a.title = "答案有误 / 题干缺字 / 图片错位，点这里去反馈页告诉我";
    return a;
  }

  // 底部反馈邮箱：HTML 里只有用户名 / 域名两段，运行时拼 @ 与 mailto，源码搜不到地址。
  // 手机点 mailto 常无反应，所以两个邮箱都额外给「复制」按钮。
  function bindEmailList() {
    var items = document.querySelectorAll(".quiz-email-item");
    for (var i = 0; i < items.length; i++) {
      (function (item) {
        var link = item.querySelector(".quiz-email[data-user]");
        var copy = item.querySelector(".quiz-email-copy[data-user]");
        var addr = buildEmail(link && link.getAttribute("data-user"),
                              link && link.getAttribute("data-domain"));
        if (!addr) return;
        if (link) {
          link.textContent = addr;
          link.href = "mailto:" + addr;
          link.title = "发邮件到 " + addr;
        }
        if (copy) {
          copy.addEventListener("click", function () {
            var done = function () {
              var old = copy.textContent;
              copy.textContent = "已复制";
              setTimeout(function () { copy.textContent = old; }, 1500);
            };
            // 现代 API 优先；file:// 或非安全上下文回退到 execCommand
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(addr).then(done, function () { fallbackCopy(addr, done); });
            } else {
              fallbackCopy(addr, done);
            }
          });
        }
      })(items[i]);
    }
  }

  function fallbackCopy(text, cb) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); if (cb) cb(); } catch (err) { /* 忽略 */ }
    document.body.removeChild(ta);
  }

  // 单选 / 多选的唯一判定：题型是 single、标了 multiple、且答案不止一个字母。
  // 题头徽章与选项渲染都必须用这一处，否则会出现「标着单选、其实要多选再提交」。
  function isMulti(q) {
    return q.type === "single" && !!q.multiple &&
      !!(q.answerLetters && q.answerLetters.length > 1);
  }

  function renderPractice() {
    clearAutoNext();
    syncGroupToPos();
    refreshGroupBar();
    var host = $("quiz-practice");
    if (!host) return;
    host.textContent = "";

    if (!state.pool.length) {
      host.appendChild(ce("div", "quiz-empty", "当前筛选下没有题目，换一组条件试试。"));
      updateProgress();
      refreshDock();
      return;
    }

    var q = state.pool[state.pos];
    state.current = {
      q: q,
      selected: [],
      done: false,
      correct: null,
      matchPicks: [],
      displayOptions: displayOptionsFor(q)   // 显示顺序（可能被打乱），label 仍是原题的
    };

    var card = ce("article", "quiz-card");
    card.setAttribute("data-qid", q.id);   // 稳定标识，便于定位与调试

    // 元信息
    var meta = ce("div", "quiz-meta");
    meta.appendChild(ce("span", null, "第 " + q.no + " 题"));
    if (q.type === "single") {
      meta.appendChild(ce("span",
        isMulti(q) ? "quiz-badge quiz-badge--multi" : "quiz-badge quiz-badge--single",
        isMulti(q) ? "多选" : "单选"));
    } else {
      meta.appendChild(ce("span", "quiz-badge", TYPE_LABEL[q.type] || q.type));
    }
    var subjBadge = subjectBadge(q);
    if (subjBadge) meta.appendChild(subjBadge);
    if (hasImgs(q)) meta.appendChild(ce("span", "quiz-badge", "含图"));
    var famSize = groupSize(q);
    if (famSize > 1) {
      var fam = ce("span", "quiz-badge",
        "同题干 " + famSize + " 题" + (visuallyAmbiguous(q) ? " · 选项不同" : ""));
      fam.title = "这句话在题库里出现了 " + famSize + " 次，注意结合图形与选项区分";
      meta.appendChild(fam);
    }
    if (!isAutoGradable(q)) {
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

    // 收藏 + 反馈与筛选开关并排（在筛选行里渲染，不占题干头部空间）
    syncFilterTools(q);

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
    // 断点恢复：这题在本轮答过就复原当时的作答（含对错与详解），否则保持空白可答
    restoreAnswered(card, q);
    updateProgress();
    refreshDock();
    preloadAhead();
    // 进入/切换到某一题即写盘：这样即使一题没答就刷新，也能回到同一个位置
    saveProgress();
  }

  // 选项多且每项都很短（无配图、字数少）时改为一行两个，避免短选项列表把题卡拉得过长
  function optionsGridClass(options) {
    if (!options || options.length < 4) return "";
    var short = options.every(function (o) {
      if (o.imgs && o.imgs.length) return false;
      return String(o.text || "").length <= 12;
    });
    return short ? " quiz-options--grid" : "";
  }

  function renderSingle(card, q) {
    var multiple = isMulti(q);
    var list = ce("ul", "quiz-options" + (multiple ? " quiz-options--multi" : "") + optionsGridClass(q.options));

    // 打乱只改「遍历顺序」：data-label 仍写原始 label，判分（answerLetters 对比
    // selected）完全不受影响；显示字母按新位置重编号，保证用户看到规整 A/B/C/D。
    var options = (state.current && state.current.q === q && state.current.displayOptions) ||
      q.options;
    options.forEach(function (opt, idx) {
      var li = ce("li");
      var btn = ce("button", "quiz-option");
      btn.type = "button";
      btn.setAttribute("data-label", opt.label);

      // 选项前统一挂标记：单选圆圈、多选方框。形状不同，扫一眼就知道这题
      // 要不要多选；选中态由 .is-selected 驱动，CSS 里画点 / 画勾。
      btn.appendChild(ce("span", multiple
        ? "quiz-option-pick quiz-option-pick--check"
        : "quiz-option-pick quiz-option-pick--radio"));
      // 显示字母按当前位置重编号；data-label 上面已写原始 label，二者解耦。
      btn.appendChild(ce("span", "quiz-option-label", String.fromCharCode(65 + idx) + "."));
      var body = ce("span", "quiz-option-text", opt.text || "");
      btn.appendChild(body);

      if (opt.imgs && opt.imgs.length) {
        var iw = ce("span", "quiz-option-imgs");
        opt.imgs.forEach(function (n) { iw.appendChild(imgEl(n)); });
        body.appendChild(iw);
      }

      btn.addEventListener("click", function (e) {
        if (state.current.done) return;
        // 点在图上就是「看大图」，不当作选项：一次点击只做一件事。
        // 题干 / 答案图同样由 bindLightbox 处理。
        if (e.target && e.target.tagName === "IMG") return;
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
      card.appendChild(ce("p", "quiz-multi-tip",
        "多选：选完点「提交」判分，少选、多选都算错。"));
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
    // 判断题没有字母代号，打乱只换「对 / 错」的先后；data-label 仍是原值，
    // 判分用 norm(label) === norm(q.answer) 匹配原值，不受影响。
    var judgeOpts = [{ label: "对" }, { label: "错" }];
    if (state.shuffleOptions) judgeOpts = shuffled(judgeOpts, Math.random);
    judgeOpts.forEach(function (opt) {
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
    // 这批题题干带 ____、答案是短文字，本质是填空题。以前渲染成「会 / 不会」自评，
    // 等于没做题；现在给真正的输入框，和数值题共用一套样式与提交流程。
    var row = ce("div", "quiz-input-row");
    var input = ce("input", "quiz-input");
    input.type = "text";
    input.placeholder = "填入空白处的答案";
    input.autocomplete = "off";
    input.setAttribute("aria-label", "填空答案");
    var submit = ce("button", "quiz-btn quiz-btn--primary", "提交");
    submit.type = "button";

    submit.addEventListener("click", function () {
      if (state.current.done) return;
      var val = input.value.trim();
      if (!val) return;
      state.current.selected = [val];
      finishAnswer();
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") submit.click();
    });

    row.appendChild(input);
    row.appendChild(submit);
    card.appendChild(row);
    var tip = (q.keyMode === "terms")
      ? "计算 / 简答题按关键词判分：写出核心结果或要点（命中 " + (q.keyMin || 1) +
        " 个即可），完整答案见下方详解。"
      : "填完点提交；判分时忽略空格与标点，答案有多个要点时填对其中一项即可。";
    card.appendChild(ce("p", "quiz-multi-tip", tip));
  }

  /* ---------------------------- 判分 ---------------------------- */

  function finishAnswer() {
    var cur = state.current;
    var q = cur.q;
    if (cur.done) return;

    cur.done = true;

    // 不可判分的题：只展示答案，不显示对错
    if (!isAutoGradable(q)) {
      noteSessionItem(q, cur, null, true);
      if (state.exam) { showExamAnswered(cardOf()); return; }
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
    } else if (q.type === "short") {
      correct = (q.keyMode === "terms")
        ? keyTermsCorrect(cur.selected[0], q)
        : fillCorrect(cur.selected[0], q.answer);
    }

    cur.correct = correct;
    recordAnswer(q.id, correct);
    noteSessionItem(q, cur, correct, false);

    state.stats.answered++;
    if (correct) {
      state.stats.correct++;
      // 错题连对 3 次移出（与离线题库 / dajiba 口径一致）：答对累加，到 3 次清出错题本。
      if (state.wrong[q.id]) {
        var streak = (state.wrongStreak[q.id] || 0) + 1;
        state.wrongStreak[q.id] = streak;
        saveWrongStreak(state.wrongStreak);
        if (streak >= WRONG_STREAK) {
          delete state.wrong[q.id];
          delete state.wrongStreak[q.id];
          saveWrong(state.wrong);
          saveWrongStreak(state.wrongStreak);
        }
      }
    } else {
      state.wrong[q.id] = 1;
      state.wrongStreak[q.id] = 0;  // 答错清零连对
      saveWrong(state.wrong);
      saveWrongStreak(state.wrongStreak);
    }

    // 模拟考试：照常记录作答与统计，但不在作答时泄题；交卷后统一出成绩与答案
    if (state.exam) showExamAnswered(cardOf());
    else showResult(cardOf(), q, correct, false);
    updateProgress();
    renderStats();
    // 答案与详解统一附在题卡下方（含沉浸模式），答对可自动下一题
    scheduleAutoNext(correct);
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

    // 判定条（文案与沉浸浮层共用同一来源）
    card.appendChild(verdictNode(correct, ungraded));

    appendAnswerBlocks(card, q);
    disableCard(card);
  }

  // 模拟考试作答后的提示：只标「已作答」并锁住输入，不显示正确答案与解析
  function showExamAnswered(card) {
    if (!card) return;
    card.appendChild(ce("p", "quiz-verdict", "已作答 · 模拟考试交卷后统一出答案"));
    disableCard(card);
  }

  // 判定条文案统一在这里生成：题卡内联与沉浸浮层都用，避免两处口径漂移
  function verdictNode(correct, ungraded) {
    if (ungraded) return ce("p", "quiz-verdict", "该题不支持自动判分，答案见下方。");
    if (correct === null) return ce("p", "quiz-verdict", "已记录你的自评。");
    return ce("p", "quiz-verdict " + (correct ? "is-correct" : "is-wrong"),
      correct ? "回答正确" : "回答错误");
  }

  // 判分 / 看答案后锁住输入控件。收藏与反馈按钮不禁用（原来就是这么设计的）。
  // 这个函数在 ffb7ff1 重构常驻操作栏时被误删，导致判分一路抛 ReferenceError。
  function disableCard(card) {
    var input = card.querySelector(".quiz-input");
    if (input) input.disabled = true;
    var selects = card.querySelectorAll(".quiz-select");
    for (var k = 0; k < selects.length; k++) selects[k].disabled = true;
  }

  // 断点恢复：某题在本轮练习里答过时，把当时的作答回填到刚渲染的卡片上。
  // 必须在 renderPractice() 建完卡片、绑定好选项点击之后调用，再走 showResult()
  // 统一标对错 / 显示答案详解 / 锁输入，保证和当场作答看到的一模一样。
  function restoreAnswered(card, q) {
    var s = state.session;
    var it = s && s.items[q.id];
    if (!it) return false;

    var cur = state.current;
    cur.selected = (it.ans || []).slice();
    cur.matchPicks = (it.picks || []).slice();
    cur.done = true;
    cur.correct = it.ungraded ? null : it.ok;

    // 选项：单选/多选按原始 label 勾回选中态（显示字母是重编号的，不能用）。
    // showResult 会接着按 label 标 is-correct / is-wrong。
    var opts = card.querySelectorAll(".quiz-option");
    for (var i = 0; i < opts.length; i++) {
      var label = opts[i].getAttribute("data-label");
      if (cur.selected.indexOf(label) >= 0) opts[i].classList.add("is-selected");
    }
    // 填空 / 数值：把当时的输入写回框里，让人看得出当初填了什么
    var input = card.querySelector(".quiz-input");
    if (input && cur.selected.length) input.value = cur.selected[0];
    // 匹配题：逐行还原下拉选择
    var selects = card.querySelectorAll(".quiz-select");
    for (var j = 0; j < selects.length; j++) {
      if (cur.matchPicks[j]) selects[j].value = cur.matchPicks[j];
    }

    if (state.exam) showExamAnswered(card);
    else showResult(card, q, it.ungraded ? null : it.ok, !!it.ungraded);
    return true;
  }

  // 答案 / 详解：判分后与「主动看答案」共用
  // 旧数据的 AI 标注写在正文前缀，会干扰阅读；读时剥掉，统一用末尾胶囊呈现。
  function solutionText(q) {
    return String(q.solution || "").replace(/^【AI 生成解析，仅供复习参考】\s*/, "");
  }

  function isAiSolution(q) {
    return !!q.aiSolution || /^【AI 生成解析，仅供复习参考】/.test(q.solution || "");
  }

  // 只构建「正确答案」块（不显示 a/b/c 代号）。浮层把它钉在顶部、题卡照常内联。
  function makeAnswerBlock(q) {
    var ansBlock = ce("div", "quiz-answer-block");
    ansBlock.appendChild(ce("p", "quiz-block-title", "正确答案"));
    ansBlock.appendChild(ce("p", "quiz-answer-text", answerText(q)));
    appendImgs(ansBlock, q.answerImgs);
    // 勘误直达：答案有疑问时不用退回去找筛选行的反馈按钮（模考中不出现）
    if (!state.exam) {
      var fb = feedbackButton(q);
      if (fb) {
        fb.textContent = "答案有误？反馈";
        fb.classList.add("quiz-answer-feedback");
        ansBlock.appendChild(fb);
      }
    }
    return ansBlock;
  }

  // 只构建「详解」块；无详解时返回 null。浮层把它放进可滚区。
  function makeSolutionBlock(q) {
    if (!hasSolution(q)) return null;
    var solBlock = ce("div", "quiz-solution-block");
    solBlock.appendChild(ce("p", "quiz-block-title", "详解"));
    var text = solutionText(q);
    if (text.trim()) {
      solBlock.appendChild(ce("p", "quiz-answer-text", text));
    }
    appendImgs(solBlock, q.solutionImgs);
    // AI 解析标注放最后：胶囊样式、不占正文开头，避免一展开就先看到免责声明
    if (isAiSolution(q)) {
      solBlock.appendChild(ce("span", "quiz-badge quiz-badge--ai", "AI 生成解析 · 仅供参考"));
    }
    return solBlock;
  }

  function appendAnswerBlocks(card, q) {
    card.appendChild(makeAnswerBlock(q));
    var sol = makeSolutionBlock(q);
    if (sol) card.appendChild(sol);
  }

  function nextQuestion() {
    clearAutoNext();
    closeReveal();   // 翻题即收起浮层，避免解析停留在下一题上
    if (!state.pool.length) return;
    state.pos++;
    if (state.pos >= groupEnd()) {
      state.pos = groupEnd() - 1;
      renderPractice();
      openGroupFinish();
      return;
    }
    groupTip("");
    renderPractice();
    syncUrl();
    window.scrollTo({ top: 0, behavior: window.siteScrollBehavior ? window.siteScrollBehavior() : "smooth" });
  }

  function prevQuestion() {
    clearAutoNext();
    closeReveal();
    if (!state.pool.length) return;
    state.pos = state.pos > groupStart() ? state.pos - 1 : groupStart();
    groupTip("");
    renderPractice();
    syncUrl();
    window.scrollTo({ top: 0, behavior: window.siteScrollBehavior ? window.siteScrollBehavior() : "smooth" });
  }

  // 快捷键 S：主动展开答案，只标正确答案、不判分也不写统计
  function revealAnswer() {
    if (state.exam) {
      homeNote("模拟考试期间不能查看答案，交卷后统一出成绩。");
      return;
    }
    var cur = state.current;
    if (!cur || cur.done) return;
    var q = cur.q;
    var card = cardOf();
    if (!card) return;

    cur.done = true;
    var opts = card.querySelectorAll(".quiz-option");
    for (var i = 0; i < opts.length; i++) {
      var label = opts[i].getAttribute("data-label");
      opts[i].disabled = true;
      var isAns = (q.answerLetters && q.answerLetters.indexOf(label) >= 0) ||
        (q.type === "judge" && norm(label) === norm(q.answer));
      if (isAns) opts[i].classList.add("is-correct");
    }

    card.appendChild(ce("p", "quiz-verdict", "已显示答案，本题不计分。"));
    appendAnswerBlocks(card, q);
    disableCard(card);

    // 答案与解析已附在题卡下方，沉浸模式不再弹浮层
  }

  /* ---------------------------- 沉浸模式 / 解析浮层 ----------------------------

     沉浸模式只留题目：工具栏 / 筛选 / 底栏 / 每日一言 / 页脚一律隐藏，题卡铺满
     视口。判分或主动看答案后，答案与详解直接附在题卡下方（与普通模式一致，
     不再弹 fixed 浮层）。

     开关：工具栏外层常驻「⛶ 沉浸」按钮进入；悬浮「退出」按钮或 Esc 退出。
     进入时尝试浏览器真全屏（requestFullscreen），被拒也静默降级为 CSS 沉浸。
     */
  function saveImmersive(on) {
    try { localStorage.setItem(CONFIG.storageImmersive, on ? "1" : "0"); } catch (err) { /* 忽略 */ }
  }

  function loadImmersive() {
    try { return localStorage.getItem(CONFIG.storageImmersive) === "1"; } catch (err) { return false; }
  }

  // 浮层开关：弹出时停自动跳题（否则答案会在眼前被下一题抽走），关掉后恢复用户的设置
  function openReveal(q, correct, ungraded, plainText) {
    var layer = $("quiz-reveal");
    if (!layer) return;
    var verdict = $("quiz-reveal-verdict");
    var ans = $("quiz-reveal-answer");
    var sol = $("quiz-reveal-solution");
    if (!verdict || !ans || !sol) return;

    verdict.textContent = "";
    var vNode = plainText ? ce("p", "quiz-verdict", plainText) : verdictNode(correct, ungraded);
    verdict.appendChild(vNode);

    ans.textContent = "";
    ans.appendChild(makeAnswerBlock(q));

    sol.textContent = "";
    var sb = makeSolutionBlock(q);
    if (sb) sol.appendChild(sb);

    var no = $("quiz-reveal-no");
    if (no) no.textContent = "第 " + q.no + " 题" + (q.id ? " · " + q.id : "");

    layer.hidden = false;
    // 浮层打开时暂停自动跳题：用户读完自己点「下一题」，体验可控
    clearAutoNext();
    var scroll = $("quiz-reveal-scroll");
    if (scroll) scroll.scrollTop = 0;
    var closeBtn = $("quiz-reveal-close");
    if (closeBtn && closeBtn.focus) closeBtn.focus();
  }

  function closeReveal() {
    var layer = $("quiz-reveal");
    if (layer) layer.hidden = true;
  }

  function revealIsOpen() {
    var layer = $("quiz-reveal");
    return !!(layer && !layer.hidden);
  }

  function requestFullscreenSafe() {
    try {
      var el = document.documentElement;
      if (el && el.requestFullscreen) {
        var p = el.requestFullscreen();
        if (p && p.catch) p.catch(function () { /* 浏览器拒绝就只用 CSS 沉浸 */ });
      }
    } catch (err) { /* 不支持真全屏时静默降级 */ }
  }

  function exitFullscreenSafe() {
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        var p = document.exitFullscreen();
        if (p && p.catch) p.catch(function () {});
      }
    } catch (err) { /* 忽略 */ }
  }

  function syncImmersiveUi() {
    var btn = $("quiz-immersive-toggle");
    if (btn) {
      btn.setAttribute("aria-pressed", state.immersive ? "true" : "false");
      btn.title = state.immersive ? "退出沉浸模式（Esc）" : "沉浸模式：只显示题目，答完答案附在题下";
      btn.textContent = state.immersive ? "⛶ 退出沉浸" : "⛶ 沉浸";
    }
    var exit = $("quiz-immersive-exit");
    if (exit) exit.hidden = !state.immersive;
    var app = $("quiz-app");
    if (app) app.classList.toggle("is-immersive", state.immersive);
    // body 上同步一份，供页面外壳（.quiz-page）让出宽度，避免依赖 :has()
    document.body.classList.toggle("quiz-body-immersive", state.immersive);
  }

  function setImmersive(on) {
    state.immersive = !!on;
    saveImmersive(state.immersive);
    if (!state.immersive) closeReveal();
    syncImmersiveUi();
    if (state.immersive) requestFullscreenSafe();
    else exitFullscreenSafe();
  }

  function bindImmersive() {
    document.addEventListener("click", function (e) {
      // 沉浸开关：进入 / 退出
      var im = e.target.closest("[data-immersive-action]");
      if (im) {
        setImmersive(im.getAttribute("data-immersive-action") === "enter");
        return;
      }
      // 浮层内操作：关 / 上一题 / 下一题
      var act = e.target.closest("[data-reveal-action]");
      if (act) {
        var what = act.getAttribute("data-reveal-action");
        if (what === "close") closeReveal();
        else if (what === "next") nextQuestion();
        else if (what === "prev") prevQuestion();
        return;
      }
      // 点浮层遮罩空白处关闭
      if (e.target.id === "quiz-reveal") closeReveal();
    });
    // 用户用浏览器 Esc 退出真全屏时，同步状态（否则 CSS 沉浸还留着）
    document.addEventListener("fullscreenchange", function () {
      if (!document.fullscreenElement && state.immersive && !revealIsOpen()) {
        // 只在没有浮层时自动退出：浮层开着时 Esc 优先关浮层
        setImmersive(false);
      }
    });
  }

  /* ---------------------------- 底部常驻操作栏 ---------------------------- */

  function refreshDock() {
    var dock = $("quiz-dock");
    if (!dock) return;
    var q = state.current && state.current.q;

    var meta = $("quiz-dock-meta");
    if (meta) {
      meta.textContent = state.pool.length
        ? "第 " + (state.pos - groupStart() + 1) + " / " + (groupEnd() - groupStart()) + " 题"
        : "";
    }
    var idEl = $("quiz-dock-id");
    if (idEl) idEl.textContent = q ? " · ID " + q.id : "";
  }

  function bindDock() {
    var dock = $("quiz-dock");
    if (!dock) return;

    dock.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-dock-action]");
      if (!btn) return;
      var action = btn.getAttribute("data-dock-action");
      if (action === "prev") prevQuestion();
      else if (action === "next") nextQuestion();
    });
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

  // 收藏 / 反馈按钮跟当前题走，放在筛选开关同一行（而非题卡头部），
  // 省出题卡顶部横向空间。每次渲染题卡时重建，确保按钮对应当前题。
  function syncFilterTools(q) {
    var host = $("quiz-filter-tools");
    if (!host) return;
    host.textContent = "";
    if (!q) return;
    host.appendChild(markButton(q));
    var fb = feedbackButton(q);
    if (fb) host.appendChild(fb);
  }

  // 章节 chip 行由题库数据动态生成（不在 HTML 写死），机械题库无 chapter 时整行隐藏。
  function buildChapterChips() {
    var row = $("quiz-chapter-row");
    if (!row) return;
    // 章节是人工智能题库专属；计算机基础不套用 c1..c10，选它时整行隐藏。
    if (!HAS_CHAPTER || state.subject === "cs") { row.hidden = true; return; }
    row.hidden = false;
    var group = row.querySelector("[data-chapter-chips]");
    if (!group) return;
    group.innerHTML = "";
    group.appendChild(ce("button", "quiz-chip is-active", "全部"));
    group.firstChild.setAttribute("data-filter", "chapter");
    group.firstChild.setAttribute("data-value", "");
    group.firstChild.type = "button";
    for (var i = 0; i < CHAPTERS.length; i++) {
      var c = CHAPTERS[i];
      var b = ce("button", "quiz-chip", chapterLabel(c));
      b.type = "button";
      b.setAttribute("data-filter", "chapter");
      b.setAttribute("data-value", c);
      group.appendChild(b);
    }
  }

  // 知识点下拉：按学科分组，AI 与 CS 的知识点绝不混用。
  // 未选学科时用 optgroup 分成「人工智能」「计算机基础」两组，一眼看清归属；
  // 选定学科后只列该科知识点。AI 知识点随章节联动，CS 无章节故不受影响。
  function refreshPointOptions() {
    var sel = $("quiz-point-select");
    if (!sel) return;
    var wrap = $("quiz-point-row");
    if (!HAS_POINT) { if (wrap) wrap.hidden = true; return; }
    if (wrap) wrap.hidden = false;

    // 当前学科下要展示的知识点组：[{label, items}]，label 为空表示不分组标题
    var groups = [];
    var valid = {};
    if (state.subject === "ai") {
      var aiPts = pointsForSubject("ai");
      groups.push({ label: "", items: aiPts });
      markValid(valid, aiPts);
    } else if (state.subject === "cs") {
      var csPts = pointsForSubject("cs");
      groups.push({ label: "", items: csPts });
      markValid(valid, csPts);
    } else {
      var aiAll = pointsForSubject("ai");
      var csAll = pointsForSubject("cs");
      if (aiAll.length) groups.push({ label: "人工智能", items: aiAll });
      if (csAll.length) groups.push({ label: "计算机基础", items: csAll });
      markValid(valid, aiAll); markValid(valid, csAll);
    }

    // 当前选择若不属于新学科/章节的选项（切科或换章后失效），清空
    if (state.point && !valid[state.point]) state.point = "";
    sel.innerHTML = "";
    var all = ce("option", null, "全部知识点");
    all.value = "";
    sel.appendChild(all);
    for (var g = 0; g < groups.length; g++) {
      var grp = groups[g];
      var parent = sel;
      if (grp.label) {
        parent = ce("optgroup", null, null);
        parent.label = grp.label;
        sel.appendChild(parent);
      }
      for (var k = 0; k < grp.items.length; k++) {
        var o = ce("option", null, grp.items[k]);
        o.value = grp.items[k];
        parent.appendChild(o);
      }
    }
    sel.value = state.point;
    var total = 0;
    for (var gi = 0; gi < groups.length; gi++) total += groups[gi].items.length;
    sel.disabled = total === 0;
  }

  function markValid(dict, items) {
    for (var i = 0; i < items.length; i++) dict[items[i]] = 1;
  }

  // 取某学科的知识点：AI 随章节联动（未选章=全章），CS 无章节取全量。
  function pointsForSubject(subject) {
    var seen = {}, out = [];
    for (var i = 0; i < QS.length; i++) {
      var q = QS[i];
      var s = q.subject === "cs" ? "cs" : "ai";
      if (s !== subject) continue;
      if (subject === "ai" && state.chapter && q.chapter !== state.chapter) continue;
      var ps = q.points || [];
      for (var j = 0; j < ps.length; j++) {
        if (ps[j] && !seen[ps[j]]) { seen[ps[j]] = 1; out.push(ps[j]); }
      }
    }
    out.sort(function (a, b) { return a.localeCompare(b, "zh"); });
    return out;
  }

  function bindFilters() {
    var host = $("quiz-filters");
    if (!host) return;

    // 分类筛选只在「数据带 subject 字段」的题库出现（AI 题库有、机械题库无）。
    var subjRow = host.querySelector("[data-filter-row='subject']");
    if (subjRow) subjRow.hidden = !HAS_SUBJECT;
    buildChapterChips();
    refreshPointOptions();

    // 折叠开关与 chip 点在同一容器里，先判开关再判 chip，避免两个监听互相误触
    var toggle = $("quiz-filters-toggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        state.filtersOpen = !state.filtersOpen;
        syncFilters();
      });
    }
    syncFilters();

    var pointSel = $("quiz-point-select");
    if (pointSel) {
      pointSel.addEventListener("change", function () {
        state.point = pointSel.value;
        if (state.paper) state.paper = null;
        state.pos = 0;
        syncChips();
        buildPool();
        renderPractice();
        updatePaperUi();
        syncUrl();
      });
    }

    host.addEventListener("click", function (e) {
      var btn = e.target.closest(".quiz-chip");
      if (!btn) return;

      var filter = btn.getAttribute("data-filter");
      var value = btn.getAttribute("data-value") || "";

      // 点筛选 = 放弃组卷，回到普通题库
      if (state.paper) state.paper = null;

      if (filter === "type") {
        state.type = state.type === value ? "" : value;
      } else if (filter === "subject") {
        state.subject = state.subject === value ? "" : value;
        // 学科是标签体系的分界：切科即清掉另一科的章节与知识点，避免空池
        state.chapter = "";
        state.point = "";
        buildChapterChips();
      } else if (filter === "chapter") {
        // 换章节时清掉旧知识点（它可能不属于新章节）
        state.chapter = state.chapter === value ? "" : value;
        state.point = "";
        refreshPointOptions();
      } else if (filter === "img") {
        state.onlyImg = !state.onlyImg;
      } else if (filter === "solution") {
        state.onlySolution = !state.onlySolution;
      } else if (filter === "wrong") {
        state.onlyWrong = !state.onlyWrong;
      } else if (filter === "mark") {
        state.onlyMark = !state.onlyMark;
      } else if (filter === "undone") {
        state.onlyUndone = !state.onlyUndone;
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
    if (view !== "practice") {
      clearAutoNext();
      closeReveal();
      closeGroupFinish();
      // 沉浸只属于刷题页：离开时收回，别把首页/记录页也藏了
      if (state.immersive) setImmersive(false);
    }
    state.view = view;
    state.mode = view === "search" ? "search" : "practice";

    var home = $("quiz-home");
    var records = $("quiz-records");
    var sessionEl = $("quiz-session");
    var listEl = $("quiz-list");
    var toolbar = $("quiz-toolbar");
    var filters = $("quiz-filters");
    var practice = $("quiz-practice");
    var search = $("quiz-search");
    var progress = $("quiz-progress");
    var morePanel = $("quiz-more-panel");
    var moreToggle = $("quiz-more-toggle");
    if (morePanel && moreToggle) {
      morePanel.hidden = true;
      moreToggle.setAttribute("aria-expanded", "false");
    }

    if (home) home.hidden = view !== "home";
    if (records) records.hidden = view !== "records";
    if (sessionEl) sessionEl.hidden = view !== "session";
    if (listEl) listEl.hidden = view !== "list";
    if (view !== "home") hideNotice();
    // 工具栏（刷题 / 搜索 / 答题卡 / 交卷）只在刷题与搜索页出现
    if (toolbar) toolbar.hidden = view === "home" || view === "records" ||
      view === "session" || view === "list";
    if (practice) practice.hidden = view !== "practice";
    if (search) search.hidden = view !== "search";
    if (progress) progress.hidden = view !== "practice";

    // 交卷只在刷题页有意义：搜索 / 记录 / 回看 / 清单里不能拿旧题池结算
    var submitBtn = $("quiz-submit");
    if (submitBtn) submitBtn.hidden = view !== "practice";

    // 自动跳题与沉浸按钮上移到了工具栏，同样只在刷题页出现（搜索页不需要它们）
    var autoBtn = $("quiz-dock-auto");
    if (autoBtn) autoBtn.hidden = view !== "practice";
    var imBtn = $("quiz-immersive-toggle");
    if (imBtn) imBtn.hidden = view !== "practice";

    // 模糊 / 精准切换只在搜索页出现，与自动跳题互补
    var preciseBtn = $("quiz-precise-toggle");
    if (preciseBtn) preciseBtn.hidden = view !== "search";

    // 答题卡只在刷题页有意义，搜索页藏掉入口并关掉可能开着的层
    var sheetBtn = $("quiz-sheet-open");
    if (sheetBtn) sheetBtn.hidden = view !== "practice";
    var dock = $("quiz-dock");
    if (dock) dock.hidden = view !== "practice";
    document.body.classList.toggle("quiz-dock-visible", view === "practice");
    if (view !== "practice") closeSheet();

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
    } else if (view === "records") {
      renderRecords();
      pauseTimer();
    } else if (view === "session") {
      renderSession(state.viewing);
      pauseTimer();
    } else if (view === "list") {
      renderQList(state.listKind);
      pauseTimer();
    } else {
      pauseTimer();
    }

    updatePaperUi();
    updateHome();
    updateTimerUi();
    refreshGroupBar();
    syncUrl();
    syncSearchTop();   // 回顶按钮只在搜索页显示，切页立即重判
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
    // 筛选行在刷题页常显：收藏 / 反馈工具与「筛选」开关并排，组卷/专练时
    // 只由 syncFilters 藏掉开关与折叠体，工具入口始终保留。
    if (filters) filters.hidden = state.view !== "practice";
    syncFilters();
  }

  function homeNote(text) {
    var el = $("quiz-home-note");
    if (el) el.textContent = text;
  }

  function updateHome() {
    syncGroupPickerUi();
    syncTemplateUi();
    var wrongCount = Object.keys(state.wrong).length;
    var count = $("quiz-wrong-count");
    if (count) count.textContent = String(wrongCount);

    var marked = Object.keys(state.marks).length;
    var markCount = $("quiz-mark-count");
    if (markCount) markCount.textContent = String(marked);

    // 专练入口上的角标：错题 / 收藏各多少道
    var trainWrong = $("quiz-train-wrong");
    if (trainWrong) trainWrong.textContent = String(wrongCount);
    var trainMark = $("quiz-train-mark");
    if (trainMark) trainMark.textContent = String(marked);

    // 题量从数据算，换题库时首页文案不用手改；顺带报可判分题数，
    // 免得用户以为 1005 道都能判（少数题原卷没答案，只展示不判分）
    var stat = $("quiz-home-stat");
    if (stat) {
      var gradable = QS.filter(isAutoGradable).length;
      stat.textContent = QS.length + " 道题（可自动判分 " + gradable + " 道）";
    }

    // 误触退出保护：只有「进行中的练习」才有继续入口；交卷后 session 清空自然消失
    var resume = $("quiz-home-resume");
    if (resume) {
      var resumable = !!state.session && state.pool.length > 0 && state.view !== "practice";
      resume.hidden = !resumable;
      if (resumable) {
        resume.textContent = "继续练习 · 第 " + (state.pos + 1) + " / " + state.pool.length + " 题";
      }
    }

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
      else if (f === "subject") on = state.subject === v;
      else if (f === "chapter") on = state.chapter === v;
      else if (f === "img") on = state.onlyImg;
      else if (f === "solution") on = state.onlySolution;
      else if (f === "wrong") on = state.onlyWrong;
      else if (f === "mark") on = state.onlyMark;
      else if (f === "undone") on = state.onlyUndone;
      chips[i].classList.toggle("is-active", on);
      chips[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
    refreshPointOptions();
    syncFilters();
  }

  // 组卷 / 固定题池的专练下筛选被锁：开关与折叠体都藏，但筛选行仍显示
  // （收藏 / 反馈工具在同行的右侧，不能随开关一起藏掉）。
  function filtersLocked() {
    return !!state.paper || !!(state.session && state.session.mode !== "free");
  }

  // 筛选条默认收起；标题旁摘要显示当前条件，收起时也知道正在按什么刷
  function syncFilters() {
    var body = $("quiz-filters-body");
    var toggle = $("quiz-filters-toggle");
    var locked = filtersLocked();
    if (body) body.hidden = locked || !state.filtersOpen;
    if (toggle) {
      toggle.hidden = locked;
      toggle.classList.toggle("is-open", state.filtersOpen);
      toggle.setAttribute("aria-expanded", state.filtersOpen ? "true" : "false");
      var caret = toggle.querySelector(".quiz-filters-caret");
      if (caret) caret.textContent = state.filtersOpen ? "▾" : "▸";
    }

    var parts = [];
    if (state.type) parts.push(TYPE_LABEL[state.type] || state.type);
    if (state.subject) parts.push(SUBJECT_LABEL[state.subject] || state.subject);
    if (state.chapter) parts.push(chapterLabel(state.chapter));
    if (state.point) parts.push(state.point);
    if (state.onlyImg) parts.push("含图");
    if (state.onlySolution) parts.push("有详解");
    if (state.onlyWrong) parts.push("错题");
    if (state.onlyMark) parts.push("收藏");
    if (state.onlyUndone) parts.push("未做");
    if (state.paper) parts.push("组卷");
    var summary = $("quiz-filters-summary");
    if (summary) {
      summary.textContent = parts.length ? " · " + parts.join("、") : "";
      var host = $("quiz-filters");
      if (host) host.classList.toggle("has-filter", parts.length > 0);
    }
  }

  function clearFilters() {
    state.type = "";
    state.subject = "";
    state.chapter = "";
    state.point = "";
    state.onlyImg = false;
    state.onlySolution = false;
    state.onlyWrong = false;
    state.onlyMark = false;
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
    beginSession("free", defaultSessionLabel());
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

  /* -------------------- 搜索预热与分级加载 --------------------
     两个卡顿点提前消化：
     ① 索引：首次点「搜索」时才建 bigram 索引（遍历全部题）会顿一下，
        这里在页面空闲时先建好；setView 里那次调用因幂等会直接返回。
     ② 图片：全量结果下不一次性并发拉图，分两级顺序加载——
        第一级：首屏 THUMB_WARM 条缩略图「保证预加载」，等到 load/error 完成
        （带超时兜底，省流量 / 2G 下同样执行，单张仅几 KB）后才把 src 交给卡片，
        确保首屏不白块；第二级：首屏完成后，后续结果按序低并发缓慢预取，
        滚动到时直接命中缓存。每次新搜索递增 searchSeq，旧队列立即停止。 */
  function warmSearchIndex() {
    if (state.searchIndex) return;
    var idle = window.requestIdleCallback || function (fn) { return setTimeout(fn, 200); };
    idle(function () { buildSearchIndex(); });
  }

  var THUMB_WARM = 12;      // 首屏保证预加载的缩略图条数
  var THUMB_BATCH = 2;      // 后续每批预取张数（低并发）
  var THUMB_GAP = 120;      // 后续每批间隔 ms
  var THUMB_TIMEOUT = 4000; // 单张等待上限，防止挂起阻塞后续
  var warmThumbs = {};      // src -> "loading" | "done"，避免重复请求
  var searchSeq = 0;        // 每次搜索递增，取消上一次遗留的后台加载

  function loadThumb(src, cb) {
    if (warmThumbs[src] === "done") { cb(); return; }
    if (warmThumbs[src] === "loading") {
      var start = Date.now();
      (function poll() {
        if (warmThumbs[src] === "done" || Date.now() - start > THUMB_TIMEOUT) { cb(); return; }
        setTimeout(poll, 40);
      })();
      return;
    }
    warmThumbs[src] = "loading";
    var img = new Image();
    var finished = false;
    var done = function () {
      if (finished) return;
      finished = true;
      warmThumbs[src] = "done";
      cb();
    };
    img.onload = done;
    img.onerror = done;
    img.decoding = "async";
    img.src = src;
    setTimeout(done, THUMB_TIMEOUT);
    if (img.complete) done();
  }

  function assignThumb(img, src) {
    img.src = src;
    // 缓存命中时 load 事件可能不触发，及时清掉加载占位态
    if (img.complete && img.naturalWidth > 0) {
      img.classList.remove("quiz-img-loading");
      img.classList.add("is-loaded");
    }
  }

  function startSearchThumbQueue(items) {
    var seq = ++searchSeq;
    var alive = function () { return seq === searchSeq; };
    var first = items.slice(0, THUMB_WARM);
    var rest = items.slice(THUMB_WARM);
    var conn = navigator.connection;
    var slow = conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ""));
    var gap = slow ? 300 : THUMB_GAP;

    function loadRest(i) {
      if (!alive() || i >= rest.length) return;
      var batch = rest.slice(i, i + THUMB_BATCH);
      var ready = [];
      var shown = 0;
      batch.forEach(function (c, k) {
        var src = thumbSrc(c.thumb).thumb;
        loadThumb(src, function () {
          if (!alive()) return;
          ready[k] = src;
          // 批内按结果顺序交付，避免并发完成先后造成缩略图乱序
          while (shown < batch.length && ready[shown]) {
            assignThumb(batch[shown].img, ready[shown]);
            shown++;
          }
          if (shown === batch.length) {
            setTimeout(function () { loadRest(i + batch.length); }, gap);
          }
        });
      });
    }

    if (!first.length) { loadRest(0); return; }
    var pending = first.length;
    first.forEach(function (c) {
      loadThumb(thumbSrc(c.thumb).thumb, function () {
        if (!alive()) return;
        if (--pending > 0) return;
        // 首屏全部预加载完成后，按结果顺序一次性交给卡片（直接命中缓存）
        first.forEach(function (item) {
          assignThumb(item.img, thumbSrc(item.thumb).thumb);
        });
        setTimeout(function () { loadRest(0); }, gap);
      });
    });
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

    var nq = norm(query);
    var ranked;

    if (state.preciseSearch) {
      // 精准：题干 / 答案 / 详解 / 任一选项，去掉空白后与关键词「完全相等」。
      // 不建 bigram、不评分，结果按题号排；严格不多不少。
      ranked = QS.filter(function (q) {
        if (norm(q.stem) === nq || norm(q.answer) === nq || norm(q.solution) === nq) {
          return true;
        }
        return (q.options || []).some(function (o) { return norm(o.text) === nq; });
      }).map(function (q) {
        return { q: q, score: 0 };
      }).sort(function (a, b) { return a.q.no - b.q.no; });
    } else {
      // 模糊：bigram 分词命中打分，且题干 / 答案 / 详解 / 选项「包含」即加权。
      var idx = state.searchIndex || {};
      var grams = bigrams(query);
      var score = {};

      grams.forEach(function (g) {
        (idx[g] || []).forEach(function (id) {
          score[id] = (score[id] || 0) + 1;
        });
      });

      ranked = Object.keys(score).map(function (id) {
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
    }

    var total = ranked.length;
    // 精准与模糊搜索均全量展示，不截断结果条数
    var hits = ranked;

    if (!hits.length) {
      var hints = CONFIG.searchHints.split(/[、,，]/).map(function (x) {
        return x.trim();
      }).filter(Boolean).slice(0, 3);
      var tip = hints.length
        ? "没有匹配的题目。换个关键词试试，比如「" + hints.join("」「") + "」。"
        : "没有匹配的题目。换个说法，或者用更短的词试试。";
      host.appendChild(ce("div", "quiz-empty", tip));
      return;
    }

    var summary = ce("div", "quiz-progress", "找到 " + total + " 题 · 「" + query + "」");
    summary.setAttribute("role", "status");
    host.appendChild(summary);

    // 全量结果一次性插入，避免逐条 appendChild 触发多次整页重排
    var pendingThumbs = [];
    var frag = document.createDocumentFragment();
    hits.forEach(function (hit) {
      frag.appendChild(resultCard(hit.q, query, state.preciseSearch, pendingThumbs));
    });
    host.appendChild(frag);
    // 首屏缩略图保证预加载完成后，再缓慢加载后续图片
    startSearchThumbQueue(pendingThumbs);
  }

  function resultCard(q, query, precise, pendingThumbs) {
    var wrap = ce("div", "quiz-result");
    wrap.setAttribute("data-qid", q.id);
    var head = ce("button", "quiz-result-head");
    head.type = "button";

    // 同题干 / 相似题靠文字分不出来，列表里直接给缩略图（题干图或选项图）
    var thumb = thumbOf(q);
    if (thumb) {
      var tw = ce("span", "quiz-result-thumb");
      var img = thumbImgEl(thumb, "quiz-thumb-img", !!pendingThumbs);
      tw.appendChild(img);
      if (pendingThumbs) pendingThumbs.push({ img: img, thumb: thumb });
      head.appendChild(tw);
    }

    var body = ce("span", "quiz-result-body");
    var meta = ce("span", "quiz-result-meta");
    meta.appendChild(ce("span", null, "第 " + q.no + " 题"));
    meta.appendChild(ce("span", "quiz-badge", TYPE_LABEL[q.type] || q.type));
    var subjBadge = subjectBadge(q);
    if (subjBadge) meta.appendChild(subjBadge);
    if (hasImgs(q)) meta.appendChild(ce("span", "quiz-badge", "含图"));
    if (visuallyAmbiguous(q)) {
      meta.appendChild(ce("span", "quiz-badge quiz-badge--warn", "同题干·选项不同"));
    }

    // 命中位置提示：精准模式用「完全相等」，模糊模式用「包含」，与实际口径一致
    var nq = norm(query);
    var hit = function (text) {
      return precise ? norm(text) === nq : norm(text).indexOf(nq) >= 0;
    };
    if (hit(q.answer)) meta.appendChild(ce("span", "quiz-badge", "命中：答案"));
    if (hit(q.solution)) meta.appendChild(ce("span", "quiz-badge", "命中：详解"));
    (q.options || []).forEach(function (o) {
      if (hit(o.text)) {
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
      var list = ce("ul", "quiz-options" + optionsGridClass(q.options));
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
      var text = solutionText(q);
      if (text.trim()) {
        ansBody.appendChild(ce("p", "quiz-answer-text", text));
      }
      appendImgs(ansBody, q.solutionImgs);
      if (isAiSolution(q)) {
        ansBody.appendChild(ce("span", "quiz-badge quiz-badge--ai", "AI 生成解析 · 仅供参考"));
      }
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
        // 搜索进来的题默认不打乱选项（搜索结果里看到的就是原序，点进来保持一致）
        state.keepOriginalOnce = true;
        setMode("practice");
        window.scrollTo({ top: 0, behavior: window.siteScrollBehavior ? window.siteScrollBehavior() : "smooth" });
      }
    });
    preview.appendChild(go);

    head.addEventListener("click", function () {
      preview.hidden = !preview.hidden;
    });

    // 搜索结果直接收藏：按钮是 wrap 的直接子元素，不嵌在 head 这个 button 里。
    // 图标按钮，与刷题卡的收藏共用 data-mark-id，状态互相同步。
    var mark = markButton(q, true);
    mark.addEventListener("click", function (e) { e.stopPropagation(); });

    wrap.appendChild(head);
    wrap.appendChild(mark);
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

      // 误触退出后回到原进度：state.pool / pos / session 都还在，直接切视图即可
      if (action === "resume") {
        if (!state.session || !state.pool.length) {
          homeNote("没有进行中的练习，先选一种方式开始吧。");
          return;
        }
        setView("practice");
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
        return;
      }

      if (action === "mark") {
        if (!Object.keys(state.marks).length) {
          homeNote("还没有收藏的题，刷题时点题目右上角的「☆ 收藏」就行。");
          return;
        }
        state.paper = null;
        clearFilters();
        state.onlyMark = true;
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

  function bindAutoNext() {
    var inputs = document.querySelectorAll("[data-auto-next]");
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].addEventListener("change", function () {
        setAutoNext(this.checked);
      });
    }
    var btn = $("quiz-dock-auto");
    if (btn) {
      btn.addEventListener("click", function () { setAutoNext(!state.autoNext); });
    }
    setAutoNext(state.autoNext);
  }

  function bindShuffle() {
    var inputs = document.querySelectorAll("[data-shuffle-options]");
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].addEventListener("change", function () {
        setShuffle(this.checked);
      });
    }
    var btn = $("quiz-shuffle-toggle");
    if (btn) {
      btn.addEventListener("click", function () { setShuffle(!state.shuffleOptions); });
    }
    setShuffle(state.shuffleOptions);
  }

  function bindPrecise() {
    var btn = $("quiz-precise-toggle");
    if (btn) {
      btn.addEventListener("click", function () { setPrecise(!state.preciseSearch); });
    }
    setPrecise(state.preciseSearch);
  }

  function bindTimer() {
    var toggle = $("quiz-timer-toggle");
    if (toggle) {
      toggle.checked = state.timer.on;
      toggle.addEventListener("change", function () { setTimerOn(this.checked); });
    }

    // 刷题工具栏的计时按钮：随时开关，不必回首页
    var timerBtn = $("quiz-timer-toggle-btn");
    if (timerBtn) {
      timerBtn.addEventListener("click", function () { setTimerOn(!state.timer.on); });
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
      marks: Object.keys(state.marks),
      stats: state.records,
      sessions: state.sessions,   // 做题记录也一起带走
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
    if (file.size > 5 * 1024 * 1024) {
      homeNote("文件超过 5MB，可能不是本页导出的题库文件。");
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
        state.wrongStreak[key] = 0;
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

      // 收藏同样只认当前题库存在的 id
      var markAdded = 0;
      if (Array.isArray(data.marks)) {
        data.marks.forEach(function (id) {
          var key = String(id);
          if (!byId[key]) return;
          if (!state.marks[key]) markAdded++;
          state.marks[key] = 1;
        });
        saveMarks(state.marks);
      }

      // 做题记录按 id 去重合并；结构不完整的直接跳过，不让一个坏文件把记录毁掉
      var sessionAdded = 0;
      if (Array.isArray(data.sessions)) {
        var seen = {};
        state.sessions.forEach(function (r) { seen[r.id] = 1; });
        data.sessions.forEach(function (rec) {
          if (!rec || typeof rec.id !== "string" || seen[rec.id] || !Array.isArray(rec.items)) return;
          seen[rec.id] = 1;
          state.sessions.push(rec);
          sessionAdded++;
        });
        state.sessions.sort(function (a, b) { return (b.at || 0) - (a.at || 0); });
        state.sessions = state.sessions.slice(0, MAX_SESSIONS);
        saveSessions(state.sessions);
      }

      saveWrong(state.wrong);
      renderStats();
      updateHome();
      var from = data.code ? "（来自 " + data.code + "）" : "";
      var foreign = data.app && data.app !== CONFIG.basePath
        ? "，注意：文件来自另一份题库 " + data.app
        : "";
      homeNote("导入完成" + from + "：新增 " + added + " 条错题" +
        (markAdded ? "、" + markAdded + " 条收藏" : "") +
        (sessionAdded ? "、" + sessionAdded + " 次练习记录" : "") +
        (skipped ? "，跳过 " + skipped + " 条当前题库没有的题" : "") + foreign + "。");
    };
    reader.onerror = function () { homeNote("读取文件失败。"); };
    reader.readAsText(file, "utf-8");
  }

  function clearLocalData() {
    var total = Object.keys(state.wrong).length;
    var recCount = Object.keys(state.records).length;
    var markCount = Object.keys(state.marks).length;
    var sessionCount = state.sessions.length;
    if (!total && !recCount && !markCount && !sessionCount && !state.timer.on) {
      homeNote("本机没有可清除的数据。");
      return;
    }
    var msg = "将清除本机全部错题（" + total + " 条）、收藏（" + markCount +
      " 条）、作答统计（" + recCount + " 题）、做题记录（" + sessionCount +
      " 次）与计时偏好，代号和昵称保留。确定？";
    if (!window.confirm(msg)) return;
    state.wrong = {};
    state.wrongStreak = {};
    saveWrong(state.wrong);
    saveWrongStreak(state.wrongStreak);
    state.marks = {};
    saveMarks(state.marks);
    state.records = {};
    saveRecords(state.records);
    state.sessions = [];
    saveSessions(state.sessions);
    try {
      localStorage.removeItem(CONFIG.storageTimer);
      localStorage.removeItem(CONFIG.storageTimerMode);
      localStorage.removeItem(CONFIG.storageTimerLimit);
    } catch (err) { /* 忽略 */ }
    clearProgress();
    state.session = null;   // 首页「继续练习」入口随之消失；不动 pool，避免破坏当前视图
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

    // 搜索结果一键回顶：复用笔记页 .back-to-top 的显隐样式（notes.css 题库页已引），
    // 具体绑定见 bindSearchBackTop()，显隐状态由 setView 调用 syncSearchTop() 同步。
    bindSearchBackTop();

    syncChrome();
  }

  // 搜索页回顶按钮：只在搜索页、滚动超过 300px 时出现。
  // 刷题页有底栏、翻题本来就回顶，故不在刷题页显示，避免悬浮按钮与底栏打架。
  function bindSearchBackTop() {
    var top = $("quiz-search-top");
    if (!top) return;
    window.addEventListener("scroll", syncSearchTop, { passive: true });
    top.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: window.siteScrollBehavior ? window.siteScrollBehavior() : "smooth" });
    });
    syncSearchTop();
  }

  function syncSearchTop() {
    var top = $("quiz-search-top");
    if (!top) return;
    top.classList.toggle("is-visible", state.view === "search" && window.scrollY > 300);
  }

  function bindLightbox() {
    var box = $("quiz-lightbox");
    var img = $("quiz-lightbox-img");
    if (!box || !img) return;

    document.addEventListener("click", function (e) {
      var t = e.target;
      if (!t || !t.classList) return;
      // 只认图片本身：点选项的其它区域（含图片容器的留白）一律算选选项，
      // 避免「点一下既选中又弹大图」。
      if (t.tagName !== "IMG" || !t.classList.contains("quiz-img")) return;
      img.src = t.src;
      box.hidden = false;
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

  /* ---------------------------- 答题卡 ---------------------------- */

  // 答题卡格子上显示的作答缩略：单选/判断取字母或「对/错」，多选拼成 AB，
  // 填空/简答取前两字，连线题只标「连」。只做展示，不参与判分。
  function sheetAnswerLabel(q, item) {
    if (!item) return "";
    var ans = item.ans || [];
    var picks = item.picks || [];
    if (q.type === "match" && picks.length) return "连";
    if (!ans.length) return "";
    var s = ans.join("");
    if (s === "对" || s === "错") return s;
    return s.length > 2 ? s.slice(0, 2) : s;
  }

  // 顶部摘要跟着当前筛选走：换个章节/知识点，打开的答题卡就只描述这一池题。
  function sheetFilterText() {
    var parts = [];
    if (state.paper) {
      parts.push("自定义组卷");
    } else {
      if (state.subject) parts.push(state.subject === "ai" ? "人工智能" : "计算机基础");
      if (state.chapter) parts.push(chapterLabel(state.chapter));
      if (state.point) parts.push(state.point);
      if (state.type) parts.push(TYPE_LABEL[state.type] || state.type);
      if (state.onlyWrong) parts.push("仅错题");
      if (state.onlyMark) parts.push("仅收藏");
      if (state.onlyImg) parts.push("仅图题");
      if (state.onlySolution) parts.push("仅带解析");
    }
    return "当前筛选：" + (parts.length ? parts.join(" / ") : "全部题目");
  }

  function renderSheet() {
    var grid = $("quiz-sheet-grid");
    if (!grid) return;
    grid.textContent = "";

    var frag = document.createDocumentFragment();
    var answered = 0, right = 0, bad = 0, ungraded = 0, marked = 0, historic = 0;
    var items = (state.session && state.session.items) || {};

    state.pool.forEach(function (q, i) {
      var item = items[q.id];                 // 本轮逐题作答（含答案与对错）
      var rec = state.records[q.id];          // 历史累计，仅作未答时的兜底提示
      var isMark = !!state.marks[q.id];
      var cls = "quiz-sheet-cell";
      var status = "未答";

      if (item) {
        answered++;
        if (item.ungraded) { cls += " is-ungraded"; status = "待自评"; ungraded++; }
        else if (item.ok === true) { cls += " is-ok"; status = "答对"; right++; }
        else if (item.ok === false) { cls += " is-bad"; status = "答错"; bad++; }
        else { cls += " is-done"; status = "已答"; }
      } else if (rec && rec.w) {
        cls += " is-wrong"; status = "历史答错过 " + rec.w + " 次"; historic++;
      } else if (rec && rec.a) {
        cls += " is-done"; status = "历史做过"; historic++;
      }
      if (isMark) { cls += " is-mark"; marked++; }
      if (i === state.pos) cls += " is-current";

      var cell = ce("button", cls);
      cell.type = "button";
      // 格子用「池内序号」而非全局题号：筛选后从 1 连续排，和 dajiba 一致；
      // 原卷号放到 title，避免丢掉对答案时的定位信息。
      cell.appendChild(ce("span", "quiz-sheet-num", String(i + 1)));
      var lab = sheetAnswerLabel(q, item);
      if (lab) cell.appendChild(ce("span", "quiz-sheet-ans", lab));
      cell.title = "本池第 " + (i + 1) + " 题 · 原卷第 " + q.no + " 题" +
        "（" + status + "）" +
        (lab ? " · 你的答案 " + lab : "") +
        (isMark ? " · 已收藏" : "");
      cell.addEventListener("click", function () {
        state.pos = i;
        closeSheet();
        renderPractice();
        syncUrl();
        window.scrollTo({ top: 0, behavior: window.siteScrollBehavior ? window.siteScrollBehavior() : "smooth" });
      });
      frag.appendChild(cell);
    });

    grid.appendChild(frag);

    var filterLine = $("quiz-sheet-filter");
    if (filterLine) filterLine.textContent = sheetFilterText();

    var summary = $("quiz-sheet-summary");
    if (summary) {
      summary.textContent = "共 " + state.pool.length + " 题 · 已答 " + answered +
        "（对 " + right + " / 错 " + bad + " / 待评 " + ungraded + "）" +
        (historic ? " · 历史 " + historic : "") + " · 收藏 " + marked;
    }
  }

  function openSheet() {
    var layer = $("quiz-sheet");
    if (!layer) return;
    renderSheet();
    layer.hidden = false;
    var close = $("quiz-sheet-close");
    if (close && close.focus) close.focus();
  }

  function closeSheet() {
    var layer = $("quiz-sheet");
    if (!layer || layer.hidden) return;
    layer.hidden = true;
    var open = $("quiz-sheet-open");
    if (open && open.focus) open.focus();
  }

  function bindSheet() {
    var layer = $("quiz-sheet");
    if (!layer) return;

    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-sheet-action]");
      if (btn) {
        var action = btn.getAttribute("data-sheet-action");
        if (action === "open") openSheet();
        else if (action === "submit") {
          // 答题卡里直接交卷，不用先关掉再去找底栏那个按钮
          closeSheet();
          var submit = $("quiz-submit");
          if (submit && !submit.hidden) submit.click();
        } else closeSheet();
        return;
      }
      if (e.target === layer) closeSheet();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeSheet();
    });
  }

  // 快捷键说明面板：按 ? 或点首页「快捷键」打开，按钮 title 同步标出键位
  function bindShortcuts() {
    var layer = $("quiz-shortcuts");
    var openBtn = $("quiz-shortcuts-open");
    function close() { if (layer) layer.hidden = true; }
    if (openBtn) openBtn.addEventListener("click", function () {
      if (layer) layer.hidden = false;
    });
    if (layer) {
      layer.addEventListener("click", function (e) {
        if (e.target === layer || (e.target.closest && e.target.closest("#quiz-shortcuts-close"))) close();
      });
    }
    var hints = [
      ["#quiz-sheet-open", "答题卡（Shift+S）"],
      ["#quiz-dock .quiz-prev", "上一题（←）"],
      ["#quiz-dock .quiz-next", "下一题（→ / Enter）"],
      ["#quiz-immersive-toggle", "沉浸模式（Esc 退出）"]
    ];
    hints.forEach(function (pair) {
      var el = document.querySelector(pair[0]);
      if (el) el.title = pair[1];
    });
    document.addEventListener("keydown", function (e) {
      var tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "?" || (e.key === "/" && e.shiftKey)) {
        if (layer) { layer.hidden = !layer.hidden; e.preventDefault(); }
        return;
      }
      if (e.key === "Escape" && layer && !layer.hidden) {
        close();
        e.preventDefault();
      }
    });
  }

  function bindKeyboard() {
    document.addEventListener("keydown", function (e) {
      var help = $("quiz-shortcuts");
      if (help && !help.hidden) return;   // 说明面板开着时交给它处理
      if (state.view !== "practice") return;
      var tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      var intro = $("quiz-intro");
      var sheet = $("quiz-sheet");
      // Shift+S 开关答题卡（借鉴 dajiba 的 S 快捷键）；小写 s 仍保留「看答案」，
      // 两者不冲突。放在弹层拦截之前，答题卡开着时也能用同一个键关掉。
      if (e.key === "S" && e.shiftKey) {
        e.preventDefault();
        if (sheet && !sheet.hidden) closeSheet();
        else openSheet();
        return;
      }
      // 解析浮层开着：Esc 关、←→ 翻题（翻题函数会顺带收起浮层）、Enter 下一题
      if (revealIsOpen()) {
        if (e.key === "Escape") { e.preventDefault(); closeReveal(); }
        else if (e.key === "ArrowLeft") { e.preventDefault(); prevQuestion(); }
        else if (e.key === "ArrowRight" || e.key === "Enter") { e.preventDefault(); nextQuestion(); }
        return;
      }
      // 询问 / 答题卡 / 简介弹层开着时不翻题；询问弹层允许 Esc 关闭
      var finish = $("quiz-group-finish");
      if ((intro && !intro.hidden) || (sheet && !sheet.hidden) || (finish && !finish.hidden)) {
        if (e.key === "Escape" && finish && !finish.hidden) {
          e.preventDefault();
          closeGroupFinish();
        }
        return;
      }

      // 沉浸中无浮层时，Esc 退出沉浸
      if (e.key === "Escape" && state.immersive) {
        e.preventDefault();
        setImmersive(false);
        return;
      }

      if (e.key === "Enter") {
        var next = document.querySelector("#quiz-dock .quiz-next");
        if (next && state.current && state.current.done) {
          e.preventDefault();
          next.click();
        }
        return;
      }

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevQuestion();
        return;
      }

      if (e.key === "ArrowRight") {
        e.preventDefault();
        nextQuestion();
        return;
      }

      if (e.key === "s") {
        e.preventDefault();
        revealAnswer();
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

  /* ================= 练习会话 / 做题记录 / 专练与清单 =================

     一份「练习」= 一次进入 practice 的题池。作答边做边记进 state.session，
     点「交卷」时做成一份快照存进 localStorage，之后可以在「做题记录」里回看：
     答题卡按答对（绿）/ 答错（红）/ 待自评（灰）着色，点某一格看当时的作答
     与标准答案。没作答的题一律按错算（与你要求的口径一致）。

     快照结构：
       { id, at, mode, label, total, scored, right,
         items: [ { id, no, type, ok, ungraded, ans: [...], picks: [...] } ] }
     */

  var MAX_SESSIONS = 30;   // 只留最近 30 次，别把 localStorage 撑爆

  function loadSessions() {
    try {
      var raw = localStorage.getItem(CONFIG.storageSessions);
      var list = raw ? JSON.parse(raw) : [];
      if (Object.prototype.toString.call(list) !== "[object Array]") return [];
      // 老版本 / 手动改坏的记录不加载，免得一页记录里一个 NaN 就整页挂掉
      return list.filter(function (r) {
        return r && typeof r.id === "string" && Array.isArray(r.items);
      });
    } catch (err) {
      return [];
    }
  }

  function saveSessions(list) {
    try {
      localStorage.setItem(CONFIG.storageSessions, JSON.stringify(list.slice(0, MAX_SESSIONS)));
    } catch (err) {
      // 配额满 / 隐私模式：只留最近几次再试一次，至少别整个失败
      try {
        localStorage.setItem(CONFIG.storageSessions, JSON.stringify(list.slice(0, 5)));
      } catch (err2) { /* 放弃 */ }
    }
  }

  function fmtTime(ts) {
    var d = new Date(ts);
    function p(n) { return (n < 10 ? "0" : "") + n; }
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) +
      " " + p(d.getHours()) + ":" + p(d.getMinutes());
  }

  /* ------------------------------ 断点续做 ------------------------------

     做题记录（Sessions）只在交卷那一刻生成，进行中的练习存不了。
     这里单独存一份「没交卷的进度」：题池的题目 id 数组 + 当前位置 + 作答快照
     + 筛选/组卷条件。存 id 而不是整题对象：省空间，且题库升级后按 id 查回当前
     数据，不会把旧题干/旧选项一起冻进 localStorage。

     与记录彻底分开：交卷清断点，清空记录不动断点（断点属于「还没做完」）。
     */
  function saveProgress() {
    // 只有「进行中的练习」才存；搜索直达单题、回看记录等都不算断点
    if (!state.session || !state.pool.length) return;
    var snapshot = {
      v: 2,
      ids: state.pool.map(function (q) { return q.id; }),
      pos: state.pos,
      session: state.session,
      stats: { answered: state.stats.answered, correct: state.stats.correct },
      filters: {
        type: state.type, subject: state.subject,
        chapter: state.chapter, point: state.point,
        onlyImg: state.onlyImg, onlySolution: state.onlySolution,
        onlyWrong: state.onlyWrong, onlyMark: state.onlyMark, onlyUndone: state.onlyUndone,
        paper: state.paper
      },
      at: Date.now()
    };
    try {
      localStorage.setItem(CONFIG.storageProgress, JSON.stringify(snapshot));
    } catch (err) { /* 配额满 / 隐私模式：断点丢了不影响刷题本身 */ }
  }

  function loadProgress() {
    try {
      var raw = localStorage.getItem(CONFIG.storageProgress);
      if (!raw) return null;
      var p = JSON.parse(raw);
      // 结构校验：坏数据直接当没断点，不让一页题因为残留脏值起不来。
      // v1 是早期只存池/位置的快照；v2 起带上 session.items（逐题作答），
      // 两版都要能读，否则历史断点会被误判成脏数据丢掉。
      if (!p || (p.v !== 1 && p.v !== 2) || !Array.isArray(p.ids) || !p.ids.length ||
          !p.session || typeof p.session !== "object" ||
          !p.session.items || typeof p.session.items !== "object" ||
          typeof p.pos !== "number") return null;
      if (p.pos < 0 || p.pos >= p.ids.length) p.pos = 0;
      return p;
    } catch (err) {
      return null;
    }
  }

  function clearProgress() {
    try { localStorage.removeItem(CONFIG.storageProgress); } catch (err) { /* 忽略 */ }
  }

  // 从断点快照重建题池：按 id 查回当前题库数据，查不到的题（题库换版本删掉了）
  // 直接丢弃；因此 pos 要在重建后重新夹到合法范围。
  function applyProgress(p) {
    var pool = [];
    var seen = {};
    for (var i = 0; i < p.ids.length; i++) {
      var q = byId[p.ids[i]];
      if (q && !seen[q.id]) { pool.push(q); seen[q.id] = 1; }
    }
    if (!pool.length) return false;

    var f = p.filters || {};
    state.type = f.type || "";
    state.subject = f.subject || "";
    state.chapter = f.chapter || "";
    if (state.subject === "cs") state.chapter = "";
    state.point = f.point || "";
    state.onlyImg = !!f.onlyImg;
    state.onlySolution = !!f.onlySolution;
    state.onlyWrong = !!f.onlyWrong;
    state.onlyMark = !!f.onlyMark;
    state.onlyUndone = !!f.onlyUndone;
    state.paper = f.paper || null;
    state.pool = pool;
    state.pos = Math.min(Math.max(0, p.pos), pool.length - 1);
    state.session = p.session;
    state.stats = {
      answered: (p.stats && p.stats.answered) || 0,
      correct: (p.stats && p.stats.correct) || 0
    };
    syncChips();
    return true;
  }

  // 会话名字：从当前筛选条件推，首页「怎么进来的」不重要
  function defaultSessionLabel() {
    if (state.exam) return "模拟考试 · " + state.exam.total + " 题 / " + state.exam.minutes + " 分钟";
    if (state.paper) return "自定义组卷";
    if (state.onlyWrong) return "错题重刷";
    if (state.onlyMark) return "收藏重刷";
    if (state.type) return (TYPE_LABEL[state.type] || state.type) + "专练";
    return "自由刷题";
  }

  function beginSession(mode, label) {
    state.session = { mode: mode, label: label, at: Date.now(), items: {} };
  }

  // 一题只记第一次作答（交卷前重复改答案以第一次为准，和判分一致）
  function noteSessionItem(q, cur, correct, ungraded) {
    var s = state.session;
    if (!s || s.items[q.id]) return;
    s.items[q.id] = {
      ans: (cur.selected || []).slice(),
      picks: (cur.matchPicks || []).slice(),
      ok: ungraded ? null : correct,
      ungraded: !!ungraded
    };
    // 作答后立刻写盘：答完最后一题就关页面也不丢这一题的进度
    saveProgress();
  }

  function submitSession(labelOverride) {
    var s = state.session;
    if (!s || !state.pool.length) {
      homeNote("先开始一次练习，做完再交卷。");
      return;
    }
    var items = state.pool.map(function (q) {
      var it = s.items[q.id];
      var ungraded = !isAutoGradable(q);
      if (it) {
        return {
          id: q.id, no: q.no, type: q.type,
          ok: it.ungraded ? null : it.ok,
          ungraded: !!it.ungraded,
          ans: it.ans || [], picks: it.picks || []
        };
      }
      // 没作答：能判分的按错算，不能判分的记为待自评
      return {
        id: q.id, no: q.no, type: q.type,
        ok: ungraded ? null : false,
        ungraded: ungraded,
        ans: [], picks: []
      };
    });
    var scored = items.filter(function (x) { return !x.ungraded; });
    var right = scored.filter(function (x) { return x.ok; }).length;

    var rec = {
      id: "s" + Date.now(),
      at: Date.now(),
      mode: s.mode,
      label: labelOverride || s.label,
      total: items.length,
      scored: scored.length,
      right: right,
      items: items
    };
    state.sessions.unshift(rec);
    state.sessions = state.sessions.slice(0, MAX_SESSIONS);
    saveSessions(state.sessions);
    state.session = null;
    clearProgress();   // 交卷了，断点作废；这份进度已归档进做题记录
    state.viewing = rec;
    pauseTimer();
    stopExamClock();
    state.exam = null;
    setView("session");
  }

  /* ------------------------------ 做题记录 ------------------------------ */

  function renderRecords() {
    var host = $("quiz-records");
    if (!host) return;
    host.textContent = "";

    var head = ce("div", "quiz-rec-head");
    var back = ce("button", "quiz-rec-back", "← 题库首页");
    back.type = "button";
    back.setAttribute("data-home-action", "home");
    head.appendChild(back);
    head.appendChild(ce("h2", "quiz-rec-title", "做题记录"));
    host.appendChild(head);

    if (!state.sessions.length) {
      host.appendChild(ce("p", "quiz-empty", "还没有记录。做一次练习并点「交卷」，这里就会留下答卷。"));
      return;
    }

    host.appendChild(ce("p", "quiz-rec-meta",
      "共 " + state.sessions.length + " 次，只留最近 " + MAX_SESSIONS + " 次。"));

    var list = ce("div", "quiz-rec-list");
    state.sessions.forEach(function (rec) {
      var acc = rec.scored ? Math.round(rec.right / rec.scored * 100) : 0;
      var item = ce("button", "quiz-rec-item");
      item.type = "button";
      item.appendChild(ce("span", "quiz-rec-label", rec.label));
      item.appendChild(ce("span", "quiz-rec-line",
        fmtTime(rec.at) + " · 得分 " + rec.right + " / " + rec.scored +
        " · 正确率 " + acc + "%"));
      item.appendChild(ce("span", "quiz-rec-go", "查看答卷 →"));
      item.addEventListener("click", function () {
        state.viewing = rec;
        setView("session");
      });
      list.appendChild(item);
    });
    host.appendChild(list);

    var tools = ce("div", "quiz-rec-tools");
    var clear = ce("button", "quiz-link-btn quiz-stats-reset", "清空记录");
    clear.type = "button";
    clear.addEventListener("click", function () {
      if (!window.confirm("清空全部做题记录？错题本与收藏不受影响。")) return;
      state.sessions = [];
      saveSessions(state.sessions);
      renderRecords();
    });
    tools.appendChild(clear);
    host.appendChild(tools);
  }

  /* ------------------------------ 答卷回看 ------------------------------ */

  function pickedText(q, it) {
    if (q.type === "match" && it.picks && it.picks.length) return it.picks.join("；");
    if (!it.ans || !it.ans.length) return "";
    if (q.options && q.options.length) {
      return it.ans.map(function (label) {
        for (var i = 0; i < q.options.length; i++) {
          if (q.options[i].label === label) return (q.options[i].text || label);
        }
        return label;
      }).join("；");
    }
    return it.ans.join("；");
  }

  // 模拟考试考后报告：按类别正确率 + 一键专练 + 最近 5 次成绩对比
  function buildExamReport(rec) {
    var box = ce("div", "quiz-exam-report");
    box.appendChild(ce("h3", "quiz-exam-report-title", "考后报告"));
    var rows = tagStats([rec]);
    if (rows.length) {
      box.appendChild(ce("p", "quiz-exam-report-sub", "按类别正确率（从弱到强）："));
      box.appendChild(buildTagDrillList(rows));
    }
    var history = state.sessions.filter(function (s) {
      return s.label && s.label.indexOf("模拟考试") >= 0 && s.scored;
    }).slice(0, 5);
    if (history.length > 1) {
      box.appendChild(ce("p", "quiz-exam-report-sub", "最近模考成绩："));
      var line = ce("p", "quiz-exam-report-history");
      history.forEach(function (s) {
        line.appendChild(ce("span", "quiz-exam-report-history-item",
          fmtTime(s.at).slice(5) + " " + s.right + "/" + s.scored +
          "（" + Math.round(s.right / s.scored * 100) + "%）"));
      });
      box.appendChild(line);
    }
    return box;
  }

  function renderSession(rec) {
    var host = $("quiz-session");
    if (!host) return;
    host.textContent = "";

    var head = ce("div", "quiz-rec-head");
    var back = ce("button", "quiz-rec-back", "← 做题记录");
    back.type = "button";
    back.addEventListener("click", function () { setView("records"); });
    head.appendChild(back);
    head.appendChild(ce("h2", "quiz-rec-title", (rec ? rec.label : "答卷")));
    host.appendChild(head);

    if (!rec) {
      host.appendChild(ce("p", "quiz-empty", "没有这份答卷。"));
      return;
    }

    var acc = rec.scored ? Math.round(rec.right / rec.scored * 100) : 0;
    var meta = ce("div", "quiz-rec-summary");
    meta.appendChild(ce("span", "quiz-rec-score", "得分 " + rec.right +
      " <em>/ " + rec.scored + "</em>"));
    meta.appendChild(ce("span", "quiz-rec-acc", "正确率 " + acc + "%"));
    if (rec.total > rec.scored) {
      meta.appendChild(ce("span", "quiz-rec-skip",
        (rec.total - rec.scored) + " 题待自评（不计分）"));
    }
    host.appendChild(meta);
    if (rec.label && rec.label.indexOf("模拟考试") >= 0) {
      host.appendChild(buildExamReport(rec));
    }
    host.appendChild(ce("p", "quiz-rec-meta",
      fmtTime(rec.at) + " · 共 " + rec.total + " 题 · 未作答按错计"));

    // 答题卡：绿 = 对，红 = 错（含未作答），灰 = 待自评
    var grid = ce("div", "quiz-rec-grid");
    var detail = ce("div", "quiz-rec-detail");
    var cells = [];

    rec.items.forEach(function (it) {
      var b = ce("button", "quiz-rec-cell" + (it.ungraded ? " is-skip" : (it.ok ? " is-ok" : " is-bad")),
        String(it.no));
      b.type = "button";
      b.title = it.ungraded ? "待自评" : (it.ok ? "答对" : "答错");
      b.addEventListener("click", function () {
        for (var i = 0; i < cells.length; i++) cells[i].classList.remove("is-active");
        b.classList.add("is-active");
        renderSessionItem(detail, it);
      });
      cells.push(b);
      grid.appendChild(b);
    });
    host.appendChild(grid);
    host.appendChild(detail);

    // 默认展开第一道错的，没有就第一题
    var first = rec.items.filter(function (x) { return !x.ungraded && !x.ok; })[0] || rec.items[0];
    if (first) {
      var idx = rec.items.indexOf(first);
      if (cells[idx]) cells[idx].classList.add("is-active");
      renderSessionItem(detail, first);
    }
  }

  function renderSessionItem(host, it) {
    host.textContent = "";
    var q = byId[it.id];
    if (!q) {
      host.appendChild(ce("p", "quiz-empty", "这道题已经不在题库里了（题库换过版本）。"));
      return;
    }

    var card = ce("article", "quiz-rec-card");
    var meta = ce("div", "quiz-meta");
    meta.appendChild(ce("span", null, "第 " + it.no + " 题"));
    meta.appendChild(ce("span", "quiz-badge", TYPE_LABEL[q.type] || q.type));
    meta.appendChild(ce("span", "quiz-badge " +
      (it.ungraded ? "" : (it.ok ? "quiz-badge--ok" : "quiz-badge--bad")),
      it.ungraded ? "待自评" : (it.ok ? "答对" : "答错")));
    card.appendChild(meta);

    card.appendChild(ce("p", "quiz-stem", q.stem || ""));
    appendImgs(card, q.stemImgs);

    if (q.options && q.options.length) {
      var ul = ce("ul", "quiz-options" + optionsGridClass(q.options));
      q.options.forEach(function (opt) {
        // 回看层不是表单：用 div，禁用态 button 里的图片点不开大图
        var btn = ce("div", "quiz-option");
        btn.setAttribute("data-label", opt.label);
        var isAns = (q.answerLetters || []).indexOf(opt.label) >= 0 ||
          (q.type === "judge" && norm(opt.label) === norm(q.answer));
        var isSel = (it.ans || []).indexOf(opt.label) >= 0;
        if (isAns) btn.classList.add("is-correct");
        else if (isSel) btn.classList.add("is-wrong");
        btn.appendChild(ce("span", "quiz-option-label", opt.label + "."));
        var body = ce("span", "quiz-option-text", opt.text || "");
        if (opt.imgs && opt.imgs.length) {
          var iw = ce("span", "quiz-option-imgs");
          opt.imgs.forEach(function (n) { iw.appendChild(imgEl(n)); });
          body.appendChild(iw);
        }
        btn.appendChild(body);
        var li = ce("li");
        li.appendChild(btn);
        ul.appendChild(li);
      });
      card.appendChild(ul);
    }

    var mine = ce("div", "quiz-answer-block quiz-rec-mine");
    mine.appendChild(ce("p", "quiz-block-title", "你的答案"));
    var txt = pickedText(q, it);
    mine.appendChild(ce("p", "quiz-answer-text" + (it.ungraded ? "" : (it.ok ? " is-ok" : " is-bad")),
      txt || "（未作答）"));
    card.appendChild(mine);

    appendAnswerBlocks(card, q);   // 正确答案 + 详解
    host.appendChild(card);
  }

  /* --------------------------- 错题本 / 收藏清单 --------------------------- */

  function renderQList(kind) {
    var host = $("quiz-list");
    if (!host) return;
    host.textContent = "";
    var isWrong = kind === "wrong";
    var map = isWrong ? state.wrong : state.marks;
    var ids = Object.keys(map);

    var head = ce("div", "quiz-rec-head");
    var back = ce("button", "quiz-rec-back", "← 题库首页");
    back.type = "button";
    back.setAttribute("data-home-action", "home");
    head.appendChild(back);
    head.appendChild(ce("h2", "quiz-rec-title", isWrong ? "错题本" : "我的收藏"));
    host.appendChild(head);

    if (!ids.length) {
      host.appendChild(ce("p", "quiz-empty", isWrong
        ? "还没有错题。答错会自动记进来，连对 " + WRONG_STREAK + " 次自动移出，也可手动移出。"
        : "还没有收藏。刷题时点题目右上角的「☆ 收藏」就行。"));
      return;
    }

    var qs = ids.map(function (id) { return byId[id]; }).filter(Boolean);
    if (isWrong) qs.sort(wrongCompare);
    else qs.sort(function (a, b) { return a.no - b.no; });

    host.appendChild(ce("p", "quiz-rec-meta", "共 " + qs.length + " 题：" +
      (isWrong ? "待复习优先，再按答错次数与最近答错时间排。" : "按题号排。")));

    var list = ce("div", "quiz-rec-list");
    qs.forEach(function (q) {
      var row = ce("div", "quiz-rec-item quiz-rec-item--row");

      var open = ce("button", "quiz-rec-open");
      open.type = "button";
      open.appendChild(ce("span", "quiz-rec-label", "第 " + q.no + " 题"));
      if (isWrong) {
        var st = wrongStage(q.id);
        open.appendChild(ce("span", "quiz-badge " + (st.key ? "quiz-badge--single" : "quiz-badge--warn"), st.label));
      }
      open.appendChild(ce("span", "quiz-rec-line",
        (TYPE_LABEL[q.type] || q.type) +
        (isWrong ? " · 错 " + wrongWeight(q.id) + " 次" : "") +
        " · " + String(q.stem || "").replace(/\s+/g, " ").slice(0, 46)));
      open.addEventListener("click", function () {
        // 单题成卷：直接进练习做这一道
        state.paper = null;
        clearFilters();
        state.pool = [q];
        state.pos = 0;
        state.current = null;
        state.stats = { answered: 0, correct: 0 };
        resetTimer();
        beginSession("single", "单题：" + (TYPE_LABEL[q.type] || q.type));
        setView("practice");
      });
      row.appendChild(open);

      var del = ce("button", "quiz-link-btn quiz-rec-del", isWrong ? "移出错题本" : "取消收藏");
      del.type = "button";
      del.addEventListener("click", function () {
        if (isWrong) {
          delete state.wrong[q.id];
          delete state.wrongStreak[q.id];
          saveWrong(state.wrong);
          saveWrongStreak(state.wrongStreak);
        } else {
          delete state.marks[q.id];
          saveMarks(state.marks);
        }
        renderQList(kind);
        updateHome();
      });
      row.appendChild(del);
      list.appendChild(row);
    });
    host.appendChild(list);
  }

  /* ------------------------------ 专练入口 ------------------------------ */

  // 综合训练：按题型轮流抽，谁抽完就跳过，尽量各题型都占一份
  function buildMixedPool(n) {
    var groups = {};
    GRADABLE_QS.forEach(function (q) {
      if (!groups[q.type]) groups[q.type] = [];
      groups[q.type].push(q);
    });
    var keys = CONFIG.types.filter(function (t) { return groups[t] && groups[t].length; });
    keys.forEach(function (t) { groups[t] = weightedShuffle(groups[t], Math.random); });

    var out = [];
    while (out.length < n) {
      var moved = false;
      for (var i = 0; i < keys.length && out.length < n; i++) {
        var g = groups[keys[i]];
        if (g.length) { out.push(g.pop()); moved = true; }
      }
      if (!moved) break;
    }
    return shuffled(out, Math.random);
  }

  function readTrainCount() {
    var el = $("quiz-train-count");
    var n = el ? parseInt(el.value, 10) : 20;
    if (!(n > 0)) n = 20;
    return Math.min(n, 200);
  }

  function startTrain(kind) {
    var n = readTrainCount();
    var pool = null;
    var label = "";

    if (kind === "mixed") {
      pool = buildMixedPool(35);
      label = "综合训练";
    } else if (kind === "wrong") {
      var wids = Object.keys(state.wrong);
      if (!wids.length) { homeNote("还没有错题，先刷几道吧。"); return; }
      var wq = wids.map(function (id) { return byId[id]; }).filter(Boolean);
      wq.sort(wrongCompare);
      pool = wq.slice(0, n);
      label = "错题专练";
    } else if (kind === "mark") {
      var mids = Object.keys(state.marks);
      if (!mids.length) { homeNote("还没有收藏的题。"); return; }
      pool = shuffled(mids.map(function (id) { return byId[id]; }).filter(Boolean), Math.random).slice(0, n);
      label = "收藏专练";
    } else {
      var tq = GRADABLE_QS.filter(function (q) { return q.type === kind; });
      if (!tq.length) { homeNote("这个题型暂时没有题。"); return; }
      pool = shuffled(tq, Math.random).slice(0, n);
      label = (TYPE_LABEL[kind] || kind) + "专练";
    }

    if (!pool || !pool.length) { homeNote("没有可练的题目。"); return; }

    state.paper = null;
    clearFilters();
    state.pool = pool;
    state.pos = 0;
    state.current = null;
    state.stats = { answered: 0, correct: 0 };
    resetTimer();
    beginSession(kind, label);
    setView("practice");
  }

  function renderTrainTypes() {
    var host = $("quiz-train-types");
    if (!host) return;
    host.textContent = "";
    CONFIG.types.forEach(function (t) {
      if (!(TYPE_TOTAL[t] > 0)) return;
      var b = ce("button", "quiz-train-btn", TYPE_LABEL[t] || t);
      b.type = "button";
      b.setAttribute("data-train", t);
      host.appendChild(b);
    });
  }

  function bindTrain() {
    document.addEventListener("click", function (e) {
      var t = e.target;
      if (!t || typeof t.closest !== "function") return;

      var drill = t.closest("[data-tag-drill]");
      if (drill) {
        startTagDrill(drill.getAttribute("data-tag-drill"), 10);
        return;
      }

      var train = t.closest("[data-train]");
      if (train) {
        startTrain(train.getAttribute("data-train"));
        return;
      }

      var view = t.closest("[data-view]");
      if (view) {
        var v = view.getAttribute("data-view");
        var list = view.getAttribute("data-list");
        if (list) state.listKind = list;
        setView(v);
        return;
      }

      if (t.closest("#quiz-submit")) submitSession();
    });
  }

  /* ---------------------------- URL 同步 ---------------------------- */

  function syncUrl() {
    // 记录 / 答卷回看 / 清单都不是「题目状态」，不往地址栏写参数
    if (state.view === "records" || state.view === "session" || state.view === "list") return;
    // 误触退出保护：回到首页但练习还没交卷时，地址栏保留练习参数。
    // 这样刷新页面 init 会读回同一题池与位置，不会静默丢进度。
    var effective = state.view;
    if (state.view === "home" && state.session && state.pool.length) effective = "practice";
    var params = [];
    if (effective === "search") params.push("mode=search");
    if (effective === "practice") {
      if (state.exam) {
        params.push("exam=" + encodeURIComponent([
          state.exam.total, state.exam.minutes, state.exam.mode, state.exam.templateKey
        ].join(",")));
        params.push("seed=" + state.exam.seed);
      } else if (state.paper) {
        params.push("paper=" + encodeURIComponent(paperParam(state.paper)));
        params.push("seed=" + state.paper.seed);
      } else {
        if (state.type) params.push("type=" + encodeURIComponent(state.type));
        if (state.subject) params.push("subject=" + encodeURIComponent(state.subject));
        if (state.chapter) params.push("chapter=" + encodeURIComponent(state.chapter));
        if (state.point) params.push("point=" + encodeURIComponent(state.point));
        if (state.onlyImg) params.push("img=1");
        if (state.onlySolution) params.push("sol=1");
        if (state.onlyWrong) params.push("wrong=1");
        if (state.onlyMark) params.push("mark=1");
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
    if (p.subject === "ai" || p.subject === "cs") state.subject = p.subject;
    if (p.chapter && CHAPTERS.indexOf(p.chapter) >= 0) state.chapter = p.chapter;
    if (state.subject === "cs") state.chapter = "";
    if (p.point) state.point = p.point;
    if (p.img === "1") state.onlyImg = true;
    if (p.sol === "1") state.onlySolution = true;
    if (p.wrong === "1") state.onlyWrong = true;
    if (p.mark === "1") state.onlyMark = true;
    if (p.paper) state.paper = parsePaper(p.paper, p.seed);
    if (p.exam) {
      var ep = p.exam.split(",");
      state.exam = {
        total: clampExamInt(ep[0], 10, 200, 70),
        minutes: clampExamInt(ep[1], 10, 240, 120),
        mode: ["stratified", "template", "random"].indexOf(ep[2]) >= 0 ? ep[2] : "stratified",
        templateKey: ep[3] || GROUP_TEMPLATES[0].key,
        seed: parseInt(p.seed, 10) || Math.floor(Math.random() * 1e9),
        deadline: 0,
        handle: null
      };
    }

    syncChips();
    buildPool();

    // 断点续做：有未交卷的进度就先恢复它（含作答与位置），而不是从 URL 重建空池。
    // 两种情况下不恢复：① 明确进搜索页；② URL 指向的题不在断点池里（外部直达新题）。
    // 恢复后若 URL 仍指向池内某题，尊重 URL 的具体指向（分享链接落在池内时定位到它）。
    var wantTarget = p.id || p.q;
    var prog = loadProgress();
    var useProgress = prog && p.mode !== "search" &&
      (!wantTarget || prog.ids.indexOf(wantTarget) >= 0 || /^\d+$/.test(wantTarget));
    var resumed = false;
    if (useProgress) {
      resumed = applyProgress(prog);
      if (resumed && wantTarget) {
        var tid = resolveTarget(wantTarget);
        var at = tid ? locateInPool(tid) : -1;
        if (at >= 0) state.pos = at;
      }
    }

    // 按 ID 直达：id 优先于 q，且不套筛选条件，直接落到那道题（交接文档 4.1）；
    // q 是旧链接的别名，能落在当前筛选池里就不拆池，否则才退回全库。
    // 已恢复断点时跳过——再拆池会把整轮练习换成单题。
    var targetId = resolveTarget(wantTarget);
    if (!resumed) {
      if (targetId && p.id) {
        buildPoolById(targetId);
      } else if (targetId && !locateInPool(targetId)) {
        buildPoolById(targetId);
      } else if (wantTarget && !targetId) {
        showNotice("没有找到 ID 为 " + wantTarget + " 的题目，可能是题库版本不同。");
      }
    }

    bindModes();
    bindFilters();
    bindHome();
    bindPaper();
    bindTimer();
    bindAutoNext();
    bindShuffle();
    bindPrecise();
    bindProfile();
    bindStats();
    bindEmailList();
    bindIntro();
    bindSearch();
    bindLightbox();
    bindSheet();
    bindDock();
    bindGroupBar();
    bindGroupPicker();
    bindExam();
    bindGroupFinish();
    bindKeyboard();
    bindShortcuts();
    bindImmersive();
    bindTrain();

    // 沉浸开关的上次状态要落到按钮与 DOM class 上；这一步不请求全屏
    // （浏览器全屏必须由用户手势触发），只恢复 CSS 沉浸外观。
    syncImmersiveUi();

    loadQuote();
    migrateRecords();
    renderMeta();
    markSlowLoadSeen();
    renderProfile();
    renderStats();
    renderTrainTypes();
    updateHome();
    updatePaperTotal();
    updateTimerUi();

    // 闲时预建搜索索引：用户还没点「搜索」就先把分词倒排表备好，
    // 首次进搜索页不再卡一下（buildSearchIndex 自带幂等，重复调用无副作用）
    warmSearchIndex();

    if (state.exam) {
      // 考试倒计时按绝对截止时间恢复；刷新不会重置 120 分钟
      var savedDeadline = 0;
      try { savedDeadline = parseInt(localStorage.getItem(STORAGE_PREFIX + "ExamDeadline"), 10) || 0; } catch (err) {}
      if (savedDeadline > Date.now()) {
        state.exam.deadline = savedDeadline;
        startExamClock();
      } else if (savedDeadline) {
        stopExamClock();
        state.exam = null;
        state.paper = null;
        clearFilters();
        buildPool();
        setView("home");
        homeNote("这场模拟考试的时间已到。");
      } else {
        startExamClock();
      }
    }
    if (resumed && state.exam) {
      setView("practice");   // 考试断点续做：回到上次那一题
    } else if (resumed) {
      setView("practice");   // 断点续做：直接回到上次那一题，卡片会回显已答状态
    } else if (state.exam) {
      setView("practice");
    } else if (wantTarget && !targetId) {
      setView("home");   // 失效 ID：留在首页，让提示可见
    } else if (state.paper) {
      setView("practice");
    } else if (p.mode === "search") {
      setView("search");
    } else if (p.mode === "practice" || targetId || p.type ||
               p.chapter || p.point ||
               p.onlyImg || p.onlySolution || p.onlyWrong || p.onlyMark) {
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
