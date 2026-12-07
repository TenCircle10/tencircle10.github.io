---
layout: note
title: "机械工程题库 · 刷题"
permalink: /mechanical-engineering-question-bank/
render_with_liquid: false
toc: false
nav: false
math: false
description: "机械工程题库在线刷题：1005 道选择、判断、数值、匹配、简答题，支持自定义组卷、错题重刷与关键词搜索。"
---

<link rel="stylesheet" href="/assets/quiz/quiz.css?v=20261207m">

<div id="quiz-app" class="quiz-app"
     data-quiz-data="QUIZ_DATA"
     data-quiz-base="/mechanical-engineering-question-bank/"
     data-quiz-img="/assets/quiz/img/"
     data-quiz-storage="quiz"
     data-quiz-email="3503289621@qq.com">

  <!-- 题库首页：默认落点，不直接进题（用 div，避开主题的 section 元素选择器） -->
  <div class="quiz-home" id="quiz-home">
    <p class="quiz-home-kicker">机械工程题库</p>
    <h2 class="quiz-home-title no-toc">先选一种方式</h2>
    <p class="quiz-home-desc">
      <span id="quiz-home-stat">1005 道题</span> · 选择 / 判断 / 数值 / 匹配 / 简答。错题自动记在本机，换设备不同步。
    </p>

    <div class="quiz-home-actions">
      <button type="button" class="quiz-home-btn quiz-home-btn--primary" data-home-action="start">开始刷题</button>
      <button type="button" class="quiz-home-btn" data-home-action="paper">自定义组卷</button>
      <button type="button" class="quiz-home-btn" data-home-action="wrong">
        错题重刷<span class="quiz-home-count" id="quiz-wrong-count">0</span>
      </button>
      <button type="button" class="quiz-home-btn" data-home-action="mark">
        收藏重刷<span class="quiz-home-count" id="quiz-mark-count">0</span>
      </button>
      <button type="button" class="quiz-home-btn" data-home-action="search">搜索题目</button>
    </div>

    <!-- 按 ID 直达失败时的提示：链接里的题号在本版题库找不到才显示 -->
    <p class="quiz-notice" id="quiz-notice" role="status" hidden></p>

    <!-- 组卷面板：按题型选题数，随机抽题 -->
    <div class="quiz-paper" id="quiz-paper" hidden>
      <div class="quiz-paper-head">
        <strong>自定义组卷</strong>
        <span>按题型选题数，随机抽题；参数写进链接，可直接分享</span>
      </div>
      <div class="quiz-paper-grid">
        <label class="quiz-paper-row">
          <span class="quiz-paper-label">选择</span>
          <input type="number" class="quiz-paper-input" data-paper-type="single"
                 min="0" value="10" inputmode="numeric" aria-label="选择题数">
          <span class="quiz-paper-max" data-paper-max="single">/ 0</span>
        </label>
        <label class="quiz-paper-row">
          <span class="quiz-paper-label">判断</span>
          <input type="number" class="quiz-paper-input" data-paper-type="judge"
                 min="0" value="5" inputmode="numeric" aria-label="判断题数">
          <span class="quiz-paper-max" data-paper-max="judge">/ 0</span>
        </label>
        <label class="quiz-paper-row">
          <span class="quiz-paper-label">数值</span>
          <input type="number" class="quiz-paper-input" data-paper-type="numeric"
                 min="0" value="0" inputmode="numeric" aria-label="数值题数">
          <span class="quiz-paper-max" data-paper-max="numeric">/ 0</span>
        </label>
        <label class="quiz-paper-row">
          <span class="quiz-paper-label">匹配</span>
          <input type="number" class="quiz-paper-input" data-paper-type="match"
                 min="0" value="0" inputmode="numeric" aria-label="匹配题数">
          <span class="quiz-paper-max" data-paper-max="match">/ 0</span>
        </label>
        <label class="quiz-paper-row">
          <span class="quiz-paper-label">简答</span>
          <input type="number" class="quiz-paper-input" data-paper-type="short"
                 min="0" value="0" inputmode="numeric" aria-label="简答题数">
          <span class="quiz-paper-max" data-paper-max="short">/ 0</span>
        </label>
      </div>
      <div class="quiz-paper-foot">
        <span class="quiz-paper-total" id="quiz-paper-total">共 15 题</span>
        <button type="button" class="quiz-home-btn quiz-home-btn--primary" id="quiz-paper-start">开始组卷</button>
      </div>
    </div>

    <!-- 学习统计：四个数字常驻，详情按需展开 -->
    <div class="quiz-stats" id="quiz-stats">
      <div class="quiz-stats-head">
        <span class="quiz-stats-title">学习统计</span>
        <button type="button" class="quiz-link-btn" data-stats-action="toggle" aria-expanded="false">详情</button>
      </div>
      <div class="quiz-stats-grid">
        <div class="quiz-stat">
          <span class="quiz-stat-num" id="quiz-stat-done">0</span>
          <span class="quiz-stat-label">已做</span>
        </div>
        <div class="quiz-stat">
          <span class="quiz-stat-num" id="quiz-stat-undone">0</span>
          <span class="quiz-stat-label">未做</span>
        </div>
        <div class="quiz-stat">
          <span class="quiz-stat-num" id="quiz-stat-wrong">0</span>
          <span class="quiz-stat-label">答错过</span>
        </div>
        <div class="quiz-stat">
          <span class="quiz-stat-num" id="quiz-stat-acc">—</span>
          <span class="quiz-stat-label">正确率</span>
        </div>
      </div>
      <div class="quiz-stats-detail" id="quiz-stats-detail" hidden>
        <p class="quiz-stats-line" id="quiz-stats-errors"></p>
        <div class="quiz-stats-table" id="quiz-stats-table"></div>
        <div class="quiz-stats-tools">
          <button type="button" class="quiz-link-btn" data-stats-action="export-wrong">导出错题 .md</button>
          <button type="button" class="quiz-link-btn" data-stats-action="print-wrong">打印错题</button>
          <button type="button" class="quiz-link-btn quiz-stats-reset" data-stats-action="reset">清空统计</button>
        </div>
      </div>
    </div>

    <div class="quiz-home-foot">
      <label class="quiz-switch">
        <input type="checkbox" id="quiz-timer-toggle">
        <span class="quiz-switch-track" aria-hidden="true"></span>
        <span>计时</span>
      </label>
      <label class="quiz-switch" title="答对后自动进入下一题，答错停下来看解析">
        <input type="checkbox" id="quiz-auto-next" data-auto-next>
        <span class="quiz-switch-track" aria-hidden="true"></span>
        <span>答对自动下一题</span>
      </label>
      <button type="button" class="theme-toggle theme-toggle--mini" data-theme-toggle
              aria-label="切换深色 / 浅色主题" title="切换深色 / 浅色主题">
        <svg class="theme-toggle__icon theme-toggle__icon--sun" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4.1"></circle>
          <path d="M12 2.7v2.1M12 19.2v2.1M2.7 12h2.1M19.2 12h2.1M5.45 5.45l1.5 1.5M17.05 17.05l1.5 1.5M18.55 5.45l-1.5 1.5M6.95 17.05l-1.5 1.5"></path>
        </svg>
        <svg class="theme-toggle__icon theme-toggle__icon--moon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.3 14.7A8.5 8.5 0 0 1 9.3 3.7a8.5 8.5 0 1 0 11 11z"></path>
        </svg>
      </button>

      <div class="quiz-timer-config" id="quiz-timer-config" hidden>
        <div class="quiz-seg" role="group" aria-label="计时方式">
          <button type="button" class="quiz-seg-btn is-active" data-timer-mode="up" aria-pressed="true">正计时</button>
          <button type="button" class="quiz-seg-btn" data-timer-mode="down" aria-pressed="false">倒计时</button>
        </div>
        <label class="quiz-timer-limit" id="quiz-timer-limit-wrap" hidden>
          <input type="number" id="quiz-timer-limit" min="1" max="180" step="1"
                 inputmode="numeric" value="30" aria-label="倒计时分钟数">
          <span>分钟</span>
        </label>
      </div>
      <span class="quiz-home-note" id="quiz-home-note"></span>
    </div>

    <!-- 本机身份：代号 / 昵称 / 导出 / 导入 / 清理，数据只存在这台浏览器 -->
    <div class="quiz-profile" id="quiz-profile">
      <span class="quiz-profile-label">本机身份</span>
      <span class="quiz-profile-name" id="quiz-profile-name" title="点击改昵称">访客 3A2</span>
      <input class="quiz-profile-input" id="quiz-profile-input" type="text"
             maxlength="12" hidden aria-label="昵称">
      <code class="quiz-profile-code" id="quiz-profile-code">MQ-00000</code>
      <span class="quiz-profile-actions">
        <button type="button" class="quiz-link-btn" data-profile-action="rename">改昵称</button>
        <button type="button" class="quiz-link-btn" data-profile-action="export">导出</button>
        <button type="button" class="quiz-link-btn" data-profile-action="import">导入</button>
        <button type="button" class="quiz-link-btn" data-profile-action="clear">清理</button>
        <button type="button" class="quiz-link-btn" data-intro-action="open">项目简介</button>
      </span>
      <input type="file" id="quiz-import-file" accept=".json,application/json" hidden>
    </div>
  </div>

  <!-- 工具栏（刷题 / 搜索时显示） -->
  <div class="quiz-toolbar" id="quiz-toolbar" hidden>
    <div class="quiz-toolbar-left">
      <button type="button" class="quiz-home-link" data-home-action="home">← 题库首页</button>
      <div class="quiz-modes" role="tablist" aria-label="模式">
        <button type="button" class="quiz-mode is-active" data-mode="practice" role="tab" aria-selected="true">刷题</button>
        <button type="button" class="quiz-mode" data-mode="search" role="tab" aria-selected="false">搜索</button>
      </div>
      <button type="button" class="quiz-sheet-open" id="quiz-sheet-open"
              data-sheet-action="open" aria-haspopup="dialog" aria-controls="quiz-sheet">答题卡</button>
    </div>
    <div class="quiz-toolbar-right">
      <button type="button" class="theme-toggle theme-toggle--mini" data-theme-toggle
              aria-label="切换深色 / 浅色主题" title="切换深色 / 浅色主题">
        <svg class="theme-toggle__icon theme-toggle__icon--sun" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4.1"></circle>
          <path d="M12 2.7v2.1M12 19.2v2.1M2.7 12h2.1M19.2 12h2.1M5.45 5.45l1.5 1.5M17.05 17.05l1.5 1.5M18.55 5.45l-1.5 1.5M6.95 17.05l-1.5 1.5"></path>
        </svg>
        <svg class="theme-toggle__icon theme-toggle__icon--moon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.3 14.7A8.5 8.5 0 0 1 9.3 3.7a8.5 8.5 0 1 0 11 11z"></path>
        </svg>
      </button>
      <button type="button" class="quiz-timer-toggle" id="quiz-timer-toggle-btn"
              aria-label="开启 / 关闭计时" aria-pressed="false" title="点击开启计时">⏱</button>
      <span class="quiz-timer" id="quiz-timer" hidden aria-label="本次用时">00:00</span>
      <div class="quiz-progress" id="quiz-progress" aria-live="polite"></div>
    </div>
  </div>

  <!-- 组卷进行中的提示条 -->
  <div class="quiz-paper-banner" id="quiz-paper-banner" hidden>
    <span id="quiz-paper-banner-text"></span>
    <button type="button" class="quiz-paper-exit" id="quiz-paper-exit">退出组卷</button>
  </div>

  <!-- 刷题：筛选条（组卷时隐藏） -->
  <div class="quiz-filters" id="quiz-filters" hidden>
    <div class="quiz-chip-group" role="group" aria-label="题型">
      <button type="button" class="quiz-chip is-active" data-filter="type" data-value="">全部</button>
      <button type="button" class="quiz-chip" data-filter="type" data-value="single">选择</button>
      <button type="button" class="quiz-chip" data-filter="type" data-value="judge">判断</button>
      <button type="button" class="quiz-chip" data-filter="type" data-value="numeric">数值</button>
      <button type="button" class="quiz-chip" data-filter="type" data-value="match">匹配</button>
    </div>
    <div class="quiz-chip-group" role="group" aria-label="附加筛选">
      <button type="button" class="quiz-chip" data-filter="img">含图</button>
      <button type="button" class="quiz-chip" data-filter="solution">有详解</button>
      <button type="button" class="quiz-chip" data-filter="wrong">只刷错题</button>
      <button type="button" class="quiz-chip" data-filter="mark">只刷收藏</button>
    </div>
  </div>

  <!-- 刷题区 -->
  <div class="quiz-practice" id="quiz-practice" hidden></div>

  <!-- 底部常驻操作栏：翻题 / 收藏 / 进度 / 键盘提示，PC 不用向下翻 -->
  <div class="quiz-dock" id="quiz-dock" hidden>
    <div class="quiz-dock-inner">
      <button type="button" class="quiz-btn quiz-prev" data-dock-action="prev"
              aria-label="上一题（←）">← 上一题</button>
      <div class="quiz-dock-center">
        <span class="quiz-dock-meta" id="quiz-dock-meta"></span>
        <span class="quiz-dock-keys" aria-hidden="true">
          <kbd>1</kbd>–<kbd>9</kbd> 选项 · <kbd>←</kbd><kbd>→</kbd> 翻题 ·
          <kbd>S</kbd> 看答案 · <kbd>Enter</kbd> 下一题
        </span>
      </div>
      <button type="button" class="quiz-mark quiz-dock-auto" id="quiz-dock-auto"
              aria-label="答对自动下一题" aria-pressed="false"
              title="答对自动下一题：已关（点击开启）">⇥ 自动下一题</button>
      <button type="button" class="quiz-mark" id="quiz-dock-mark" data-dock-action="mark">☆ 收藏</button>
      <button type="button" class="quiz-btn quiz-btn--primary quiz-next" data-dock-action="next"
              aria-label="下一题（→）">下一题 →</button>
    </div>
  </div>


  <!-- 搜索区 -->
  <div class="quiz-search" id="quiz-search" hidden>
    <div class="quiz-search-box">
      <svg class="quiz-search-icon" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="6.4"></circle>
        <path d="M15.8 15.8L20 20"></path>
      </svg>
      <input type="search" id="quiz-search-input" class="quiz-search-input"
             placeholder="搜索题干 / 选项 / 答案 / 详解…" autocomplete="off" spellcheck="false"
             autocapitalize="off" enterkeyhint="search" aria-label="搜索题目">
      <button type="button" class="quiz-search-clear" id="quiz-search-clear"
              hidden aria-label="清空搜索">×</button>
    </div>
    <p class="quiz-search-hint" id="quiz-search-hint">试试：左视图、螺纹、根切、公差、轴承</p>
    <div class="quiz-search-results" id="quiz-search-results"></div>
  </div>

  <!-- 数据集元信息（题量 / 版本 / 来源），由 app.js 从 QUIZ_DATA 读取填充 -->
  <p class="quiz-foot" id="quiz-foot"></p>
  <!-- 主页「每日一言」联动：同一天显示同一句，取不到就静默隐藏 -->
  <p class="quiz-quote" id="quiz-quote" hidden></p>

  <!-- 讨论区标题：Giscus 由 note.html 紧接正文插入，题后「反馈」滚到这里 -->
  <h2 class="quiz-comments-title" id="quiz-comments">讨论与反馈</h2>
  <p class="quiz-comments-tip">
    答案有误、题干缺字、图片错位，点题目右上角的「反馈」直接发邮件，
    也可以写信到 <a class="quiz-email" href="mailto:3503289621@qq.com">3503289621@qq.com</a>。
  </p>

  <!-- 答题卡：当前池子的题号网格，点题号直接跳过去 -->
  <div class="quiz-sheet" id="quiz-sheet" hidden>
    <div class="quiz-sheet-card" role="dialog" aria-modal="true" aria-labelledby="quiz-sheet-title">
      <div class="quiz-sheet-head">
        <strong class="quiz-sheet-title" id="quiz-sheet-title">答题卡</strong>
        <span class="quiz-sheet-summary" id="quiz-sheet-summary"></span>
        <button type="button" class="quiz-sheet-close" id="quiz-sheet-close"
                data-sheet-action="close" aria-label="关闭答题卡">×</button>
      </div>
      <div class="quiz-sheet-legend">
        <span class="quiz-sheet-key"><i class="quiz-sheet-dot"></i>未做</span>
        <span class="quiz-sheet-key"><i class="quiz-sheet-dot is-done"></i>做过</span>
        <span class="quiz-sheet-key"><i class="quiz-sheet-dot is-wrong"></i>答错过</span>
        <span class="quiz-sheet-key"><i class="quiz-sheet-dot is-mark"></i>收藏</span>
      </div>
      <div class="quiz-sheet-grid" id="quiz-sheet-grid"></div>
    </div>
  </div>

  <!-- 引导介绍：首次进入自动显示，累计 3 次后只从首页「项目简介」打开 -->
  <div class="quiz-intro" id="quiz-intro" hidden>
    <div class="quiz-intro-card" role="dialog" aria-modal="true" aria-labelledby="quiz-intro-title">
      <p class="quiz-intro-kicker">机械工程基础 · 题库</p>
      <h2 class="quiz-intro-title" id="quiz-intro-title">关于这个题库</h2>
      <p class="quiz-intro-text">
        面向《机械工程基础》课程的免费刷题站：1005 道选择、判断、数值、匹配与简答题，
        支持按题型组卷、关键词搜索和错题重刷。
      </p>
      <p class="quiz-intro-text">
        题库来自公开流传的《机械工程题库答案及详解》（整理者：恋恋小嘴花），
        题目与图片按原卷录入；答案和解析仅供参考，有疑问请以课程教材与课堂讲授为准。
      </p>
      <p class="quiz-intro-text">
        由 <strong>TenCircle10</strong> 与 <strong>DeepSeek</strong> 合作完成题目整理、判分逻辑与页面开发。
      </p>
      <p class="quiz-intro-wish">祝学习顺利。</p>
      <h3 class="quiz-intro-sub">怎么用</h3>
      <ul class="quiz-intro-list">
        <li><strong>五个入口</strong>：直接刷、自定义组卷、错题重刷、收藏重刷、关键词搜索。</li>
        <li><strong>随手可调</strong>：工具栏 ⏱ 开关计时、底栏「⇥ 自动下一题」开关跳题，不用回首页。</li>
        <li><strong>答题卡</strong>：工具栏打开，按题号跳题；做过 / 答错 / 收藏一眼看到。</li>
        <li><strong>数据只在本机</strong>：错题与进度存在这台浏览器；换设备用首页的「导出 / 导入」带走。</li>
        <li><strong>判分口径</strong>：选择、判断、数值、匹配自动判；简答自评；原卷答案缺失的题只展示、不判分。</li>
      </ul>
      <p class="quiz-intro-note">本介绍只自动出现 <strong>三次</strong>，之后可从首页「项目简介」随时打开。</p>
      <div class="quiz-intro-foot">
        <button type="button" class="quiz-home-btn quiz-home-btn--primary" id="quiz-intro-close" data-intro-action="close">开始使用</button>
      </div>
    </div>
  </div>

</div>

<!-- 图片放大层 -->
<div class="quiz-lightbox" id="quiz-lightbox" hidden>
  <img id="quiz-lightbox-img" alt="">
</div>

<script src="/assets/quiz/questions.js"></script>
<script src="/assets/quiz/app.js"></script>
