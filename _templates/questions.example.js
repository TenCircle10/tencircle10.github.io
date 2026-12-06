/* ==========================================================================
   题库数据骨架（复制后用 quiz_validate.py 校验）
   ==========================================================================

   用法：
     1. 复制到 `assets/<题库名>/questions.js`，改掉 window 上的变量名，
        并与页面 `data-quiz-data` 保持一致。
     2. 键名一律用双引号、不留尾逗号：**删掉本文件的注释后就是严格 JSON**，
        可以直接交给引擎，也能被 quiz_validate.py 解析。
     3. 校验：`python quiz_validate.py --data <本文件> --no-img`
        （示例没有图片；真实题库去掉 --no-img 并传 --img-dir）。

   字段语义见 TECH_GUIDE 4.10；这里只给五种题型各一条最小样本。
   图片字段统一写文件名（相对 `data-quiz-img` 目录），不要写路径。
   ========================================================================== */

window.QUIZ_DATA = {
  /* 数据版本：用于页脚展示与排查，建议写导出日期 */
  "generated": "2026-12-07",

  /* 题量：必须等于 questions.length，校验脚本与页脚都会核对 */
  "total": 6,

  /* 来源署名：会显示在页脚，写清原卷 / 作者 / 协议 */
  "source": "示例题库（请替换为真实来源）",

  "questions": [
    /* ---- 1. 单选：answerLetters 只有一个，multiple 为 false ---- */
    {
      "no": 1,
      "id": "1001",                 /* 原卷唯一 ID，字符串；主键就用它 */
      "type": "single",             /* single / judge / numeric / match / short */
      "multiple": false,            /* true 且答案多于一个时，作答改为多选 + 提交 */
      "stem": "示例：粗实线的宽度为 b，则细实线的宽度为？",
      "stemImgs": [],               /* 题干配图，如 ["q0001_stem.png"] */
      "options": [
        { "label": "a", "text": "b/2", "imgs": [] },
        { "label": "b", "text": "b/3", "imgs": [] },   /* label 在本题内必须唯一 */
        { "label": "c", "text": "b/6", "imgs": [] }
      ],
      "answer": "b/3",              /* 展示用答案文本，界面只显示它 */
      "answerLetters": ["b"],       /* 判分只认这个；必须是 options.label 的子集 */
      "answerImgs": [],
      "solution": "细实线取粗实线宽度的 1/3。",
      "solutionImgs": [],
      "status": "未作答"            /* 原卷状态，引擎不读，不参与判分 */
    },

    /* ---- 2. 多选：multiple 为 true 且答案多于一个 ---- */
    {
      "no": 2,
      "id": "1002",
      "type": "single",
      "multiple": true,
      "stem": "示例：下列属于国家标准规定的图线有？",
      "stemImgs": [],
      "options": [
        { "label": "a", "text": "粗实线", "imgs": [] },
        { "label": "b", "text": "波浪线", "imgs": [] },
        { "label": "c", "text": "细点画线", "imgs": [] }
      ],
      "answer": "粗实线；细点画线",
      "answerLetters": ["a", "c"],  /* 集合完全相等才算对，多选少选都算错 */
      "answerImgs": [],
      "solution": "",
      "solutionImgs": [],
      "status": "未作答"
    },

    /* ---- 3. 判断：options 只借 label（对 / 错），text 留空 ---- */
    {
      "no": 3,
      "id": "1003",
      "type": "judge",
      "multiple": false,
      "stem": "示例：图样按看图方向放置时，标题栏必在右下角。",
      "stemImgs": [],
      "options": [
        { "label": "对", "text": "", "imgs": [] },
        { "label": "错", "text": "", "imgs": [] }
      ],
      "answer": "对",                /* 必须是「对」或「错」 */
      "answerLetters": [],           /* 判断题不用代号 */
      "answerImgs": [],
      "solution": "标题栏位于图框右下角。",
      "solutionImgs": [],
      "status": "未作答"
    },

    /* ---- 4. 数值：answer 写纯数字，判分有 1e-6 容差 ---- */
    {
      "no": 4,
      "id": "1004",
      "type": "numeric",
      "multiple": false,
      "stem": "示例：箭头所指立体的边界面为几边形？",
      "stemImgs": [],                /* 如 ["q0004_stem.png"] */
      "options": [],                 /* 数值题没有选项 */
      "answer": "5",
      "answerLetters": [],
      "answerImgs": [],
      "solution": "",
      "solutionImgs": [],
      "status": "未作答"
    },

    /* ---- 5. 匹配：answer 用「左 → 右」逐行写，逗号分隔 ---- */
    {
      "no": 5,
      "id": "1005",
      "type": "match",
      "multiple": false,
      "stem": "示例：判断图示尺寸的合理性。",
      "stemImgs": [],
      "options": [],                 /* 右值选项由引擎从 answer 里去重提取 */
      "answer": "尺寸 7 → 不合理, 尺寸 12 → 合理, 尺寸 36 → 不合理",
      "answerLetters": [],
      "answerImgs": [],
      "solution": "",
      "solutionImgs": [],
      "status": "未作答"
    },

    /* ---- 6. 简答：只自评，不计正确率，answer 可留空 ---- */
    {
      "no": 6,
      "id": "1006",
      "type": "short",
      "multiple": false,
      "stem": "示例：简述剖视图与断面图的区别。",
      "stemImgs": [],
      "options": [],
      "answer": "剖视要画剖面后的可见轮廓，断面只画剖切面。",
      "answerLetters": [],
      "answerImgs": [],
      "solution": "",
      "solutionImgs": [],
      "status": "未作答"
    }
  ]
};
