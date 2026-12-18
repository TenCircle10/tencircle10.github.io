(function () {
    var CDN = "https://cdn.jsdelivr.net/npm/mermaid@11.17.2/dist/mermaid.min.js";
    var LOAD_TIMEOUT = 8000;   // CDN 挂了也不能让正文一直白屏

    var nodes = Array.prototype.slice.call(document.querySelectorAll(".mermaid"));

    // 供 note.html 的加载遮罩判断要不要等（渲染后 .mermaid 里是 <svg>，
    // 用 class 判断仍然成立，但留个显式标志更稳）
    window.__mermaidHasNodes = nodes.length > 0;

    // 不管有没有图，这个 promise 都要存在：note.html 底部的 loader 统一等它。
    var resolveReady;
    window.__mermaidReady = new Promise(function (resolve) {
      resolveReady = resolve;
    });
    window.__renderMermaid = function () {};

    if (!nodes.length) {
      resolveReady();
      return;
    }

    var settled = false;
    function settle() {
      if (settled) return;
      settled = true;
      resolveReady();
    }
    var timer = setTimeout(settle, LOAD_TIMEOUT);

    // ---- 当前主题 ---------------------------------------------------------
    // 站点用 <html data-theme="dark|light"> 表示手动切换的结果；
    // 没手动切过时跟着 prefers-color-scheme 走（与 theme-switch.html 的判断一致）。
    function currentTheme() {
      var attr = document.documentElement.getAttribute("data-theme");
      if (attr === "dark" || attr === "light") return attr;
      return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }

    // ---- 源码备份 ---------------------------------------------------------
    // mermaid.run() 会把 div 里的源码整个换成渲染好的 <svg>，原文就没了。
    // 主题切换要重画，所以第一遍就把源码存进 data-mermaid-src。
    // 必须存 innerHTML 而不是 textContent：节点标签里的 <br/> 在 HTML 里是
    // 真正的 <br> 元素，textContent 会把它当成空文本丢掉，重画后换行就没了。
    function sourceOf(el) {
      if (!el.hasAttribute("data-mermaid-src")) {
        el.setAttribute("data-mermaid-src", el.innerHTML);
      }
      return el.getAttribute("data-mermaid-src");
    }

    function reset(el) {
      // run() 见到 data-processed 就跳过，重画前必须摘掉
      el.removeAttribute("data-processed");
      el.innerHTML = sourceOf(el);
    }

    // ---- 渲染 -------------------------------------------------------------
    // 主题切换整张重画时，reset() 会把 innerHTML 换回源码：那一瞬间容器高度
    // 塌成「一坨等宽文本」，再涨回 SVG 高度，正文与下方评论区跟着跳两下，
    // 还会闪一帧灰底源码。这里在重画前把已渲染节点的高度锁住、内容临时藏起来，
    // run() 结束后一次性释放 —— 高度只变化一次，中间态用户看不到。
    // getBoundingClientRect() 只在主题切换时读一次，不在滚动帧里，不构成每帧抖动。
    // 初次渲染不锁：那时正文还被加载遮罩盖着，且释放与淡入落在同一帧。
    var rendering = null;
    var queued = false;

    function render() {
      // 上一轮还没画完时排队，不能丢掉这次切换（否则图表会停在旧主题）。
      // 只留一个排队位：连续拨开关最多补画一次，且用的是最新主题。
      if (rendering) {
        if (queued) return rendering;
        queued = true;
        return rendering.then(
          function () { queued = false; return render(); },
          function () { queued = false; return render(); }
        );
      }
      if (typeof window.mermaid === "undefined") return Promise.resolve();

      var locked = [];
      nodes.forEach(function (el) {
        if (el.getAttribute("data-processed") !== "true") return;
        el.style.minHeight = el.getBoundingClientRect().height + "px";
        el.classList.add("is-redrawing");
        locked.push(el);
      });

      function release() {
        locked.forEach(function (el) {
          el.style.minHeight = "";
          el.classList.remove("is-redrawing");
        });
      }

      nodes.forEach(function (el) {
        if (el.getAttribute("data-processed") === "true") reset(el);
        else sourceOf(el);
      });

      window.mermaid.initialize({
        startOnLoad: false,
        // mermaid 把颜色内联进 SVG，切换主题只能整张重画，
        // 改 CSS 变量 / 加 filter 都不干净。theme 只认内置名。
        theme: currentTheme() === "dark" ? "dark" : "default",
        // 默认就是 strict，这里显式写出来是为了说明：
        // 节点标签里的 br 换行与尖括号箭头由 run() 的 entityDecode + splitBreaks 处理，
        // strict 下照常工作，不需要为此放宽到 loose。
        securityLevel: "strict",
        // 图比版心宽时按容器缩放，窄屏不撑破页面（CSS 里另有横向滚动兜底）
        flowchart: { htmlLabels: true, useMaxWidth: true },
        sequence: { useMaxWidth: true },
        gantt: { useMaxWidth: true },
        // 正文是 Crimson Pro（衬线），但图表里衬线在小字号下可读性差，
        // 中文也需要专门的字体回退，所以图表单独用这套无衬线栈
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif'
      });

      var result = window.mermaid.run({ nodes: nodes }).catch(function (error) {
        // 单张图语法错误时 mermaid 会把错误信息画进那个节点，不影响其它图
        console.error("[mermaid] 渲染失败：", error);
      });

      // Promise.finally 在老内核没有，用 then 两个分支兜住成功与失败：
      // 渲染库抛错也必须把 min-height / is-redrawing 清掉，否则图会被永久压扁。
      rendering = result.then(
        function (value) { release(); rendering = null; return value; },
        function (error) { release(); rendering = null; throw error; }
      );
      return rendering;
    }
    window.__renderMermaid = render;

    // ---- 主题切换后重画 ---------------------------------------------------
    var lastTheme = currentTheme();
    var scheduled = false;

    function onThemeMaybeChanged() {
      if (scheduled) return;
      scheduled = true;
      // 推迟一帧：让改属性的那一方（theme-switch 的 applyTheme）先落盘
      window.requestAnimationFrame(function () {
        scheduled = false;
        var theme = currentTheme();
        if (theme === lastTheme) return;
        lastTheme = theme;
        render();
      });
    }

    function watchTheme() {
      // 1) 手动拨开关 —— 改的是 <html data-theme>
      new MutationObserver(onThemeMaybeChanged).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"]
      });
      // 2) 跟随系统 —— 没手动设过 data-theme 时才生效；
      //    多挂一个监听没副作用，回调里会先比较主题是否真的变了
      if (window.matchMedia) {
        var mq = window.matchMedia("(prefers-color-scheme: dark)");
        if (mq.addEventListener) mq.addEventListener("change", onThemeMaybeChanged);
        else if (mq.addListener) mq.addListener(onThemeMaybeChanged);
      }
    }

    // ---- 加载渲染库 -------------------------------------------------------
    var script = document.createElement("script");
    script.src = CDN;
    script.onload = function () {
      watchTheme();
      render().then(
        function () {
          clearTimeout(timer);
          settle();
        },
        function () {
          clearTimeout(timer);
          settle();   // 渲染抛错也要放行，别把正文永久锁死
        }
      );
    };
    script.onerror = function () {
      // 库没下来：图表位置保留原始源码（至少能读），正文照常显示
      console.error("[mermaid] 加载失败，图表将显示为源码：" + CDN);
      clearTimeout(timer);
      settle();
    };
    document.head.appendChild(script);
  })();

(function () {
    var container = document.querySelector(".giscus-thread");
    if (!container || container.dataset.loaded === "1") return;
    container.dataset.loaded = "1";

    // 当前主题：优先看手动切换写入的 html[data-theme]，没有就跟随系统
    function resolveTheme() {
      var attr = document.documentElement.getAttribute("data-theme");
      if (attr === "dark" || attr === "light") return attr;
      return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }

    // 主题名只在 theme-head.html 里映射一次（暗色 = dark_dimmed），这里兜底
    function giscusTheme(theme) {
      if (typeof window.giscusThemeName === "function") return window.giscusThemeName(theme);
      return theme === "dark" ? "dark_dimmed" : "light";
    }

    // 加载提示：放在容器里占住位置，也告一声「不是没反应」
    var loading = document.createElement("p");
    loading.className = "giscus-loading";
    loading.textContent = "正在加载评论…";
    container.appendChild(loading);

    // iframe 的 load 完成后才撤掉提示；只等 iframe 元素出现是不够的，
    // lazy 模式下元素早就插进来了，里面还是一片空白
    function dropLoading() {
      if (loading && loading.parentNode) loading.parentNode.removeChild(loading);
    }
    var watch = function () {
      var iframe = container.querySelector("iframe.giscus-frame");
      if (!iframe) return false;
      iframe.addEventListener("load", dropLoading);
      // 网络太差时也别让提示一直挂着；12 秒是「lazy 到真正加载完」的宽限
      setTimeout(dropLoading, 12000);
      return true;
    };
    if (watch() === false && window.MutationObserver) {
      var mo = new MutationObserver(function () {
        if (!watch()) return;
        mo.disconnect();
      });
      mo.observe(container, { childList: true, subtree: true });
    }

    var script = document.createElement("script");
    script.src = "https://giscus.app/client.js";
    script.setAttribute("data-repo", "TenCircle10/tencircle10.github.io");
    script.setAttribute("data-repo-id", "R_kgDOUnlf8Q");
    script.setAttribute("data-category", "Announcements");
    script.setAttribute("data-category-id", "DIC_kwDOUnlf8c4DIwnF");
    script.setAttribute("data-mapping", "pathname");
    if ("" !== "") {
      script.setAttribute("data-term", "");
    }
    script.setAttribute("data-strict", "1");
    script.setAttribute("data-reactions-enabled", "1");
    script.setAttribute("data-emit-metadata", "0");
    script.setAttribute("data-input-position", "top");
    // 关键：这里不写 preferred_color_scheme，改为按当前站点主题计算
    script.setAttribute("data-theme", giscusTheme(resolveTheme()));
    script.setAttribute("data-lang", "zh-CN");
    script.setAttribute("data-loading", "lazy");
    script.crossOrigin = "anonymous";
    script.async = true;

    container.appendChild(script);
  })();

(function () {
    function init() {
      var buttons = document.querySelectorAll("[data-theme-toggle]");
      if (!buttons.length) return;

      function systemTheme() {
        return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
      }

      function currentTheme() {
        var attr = document.documentElement.getAttribute("data-theme");
        return attr === "dark" || attr === "light" ? attr : systemTheme();
      }

      function syncPressed() {
        var pressed = currentTheme() === "dark" ? "true" : "false";
        for (var i = 0; i < buttons.length; i++) {
          buttons[i].setAttribute("aria-pressed", pressed);
        }
      }

      function toggleTheme() {
        var next = currentTheme() === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try {
          localStorage.setItem("theme", next);
        } catch (err) {
          /* 写不进去也不影响本次切换 */
        }
        // 评论区在跨域 iframe 里，只能靠 postMessage 同步
        if (typeof window.updateGiscusTheme === "function") {
          window.updateGiscusTheme(next);
        }
        syncPressed();
      }

      for (var i = 0; i < buttons.length; i++) {
        buttons[i].addEventListener("click", toggleTheme);
      }
      syncPressed();
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  })();

(function () {
        var BTN = [
          { id: "back-to-top", bottom: 20 },
          { id: "toc-mobile-btn", bottom: 80 }
        ];

        function collect() {
          var list = [];
          for (var i = 0; i < BTN.length; i++) {
            var el = document.getElementById(BTN[i].id);
            // w / h 先占位，真正的尺寸只在 measureAll() 里读一次
            if (el) list.push({ el: el, bottom: BTN[i].bottom, w: 0, h: 0 });
          }
          return list;
        }

        var items = collect();
        if (!items.length) return;

        // 视口与按钮尺寸全部缓存：只在初始化 / resize / load 时读一次。
        // 滚动帧里绝不读 offsetWidth / offsetHeight —— 那是强制同步布局的元凶。
        var viewport = { w: 0, h: 0 };

        function measureAll() {
          viewport.w = window.innerWidth || document.documentElement.clientWidth;
          viewport.h = window.innerHeight || document.documentElement.clientHeight;
          for (var i = 0; i < items.length; i++) {
            items[i].w = items[i].el.offsetWidth;
            items[i].h = items[i].el.offsetHeight;
          }
        }

        function isMobile() {
          return viewport.w <= 900;
        }

        var broken = false;   // 是否已确认 fixed 失效
        var ticking = false;

        // 检测阶段仍要读一次 rect，但一旦确认失效（broken=true）check() 会直接返回，
        // 之后每帧只读滚动值；且 check() 排在写入之前，读写不交错。
        function isDrifted(item) {
          var rect = item.el.getBoundingClientRect();
          if (!rect.height) return false;                       // 元素不可见，忽略
          var expected = viewport.h - item.bottom;
          return Math.abs(rect.bottom - expected) > 8;
        }

        // 自愈：改用 absolute + transform，把按钮钉在视口上
        function applyFallback(item) {
          var el = item.el;
          el.classList.add("is-fixed-fallback");
          // 切成 absolute 后尺寸可能变，补测一次（仅此一次）
          item.w = el.offsetWidth;
          item.h = el.offsetHeight;
          updateFallback(item);
        }

        function updateFallback(item) {
          var el = item.el;
          if (!el.classList.contains("is-fixed-fallback")) return;
          // 元素锚在文档 (0,0)（见 notes.css），把「视口右下角」换算成
          // 文档坐标后交给 transform。transform 走合成层，不触发重排；
          // 这里每帧读的只有滚动偏移，它不参与布局计算。
          var scrollX = window.pageXOffset || 0;
          var scrollY = window.pageYOffset || 0;
          var x = scrollX + viewport.w - 20 - item.w;
          var y = scrollY + viewport.h - item.bottom - item.h;
          el.style.transform = "translate3d(" + x + "px," + y + "px,0)";
        }

        function updateAll() {
          for (var i = 0; i < items.length; i++) {
            if (broken) updateFallback(items[i]);
          }
        }

        function check() {
          if (broken || !isMobile()) return;

          // 至少要滚动过一段距离才做判断，避免首屏误判
          if (window.pageYOffset < 50) return;

          for (var i = 0; i < items.length; i++) {
            if (isDrifted(items[i])) {
              // 确认失效：对所有按钮启用兜底
              broken = true;
              for (var j = 0; j < items.length; j++) applyFallback(items[j]);
              document.documentElement.classList.add("has-fixed-fallback");
              return;
            }
          }
        }

        function onScroll() {
          if (ticking) return;
          ticking = true;
          window.requestAnimationFrame(function () {
            ticking = false;
            check();
            updateAll();
          });
        }

        measureAll();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", function () {
          if (ticking) return;
          ticking = true;
          window.requestAnimationFrame(function () {
            ticking = false;
            measureAll();   // 尺寸只在 resize 时重读
            updateAll();
          });
        }, { passive: true });

        // 字体 / 图片加载完可能改变按钮尺寸，重测一次再钉
        window.addEventListener("load", function () {
          measureAll();
          updateAll();
        });
      })();

(function () {
    var STACK_KEY = "siteBackStack";
    var RESTORE_KEY = "siteBackRestore";
    var MAX = 20;   // 栈上限，防止长会话里无限增长

    function readStack() {
      try {
        var raw = sessionStorage.getItem(STACK_KEY);
        var arr = raw ? JSON.parse(raw) : [];
        return Object.prototype.toString.call(arr) === "[object Array]" ? arr : [];
      } catch (err) { return []; }
    }

    function writeStack(arr) {
      try {
        sessionStorage.setItem(STACK_KEY, JSON.stringify(arr.slice(-MAX)));
      } catch (err) { /* 隐私模式下写不进去也不影响跳转 */ }
    }

    function currentPath() {
      return location.pathname + location.search;
    }

    function currentFull() {
      return currentPath() + location.hash;
    }

    function scrollTop() {
      return Math.round(window.scrollY || window.pageYOffset || 0);
    }

    var btn = document.getElementById("note-back-btn");

    // 按钮只在确实发生过站内跳转时出现：栈空就 hidden。
    // 返回一次会 pop 掉当前记录，栈空后按钮随之消失，不预留常驻入口。
    function updateButton() {
      if (!btn) return;
      btn.hidden = readStack().length === 0;
    }

    // 1) 初始化：若栈顶的「来源页」正是当前页（且是跨页记录），说明用户是用
    //    浏览器后退自己回来的，这条记录已经消费过，弹掉，免得按钮又把人送回去。
    //    页内记录的 from 与 to 相同，不参与这个判断。
    (function consumeIfBackedInto() {
      var s = readStack();
      var last = s[s.length - 1];
      if (last && last.from !== last.to && last.from === currentPath()) {
        s.pop();
        writeStack(s);
      }
    })();

    // 2) 点击站内链接：跳转前压栈。capture 阶段保证在页面卸载前执行；
    //    不 preventDefault，跳转行为完全不变（外链、新窗口、下载一律跳过）。
    document.addEventListener("click", function (e) {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      var target = e.target;
      if (!target || typeof target.closest !== "function") return;
      var a = target.closest("a[href]");
      if (!a) return;
      if (a.target && a.target !== "_self") return;
      if (a.hasAttribute("download")) return;

      var rawHref = a.getAttribute("href");
      if (!rawHref || rawHref === "#") return;   // 占位链接

      // 用 <a> 自身解析绝对地址，兼容不提供 URL 构造函数的旧内核
      var probe = document.createElement("a");
      probe.href = rawHref;
      if (!probe.host || probe.host !== location.host) return;   // 外站不记
      if (probe.protocol !== location.protocol) return;

      var to = probe.pathname + probe.search;
      var toFull = to + probe.hash;
      if (toFull === currentFull()) return;   // 点自己

      var s = readStack();
      var entry = { from: currentPath(), to: to, y: scrollTop() };
      var last = s[s.length - 1];
      if (last && last.from === entry.from && last.to === entry.to) {
        s[s.length - 1] = entry;   // 连续点同一个目标，覆盖而不是堆栈
      } else {
        s.push(entry);
      }
      writeStack(s);
      updateButton();
    }, true);

    // 3) 点「返回」：消费栈顶
    function scrollBack(y) {
      var behavior = typeof window.siteScrollBehavior === "function"
        ? window.siteScrollBehavior()
        : "smooth";
      if ("scrollBehavior" in document.documentElement.style) {
        window.scrollTo({ top: y, behavior: behavior });
      } else {
        window.scrollTo(0, y);
      }
    }

    if (btn) {
      btn.addEventListener("click", function () {
        var s = readStack();
        var entry = s.pop();
        writeStack(s);
        updateButton();
        if (!entry) return;   // 防御：正常情况下栈空时按钮已经隐藏，走不到这里

        if (entry.from === currentPath()) {
          // 页内锚点：不重新加载，直接滚回点击前的位置
          scrollBack(entry.y);
          return;
        }

        // 跨页：把要恢复的位置交给来源页，再跳回去
        try {
          sessionStorage.setItem(RESTORE_KEY, JSON.stringify({
            path: entry.from, y: entry.y
          }));
        } catch (err) { /* 恢复不了位置也不影响跳转 */ }
        location.href = entry.from;
      });
    }

    // 4) 跨页返回后恢复滚动位置。
    //    load 时定位一次，再用两帧 rAF 校正 —— MathJax 排版与图片加载会改变
    //    页面高度，第一帧算出来的滚动上限可能还不完整。
    (function restorePosition() {
      var raw;
      try { raw = sessionStorage.getItem(RESTORE_KEY); } catch (err) { return; }
      if (!raw) return;

      var data;
      try { data = JSON.parse(raw); } catch (err) {
        try { sessionStorage.removeItem(RESTORE_KEY); } catch (e2) {}
        return;
      }
      if (!data || data.path !== currentPath()) return;
      try { sessionStorage.removeItem(RESTORE_KEY); } catch (err) {}

      function apply() {
        // notes.css 里有 html { scroll-behavior: smooth }，它会作用到
        // scrollTo 的默认 behavior —— 返回时看着页面自己从顶部滑下来很别扭。
        // 临时把根元素切成 auto，这一次定位瞬时完成，随后立刻还原。
        var root = document.documentElement;
        var prev = root.style.scrollBehavior;
        root.style.scrollBehavior = "auto";
        window.scrollTo(0, data.y);
        root.style.scrollBehavior = prev;
      }

      if (document.readyState === "complete") {
        apply();
      } else {
        window.addEventListener("load", apply);
      }

      // 等两帧：把同步排版（含 MathJax 已就绪的情况）造成的位移补掉。
      // 旧内核没有 rAF 时直接跳过，load 那一次定位已经生效。
      var raf = window.requestAnimationFrame || window.webkitRequestAnimationFrame;
      if (raf) {
        raf(function () { raf(apply); });
      }
    })();

    updateButton();
  })();

(function () {
  var box = document.getElementById("site-today-visitors");
  var num = document.getElementById("site-today-count");
  if (!box || !num) return;
  fetch("/assets/stats/today.json?t=" + Date.now(), { cache: "no-store" })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      if (!d || typeof d.today_visitors !== "number") return;
      num.textContent = d.today_visitors;
      box.hidden = false;
    })
    .catch(function () { /* 取不到就不显示，不留占位 */ });
})();
