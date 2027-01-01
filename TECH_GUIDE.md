# 个人网站技术指南 / TECH_GUIDE

> 本站 = **Hugo 静态站**（Goldmark + MathJax 3），由 `.github/workflows/deploy-hugo.yml` 构建并通过 GitHub Actions 部署到 Pages，`gh-pages` 分支保留为回退产物。
> 这份文档是"施工图"：架构、发布流、脚本能力、前端交互、排雷清单。
> 它本身不发布成网页（Hugo 只发布 `public/`，本文件不在 `static/` 下）。
>
> **2026-12-19 切流说明**：Jekyll 引擎与 `_config.yml` / `_layouts` / `_includes` / `_sass` 等旧文件已从本仓库移除；下方标注「历史档案」的章节记录 Jekyll 时代的踩坑与结论，其中 LaTeX / kramdown / MathJax 边界条件与前端交互约定**仍然有效**，部署与目录相关描述以 1.1.1 节为准。回退存档：`D:/szy/Personal-Website_重构前快照_20261218.7z`、目录副本 `D:/szy/Personal-Website_重构前全量备份_20261218/`、git tag `pre-refactor-20261218`。
>
> **文档分工**：`README.md` 只写给访客看（站点是什么、有什么、怎么访问、许可证）；
> 技术内容一律放这里，不要写进 README。
>
> **2026-12-20 仓库瘦身**：本地维护工具、历史脚本与上游主题残留已从 git 跟踪移除并加入
> `.gitignore`（本地文件仍保留）：`AI题库怪题清单.docx`、三份上游 `README_*.md`、
> `callout-for-web.md`、`quiz_validate.py`、`source_audit.py`、`sync_notes.py`、
> `tools/hugo_check.py`、`_templates/`、`html_source_file/`、`stats/index.md`、`stats/view.md`。
> 构建与 Actions 只依赖 `hugo.toml` / `content/` / `layouts/` / `static/` /
> `tools/daily_report.py` / `tools/encrypt_stats.js`；下方涉及上述本地工具的路径按「本机留存」理解。
>
> **2026-12-19 人工智能课程归档**：课程已结课，本站 AI 相关内容全部移除——题库数据
> `assets/review/questions.js`（1432 题）、`/artificial-intelligence-review/`、
> `/ai-sprint/`、`/ai-exam-2025/`、`content/review/`、AI 图片目录与生成脚本 `build_review.py`
> 均已删除；首页工具区改为指向独立归档库 `https://github.com/TenCircle10/AICS-BIT` 的链接。
> 归档库以 GitHub `TenCircle10/AICS-BIT` 为准，内含课程资料与
> `题库/index.html`（1432 题单文件离线可作答版）；本地工作副本在
> `D:/tmp/AI-Course-Archive-backup/`（原 `C:/Users/35032/WorkBuddy/workbuddy1/AI-Course-Archive/`
> 已于 2026-12-20 经回收站清理）。下方 4.11、4.11.2、4.11.4、
> 4.12 的 AI 章节为**历史档案**，记录当时的实现方式，相关文件已不在本仓库，勿按此处路径找文件。
> 机械题库与机械课件（含 `assets/review/mechanical/`、`assets/review/review.css`）保留不动。

**站点**：https://tencircle10.github.io/
**仓库**：https://github.com/TenCircle10/tencircle10.github.io

---

## 1. 项目架构与核心文件

### 1.1 主页与笔记的分离架构

切流后三类页面在 Hugo 里各自成篇；下表左列是历史 Jekyll 对应物，右列是**当前 Hugo 实际文件**（历史档案，现状以 1.1.1 为准）：

| 页面 | 历史 Jekyll 文件 | 当前 Hugo 文件 | URL |
|---|---|---|---|
| 主页（新） | `home.html`（`layout: null`，自包含） | `static/index.html`（纯 HTML，由迁移脚本展开生成） | `/` |
| 四卡片导航页 | — | `static/{notes,essays,about,tools}/index.html` + `static/assets/css/hub.css`、`static/assets/js/hub.js` | `/notes/`、`/essays/`、`/about/`、`/tools/` |
| 主页（旧，保留） | `index.md`（`layout: homepage`） | `static/home-old/index.html` | `/home-old/` |
| 笔记 | `content/notes/*.md`（脚本生成，`layout: note`） | `content/notes/*.md` + `layouts/_default/single.html` | `/notes/<slug>/` |
| 题库 | `quiz.html`、`review/index.html`、`review/questions.html`（`layout: null`） | `static/` 下同名纯 HTML + `static/assets/` 原样资源 | `/mechanical-engineering-question-bank/` 等 |

- **主页（新 `home.html`，2026-12-18）**：模仿 Hugo 的 hugo-theme-stack（Jimmy 作品）视觉，绿色系。自包含单文件（`layout: null` + `permalink: /`），不套任何布局、不依赖主题 CSS：
  - 左侧固定侧栏（圆形头像 + 😊 角标、站名/slogan「「在互联网的洪流中 / 有我一叶扁舟」」两行交错、霞鹜文楷、图标导航、社交、每日一言、明暗切换、邮箱），右侧是「四分区卡片 + 笔记/随笔文章列表 + 工具卡片」三块，年轻化卡片流取代旧的纯文字列表。
  - 四分区卡片（笔记 / 我的随笔 / 工具导航 / 关于我）用 Rough.js 预生成的**手绘简笔线稿静态 SVG**（书+铅笔、羽毛笔+墨痕、开口扳手、咖啡杯），同一视觉高度 74/120，右上角浅色线稿 + 左下两级文字 + 光标跟随光斑；明暗各一套 `--cat-ink`，不依赖运行时脚本与外部图标库。
  - 用 `permalink: /` 抢占根路径；旧 `index.md` 内容**原封不动**，只加一行 `permalink: /home-old/` 让位，旧主页仍可从 `/home-old/` 访问（含 Giscus 留言板、News、工具清单）。根路径 owner 唯一，勿重复设 `permalink: /`。
  - 明暗用独立键 `localStorage.homeColorScheme`（首次跟随系统），**不共享**笔记页的 `localStorage.theme`；新增导航/工具入口只需改这个文件。
  - 邮箱源码无明文：用户名/域名来自 `site.email_user`/`site.email_domain`，JS 用 `\u0040` 拼接。访问统计（Cloudflare beacon + 今日访客）与 `back-nav` 压栈脚本沿用旧主页口径，已内联。
  - 文章列表按 `origin/public/note/` 与 `origin/public/essay/` 拆成「笔记」和「我的随笔」两组，链接写死在 HTML 里（**不是** Liquid 遍历）——以后新增公开笔记需手动在对应分组加一行；分类标签按内容写（如「AI 与数学」「学习方法」「学习认知」），不再一律标「数学漫谈」。
  - **2026-12-20 侧栏精简（szy 定）**：侧栏只留头像、站名/slogan、真正跳转到别的页面的入口（首页 `/stats/`；课件页还有 `/`），以及底部社交、每日一言、明暗切换、邮箱；归档/分类/标签/关于/工具这类指向本页内部区块的锚点已从侧栏删除（右侧正文就有对应区块，属功能冗余）。首页的「首页」自链接也删了（在本页点它无意义）。删完内容变短，侧栏在常见屏幕高度下不再需要滚动。
  - **2027-01-01 侧栏统计入口收敛 + 建站天数（szy 定）**：侧栏「统计」文字链接删除，访问统计只保留头像点击入口（`#avatarStats` → `/stats/`）；右侧工具导航里的「访问统计」卡片不动。slogan 下方新增 `.site-age` 胶囊，按北京时间自然日显示「已走过 N 天」，起点 **2026-09-24**（本站首个本人提交，`Date.UTC(2026, 8, 24)`，含第一天）；图标为 Lucide 1.61.0 `calendar-days`。
  - **2027-01-01 分区顺序与动效（szy 定）**：四张卡片顺序为 笔记 → 我的随笔 → 工具导航 → 关于我（当天曾把「关于我」提到第三位，随后按 szy 要求改回），正文 section 顺序为 `#categories` → `#about` → `#notes` → `#essays` → `#tools`（About Me 紧跟四张卡片下方，首屏即可见；hash 锚点全部保留）。动效参考 Emil Kowalski 规则与 Chrome physics-based easing：统一 `--ease-out: cubic-bezier(.22,1,.36,1)`、轻量 `--ease-spring: linear(...)`，UI 交互 ≤ 300ms、只动 `transform`/`opacity`/独立 `translate`/`scale`/`rotate`、按下 `scale(.97)`；新增光标跟随光斑（扩展到 `.tool-card`/`.about-card`，rAF 节流补齐原缺失的 `--mx/--my` 写入）、顶部 `scaleX` 滚动进度条、IntersectionObserver 交错入场（`.reveal` + `--i`，动画结束即移除类以免干扰 hover）、卡片/图标/按钮微交互；`.hub-more`（「查看全部 →」）hover 右移 3px、按下 `scale(.97)`。`prefers-reduced-motion: reduce` 下全部静止且内容直接可见；无 JS 时也不隐藏内容。仅改 `static/index.html`，题库零改动。
  - **2027-01-01 四卡片导航页（szy 定）**：四张卡片点击改跳独立导航页 `/notes/`、`/essays/`、`/about/`、`/tools/`，主页正文保留简略预览并在各区块标题旁加「查看全部 →」，旧 hash 锚点（`/#notes` 等）仍可用。结构借 hugo-theme-stack 的**思路**（`.section-card` 头卡 + `.tile-grid` 瓷砖 + `.compact-list` 列表 + CSS 变量主题），不复制其 GPL 模板/SCSS；公共外壳抽到 `static/assets/css/hub.css` 与 `static/assets/js/hub.js`（由首页抽出，与首页视觉一致），主页本身保持自包含。**勿在 `content/notes/` 下加 `_index.md`**，否则 Hugo 生成的 `public/notes/index.html` 会覆盖 `static/notes/index.html`。
    - **增量数据口径**：`sync_notes.py` 产出 `static/assets/data/notes-index.json`（`--index-only --dest content/notes` 可单独刷新，不改笔记），只收 `public: true` 且 `kind` 为 `note/essay` 的 5 篇；hidden（17 篇）与 test 稿（4 篇）一律排除，与主页列表同一集合。摘要优先取首个 `callout abstract` 正文，否则取首个正文段落（跳过 `#` 标题、`> 注：`、HTML、代码、表格、列表），按完整句截到约 105 字且绝不切开 `$...$`；附前 8 个 `##/###` 章节标题（去掉与 title 重复项）、去公式后的字数与按 400 字/分钟估的阅读时长；全程不改写、不调用 AI。`hub-index.js` 按 `data-kind` 读取并渲染，行内 `$...$` **保留原文交给 MathJax 3 直接渲染**（`/notes/`、`/essays/` 页头与文章页同款 `tex-chtml.js` 配置，索引异步到达后调 `MathJax.typesetPromise([box])`）；fetch 失败时保留静态标题列表作回退。
    - **四页分工**：`/notes/`、`/essays/` 读索引展示摘要 + 章节 + 字数/时长（不再叠「按学科瓷砖」层避免重复）；`/tools/` 四张瓷砖卡补真实说明（1033 题、21 组、模考 70 题、11 份课件等）；`/about/` 暂只放主页已有内容，不扩充。
    - **正文与反馈的视觉分界（2027-01-01，szy 定）**：正文与反馈/留言不得共用同一种白卡紧贴排列。导航页用 `.hub-feedback-divider`（眉标 + 右侧横线）+ `.hub-feedback`（浅底虚线卡）承载留言入口，`/about/` 的「给我留言」从自我介绍卡拆出；`/message/` 的 Giscus 容器加 `border-top` 与「公开留言」眉标；各页 `.foot` 统一加 `margin-top: 40px` + `border-top`（题库 `/feedback/` 沿用既有的「讨论与反馈」带线标题，不动题库样式）。
  - **页面内 URL（hash 锚点）仍是刻意保留的能力**：五个 section 的 `id`（`categories/notes/essays/tools/about`）照旧，带 hash 的地址刷新后浏览器自动滚回对应区块；外部链接（如旧地址、笔记回链）里的 `/#notes` 等继续有效。只是侧栏不再提供这些锚点入口。
  - **外观统一口径（szy 定）：从新主页能跳到的页面，除题库本身外一律用首页外壳。** 已套壳：`/feedback/`、`/mechanical-courseware/`、`/notes/`、`/essays/`、`/about/`、`/tools/`（保留各自业务脚本与 CSS，业务变量 `--q-*`/`--r-*` 覆盖为首页绿色系，主题 `data-scheme`/`data-theme` 双写）。豁免保持旧样：机械工程题库、AI 复习题库与其刷题页。笔记页走 `single.html` 的笔记布局，统计页走独立 `stats.css`，均不套侧栏外壳。
- **主页（旧 `index.md`）**：经典 Minimal Light 结构 —— 左侧固定侧边栏（头像、社交图标、日夜开关、每日一言）+ 右侧正文
- **笔记页**：后来重做的「顶部导航栏 + 居中阅读区」结构，**没有侧边栏**
  - 顶栏：左=头像+昵称（点击回主页）+「返回」按钮，中=笔记标题（`flex: 1` 撑满并居中、省略号）；右侧不再放「返回主页」
  - 阅读区 `max-width: 860px` 居中；右下角有返回顶部按钮
- **题库页**：独立 html 文档，跟主页、笔记页**平级**（`layout: null`），不套任何布局
  - 自己写 `<html>/<head>/<main class="quiz-page">`，栏宽 860px 与笔记正文一致（见 `quiz.css`）
  - 也因此没有加载遮罩、目录、MathJax、Mermaid、正文淡入：首屏只等 `quiz.css` 与数据
  - 顶栏与右上主题钮都不存在；「项目简介」底栏只留「开始使用」、不放回主页链接，
    明暗切换放在首页设置行与刷题工具栏（见 4.10）
- **笔记列表**：`notes.md` 是个没有 front matter 的片段，被 `index.md` 用 `include_relative` 引入；列表用 Liquid 遍历 `site.pages` 自动生成，先按 `page.public == true` 过滤掉「隐藏仓」的笔记，再按文件名关键词（`test` / `torture` / `测试` / `demo`）过滤掉测试文件

> ⚠️ 布局里刻意用 `<nav>` / `<main>` 而不是 `<header>` / `<section>`：主题 `_sass` 里有 `header{position:fixed;width:232px}`、`section{width:650px;float:right}` 这类**元素选择器**，用 `<section>` 会被那套侧边栏布局命中。

### 1.1.1 Hugo 正式架构与部署（2026-12-19 切流上线）

**状态**：本仓库即 Hugo 站点源码根目录，Jekyll 文件已清理；线上由 `.github/workflows/deploy-hugo.yml` 安装 Hugo `0.172.4` → `hugo --minify --cleanDestinationDir` → `configure-pages` / `upload-pages-artifact` / `deploy-pages` 发布，并同步推 `public/` 到 `gh-pages` 分支作回退点。**Pages 构建源**：`build_type: workflow`（Settings → Pages → Build and deployment → Source 选 GitHub Actions）。切流时曾先把 Source 指到 `gh-pages` 走 legacy 构建，但该构建持续卡在 `building`（产物已推上去却始终不发布），故改为 Actions 直发。此后 push 到 `main` 自动重新构建发布。回退存档见文档开头。

**核心决策：静态优先，绕开 Go 模板**。除笔记外，所有原 `layout: null` 自包含页（新首页、两个刷题页、反馈页、旧主页、统计页）都是 `static/` 下的**纯 HTML**，permalink 由目录结构天然对齐；题库 JS/CSS/数据 435M 逐字放在 `static/assets/`，彻底避开模板里 `{{` 字面量冲突。

**日常内容来源**：

- 笔记：`python sync_notes.py --src origin --dest content/notes --for-hugo`，复用转换逻辑，只在 Hugo 模式把块公式内独占的 `=` 合并到上一行（Goldmark 会把 `=` 当 Setext 标题拆散 `$$` 块，无配置可关）。`origin/public/note/` 与 `origin/public/essay/` 决定 front matter 的 `kind: note|essay|test`，输出仍扁平落在 `content/notes/<slug>.md`，`/notes/<slug>/` 与 Giscus 绑定不变（红线）。
- 阅读页/课件 md：`content/review/`（含 `ai-courseware/` 15 篇）与 `content/mechanical-courseware/`，front matter 用 Hugo 的 `url:` 指定 permalink，不再用 `permalink:`。

**Hugo 笔记布局 `layouts/_default/single.html`**：视觉与新首页同一套绿色系变量（明暗双主题），功能保留左侧 Tocbot 目录（高亮跟随、空目录自动隐藏、移动端抽屉 + 遮罩 + Esc 关闭）、返回顶部、Callout 展开动画（grid 行插值）、公式加载三球遮罩、主题按钮、返回上一页、Giscus、Mermaid、X5 fixed 兜底与统计。所有含花括号的运行时 JS 以静态文件落在 `static/assets/js/note/{head,partials,page-runtime}.js`，Go 模板只输出 front matter 开关与 HTML 骨架。

**关键配置 `hugo.toml`**：Goldmark `renderer.unsafe=true`（原始 HTML/callout 透传）、`typographer.disable=true`（保住 `f'(x)` 直引号）、passthrough 开 `$$`/`$`/`\[`/`\(`（MathJax 3 在浏览器端渲染）、`[permalinks] notes="/notes/:slug/"`；`[params]` 含 `canonical` / `avatar` / Cloudflare token / 今日访客 / 页脚开关。

**访问统计路径**：统计脚本 `tools/daily_report.py`、`tools/encrypt_stats.js`、`tools/decrypt_stats.js` 与 `.github/workflows/collect-daily-stats.yml` 均读写 `static/assets/stats/`（前台 `/assets/stats/today.json`、`vault.enc` 的真实落点）；明文 `stats/YYYY-MM-DD.md` 与 `static/assets/stats/history.json` 不入库。`stats/index.md` 仅作留档，Hugo 的 `/stats/` 由 `static/stats/index.html` 提供。

**验证开关（长期复用）**：

- `python tools/hugo_check.py --check`：26 篇笔记公式逐字比对（问题数须为 0）；
- `hugo --cleanDestinationDir`：当前 75 个 HTML 页面，旧站 permalink 与内部链接 0 缺失（Giscus `mapping=pathname` 的红线）；
- 题库页顶部可关闭的引擎升级公告：`localStorage.quizEngineNoticeDismissed_v1` 记住关闭态，只加在两个刷题页。

**踩坑留档**：迁移期曾出现两处隐蔽故障，均已修入脚本——① HTML 注释里的字面量 `<script src>` 被脚本抽取器吞进 `partials.js` 造成整份 JS 语法错误，故抽取前必须先删注释，`--check` 已并入 `node --check` 语法校验；② 阅读页只 `glob("*.md")` 扫顶层漏掉 `review/ai-courseware/` 15 篇导致死链，故改 `rglob` 并保留相对目录。

### 1.2 核心配置文件（历史档案：Jekyll 已停用）

当前生效配置是根目录 `hugo.toml`（见 1.1.1）。以下 `_config.yml` / `Gemfile` 内容仅留作历史参考。

**`_config.yml`**

```yaml
title: TenCircle10 的主页
position: Student
affiliation: Beijing Institute of Technology(BIT)
email_user: zhengyuanshi   # 邮箱拆两段，@ 由 JS 拼接，源码无明文
email_domain: bit.edu.cn
canonical: https://tencircle10.github.io/

enable_footnote: true
auto_dark_mode: true
font: "Serif"

remote_theme: yaoyao-liu/minimal-light@2.0   # 锁定版本，避免上游更新导致构建失败
markdown: kramdown
kramdown:
  math_engine: mathjax
  input: GFM
  hard_wrap: false
```

`exclude` 当前排除：`Gemfile`、`Gemfile.lock`、四个 README、`LICENSE`、`minimal-light.gemspec`、`html_source_file/`、`sync_notes.py`、`quiz_validate.py`、`deploy.ps1`、`发布博客.bat`、`.gitignore`、`origin/`、`TECH_GUIDE.md`。

**`Gemfile`**（仅供本地参考；GitHub Pages 使用自己的 gem 环境）

```ruby
source "https://rubygems.org"
gem "jekyll", "~> 3.8.5"
gem "webrick", "~> 1.8"
```

> ⚠️ 本机**没有安装 Ruby**，无法 `jekyll build`。所有渲染结果只能在 push 后看线上。

### 1.3 自定义前端资源

| 资源 | 相关文件 | 说明 |
|---|---|---|
| 日夜切换开关 | 主页 `_includes/theme-switch.html`（手绘风）；笔记页 `_includes/theme-toggle.html`（32px 圆钮） | 共用 `localStorage.theme`，`publications.css` / `notes.css` 各管一套样式 |
| 返回顶部按钮 | `_layouts/note.html` + `assets/css/notes.css` | Uiverse 展开式（vinodjangid07 版），滚动 300px 后出现 |
| 霞鹜文楷字体 | `assets/css/publications.css` 第 1 行 `@import` | 只用于侧边栏「每日一言」 |
| Giscus 评论 | `_includes/giscus.html` + `notes.css` / `publications.css` | 主页留言板 + 每篇文章独立评论区 + 题库页讨论区 |
| Callout 样式 | `assets/css/obsidian-callouts.css` | 24 种类型，**全部 SVG + mask（Base64 内联，零字体依赖）**，详见 `callout-for-web.md` |
| 目录侧边栏 | `_layouts/note.html` + `assets/css/notes.css` | Tocbot 4.18.2；桌面 sticky 250px，≤900px 变右侧抽屉，规范见 4.6 |
| 节日横幅与烟花 | `static/index.html` + `static/assets/js/fireworks.umd.js` | 仅首页；按北京时间命中 16 个节日时弹横幅与烟花，约 5 秒后收起，详见 4.3.1 |

---

## 2. 日常写作与发布流（最重要）

### 2.1 标准流程（Hugo 切流后）

1. **在 Obsidian 里写笔记**，文件名直接用中文（如 `泛函分析.md`），**不需要手写任何 front matter**
2. 把文件放进 **`origin/public/note/`**（笔记）、**`origin/public/essay/`**（随笔）或 **`origin/hidden/`**（隐藏，不进任何列表但 URL 可访问）——`origin/` 整个目录被 `.gitignore` 忽略，原始笔记不会上传 GitHub；测试稿留 `origin/public/` 根目录
3. 运行转换与校验：
   ```bash
   python sync_notes.py --src origin --dest content/notes --for-hugo
   python tools/hugo_check.py --check
   ```
   （生成前会先清掉 `content/notes/` 里上一轮脚本产物，所以换仓 / 改名 / 删源文件都不会留残余）
4. `git add -A` + 中文 `git commit`，再 push 到 `main`；`.github/workflows/deploy-hugo.yml` 自动用 Hugo 构建并通过 Actions 发布到 Pages（同步更新 `gh-pages` 分支）
5. **实际推送由站长本人手动执行**（除非当次明确授权代 push）

> Jekyll 时代的 `deploy.ps1` / `发布博客.bat` / `view-stats-report.bat` 已停用，仅作本地历史工具保留（不入库）。

### 2.2 推送约定（重要）

> **约定**：脚本会尝试 push，但推送这件事一律由本人确认后手动执行：
>
> ```bash
> git push origin main
> ```
>
> - 网络不稳时会出现 `Connection was reset` / `Failed to connect ... :443`，开代理或切手机热点后重试
> - **2026-12-21 改口径**：`deploy.ps1` 先 fetch，再检查 `origin/main..HEAD`——这里包含本次新 commit 与之前积压的未推送 commit，非空才变基并推送（积压的照常补推）；从上一次 push 到现在没有新 commit 就跳过推送，不空推一次，也**不自作主张造空 commit**。确实要无视远端强行推时，双击 `强制push.bat`（调 `force-push.ps1`，执行 `git push --force origin main`，会覆盖远端历史，慎用）。

### 2.3 不想用脚本时

```bash
python sync_notes.py --src origin --dest content/notes --for-hugo   # 只做转换
python tools/hugo_check.py --check                                  # 公式逐字比对
git add -A
git commit -m "中文提交信息"
# push 自己来
```

### 2.4 验证与提交约定（重要）

> **约定**：改完脚本**直接提交**，不要自行去做「上线效果验证」。

- **不代替站长做线上检查**：不要起本地服务器、不要装浏览器引擎、不要做 MathJax / Liquid 模拟渲染。
  脚本改完 + 跑通一次生成 + commit，**到此为止**，剩下的由站长 push 上去自己看。
- **不写一次性验证脚本**：临时校验脚本用完即删，不要留在仓库里（会产生一堆噪音文件）。
  需要长期复用的检查，做成 `sync_notes.py` 的开关（例如 `python sync_notes.py --check`），
  由站长自己决定什么时候跑。
- **只保留必要的静态自检**：语法检查（`python -m py_compile`）、生成不报错、产物幂等 ——
  这类检查在提交前顺手做掉即可，不需要额外造工具。
- **推理由站长本人执行**：见 2.2。

> 换句话说：**少动手，多交付**。把「跑通 + 提交」做扎实，把「上线后长什么样」交给站长。

---

## 3. Python 转换脚本 `sync_notes.py`

### 3.1 用法

```powershell
python sync_notes.py --src origin --dest content/notes --for-hugo  # 常规用法（Hugo 站唯一正确口径）
python sync_notes.py                           # 旧 Jekyll 默认：-> ./notes/，Hugo 站禁止使用
python sync_notes.py --no-clean                # 跳过清理（调试用，正常跑不要加）
```

> 2026-12-19 教训：`deploy.ps1` 曾仍调用无参数的 `python sync_notes.py` 并 `git add .`，
> 导致 26 个旧 Jekyll 产物 `notes/*.md` 被重新生成并推上远端（已用新提交删除）。
> 现已固定为上面的 Hugo 参数，且发布脚本只精确暂存已跟踪改动与 `content/notes`。

### 3.1.1 输出目录清理（每次生成前自动执行）

笔记换仓、改名或删除之后，它在 `content/notes/` 下的旧文件**不会自己消失**。旧文件里还写着
`public: true`，于是照样可能被列出来 —— 表现就是
「明明已经移到隐藏仓了，主页上还是出现」，同时还留下一堆死链。

所以每次生成前，脚本会先清掉「上一轮的产物」，保证 `content/notes/` 与 `origin/` 一一对应。
清理规则（自上而下）：

| 情况 | 处理 |
|---|---|
| 文件名在 `PRESERVE_NOTE_FILENAMES` 白名单里 | **保留**（`callout-color-test.md` / `hell-math-test.md` / `left-right-test.md` / `math-bug-test.md`） |
| 文件名含 `test` / `测试` / `demo` / `torture` / `sample` | **保留**（测试稿，与主页排除规则一致） |
| 本轮还会重新生成 | **保留**（等下覆盖写；源文件转换失败时旧页面还能顶住） |
| 带 `generated_by: sync_notes.py` 标记 | **删除**（脚本自己的产物） |
| 长得像老产物（`layout: note` + `permalink: /notes/...`） | **删除**（兼容没有标记的旧版本产物） |
| 其余（手写页面，没有脚本产物的特征） | **保留** |

被删的文件会在终端里逐条列出来（`[clean] 清掉 N 个上一轮的旧产物：`），不会静默消失。

> 「同名笔记换仓」不算旧文件：文件名没变 → slug 没变 → 同一个文件被**重新生成**，
> `public` 从 `true` 变成 `false`。这正是想要的效果。只有 slug 变了（改名 / 删源文件）
> 才会走删除分支。

### 3.2 分仓：公开笔记 vs 隐藏笔记

`origin/` 下按子目录分仓，**只影响主页列表，不影响 URL 可访问性**（不是密码保护）：

| 源位置 | 生成 front matter | 出现在主页列表 | URL |
|---|---|---|---|
| `origin/public/note/xxx.md` | `public: true`、`kind: note` | ✅「笔记」组 | `/notes/<slug>/` |
| `origin/public/essay/xxx.md` | `public: true`、`kind: essay` | ✅「我的随笔」组 | `/notes/<slug>/` |
| `origin/public/xxx.md`（含测试稿） | `public: true`、`kind: test` | ❌（测试稿按文件名过滤） | `/notes/<slug>/` |
| `origin/hidden/xxx.md` | `public: false`、无 `kind` | ❌ | `/notes/<slug>/`（仍可直接访问） |
| `origin/xxx.md`（历史遗留） | `public: true`、无 `kind` | ✅ | `/notes/<slug>/` |

关键设计：

- **输出路径基于「仓内相对路径」且扁平化**：`origin/public/note/数学分析笔记.md` → `notes/shu-xue-fen-xi-bi-ji.md`，permalink 仍是 `/notes/shu-xue-fen-xi-bi-ji/`。所以分仓与 `public/` 下细分 `note/` `essay/` **都不会让任何旧链接失效**。
- **`kind` 只做归类标记**：由 `origin/public/` 下的子目录名决定（`note` / `essay` / `test`），写进 front matter 供新首页分组使用；`hidden/` 不区分随笔还是笔记，不写 `kind`。
- **slug / 双链映射是全仓共享的**：`build_slug_map()` 吃的是 `rglob` 扫出来的全部文件（public + hidden 混在一起），所以 public 里的 `[[私密笔记]]` 能正确指向 hidden 里那篇的 `/notes/<slug>/`，反之亦然。
- **仓归属是权威来源**：源笔记自己手写的 `public:` 会被脚本覆盖成所在仓的值，避免手滑写错把私密笔记挂到主页。
- **fail-safe**：front matter 里缺 `public` 字段的页面，`page.public == true` 判定为 false → 不会出现在主页（默认隐藏，而不是默认公开）。
- **主页过滤**（`notes.md`）：`page.path contains 'notes/' and page.name != 'index.md' and page.public == true`，再叠加原有的 `test` / `torture` / `测试` / `demo` 关键词排除。

> 源文件不入库：根 `.gitignore` 用 `origin/*` + `!origin/.gitignore` 放行，`origin/.gitignore` 再忽略 `public/` 与 `hidden/`。这样忽略规则跟着目录结构进仓库，换机器 clone 也不会误提交源文件。

### 3.3 能力清单

**① 元数据自动化**

| 能力 | 说明 |
|---|---|
| 拼音 slug | 中文文件名 → `pypinyin.lazy_pinyin()` → 小写 → 非字母数字压成 `-`。例：`数学学习漫谈——Attention` → `shu-xue-xue-xi-man-tan-attention` |
| emoji 兜底 | 拼音为空时用 `note-<正文 MD5 前 6 位>` |
| title 自动补 | 没有 `title` 就取原文件名（中文） |
| 强制注入 | `layout: note`、`permalink: /notes/<slug>/`、`public: true|false`、`kind: note|essay|test`（仅 public 子目录）、`generated_by: sync_notes.py`、`render_with_liquid: false` |
| 产物标记 | `generated_by: sync_notes.py` —— 清理逻辑靠它区分「脚本产物」和「手写页面」 |
| 手写优先 | front matter 里显式写的 `slug` / `title` 永远优先于自动生成 |

**② Liquid 防爆**

- front matter 强制写 `render_with_liquid: false`（Jekyll 4+ 生效；GitHub Pages 的 Jekyll 3.9 会忽略）
- 正文里的 `{{` 与百分号-花括号标签在流水线最后统一转成 HTML 实体（`&#123;&#123;` / `&#123;%`）—— **这一条对 3.9 真正有效**
- 之所以要在最后一步做：Jekyll 是**先跑 Liquid 再跑 Markdown**，连代码块里的 `{{` 也会被解析

**③ LaTeX 公式处理**

- 定界符统一：`\(...\)` → `$...$`；`\[...\]` → 三行 `$$` 块
- 块级公式前后强制补空行（否则 kramdown 会把它和上下段落粘成一段）
- `$$` 块内容**原样透传**：块内 `&` 是矩阵对齐符、`_` 是下标，转义会破坏它们
- 行内 `$...$` 内部转义 11 种字符（因为 kramdown 不把单 `$` 当数学，会先按 Markdown 解析）：

  | 原字符 | 转成 | 目的 |
  |---|---|---|
  | `#` | `\#` | 防宏参数 / 标题误判 |
  | `_` | `\_` | 防斜体 |
  | `*` | `\*` | 防粗体 / 斜体 |
  | `\{` `\}` | `\\{` `\\}` | 保住花括号 |
  | `\|` | `\mid ` | 防表格冲突 |
  | `<` `>` | `\lt ` `\gt ` | 防被当 HTML 标签 |
  | `&` | `\&` | 防表格对齐符 |
  | `%` | `\%` | 防 LaTeX 注释符 |
  | `~` | `\sim ` | 防断行空格 |

  > `\mid` / `\lt` / `\gt` / `\sim` 都是**字母命令**，后面必须带空格，否则会粘成 `\midb` 这种未定义命令。
- 公式内部的 HTML 实体（`&lt;` `&gt;` `&amp;`）会先还原成 `<` `>` `&`
- 全部转义都用负向断言 `(?<!\\)` 实现**幂等**，重复运行不会叠加转义

**④ Obsidian 语法转换**

| 语法 | 转换结果 |
|---|---|
| `> [!type] 标题` | `<details class="callout type" data-callout="type">` + `<summary class="callout-title">` |
| `[!type]+` / `[!type]-` | 带 `open` / 不带 `open`（与 Obsidian 一致：默认和 `+` 展开，只有 `-` 折叠） |
| `^abc123` | 独占行 → `<a id="abc123"></a>`；标题里或行尾 → 绑到 `<details id="abc123">` |
| `[[#^abc123\|文字]]` | `[文字](#abc123)` —— **同页**块引用 |
| `[[笔记名#^abc123\|文字]]` | `[文字](/notes/<映射后 slug>/#abc123)` —— **跨页**块引用（2026-10 补，之前会原样漏到页面上） |
| `[[笔记名#^abc123]]` | `[笔记名 (块引用)](/notes/<映射后 slug>/#abc123)` —— 跨页块引用，不带别名时显示笔记名 |
| `[[笔记]]` / `[[笔记\|文字]]` | `[笔记](/notes/<映射后 slug>/)`，映射表包含**自动生成的拼音 slug** |
| `[[笔记#标题]]` | `[笔记#标题](/notes/<slug>/#标题)` |
| `[[笔记#标题\|别名]]` | `[别名](/notes/<slug>/#标题)` —— 跨页**标题带别名**（2026-12-10 补，之前会原样漏出裸 `\|`） |
| `![[图片.png\|300]]` | `<img src="/assets/img/obsidian/图片.png" width="300">` |
| `![[笔记]]` | `*(嵌入笔记：笔记)*` |
| `%%注释%%` | 整段删除（支持跨行） |
| `==高亮==` | `<mark>高亮</mark>` |
| `- [ ]` / `- [x]` / `- [X]` | `- ☐` / `- ☑` |
| `#标签` | **保持纯文本**（不做标签系统） |
| ` ```dataview ` | 整块删除，替换成 `<!-- Dataview query skipped -->` |
| ` ```mermaid ` | 包成 `<div class="mermaid">`，由 `_includes/mermaid.html` 在浏览器端渲染（见 4.7） |
| `:smile:` 等 | 20 个常用 emoji 短码换成字符 |

> **跨页块引用为什么需要一条独立的正则**（2026-10 线上事故）
>
> `[[笔记名#^块ID|别名]]` 这种写法，脚本里**原本没有任何一条规则覆盖**：
> `_BLOCK_LINK_RE` 只管同页的 `[[#^id]]`；`_ALIAS_LINK_RE` / `_PLAIN_LINK_RE`
> 的笔记名部分 `[^\]\|#^]+` **显式排除了 `#` 和 `^`**；`_BLOCK_HEADING_RE`
> 的标题部分 `[^\]\|]+` **又排斥 `|`** —— 于是带别名的跨页块引用谁也匹配不上，
> 原样漏到页面上（用户截图里直接露出了 `[[数学分析笔记#^derivative-rules 四则与链式]]`）。
>
> 现在由 `_CROSS_BLOCK_LINK_RE` + `convert_cross_block_links()` 专门处理，
> **且必须排在 `convert_block_heading_links()` 之前**：不带别名的
> `[[笔记名#^块ID]]` 会被标题规则当成「笔记名#标题」，生成指向 `#^块ID` 的死锚点
> （真实锚点是 `<a id="块ID">`，没有 `^`）。
>
> 目标笔记名照样走 `slug_map` 查拼音；查不到就退化成指向未生成页面的链接并打 `[warn]`，
> **绝不原样输出 `[[...]]`**。
>
> **同一类事故在 2026-12-10 又发生了一次（标题带别名）**：
> `[[定积分勒贝格判据#Lebesgue 判据的完整形式|Lebesgue 判据的完整形式]]`
> 同样是四条规则全漏 —— `_ALIAS_LINK_RE` / `_PLAIN_LINK_RE` 的笔记名部分排斥 `#`，
> `_BLOCK_HEADING_RE` 的标题部分排斥 `|`，`_CROSS_BLOCK_LINK_RE` 只认 `#^块ID`。
> 裸 `|` 落到 kramdown 被当**表格列分隔符**，把句子从中间劈成两列，肉眼看就是
> 「竖线被切断」。现在由 `_HEADING_ALIAS_LINK_RE` + `convert_heading_alias_links()`
> 专门处理；同页块引用在表格里 Obsidian 强制写的 `[[#^id\|文字]]` 也由
> `_BLOCK_LINK_RE` 的可选反斜杠一起吃掉。
>
> **兜底（`sanitize_leftover_wikilinks()`，`convert_links()` 最后一步）**：只要正文还
> 残留含 `|` 或 `#` 的 `[[...]]`，就按 inner 结构统一分派成链接（同页块/标题、
> 跨页块/标题、普通双链），显示文字里的 `|` 一律换全角 `｜`。
> 这样以后再冒出没见过的新组合，最坏也只是链接文字稍异，**绝不会再把裸 `|`
> 交给 kramdown**；命中兜底时生成日志会打 `[warn] ... 兜底改写 N 个残留双链`，
> 计数出现在 `[ok]` 行的 `fallback=` 里，正常应为 0（非 0 就该补专用正则）。

**⑤ 保护与排版清洗**

- **代码块最高优先级**：` ``` ` 围栏（含 dataview / mermaid）和行内 `` `code` `` 都先抽成占位符，内部绝不做任何替换
- 标题修空格：漏空格的 `##标题` → `## 标题`；**单个 `#标签` 不动**（否则标签会变成 H1）
- 防粘连：标题 / 引用块 / 列表首项 / 水平线 / 独占整行的链接，上方补空行；水平线**下方也补**
- 链接清洗：文字里的 `|`→`｜`、`*`→`\*`、`_`→`\_`、全角空格和制表符→半角；`[]()` 删除、`[文字]()` 退化成纯文字
- 空行压缩：3 个以上连续空行压成 1 个
- 公式占位符化：`$$` / `$` 内容先抽出再处理正文，避免被 Callout、链接等规则误伤

**⑥ 容错与安全**

- **slug 冲突**：检测到两篇笔记生成相同 slug → **报错并停止生成**，提示手动指定
- **空正文**：跳过并打印 `[skip]`
- **单篇异常**：`try/except` 包住，只跳过该篇并打印 `[error]`，不影响其他笔记
- **front matter 写坏**（未闭合 / 内容不是 YAML）：按正文处理，不会把整篇吞进 YAML
- **嵌套 callout**（`> > [!note]`）：只警告，降级为普通引用块（避免生成未闭合的 `<details>`）
- **重复 slug 检测**、**幂等**：同一份源连跑两次，输出逐字节一致

---

## 4. 前端交互与 UI

### 4.1 日夜切换开关

- **主页**：手绘开关 `_includes/theme-switch.html` 放在 `.page-topbar` 里（流内元素，随页面滚动）；≤768px 缩到 0.8 贴右上角
- **笔记页**：改用简洁版 `_includes/theme-toggle.html` —— 32px 圆钮、太阳/月亮图标，样式在 `notes.css` 的 `.theme-toggle`；`fixed; top: 14px; right: 20px`，≤768px 缩到 30px 并收到 `top: 10px; right: 12px`
- **全局一致**：两边都读写 `localStorage.theme`，`theme-head.html` 在 `<head>` 最早执行并设 `data-theme`，所以主页切了进笔记、笔记切了回主页都是同一套，且首屏不闪
- **状态存储**：`localStorage.theme` = `dark` / `light`
- **覆盖机制**：主题的暗色是 `@media (prefers-color-scheme: dark)` 写的、无法禁用，所以用 `html[data-theme="dark"]` / `html[data-theme="light"]` **双向覆盖**
- **手绘质感**（仅主页）：依赖 `filter: url(#sketchy)` / `url(#sketchy-sm)`，SVG 滤镜定义在 `theme-switch.html` 里
- **笔记页图标切换**：`.theme-toggle__icon--sun` / `--moon` 由 `html[data-theme]` 控制显隐，不靠 JS，首屏不会先画错再换
- **可复用**：`_includes/theme-toggle.html` 改用 `data-theme-toggle` 绑定（不再用 id），一页可以放多个实例；绑定逻辑单独放在 `_includes/theme-toggle-script.html`（`note.html` 末尾统一引入），按钮只管标记，放在哪都能生效。题库页没有顶栏，按钮落在首页设置行与刷题工具栏，用 `.theme-toggle--mini` 收成 30px 圆钮

### 4.2 Giscus 评论区

| 位置 | 映射方式 | 讨论标识 |
|---|---|---|
| 主页留言板 | `specific` | `data-term="homepage-guestbook"` |
| 每篇笔记 | `pathname` | 按 URL 自动区分 |
| 反馈页 | `pathname` | 讨论标识是 `/feedback/`，和主页留言板互不干扰 |

- 统一由 `_includes/giscus.html` 生成（接受 `mapping` / `term` 参数）
- **不是写死的静态 `<script>`**：用 JS 动态创建，`data-theme` 按当前 `data-theme` 或系统偏好计算，避免 `preferred_color_scheme` 不理会手动切换的问题
- **暗色用 `dark_dimmed`，不是 `dark`**：giscus 的 `dark` 画布是 `#0d1117`，比站点 body 的 `#20212b`（题库 `--q-bg` 是 `#1d1f28`）暗一档，接在页面底部像一块黑斑；`dark_dimmed` 的 `#22272e` 与站点基本同档。**主题名只在 `theme-head.html` 的 `window.giscusThemeName()` 里映射一次**，`giscus.html` 与所有切换入口都调它，别再各写一套
- **切换时跨 iframe 同步**：`window.updateGiscusTheme(theme)` 用 `postMessage` 通知；另外监听 `data.giscus.discussion` 事件，在 iframe 就绪后补发一次（解决懒加载时序）
- **尺寸与底色**：`.giscus-container` 保持 100%（不缩放）；`.giscus-thread` 给 `min-height: 150px` 占位（lazy 加载前不留高度，滚到底会突然跳），并与 iframe 一起铺 `#fff` / `#22272e` 底色——主题切换时 iframe 要重绘，底色不一致会闪一下白
- **`color-scheme` 要按主题写死**，不能用 `light dark`：那个值是「按系统偏好选」，手动切成暗色而系统是亮色时，iframe 里的滚动条还是浅色
- **这两套规则在 `publications.css`**：主页不加载 `notes.css`，而留言板用的是同一个组件，通用外观只能放共享的那份；`notes.css` 只留文章特有的 `.giscus-container` 间距与分隔线
- **加载提示**：JS 插一句「正在加载评论…」，`iframe` 的 `load` 事件后撤掉（只等 iframe 元素出现不够，lazy 模式下元素早插进来了），12 秒兜底；无 JS 时用 `<noscript>` 说一句
- ⚠️ 头像来自 `avatars.githubusercontent.com`，国内可能加载失败 → **破图通常是网络问题**
- **按页面关闭**：`note.html` 里 Giscus 包了 `{% unless page.giscus == false %}`，哪一页不想开就写 `giscus: false`。
- **反馈页**：`/feedback/` 是独立 html（`layout: null`），自己写 `{% include giscus.html mapping="pathname" %}`（放在 `<main class="quiz-page">` 里面，否则拿不到 860px 栏宽）。刷题页**不放评论区**——底部一有可点的东西，滑动刷题就误触；反馈与讨论全部集中到这一页，按 pathname 一个讨论

### 4.3 每日一言

- **数据源**：`assets/data/quotes.md` —— Markdown 列表，一行一句，共 46 条，Obsidian 里可直接编辑
- **读取**：`fetch("/assets/data/quotes.md")` → 按行拆分 → 剥掉 `- ` 列表符号 → 过滤空行 / `#` 标题 / `<!-- -->` 注释
- **取值**：`Math.floor(Date.now() / 86400000) % quotes.length` —— 按天固定，零点自动切换，**不需要每天跑脚本**
- **兜底**：请求失败时显示「所有的伟大，都源于一个勇敢的开始。」
- **题库页联动**：`assets/quiz/app.js` 的 `loadQuote()` 用同一个文件和同一条按天取模规则，在题库页脚以小字显示同一句；两处的解析与取模逻辑必须同步改
- **加载动画**：三个小球弹跳（`loader-balls-*` 前缀，含暗色适配），取到句子后被 `textContent` 整体替换
- **字体**：霞鹜文楷，`@import` 必须在 `publications.css` **第一行**（放中间浏览器会直接忽略）

### 4.3.1 节日横幅与烟花（2027-01-01，szy 定）

**范围**：只在首页 `static/index.html`（四个导航页、笔记页、题库与 `/feedback/` 一律不加，题库零改动）。
每次加载首页触发一轮（bfcache 前进/后退恢复也算「再次出现」，由 `pageshow.persisted` 重放；`pagehide` 时先收掉旧的一轮）；
只有命中当天节日才创建 DOM 并加载烟花，平日零额外请求。时长要求「8 秒左右、必须在 10 秒内播完」（2027-01-01 szy 定）：
`LAUNCH_STOP_MS = 4000` 后不再发射新火箭，`RUN_MS = 9000` 时停止烟花并淡出横幅 340ms，总时长 ≈ 9.3 秒；
横幅右侧 ✕ 或 Esc 可立即收起。
`prefers-reduced-motion: reduce` 下只显示静态横幅（无过渡、无烟花）。

**日期口径（全按北京时间 UTC+8 自然日，与侧栏建站天数一致）**：

| 类别 | 节日 | 日期规则 |
|---|---|---|
| 公历固定 | 元旦 1/1、情人节 2/14、劳动节 5/1、儿童节 6/1、教师节 9/10、国庆 10/1、圣诞 12/25 | 月-日直接匹配 |
| 公历按星期 | 母亲节：5 月第 2 个星期日；父亲节：6 月第 3 个星期日 | `nthSunday(y, m, nth)`（`Date.UTC` 求星期） |
| 公历按星期 | 北理工校庆：9 月下旬第一个星期日（学校章程口径，即 9/21–9/30 间第一个星期日；2027 为 9/26） | `bitAnniversary(y)` |
| 农历 | 除夕、春节、元宵、端午、七夕、中秋 | 2026–2200 年离线对照表（见下） |

**农历对照表**：用 MIT 的 `lunar-javascript v1.8.3` 离线预生成 2026–2200 共 175 年的
除夕 / 春节 / 元宵 / 端午 / 七夕 / 中秋 公历日期，写进首页 `LUNAR_ROWS`（每年 24 位 = 6 个 `MMDD`，
顺序同 `LUNAR_ORDER`，约 4.4 KB，已逐年与库比对）；运行时不加载该库。
表外年份（<2026 或 >2200）只匹配公历节日。续期办法：用 lunar-javascript 取 `Lunar.fromYmd(y,1,1)`、
`(y,1,15)`、`(y,5,5)`、`(y,7,7)`、`(y,8,15)` 的 `getSolar()`（除夕 = 正月初一前一日），按同样格式续写到
`LUNAR_ROWS` 末尾并把 `LUNAR_FIRST` 对齐（生成脚本不入库）。

**节日文案与配色（标题 = 节日名 + 快乐；一节日一图标，均取自 Lucide 1.61.0 / 1.8px）**：

烟花色相 `h` 为四组窗口 `[主色A, 主色B, 点缀C, 点缀D]`，每发火箭按 `HUE_SEQ = [0,1,0,2,1,0,3,1]`
取一组（主 / 辅各 3/8，点缀各 1/8；爆炸继承该发色相）。整体以**红 + 金（黄）**为主，蓝、紫点缀；
部分节日换专属色调（情人节粉、七夕紫粉、母亲节康乃馨粉、元旦金蓝、父亲节金蓝、儿童节金粉等）。

| 节日 | 祝福语 | 横幅主色（深→浅） | 烟花色相窗口（A / B / C / D） | 图标 |
|---|---|---|---|---|
| 元旦 | 愿新的一年，热爱不减，步履不停。 | `#1f3a6b→#3f6bb5` | 金 44–56 / 冰蓝 195–220 / 红 0–10 / 紫 265–292 | `sparkles` |
| 情人节 | 愿相爱的人不负相逢，愿喜欢的心都有回响。 | `#8e1f4b→#d94a7c` | 粉 330–350 / 金 44–56 / 紫粉 290–315 / 玫红 348–360 | `heart` |
| 除夕 | 辞旧岁，迎新春，愿阖家团圆，岁岁平安。 | `#7a1220→#c0272d` | 红 0–10 / 金 38–52 / 蓝 205–225 / 紫 272–300 | `party-popper` |
| 春节 | 新春纳福，愿万事胜意，喜乐常伴。 | `#9e0f1a→#e0342c` | 红 0–10 / 金 42–56 / 蓝 200–225 / 紫 275–300 | `gift` |
| 元宵 | 灯火可亲，愿人间至味是团圆。 | `#8a4a12→#d98a2b` | 红 0–12 / 金 38–52 / 蓝 200–222 / 紫 275–300 | `lamp` |
| 劳动节 | 愿每一分耕耘都有收获，每一段休息都踏实安心。 | `#8a3a10→#d96a1f` | 红 0–12 / 金 40–54 / 蓝 200–225 / 紫 270–298 | `hammer` |
| 母亲节 | 愿妈妈健康顺遂，笑口常开，被岁月温柔以待。 | `#9c2b5e→#e06a97` | 粉 335–355 / 金 44–56 / 紫粉 295–318 / 红 0–8 | `flower` |
| 儿童节 | 愿童心未泯，所遇皆甜。 | `#c2416e→#cf7a22→#1b8a80` | 金 44–56 / 粉 330–348 / 蓝 190–220 / 紫 280–315 | `candy` |
| 端午 | 粽叶飘香，龙舟竞渡，愿顺遂安康。 | `#1f5d3a→#3f9a5f` | 红 0–10 / 金 42–55 / 蓝 205–225 / 紫 275–300 | `leaf` |
| 父亲节 | 愿爸爸身体康健，少些操劳，多些舒心。 | `#1e3d5c→#3a6f9e` | 金 44–56 / 蓝 205–225 / 红 0–10 / 紫 270–296 | `heart-handshake` |
| 七夕 | 星河迢迢，愿所思之人皆在身旁。 | `#3a2466→#7a4fb5` | 紫 278–308 / 粉 322–342 / 蓝 205–228 / 金 44–56 | `moon-star` |
| 教师节 | 桃李不言，下自成蹊，愿所有老师安康顺意。 | `#14524a→#2c8a7a` | 红 0–10 / 金 42–56 / 蓝 205–225 / 紫 275–300 | `book-open` |
| 中秋 | 月满人圆，愿千里共婵娟。 | `#1b2142→#4b4a8a` | 金 44–58 / 红 0–10 / 靛蓝 200–222 / 紫 268–292 | `moon` |
| 国庆 | 愿山河锦绣，国泰民安。 | `#9b111e→#d62828` | 红 0–10 / 金 44–56 / 蓝 205–225 / 紫 275–300 | `flag` |
| 北理工校庆 | 延安根、军工魂，愿母校桃李满园，荣光常新。 | `#065f33→#15904a` | 红 0–10 / 金 42–56 / 蓝 205–225 / 紫 272–300 | `graduation-cap` |
| 圣诞 | 愿平安喜乐，温暖过冬。 | `#0c4a2e→#1c7a4a` | 红 0–10 / 金 42–56 / 蓝 205–225 / 紫 275–300 | `tree-pine` |

**同日多节日合并**：命中多个时按 `r` 排序合成一条（不弹两次、只放一轮烟花，主色与烟花取排序第一位），
标题用 ` · ` 连接，祝福语优先 `COMBO` 专属文案、缺省则拼接两条。2026–2200 实际有 10 次重叠：
2031-10-01 中秋·国庆、2033-02-14 元宵·情人节、2033-06-01 与 2052-06-01 端午·儿童节、
2037-02-14 与 2056-02-14 除夕·情人节、2041-09-10 中秋·教师节、2048-02-14 春节·情人节、
2056-09-24 与 2059-09-21 中秋·北理工校庆（均已有专属文案）。

**素材与实现**：
- 烟花用 `fireworks-js v2.10.8`（MIT），本地 `static/assets/js/fireworks.umd.js`（10.6 KB，文件头保留许可注释），
  不引 CDN；只在命中节日且非 reduced-motion 时动态插 `<script>` 加载。UMD 全局导出在
  `window.Fireworks.Fireworks`（或 `.default`），代码里两者都兼容。参数：`rocketsPoint 22–78`、
  `particles` 72（窄屏 44）、`explosion 8`、`intensity 30`、`delay 15–32`（约 0.16–0.34 秒一发，4 秒内约 16–18 发）、
  `acceleration 1.016`、`traceSpeed 2.2`、`traceLength 6`、`gravity 0.65`、`friction 0.985`、`opacity 0.35`、
  `decay 0.008–0.014`、`brightness 55–85`、`flickering 40`、`lineWidth` 爆炸 1–2.2 / 尾迹 1–1.8、
  `sound` / `mouse` 关闭、`autoresize: true`；
  画布层 `.fest-fx` 固定全屏 `pointer-events: none`（`z-index: 55`，横幅 70）。
- **慢升慢放（2027-01-01 szy 定，要「徐徐展开」）**：火箭约 1.5–2.3 秒升空，爆炸展开 1.2–2.1 秒渐隐，一轮约 16–18 发。
  fireworks-js 把爆炸粒子初速写死为随机 1–10 px/帧（无配置项），故包装实例 `initExplosion()`：
  调用原方法后把新增的 `fw.explosions[before..]` 的 `speed` 乘 0.44；配合高 `friction`（0.985，阻尼慢）、
  低 `gravity`（0.65，每帧固定位移，轻柔下垂）、低 `decay`（存活约 1/d 帧）得到缓展开；`explosion: 8`
  是每个粒子的拖尾点数（长弧线）。`LAUNCH_STOP_MS` 到点后用 `updateOptions({ delay: {min:99999,max:99999} })`
  停止继续发射，让在空中的火箭自然炸完；这些包装须在 `fw.start()` 之前挂好。
- **烟花配色**：fireworks-js 的 `hue` 只接受单个 `{min, max}` 范围（官方文档与源码均如此，不能直接传多色数组），
  所以包装实例的 `createTrace()`，每发火箭发射前用公开 API `fw.updateOptions({ hue })` 切到节日 `h` 中
  由 `HUE_SEQ` 指定的窗口；`fw.start()` 前完成包装，`stop(true)` 后不影响清理。
- 横幅 `.fest-banner` 固定顶部居中，通过 CSS 变量 `--fb-bg` / `--fb-ink` / `--fb-accent` 取节日配色；
  标题无衬线、祝福语用文楷；入场/淡出走 `opacity` + `translate` 过渡（`--ease-out`）；≤820px 下移到
  `top: 64px` 让开左上角汉堡按钮；带关闭按钮与 Esc。
- 收起：`dismiss()` 统一清定时器、`fw.stop(true)` 停烟花并移除画布层、淡出后移除横幅节点；
  `pagehide` 同样清理，避免 bfcache 残留。
- 文案 / 配色 / 图标都在 `FEST`，合并文案在 `COMBO`，改这些不需要动逻辑。

### 4.4 CSS 缓存

两个布局里的关键 CSS 都带构建时间戳：

```html
<link rel="stylesheet" href="/assets/css/publications.css?v={{ site.time | date: '%s' }}">
<link rel="stylesheet" href="/assets/css/notes.css?v={{ site.time | date: '%s' }}">
```

每次部署 URL 都会变 → CDN 和浏览器必然重新拉取。**这是"改了样式线上没反应"的根治方案。**

> `obsidian-callouts.css` 现在也带 `?v=` 时间戳了（`note.html` 和 `homepage.html` 两处）。

#### 样式表全库审计约定（2026-12-11）

对 `assets/css/*.css`、`_sass/*.scss`、`assets/{quiz,review,stats}/*.css` 做过一次全库扫描，
以下"疑似问题"经核实都是**刻意设计，不要改动**：

- **重复选择器 / 重复 `@media` 块**：绝大多数是不同断点（768/600/560px）或亮暗色块里
  的合理覆盖；`notes.css` 两个 `prefers-reduced-motion` 块是刻意分层——末尾那个要压过
  后面的抽屉规则，同特异性下后写的才生效，合并会破坏降级。
- **`html { scroll-behavior: auto }` 重复**：同上，两处 reduce 块各管一段，别去重。
- **`transition: left/top/width`**：主题切换开关（`.theme-switch__circle-container` 等）
  和返回顶部按钮 hover 展开（50→140px，`.back-to-top:hover`）依赖这些布局属性过渡，
  虽然触发布局，但都是低频交互且效果需要，换成 transform 会破坏视觉，保留。
- **`--global-*` 系列变量**（`--global-bg-color`、`--global-theme-color` 等）：minimal-light
  主题的公开 token 契约，`html_source_file/` 模板快照里也有一份。个别变量全库零引用，
  但属于模板兼容性保留，不要在清理时删掉。
- **`*-no-dark-mode.css` 与 `*.css` 看似重复加载**：`note.html` / `homepage.html` 里有
  `{% if site.auto_dark_mode %}` 条件，两套只会加载其中一套，不是重复。

2026-12-11 实际清理的只有：`_sass/minimal-light.scss` 与
`_sass/minimal-light-no-dark-mode.scss` 里被注释掉的 `.social-icons a:after` 死代码
（模板遗留的下划线 hover 效果，早已不生效），纯注释删除，不影响编译。

### 4.4.1 图标规范（Lucide 1.61.0 / 1.8px）

**统一库**：Lucide 1.61.0（MIT），官方 SVG 全量缓存在 `_icon-src/lucide/icons/`（被
`.gitignore` 忽略，不入库）。站点不引图标 CDN，直接内联官方 `<path>`，保证离线可用。

**统一属性**：`viewBox="0 0 24 24"`、`fill="none"`、`stroke="currentColor"`、
`stroke-width="1.8"`、`stroke-linecap="round"`、`stroke-linejoin="round"`。
尺寸档位 16 / 18 / 20px，颜色一律 `currentColor` 跟随主题。注意 `notes.css` 的
`.theme-toggle__icon--sun` / `--moon` 与 `.back-to-top__icon path` 里也写了描边与
`fill`，CSS 优先级高于 SVG 属性，改图标时这两处必须同步维护，否则月亮会变实心、
箭头会被填实。

**语义映射表（一义一图，图标绑定语义而非文章标题）**

| 语义 | Lucide | 适用 |
|---|---|---|
| 数学 | `sigma` | 数学分析、高数、概率统计等数学课程笔记 |
| 矩阵 / 线代 | `grid-2x2` | 线性代数、矩阵论 |
| 机械 / 工程 | `cog` | 机械、制图、工程类 |
| AI / 计算机 | `brain-circuit` | 人工智能、机器学习、计算机课程笔记 |
| 通用阅读材料 | `book-open` | 未细分的课程笔记、课件 |
| 数学随笔 | `lightbulb` | 标题或分类含「数学」「证明」等数学关键词的随笔 |
| 普通随笔 | `feather` | 其余随笔 |
| 题库 / 练习 | `clipboard-check` | 题库入口、刷题工具 |
| 访问统计 | `bar-chart-3` | 统计入口 |
| 兜底 | `file-text` | 以上均不匹配 |

**判定顺序（自上而下首个命中，不临场发挥）**

1. 工具区：按工具类型直接查（题库 `clipboard-check` / 课件 `book-open` / 统计 `bar-chart-3`），不读标题。
2. 笔记区：按学科关键词细分，**具体优先于宽泛**——「线性代数 / 矩阵」→ `grid-2x2`；
   「机械 / 制图 / 工程」→ `cog`；「AI / 机器学习 / 计算机」→ `brain-circuit`；
   「数学 / 分析 / 概率 / 统计 / 实变 / 拓扑 / 方程」→ `sigma`；全不命中 → `book-open`。
3. 随笔区：只分两类——数学随笔 `lightbulb`，普通随笔 `feather`。
4. 兜底 `file-text`。

**防重复与维护规则**

- 同类内容显示同一图标是**刻意的归类信号**，不是撞车；要杜绝的是「同图不同义」，
  靠上面的语义表保证。新增条目只走判定顺序，不允许逐篇另挑图标。
- 某个新语义稳定出现 **≥ 3 篇**才考虑扩充映射表，且新图标不得与现有语义撞车。
- 文章列表超过约 **15 条**时把右侧图标淡化或缩小，以分类文字为主；图标保留给
  一级导航与工具栏。

**豁免清单（不参与统一，保持原样）**

- `obsidian-callouts.css` 的 25 枚 Base64 callout 图标（四库混用，szy 明确要求不动）
- 首页四张 120×120 Rough.js 手绘简笔插画（插画层，非图标）
- GitHub / 哔哩哔哩 / 知乎 / X 等平台官方实心品牌 SVG
- `☰` `◐` `😊` `⛶` `✕` `★☆` 等字符 / emoji（后续单独讨论）
- 统计页的柱状、折线、环形图等数据可视化 SVG

### 4.5 Obsidian Callout 渲染

**数据来源**：`TenCircle10/.obsidian/plugins/callout-studio/data.json`（`PaperBell` 库已弃用，不再同步）
**完整手册**：项目根目录 `callout-for-web.md`（含每种类型的 base64 图标和原始 SVG path）

**支持的类型（24 种）**

| 分组 | 类型 |
|---|---|
| 数学类 12 种 | `theorem` `definition` `conclusion` `corollary` `lemma` `formula` `context` `seealso` `idea` `motivation` `keypoint` `understand` |
| 内置 12 种 | `abstract` `danger` `example` `failure` `info` `note` `question` `quote` `success` `tip` `todo` `warning` |

> 版本沿革：`conclusion` 2026-10-24 新增；`corollary` / `lemma` / `understand` 2026-10-27 新增。
> `highlight` 已弃用并删除；`bot`、`capacities-*` 是模板残留，网页端一律不渲染。
>
> **全部 24 个类型都用 SVG + `mask`，零字体依赖**（不加载 Font Awesome / 任何图标字体）。

**渲染链路**

```
Obsidian 里写：  > [!theorem] 定理 1.0.1
        ↓ sync_notes.py（convert_callouts）
生成的 HTML：    <details class="callout theorem" data-callout="theorem" open>
                   <summary class="callout-title">定理 1.0.1</summary>
                   <div class="callout-content" markdown="block">…</div>
                 </details>
        ↓ kramdown（靠内层 div 的 markdown="block" 解析，不要开 parse_block_html）
        ↓ obsidian-callouts.css
网页显示：       左边框 + 淡色背景 + 彩色图标 + 标题
```

**技术方案（v5，2026-10-27：全 SVG，零字体依赖）**

| 项目 | v4（已废弃） | v5（现在） |
|---|---|---|
| 图标 | 12 类用 FA 字形 + 13 类 mask | **24 类全部 SVG + `mask`**，Base64 内联 |
| 上色 | 字形用 `color`；mask 用 `background-color` | 统一 `background-color: currentColor`（继承标题色，亮暗自动跟随） |
| 字体依赖 | 需要 `Font Awesome 6 Free` | **无**（字体只在首页社交图标等其他地方用，与 Callout 无关） |
| 背景 | 12 类 rgba + 其余 color-mix | **24 类全部显式 `rgba(R,G,B,0.08)` 亮 / `0.15` 暗** |
| 主题覆盖 | 三套 | 三套（`@media` + `html[data-theme="dark"]` + `html[data-theme="light"]`） |
| 新增类型成本 | 3 行 | 3 行（`--callout-color` / `--callout-bg` / `--callout-icon`，图标从 `_icon-src/` 转 Base64） |

> 图标几何统一：`content:""; display:inline-block; width:1.2em; height:1.2em; margin-right:0.4em; vertical-align:middle;`
> 再配 `mask-image / mask-size: contain / mask-repeat: no-repeat / mask-position: center`。
>
> 颜色全部走 `--callout-color` 一个变量：`currentColor` 让图标自动跟随亮/暗切换，无需第二份 Base64。

**Callout 语义映射规范（写笔记时按这个选类型）**

| 类型 | 用来装什么 | 不要这么用 |
|---|---|---|
| `theorem` | 客观陈述的定理、法则 | 自己的解题心得 |
| `definition` | 概念定义、记号约定 | 一条待证的结论 |
| `lemma` / `corollary` | 客观陈述的引理、推论 | 全文重点句 |
| `formula` | 需要单独记住的公式串（等价无穷小表、求导公式、德摩根律） | 整段例题解答 |
| `keypoint` | 做题容易踩坑的易错点、核心条件（"当且仅当 $x>0$ 时"） | "我觉得这里很美" |
| `warning` | 严重的反面警告（"分母不能为 0"） | 一般的概念区分 |
| `example` | 例题题干（计算题 / 证明题） | 把整个解答塞进框 |
| `idea` / `motivation` | 为什么要引入这个概念、奇思妙想 | 定理陈述 |
| `understand` | **只有本人**的顿悟、大白话解释 | 别人（含 AI）替你写的解释 |

三条硬规则：

1. **证明过程不进框**：用 `**证明**：…` 普通段落，或 `> [!note]- 证明` 折叠；框里只放定理陈述。
2. **例题只框题干**，解答留在正文（`**解**：…`）。
3. **`understand` 必须是本人原话**：整理时添加的解释、类比、补充例句一律不能标成 `understand`（要么进正文，要么改用 `keypoint`）。标题不好取就直接写「理解」。

> 排版配套：框的**上方和下方各留一个空行**；连续两个框之间必须有正文；`$$…$$` 块放进框内时，每一行都要带 `> ` 前缀（`sync_notes.py` 按 `> ` 剥前缀，漏了就会截断公式）。

**数学公式必须交给 MathJax 3，不能让 kramdown 处理**

`_config.yml` 里 **`math_engine: ~`**（显式 null），这是 2026-10-24 修的一个坑：

| 配置 | 结果 |
|---|---|
| `math_engine: mathjax`（kramdown 2.x 默认） | 把 `$$...$$` 转成 **MathJax 2** 的 `<script type="math/tex">` 标签 |
| 站点实际加载 | **MathJax 3**（`tex-chtml.js`），不认那个标签 |
| 症状 | 块级公式原样显示成 `$$...$$` 文本（里面的大于号 `>` 看起来像引用符号残留），或整块消失 |
| 行内 `$...$` | **不受影响** —— kramdown 只认 `$$`，`$...$` 它不管，一直由 MathJax 3 处理，所以一直是好的 |
| 修复后 `math_engine: ~` | `$$...$$` 原样保留在 HTML 里，MathJax 3 按 `displayMath` 渲染并居中 |

已确认安全：全站 84 个单行 `$$...$$` + 19 个三行 `$$` 块中，**没有任何一个**包含会被 Markdown 误判的强调语法（`*word*` / `_word_`），所以关掉 kramdown 数学不会破坏公式里的下划线和星号。

**行内公式的转义规则（2026-10 大修，线上曾报 `Missing or unrecognized delimiter for \left`）**

`sync_notes.py` 的 `_MATH_ESCAPE_RULES` 只作用于**行内 `$...$`**（块级 `$$...$$` 内容原样透传，因为 kramdown 不碰它）。这套规则踩过一轮坑，现在的形态是：

| 字符 | 旧写法（错） | 现在 | 原因 |
|---|---|---|---|
| `\{` `\}` | `\\{` `\\}` | **`\lbrace{}` `\rbrace{}`** | `\\` 是换行，`\left\\{` = `\left` + 换行 → MathJax 报「找不到定界符」 |
| `\|` | `\mid ` | **`\vert`** | `\mid` 不在 MathJax 的定界符表里，`\left\vert` 才是 |
| `\|`（双竖线） | `\Vert` | **`\Vert`** | 同上 |
| `\left|` `\right|` | `\left\vert` | **`\left\vert`**（必要时补 `{}`） | 见下方「命令名连读」 |
| `\big|` `\big\|` | `\big\vert` | **`\big\vert`** `\big\Vert`（必要时补 `{}`） | `\mid` 不是 `\big` 的合法定界符 |
| `\middle|` `\middle\|` | — | **`\middle\vert`** `\middle\Vert`（必要时补 `{}`） | `\middle` 后面也必须是合法定界符 |
| `_` | `\_`（字面下划线） | **`&#95;`，且只在左侧非字母数字时** | `\_` 会让 `p_n` 变成 `p\_n`，`n` 不再是下标；而全量改实体又会让生成物塞满 `&#95;`。只有 `x'_{lj}` 这种左侧是标点的情况才真的触发 Markdown 斜体 |
| `*` | `\*` | **`&#42;`，同样只在需要时** | `\*` 在 LaTeX 里不是合法命令，会直接报错 |
| `<` `>` | `\lt ` `\gt ` | 不变，但**排除 `\left<` / `\right>`** | `\left<` 本身是合法定界符，转成 `\left\lt` 反而非法 |
| `&` | `\&` | **删除该规则** | `&` 在 `bmatrix` / `aligned` 里是对齐符，转成 `\&` 会把矩阵结构弄坏；Markdown 本身不特殊处理 `&` |

> 「必要时补 `{}`」= **只有后面紧跟 ASCII 字母时才补**（`_needs_terminator()`）。
> 后面是空格 / `{` / `(` / `_` / `\` / 非 ASCII 字符时，MathJax 的 `GetCS()` 会自己停下来，
> 命令名不会被连读 —— 这时补 `{}` 反而会改变原有排版
> （比如 `\big\vert_{x=x_0}` 里下标挂载的基元会从 `|` 变成空分组）。

为什么 `&#95;` 能用：kramdown 看到的是 HTML 实体、不认作强调；浏览器渲染时解码回 `_`，MathJax 从 `textContent` 读到的仍是 `_`，下标正常。

### ⚠️ 「命令名连读」——这个坑复发过（2026-10 线上第二次）

**症状**：某一节里连续出现 `Missing or unrecognized delimiter for \left`。
**根因**：MathJax v3 取定界符的代码是

```js
var r = this.GetNext();              // 取一个字符
if (r === "\\") r += this.GetCS();    // 反斜杠 -> 再取一个【控制序列】
if (!this.contains("delimiter", r)) throw MissingOrUnrecognizedDelim;
```

而 `GetCS()` 的正则是 `/^(([a-z]+) ?|...)/i` —— **只吃连续字母**。所以：

```
\left|x_0   ->   \left\vertx_0
```

控制序列被读成 `"vertx"`（一个未定义命令），`contains("delimiter","vertx")` 为假，
`\left` 拿不到定界符 → **整条公式报废**。

注意这里**不是** `\left` 和 `\vert` 之间多了空格，而是 `\vert` 和后面的**字母**粘成了一个
命令名（`\vertx`）。修法是给命令补一个空分组把命令名切断：`\left\vert{}x_0`。
`{}` 是空分组，视觉上完全没有影响。

**两道防线**：

1. **转换规则**：凡是生成多字母定界符命令的地方，一律补 `{}`（见上表）。
2. **兜底校验** `enforce_math_delimiters()`：按 MathJax 的同一套规则
   （`GetDelimiter` + `GetCS` + 合法定界符全集）逐个校验 `\left` / `\right` / `\middle` / `\big`
   后面跟的定界符，不合法就修（`\mid` → `\vert{}`）或者报出来。

> 合法定界符全集来自 MathJax v3 的 `DelimiterMap`：
> `( ) [ ] < > / | .` 以及 `\lt \gt \\ \| \vert \Vert \{ \} \lbrace \rbrace \lbrack \rbrack
> \langle \rangle \lceil \rceil \lfloor \rfloor \uparrow \downarrow \updownarrow
> \Uparrow \Downarrow \Updownarrow \backslash \lmoustache \rmoustache \lgroup \rgroup
> \arrowvert \Arrowvert \bracevert`。
> **`\mid` 不在里面** —— 它只能当关系符用，放在 `\left` 后面一定报错。

**验证方式**（改完这套规则后，站长想验时用这个）：

```powershell
python sync_notes.py --check    # 生成后按 MathJax 的规则校验全站定界符
```

它按 MathJax 的同一套判据（`GetDelimiter` + `GetCS` + 合法定界符全集）扫全站，
不通过就返回非 0 并列出具体位置。

> 校验定界符时别用「肉眼看 `\left` 后面有没有空格」的办法 —— 要按 MathJax 的规则来：
> 控制序列名只由 ASCII 字母组成，`\left\vertx` 里的 `x` 才是问题所在。
> `sync_notes.py` 里的 `enforce_math_delimiters()` / `check_output_math()` 就是照着
> MathJax 的源码写的。

**核心 CSS 结构**

```css
/* 基础：背景用 --callout-bg，缺省回落到 color-mix（保留类型的兜底） */
.callout {
  --callout-color: #086ddd;
  --callout-bg: rgba(8, 109, 221, 0.08);
  border-left: 4px solid var(--callout-color);
  background-color: var(--callout-bg, color-mix(in srgb, var(--callout-color) 8%, transparent));
}

/* 图标：mask 上色，颜色由 currentColor 继承标题色（亮暗自动跟随） */
.callout-title::before {
  content: "";
  display: inline-block;
  width: 1.2em; height: 1.2em;
  margin-right: 0.4em;
  vertical-align: middle;
  background-color: currentColor;
  -webkit-mask-image: var(--callout-icon);
  mask-image: var(--callout-icon);
  -webkit-mask-size: contain;   mask-size: contain;
  -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat;
  -webkit-mask-position: center;  mask-position: center;
}

/* 每个类型 3 行：主色 + 背景 + Base64 图标（24 个类型同一写法） */
.callout[data-callout="theorem"] {
  --callout-color: #1e3a8a;
  --callout-bg: rgba(30, 58, 138, 0.08);
  --callout-icon: url("data:image/svg+xml;base64,PHN2Zy…");
}

/* 暗色：只换主色与背景，Base64 不重复 */
@media (prefers-color-scheme: dark) {
  .callout[data-callout="theorem"] { --callout-color: #60a5fa; --callout-bg: rgba(96, 165, 250, 0.15); }
  .callout[data-callout="note"]    { --callout-color: #027aff; --callout-bg: rgba(2, 122, 255, 0.15); }
}
/* 站点支持手动切主题，这两套不能省（否则手动切换时颜色串掉） */
html[data-theme="dark"] .callout[data-callout="theorem"] { --callout-color: #60a5fa; --callout-bg: rgba(96, 165, 250, 0.15); }
html[data-theme="light"] .callout[data-callout="theorem"] { --callout-color: #1e3a8a; --callout-bg: rgba(30, 58, 138, 0.08); }
```

**图标来源（全部取自 TenCircle10 的 `data.json`，本地 `_icon-src/` 有缓存）**

| 图标库 | 数量 | 类型 → 图标 |
|---|---|---|
| Lucide | 17 | `theorem`→function-square · `conclusion`→badge-check · `corollary`→corner-down-right · `context`→map-pin · `idea`→lightbulb · `abstract`→clipboard-list · `danger`→zap · `example`→list · `failure`→x · `info`→info · `note`→pencil · `question`→help-circle · `quote`→quote · `success`→check · `tip`→flame · `todo`→check-circle-2 · `warning`→alert-triangle |
| Material（rounded / weight 300） | 2 | `definition`→book_ribbon · `motivation`→explore |
| Tabler（outline） | 4 | `lemma`→puzzle · `formula`→math-function · `seealso`→zoom-scan · `keypoint`→target-arrow |
| Octicons | 1 | `understand`→sparkles-fill |

> 取源规则：`material` 必须按 `icon.style` 选变体（本库是 `rounded`，不是 `outlined`），`tabler-outline` 取 `icons/outline/`，
> `octicons` 取 24px 版。转换脚本见 `_icon-src/README.md` 里的清理流程，**只清 `<svg>` 开标签的 class/width/height**，内部 `<rect>`/`<circle>` 的尺寸必须保留。

**图标源包本地缓存**

四个图标包已解压到项目根目录 `_icon-src/`（共 38,972 个 SVG，约 74 MB）：

```
_icon-src/
├── README.md          # 来源、版本、取用方法
├── lucide/            # package/icons/*.svg
├── tabler/            # package/icons/outline/*.svg
├── octicons/          # package/build/svg/*-24.svg
└── material/          # package/outlined/*.svg
```

**已在 `.gitignore` 里忽略，不会推到 GitHub**。以后换图标直接从本地取，不用重新下载：

```powershell
$raw = [System.IO.File]::ReadAllText('_icon-src/lucide/icons/badge-check.svg')
$s = [regex]::Replace($raw, '<!--[\s\S]*?-->', '')   # 去 license 注释

# 【关键】只清理 <svg ...> 开标签上的 class / width / height。
# 绝不能无差别删掉所有 width="..."：那样会让 <rect width="18" height="18"> 失去尺寸，
# 方框渲染不出来 —— 这正是 theorem 的 "function-square" 只剩一个 f 的原因（2026-10 踩过）。
$s = [regex]::Replace($s, '<svg\b[^>]*>', {
  param($m)
  $tag = $m.Value
  $tag = [regex]::Replace($tag, '\s+(class|width|height)="[^"]*"', '')
  return [regex]::Replace($tag, '\s+', ' ')
})

$s = [regex]::Replace($s, '\s+', ' ')
$s = [regex]::Replace($s, '>\s+<', '><').Trim()
[Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes($s))
```

> ⚠️ 不要直接用原始的 base64 —— Lucide 的 SVG 开头带 `<!-- @license lucide-static ... -->` 注释，
> 虽然浏览器多数能容忍，但不规范且白白增大体积。现有 CSS 里 **24 个图标已全部清理干净**（无一例外，全部走 mask）。
>
> ⚠️ **清理后务必检查**：凡是内部含 `<rect>` / `<circle>` / `<ellipse>` 的图标，
> 这些子元素必须保留自己的 `width` / `height` / `r`。可以用一行验证：
> `$s -match '<rect[^>]*width='`，为 False 就说明尺寸被误删了。

> ⚠️ **踩过的坑（2026-10-24）**：`markdown="block"` **只能加在内层 `<div class="callout-content">` 上，
> 绝不能加在 `<details>` 上**。加在 `<details>` 上时，kramdown 会把整个 details 的内容按块级 Markdown 解析，
> 而 `<summary>` 不在它认识的块级 HTML 标签列表里，于是 `<summary>` / `</div>` / `</details>` 全部被当作
> 普通文本输出 —— 表现为**标签直接暴露在页面上、`<details>` 无法闭合、后面的 callout 全部被吞进前一个
> （左侧边框看起来"一级套一级"）**。
>
> 同理 **不要开 `parse_block_html: true`**：它会让所有 HTML 块内部都按 Markdown 解析，放大这个问题。
> `markdown="block"` 是独立机制，不需要 `parse_block_html` 也能生效。
**必须记住的四件事**

1. `_config.yml` 里**不要开** `parse_block_html`（开了会让 `<summary>` 等标签暴露成文本）；Markdown 解析靠 `<div class="callout-content" markdown="block">` 自身
2. `data-callout` 的值必须和 `callout-for-web.md` 的 v4 类型表**完全一致**（含大小写）；`keypoint` 是单类名，旧写法 `key point` 有兼容规则但已不推荐
3. `sync_notes.py` 的 callout 正则允许**内部空格**（`[!key point]` 能解析），但生成 `class` 时会带空格 → 只影响 `.callout` 的类名，CSS 靠 `data-callout` 匹配，所以不报错
4. **手改 `data.json` 后必须重算 `calloutStudioSync.fingerprint`**，否则插件加载时直接抛 `Settings sync envelope does not match its content`。

**`data.json` 是带完整性信封的，不能只改内容**

```jsonc
"calloutStudioSync": {
  "version": 2,
  "stamps": { "[\"callouts\"]": [30, "<uuid>"], … },   // 每个 JSON 路径的写入次数，别动
  "fingerprint": "d7dd274c30d1c513"                    // = oa(JSON.stringify(sortKeys({body, stamps})))
}
```

算法（逆自 `main.js`）：`body` = 去掉 `calloutStudioSync` 的整份数据 → 递归按键名排序（`t < n ? -1 : 1`）→ `JSON.stringify`（无空格、不转义非 ASCII）→ 与 `stamps` 一起再做**双 FNV-1a**（初值 `2166136261` / `2654435769`，乘子 `16777619` / `2246822507`，第二个每步右移 13 位异或），输出两个 32 位十六进制拼接。

改完用同一算法重算写回即可；**stamps 不要动**（指纹校验只要求 body+stamps 与 fingerprint 自洽）。

> ⚠️ **只维护 `D:\szy\szy obsidian仓库\TenCircle10`**：`PaperBell` 库已弃用（里面的 callout-studio 配置不再生效，改它没有意义）。
> ⚠️ 改之前**先退出 Obsidian**：插件把设置缓存在内存里，下次保存会把磁盘上的修改覆盖回去。

**回滚方式**

```bash
# CSS 回到 v3（全 mask 方案）：
git show c88626c^:assets/css/obsidian-callouts.css > assets/css/obsidian-callouts.css
# 或旧版 Font Awesome 实现（更早）：
assets/css/obsidian-callouts.css.bak
# data.json：手改前的备份在 %TEMP%\callout-studio-data-*.json.bak
```

### 4.6 目录侧边栏（Tocbot）交互规范

**相关文件**：`_layouts/note.html`（HTML + JS）、`assets/css/notes.css`（样式）
**依赖**：Tocbot 4.18.2（cdnjs CDN，`tocbot.css` + `tocbot.min.js`）
**只作用于笔记页**，主页不加载。

#### 结构

```html
<button class="toc-mobile-btn" id="toc-mobile-btn">…</button>   <!-- ≤900px 才显示 -->
<div class="toc-overlay" id="toc-overlay"></div>                <!-- ≤900px 才显示 -->

<div class="note-container">          <!-- flex：目录 + 正文 -->
  <aside class="toc-sidebar" id="toc-sidebar">
    <div class="toc-title">目录</div>
    <div class="js-toc toc-list"></div>   <!-- Tocbot 往这里写 <ul> -->
  </aside>
  <main class="note-main">{{ content }} + Giscus</main>
</div>
```

#### 按页面关闭（`toc: false`）

少数阅读页在 front matter 写 `toc: false`：`note.html` 整块不渲染移动端
按钮 / 遮罩 / 侧栏，Tocbot 的 CSS 与 JS 也不加载，`.note-container` 自动加
`.no-toc`（收窄到 900px 并居中，正文仍按 860 收口）。

**题库页不走这条路**：它是独立 html（`layout: null`），压根没有 `note.html` 参与，
自然没有目录；front matter 里再写 `toc:` / `nav:` / `math:` 都是无效字段。

不写这个开关时只能靠标题上的 `no-toc` 类逐个排除，因为 **Tocbot 扫的是
`.note-main` 里所有 h2/h3，包括 `hidden` 的弹层**——题库介绍层就把「关于这个
题库 / 怎么用」混进过目录（看起来像目录里长出两行正文标题）。应用页一律用
页面级开关关掉，别指望给每个标题打标记。

#### 八条硬性规范

| # | 规范 | 实现位置 | 具体做法 |
|---|---|---|---|
| 1 | **单行截断**，防止长标题撑爆布局 | `notes.css` `.toc-link` | `white-space: nowrap` + `overflow: hidden` + `text-overflow: ellipsis`，并同时作用于 `.toc-text` / `> span`（Tocbot 把标题包在 span 里）；`.toc-number` 不参与截断 |
| 2 | **手机端打开抽屉时锁定 body 滚动** | `note.html` `setOpen()` | `document.body.style.overflow = open ? "hidden" : ""`；否则手指滑动会穿透到正文 |
| 3 | **长目录必须内部滚动** | `.toc-sidebar` | 桌面 `max-height: calc(100vh - 110px)` + `overflow-y: auto`；移动端 `height: 100vh` + `overflow-y: auto` |
| 3b | **高亮项自动跟随** | `note.html` `followActive()` | 监听 `scroll`（passive）→ `requestAnimationFrame` 合并 → 当前项跑出可视区（上下各留 40px）时才 `sidebar.scrollTo({ behavior: window.siteScrollBehavior() })`；抽屉打开后等 `.toc-sidebar` 的 `transitionend`（只认 `propertyName === "transform"`，`transitioncancel` 清监听）再定位一次，不把 CSS 时长硬编码进 JS；减少动效或 computed `transitionDuration === 0` 时不会触发事件，直接定位。`siteScrollBehavior()` 在 `<body>` 开头的 helper 里定义：用户开启「减少动态效果」时返回 `instant`，否则 `smooth`，避免 JS 覆盖 `notes.css` 里 `@media (prefers-reduced-motion)` 的降级 |
| 4 | **目录为空时自动隐藏侧边栏** | `note.html` `hideSidebarIfEmpty()` | 初始化后统计 `.js-toc a.toc-link` 数量，为 0 时给 `#toc-sidebar` 和 `#toc-mobile-btn` 加 `.is-empty`；CSS 里 `.is-empty { display: none }` |
| 5 | **悬停提示补全完整标题**（弥补单行截断的信息损失） | `note.html` `tocbot.init({ onCreate })` | 目录 DOM 生成后遍历 `.js-toc a.toc-link`，取内部 `.toc-text` 的 `textContent`，折叠连续空白后写入该 `<a>` 的 `title` 属性。**不超长的标题也照加** —— 行为统一，浏览器只在真被截断时才弹出提示 |
| 6 | **移动端长标题折行显示**（移动端无 hover，用物理空间换信息） | `notes.css` `@media (max-width: 900px)` | 在 900px 断点内取消 `.toc-link` / `.toc-text` 的 `nowrap` 与 `ellipsis`：`white-space: normal !important` + `text-overflow: clip !important` + `overflow: visible !important`，`line-height: 1.4`，并给每条加 `margin-bottom: 2px` 防止两行条目贴身；`.toc-text` 改成 `display: inline` 让它随容器折行 |
| 7 | **Callout 展开/收起必须用事件委托** | `note.html` 底部 `<script>` | 只用**一个** `document.addEventListener("click", …)` + `e.target.closest("summary.callout-title")` 统一接管全站 Callout 动画，**不再遍历每个 `<summary>` 单独绑定**。67 个 callout 也只占 1 个监听器，且对后续动态插入的内容同样生效。动画状态用 `WeakMap` 存「当前动画 + 目标开合状态」，连点时先读中间态再 `cancel()` 旧动画让新动画接管，**不要用 `dataset.animating` 布尔锁**（会吞点击）；方向取上一条记录的反，不能看 `details.open`（收起动画期间仍为 `true`）。高度动画走 `grid-template-rows: 0fr → 1fr`：首次点击给 `.callout-content` 惰性包一层 `.callout-grid`，内层 `min-height:0 + overflow:hidden`；老内核不支持 fr 插值则直接切换，宁可无动画也不跳。标题里如果有 `<a>`，则**放行让链接正常跳转**（`preventDefault` 在 `document` 上会连链接跳转一起拦掉），退回原生折叠 |

> 规范 1 / 5 / 6 是一组，分别覆盖三种场景：
> - **1** 桌面单行截断 → 长标题不会撑爆 250px 侧边栏
> - **5** 桌面 `title` 提示 → 悬停能看到被截断的全文
> - **6** 移动端折行 → 手机没有 hover，`title` 无效，只能靠多行物理空间保证信息完整
>
> 移动端抽屉宽 280px，标题折两行基本够用；如果某条标题极长（超过 3 行），抽屉本身 `overflow-y: auto` 会兜住，不会顶出屏幕。

#### 断点与布局

| 视口 | 布局 |
|---|---|
| > 900px（桌面） | `.note-container` 为 flex，目录 `flex: 0 0 250px` + `position: sticky; top: 90px`；正文 `flex: 1 1 auto` + `min-width: 0`；目录背景透明 |
| ≤ 900px（移动） | `.note-container` 变 `display: block`；目录变右侧抽屉 `position: fixed; right: 0; width: 280px; height: 100vh; transform: translateX(100%)`，`.is-open` 时 `translateX(0)`；遮罩 `rgba(0,0,0,0.5)`；悬浮按钮 `fixed; bottom: 80px; right: 20px; 48×48 圆形` |

**`min-width: 0` 是必须的**：`.note-main` 作为 flex 子项，不加这一条的话，长公式（`$$...$$`）或长代码块会把 flex 容器撑破——这是 flexbox 的经典坑。

#### Tocbot 初始化参数

```js
tocbot.init({
  tocSelector: ".js-toc",
  contentSelector: ".note-main",
  headingSelector: "h2, h3",           // 只扫 h2/h3，h1 是页面主标题不进目录
  hasInnerContainers: true,
  scrollSmooth: true,
  scrollSmoothDuration: 400,
  scrollSmoothOffset: -80,             // 避开 sticky 顶部导航栏
  headingsOffset: 80,
  ignoreSelector: ".giscus, .giscus-container, .no-toc"
});
```

#### Tocbot 默认样式覆盖要点

| Tocbot 默认 | 本站覆盖 |
|---|---|
| `.toc-link::before` 画浅灰竖线 | 关掉（`transparent` + `width: 0`），改用 `.toc-link` 的 `border-left: 2px solid transparent`，`.is-active-link` 时变主题色 |
| `.toc-link` 颜色（灰蓝） | 亮色 `#555` / 暗色 `#c3c6cc`；hover 与 active 用主题蓝 `#086ddd`（暗色 `rgb(62,183,240)`） |
| `.is-active-link::before` 默认绿 | 同上，改为主题色边框 |

暗色说明：所有 `.toc-*` 规则都同时写了 `html[data-theme="dark"]`、`@media (prefers-color-scheme: dark)`（配合 `html:not([data-theme="light"])`）、`html[data-theme="light"]` 三套，和站内其他组件保持一致。

#### 与 MathJax / Giscus 的边界

| 风险 | 处理 |
|---|---|
| Tocbot 扫到 MathJax 生成的 `mjx-container` | `headingSelector: "h2, h3"` 只匹配标题元素 |
| 把 Giscus 里的标题也收进目录 | `ignoreSelector` 显式排除 + Giscus 在 iframe 内，本身不可见 |
| `scroll-margin-top: 88px` 与 `scrollSmoothOffset: -80` 冲突 | 不冲突：前者给浏览器原生锚点用，后者是 Tocbot 自己算滚动位置 |

#### 移动端交互补充

- 点目录链接后**自动关闭抽屉**（仅 ≤900px）
- **Esc** 关闭抽屉
- 窗口从窄变宽（> 900px）时自动清理 `is-open` 状态，避免残留

### 4.7 Mermaid 图表

源笔记里照常写 ` ```mermaid ` 代码块，Obsidian 和网站都能看。链路分两段：

| 阶段 | 谁做 | 产物 |
|---|---|---|
| 构建时 | `sync_notes.py` 的「代码块保护」+ `prepare_mermaid()` | `<div class="mermaid">…源码…</div>`（源码基本不动，`%%` 注释、`<-->`、`-.->` 都原样；唯一会改的是块内的 Obsidian 双链，见下） |
| 浏览器 | `_includes/mermaid.html` | 按需加载 `mermaid@11.17.2`，渲染成内联 `<svg>`，节点带 `data-processed="true"` |

**mermaid 里的 Obsidian 双链**

`[ ] ( ) { } |` 在 mermaid 里全是结构性字符，`[[笔记|别名]]` 原样丢进去会被读成
「节点 ID + subroutine 形状 + 一段非法尾巴」，整张图 parse error。而 mermaid 块在
「代码块保护」阶段就整块抽走了，wikilink 转换根本碰不到它 —— 所以
`prepare_mermaid()` 在还原之前单独处理：

| 源写法 | 产物 |
|---|---|
| `B[[笔记#^块ID\|别名]]`（节点整体就是双链） | `B["别名"]` + `click B "/notes/<slug>/#块ID"` |
| `B["[[笔记\|别名]]"]`（引号标签） | `B["别名"]` + `click B "/notes/<slug>/"` |
| `A -->\|[[笔记\|别名]]\| B`（边标签） | `A -->\|别名\| B`（拿不到节点 ID，只留文字） |
| `C[[Some Text]]`（mermaid 自己的 subroutine 形状） | 原样保留 |
| `A[![[图.png\|300]]]` | `A[图.png]`（`\|300` 是宽度，不是别名） |

判断依据：`[[...]]` 里带 `|` 或 `#`，或者方括号里正好是一篇存在的笔记，才认定是双链；
否则当 subroutine 形状放过 —— `B[[Some Text]]` 本来就是合法 mermaid，不能一律改写。

其余约定：

- 目标笔记不在 `origin/` 里时**不生成 click**（拼一个 `/notes/中文原名/` 只会是死链），只留文字并打 `[warn]`
- 同页引用 `[[#^块ID]]` 也只留文字 —— 图上跳自己没有意义
- 非 `flowchart` / `graph` 的图（`sequenceDiagram`、`stateDiagram`…）没有 `ID[...]` 这种形状，只做文字替换，绝不猜节点
- 手写的 `click` 优先，同一节点不重复下发；生成的 `click` 一律追加在图末尾（写在子图内部会指到错的节点）
- 标签文字里的 `|` `"` `[` `]` 换成全角，避免刚替换完又撞上结构字符
- `sync_notes.py --check` 会扫全站 mermaid 块：残留 `[[...]]`、`click` 指向未定义节点都算失败

**几个刻意的决定**

| 决定 | 原因 |
|---|---|
| **动态注入 `<script>`，不是直接 `<script src>`** | `mermaid.min.js` 有 3.5 MB，全站只有两篇笔记带图，不该让其余页面白白下载 |
| **`securityLevel: "strict"`（默认值），不放宽** | 节点标签里的 `<br/>` 靠 `run()` 的 `splitBreaks` 切成多行、`<-->` 靠内部 `entityDecode()` 还原（浏览器序列化 `innerHTML` 时会把 `<` `>` 转成 `&lt;` `&gt;`）。两条都不需要 `loose` |
| **主题切换时整张重画** | mermaid 把颜色内联进 SVG，改 CSS 变量或加 `filter` 都不干净。切换前把 `innerHTML` 存进 `data-mermaid-src`，重画时还原并删掉 `data-processed`（`run()` 见到这个属性就跳过） |
| **重画时锁高度 + 排队补画** | `reset()` 换回源码会瞬间塌高度并闪一帧源码文本。重画前给已渲染节点写 inline `min-height` 并加 `.is-redrawing`（`notes.css` 里 `visibility: hidden`，不能用 `display:none`，否则量不到 SVG），`run()` 结束（含失败）统一释放；`getBoundingClientRect()` 只在切主题时读一次，不进滚动帧。连续切主题用 `queued` 合并补画一次，既不丢最后一次切换、也不并发重画 |
| **备份 `innerHTML` 而不是 `textContent`** | 节点标签里的 `<br/>` 在 HTML 里是真的 `<br>` 元素，`textContent` 会把它当空文本丢掉，重画后换行就没了 |
| **页面加载遮罩也等 mermaid** | 否则会先闪一下未渲染的源码。`window.__mermaidReady` 在 `mermaid.html` 里同步建好，`note.html` 底部用 `Promise.all` 等「公式 + 图表」都完成才揭开正文 |

**兜底**

- 库加载失败（CDN 挂了 / 离线）：`script.onerror` 里放行遮罩，`.mermaid` 保留源码，CSS 用等宽字体 + 浅灰底把它显示成「代码块」，至少能读
- 库加载或渲染超过 8s：`setTimeout` 强制放行，正文不会永久白屏
- 单张图语法错误：mermaid 会把错误信息画进那个节点，`run()` 的 `.catch` 只记 `console.error`，不影响同页其它图

**样式**（`assets/css/notes.css` 末尾）：`.mermaid` 居中 + `overflow-x: auto` 兜底；`.mermaid:not([data-processed="true"])` 是「未渲染源码」的等宽字体外观，暗色三套选择器与站内其它组件一致。三份 CSS（`notes.css` / `publications.css` / `publications-no-dark-mode.css`）末尾都有 `@media (prefers-reduced-motion: reduce)`：停掉三球 loader 的无限动画、关掉抽屉 / 遮罩 / 悬浮球的过渡；`notes.css` 那段必须放在文件末尾，才能压过后面 `@media (max-width: 900px)` 里的抽屉规则。

### 4.8 论文摘要折叠（`.hidden`）与剩余动效约定

`.hidden` 目前是**预留样式**：`_includes/publications.md`、
`_data/publications.yml` 里都没有摘要折叠块，也没有切换 `.open` 的脚本，
所以这轮改造属于技术债清理，不影响任何现有页面。

- 两个主页 CSS（`publications.css` / `publications-no-dark-mode.css`，
  **后者后加载会覆盖前者**）必须同步：`.hidden` 用 `display: grid` +
  `grid-template-rows: 0fr → 1fr`，`.open` 时切到 `1fr`；transition 只声明
  `grid-template-rows` 与 `border-color`，不再用 `max-height: 0 → 100em`。
- **契约**：`grid-template-rows` 作用在容器的直接子元素上，所以折叠内容必须
  放在唯一的 `.hidden-inner` 里，内层 `min-height: 0 + overflow: hidden`
  （否则 auto 最小尺寸会把 `0fr` 顶开，与 Callout 的 `.callout-grid` 同理）。
  将来若在模板里启用折叠，记得包这一层；`.hidden p` / `.hidden pre` 是后代
  选择器，包了之后仍然生效。**本批不改任何模板或 include，
  `_includes/publications.md` 里不预埋 HTML、也不留注释**；该依赖约定只
  记录在本节，启用折叠时按此实现。
- 过渡时长统一 `0.25s var(--ease-out)`：本批把 `.hidden` 与按钮 / 标签 hover
  里残留的 `0.15s`（含 `.15s` 写法）一并清掉，全站生效样式不再有 `0.15s`
  这一历史遗留档位。`html_source_file/` 是原始主题快照，不参与 Jekyll 构建，
  保持原样。
- **曲线分两类，别再「统一」回一条**：`--ease-out`
  （`cubic-bezier(0.23, 1, 0.32, 1)`）只给 hover / 颜色 / 小缩放等反馈类动效；
  它的 85% 位移集中在前 20% 时间，套在高度展开上就是「啪一下弹开 + 后大半程
  空转」。`_layouts/note.html` 的 Callout 属于大位移，改用字面量
  2026-12-22 又改为字面量 `cubic-bezier(0.25, 0.1, 0.25, 1)`（CSS ease）、
  时长 `220ms`：标准 ease-in-out `cubic-bezier(0.4, 0, 0.2, 1)` 两头慢、中间冲，
  250ms 下观感「顿一下 → 蹿 → 顿一下」；ease 起步即有速度、收尾平顺。`.hidden`
  是预留死代码，将来启用时同样用这条曲线。
- **视觉与性能兼顾**：高度展开必须改变文档流占高才能推动下方正文，因此不能
  只用 `transform` 合成层动画（下方会瞬间跳位）；在 `grid-template-rows` 逐帧
  重排的前提下，靠两点把开销压到最低：`.callout-grid > .callout-content` 加
  `contain: layout paint`，把重排隔离在 callout 内部，MathJax 内容不牵动整页；
  只裁切高度、不叠 opacity（半透明时逐帧重排会发糊、掉帧），也不加
  `will-change`（`grid-template-rows` 不可提升合成层，动画开始时才设也来不及）。
- Callout 只动画 `grid-template-rows`；`details.open = true` 与 `animate()` 之间
  不读任何布局，避免露出一帧全高；反向点击时现场用 `inner.scrollHeight` 换算
  fr 起点，不缓存会过期的完整高度。
- 两份 CSS 末尾的 `@media (prefers-reduced-motion: reduce)` 把 `.hidden` 的
  过渡也关掉，减少动效时直接开合。
- 不为老内核加 `@supports` 能力探测：不支持 `fr` 行插值的内核会瞬间开合
  （无动画、内容仍完整可见）；`.hidden` 是预留死代码，这个退化可以接受。
- `_sass` 里 `.icon-button span` 的 hover 从「四个布局属性过渡」改成固定尺寸
  + `transform: scale(0 → 1)`；`.icon-button` 全站没有使用，属主题死代码，
  改动零页面影响。
- 全站除 loader 的三球动画外，已无 `max-height` / `height` 过渡残留
  （`notes.css` 里的 `max-height: calc(...)`、各处固定 `height` 都是静态尺寸，
  不参与动画）。

### 4.9 站内跳转的「返回」（sessionStorage 栈）

`_includes/back-nav.html`：`note.html` 与 `homepage.html` 都引入，但按钮只在
笔记页导航栏渲染（`.note-back-btn`，默认 `hidden`）。

- **栈**：`sessionStorage.siteBackStack` 是 `{ from, to, y }` 数组，上限 20 条；
  `from` / `to` 只存 `pathname + search`（不含 hash），`y` 是点击时的 `scrollY`。
- **压栈**：在 `document` 的 **capture 阶段**监听 click，只记录同源、左键、
  无修饰键、非 `_blank` / `download` 的链接；`href="#"` 之类的占位直接跳过。
  **不 `preventDefault`**，跳转行为完全不变。连续点同一个目标时覆盖栈顶，
  不堆重复项。
- **入口与显隐**：`.note-back-btn` 默认 `hidden`，**只有站内跳转产生记录后才出现**；
  返回一次 pop 掉当前记录，栈空即隐藏。不跳转、直接打开或刷新页面时不会看到它，
  也不做 `history.back()` 兜底。
- **消费**：`from` 等于当前页 → 页内锚点（目录 / 脚注 / 引用）返回，直接
  `scrollTo` 回原位，不重新加载；否则跳回 `from`，并把目标 `y` 写进
  `siteBackRestore`，来源页加载后恢复。
- **多层返回（有意为之，别当 bug 改掉）**：栈是后进先出，A→B→C 时点「返回」
  先回 B、再回 A，**一次只退一层**；每次退完重新判断显隐，栈空按钮才消失。
  页内锚点与跨页跳转共用同一个栈，可以混合着逐层退。浏览器前进不记录，
  用前进回到某页时按钮不会出现。
- **恢复位置**：`load` 时定位一次，再用两帧 `requestAnimationFrame` 校正
  （MathJax 排版、图片加载都会改变页面高度，第一帧算出的滚动上限可能不完整）。
  旧内核没有 rAF 时跳过，**不写 `setTimeout` 轮询**。
- **浏览器后退**：页面初始化时若栈顶的 `from` 就是当前页、且 `from ≠ to`，
  说明这条记录已经被浏览器后退消费，直接弹掉 —— 否则「返回」按钮又会把人
  送回刚离开的页面。
- **首页只记录、不渲染按钮**：从首页点进笔记，笔记页的「返回」能落回首页
  原来的滚动位置；首页本身不出现多余按钮。

### 4.10 题库页面（`/mechanical-engineering-question-bank/`）与复用范式

> **2026-12-19 外壳统一**：题库页已套用新主页外壳（左侧栏导航、绿色主题变量、
> 顶部公告位），与反馈页 / 机械课件页一致；刷题功能与 `quiz.css` 业务样式未动。
> 实现要点：从 `feedback/index.html` 复制 `:root` 变量 + 侧栏 CSS + 侧栏 HTML +
> 菜单 JS；外层用 `<div class="main">` 包住原有 `<main class="quiz-page">`
> （**不要**再套一层 `<main>`，原页自带一对）；侧栏主题按钮用 `data-theme-toggle`
> 让题库页已有的绑定逻辑接管，不另写主题 JS；`data-scheme` 双写补上。
> **2026-12-20 修复**：初版把外壳 HTML/CSS 插进了一个未闭合的 HTML 注释里
> （第 74 行 `<!--` 一直到第 413 行才 `-->`），导致侧栏与绿色变量整体被注释吞掉、
> 页面仍显示旧蓝色样式，且公告脚本被截断、页面底部露出 `... DOMContentLoaded 会兜住。 -->`。
> 修复后按 `<head>`（CSS links → 外壳 `<style>`）→ `<body>`（侧栏 → `.main` →
> 公告 → `<main class="quiz-page">` → `</main>` → 关闭 div → 脚本）顺序重排，
> 并把侧栏头像改为绝对路径 `/assets/img/szy.jpg`（二级路径下相对路径会 404）。
> 改这类外壳时务必检查注释配对与标签闭合，不要凭视觉片段插入。
> 顶部 `engine-notice` 公告位可关闭、状态存 `localStorage`，当前文案为「题库更新」——
> 改文案只改这一处，键名 `quizEngineNoticeDismissed_v2` 决定旧公告是否重现（本次从 v1 升到 v2，让已关过旧公告的人也能看到）。

> **2026-12-20 撤销主页外壳 + 配色统一（szy 定规矩）**：上面 12-19 把主页侧栏
> 整套复制到题库页的做法是错的（题库不是博客页，且侧栏里的 `.theme-toggle`
> 与 `notes.css` 冲突，被撑成浮在顶部的横幅按钮）。现已从刷题页与 `/feedback/`
> 删除主页侧栏、菜单、每日一言与今日访客，恢复为独立题库界面：正文由
> `quiz.css` 的 `.quiz-page` 居中到 860px（与新站正文同宽），反馈页
> `#feedback-app` 同宽居中。配色按钮做成与明暗同款的 30px 圆形小按钮
> （`.theme-toggle.theme-toggle--mini` + `data-palette-toggle` + Lucide `palette` 线性图标），
> 刷题页放在题库首页设置行与刷题工具栏各一个，反馈页放在页头「← 返回题库」旁；
> **绝不用横幅**。两页共享 `localStorage.quizPalette`，首屏由 `<head>` 内联脚本先设
> `html[data-palette]` 防闪色；配色 CSS 只放一份在 `assets/quiz/quiz.css` 末尾
> （两页 `?v=20261220a`），业务默认色板也已从旧蓝 `#0b63c5` 对齐到新站绿
> `#2f855a` / 暗色 `#68d391`，公告跟随 `--accent` / `--soft`。
> **2026-12-20 选项文字（szy 定）**：选项与选项标签（A./对./错.）文字固定黑色黑体，
> 不随绿/蓝配色、选中态、正确/错误态变色；选中与判分只用边框和淡底表达。
> 暗色模式仅为可读性反白，与配色无关。实现只在 `quiz.css` 的 `.quiz-option` /
> `.quiz-option-label`。
> **2026-12-24 选项排布（szy 定）**：选项数 ≥4 且每项无配图、文字 ≤12 字时启用
> `quiz-options--grid`（`grid-template-columns: repeat(2, minmax(0, 1fr))`），一行两个，
> 避免短选项列表把题卡撑长；长文本或带图选项仍单列。判定函数 `optionsGridClass()`，
> 刷题卡、搜索预览、回看层三处共用。
> **2026-12-26 选项顺序（szy 定）**：未开启「打乱选项顺序」时，带 `(1)/(2)/(3)/(4)`
> 或纯数值序列的选项按升序排（`0.5/1/2/3/4` 这类数值项同样按数值升序），
> 「都不正确 / 都正确 / 都不合理 / 都合理 / 都不合适 / 都合适 / 全部都是…」等
> 总结性选项固定在最后。规则落在 `questions.js` 数据层（共重排 253 题），
> 重排时选项对象连 `label` 一起移动并同步重建 `answerLetters`，判分等价；
> 图文混排（`imgs` 非空）与 label 非连续 `a..N` 的题一律不动。新题入库须遵循同一口径。
> **红线：题库改动绝对不允许影响博客**（除非明确要求或先询问）；博客与机械课件页
> 都不引 `quiz.css`、也不设 `data-palette`，机械课件 11 个子页与博客笔记共用
> `layouts/_default/single.html`，因此不在题库配色范围内。

> **2026-12-23 分组刷题 + 进度条 + 非常用需求折叠（当日重做交互）**：固定每组 50 题
> （`GROUP_SIZE = 50`），1033 题分成 21 组；首页「按组刷题」给出 21 个组号按钮，
> 点选即做该组，上次所在组高亮（`localStorage.quizLastGroup`）。另提供「随机抽题 · 50 道」
> 与三套预设模板（标准 50：选择 30 / 判断 15 / 数值填空 5；选择为主；均衡覆盖），
> 选中模板一键抽题，复用 `buildPaperPool` 按题型配额随机抽（参数仍走 `paper` + `seed`
> 写进 URL，刷新可恢复同一组）；「自定义组卷」保留给需要自己配题型的人。
> 工具栏下方吸顶进度条显示「第 X / 21 组 · 本组 a / n 题」或「随机 50 题 · 第 a / n 题」、
> 进度条与「换组」按钮。组号由当前绝对题号 `Math.floor(pos / GROUP_SIZE)` 推导
> （`syncGroupToPos`），断点恢复 / URL 直达 / 答题卡跳转都不会落错组。
> **组末点「下一题」不再卡住**：弹出 `#quiz-group-finish` 询问「进入下一组 / 回到首页」
> （随机组为「再抽一组 / 回到首页」；第 21 组做完给「随机抽 50 题 / 回到首页」），
> 弹层期间屏蔽翻题快捷键，Esc 可关闭。自动下一题（`autoNext`）走到组末同样触发询问。
> 底栏题号改为组内题号，ID 拆到独立 `.quiz-dock-id`，≤560px 隐藏以免折行。
> 工具栏低频功能（明暗、配色、计时、自动下一题、打乱选项、沉浸）收进
> `#quiz-more-toggle` / `#quiz-more-panel` 折叠面板，常驻只留模式切换、答题卡、更多、交卷，
> 移动端工具栏由三行压到一行。改动仅限题库页、`assets/quiz/app.js` / `quiz.css`，博客零改动。

> **2026-12-23 沉浸外提 + 模拟考试 + 隐性标签分层抽样**：
> - 「⛶ 沉浸」从 `#quiz-more-panel` 提到工具栏右侧常驻，触手可及；沉浸模式判分或主动
>   看答案不再弹 `openReveal` 浮层，答案与详解统一附在题卡下方（与普通模式一致）。
> - 新增「模拟考试」：默认 120 分钟 / 70 题，左上角常驻 `#quiz-exam-clock` 倒计时
>   （沉浸模式下也可见，剩 ≤10 分钟变警示色，到 0 自动交卷）；首页「调整抽样」可改
>   题量（10–200）、时长（10–240 分钟）与抽样方式（均匀分层 / 按预设模板 / 纯随机）。
>   参数经 `exam=total,minutes,mode,templateKey` + `seed` 写进 URL，截止时间存
>   `localStorage` 的 `ExamDeadline`，刷新恢复同一套卷与剩余时间，不能靠回首页躲倒计时。
> - **隐性标签**（不显示在界面，只用于分层抽样）：`hiddenTag(q)` 按题干 + 选项文本
>   互斥划为 7 类——`section`（剖视/断面）、`left-view`、`front-view`、`top-view`、
>   `line`（补画/线段/粗实线）、`dimension`（尺寸/标注）、`other`；全库 1033 题分布为
>   113 / 149 / 65 / 44 / 46 / 183 / 433（2026-12-24 新增 28 道延河课堂题）。`buildExamPool()` 默认按标签等额分层、
>   层内按题型轮转（`pickBalanced`），再整体洗牌，保证视图、剖视、补线、尺寸均匀覆盖；
>   考试 70 题不按 50 切组，组末点「下一题」弹询问「交卷 / 返回检查」。

> **2026-12-24 全量审查与抽题优化**（参考 Anki/FSRS、考试酷、练题狗等组卷与错题闭环）：
> - **缓存指纹**：实际页与 `/feedback/` 的 `quiz.css`、`app.js` 同步升到 `?v=20261224`，
>   首页静态题数占位同步 1033。改引擎/CSS 后必须升版本号，否则强缓存下新逻辑不生效。
> - **候选集过滤**：`GRADABLE_QS = QS.filter(isAutoGradable)`，自动组卷、模拟考试、
>   综合训练、题型专练只从可判分题抽取（当前 1022 / 1033 题），避免无答案题占题量不计分；
>   普通筛选刷题仍能看到无答案题并带「不支持自动判分」徽章。
> - **加权抽题**：`weightedShuffle()` 按 `Math.random() ** (1 / weight)` 排序，
>   权重 = 1 + 未做过 0.35 + 错题 0.6，近 3 次答卷（`RECENT_WINDOW`）出现过的题 ×0.2
>   （降权不硬排除，保证分层配额凑得齐）。`buildExamPool()` 的 7 标签等额分层、
>   `pickBalanced()` 层内题型轮转、`buildPaperPool()` 均改用这套权重。
> - **错题三态与排序**：`wrongStage(id)` 按 `WrongStreak` 分「待复习 / 巩固中 n/3」；
>   `wrongCompare()` 按待复习优先 → 错次降序 → 最近答错时间 → 题号，用于错题池、
>   错题专练、错题本清单。统计详情与错题本显示状态徽章，文案同步「连对 3 次自动移出」。
> - **统计落到动作**：`tagStats(sessions)` 按隐性标签汇总正确率并从弱到强排序，
>   `buildTagDrillList()` 给每类附「练 10 题」按钮（`startTagDrill`）；统计详情与
>   模拟考试交卷后的「考后报告」（含最近 5 次模考成绩）共用同一套列表。
> - **勘误与快捷键**：正确答案块附「答案有误？反馈」直达 `/feedback/`（模考期间隐藏）；
>   按 `?` 或点首页「快捷键 ?」打开 `#quiz-shortcuts` 说明面板，常用按钮 title 标出键位。
> - 选项两列排布时，奇数个短选项的末项 `grid-column: 1 / -1` 拉满整行收尾。

> **2026-12-19 特性补齐**：与离线题库（归档库 `AI-Course-Archive/题库/`）口径对齐，
> `app.js` 补两项：① `onlyUndone`「只刷未做」筛选（筛选条 `data-filter="undone"` chip，
> 过滤 `state.records[id].a`）；② 错题连对 3 次自动移出——独立 key `WrongStreak`
> 存 `{id: n}`，**不动** `state.wrong` 的 `{id:1}` 结构（它十几处读写，改结构风险高），
> 答对 +1、答错清零、到 3 次从错题本删除；手动移出 / 导入 / 清空数据三处都同步清 streak。
> 离线题库是同一套口径的独立实现，参考了 dajiba 的模式与判分模型。

**文件**

| 文件 | 作用 |
|---|---|
| `quiz.html` | 入口：**独立文档**（`layout: null` + `permalink: /mechanical-engineering-question-bank/`），自带 `<!DOCTYPE>` / `<head>` / `<main class="quiz-page">` |
| `quiz-redirect.html` | 旧地址 `/quiz/` 的 meta refresh 跳转页，保旧链接不死 |
| `_templates/quiz-page.html` | 新建题库页的模板（占位符 + 用法注释），复制到根目录改名为 `<slug>.html` 即用 |
| `_templates/questions.example.js` | 数据骨架，五种题型各一条样本（注释删掉即合法 JSON） |
| `quiz_validate.py` | 数据校验脚本（只读），发版前可加 `--strict` |
| `assets/quiz/questions.js` | 数据（`window.QUIZ_DATA`），交接方导出，原样搬运 |
| `assets/quiz/app.js` | 引擎：首页、刷题、组卷、搜索、计时 |
| `assets/quiz/quiz.css` | 样式，三套暗色选择器齐全 |
| `assets/quiz/img/` | 题目图片，1077 张 |

**为什么是独立 html（`layout: null`）而不是 `layout: note` + `.md`**：题库是个
应用页，不需要笔记页那套骨架。挂在 `note.html` 下要白等加载遮罩、正文淡入、
MathJax 探测（题库题干是纯文本，`$5 … $10` 这种写法还会被当公式）；而 `.md`
扩展名会让内容过一遍 kramdown，页里的空白行、`<a>` 包 `<span>` 这类结构可能被
重排。改成 `.html` + `layout: null` 后：

- 扩展名 `.html` 不过 kramdown；front matter 保留 `title` / `permalink` / `description`
- `<head>` 引四份样式：`style.css`（主题）、**`publications.css`（暗色覆盖 +
  Giscus 底色 + `--ease-out`，缺了它点明暗开关只换图标、底色不动）**、
  `notes.css`（公共组件：`.theme-toggle`、`.giscus-*`）、`quiz.css`；
  **不引** MathJax / Tocbot / callout / mermaid
- 正文用 `<main class="quiz-page">` 撑栏宽（860px，与 `.note-main` 同宽），
  明暗按钮的标记照旧写在页面里（`data-theme-toggle` 多实例组件，事件由
  `{% include theme-toggle-script.html %}` 统一绑定），页面不再有顶栏

页面骨架（两个题库、模板都长这样，换题库只改 front matter 与 `data-quiz-*`）：

```html
---
layout: null                    # 关键：不套任何布局
title: "…题库 · 刷题"
permalink: /<slug>/             # URL 与文件名无关，改名不动链接
description: "…"                # 页面 meta，搜索引擎用
---
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>{{ page.title }} | {{ site.title }}</title>
  {% include theme-head.html %}          <!-- 暗色首屏不闪白，且定义 giscusThemeName -->
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="/assets/css/style.css">
  <link rel="stylesheet" href="/assets/css/publications.css?v=…">  <!-- 暗色覆盖在这里 -->
  <link rel="stylesheet" href="/assets/css/notes.css?v=…">         <!-- 只借公共组件 -->
  <link rel="stylesheet" href="/assets/quiz/quiz.css?v=…">
</head>
<body>
<main class="quiz-page">
  <div id="quiz-app" class="quiz-app" data-quiz-data="…" data-quiz-storage="…" …>
    … 首页 / 工具栏 / 刷题区 / 答题卡 / 介绍层 …
  </div>
</main>
<script src="/assets/quiz/questions.js"></script>
<script src="/assets/quiz/app.js"></script>
{% include theme-toggle-script.html %}
{% include back-nav.html %}
</body>
</html>
```

刷题页**不写 Giscus**（2026-12-16 起反馈与讨论统一搬到 `/feedback/` 页）：
底部只留 `quiz-foot` 元信息行与 `quiz-quote` 每日一言，不放任何可点元素，
避免滑动刷题时误触。`/feedback/` 页才 include giscus，同样要放在它的 `<main class="quiz-page">` 内。

**易踩的三处**

| 坑 | 后果 | 做法 |
|---|---|---|
| 把 Giscus 写在 `</main>` 之后 | `.giscus-container` 只有分隔线与留白、没有栏宽，评论铺满整屏 | `/feedback/` 页的 include 放在 `<main class="quiz-page">` 内 |
| 数据脚本抄成隔壁题库那份 | 要么 404，要么加载了错的 `window.*`，首页题量显示成 0 | 机械用 `/assets/quiz/questions.js`，AI 用 `/assets/review/questions.js` |
| 又写 `toc:` / `nav:` / `math:` / `render_with_liquid:` | 无效字段，看着像生效其实是假的（没有布局读它） | 独立页只留 `title` / `permalink` / `description` |

**页面配置（`data-quiz-*`）**

引擎不再把路径写死，全部从 `#quiz-app` 的属性读，换题库不用改 `app.js`：

| 属性 | 默认 | 说明 |
|---|---|---|
| `data-quiz-data` | `QUIZ_DATA` | 数据挂到 `window` 上的变量名 |
| `data-quiz-base` | `/quiz/` | 页面 URL；本页显式写 `/mechanical-engineering-question-bank/` |
| `data-quiz-img` | `/assets/quiz/img/` | 图片目录 |
| `data-quiz-storage` | `quiz` | localStorage 前缀，派生 `<前缀>WrongSet` / `<前缀>Marks` / `<前缀>Profile` / `<前缀>Stats` / `<前缀>IntroSeen` / `<前缀>Sessions`（练习记录）/ `<前缀>Progress`（未交卷断点）/ `<前缀>TimerOn` / `<前缀>TimerMode` / `<前缀>TimerLimit` |
| `data-quiz-email-user` / `data-quiz-email-domain` | 空 | 两段拼成邮箱，仅作「是否显示反馈按钮」的开关；按钮跳 `/feedback/`，留空则不显示 |
| `data-quiz-search-hints` | 空 | 搜索框下方的示例关键词，**各题库必须写自己的**（机械写「左视图、螺纹…」，AI 写「GAN、补码…」）；空结果提示也读它，别在引擎里写死某一科的关键词 |

**数据格式（`questions.js`）**

文件必须是 `window.<DATA_GLOBAL> = { ...严格 JSON... };`。对象体是 JSON，
**不能有注释和尾逗号**，键名统一双引号 —— 引擎直接按 JSON 解析。
骨架见 `_templates/questions.example.js`（删掉注释就是合法 JSON）。

顶层字段：

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `generated` | string | 是 | 数据版本，建议写导出日期；页脚展示 |
| `total` | int | 是 | 必须等于 `questions.length` |
| `source` | string | 是 | 来源署名，页脚展示 |
| `questions` | array | 是 | 题目数组，至少一条 |

题目字段（“必填”指键必须存在；除 `no` / `id` / `type` / `stem` 外值可为空）：

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `no` | int | 是 | 卷面题号，覆盖 `1..N` 且唯一；只用于「第 N 题」显示与排序 |
| `id` | string | 是 | 原卷唯一 ID，非空字符串；**主键**（错题集、`?id=`、搜索索引、跳题）。原 PDF 题库为 7 位纯数字；2026-12-24 新增的延河课堂独有题用 `YH` + 6 位 `exam_id`（如 `YH92090`）区分，7 位号只来自题图比对确认的同题 |
| `type` | string | 是 | `single` / `judge` / `numeric` / `match` / `short` |
| `stem` | string | 是 | 题干纯文本，不能为空 |
| `options` | array | 是 | 选项数组；数值 / 匹配 / 填空为空数组 |
| `answer` | string | 是 | 展示用答案；界面只显示它，永不显示 a/b/c 代号 |
| `answerLetters` | array | 是 | 判分用；选择题为选项代号子集，其它题型为空数组 |
| `multiple` | bool | 是 | 仅 `single` 有意义，见判分表 |
| `stemImgs` | array | 是 | 题干配图文件名（相对图片目录），如 `["q0001_stem.png"]` |
| `answerImgs` | array | 是 | 答案配图文件名 |
| `solution` | string | 是 | 详解文本，可空 |
| `solutionImgs` | array | 是 | 详解配图文件名 |
| `status` | string | 否 | 原卷状态（`正确` / `错误` / `未作答`），**引擎不读、不判分** |

选项字段：

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `label` | string | 是 | 选择题 `a`–`e`；判断题 `对` / `错`；**本题内唯一** |
| `text` | string | 是 | 选项文本；判断题留空（引擎直接用 `label` 当文案） |
| `imgs` | array | 是 | 选项配图文件名；与 `text` 至少有一个非空 |

判分口径：

| 题型 | 作答方式 | 判定 | 备注 |
|---|---|---|---|
| `single` 单选 | 点选即判 | `answerLetters` 与所选**集合完全相等** | `multiple=false` |
| `single` 多选 | 多选后点「提交」 | 集合完全相等，多选少选都算错 | 需 `multiple=true` **且**答案多于一个 |
| `judge` | 点「对 / 错」 | `answer` 文本相等 | `answer` 只能是「对」或「错」 |
| `numeric` | 输入后提交 | 数值差 ≤ `1e-6`；非数字退化为文本相等 | 建议 `answer` 写纯数字 |
| `match` | 逐行下拉 | 每一行都对才算对 | `answer` 按 `,` 分条、`→`（或 `->`）切左右 |
| `short` 填空 | 输入后提交 | 归一化后命中任一可接受写法（忽略空格标点、全角半角、大小写）；长答案填对其中一个要点即可 | `answer` 可写多个要点，用 `、` / `，` / `//` 分隔 |

**单选题与多选题怎么区分**（同一 `type: single`，靠 `multiple` 与答案个数）：

- 题头徽章直接写「单选」/「多选」（`.quiz-badge--multi` 走主色），不再只写「选择」；
- 选项前统一挂标记 `span.quiz-option-pick`：**单选是圆圈**（`--radio`，选中=实心+内白点）、
  **多选是方框**（`--check`，选中=实心+对勾）。形状不同，扫一眼就知道要不要多选；
- 多选在选项下方多一句「选完点『提交』判分，少选、多选都算错」；
- **点击语义拆开**：点在 `<img>` 上只放大（`cursor: zoom-in`），点在选项的其它区域
  （标记、文字、留白）才是选选项 —— 一次点击只做一件事。所以 `renderSingle` 的
  点击回调遇到 `IMG` 直接 return，`bindLightbox` 也只认 `<img>`（不再对
  `.quiz-option-imgs` 容器生效，否则容器上的留白会被两套逻辑同时接管）；
- 判定统一走 `isMulti(q)`（`type=single` + `multiple` + `answerLetters.length > 1`），
  徽章与选项都用它，**别各写一套条件**。

不判分条件：`single` 的 `answerLetters` 为空；`judge` / `numeric` 的 `answer`
为空；`match` 的 `answer` 解析不出「左 → 右」行。这类题标「不支持自动判分」，
可作答、可看答案，但不计对错、不计入正确率。

**校验**

```bash
python quiz_validate.py                  # 默认 assets/quiz/questions.js + img/
python quiz_validate.py --strict         # 警告也算失败（发版前）
python quiz_validate.py --data <文件> --img-dir <目录>
```

检查：顶层字段与 `total`、`id` / `no` 唯一且覆盖 `1..N`、题型合法、
`answerLetters` 是否为选项代号子集、判断题答案、匹配题可解析、图片文件存在。
只读，不改任何文件；带注释的骨架也能直接校验（脚本会先剥注释）。

当前题库的结果是 **0 错误 / 43 警告**，警告全部来自原卷导出遗留，按
「不改数据口径」保留：

- 26–29、457、458 六道选择题有重复代号 `b`；连同另外 4 道，共 26 处空选项
  （既无文本也无图片）—— 界面会多渲染同名空按钮，判分不受影响；
- 10 道选择题 `answerLetters` 为空、1 道判断题 `answer` 为空 —— 只展示、不判分。

**本机身份与数据迁移（纯前端）**

多人用同一份题库时，数据按浏览器隔离：每个人打开页面只读写自己这台机器的
`localStorage`，互不影响。识别与迁移靠下面这套，不需要后端、不需要登录。

| 项 | 说明 |
|---|---|
| 代号 | 首次进入生成 `MQ-XXXXX`（5 位，字符集去掉 `0/O/1/I`），存 `<前缀>Profile` |
| 昵称 | 默认「访客 + 代号后三位」，点名字可就地改，最长 12 字，与代号同存 |
| 导出 | 下载 `quiz-<代号>-<YYYYMMDD>.json`，含 `code` / `nickname` / `wrong` / `marks` / `stats` / `exportedAt` |
| 导入 | 只合并当前题库存在的 id，失效 id 跳过并回报条数；同一文件可重复导入 |
| 清理 | 二次确认后清空错题、收藏、统计与计时偏好，代号与昵称保留 |
| 死数据 | 启动时 `loadWrong()` 丢弃当前题库不存在的 id 并写回，不会越攒越脏 |
| 统计 | `<前缀>Stats` 每题一条 `{a: 作答次数, w: 错误次数, t: 最近答错}`；只记可判分的题 |
| 收藏 | `<前缀>Marks` 存 id 数组；和错题分开（错题是判分结果，收藏是主观想再看） |
| 自动跳题 | `<前缀>AutoNext` = `1` / `0`；只在答对后自动进下一题 |
| 项目简介 | `<前缀>IntroSeen` 记自动展示次数，满 3 次后不再自动弹；首页「项目简介」可随时打开（手动不计次） |

导出格式（`version: 1`，字段只增不改，便于以后迁移）：

```json
{
  "app": "/mechanical-engineering-question-bank/",
  "version": 1,
  "code": "MQ-7F3A2",
  "nickname": "访客 3A2",
  "wrong": ["1753760", "1753766"],
  "marks": ["1753760"],
  "stats": {
    "1753760": { "a": 2, "w": 1, "t": 1765000000000 }
  },
  "exportedAt": "2026-12-07T01:30:00.000Z"
}
```

导入统计时按题取 `a` / `w` / `t` 的较大值合并，同一文件重复导入不会把次数翻倍。

**学习统计口径**

首页四个数字：已做（有作答记录的题数）、未做（总数 − 已做）、答错过
（`w > 0` 的题数，后来做对也算）、正确率（`1 − 总错误次数 / 总作答次数`）。
展开详情另有：总作答次数、总错误次数、错 1 / 2 / 3 次以上的题数、错题本「待复习 /
巩固中」拆分、按题型的「已做 / 总数、错题数、正确率」，以及按隐性标签从弱到强的
正确率分布（每项带「练 10 题」直达）。

- 只统计**能自动判分**的题；原卷答案缺失的题不计入。填空（`short`）现在也自动判分并计入。
- `w` 是历史累计，不因后来做对而清零 —— 这样「错几遍」才有意义；
  「错题本」仍是另一套数据（只保留当前还做错的题）。
- 「清空统计」只清 `<前缀>Stats`，不动错题本与代号。

**边界**：清缓存、换浏览器、无痕模式都会丢本机数据，跨设备只能手动导出再导入。
代号不是账号，不做服务端校验，也不承担任何权限作用；要真登录与自动同步，
必须另接后端（云数据库 + 认证），不在当前静态站的范围内。

**地址与存储：两处必须同步**

`permalink` 与 `data-quiz-base` 是同一个 URL，改地址必须一起改，
`quiz-redirect.html` 里的旧地址跳转也要跟着更新。`data-quiz-storage` 是
localStorage 前缀，多个题库必须互不相同，否则错题集与计时开关会串。

**功能与 URL**

- 首页：页面地址无参数时落在「题库首页」，不直接进题；五个入口（开始刷题 /
  自定义组卷 / 错题重刷 / 收藏重刷 / 搜索题目，最后一项占满整行）之后依次是
  学习统计、计时配置与本机身份。题量文案由 `updateHome()` 从数据算，并显示
  「可自动判分 N 道」（`QS.filter(isAutoGradable)`），免得误以为每题都能判分。
  题库页是独立 html、**没有顶栏**，「项目简介」
  底栏只留「开始使用」、不放回主页链接；**明暗切换随时可用**——首页设置行与刷题
  工具栏各放一个 30px 圆钮，两处都是 `data-theme-toggle` 实例。
- 项目简介（引导层）：首次进入自动弹出，累计 3 次后不再自动出现；首页
  「项目简介」可手动打开，不计入自动次数。内容含项目说明、题目来源、协作署名与使用口径。
- 图片预取：渲染当前题时，把「当前题 + 后 2 题」的题干 / 选项 / 答案 / 详解图
  用 `new Image()` 预先拉进浏览器缓存（`PRELOAD_AHEAD = 2`、`preloadQImages()`），
  只发请求不插 DOM —— 翻页时 `loading="lazy"` 的图直接命中缓存，不再白一块；
  当前题也拉，是为了点「看答案」时答案图立刻出来。同一 src 只请求一次
  （`preloaded` 表），省流量模式与 2G（`navigator.connection`）下不预取。
- 答案文案：`answerText(q)` 文字为空但 `answerImgs` 非空时显示
  **「（无文字答案，见下图）」**，不得说成「原卷未给出答案」——库里有约 200
  道题答案只给图。只有文字和图都没有时才显示「（原卷未给出答案）」。
  刷题页、打印/导出、预览卡共用这个函数，改口径只改这里。
- 每日一言：页脚小字与主页共用 `/assets/data/quotes.md`，同样按
  `floor(Date.now() / 86400000) % 句数` 取句，所以同一天两处显示同一句；
  拉不到时回退到内置句。**改主页那段脚本时这里要一起改**。
- 组卷：`?paper=single:10,judge:5&seed=123456`。种子固定，同一链接每次打开
  都是同一套题，可直接分享；组卷期间筛选条隐藏，点「退出组卷」回到全库。
- 按 ID 直达：`?id=1753760`（主键，交接文档 4.1 的口径）。`id` 优先于 `q`，
  带 `id` 进来**不套筛选条件**、不建组卷，直接落到那道题；链接里的 ID 找不到时
  留在首页显示「没有找到 ID 为 … 的题目，可能是题库版本不同」，不白屏也不
  硬塞第一题。`q` 保留为旧链接别名：能落在当前筛选池里就留在池里，否则退回全库。
- 刷题 / 搜索：`?mode=practice&type=judge&q=<id>`；`?mode=search`。当前题的
  URL 由 `syncUrl()` 维护——没有筛选和组卷时写成 `?id=主键`，有筛选时写成
  `?type=…&q=主键`，这样分享出去的筛选链接重开还能接着同一个池。
  误触「← 题库首页」回首页时，只要还有进行中的练习（`state.session`），
  `syncUrl()` 就按 practice 保留参数；首页出现「继续练习 · 第 X / N 题」，
  点它直接切回原进度。另见下方「练习状态机与断点续做」：刷新 / 重开浏览器
  不仅回到同一题池同一位置，已答过的题连答案、对错与详解一并复原（交卷后断点消失）。
- 旧地址 `/quiz/` 由 `quiz-redirect.html` 跳转，跳转带 `location.search`，
  所以 `/quiz/?id=1753760` 一样直达（无 JS 时退到 `noscript` 里的 meta refresh）。
- 只刷收藏：`?mark=1`，与 `?wrong=1` 同构；`onlyMark` 与 `onlyWrong` 可以叠加，
  但首页两个入口各自会先 `clearFilters()`，不会叠着进去。
- 答题卡（2026-12-17 重做，参考 dajiba 的 `sess.answers/sess.correct` 机制）：
  工具栏「答题卡」打开**当前筛选池**的网格，每次打开都按 `state.pool` 重建。
  - **格子用池内序号 `i+1` 而非全局 `q.no`**：换章节/知识点后从 1 连续排，
    原卷号放进 `title`（同时写状态与「你的答案」），不丢定位信息。
  - **逐题作答来自 `state.session.items[q.id]`**（`ans/picks/ok/ungraded`），
    这才是「每题当时的作答」的权威来源：绿=本轮答对 `is-ok`、红=本轮答错
    `is-bad`、蓝=已答未判/待自评 `is-ungraded`，格子下方小字显示答案缩略
    （`sheetAnswerLabel()`：单选取字母、多选拼 AB、填空取前两字）。
    `state.records`（累计统计）**只在本题本轮未答时兜底**显示「历史做过/答错过」，
    不再把「答错过」误当成本轮状态。★ 标收藏、当前题描边照旧。
  - 顶部 `#quiz-sheet-filter` 显示**当前筛选条件摘要**（`sheetFilterText()`：
    学科/章节/知识点/题型/仅错题/组卷等），摘要与格子一同由 `renderSheet()` 重建；
    底部「继续答题 / 交卷」两个按钮，交卷走 `data-sheet-action="submit"` 委托，
    直接触发 `#quiz-submit`，不用先关层再去找底栏。
  - 键盘 `Shift+S` 开关答题卡（小写 `s` 仍是看答案），`Esc` 关闭；
    三页都要有 `#quiz-sheet-filter` 容器。
- **沉浸模式 + 解析浮层（2026-12-17 加）**：工具栏「⛶ 沉浸」进入，
  右上角悬浮「退出沉浸」/ `Esc` 退出；开关状态存 `<前缀>Immersive`，刷新后保持。
  - 进入时给 `#quiz-app` 加 `.is-immersive`、给 `body` 加 `.quiz-body-immersive`：
    CSS 隐藏工具栏/筛选/底栏/每日一言/页脚/组卷提示，题卡放大铺满视口。
    `setImmersive()` 同时尝试 `requestFullscreen()`（浏览器真全屏），被拒或不支持
    时静默降级为纯 CSS 沉浸；监听 `fullscreenchange`，用户按浏览器 Esc 退出真全屏
    时同步收回 CSS 沉浸（浮层开着时不自动收，让 Esc 优先关浮层）。
    **离开 practice 视图（首页/搜索/记录等）一律 `setImmersive(false)`**，
    `setView()` 里做，别把别的页面也藏了。
  - **解析浮层是本模式的核心**：`finishAnswer()` / `revealAnswer()` 判完后，
    若 `state.immersive` 则 `openReveal(q, correct, ungraded)` 弹 `#quiz-reveal`。
    结构固定为「题号 → 判定条 → 正确答案 → 详解（可滚）→ 翻题栏」：
    **正确答案 `flex-shrink:0` 钉在顶部、只有 `#quiz-reveal-scroll` 可滚**，
    卡片 `max-height: min(88vh,860px)`，保证答案一弹出就在视野内、不用下滑找。
    内容复用 `verdictNode()` / `makeAnswerBlock()` / `makeSolutionBlock()`，
    与题卡内联解析同源（改判分文案只改一处）。
  - 浮层开着时暂停自动跳题（`openReveal()` 里 `clearAutoNext()`），由用户点
    「下一题」推进；键盘 `←→` 翻题（翻题函数会 `closeReveal()`）、`Esc` 关浮层。
    普通模式行为不变（仍内联展开、答对可自动下一题）。
    三页都要有 `#quiz-immersive-toggle` / `#quiz-immersive-exit` / `#quiz-reveal`
    及浮层内 8 个子 id；app.js v11→v12、quiz.css 20261217b 破缓存。
- 收藏 / 反馈按钮的位置（2026-12-16 调整）：从题卡头部移到**筛选行**，与「筛选」
  开关并排（`#quiz-filters-head` 左开关、右 `.quiz-filter-tools`），省下窄屏题卡
  一行的宽度。`syncFilterTools(q)` 在 `renderPractice()` 里按当前题重建这两个
  文字按钮，切题/收藏后状态随 `data-mark-id` 同步。HTML 三页都要有
  `<span id="quiz-filter-tools">` 容器；`.quiz-filters` 在刷题页常显，组卷/专练时
  由 `syncFilters()` 的 `filtersLocked()` 藏掉开关与折叠体、但工具入口保留。
  存 `<前缀>Marks`；错题重刷与收藏重刷都从 `buildPool()` 里过滤，不走组卷。
- **训练入口**：首页「训练与专练」里 ① 综合训练固定 35 题，`buildMixedPool()`
  按题型轮流抽（各题型尽量均匀，抽完跳过，最后打乱）；② 题型专练按首页
  `#quiz-train-count` 的题量随机抽；③ 错题专练按 `wrongCompare()`（待复习优先 → 错次 → 最近错）取前 N 道；
  ④ 收藏专练随机取前 N 道。题型按钮由 `renderTrainTypes()` 按 `TYPE_TOTAL` 生成，
  新题型不用手写入口。
- **练习会话**：每次进入 practice 调 `beginSession()` 建一份内存快照；作答经
  `noteSessionItem()` 记进 `state.session.items`（一题只记第一次，重复改答案以
  第一次为准）。工具栏「交卷」调 `submitSession()`：把当前题池整卷存成一份记录，
  **未作答按错算**，不可判分（源里没答案）的题记为待自评、不计入得分与正确率分母。
- **做题记录**：存 `<前缀>Sessions`（`loadSessions/saveSessions`，只留最近 30 次，
  配额满时降级只留 5 次）。`records` 视图列每次答卷的标签 / 时间 / 得分 / 正确率；
  点进 `session` 视图后，答题卡**绿=对、红=错（含未答）、灰=待自评**，点格子看
  当时的题干、你的答案、标答与详解。记录也随首页「导出 / 导入」带走，清理本机
  数据时一起清。

**练习状态机与断点续做（改这里之前先读这段，别重新摸一遍）**

三页共用同一份 `assets/quiz/app.js`，靠 `data-quiz-storage` 前缀隔离各自的
`localStorage`（机械 `quiz` / AI `ai_quiz` / 模板 `__STORAGE_PREFIX__`）。改一处
逻辑三页同时生效，别在单个 HTML 里塞脚本。

一次练习的活状态只有四样，全在内存 `state` 里：
- `state.pool`：题目对象数组（`buildPool()` 按当前筛选 / 组卷生成）；
- `state.pos`：当前题在池里的下标；
- `state.session`：`{mode,label,at,items}`，`items[q.id] = {ans,picks,ok,ungraded}`
  记一题的作答，**一题只记第一次**（`noteSessionItem()`，重复改答案以首次为准）；
- `state.current`：`{q,selected,done,correct,matchPicks,displayOptions}`，当前题的作答态。

关键结论（血泪史，别踩）：
- **活状态不落盘**。刷新后 `init()` 靠 URL 里的筛选参数 + 当前题 id 重建 `pool`
  并定位到同一题（`buildPoolById()` / `locateInPool()`），但 `session` 和
  `current` 丢失 → 已答过的题变回空白。URL 只保题池和位置，**不保答案**。
- `state.current` 在 `renderPractice()` 里**每次从零重建**（`selected=[]`, `done=false`）。
  要回显已答题，必须在卡片渲染完之后按 `session.items[q.id]` 回填 `current`
  再走 `showResult()`，不能在渲染中途改——选项按钮的点击处理器已绑定，
  `showResult()` 负责标对错 / 显示答案与详解 / `disableCard()` 锁输入。
- 打乱选项只改 `displayOptions` 的遍历顺序，原始 `label` 跟着内容走；
  `selected` / `ans` 存的都是**原始 label**，回显与判分都按 label 匹配，
  与显示位置无关。回填答案不要依赖按钮上的显示字母（`A.` 是重编号的）。
- 交卷 `submitSession()` 把 `state.session` 做成一份快照压进 `<前缀>Sessions`
  （做题记录）后清空。**`<前缀>Sessions` 是交卷快照，不能拿来当断点**——
  它只在交卷那刻生成，进行中的练习用它存不了。断点要独立开一个 localStorage 键。
- 首页「继续练习」按钮 `#quiz-home-resume` 的显隐由 `updateHome()` 从
  `!!state.session && pool.length && view!=='practice'` 推导；点击走
  `bindHome()` 的 `resume` 分支，只 `setView('practice')`，不动 pool/pos。

**断点续做方案**（本次实现）：新增 `<前缀>Progress` 键存进行中的完整快照
（`pool` 的题目 id 数组 + `pos` + `session` + 筛选条件 `type/subject/onlyImg/.../paper`）。
作答 / 翻题 / 切换筛选时写盘，交卷时清除。`init()` 在读 URL 之后、设视图之前
恢复：有断点就按 id 数组重建 pool（用 `byId` 查表）、还原 pos 与 session，
`setView('practice')` 时由 `renderPractice()` + 回显逻辑复原已答题。
断点与 `<前缀>Sessions` 互不影响：前者是"没交卷的进度"，后者是"交过的答卷"。
- **版本校验必须与写入端对齐（2026-12-17 踩坑）**：`saveProgress()` 一直写
  `v:2`，但 `loadProgress()` 曾只接受 `p.v === 1`，结果所有 v2 断点在读取时
  被当脏数据丢弃——表现为「刷新后作答状态全没」。现在两版都认
  (`p.v !== 1 && p.v !== 2` 才拒绝)。**改快照结构/版本号时，写入端和读取端
  必须一起改，并明确旧版是否兼容**；这类 bug 光看 `saveProgress()` 是看不出来的。
- 筛选变化走 `renderPractice()`，它末尾会 `saveProgress()`，所以快照里的
  `ids` 会跟着新池走；逐题作答按 id 存在 `session.items` 里，跨池不丢。
- **错题口径**：答错时加入错题本且 `rec.w++`；**答对累加 `WrongStreak`，连对 3 次
  自动移出错题本**（个别纯展示题库另有「答对不删」口径，以本站引擎现状为准）。
  「错题本」清单里每题也可手动「移出错题本」，做错次数仍来自 `records[id].w`，
  专练与清单按 `wrongCompare()`（待复习优先 → 错次 → 最近错）排序。
- **我的收藏**：`list` 视图（`state.listKind='marks'`）列全部收藏题，按题号排；
  点某题以单题成卷进练习，行尾可取消收藏。「错题本」是同一个 `list` 视图的
  `wrong` 形态，两者共用 `renderQList()`。
- 反馈：题目右上角「反馈」**跳到独立的 `/feedback/` 页**，不在刷题页底部堆
  邮箱和评论区（底部一有可点元素，手指滑动刷题就容易误触）。跳转 URL 带
  `no/id/type/stem/from`：题号、ID、题型、题干前 80 字、来源页；反馈页回显
  「你正在反馈这道题」并按题号预填邮件主题与正文，两个邮箱仍拆两段运行时拼 @。
  **刷题页底部只剩题量元信息行（quiz-foot）与每日一言（quiz-quote）**。
  没配 `data-quiz-email` 就不渲染「反馈」按钮（全站反馈入口一起消失）。
  Giscus 只留在 `/feedback/` 页，按 pathname 映射为 `/feedback/` 一个讨论，
  与主页 `homepage-guestbook` 独立。
- 错题导出：学习统计详情里的「导出错题 .md」与「导出错题 PDF」，内容来自
  当前错题本，**按 `wrongCompare()`**（待复习优先 → 错次 → 最近错 → 题号）排序，
  与错题重刷顺序一致。
  - `.md`：图片用站点绝对地址，断网打不开。
  - PDF：**不引 jsPDF 之类的库**（中文要塞几 MB 字体，公式还排不好）。走
    `window.print()`：JS 临时插入 `#quiz-print`（题干 / 选项 / 答案 / 详解，
    每题 `break-inside: avoid`），`@media print` 只显示这一块、`@page` 留 14mm
    页边距，用户在打印对话框里把「目标」选成「另存为 PDF」即可。
  - 文件名：打印前把 `document.title` 临时改成 `错题本-<代号>-<日期>`（另存 PDF
    默认拿它当文件名），`afterprint` 里连同 `#quiz-print` 一起还原/清理。
  - 抬头取自首页 `.quiz-home-kicker`（`bankName()`），**不要在引擎里写死题库名**。
- 键盘：`1–9` 选项、`Enter` 下一题（已答时）、`←/→` 上一题 / 下一题、
  小写 `s` 展开答案（不计分、不写统计）、**`Shift+S` 开关答题卡**（2026-12-17
  借鉴 dajiba；与小写 `s` 不冲突，弹层开着时也能用它关闭）、`Esc` 关弹层 /
  退出沉浸模式。弹层或简介打开时只留 `Esc` 与 `Shift+S`；解析浮层打开时
  `←/→/Enter` 直接翻题、`Esc` 关浮层。
  按 `?` 或点首页「快捷键 ?」打开 `#quiz-shortcuts` 说明面板，常用按钮 title 标出键位；
  快捷键在底部常驻栏上常显（`1–9` / `←→` / `S` / `Enter`），触屏自动隐藏提示。
- **交互状态与入口**（统一原则：一个状态可以有多个入口，但只由 `state` 推导界面，
  切换走同一个 setter，不在一个入口里手动改另一个入口的 DOM）：

  | 状态 | 首页入口 | 刷题中入口 | 统一函数 |
  |---|---|---|---|
  | 明暗主题 | 设置行圆钮 | 工具栏圆钮 | `theme-toggle-script.html` 读 `localStorage.theme` |
  | 计时开关 | 设置行 checkbox | 工具栏 ⏱ 按钮 | `setTimerOn()`，开关即开新一轮 |
  | 自动跳题 | 设置行 checkbox | 工具栏「⇥ 自动下一题」 | `setAutoNext()`，关闭时清定时器 |
  | 打乱选项 | 设置行 checkbox | 工具栏「⇄ 打乱选项」 | `setShuffle()`，当前题未作答则立即重排 |
  | 收藏 | — | 卡片右上角（仅此一处） | `markButton()` 自更新，底栏不重复 |
  | 筛选 | 首页五个入口各自 `clearFilters()` | 筛选条 chips（默认收起） | `syncChips()` 由 state 推导高亮，`syncFilters()` 管折叠与摘要 |
  | 翻题 | — | 底栏 + 键盘 ←/→/Enter | 按钮只在底栏渲染一次 |

  **按钮摆放规矩**：底栏宽度有限，只留给最高频的翻题；低频开关（自动跳题设
  一次全程生效）移到工具栏，已有入口的功能（收藏在题卡顶部）不在底栏再放一份。
  窄屏翻题按钮必须 `white-space: nowrap`，否则文字会被挤成竖排把整栏撑高。

  **打乱选项（2026-12-10 加）**：  可选开关，默认关，状态存 `localStorage`（键见 `CONFIG.storageShuffle`，
  默认 `quizShuffleOptions`）。打开后题干每次进入都按 `displayOptionsFor()` 洗牌：
  **只打乱选项的显示顺序，每个选项的原始 `label` 始终跟着它自己的内容**，
  显示字母按新位置用 `String.fromCharCode(65 + idx)` 重编号。判分（`finishAnswer` 的
  `answerLetters` 对比 `selected`）与对错标记（`showResult` 读 `data-label`）全部用原始
  label，**完全不用改**，从结构上杜绝答案张冠李戴（含多选题与判断题「对/错」顺序）。
  未作答时开/关会立即重排当前题，已作答则等下一题。三页（`quiz.html` /
  `review/questions.html` / `_templates/quiz-page.html`）必须同步开关，按钮复用
  `quiz-dock-auto` 样式类，不新增 CSS。

  离开刷题视图（`setView` 非 practice）会清掉待触发的自动跳题定时器，
  不会在别的题上突然翻页。筛选与组卷互斥：点筛选即 `state.paper = null`。

- 刷题布局：`.quiz-toolbar` 吸顶（模式 / 答题卡 / 主题 / 计时 / 自动跳题随时可达）；
  `#quiz-dock` 是 `position: fixed` 的底部操作栏，只含上一题 / 题号 / 下一题与
  键盘提示，PC 不必向下翻就能换题。翻题按钮只在这一处渲染（卡片内不再重复），
  `showResult()` 与 `revealAnswer()` 只追加答案与解析。
  常驻栏显示时给 `.quiz-practice` 加 64px 下内边距，并把返回顶部按钮上移，
  避免挡住最后一题；非刷题视图通过 `body.quiz-dock-visible` 关闭。
  上下两栏内边距都压到 6px，窄屏隐藏与底栏题号重复的进度行。
  筛选条默认收起：只留一行「筛选」开关，两行 chip 放在 `#quiz-filters-body`
  里按需展开，开关旁显示当前条件摘要（有筛选时描边高亮），尽量把屏幕留给题目。
- 自动跳题：首页开关「答对自动下一题」，默认关；只在 `correct === true` 后等
  900ms 跳，答错 / 自评 / 看答案都不跳。偏好存 `<前缀>AutoNext`，导航或切视图
  时清掉待触发的定时器，不会在别的题上突然翻页。
- 计时：首页开关，支持**正计时 / 倒计时**（1–180 分钟，默认 30）。偏好存
  `localStorage.<前缀>TimerOn` / `<前缀>TimerMode`（`up` / `down`）/
  `<前缀>TimerLimit`（分钟）；只在刷题视图累加，切到搜索或首页暂停，
  新开一轮清零。倒计时归零显示 `00:00` 并标红（不做闪烁），不强制停止作答。

**复用范式（换一份题库）**

1. 复制 `_templates/questions.example.js` 到 `assets/<题库名>/questions.js`，
   按上一节的字段表填题；五种题型各有一条样本可参照。
2. 复制 `_templates/quiz-page.html` 到仓库根目录，改名成英文 slug（单词用 `-` 连），
   替换全部 `__XXX__` 占位符（`__TITLE__` / `__SLUG__` / `__DATA_GLOBAL__` /
   `__STORAGE_PREFIX__` / `__COUNT__` / `__SOURCE__` / `__CREDIT__` / `__EMAIL__` 等）。
   `__SOURCE__` 与 `__CREDIT__` 只影响介绍层：前者写
   原卷名与整理者（来源不明就写「网络公开资料」），后者是协作 / 致谢句，
   不需要就整行删掉。题后的「反馈」跳全站 `/feedback/` 页，与本页是否放评论区无关。
3. 改页面 `<div id="quiz-app">` 上的 `data-quiz-*` 属性：
   `data-quiz-data` 对应数据变量名，`data-quiz-storage` 必须与其它题库不同；
   `permalink` 与 `data-quiz-base` 保持同一个 URL。
4. 图片放进 `data-quiz-img` 对应目录，文件名与数据里的 `stemImgs` / `imgs` 一致。
5. 跑 `python quiz_validate.py --data <文件> --img-dir <目录>`，直到 0 错误；
   新题库建议连警告一起清零（加 `--strict`）。当前这份题库有 43 条已知警告，
   所以它只用默认模式（0 错误即通过），不要拿 `--strict` 判它失败。
6. 可选：改页面标题、`description`（里面有手写题量）、首页 kicker / 文案、搜索提示词；
   介绍层的「关于这个题库」「祝学习顺利」也按自己的题库改写。

**反馈**：新题库页**不放**评论区与邮箱列表，题后的「反馈」按钮跳 `/feedback/`
（带 `no/id/type/stem/from`）。新题库只要页面上配了 `data-quiz-email-user/domain`，
按钮就会带自己的来源路径过去，`/feedback/` 页自动回显并指向对应题库。
`/feedback/` 页开着 Giscus（pathname 映射为 `/feedback/` 一个讨论，
与主页 `homepage-guestbook` 分开）：它自己不套布局，在页面末尾
`{% include giscus.html mapping="pathname" %}`。笔记页仍由 `note.html` 的
`{% unless page.giscus == false %}` 控制。

**注意**

- 1033 题 + 1097 张图约 32MB，题目页图片全部 `loading="lazy"`；搜索列表缩略图由分级队列
  延迟赋 src（见下文），加载过程统一走「骨架微光 → 淡入」动画占位（`.quiz-img-loading`
  → `.is-loaded`，由 `watchImgLoad` / `assignThumb` 切换，缩略图回退原图时重新进入占位态）。
- **搜索缩略图用 `assets/quiz/img/thumb/` 下的小 JPEG**（176px 上限、quality 78、
  共 1077 张约 4MB），由 `tools`（Pillow）从原图批量生成；显示框只有 76×58px，
  原来 60 条结果并发拉整页 PNG（单张可达 359KB）是搜索卡顿主因。`thumbImgEl()`
  加载缩略图并带 `error` 回退原图，放大查看仍走展开预览里的完整图。原图保持无损
  （下一节的有损压缩结论只针对原图，缩略图是另一条链路，不影响放大看细节）。
- **2026-12-23 起搜索结果全量显示**：移除原 `CONFIG.searchLimit = 60` 截断，精准搜索与模糊
  搜索都渲染全部命中，摘要只写真实命中数，不再出现「显示前 N 条」。全量卡片用
  `DocumentFragment` 一次插入；图片走分级加载队列，不会一次拉全部图片。
  同分按题号排序，同一关键词的结果顺序稳定。
- **搜索预热与分级加载（2026-12-13 建立，2026-12-23 升级）**：① `warmSearchIndex()`
  在 `init()` 末尾用 `requestIdleCallback`（无则 `setTimeout 200`）闲时预建 bigram
  倒排索引，首次点「搜索」不再遍历全库顿一下；`buildSearchIndex()` 自带幂等，
  `setView` 里那次调用直接返回。② `startSearchThumbQueue()` 接管搜索结果卡片的缩略图
  加载顺序（`thumbImgEl(name, cls, deferSrc)` 先不赋 src，由队列统一交付）：
  第一级「保证预加载」——首屏 `THUMB_WARM=12` 条缩略图用 `loadThumb()` 等到
  `load`/`error` 完成（带 `THUMB_TIMEOUT=4000` 兜底，省流量/2G 下同样执行），
  全部完成后才按结果顺序把 src 交给卡片，直接命中缓存、消除首屏白块；
  第二级「缓慢加载」——首屏完成后，后续结果按 `THUMB_BATCH=2` 张一批、
  间隔 `THUMB_GAP=120ms`（省流量/2G 为 300ms）依序预取并按序交付。
  `warmThumbs` 记录 loading/done 去重，`searchSeq` 在每次 `doSearch()` 递增以中止
  上一次搜索遗留的后台队列。取图用与 `resultCard` 同一个 `thumbOf(q)`，
  路径经 `thumbSrc()` 与 `thumbImgEl()` 一致才能命中。改缩略图路径时两处必须一起改。
- **搜索一键回顶（2026-12-13）**：搜索结果区的 `#quiz-search-top` 复用 `notes.css`
  的 `.back-to-top` 样式（题库页已引 `notes.css`，**不重写 CSS**；笔记页那套在同文件，
  题库页未引 fixed-fallback，无冲突）。`bindSearchBackTop()` 绑滚动与点击，
  `syncSearchTop()` 按 `state.view === "search" && scrollY > 300` 切换 `is-visible`，
  并由 `setView` 末尾调用——离开搜索页立即隐藏，刷题页不显示（有底栏、翻题本就回顶）。
  三页 HTML 都要加这个按钮（放搜索区内）；SVG 图标与笔记页 `note.html` 那份一致。
- **搜索进题不打乱选项（2026-12-14）**：搜索结果卡本来就是 `q.options` 原序展示；
  点「去刷这道题」时置 `state.keepOriginalOnce=true`，`displayOptionsFor()` 见到它
  就让首题保持原序、用一次即清，**不影响全局打乱开关**和后续题。改的是
  `resultCard()` 的 go 按钮与 `displayOptionsFor()` 两处。
- **图片渲染前动画占位（2026-12-14）**：`watchImgLoad()` 在图片 `load` 前给
  `<img>` 挂 `.quiz-img-loading`，`imgEl()`/`thumbImgEl()` 统一调用（全库只有这两处
  创建图片）；缓存命中立即摘掉，缩略图回退原图时会重新监听、占位保持到回退图加载完。
  样式在 `quiz.css` 的 `.quiz-img-loading`（骨架 shimmer），缩略图框覆盖成 100% 铺满，
  `prefers-reduced-motion` 下停动画。题干大图给最小高度让骨架可见，加载后恢复。
- **引擎版本号**：三个题库页（含模板）的 `app.js` 统一带 `?v=N`，改动引擎后递增
  三处绕缓存；当前 `app.js?v=20261224`。两个实际页的 `quiz.css` 带 `?v=YYYYMMDD`
  （模板用 `__VERSION__` 占位符由使用者填），当前 `v=20261224`。
- **搜索结果卡右上角可直接收藏**（`markButton(q, true)` 图标按钮）：嵌在 `.quiz-result`
  而非 `.quiz-result-head`（后者是 button，不能嵌套按钮）。所有带同一 `data-mark-id`
  的按钮靠 `toggleMark()` 一起同步，搜索页与刷题页收藏状态永远一致。
- **模糊 / 精准切换**：工具栏按钮 `#quiz-precise-toggle`（`setView` 里只在搜索页显示，
  与自动跳题互补），状态存 `<前缀>PreciseSearch`，默认模糊。
  模糊 = 题干/答案/详解/选项「包含」关键词 + bigram 评分；
  精准 = 上述字段去掉空白后与关键词「完全相等」（不多不少），不走 bigram、按题号排。
  命中徽章也随模式切换判定口径（`resultCard(q, query, precise)`）。
- 同题干题（645 道）按题干归一化归组：搜索列表优先用题干图做缩略图，
  组内题干图相同时改用选项图；图也无法区分的组标「同题干·选项不同」，
  并在列表里显示首选项文字作为区分。
- 暗色**不反色**题目图片：工程线稿靠黑白关系读图，反色会让细线发灰、
  彩色批注变互补色；只做轻微降亮度。
- 图片 28.7MB，**不做有损压缩**（已实测）：扫描件量化到 16 / 32 / 64 色都会把
  洋红尺寸线打成虚线，无损重压只能省约 12%，而 git 历史会再存一份全量图片。
  收益不抵代价，维持原图。

### 4.11 人工智能与计算科学「复习与题库」（已归档，历史档案）

> ⚠️ 本节所述文件已从本仓库移除，详见文档开头的 2026-12-19 归档说明。

三个地址，共用一套色板与主题：

| 地址 | 内容 | 文件 |
|---|---|---|
| `/artificial-intelligence-review/` | 入口页：11 份材料分组卡片 + 关键词筛选，独立 html | `review/index.html`、`assets/review/review.css` |
| `/artificial-intelligence-review/<slug>/` | 11 份阅读页，Jekyll 原生渲染 Markdown | `review/*.md`（由脚本生成） |
| `/artificial-intelligence-review/question-bank/` | 刷题页，复用 `assets/quiz/app.js`，同样是独立 html | `review/questions.html` |

- **数据源**：交接产物 `…/人工智能与计算科学题库/网页复习版/`。`md/` 是唯一内容源，
  根目录的原始 docx / pdf 不再解析；`assets/` 下 688 个图片文件（约 199 MB）
  一次性复制到 `assets/review/`，**全量保留原图**。
- **生成脚本** `build_review.py`：读 11 份 md，生成阅读页与 `assets/review/questions.js`。
  改图片路径 `../assets/...` → `/assets/review/...`；front matter 带
  `generated_by: build_review.py`，重新跑脚本即可幂等覆盖。
  `python build_review.py --dry-run` 只看提取数量，`--src` 可换交接目录。
- **slug 用英译连字符**（如 `paper-d-explained`），与机械题库同一约定；
  阅读页 permalink 与文件名不一一对应，改地址要同步改脚本的 `PAGES` 表。
- **题源与提取口径**（共 681 题）：09 复习笔记 148（A 段 90 + B 段 58）、
  07 复习课扩充 88（带逐步解析）、01 真题回忆 44、04 试卷 D 解析 35、
  10 MOOC 37、11 乐学 32、08 lamper 手册 20，另补 40 题（28 单选 + 12 判断，
  2026-12-14 加入，见下）、131 道单选（2026-12-14 第二批，见下）、20 道单选
  （2026-12-14 第三批，见下）与 86 题（2026-12-14 第四批，见下）。
  02 / 03 源材料没有答案，只做阅读页，不硬造判分数据。
- **科目分类标签（2026-12-14 加入）**：库内题目带 `subject` 字段——
  `ai`=人工智能与计算科学专业课（原有 404 + 回忆版 40，共 444），
  `cs`=计算机基础公共课（三批补充题 131+20+86，共 237）。前端据此在题卡与
  搜索卡上显示分色徽章（`.quiz-badge--subject-ai` 蓝 / `.quiz-badge--cs` 绿），
  筛选面板加「科目」一行（全部/人工智能/计算机基础），状态 `state.subject` 参与
  `buildPool()` 过滤并写进 URL（`?subject=ai|cs`）。**分类是数据驱动的**：引擎用
  `HAS_SUBJECT`（数据中是否有 subject）决定是否显示该行，机械题库（无此字段）自动
  隐藏，三页 HTML 都放了这行但只 AI 题库显示。改分类值/文案要同步 `SUBJECT_LABEL`
  与三页 chip 的 `data-value`。
- **补充题（2026-12-14，40 题）**：从一份考试回忆资料提取、按题干与现有 404 题
  去重后补入 `assets/review/questions.js`，id 前缀 `ai14-r-q`（405–444）。
  **按约定不标注、不展示该资料来源，也不把它作为站点可见文档**，只入库题目本身。
  每题带 AI 生成解析（`aiSolution:true`），答案逐题判定：单选写 `answerLetters`
  小写字母 + `answer` 文本，判断写 `answer`「对/错」。其中两组题干重名（「下列关于
  人工神经网络的说法正确的是」「以下说法正确的是」）但选项/答案不同，属原题原貌，
  交前端 `visuallyAmbiguous` 的「同题干·选项不同」机制区分，勿按题干去重误删。
- **补充题第二批（2026-12-14，131 道单选）**：从一份计算机基础题库资料提取，
  `第N题` + `A:`~`D:` + `答案：X` 的结构整段解析，4 套卷去重（跨卷内部重复 77 道）
  再与题干比对现有 444 题（0 重复），补入 `assets/review/questions.js`，
  id 前缀 `ai14-w-q`（445–575），`total` 444→575。**同样不标注、不展示来源、不作为
  站点可见文档**，只入库题目；每题带 AI 解析（`aiSolution:true`）。原文自带答案，
  唯一一处原文有误已修：第 54 题「CD-ROM 是指」原标「一次性可写入光盘」（那是 CD-R），
  改为「只读型光盘」并在解析中点明。这批属计算机基础公共课题（Windows/Office/网络/
  组成原理），与专业课同库，用 `subject: "cs"` 标签区分。
- **补充题第三批（2026-12-14，20 道单选）**：从一份带答案的练习题 PDF 提取，
  题号独立成行 + 题干行 + `A)~D)` 选项行（多个选项挤一行、长选项跨行），
  答案集中在卷末 `1~5 / 6~10…` 字典；解析时按 finditer 拆同行多选项、续行并入上一选项，
  20 题全部 4 选项齐全、与现有 575 题 0 重复，id 前缀 `ai14-p-q`（576–595），
  `total` 575→595。同样不标注/不展示来源、不作可见文档，每题带 AI 解析。
  **原文一处答案有误已修**：第 15 题「关系模型用什么表示实体联系」原标 D（树），
  树属层次模型，应为 C（二维表），已改并在解析中点明；第 4 题浮点规格化经位级核对
  确认 C 正确。其余 `.doc` 老格式（UTF-16LE 可读但选项连写无法可靠切分）、
  知识点讲义（无题）、无答案的练习二 PDF 均**未纳入**，避免切错引入错题。
- **补充题第四批（2026-12-14，86 题）**：从一份带答案的考试题集 PDF 提取，
  其 Word 2000 / Excel 2000 操作部分的题目区与文末答案表按题号一一对应（已验证
  题号连续无缺号重号），答案直接取原文答案表、不自行判断。4 处剔除：S9 选项按钮
  图标丢失、S26/S35 答案与软件事实矛盾、J19 判断答案与 Word 默认嵌入行为不符。
  净 86 题（56 单选 + 30 判断）与现有 595 题 0 重复，id 前缀 `ai14-o-q`（596–681），
  `total` 595→681，全部标 `subject: "cs"`、带 AI 解析。同批另 3 个 PDF（知识点总结
  讲义无题、选择题汇总选项连写切不开、题库 PDF 多数无答案）**未纳入**。
  这批题源是昨晚那几个读不了的 `.doc` 的 PDF 版本——PDF 排版规整才得以可靠提取。
- **补充题第五批（2026-12-15，41 题）**：从当前课程官方复习手册 PDF 里各章末尾的
  「乐学公共习题」提取（第 4～7 章：软件与环境 / 符号智能 / 机器学习与神经网络 /
  行为智能与群智能）。这批题**题干自带答案标记**（`（A）`/`（×）`/`【D】`），部分附
  简短解析；按题号切块、过滤页眉版权行、把跨页续行拼回选项后，与现有 681 题严格去重
  （0 重复），得 41 题（35 单选 + 6 判断），id 前缀 `ai14-t-q`（682–722），
  `total` 681→722，全部标 `subject: "ai"`、带 AI 解析。解析一律 AI 重写（教材自带
  解析仅作参考，且多为页眉噪音或残句，不直接入库）。**同样不标注、不展示来源、
  不作站点可见文档**，只入库题目本身。
  提取时两处易错已修：跨页的选项尾行会被页眉隔断（如「从而保持 / 体系结构的稳定性」
  需拼回 D 选项），以及答案标记后的解析文字会粘进题干/选项（需在答案字母处切断）；
  块 7 后半混入的「大学计算机基础（课程改革之前）」老题库无答案、选项连写不可靠，
  按既有结论**未纳入**。同目录的试卷 D、回忆版-24/2025、真题判断题均已在库，
  不重复添加；串讲视频/PPT、考试大纲、复习笔记为知识点讲义（无成题）未纳入。
- **补充题第六批（2026-12-16，593 题）**：从第三方刷题工具「期末大绩霸」
  （`JunBzG/dajiba`）的构建产物 `index.html` 里抠题库。它是**单文件离线工具**，
  全部题库内嵌在 `<script id="DATA" type="application/json">`（注意是 `DATA` 不是
  `QUIZ_DATA`），按 `courses[].questions[]` 分三门课；仓库只有成品 HTML，无源码/题库 JSON。
  克隆仓库（本机 `D:/szy/dajiba`）后用 `questions/extract.py` 可重复导出三门课 JSON
  （`ai-cs-a` 1056 / `xigai` 185 / `qmb` 369）。**本次只并人工智能 A，习概与启明杯暂不做。**
  - 去重口径：dajiba 正文 c1–c10 共 763 题；排除 c11（文档补充，原文无答案按通用知识补答）
    与 c12（Office 2000 老题）——撞既有「老计算机基础题放弃」结论。与题干按归一化
    （NFKC + 去标点/空白/题号/填空占位符）比对，明确重复 118 + 疑似重复 52（填空 `{{1}}`
    vs `____`、带括号注释等同题不同排版）共 170 题剔除，**净新增 593 题**，
    id 前缀 `ai15-dj-q`（723–1315），`total` 722→1315，全部 `subject:"ai"`。
    去重时「疑似重复」用题干前 14 字反查，逐条确认是同题才剔除，宁可少并不重复加。
  - 题型映射（dajiba 6 种 → 站上引擎）：`single`→`single`；`multi`→`single`+
    `multiple:true`+多字母；`judge`（T/F）→`judge`（对/错）；`fill`→`short`，
    多空的多个 accept 用 `//` 分隔（复用 `fillCorrect` 命中任一即可）；
    `calc` / `short`→`short` 且加 `keyMode:"terms"`+`keyTerms`+`keyMin`，走关键词判分。
  - **关键词判分**（新增）：`keyMode === "terms"` 的题，`keyTermsCorrect()` 把用户答案
    和每个 `keyTerms` 用 `normalizeFill` 归一化后做子串匹配，命中 ≥ `keyMin` 个即算对。
    43 道计算/简答的 `keyTerms` 逐题人工提取自 dajiba 官方答案的最终结果 / 核心要点
    （计算题取数值结果，keyMin 多为 1；简答题取关键术语，keyMin 多为 2）。
    `isAutoGradable` 与 `finishAnswer` 的 `short` 分支据此走关键词判分。
    关键词来自官方答案要点，仅用于判分；完整答案仍在 `answer`，解析在 `solution`。
  - **两层知识点标签**：`chapter`（c1–c10，c10 为「综合补充」跨章节）+ `points`
    （细知识点数组，取自 dajiba `topic`，过滤掉「通识题 / 第N周 / doc3」等来源标记）。
    c1–c9 的 topic 几乎每题一个精确知识点（图灵测试、补码求真值、KNN核心思想…），
    593 题里 418 题带细知识点；无细知识点的题（多为 c10 来源标记题）只能按章节筛。
  - **章节 / 知识点筛选 UI**：筛选条新增「章节」chip 行（由 `CHAPTERS` 从题库
    chapter 字段动态生成，机械题库无该字段自动隐藏）+「知识点」下拉（选项随章节联动，
    知识点多故用 select 不用 chip）。`state.chapter/point` 接入 buildPool / syncChips /
    syncFilters / URL(`chapter=&point=`) / `<前缀>Progress` 快照（v1→v2）。
    断点恢复时下拉选项随 state 重建。三页共用 app.js，机械题库不受影响。
  - **章节 / 知识点按学科隔离（2026-12-16 修正）**：原先章节 c1–c10 与全部细知识点
    都只属于 AI 题，237 道 CS 题既无 `chapter` 也无 `points`——选「计算机基础」后
    标签筛选完全对不上。修正分两头：
    - **数据**：给 237 道 CS 题（id 前缀 `ai14-*`，no 445–681）按题干关键词打一套
      独立 `points`（13 个：`Word/Excel/PowerPoint 文字处理/电子表格/演示文稿`、
      `计算机网络`、`计算机硬件组成`、`操作系统与软件`、`数据表示与编码`、
      `程序设计基础`、`计算机发展史`、`多媒体技术`、`数据库基础`、
      `计算机病毒与安全`、`计算机基础概念`）。这 13 个键与 AI 的 410 个知识点
      **零交集**，所以即便在「全部」学科下选任一知识点也只会命中对应那科。
    - **引擎**：`SUBJECT_POINTS` 按科收集、`HAS_POINT` 取代原 `HAS_CHAPTER` 决定
      知识点行显隐；`pointsForSubject()` 取某科知识点（AI 随章节联动，CS 无章节取全量）。
      知识点下拉在未选学科时用 `<optgroup>` 分成「人工智能」「计算机基础」两组，
      选定学科后只列该科；章节行在 `state.subject==="cs"` 时隐藏（c1–c10 是 AI 专属）。
      切学科时清空 `chapter/point` 并重建章节 chip，URL/断点恢复时若 `subject==="cs"`
      也清掉残留章节，`buildPool()` 对 CS 不施加章节条件。
  - **去重口径**：dajiba 1056 题与站上题库大量同源（回忆版、试卷 D、复习手册）。
    严格按题干归一化去重，**习概 / 启明杯未合并**；习概题库已导出到
    `questions/xigai.json` 待以后单独处理。解析在 `ai_solutions.json` 双索引同步。
  - **不标注来源、不建可见文档**：按既有约定，dajiba 仅作为题库输入，站点不展示来源、不说明来自哪个工具。
- **补充题第七批（2026-12-17，117 题）**：从用户给的 OCR 题库 Markdown
  （`大一计算机考试题库_20241205182731.md`，MinerU 从 PDF 转出）里按**2026 版考试大纲**
  筛选入库。大纲 PDF（`人工智能与计算科学A-考试大纲-2026.pdf`，用户本机
  `D:/szy/Books-PDF/大一上课件/`）共九章，与站上 `c1–c9` 一一对应。
  - **OCR 质量陷阱**：原文件编号 1–650 但实际只有 545 题（106/167/201–238 整段缺号），
    91 题无答案，选项大量粘连（`符c. 同一段落` 这种标号前无空格）。解析脚本先按
    `答案[:：]?[A-D]` 截答案，再宽松匹配 a→b→c→d 递增序列切选项，救回 388 道可还原题。
  - **大纲筛选（用户定：按大纲筛后加入 + 逐题写解析）**：388 道里绝大多数是 Word/Excel/
    Win98 菜单操作、网络应用（IP/域名/浏览器）、病毒、数据库——大纲九章没有这些内容，
    全部排除。只保留考点明确落在 c1 概述（计算机发展史/分类/应用/计算思维）、
    c2 数据基础（进制转换/ASCII/汉字编码/信息单位/多媒体/数模转换）、
    c3 计算基础（存储体系/CPU/外设/OS/文件管理/程序语言）的题，逐题人工判定 121 道，
    再剔除与现有题库严格重复的 4 道（旧题 80/586/45/636），**净新增 117 道**。
  - **字段**：id 前缀 `ai16-oc-q<原卷题号>`（如 `ai16-oc-q100`，可溯源、且与原号不冲突），
    no 1316–1432，`total` 1315→1432，全部 `subject:"ai"`、`single`。
    每题都带 `chapter` + `points`（31 个知识点键，如「计算机发展阶段/多媒体编码/
    数制转换/存储体系/字符编码/操作系统/文件管理」等）+ 逐题人工写的 `solution`（`aiSolution:true`），符合
    「新增题必带解析」规矩。  题干里 OCR 泄露的答案（如 `(. ROM 中 )`）已清洗成填空括号，
  保留 PC/CACHE 等正常术语括注。章节分布 c1 14 / c2 44 / c3 59。
  - **标签零交集教训**：新题初稿用了「计算机发展史」「多媒体技术」，与 CS 的 13 个
    标签撞名，会破坏上面的学科零交集保证（「全部」下选同名标签串科）。已把 AI 侧
    这两个改名「计算机发展阶段」「多媒体编码」，复查 AI 440 / CS 13 个知识点交集为空。
    **以后给任一一科加标签，都要先查另一科标签集合，保持零交集。**
  - **不标注来源**：与既往口径一致，站点不展示题库来源。
- **dajiba 工程机制备忘（2026-12-16 读其单文件 `index.html` 所得，仅记录、暂不落地）**：
  题库只取了数据，它刷题引擎里有几处思路值得本站以后借鉴，按价值排序：
  1. **间隔复习**：每次作答维护 `spacing[key]={last,due,n}`，答对按 `[1,3,7,14,30]`
     天递增到期（答错 30 分钟后重来）；抽题 `spacedPick()` 先给「未到期」的题降权、
     再按 `last` 从旧到新取，且 2 小时内首题不与上次相同。本站错题重刷目前只按错次
     排序，可借鉴这套到期机制；`state.records` 已有 `t`（最近答错时间），扩展成本低。
  2. **错题连对 3 次自动移出**：`wrong[key]={n,s}`，答错 `n++/s=0`，答对 `s++`，
     `s>=3` 即从错题本删除。本站错题只能手动移出。
  3. **存档码跨设备迁移**：`QMB2-<crc32>-<base64(UTF-8 JSON)>` 一串文本带走全部进度，
     带版本号 + 校验和；本站目前进度只在 localStorage，换设备即丢。
  4. **存储健壮性**：`STORAGE_OK` 启动时探测 localStorage，不可用时降级到内存存储
     （`safeGet/safeSet`），微信内置 WebView 禁用存储也能刷题；`STORE_CHAR_BUDGET`
     超预算时渐进丢弃最老的 `history`，写失败自动重试；另有只增不减的备份 key 兜底
     旧版误删。本站目前写入失败只是静默吞掉。
  5. **分点自评**：`points[]` 带 `weight`，`pointCoverage()` 按勾选得分点算覆盖率并
     转成星级；对应本站计算/简答的 `keyTerms` 关键词判分，可升级成逐点自评。
  6. **闪记 / 速览 / 模拟考** 等 13 模式与「多学科按权重混刷」属产品形态差异，
     本站定位不同，不做照搬。
- **抽取规则（2026-12-07 调整，救回 62 题）**：源里的写法比想象中杂，
  规则放宽过一轮：
  - 09-A 段：答案可以是**括号里的文字**（填空题，如「（ 操作码 ）」），不只单字母；
    选项分隔符支持 `A.` / `A．` / `A、` / `A)`；题干跨行时答案在续行里也能取到。
    题干行与选项行分开摘，选项不会混进题干。
  - 09-B 段：答案行兼容「正确答案是 X」与「正确答案：X」两种写法。
  - 10 MOOC：**按唯一题号配答案**（源里一道题常占好几行，按行序配会把一道题数成
    好几道、整组判成数量不符被丢掉）；配对后仍要校验题型，答案字母对不上选项就整组跳过。
  - 07 综合题：答案不在「答案：」行，而在同题号的「### 综合题 N 解答①/②」块里。
  - 11 乐学：答案写在题干开头时（如「（ 寄存器 ）是用来……」），题干在答案之后。
  - id 一律用**源里的题号**，不用「入库序号」；11 的题号会重头再来，id 带上套数
    （`ai11-s2-q7`），否则不同套的题会撞 id、共用一份解析。写库前还有一道
    `dedupe_ids()` 兜底查重。
- **怪题机制**：抽出来但**不该入库**的条目单独挑出来，判定见 `build_review.py` 的
  `odd_reason()`：题干超过 120 字（混进大段讲义正文）、题干出现两处以上题号（多题粘连）、
  选择题答案字母不在选项里、答案是单个数字或「略」（多半是把原文件的序号当成了答案）、
  题干与其它题重复；另外 `MANUAL_ODD` 是人工复核后追加的条目。
  怪题**不进题库**，写到 `assets/review/odd_questions.json`，并生成
  `AI题库怪题清单.docx`（Word，需要 python-docx，没有就只出 JSON）供人工定夺。
  入口页与刷题页的手写题量要跟着实际入库数改。
- **AI 解析**：源材料没附解析的题，解析写在 `assets/review/ai_solutions.json`，
  由脚本读入后写入 `solution` 字段并置 `aiSolution: true`。
  **标注不写进正文前缀**（前缀会在展开详解时先看到免责声明、干扰阅读），
  而是由前端在详解末尾渲染成 `.quiz-badge--ai` 胶囊「AI 生成解析 · 仅供参考」；
  搜索结果卡、导出 .md、打印 PDF 同样在末尾标注。前端 `solutionText()` 会剥掉
  旧数据里残留的前缀，`isAiSolution()` 兼容 `aiSolution` 字段与旧前缀两种形态。
  该文件结构是 `{ "by_id": { id: 解析 }, "by_stem": { 归一化题干: id } }`：
  先按 id 找，找不到再按题干找 —— 抽题规则改了导致 id 位移时，解析不会丢。
  脚本每次生成后会把用到的解析回写进这个文件（自维护）。
- **题干里的答案引导括注**：源材料个别题在题干末尾用括号写出答案或判断依据
  （如「以太网是典型的总线型局域网」「操作码和地址码」），刷题时等于直接泄题。
  这类括注从 `stem` 移除，以「（原题括注：…）」原样追加到 `solution` 末尾；
  判断题只删泄题的括注，保留作答用的「（ ）」。
  因 `ai_solutions.json` 同时按 id 与归一化题干索引解析，改题干后要同步更新该文件
  的 `by_id` 解析与 `by_stem` 键，避免以后回填时丢失或错位。
  当前处理：ai09-a-q30、ai09-a-q33、ai10-3-j-9、ai10-3-j-10。
- **机械题库的 AI 解析**：规则是「有图不解析、无图且无官方解析可补 AI 解析」。
  217 道无图无解析题里，9 道「根据图中尺寸用 AutoCAD 测量」依赖图形、数据里又没图，
  无法解释故排除；其余 208 题逐题撰写解析，同样以 `aiSolution: true` 标注，
  合并进 `assets/quiz/questions.js` 并同步 reasonix 源目录。
- **刷题页配置**：`data-quiz-data="AI_QUIZ_DATA"`、`data-quiz-storage="ai_quiz"`、
  `data-quiz-base="/artificial-intelligence-review/question-bank/"`、
  `data-quiz-img="/assets/review/"`。storage 前缀必须和机械题库不同，否则错题与统计会串。
  引擎、样式仍是 `/assets/quiz/app.js` 与 `quiz.css`，不复制第二份。
- **反馈**：刷题页只用 `data-quiz-email-user` / `data-quiz-email-domain` 两段当
  「是否显示反馈按钮」的开关；点按钮跳全站统一的 `/feedback/` 页，带
  `no/id/type/stem/from`，反馈页回显题目、按题号预填邮件正文。
  两个邮箱（优先学号 + 备用）连同「复制」按钮只在 `/feedback/` 页出现——
  刷题页底部只有题量元信息行与每日一言，不放任何可点的反馈元素。
  **邮箱不做明文**：HTML 里只有用户名与域名，`@` 由 `/feedback/` 页的内联脚本
  用 `\u0040` 拼接后写入 `textContent` 与 `mailto`，源码里搜不到完整地址与 mailto
  链接。主页邮箱同理，由 `homepage.html` 读 `_config.yml` 的 `email_user` /
  `email_domain` 拼接。
  题库页的介绍层不放回主页链接。
- **页眉/页脚/水印去重**：PDF 转 md 会把每页的免责句、水印一起带进来（02 号材料
  同一句「注：该回忆版…」重复 8 次，06 号全是 `BITFJH` 水印变体）。`build_review.py`
  的 `drop_page_boilerplate()` 按**种类**各留一次：只认「注：」开头的句子与纯大写
  水印，正文里成对出现的句子（如「课件依据（PDF页码）」）不动 —— 不要改成按原文
  去重，水印每页字数不同，逐字比对会留下七八个变体。
- **来源展示**：每份阅读页正文保留原文件的 `> **来源标注**`，入口卡片也写明免责说明。
  08 是 CC BY-SA 4.0 作品，署名（BirdT 学习社，2024 年版，协议链接，已作格式转换）
  在卡片、页脚和正文三处保留；从它提取的题目属于演绎作品，沿用同一协议。
- **公式**：刷题页是独立 html、不引 MathJax（与机械题库同），部分填空题的解析里
  留着 LaTeX 源码也原样显示；完整的公式排版在阅读页（那里有 MathJax）。
- **单向入口**：题库区块（`quiz.html`、`review/index.html`、`review/questions.html`
  与 11 个阅读页）**不放任何回主页的链接** —— 页脚也不放，`href="/"` 一出现就是错的。
  - 三个独立页没有顶栏，「返回」按钮也不渲染（`#note-back-btn` 不存在），天生没有出口。
  - 11 个阅读页是 `layout: note`，顶栏头像本来链到主页：`build_review.py` 给它们写
    `home_link: false`，`note.html` 据此渲染成**不带 `href`** 的 `<a>`（保留头像与昵称，
    但没有链接语义、不进 Tab 序列，`notes.css` 里 `:not([href])` 也去掉了手型）。
  - 同一个开关还把顶栏的「返回」按钮**整块不渲染**（`#note-back-btn`）：那个按钮按会话栈
    回上一页，栈顶是主页时就会把人送回去。按钮不存在，就没有绕回主页的路。
    代价是复习区块内也没有「返回上一页」，用浏览器后退或入口页卡片重进。
  - 新建题库或新增复习材料，照这个规矩来：别在页脚加「← 回主页」，别给阅读页开口子。
- **材料导引**：入口页 `review-hero` 下面一行 `.review-source` 写明「材料来源于
  北理工 bitshare 云盘共享文件夹」并给出文件夹链接（需校内账号）。这是唯一的
  外部来源入口，别在卡片里再逐个贴盘符路径 —— 盘上文件会被清理，本站留的是副本。
- **首次加载提示（只说一次）**：题库数据整份同步加载，头一回必然慢几秒
  （机械 1033 题 446KB、AI 681 题 405KB，都是未压缩；图片按需加载），不提示读者会以为卡死了。
  - 两处文案：入口页刷题卡 `.review-practice-tip`、题库首页 `.quiz-home-tip`，
    默认**可见**放在 HTML 里 —— 数据还在下载时它就已经在屏幕上了。
  - 只出现一次：`<head>` 里一段脚本先读 `localStorage[<前缀>SlowLoadSeen]`，
    命中就给 `<html>` 打 `data-quiz-slow-seen`，两条 CSS 把提示藏掉（**在渲染前**，
    不会先闪一下）；`app.js` 数据就绪后（`markSlowLoadSeen()`）写这个键并打标记，
    所以本次会话里提示随加载完成一起消失，下次进来压根不出现。
  - 键名 = `#quiz-app` 的 `data-quiz-storage` + `SlowLoadSeen`（`quizSlowLoadSeen`
    / `ai_quizSlowLoadSeen`）：**改前缀时头部脚本要一起改**，否则提示会一直出现。
  - 隐私模式读不到 localStorage：照常提示一次，不报错。
- 题量文案在 `review/index.html`、`review/questions.html` 里是手写的，改题库数据后要同步改。
  题目数据校验：`python quiz_validate.py --data assets/review/questions.js --no-img`。

### 4.11.1 机械工程基础「课程课件」
| 地址 | 内容 | 文件 |
|---|---|---|
| `/mechanical-courseware/` | 入口页：11 份课件分 4 组卡片 + 关键词筛选，独立 html | `mechanical-courseware/index.html`、`assets/review/review.css`（复用 AI 复习页样式） |
| `/mechanical-courseware/<slug>/` | 11 份阅读页，Jekyll 原生渲染 Markdown | `mechanical-courseware/*.md`（一次性转换，非脚本每次生成） |

- **源课件**：`D:\szy\TemporarySend\课件\课件\` 的 10 份 PDF（6 份原生 PDF + 4 份由 PPTX
  用 PowerPoint COM `SaveAs(..., 32)` 转成带回写文本层的 PDF，也放回原文件夹）。
  PPTX 转出的是**可选中文本的 PDF**，不是图片扫描件 —— 这样 md 里既保留整页图、
  正文文字也能复制。
- **转换口径**：`convert_mech_courseware.py`（临时脚本，不入库）用 PyMuPDF 逐页
  `get_pixmap(Matrix(1.5,1.5))` 存 PNG（1096 页约 218 MB），`get_text()` 提正文，
  按 AI 阅读页同格式写 `<!-- Page N -->` + 文本 + `![page N](/assets/review/mechanical/<slug>/extracted/image-NNN.png)`。
  PNG 分辨率取 1.5x：工程制图线条要清晰，1.0x 会糊，2.0x 体积翻倍收益有限。
- **front matter**：`layout: note`、`home_link: false`、`courseware_group`（仅元数据，
  note 布局不读），permalink 是英译连字符。图片在 `assets/review/mechanical/<slug>/extracted/`。
- **追加 bitshare 课件**：`D:\szy\TemporarySend\机械工程基础课程重要知识点梳理-ZJL.pdf`
  （162 页，PowerPoint 导出、带文本层）转成 `mechanical-courseware/key-points.md`，
  slug `key-points`，入口卡片单列「复习梳理」组。来源标注写 **bitshare**：
  front matter 的 `source_note`、正文首行「来源标注」、入口卡 `review-badge`
  三处都写明；转换口径同机械（1.5x JPEG-90），162 张图约 17MB。
- **入口页**除了卡片与筛选，还复用 AI 页的 `review-practice` 刷题卡指向机械题库，
  并 include 同一套 `giscus.html` / `theme-toggle-script.html` / `back-nav.html`。
  全部用 `<div class="review-*">` 避开主题元素选择器骨架（同 4.11 的坑）。
- **页脚清洗**：源 PDF 每页带 `/ 155`、`60` 这类页码与章标题行，混进正文很脏。
  `clean_footers.py`（临时脚本）逐页删 `/ N` 整行 + 首尾 6 行内的孤立页号（等于页号），
  其余行原样保留；校验每页平均只减 1～3 词、无异常跌幅，正文没被误删。
  AI 串讲同样清掉首尾的「网络开拓者协会 / 大计基串讲 / 日期 / N / 360」。
- **图片优化**：PNG 1.5x 共 200MB，改 JPEG-90（1.5x 不变）后 85MB， md 引用同步 `.png→.jpg`。
  实测 JPEG-90 下剖面线、中心线、尺寸标注都清晰无噪点；机械图虽是线条，质量 90 足够。
  AI 课件用 1.2x JPEG-82 因其示意图更简单。
- **为什么不转纯文字**：机械均字/页只有 29～89、过半页低于 40 字、每页 3.5～5.8 张图，
  文字只是图的标签，去掉图就只剩「零件图 -零件视图」空壳，读不懂。与 AI 串讲（0 图、
  20 万字）相反，机械必须保留整页图。
- **校验**：`python <临时脚本>` 逐份比对页数=图片数=无缺失图、入口 10 链接与 10 份 md
  permalink 一一对应。本机无 Jekyll，按 2.4 约定不做渲染验证。
- 首页 `index.md` 的「工具 / Tools」里加了课件入口那一行。

### 4.11.2 人工智能课程课件（并入 4.11 入口页）（已归档）
- 源：`D:\szy\TemporarySend\人工智能课件\人工智能课件\`，15 份 PDF 转成
  `review/ai-courseware/*.md`，permalink 前缀 `/artificial-intelligence-review/ai-courseware/<slug>/`；
  图片在 `assets/review/ai-courseware/<slug>/extracted/`。**不新建入口页**，
  在 `review/index.html` 的「笔记」分组后加一个「课程课件」分组卡片（共 15 张），
  计数 11→26，首页那行的描述同步。
- **重复排除**：`人工智能与计算科学 - 考试题库 - 回忆版(2).docx` 与现有
  `exam-bank-recall.md` 内容相同（开头、题序一致），按使用方要求不重复入库。
- **文字 / 图文分流**（按每页均字与均图判定，不是按文件名猜）：
  - 纯文字版（不出图）：`2025大计基串讲`（1128 页、20 万字、均图 0）、考试大纲 2025、
    3 份上机安排 —— 共 1133 页。串讲页脚的署名邮箱 `zhouxd[at]bit.edu.cn`
    （原为明文），按全库只留两个联系邮箱的要求改 `[at]`。
  - 图文版（保留整页图）：前言 + 第 1～9 章课件 —— 889 页。图是示意图 / 公式截图 /
    Agent 小镇等实质内容，去掉读不懂，**不能为了省体积丢图**。
- **图片口径**：1.2x JPEG-82（1152×648）。先按 1.5x PNG 试出 264MB，改 JPEG 后 87MB；
  PPT 导出的课件图形复杂，PNG 比 JPEG 大 4 倍以上。机械课件（4.11.1）用 PNG 是因为工程图
  线条要清晰；这里的示意图 JPEG 足够。
- 卡片上「文字版 / 图文版 · N 页」徽章是手写的，新增课件时要同步改卡片与计数。
- 校验：纯文字页 0 图、图文页页数=图数、无缺失图；入口 15 链接与 15 md permalink 一一对应；
  新内容无明文邮箱。本机无 Jekyll，按 2.4 不做渲染验证。

### 4.11.3 访问统计（Cloudflare Web Analytics + 每日 MD 报告）

> **Hugo 切流后口径**：注入点不再是 include，而是 `layouts/_default/single.html` 与 `static/` 各页内联的 CF beacon；脚本读写路径统一改为 **`static/assets/stats/`**（前台 URL 仍是 `/assets/stats/today.json`），详见 1.1.1。下列 include / `_config.yml` 描述属历史档案。

- **注入点只有一个 include（历史）**：`_includes/site-analytics.html`，在 **6 个页面**
  的 `{% include back-nav.html %}` 之后引入：`_layouts/note.html`、`_layouts/homepage.html`、
  `quiz.html`、`review/index.html`、`review/questions.html`、`mechanical-courseware/index.html`。
  后 4 个是 `layout: null` 独立页、不走布局——**只改布局会漏掉一半**。
- **CF beacon**：`_config.yml` 的 `cf_analytics_token`（只上报用，公开写源码无妨）。
  beacon 只负责发数据，**不能读**；逐页报表在 CF 面板看，或用下面的脚本导出。
- **前台「今日访客」小字**：`show_today_visitors: true` 时显示，读
  `assets/stats/today.json`（由每日脚本写入），取不到就整块 `hidden`、不留 0 占位。
  样式写在 include 内联（4 个独立页各有自己的 CSS，没有公共自定义样式表）。
- **每日报告脚本** `tools/daily_report.py`（已加入 `_config.yml` 的 exclude）：
  - 凭证从环境变量读：`CF_API_TOKEN`（权限 Account→Analytics→Read）、`CF_ACCOUNT_ID`，
    不写进源码。
  - GraphQL 端点 `https://api.cloudflare.com/client/v4/graphql`，dataset
    `rumPageloadEventsAdaptiveGroups`（按 `requestPath` / 国家 / 来源 / 设备聚合）、
    `rumPerformanceEventsAdaptiveGroups`（加载性能，单位微秒）。
    **统计口径是北京时间自然日（UTC+8）**：日报里的日期是北京日期，
    查询区间换算成 UTC 为「前一天 16:00 → 当天 16:00」左闭右开，
    默认统计**北京昨天**（脚本 `beijing_yesterday()` + `utc_window()`）。
    这样北京 00:00 一过即可取到完整的前一天，比 UTC 自然日口径早 8 小时出报表。
  - runner 内临时产物：`stats/YYYY-MM-DD.md`（总览 / 逐页 PV / 国家 / 来源 /
    设备 / 性能）、`assets/stats/history.json`（按日期 upsert、倒序、留 90 天）、
    `assets/stats/today.json`（首页公开「今日访客」小字）。
    **前两者是明文、被 .gitignore 排除，绝不入库**；只有 `today.json` 明文入库。
  - 日报不再有 permalink——它只是加密脚本的输入，解锁后在浏览器里渲染。
    `stats/index.md` 是固定的解锁页空壳，脚本重跑也只会覆盖成 front matter + 一行 include。
  - **维度字段名按 CF schema**：`refererHost`（单 r，不是 referrer）、`deviceType`、
    `requestPath`、`countryName`、`requestHost`。写错 GraphQL 直接报错，
    曾误用过 `referrerHost` / `clientDeviceType`。
  - `python tools/daily_report.py --dry-run` 只打印将查询的日期，不请求。
- **定时任务**：`.github/workflows/collect-daily-stats.yml`（2026-12-12 由
  `daily-stats.yml` 改名而来，见下文根因），统计**北京时间前一天**。
  2026-12-13 起定为 **4 个触发点**：北京 01:23（主）/ 02:47（凌晨备份）/
  09:37 / 17:41（cron 用 UTC，注释写对应北京时间）。此前因担心 GitHub 不派发
  曾铺 48 点/天， schedule 恢复后证实没必要——14 次触发守卫生效、只有 1 次
  真正写库。所有点靠 `today.json` 的 `date` 守卫去重（目标日期用 Python 按
  北京时区算，不用 `date -u`）：先跑成功的写入目标日期，当天其余全部跳过，
  不会重复打包/提交；某次失败由下一个点自动重试。手动指定 `date` 补跑永远
  不跳过。`concurrency` 保证同一时刻只跑一个 job，避免并发 push 冲突。
  - **2026-12-21 统计产物进了 main 却没上线（根因 + 修复）**：统计 workflow 用
    `GITHUB_TOKEN` 提交 `vault.enc` / `today.json`，GitHub 的内置防循环机制规定
    这种 commit **不触发其它 workflow**，所以 `deploy-hugo.yml` 不跑，线上 Pages
    停在旧产物（12-20 的数据已进 main，线上仍是 12-19）。修法：提交步骤加
    `id: commit` 并输出 `pushed=true/false`，新增一步「触发站点重新部署」，
    仅在真正推送后通过 REST API `POST /actions/workflows/deploy-hugo.yml/dispatches`
    触发 `workflow_dispatch`（ref 为 `main`）；`permissions` 加 `actions: write`。
    用 token 触发 dispatch 不受「token commit 不触发 workflow」限制，且由 token
    触发的部署不会级联触发别的 workflow，无循环风险。不动用 PAT，避免额外密钥与过期问题。
  - **2026-12-11 查清 + 解决：定时不触发的根因是仓库当时为 fork**
    （`TenCircle10/tencircle10.github.io` fork 自 `yaoyao-liu/minimal-light`）。
    GitHub 官方明确：「When a public repository is forked, scheduled workflows
    are disabled by default」。当时 workflow `state=active`、手动
    `workflow_dispatch` 也正常，所以曾误判成「整点被丢弃」；实际 2026-12-10 / 11
    的 `schedule` 事件一次都没产生。改 cron 时间、加错峰都无用。
    **已解决**：2026-12-11 通过 Settings → General → Danger Zone →
    **Leave fork network** 脱离 fork（GitHub 无对应 REST API，需 UI 操作；
    API 随后显示 `fork: false`、`parent: null` 即生效）。脱离后改一次 workflow
    注释触发 GitHub 重新注册定时事件。
  - **2026-12-12 定时仍不派发 -> 全天高频点位**：detach 后 API 显示
    `fork:false`、workflow `state:active`、Actions 页无启用横幅，但 12-12 凌晨
    仍是 0 个 `schedule` run（全部 `workflow_dispatch`），确认 detached 后
    schedule 依旧没恢复。按 szy 要求「每个小时两次、随机时间、直到生成为止」，
    改为 48 点/天。`workflow_dispatch` 手动触发本身正常（拉取/加密/提交均成功），
    说明问题只在 GitHub 是否派发 schedule，脚本链路无故障。手动补跑要**一次一个**、
    等前一个跑完再触发，否则两个 run 会并发 `git push` 冲突（表现为「提交统计产物」
    步骤 failure，但数据已拉到）。
  - **2026-12-12 schedule 从未派发（真正根因）-> 改 workflow 文件名**：查全量 run，
    历史 214 条里 `event=schedule` 总数恒为 0（API `?event=schedule&per_page=1`
    的 `total_count`），不是延迟/整点丢弃，是从未注册 cron。仓库曾为 fork，
    GitHub 对 fork 默认禁用 schedule；detach 后同名 workflow（ID `447104266`）
    的调度注册未随之重建——API 显示 `state:active`、`workflow_dispatch` 触发
    返回 204 正常，但调度器始终没注册 cron。故改 cron 时间、加多点位都无用
    （调度器根本没在读这个文件）。注意：`POST .../workflows/{id}/{disable,enable}`
    返回 404 不是判据——对所有 workflow（含正常的 pages）都 404，是本机 token 的
    普遍现象。**解法：重命名 workflow 文件**（`daily-stats.yml` →
    `collect-daily-stats.yml`，用 `git mv`），GitHub 会分配全新 workflow ID 并
    重新注册 schedule。验证：旧 ID 变 `state:deleted`，新 ID 在
    `GET /actions/workflows` 中为 `active` 且指向新路径；再通过
    `?event=schedule` 从 0 变 ≥1 确认真正派发。
  - **2026-12-12 探针诊断（结论已被推翻，留作记录）**：改名后当时等 13:28、
    13:55 两点 `?event=schedule` 仍为 0，遂加临时探针 workflow
    （`schedule-probe.yml`，`*/5 * * * *`，只 echo 一行），两个 5 分钟点后
    run 仍为 0，一度误判为「仓库级 schedule 被 GitHub 停用、改名无效」。
    探针按约定用完即删（提交 `2234e66` 加、`91ef4de` 删）。
  - **2026-12-13 真相：改名有效，只是调度注册延迟约 15 小时**：改名发生于
    12-12 13:20（北京），首个 `schedule` run 出现在 12-13 04:53（北京），
    相隔约 15 小时——GitHub 给新 workflow 注册 cron 有较长延迟，探针（只等
    了几分钟）和当时短时观察都太早，才误判为停用。截至核查 `event=schedule`
    已累计 14 条、全部成功，改名修复确认生效。**教训：workflow 改名/新建后
    别用分钟级探针下结论，至少等十几小时再看 `?event=schedule`。**
    随后按 szy 要求把 48 点/天降为 4 点/天（凌晨主+备份、白天两点），
    因守卫生效后高频纯属浪费。
  - **2026-12-11 口径前移**：原按 UTC 自然日、北京 09:00 跑，数据要隔 1 天才全；
    改按北京时间自然日、北京 01:00 跑。原因是用户希望「越早越好」，而北京 00:00
    一过就有一整天完整数据（UTC 16:00 已覆盖）。注意：只提前 cron 不改口径会导致
    UTC「昨天」= 北京「前天」，看到的是两天前数据——必须口径与 cron 一起改。
  - 凭证走仓库 **Repository secrets**：`CF_API_TOKEN`（Account→Analytics→Read）、
    `CF_ACCOUNT_ID`，在 workflow 里以 `env` 注入，源码不存明文。
  - workflow 权限 `contents: write`，跑完只提交 `stats/index.md`、
    `assets/stats/{vault.enc,unlock.js,today.json}`（有变更才 commit）。
    显示页 `stats/view.md`、`assets/stats/view.js`、`_includes/stats-view.html`
    是静态文件，**不进每日 add 列表**，改它们不会被自动化回滚；
    `write_index()` 也只重写 `index.md`，同样不碰 `view.md`。
    `concurrency` 防并发写同一批文件。
- **报表加密（密码保护）**：szy 要求 `/stats/` 只有本人能看，但站点是纯
  `github.io`、DNS 不在自己手里，Cloudflare Access 套不上；Secret 也不能直接当
  登录密码（访客要输入就必然发到浏览器）。故采用**前端加密 + 本机解密**：
  - `tools/encrypt_stats.js`（Node 内置 crypto，无第三方依赖）：密码取环境变量
    `PASSWORD`（仓库 Repository secret，szy 指定这个名字），
    PBKDF2-HMAC-SHA256 / 20 万轮 / salt 16B 派生密钥 → AES-256-GCM / nonce 12B，
    把 history + 各日日报 MD（转 HTML）打包加密成 `assets/stats/vault.enc`（入库）。
    **密码只有两份**：szy 脑子里 + 仓库 secret，源码/产物都不含。
  - **历史跨 runner 累积（2026-12-11 修）**：明文 `history.json` 不入库，Actions
    每次都是全新 checkout，所以原来每天打包出来都只有一天（「只有昨天、没有前天」）。
    现在 `encrypt_stats.js` 打包前先用同一密码解密仓库里**上一版 `vault.enc`**
    （AES-GCM 的 tag 在密文尾部，参数与浏览器端严格对称），把旧 `days` 与本次
    runner 新生成的 `fresh` 按日期 `Map` upsert、倒序留 90 天，再重新加密。
    同日期以本次为准（手动补跑旧日期也能正常合并）；旧日报的 `report_html`
    已在密文里，无需重读 `stats/*.md`。解密失败（首次/改密码/文件坏）退化为空表
    并打 warn，不让一次失败卡住整套流程。
    **注意**：该修复 2026-12-11 晚才推送，GitHub 定时自 detach 后尚未触发过，
    所以修复代码一次都没在 Actions 里跑过；此前 12-10 打包的 9 号数据已被
    12-11 那次（旧脚本、空历史）覆盖，报表里只剩 10 号。Cloudflare 明细留约 7 天，
    在 Actions 页手动 `workflow_dispatch`、日期填 `2026-12-09` 补跑即可找回，
    新逻辑会按日期合并而非覆盖；也可顺手补跑更早日期。
  - **两个网址（2026-12-11 拆分为登录页 + 显示页）**：
    - `/stats/` = 解锁页：`stats/index.md` 只有 front matter +
      `{% include stats-unlock.html %}` 一行（由 `write_index()` 生成，
      **每日脚本只覆盖这个空壳**）；UI 在 `_includes/stats-unlock.html`。
      只放解锁表单与元数据说明，**不含任何报表 DOM**。
    - `/stats/view/` = 显示页：`stats/view.md`（静态文件，**不被每日脚本覆盖**）
      + `{% include stats-view.html %}`。只放等待态提示、`#stats-meta`、
      `#stats-view`。直接访问或刷新只显示「请回解锁页」，不泄露数字。
    - 两页 front matter 都写 `math/toc/giscus: false`，不加载公式/目录/评论。
      样式共用 `assets/stats/stats.css`（独立文件，亮/暗色都适配）。
  - **postMessage 数据流（登录 → 显示）**：解锁页在 submit **同步阶段**开窗
    `window.open("/stats/view/", "stats-view")`——必须在用户手势内，晚于异步
    回调会被弹窗拦截；固定窗口名让重试复用同一标签。解密在异步回调里完成，
    成功后 `postMessage({type:"stats-data", data}, origin)` 给显示页；显示页
    `view.js` 校验 `e.origin === location.origin` 且 `e.source === window.opener`
    后调用 `StatsReport.render(data)`。密码错误时解锁页发 `stats-error`，
    显示页把提示写进等待态。
    - **就绪握手防丢消息**：显示页脚本加载完就向 opener 发 `stats-ready`；
      解锁页记 `viewReady`，解密完记 `pending`，两边都满足才 `sendData()`。
      任一顺序（先解密 / 先就绪）都能送达。
    - **安全**：数据只在两个标签页内存里传递，不落 localStorage/cookie，
      不请求任何接口；刷新显示页即失效，需重新解锁。显示页不含密码与解密逻辑。
  - **渲染分层**：`assets/stats/render.js` 暴露 `window.StatsReport`，负责 KPI、
    SVG 图表与元数据；`assets/stats/unlock.js` 只管解密与开窗；
    `assets/stats/view.js` 只管接收数据与渲染调度。
    三个脚本里 render 必须在各自页面脚本之前引入。
    旧密文没有 `meta` 字段时，render.js 用内置默认值兜底。
  - **为何拆两页**：原来解锁与显示挤在 `/stats/` 一个网址，用户反馈图表卡片
    重叠且呈半透明（疑似旧版两列 CSS 缓存 / 登录态 DOM 干扰）。拆成独立网址后
    显示页是全新 URL、干净 DOM，绕开旧缓存，布局不再受登录态影响。
    改完未做本地模拟渲染（遵循 szy「上线效果自己看」约定），由用户在线上确认。
  - **图表**（纯内联 SVG，无第三方库）：访问趋势柱状+纯折线组合（7/14/30 天 / 全部切换）、
    设备构成环形图、流量来源条形图、热门页面 Top 8、国家/地区 Top 8、
    加载性能 P50/P75/P90 条；下方还有「每日明细」表与「全部日报」折叠。
    维度明细来自日报 MD 里的维度表格（`parseReport()` 用 DOMParser 读表），
    **不依赖新密文的结构化字段**，旧 vault.enc 也能画出同样的图。
  - **图表排版**：所有图表面板单列排布（两列会把 720 宽的 SVG 压到半宽，
    轴文字与标签挤成一团）；条形图标签区 200px、最多 12 字截断，行高 38px，
    文字 14px；趋势图 X 轴最多 6 个标签；每日明细表套 `stats-table-wrap`
    横向滚动。改 SVG 尺寸时同步改 `stats.css` 里的 `stats-svg-*` 字号。
  - **字号（2026-12-11 上调）**：`stats.css` 里最小字号从 `.7rem`/11px 提到
    `.86rem`/13px——元数据标签 `.86rem`、值 `.98rem`，KPI 提示 `.82rem`，
    图例/表格 `.92rem`，SVG 轴 13px、标签/数值 14px，页脚 `.86rem`。
    条形图行高、基线、标签截断阈值在 `render.js` 的 `barSvg()` 里配套调整，
    改字号时两处必须同步，否则文字与条形会错位。当前版本号：
    `stats.css?v=9`、`render.js?v=15`、`unlock.js?v=4`、`view.js?v=1`，
    递增绕开缓存。导出 HTML 实时 fetch 该 CSS 内联，网页/下载同效。
  - **趋势图（2026-12-13 定为柱状 + 纯折线组合）**：`trendSvg()` 先按每日 PV
    画渐变柱子（槽宽自适应、柱宽上限 34px，PV=0 留 2px 底边），再把**纯折线**
    （`linePath()` 用 `M`+`L` 直线段依次连各柱顶）叠上去，五条淡网格线。
    **不用贝塞尔平滑**：早先用「相邻点中点作二次贝塞尔控制点」的画法，曲线不经过
    中间数据点，柱顶与折线错位、段间还会夹平直横线；用户明确要求「纯折线」，
    改为直线段连接，折线严格穿过每个柱顶。当前归档天数少、折线点稀，
    平滑曲线暂不启用，待数据量足够、用户通知后再换。
    柱顶数值标注按可用宽度算步长，保证标签间隔 ≥ 30px 防重叠，最新点始终标注
    并加重。数字用 `paint-order: stroke fill` 垫卡片底色描边，压在柱顶/折线上仍清晰。
  - **全量趋势（2027-01-01 新增）**：趋势分段按钮加「全部」（`data-days="all"`），
    从第一天到今天的所有日报 PV 都进入折线。`trendSvg(days, full)` 在 `full`
    或天数 > 45 时切到 `lineOnly` 模式：省略柱状与密集圆点/数值标注，仅保留折线、
    峰值与最新点标注，X 轴最多 6 个标签；跨年时标签从 `MM-DD` 改为 `YY-MM-DD`
    避免年份歧义。折线仍用 `M`+`L` 直线段穿过每一天，不做平滑或抽稀数据。
    相关样式在 `stats.css` 的 `.stats-trend-bar` / `.stats-trend-line` /
    `.stats-dot` / `.stats-point-value`。
  - **日报 front matter 不入库正文（2026-12-13）**：日报 MD 开头是 Jekyll
    front matter（`---` 包裹），早期 `mdToHtml()` 逐行转换时把它当正文渲染，
    展开「全部日报」会看到 `---`/`layout: note` 等原始配置。生成端
    `encrypt_stats.js` 的 `mdToHtml()` 开头跳过 `---…---` 块；渲染端
    `render.js` 的 `reports()` 用 `stripFrontMatter()` 兜底剥掉旧密文里已带
    的那段（正则匹配首尾 `<p>---</p>`），不用重新加密也能干净显示。
  - **周期聚合（2026-12-13 新增）**：显示页「周期聚合」面板支持
    按周 / 月 / 年 / 全部切换（按钮 `data-gran`，默认按月），核心是
    `render.js` 的 `aggregateBy(days, gran)`：PV 与页面数按周期求和、日均取
    `round(PV/天数)`；ISO 周用周四归属法（`isoWeekKey()`，纯 UTC 计算不受本地
    时区影响）；维度明细把周期内各日 `parseReport()` 的结果按 label 累加
    （性能 perf 是毫秒数、不可相加，不纳入聚合）。聚合面板复用 `barSvg()` /
    `donutBlock()` / `panel()`，全部 `<div>`；切换只重绘 `#stats-agg-body`，
    不改报表 DOM 结构。导出 HTML 会带上当前选中的聚合视图。
  - **面板标签禁用 `<section>`（2026-12-11 二次修复）**：拆两页后显示页仍重叠，
    根因是主题 `_sass/minimal-light.scss` 的元素选择器
    `section { width:650px; float:right; padding-top:4em; ... }`（桌面 >960px 生效），
    报表面板用 `<section class="stats-panel">` 被命中，全部右浮动互相遮挡。
    解锁页早期无 `<section>` 面板故排查不出来。修复：
    `render.js` 的 `panel()` 与趋势/全部日报面板、两个 include 的卡片一律改用
    `<div>`（`stats.css` 里 `.stats-shell section{float:none;width:auto}` 作兜底）。
    **教训：本主题下写新块级容器优先用 `<div>`/`<main>`/`<nav>`，
    `<section>`/`<header>` 会被侧边栏布局的元素选择器命中**（见本文档开头约定）。
  - **元数据卡片**：数据源、主机、统计口径、更新频率、留存策略、UV 说明，
    解锁前就显示（不含任何数字）；解锁后补上数据区间、覆盖天数、打包时间。
    这些值由 `tools/encrypt_stats.js` 的 `META` 写进密文，render.js 有同名默认值。
  - **两条本地出口**（szy 要「双击就能看本地日报」）：
    1. **网页下载**：解锁后报表顶部「下载本地日报（HTML）」按钮，fetch 内联
       `stats.css` + 当前 DOM 拼成自包含 HTML 用 Blob 下载。存到本机双击即可
       离线看，不用密码、不依赖仓库脚本。
    2. **双击批处理**：仓库根目录 `view-stats-report.bat`（**纯本地，不入库**），
       双击后 PowerShell `Read-Host -AsSecureString` 不回显地读密码 → 传给
       `tools/decrypt_stats.js`（同样纯本地，Node 内置 crypto 解密，参数与加密脚本
       严格对齐）→ 生成 `stats-local-report.html` → `start` 用默认浏览器打开。
       本地报告只是 `render.js` + 内嵌数据 + 相对路径 CSS 的静态页（`local:true`
       不显示下载按钮）。明文报告与这两个脚本都在 `.gitignore` 里。
  - 密码不请求任何接口、不写 localStorage/cookie，刷新需重输；浏览器解密
    参数与加密脚本严格对齐（tag 拼在密文尾部、iter/salt/nonce 长度一致），
    已用 Node `crypto.webcrypto` 做端到端加解密验证（错误密码被正确拒绝）。
  - **改密码**：改 secret 值即可，但旧密文要等下次 workflow 重新加密才失效；
    想立刻生效就在 Actions 页面手动触发一次。无需改代码。
  - 待首次配置 secret `PASSWORD`：未配时 workflow 的加密步骤会报错跳过，
    `/stats/` 尚无密文可解；配好并跑一次即可。
- **查看入口**：点主页头像进 `/stats/`（解锁页），输入密码后自动在新标签页
  打开 `/stats/view/`（显示页）。按 szy 要求反复调整后的定稿：
  - `<a class="image avatar">` **不加 href**（原本就没有），点击行为绑在 `<img>`
    上（`id="avatar-stats-link"`，click → `location.href="/stats/"`）。
    原因：头像 CSS 宽度是 `8em`、圆形图片只占中间约 98px，若给 `<a>` 挂 href，
    右侧多出的空白也成热区（判定范围太大）；且 `<a href>` 悬浮会变手型。
    改成图片本身可点后，热区只剩圆形图片、悬浮 `cursor:default` 不变。
  - 不加 `title` / `aria-label`，悬浮不弹任何提示。
  - 两套 SCSS（`minimal-light.scss` / `minimal-light-no-dark-mode.scss`）的头像
    尺寸规则未动——视觉完全一致，只换了点击绑定方式。
  - 占位 `history.json` 的 `days: []`、`today.json` 的 `today_visitors: null`，
    保证首次构建有页面框架、前台小字不显示 0（均不入库，仅本地/首次 runner）。
- **数据留存**：CF 明细 7 天后会被采样，加密报表是当时的快照，长期逐页数字
  以 `vault.enc` 解密后的内容为准。
- **GraphQL 查询的三条硬约束（2026-12-10 踩坑定稿）**：
  1. **查询体必须纯 ASCII**：CF 解析器连 `#` 注释里的中文全角字符都会报
     `Syntax Error ... Unexpected character "\uFFFF"`。中文注释只能写在 Python 层。
  2. **不能用 `uniq`**：`rumPageloadEventsAdaptiveGroups` 只暴露 `count/dimensions/avg`，
     `uniq.uniques` 只在 `httpRequests1h/1dGroups` 有效，写 `uniq` 报 `unknown field`。
     故 UV 固定显示 `—`、`today.json` 的 `today_visitors` 写 `null`（前台只认数字，取不到整块隐藏）。
  3. **逐维度独立查询**：`_query_rows()` 每个维度单独发请求，时间过滤先试
     `datetime_geq/datetime_lt`，失败自动回退 `date_in`；单维度报错只告警跳过，
     不拖垮整份报表（perf 的 quantiles 等可选字段尤其需要隔离）。
     全部维度都失败才抛异常。字段名以 Cloudflare 官方 Web Analytics 文档为准：
     `requestPath / countryName / refererHost / deviceType`。

---

### 4.11.4 人工智能 A 考前冲刺精选卷（`/ai-sprint/`）（已归档）

独立单文件 `static/ai-sprint/index.html`，98 题、九章分组、CSS/JS 全内联，零外部依赖，可离线打开、可打印。题目从本站人工智能题库抽取，难度分级参考 dajiba 标注，剔除超纲与过偏题。

**作答机制（参考 dajiba）**：页面生成时把判分依据预标记进 HTML，前端不重新解析答案文本。

- 题型写在 `<article class="q" data-type="…">`：`judge`（判断）、`single`（单选）、`multi`（多选）、`short`（简答/计算）。
- 正确项标 `data-correct="1"`。`judge`/`single` 恰好 1 个，`multi` 有 2~4 个，`short` 无。
  **重新生成时必须核实**：判断按答案「对/错」；单选/多选把答案文本按 `；` 拆段，逐段与选项文本（去标签、去空白）比对落标记。
  数据里有些题 qmeta 写「单选」但答案由多个选项拼成（实为多选），生成脚本按命中数判定后要把标签改成「多选」，否则用户按单选习惯只点一项、不会去点「判分」，会以为页面坏了。
- 交互：选择/判断题点选项即判分；多选题选完点卡片上的「判分」按钮；简答题写 textarea 后点「我答对/我答错」自评（不自动判分）。答后锁定并显示正误标记，展开解析。`#toggle` 通览答案，`#reset` 清空作答。
- 作答状态存 `localStorage` 的 `ai-sprint-ans-v1`（按 `data-id` 记录 `picked/done/ok/text`），刷新续答；打印时隐藏作答控件、展开全部答案。

---

### 4.12 题库源覆盖审计（源文件里的题是不是都入库了）（AI 部分已归档）

工具：`source_audit.py`（只读，排除出构建）。跑一次就能对账：

```bash
python source_audit.py                 # 两个题库都查
python source_audit.py --only ai      # 只查 AI 与计算科学
```

它做三件事：机械题库按源 md 里的 `ID:xxxx` 逐个对账；AI 题库复用
`build_review.py` 的抽取逻辑，统计「入库 / 跳过（原因）」；再逐类判断跳过的
那批是「源里本来就没答案」还是「解析规则没抓到」。

> **口径（2026-12-09 修正）**：抽取函数返回的 494 条是「候选」，还没扣怪题。
> 审计现在和 `build_review.main()` 同口径——先按 `odd_reason()` 分流 90 条怪题，
> 再按题干去重，剩下的才是应入库数。早期版本直接拿 494 和库里的 404 对账，
> 误报成「数据与脚本不同步，需重跑生成」，实际差的就是那 90 条怪题。
> 现在输出为「候选 494 / 怪题 90 / 应入库 404 / 站点库 404 ✓ 数量一致」。

**2026-12-07 审计结论**

| 题库 | 源 | 入库 | 跳过 | 结论 |
|---|---|---|---|---|
| 机械工程题库 | 1005 题（5 份 md，`ID` 唯一） | **1005** | 0 | ✓ 全覆盖，漏题 0、多余 0 |
| AI 与计算科学 | 11 份材料 | **404** | 90（怪题，不入库） | 抽取规则放宽后由 342 涨到 404，另有 90 条判为怪题单独整理 |

**抽取规则放宽的 7 条卡点，处置结论（2026-12-09 更新）**

早期审计列出 7 类「可捞」的解析规则问题，逐条处置如下。其中 5 条已在
`e0d8430` 里改完 `build_review.py` 并生效——**这些不是待办，是已完成的历史记录**：
dry-run 复核显示 09 从 40 涨到 218 题、10 MOOC 从 5 涨到 38 题，题库由 342 → 404。

| 卡点 | 处置 | 现状 |
|---|---|---|
| 09-A 选项 `A、` 分隔（10） | 已做：`LABEL_RE` 纳入 `、` | 已入库 |
| 09-A 括号里文字答案 = 填空（63） | 已做：`extract_09` 的 `am_text` 分支按 short 录 | 已入库 |
| 09-A 题干跨行（1） | 已做：`body` 合并续行 | 已入库 |
| 09-B 冒号式「正确答案：」（1） | 已做：正则改 `^正确的?答案[是：:]` | 已入库 |
| 10 MOOC 按唯一题号配对（33） | 已做：`seen_nums` 去重，5/10/10/8/5 全配对 | 38 题全入库 |
| 07 综合题答案写在「解答」块（6） | **不做**（使用方最终决定） | 仍跳过 |
| 11 一条答案写在题干开头（1） | **不做**（使用方明确） | 仍跳过 |

**第 6 条（07 综合题）利弊分析——已决定不做**
- 好处：6 道综合题本是课堂上讲过的大题，「解答①/②」块里有完整推导，捞回来能补上
  主观题这块空白；答案与解析同源，判分口径可控。
- 坏处：这类题题干长、常含多小问，套进现有 single/judge 结构要么拆题要么整段塞进题干，
  容易命中 `odd_reason()` 的「题干超 120 字」被判怪题；强行拆又会带出 id 与解析映射的重排，
  牵动 `ai_solutions.json` 的 by_id/by_stem 双索引，收益只有 6 题、不值得冒数据重排的风险。

**第 7 条（11 乐学题干开头答案）**：使用方明确不做，保持跳过。

剩下的「捞不动」部分都是源材料本身没答案：09-A 120 条判断题/知识点、09-B 157 行
章节目录、08 的 7 道选择题（手册原注「答案回复可见」）、01 的 5 条；02 / 03 整份
没答案。这类「有题无答案」若按不可判分题录入（引擎支持只展示不判分），会把大量
没答案的题塞进题库，暂不录入。

### 4.13 外部复习项目调研：RecallForge（2027-01-01 搁置留档）

**结论：暂不引入，只记录可借鉴思路。** 同名项目有四个，与本站题库/复习体系相关的是 `Shuai-Lin2006/RecallForge`（v1.4.1，AGPL-3.0，Python 3.12，2026-12 创建，TermFinale 后继，技能名仍是 `termfinale`、命令 `tf`，README 明确支持 WorkBuddy）；另三个同名仓库分别是 SM-2 全栈闪卡、RAG 卡片生成、跨模态检索，方向不同。

**它是什么**：装在课程文件夹里的本地 Agent 技能，用宿主 Agent 读课件，产出带原文页码出处的讲义 `lecture.pdf`、速记 `cram.pdf`、试卷 `exam.pdf`（与答案 `answers.pdf` 分开）、离线网页 `study_app.html`、Anki 卡 `deck.apkg` 与审计 `audit.json`。不另开账号、不自带模型 API；课程目录即数据根，浏览器侧用 IndexedDB 存 pack/attempt。

**核心机制（文档 `agent-core/docs/algorithms.md`）**
- 证据分级：`verified`（本机独立复算，计入掌握度）/ `key_checked`（仅比对作者答案键，不计入）/ `manual`（证明论述人工评）。
- 掌握度用 Wilson 区间（`z=1.96`），不用裸正确率：薄弱 `<60%` 且 ≥3 次检查；稳固 `≥85%` 且区间下界 ≥60%（`3/3` 下界约 44% 仍算巩固中，`10/10` 才过关）。
- 组卷用最小成本流在题量、认知层级（回忆/应用/迁移）、分值约束下优化覆盖；冻结蓝图后按 `(topic, level, points, objective)` 多重集校验。
- 作答记录以 SHA-256 digest 为指纹（只含求解操作与输入，排除答案/提示/难度/ID/容差），每主题最多 100 批，默认读最近 10 批。
- 质量门禁：结构/内容/PDF/语言/覆盖任一不通过就不标完成；答案审计冲突整卷退回。
- 自身**不做间隔重复调度**，FSRS 只在导入导出回答时回放。

**同类对照**：Anki + FSRS（Note/Card 两级 + append-only `revlog`，`R=exp(-t/S)`）、RemNote（笔记与卡同源、按条目→父级→全局继承调度器）、Obsidian Spaced Repetition（纯 Markdown `Q::A` 与挖空）、Mochi（一卡一 Markdown、ZIP 交换包）、Quizlet（扁平 Tab 文本）、TermFinale（前身，页账本→分块写作→五道门禁）。

**可借鉴清单（按落地成本排序，均未实施）**
1. 答案可信度分级 `verified / key_checked / manual` —— 对应本站 6 道待补答案、1755327 勘误与 AI 解析标注。
2. Wilson 区间判掌握，替代「连对 3 次移出」的粗糙三态。
3. 题级溯源字段（延河 exam_id / 7 位 qid / PDF 页码 / 答案依据）标准化。
4. 组卷蓝图冻结 + 实际标签/题型配比校验（本站目前只校验题量）。
5. append-only 作答日志，让统计、错题、考后报告都从日志派生。
6. 模考后「只练本次错题 + 跳过题」定向重测卷。

**不照搬**：AGPL 代码本身；完整 FSRS（当前 localStorage 体系无逐卡评分与跨端同步）；AI 自动出题入库（本站题库是人工核定口径）。

## 5. 常见故障排查

### 5.1 构建失败：`Nesting too deep`（Liquid 死循环）

**症状**

```
Liquid Exception: Liquid error (/github/workspace/_includes/xxx.html line N):
Nesting too deep included in /_layouts/note.html
```

**原因**：include 文件里出现了自己的名字。关键点 —— **HTML 注释里的 Liquid 照样会被执行**。
真实案例：`_includes/giscus.html` 的用法注释里写了一条 include 自己的 Liquid 标签，于是它自己 include 自己，无限递归。

**排查步骤**

1. 搜索 `_includes/*.html` 里所有 Liquid 标签（左花括号加百分号），看有没有自引用
2. 检查 A → B → A 的循环依赖
3. 在 include 里写示例语法时，**只能用纯文字或转义成 `&#123;%`**

**预防**：`_includes/` 里的注释不要出现任何 Liquid 标签；要举例就写「include 本文件」。

### 5.2 构建失败：其他原因

| 症状 | 排查方向 |
|---|---|
| `Liquid syntax error` | 布局里有未闭合的 if / for / unless 标签 |
| YAML front matter 报错 | title 含半角冒号必须加引号；`---` 必须闭合 |
| kramdown 报错 | 公式或代码块里有未转义的特殊字符 |
| 主题相关 | `remote_theme` 已锁 `@2.0`；若要跟上游完全一致，改成 `@dd114c3fef2d97adc1c6b6d46901e0d96ab83a7c`（main 当前提交） |

**看日志的地方**：仓库 → **Actions** → `pages build and deployment` → 最近一次失败的 run → `build` job 日志。

### 5.3 推送失败

```
fatal: unable to access 'https://github.com/...': Failed to connect ... :443
fatal: ... Recv failure: Connection was reset
```

**纯网络问题，不是代码问题。** 处理：开代理 / 切手机热点 / 稍后重试 `git push origin main`。
`deploy.ps1` 下次运行时会把本地未推送的 commit（含积压的）一并重试推送；若从上一次 push 到现在没有新 commit 则跳过，不空推。

### 5.4 线上样式没更新

1. `Ctrl + F5` 硬刷新
2. 用**无痕窗口**打开（排除本地缓存）
3. DevTools → Network → 看 CSS 的 `?v=...` 时间戳是否变了（没变说明还是旧 HTML）
4. 等 1–2 分钟（Pages 构建 + CDN 刷新）
5. 确认 `exclude` 生效（不该发布的文件却能被访问，说明 exclude 没生效）

### 5.5 开关位置不对

```js
// Console 验证，应输出：fixed 20px 20px
var s = getComputedStyle(document.querySelector('.theme-switch'));
console.log(s.position, s.top, s.right);
```

- 输出 `static` → CSS 还是旧版本（缓存）
- 输出 `fixed` 但位置偏了 → 检查有没有祖先元素带 `transform` / `filter` / `perspective`（会让 `fixed` 相对该元素定位）

### 5.6 Giscus 相关

| 症状 | 原因 |
|---|---|
| 评论区空白 | 仓库 Settings → Features → **Discussions 未开启**；或 giscus App 未授权该仓库 |
| 头像破图 | `avatars.githubusercontent.com` 被墙，**网络问题** |
| 切换主题评论框不变色 | iframe 还没加载（懒加载，需滚动到可见区）；或 postMessage 报错，看 Console |
| 留言板和文章评论串了 | 检查映射方式：主页必须 `specific + term`，文章必须 `pathname` |

### 5.7 数学公式渲染崩坏（kramdown 吃掉公式）

公式出问题时，**症状和根因不是一一对应的**，按这张表查：

| 症状 | 根因 | 修法 |
|---|---|---|
| **整行公式从中间断开**，后半段变成源码 | **行内公式里有裸 `\|`** —— kramdown 把它当成表格列分隔符，直接切断这一行 | 行内公式里的竖线**全部**要换：`\left\|`→`\left\vert`、`\right\|`→`\right\vert`、`\left\\\|`→`\left\Vert`、独立的 `\\\|`→`\Vert{}`、其余裸 `\|`→`\mid{}`。**块级 `$$...$$` 里不用换**（kramdown 不解析块内） |
| `Misplaced &` | 块级公式里的 `_` 被转成 `&#95;`，实体中的 `&` 被 MathJax 当成对齐符 | **块级公式只转 `<` `>`**，其余字符（`_ # & * % \| ~`）一律原样透传 |
| `Missing or unrecognized delimiter for \left` | `\left\{` 被转成 `\left\\{`（`\\` 是换行，不是定界符）；或 `\left\|` 被转成 `\left\mid`（`\mid` 不是 `\left` 的合法定界符） | `\{`→`\lbrace`、`\}`→`\rbrace`、`\|`→`\vert` |
| 页面上直接显示 `SYNC_MATH_440` | 数学占位符含下划线，被 `clean_link_text` 的 `label.replace("_", "\\_")` 改坏，`restore_math` 再也匹配不上 | 占位符必须是**纯字母数字**（现在用 `ZMATHPH{}Z`） |
| `$` 定界符失效、公式整段漏成源码 | 块级公式里的 `<` `>` 被 kramdown 当成 HTML 标签开头 | `display()` 分支把 `<`→`\lt{}`、`>`→`\gt{}` |
| 链接文字里的公式不渲染 | `[文本](url)` 的 label 里的 `$...$` 被 kramdown 干扰 | label 含 `$` 或 `ZMATHPH` 时改用原生 `<a href="...">...</a>` |

#### 为什么行内和块级要区别对待

| | 行内 `$...$` | 块级 `$$...$$` |
|---|---|---|
| kramdown 是否解析内部 | **会**（当普通 Markdown 文本处理） | **不会**（`math_engine: ~` 之后原样透传给 MathJax） |
| 要防 Markdown 斜体/粗体 | 是 → `_` `*` 按需换 `&#95;` `&#42;` | 否 → 原样保留 |
| 要防表格列分隔 | **是 → `\|` 必须换 `\vert`** | 否 → 原样保留 |
| 要防 HTML 标签 | 是 → `<` `>` 换 `\lt{}` `\gt{}` | **是 → 这是块级唯一需要处理的** |
| 要防 `\left` 定界符被拆 | 是 → `\{`→`\lbrace`、`\|`→`\vert` | 否 |

**一句话**：行内公式要"全面武装"（因为它会被 Markdown 解析），块级公式只防尖括号（其余原样）。

#### 调试方法

`restore_math()` 还原前后各查一次占位符残留，发现异常直接告警：

```
[warn] 有 N 个占位符没能还原（被流水线改坏了）：ZMATHPH123Z
```

开 `SYNC_DEBUG=1` 还能看到每条公式还原前的占位符数量：

```powershell
$env:SYNC_DEBUG = '1'
python sync_notes.py --src origin --dest content/notes --for-hugo
$env:SYNC_DEBUG = ''
```

两个高频自检：

```powershell
# ① 行内公式里是否还有裸 |（先挖掉 $$ 块，避免误判块级和表格行）
foreach ($f in Get-ChildItem content/notes/*.md) {
  $x = [System.IO.File]::ReadAllText($f.FullName, [System.Text.Encoding]::UTF8)
  $noDisp = [regex]::Replace($x, '(?s)\$\$.+?\$\$', '<DISP>')
  foreach ($m in [regex]::Matches($noDisp, '\$[^$\n]+\$')) {
    $chk = ($m.Value -replace '\\\\', '') -replace '\\\|', ''
    if ($chk -match '\|') { Write-Output ($f.Name + ' -> ' + $m.Value) }
  }
}

# ② 块级公式里是否有 HTML 实体（有就说明误用了 escape_math_body）
foreach ($f in Get-ChildItem content/notes/*.md) {
  $x = [System.IO.File]::ReadAllText($f.FullName, [System.Text.Encoding]::UTF8)
  foreach ($m in [regex]::Matches($x, '(?s)\$\$(.+?)\$\$')) {
    if ($m.Groups[1].Value -match '&#') { Write-Output ('块级公式里有实体: ' + $f.Name) }
  }
}
```

> ⚠️ 注意：Markdown **表格行**里的 `|` 是列分隔符，属于正常用法。上面的自检已用 `$$` 挖空 + 只在 `$...$` 内检查，不会误报表格。

---

## 附：目录速查

```
Personal-Website/
├── _config.yml              # 站点配置（remote_theme 已锁 @2.0）
├── Gemfile                  # 仅本地参考（本机无 ruby，不实际构建）
├── index.md                 # 主页内容（layout: homepage）
├── notes.md                 # 笔记列表片段（被 include_relative 引入）
├── notes/                   # ★ 脚本生成物，不要手改
├── origin/                  # ★ Obsidian 原始笔记（gitignore，不上传）
│   ├── .gitignore           #   忽略 public/ 与 hidden/ 的源文件（本身入库）
│   ├── public/              #   → public: true  → 出现在主页列表
│   │   ├── note/            #     → kind: note    → 新首页「笔记」组
│   │   └── essay/           #     → kind: essay   → 新首页「我的随笔」组
│   └── hidden/              #   → public: false → 不出现在主页，URL 仍可访问
├── sync_notes.py            # 转换脚本
├── TECH_GUIDE.md            # 本文档（exclude，不发布）
│
│  ── 以下为纯本地工具，不入库（只在 szy 本机保留）──
│  deploy.ps1               # 一键发布（PowerShell，UTF-8 BOM；有未推送 commit 才 push，含积压补推）
│  发布博客.bat             # 双击发布（纯 ASCII 启动壳，调用 deploy.ps1）
│  force-push.ps1           # 强制推送（git push --force origin main）
│  强制push.bat             # 双击强推（纯 ASCII 启动壳，调用 force-push.ps1）
│  view-stats-report.bat    # 双击解密看本地日报
│  tools/decrypt_stats.js   # 上面 bat 调用的解密脚本
│  .workbuddy/              # AI 工作记录
│
├── quiz.html                # 机械题库（独立 html，layout: null，不套布局）
├── review/                  # AI 复习与题库：index.md（入口）+ questions.html（刷题）+ 11 个阅读页
├── _layouts/                # homepage.html / note.html（两套整页布局；题库页不用布局）
├── _includes/               # giscus / mathjax / theme-head / theme-switch(主页) / theme-toggle(按钮) / theme-toggle-script(绑定)
├── _sass/                   # 主题样式副本（会覆盖 remote_theme 的同名文件）
├── assets/
│   ├── css/                 # style.scss、publications.css、notes.css、obsidian-callouts.css
│   ├── data/quotes.md       # 每日一言数据
│   ├── js/                  # favicon-switcher.js、scale.fix.js
│   └── img/                 # 头像、favicon、示意图
└── html_source_file/        # 旧版手写 HTML（exclude，不参与构建）
```

### 5.8 题库页排版不对（文字叠在一起 / 栏宽变窄 / 出现加载遮罩）

先按「这页到底是谁在渲染」的顺序查，三步足够：

| 现象 | 先查 | 说明 |
|---|---|---|
| 顶部出现三球加载动画、正文先透明再淡入、左下角冒目录 | front matter 是不是被改回 `layout: note` | 题库页必须 `layout: null`；被套进 note 布局就会带上笔记页那一整套 |
| **一段话压住另一段话、块被挤到窄栏、页脚浮在半空** | 页面里是不是用了 `<header>` / `<section>` / `<footer>` 当容器 | **头号元凶**：主题 `_sass/minimal-light.scss` 有 `header{width:232px;float:left;position:fixed}`、`section{width:650px;float:right;padding-top:4em}`、`footer{width:232px;float:left;position:fixed;bottom:30px}` 三条**元素选择器**。命中后：hero 变 232px 定宽+固定定位 → 压住刷题卡；每个分组 650px 右浮 → 脱离文档流互相重叠；页脚被钉在视口底部。**一律换成 `<div class="…">`**（`review/index.html` 2026-12-07 就是这么翻的车） |
| 正文被挤成窄栏、和卡片叠在一起 | `<main class="quiz-page">` 还在不在；`quiz.css` 的版本号有没有漏改 | 栏宽只有 `.quiz-page`（860px）在给，标签没了就退回整窗宽，和内部固定宽度的块互相压 |
| 文字有「重影」、同一段话淡一份浓一份 | 浏览器是不是刚切过缩放（Ctrl+滚轮 / 触摸板双指） | 这是 Chromium 换倍率时旧合成层没重绘完的中间帧，**刷新即消失**，不是 CSS 写的。`review.css` / `quiz.css` 里这几块没有 `position:absolute`、`float`、`column-count`，按样式表压不起来 |
| 评论区铺满整屏、没有分隔线对齐 | `{% include giscus.html … %}` 是不是被放到了 `</main>` 外面 | 见 4.10「易踩的三处」 |

排查时**不要**先怀疑"样式表坏了"：题库页的样式只有三份（`style.css` / `notes.css` /
`quiz.css`），`quiz.css` 的每条规则都以 `.quiz-app` 或 `.quiz-page` 开头，作用域是封闭的。
真出现冲突，多数是页面上少了 `class="quiz-app"` 这层壳。

## 四条铁律

1. **`notes/` 里的文件全部由脚本生成** —— 要改内容请改 `origin/` 再跑脚本，直接改 `notes/` 会被下次同步覆盖
2. **`_includes/` 的注释里不能出现 Liquid 标签** —— HTML 注释挡不住 Liquid，会触发 `Nesting too deep`
3. **推送由本人手动执行** —— 脚本只负责 `commit`，`git push` 自己来
4. **笔记的可见性与分组都由所在目录决定** —— 放 `origin/public/` 才会出现在主页列表，其中 `note/` 进「笔记」组、`essay/` 进「我的随笔」组；放 `origin/hidden/` 就只保留 URL 入口。改 front matter 里的 `public:` / `kind:` 没用（会被脚本按目录覆盖）
