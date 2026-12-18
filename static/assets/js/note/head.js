(function () {
    try {
      var saved = localStorage.getItem("theme");
      if (saved === "dark" || saved === "light") {
        document.documentElement.setAttribute("data-theme", saved);
      }
    } catch (error) {
      /* 隐私模式下 localStorage 可能被禁用，忽略即可，回退到跟随系统 */
    }

    // 当前主题：优先手动切换写入的 data-theme，否则跟随系统偏好
    function currentTheme() {
      var attr = document.documentElement.getAttribute("data-theme");
      if (attr === "dark" || attr === "light") return attr;
      return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }

    // Giscus 主题名：暗色用 dark_dimmed（背景 #22272e），和站点 body 的 #20212b
    // 基本同一档；giscus 的 dark 是 #0d1117，比页面暗一截，接在底部像一块黑斑。
    // 全站只在这里映射，giscus.html 与所有切换入口都调它，避免三处各写一套。
    function giscusThemeName(theme) {
      return theme === "dark" ? "dark_dimmed" : "light";
    }
    window.giscusThemeName = giscusThemeName;

    // 把主题推给 Giscus 的 iframe（跨域只能用 postMessage）
    window.updateGiscusTheme = function (theme) {
      var iframe = document.querySelector("iframe.giscus-frame");
      if (!iframe || !iframe.contentWindow) return;
      iframe.contentWindow.postMessage(
        {
          giscus: {
            setConfig: {
              theme: giscusThemeName(theme)
            }
          }
        },
        "https://giscus.app"
      );
    };

    // Giscus 加载完成会发 discussion 事件；此时补发一次当前主题，
    // 防止页面初始化时抢在 iframe 就绪之前调用而丢失
    window.addEventListener("message", function (event) {
      if (event.origin !== "https://giscus.app") return;
      if (!event.data || !event.data.giscus || !event.data.giscus.discussion) return;
      window.updateGiscusTheme(currentTheme());
    });
  })();

MathJax = {
    tex: {
      inlineMath: [['$', '$'], ['\\(', '\\)']],
      displayMath: [['$$', '$$'], ['\\[', '\\]']],
      processEscapes: true
    },
    options: {
      skipHtmlTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code'],
      // mermaid 图表的源码躺在 <div class="mermaid"> 里，要等 mermaid.js 去解析。
      // 如果 MathJax 先把里面的 $...$ 换成 mjx-container，图表源码就被改坏了，
      // 画出来是一堆乱码。这个类让 MathJax 整棵子树跳过。
      ignoreHtmlClass: 'mermaid'
    }
  };
