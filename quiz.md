---
layout: note
title: "机械工程题库 · 刷题"
permalink: /quiz/
render_with_liquid: false
---

<link rel="stylesheet" href="/assets/quiz/quiz.css?v=20261207">

<div id="quiz-app" class="quiz-app">

  <!-- 顶部：模式切换 + 进度 -->
  <div class="quiz-toolbar">
    <div class="quiz-modes" role="tablist" aria-label="模式">
      <button type="button" class="quiz-mode is-active" data-mode="practice" role="tab" aria-selected="true">刷题</button>
      <button type="button" class="quiz-mode" data-mode="search" role="tab" aria-selected="false">搜索</button>
    </div>
    <div class="quiz-progress" id="quiz-progress" aria-live="polite"></div>
  </div>

  <!-- 刷题：筛选条 -->
  <div class="quiz-filters" id="quiz-filters">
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
    </div>
  </div>

  <!-- 刷题区 -->
  <div class="quiz-practice" id="quiz-practice"></div>

  <!-- 搜索区 -->
  <div class="quiz-search" id="quiz-search" hidden>
    <input type="search" id="quiz-search-input" class="quiz-search-input"
           placeholder="搜索题干 / 选项 / 答案 / 详解…" autocomplete="off" spellcheck="false">
    <div class="quiz-search-results" id="quiz-search-results"></div>
  </div>

  <!-- 数据集元信息（题量 / 版本 / 来源），由 app.js 从 QUIZ_DATA 读取填充 -->
  <p class="quiz-foot" id="quiz-foot"></p>

</div>

<!-- 图片放大层 -->
<div class="quiz-lightbox" id="quiz-lightbox" hidden>
  <img id="quiz-lightbox-img" alt="">
</div>

<script src="/assets/quiz/questions.js"></script>
<script src="/assets/quiz/app.js"></script>
