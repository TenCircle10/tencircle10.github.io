(function () {
        var mq = window.matchMedia
          ? window.matchMedia("(prefers-reduced-motion: reduce)")
          : null;
        window.siteScrollBehavior = function () {
          // "instant" 生效时立即到位；旧内核不认这个枚举会退回默认 auto，同样是瞬时
          return mq && mq.matches ? "instant" : "smooth";
        };
      })();

(function () {
        var button = document.getElementById("back-to-top");
        if (!button) return;

        function toggleButton() {
          if (window.scrollY > 300) {
            button.classList.add("is-visible");
          } else {
            button.classList.remove("is-visible");
          }
        }

        window.addEventListener("scroll", toggleButton, { passive: true });
        toggleButton();

        button.addEventListener("click", function () {
          window.scrollTo({ top: 0, behavior: window.siteScrollBehavior() });
        });
      })();

(function () {
        // 应用页（题库等）在 front matter 写 toc: false，目录 DOM 不渲染，这里直接跳过，
        // 免得 tocbot.init 拿不到 .js-toc 报错。
        if (!document.querySelector(".js-toc")) return;

        var MOBILE_BREAKPOINT = 900;

        // ---- 1) 初始化 Tocbot（只扫正文里的 h2/h3，不碰 MathJax 与 Giscus）----
        function initToc() {
          if (typeof tocbot === "undefined") return;
          tocbot.init({
            tocSelector: ".js-toc",
            contentSelector: ".note-main",
            headingSelector: "h2, h3",
            hasInnerContainers: true,
            // 关闭 Tocbot 自带平滑滚动：点击目录只改变 URL 的 #，
            // 由浏览器原生 scroll-behavior: smooth（见 notes.css）接管，
            // 体验与正文里的 # 锚点跳转完全一致，不再“迟滞半拍”。
            scrollSmooth: false,
            // 下方两个偏移参数仅在 Tocbot 自己滚动时生效（scrollSmooth 为 true）。
            // 现在平滑滚动交给浏览器，落点偏移实际由 CSS 的
            // scroll-margin-top（顶栏 88px / 窄屏 112px）提供，左右一致。
            scrollSmoothOffset: -80,
            // 标题内容里的数学公式不参与生成 id，避免 MathJax 渲染后 id 变化；
            // 同时作为滚动监听高亮：标题距顶多少算“当前章节”。
            headingsOffset: 80,
            ignoreSelector: ".giscus, .giscus-container, .no-toc",
            // 目录 DOM 生成后，把完整标题写进 title 属性。
            // 因为 .toc-link 是单行截断（text-overflow: ellipsis），长标题会变成
            // "…是可列集…" 这种中间省略，语义不明；加 title 后悬停就能看到全文。
            // 不超长的也照加 —— 行为统一，浏览器只在真被截断时才显示提示。
            onCreate: function () {
              var links = document.querySelectorAll(".js-toc a.toc-link");
              for (var i = 0; i < links.length; i++) {
                var textEl = links[i].querySelector(".toc-text");
                var text = (textEl ? textEl.textContent : links[i].textContent) || "";
                // 折叠连续空白（Tocbot 会保留标题里的换行与缩进）
                text = text.replace(/\s+/g, " ").trim();
                if (text) links[i].setAttribute("title", text);
              }
            }
          });
        }

        // 正文里没有 h2/h3 时就不显示侧边栏，避免出现一个空目录框
        function hideSidebarIfEmpty() {
          var toc = document.querySelector(".js-toc");
          var sidebar = document.getElementById("toc-sidebar");
          var btn = document.getElementById("toc-mobile-btn");
          if (!toc || !sidebar) return;
          var empty = toc.querySelectorAll("a.toc-link").length === 0;
          if (empty) {
            sidebar.classList.add("is-empty");
            if (btn) btn.classList.add("is-empty");
          }
        }

        // ---- 2) 移动端抽屉 ----
        var btn = document.getElementById("toc-mobile-btn");
        var sidebar = document.getElementById("toc-sidebar");
        var overlay = document.getElementById("toc-overlay");

        function setOpen(open) {
          if (!sidebar || !overlay) return;
          sidebar.classList.toggle("is-open", open);
          overlay.classList.toggle("is-open", open);
          if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
          // 抽屉打开时锁住滚动，关闭时恢复
          document.body.style.overflow = open ? "hidden" : "";
        }

        function toggleToc() {
          setOpen(!(sidebar && sidebar.classList.contains("is-open")));
        }

        if (btn) btn.addEventListener("click", toggleToc);
        if (overlay) overlay.addEventListener("click", function () { setOpen(false); });

        // Esc 关闭
        document.addEventListener("keydown", function (e) {
          if (e.key === "Escape") setOpen(false);
        });

        // 点击目录链接后自动关闭（仅移动端）
        function bindLinkClose() {
          var links = document.querySelectorAll(".js-toc a.toc-link");
          for (var i = 0; i < links.length; i++) {
            links[i].addEventListener("click", function () {
              if (window.innerWidth <= MOBILE_BREAKPOINT) setOpen(false);
            });
          }
        }

        // ---- 高亮项自动跟随：长目录内部滚动时，让当前项始终留在可视区 ----
        var followScheduled = false;

        function followActive() {
          followScheduled = false;
          if (!sidebar) return;
          // 抽屉没打开时不用处理：用 class 判断，避免每帧读一次布局样式。
          // 桌面端 sidebar 始终可见，只有移动端抽屉关着才需要跳过。
          if (window.innerWidth <= MOBILE_BREAKPOINT &&
              !sidebar.classList.contains("is-open")) return;

          var active = sidebar.querySelector(".is-active-link");
          if (!active) return;

          var boxTop = sidebar.getBoundingClientRect().top;
          var boxBottom = sidebar.getBoundingClientRect().bottom;
          var itemTop = active.getBoundingClientRect().top;
          var itemBottom = active.getBoundingClientRect().bottom;

          // 只有当前项跑出可视区（上下各留 40px 余量）时才滚动，
          // 避免每次滚动都动侧边栏造成抖动
          var margin = 40;
          if (itemTop < boxTop + margin || itemBottom > boxBottom - margin) {
            var target = active.offsetTop - sidebar.clientHeight / 2 + active.offsetHeight / 2;
            if (target < 0) target = 0;
            // 旧内核不认 scrollTo 的对象参数（会静默失败），降级成直接赋值
            if ("scrollBehavior" in document.documentElement.style) {
              sidebar.scrollTo({ top: target, behavior: window.siteScrollBehavior() });
            } else {
              sidebar.scrollTop = target;
            }
          }
        }

        function scheduleFollow() {
          if (followScheduled) return;
          followScheduled = true;
          // 用 rAF 合并同一帧内的多次滚动事件
          window.requestAnimationFrame(followActive);
        }

        window.addEventListener("scroll", scheduleFollow, { passive: true });

        // 抽屉刚打开时也定位一次：等 CSS transition 真正结束，不把时长写死在 JS 里。
        // 旧版写死的 320ms 延时既和 CSS 的 0.25s 失配，改 CSS 时长还会再次漂移。
        // 减少动效 / 没有过渡时不会触发 transitionend，直接定位；过渡被打断时
        // 用 transitioncancel 清掉监听（老内核没有这个事件也无妨：下一次点击会先
        // clearFollowEnd()，而全局滚动监听本来就会持续跟随）。
        var reduceMotion = window.matchMedia
          ? window.matchMedia("(prefers-reduced-motion: reduce)")
          : { matches: false };

        var followEnd = null;
        function clearFollowEnd() {
          if (!followEnd || !sidebar) return;
          sidebar.removeEventListener("transitionend", followEnd.onEnd);
          sidebar.removeEventListener("transitioncancel", followEnd.onCancel);
          followEnd = null;
        }

        function followAfterOpen() {
          clearFollowEnd();
          if (!sidebar || !sidebar.classList.contains("is-open")) return;

          var dur = parseFloat(getComputedStyle(sidebar).transitionDuration) || 0;
          if (reduceMotion.matches || dur === 0) {
            scheduleFollow();
            return;
          }

          // 抽屉的 transition 同时声明了 transform 与 visibility，
          // 只认 transform 那一次，避免被 visibility 的结束事件提前触发。
          var handlers = {
            onEnd: function (e) {
              // 已被后来的点击接管（或事件在 remove 之后补发）时直接忽略：
              // 否则旧 handler 会调共享的 clearFollowEnd() 误清掉当前有效的监听。
              if (followEnd !== handlers) return;
              if (e.target !== sidebar || e.propertyName !== "transform") return;
              clearFollowEnd();
              scheduleFollow();
            },
            onCancel: function (e) {
              if (followEnd !== handlers) return;
              if (e.target !== sidebar || e.propertyName !== "transform") return;
              clearFollowEnd();
            }
          };
          followEnd = handlers;
          sidebar.addEventListener("transitionend", handlers.onEnd);
          sidebar.addEventListener("transitioncancel", handlers.onCancel);
        }
        if (btn) btn.addEventListener("click", followAfterOpen);

        // 从桌面缩放到移动端时，清掉可能残留的打开状态
        window.addEventListener("resize", function () {
          if (window.innerWidth > MOBILE_BREAKPOINT) setOpen(false);
        });

        // ---- 3) 启动 ----
        if (document.readyState === "loading") {
          document.addEventListener("DOMContentLoaded", run);
        } else {
          run();
        }

        function run() {
          initToc();
          bindLinkClose();
          hideSidebarIfEmpty();
        }
      })();

(function () {
        var DURATION = 220;
        // 高度展开既不能复用 hover 的 --ease-out（85% 位移挤在前 20%，
        // 啪一下弹开 + 拖尾），也不能用两头慢的标准 ease-in-out
        // cubic-bezier(0.4, 0, 0.2, 1)（250ms 下起止几乎不动、中段突然蹿，
        // 观感一顿一顿）。用 CSS ease：起步即有速度、中段不猛冲、收尾平顺，
        // 配 220ms 让高度变化均匀铺开。
        var EASING = "cubic-bezier(0.25, 0.1, 0.25, 1)";

        // 每个 details 只记「当前动画 + 目标开合状态 + 起手行位置」。
        // WeakMap：不往 DOM 写标记，也没有「动画中」的布尔锁。
        var states = new WeakMap();
        var reduceMotion = window.matchMedia
          ? window.matchMedia("(prefers-reduced-motion: reduce)")
          : { matches: false };

        // 老内核（QQ X5 等）不支持 fr 行插值：直接切换，宁可无动画也不跳。
        var supportsGridFr = (function () {
          try {
            return !!(window.CSS && CSS.supports &&
              CSS.supports("grid-template-rows", "0fr"));
          } catch (err) { return false; }
        })();

        // details 本身不适合当 grid 容器：Chrome 131+ 会把非 summary 的子节点
        // 收进 ::details-content 伪元素，各内核的直接子元素并不一致。
        // 所以给 .callout-content 包一层 .callout-grid：外层 0fr -> 1fr，
        // 内层 min-height:0 + overflow:hidden，高度才能连续收缩。
        // 只包一次；动态插入的 callout 在首次点击时惰性补上。
        function wrapContent(content) {
          var parent = content.parentElement;
          if (!parent) return null;
          if (parent.classList && parent.classList.contains("callout-grid")) {
            return parent;
          }
          var grid = document.createElement("div");
          grid.className = "callout-grid";
          parent.insertBefore(grid, content);
          grid.appendChild(content);
          return grid;
        }

        function clamp01(v) {
          return v < 0 ? 0 : (v > 1 ? 1 : v);
        }

        // 中途反向时读「此刻真正渲染出来的」行位置。
        // gridTemplateRows 的 resolved value 在 Chrome 是 px，部分内核保留 fr。
        // px 时现场除以内容完整高度换算回 fr —— 不复用起手时缓存的旧值：
        // MathJax 异步排版、图片加载后内容高度会变，旧值会让反向起点跳一下。
        // 注意必须在 cancel() 之前读 —— cancel 会让元素瞬间回到基础样式。
        function currentFr(grid) {
          var raw = getComputedStyle(grid).gridTemplateRows || "none";
          var m = /([\d.]+)\s*(fr|px)/.exec(raw);
          if (!m) return null;
          var v = parseFloat(m[1]);
          if (m[2] === "fr") return clamp01(v);
          var inner = grid.firstElementChild;
          var full = inner ? inner.scrollHeight : 0;
          return full ? clamp01(v / full) : null;
        }

        // 事件委托：整页只挂一个监听器，之后动态插入的 callout 同样生效
        document.addEventListener("click", function (e) {
          var target = e.target;
          if (!target || typeof target.closest !== "function") return;

          var summary = target.closest("summary.callout-title");
          if (!summary) return;
          var details = summary.parentElement;
          if (!details || !details.matches("details.callout")) return;

          var content = details.querySelector(".callout-content");
          if (!content) return;   // 空 callout 保持浏览器原生行为
          if (target.closest("a")) return;   // 标题里的链接照常跳转

          // <details> 默认瞬间切换，这里拦下来自己做动画。
          e.preventDefault();
          var grid = wrapContent(content);
          if (!grid) return;

          var previous = states.get(details);
          // 方向不能看 details.open：收起动画期间 open 仍为 true，连点会判反。
          var targetOpen = previous ? !previous.open : !details.open;

          // 不支持 fr 插值 / 无 WAAPI / 用户要求减少动效 -> 直接切换，功能不打折
          if (!supportsGridFr || typeof grid.animate !== "function" ||
              reduceMotion.matches) {
            if (previous) { previous.animation.cancel(); states.delete(details); }
            details.open = targetOpen;
            return;
          }

          // 1) 先读中间态。有动画时 details.open 必为 true（收起期间也保持），
          //    内容一定可量，不会撞上 details 关闭时子节点被隐藏的情况。
          var fromFr = previous ? currentFr(grid) : (details.open ? 1 : 0);
          if (fromFr === null) {
            fromFr = previous ? previous.fromFr : (details.open ? 1 : 0);
          }
          var toFr = targetOpen ? 1 : 0;

          // 2) 撤销上一次动画：不是「吞掉这次点击」，而是让新动画接管。
          if (previous) { previous.animation.cancel(); states.delete(details); }

          if (Math.abs(fromFr - toFr) < 0.01) {
            details.open = targetOpen;   // 已经到位，不必起动画
            return;
          }

          // 3) 展开要立刻渲染内容；收起期间保持 open，动画结束才合上。
          //    这里到 animate() 之间不读任何布局：details.open=true 会让基础
          //    样式瞬间变成 1fr，若在中间读 scrollHeight / getBoundingClientRect，
          //    就会把「全高」状态提前刷出来，露出一帧再被动画压回 0fr。
          if (targetOpen) details.open = true;

          // 4) 只动 grid 行高，纯裁切。不再同时淡入淡出 opacity：
          //    行高逐帧变化本身就是重排，容器半透明时还要额外合成与重绘，
          //    公式密集的 callout 会发糊、掉帧。
          //    也不写 will-change —— grid-template-rows 不是可提升合成层的属性，
          //    动画开始时才设置既来不及生效，还可能让浏览器多建一层。
          var animation = grid.animate(
            [
              { gridTemplateRows: fromFr + "fr" },
              { gridTemplateRows: toFr + "fr" }
            ],
            { duration: DURATION, easing: EASING, fill: "both" }
          );
          var entry = {
            animation: animation, open: targetOpen, fromFr: fromFr
          };
          states.set(details, entry);

          animation.onfinish = function () {
            if (states.get(details) !== entry) return;   // 已被后来的点击接管
            // 先合上再撤销 fill，收起时不会露出基础高度闪一下
            details.open = targetOpen;
            animation.cancel();
            states.delete(details);
          };
        });
      })();

(function () {
        var loader = document.getElementById("page-loader");
        var content = document.getElementById("note-content");
        if (!loader || !content) return;

        var done = false;

        function ready() {
          if (done) return;
          done = true;
          loader.style.display = "none";
          content.classList.add("is-ready");
        }

        // 正文里既没有 $...$ 公式、也没有 mermaid 图时，没必要挂着遮罩等。
        // 行内公式要求 $ 后、$ 前都不是空白：正文里成对的 "$5 … $10" 这种
        // 价格写法就不会被误判成公式，白白等 MathJax 最多 3 秒。
        // 页面写了 math: false（题库这类应用页）就根本没加载引擎，直接跳过。
        var mathEnabled = document.documentElement.dataset.math !== "false";
        var text = content.textContent || "";
        var hasMath = mathEnabled &&
          (/\$(?![\s$])[^$\n]*?[^\s$]\$/.test(text) || /\$\$/.test(text));
        var hasMermaid = !!content.querySelector(".mermaid") || !!window.__mermaidHasNodes;

        if (!hasMath && !hasMermaid) {
          ready();
          return;
        }

        var tasks = [];

        // MathJax 3 的 startup.promise 要等引擎脚本加载完才存在，所以轮询等待
        if (hasMath) {
          tasks.push(new Promise(function (resolve) {
            var start = Date.now();
            var TIMEOUT = 3000;   // 兜底：CDN 挂了也不会一直白屏
            (function poll() {
              if (window.MathJax && MathJax.startup && MathJax.startup.promise) {
                MathJax.startup.promise.then(resolve, resolve);
                return;
              }
              if (Date.now() - start > TIMEOUT) {
                resolve();
                return;
              }
              setTimeout(poll, 50);
            })();
          }));
        }

        // mermaid 那边自带 8s 超时兜底（见 _includes/mermaid.html），
        // 所以这里直接等它，不用再套一层 timeout
        if (hasMermaid) {
          tasks.push(window.__mermaidReady || Promise.resolve());
        }

        Promise.all(tasks).then(ready, ready);
      })();
