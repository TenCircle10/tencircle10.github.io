  (function () {
    // 主题切换
    var key = "homeColorScheme";
    var btn = document.getElementById("themeToggle");
    function currentDark() { return document.documentElement.dataset.scheme === "dark"; }
    function apply(dark) {
      document.documentElement.dataset.scheme = dark ? "dark" : "light";
      try { localStorage.setItem(key, dark ? "dark" : "light"); } catch (e) {}
    }
    if (btn) btn.addEventListener("click", function () { apply(!currentDark()); });

    // 头像跳统计（侧栏文字入口已删，只留这一处）
    var avatar = document.getElementById("avatarStats");
    if (avatar) avatar.addEventListener("click", function () { location.href = "/stats/"; });

    // 建站天数：2026-09-24 为第一天，按北京时间自然日累计
    (function () {
      var el = document.getElementById("siteAgeDays");
      if (!el) return;
      var start = Date.UTC(2026, 8, 24);           // 2026-09-24 00:00 UTC+8
      var bj = new Date(Date.now() + 8 * 3600000); // 转成 UTC+8 的“本地”日期
      var today = Date.UTC(bj.getUTCFullYear(), bj.getUTCMonth(), bj.getUTCDate());
      var days = Math.max(1, Math.floor((today - start) / 86400000) + 1);
      el.textContent = String(days);
    })();

    // 手机端菜单
    var toggle = document.getElementById("menuToggle");
    var sidebar = document.getElementById("sidebar");
    var backdrop = document.getElementById("backdrop");
    function close() { sidebar.classList.remove("open"); backdrop.classList.remove("show"); }
    if (toggle) toggle.addEventListener("click", function () {
      sidebar.classList.toggle("open"); backdrop.classList.toggle("show");
    });
    if (backdrop) backdrop.addEventListener("click", close);
    Array.prototype.forEach.call(document.querySelectorAll(".nav a"), function (a) {
      a.addEventListener("click", close);
    });

    // 邮箱：源码无明文，运行时拼接
    var u = 'zhengyuanshi', d = 'bit.edu.cn';
    var lb = String.fromCharCode(123, 123); // 左花括号 x2，避免源码出现字面双花括号破坏 Liquid
    if (u && d && u.indexOf(lb) < 0) {
      var addr = u + '\u0040' + d;
      var el = document.getElementById("homeMail");
      el.textContent = addr;
      el.onclick = function () { location.href = 'mailto:' + addr; };
    }

    // 光标跟随光斑：rAF 节流，只写两个 CSS 变量，不触发重排
    (function () {
      var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;
      var cards = document.querySelectorAll(".cat-card, .tool-card, .about-card");
      for (var i = 0; i < cards.length; i++) {
        (function (c) {
          var raf = 0, x = 0, y = 0;
          c.addEventListener("pointermove", function (e) {
            if (e.pointerType === "touch") return;
            var r = c.getBoundingClientRect();
            x = e.clientX - r.left; y = e.clientY - r.top;
            if (raf) return;
            raf = requestAnimationFrame(function () {
              raf = 0;
              c.style.setProperty("--mx", x + "px");
              c.style.setProperty("--my", y + "px");
            });
          });
          c.addEventListener("pointerleave", function () {
            c.style.removeProperty("--mx");
            c.style.removeProperty("--my");
          });
        })(cards[i]);
      }
    })();

    // 顶部滚动进度条：只动 transform，rAF 节流
    (function () {
      var bar = document.getElementById("scrollProgress");
      if (!bar) return;
      var raf = 0;
      function update() {
        raf = 0;
        var h = document.documentElement.scrollHeight - window.innerHeight;
        var p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
        bar.style.transform = "scaleX(" + p.toFixed(4) + ")";
      }
      function schedule() { if (!raf) raf = requestAnimationFrame(update); }
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule, { passive: true });
      update();
    })();

    // 滚动交错入场：动画结束即移除 .reveal，不残留 translate 干扰 hover
    (function () {
      var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      var els = document.querySelectorAll(".reveal");
      if (reduce || !("IntersectionObserver" in window) || !els.length) return;
      document.documentElement.classList.add("motion-ready");
      var io = new IntersectionObserver(function (entries, ob) {
        for (var i = 0; i < entries.length; i++) {
          var e = entries[i];
          if (!e.isIntersecting) continue;
          (function (el) {
            el.addEventListener("animationend", function (ev) {
              if (ev.target === el) el.classList.remove("reveal", "is-visible");
            });
            el.classList.add("is-visible");
          })(e.target);
          ob.unobserve(e.target);
        }
      }, { threshold: .12, rootMargin: "0px 0px -6%" });
      for (var j = 0; j < els.length; j++) io.observe(els[j]);
    })();

    // 每日一言
    var target = document.getElementById("quote");
    if (target) {
      fetch("/assets/data/quotes.md")
        .then(function (r) { return r.ok ? r.text() : null; })
        .then(function (text) {
          if (!text) return;
          var arr = text.split("\n")
            .map(function (l) { return l.replace(/^\s*(?:[-*+]|\d+\.)\s+/, "").trim(); })
            .filter(function (q) { return q && q.charAt(0) !== "#" && q.indexOf("<!--") !== 0; });
          if (!arr.length) return;
          var days = Math.floor(Date.now() / 86400000);
          var quote = arr[days % arr.length];
          // 英文片段用 Pacifico，中文维持原字体；用 DOM 节点拼接避免 innerHTML 注入
          var re = /[A-Za-z][A-Za-z\s'’.,!?-]*/g;
          var last = 0, match;
          target.textContent = "";
          while ((match = re.exec(quote)) !== null) {
            if (match.index > last) {
              target.appendChild(document.createTextNode(quote.slice(last, match.index)));
            }
            var en = document.createElement("span");
            en.className = "quote-en";
            // 末尾字母单独开 fina 收笔，中间字母保持连笔勾
            var word = match[0];
            if (word.length > 1) {
              en.appendChild(document.createTextNode(word.slice(0, -1)));
              var tail = document.createElement("span");
              tail.className = "fina-end";
              tail.textContent = word.charAt(word.length - 1);
              en.appendChild(tail);
            } else {
              en.textContent = word;
            }
            target.appendChild(en);
            last = match.index + match[0].length;
          }
          if (last < quote.length) {
            target.appendChild(document.createTextNode(quote.slice(last)));
          }
        })
        .catch(function () {});
    }

    // 今日访客
    var box = document.getElementById("site-today-visitors");
    var num = document.getElementById("site-today-count");
    if (box && num) {
      fetch("/assets/stats/today.json?t=" + Date.now(), { cache: "no-store" })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          if (d && typeof d.today_visitors === "number") {
            num.textContent = d.today_visitors; box.hidden = false;
          }
        })
        .catch(function () {});
    }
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
