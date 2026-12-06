#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""题库数据校验（questions.js）

只读脚本：按 TECH_GUIDE 4.10 的字段规范检查题库数据，不改任何文件。

用法：
    python quiz_validate.py
    python quiz_validate.py --data assets/quiz/questions.js --img-dir assets/quiz/img
    python quiz_validate.py --strict          # 警告也算失败（发版前用）
    python quiz_validate.py --no-img          # 跳过图片存在性检查

退出码：0 通过；1 有错误（或 --strict 下有警告）。
"""

import argparse
import json
import os
import re
import sys
from collections import Counter

if hasattr(sys.stdout, "reconfigure"):
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass

TYPES = {"single", "judge", "numeric", "match", "short"}
TYPE_LABEL = {
    "single": "选择", "judge": "判断", "numeric": "数值",
    "match": "匹配", "short": "简答",
}
REQUIRED = ["no", "id", "type", "stem", "options", "answer", "answerLetters"]
OPTIONAL = ["multiple", "status", "stemImgs", "answerImgs", "solution",
            "solutionImgs"]
NUM_RE = re.compile(r"^-?\d+(\.\d+)?$")
IMG_FIELDS = ["stemImgs", "answerImgs", "solutionImgs"]


class Report:
    def __init__(self):
        self.errors = []
        self.warns = []

    def error(self, where, msg):
        self.errors.append((where, msg))

    def warn(self, where, msg):
        self.warns.append((where, msg))


def strip_js_comments(text):
    """去掉 JS 的 // 与 /* */ 注释，字符串内的内容原样保留。"""
    out = []
    i, n = 0, len(text)
    quote = None
    while i < n:
        ch = text[i]
        if quote:
            out.append(ch)
            if ch == "\\" and i + 1 < n:
                out.append(text[i + 1])
                i += 2
                continue
            if ch == quote:
                quote = None
            i += 1
            continue
        if ch in "\"'":
            quote = ch
            out.append(ch)
            i += 1
            continue
        if ch == "/" and i + 1 < n:
            if text[i + 1] == "/":
                j = text.find("\n", i)
                i = n if j < 0 else j
                continue
            if text[i + 1] == "*":
                j = text.find("*/", i + 2)
                i = n if j < 0 else j + 2
                continue
        out.append(ch)
        i += 1
    return "".join(out)


def load_data(path):
    """从 questions.js 里取出 JSON 对象（`window.X = {...};` 形式）。

    先按严格 JSON 解析；失败时剥掉 JS 注释再试一次，这样带注释的骨架
    文件也能直接校验。
    """
    with open(path, encoding="utf-8") as fh:
        raw = fh.read()

    last = None
    for candidate in (raw, strip_js_comments(raw)):
        start = candidate.find("{")
        if start < 0:
            last = ValueError("找不到 JSON 对象的起始 `{`")
            continue
        try:
            data, _ = json.JSONDecoder().raw_decode(candidate[start:])
            return data
        except ValueError as exc:
            last = exc
    raise last


def match_rows(answer):
    """匹配题答案按 `,` 分条、按 `→` / `->` 切左右；返回能解析出的行数。"""
    rows = 0
    for seg in re.split(r"[,，]", str(answer or "")):
        parts = re.split(r"→|->", seg)
        if len(parts) >= 2 and parts[0].strip() and "".join(parts[1:]).strip():
            rows += 1
    return rows


def check_img(rep, where, field, value, img_dir, known):
    if value is None:
        return
    if not isinstance(value, list):
        rep.error(where, "%s 必须是数组（当前是 %s）" % (field, type(value).__name__))
        return
    for name in value:
        if not isinstance(name, str) or not name.strip():
            rep.error(where, "%s 里有空文件名或非字符串" % field)
            continue
        if os.path.isabs(name) or ".." in name.replace("\\", "/").split("/"):
            rep.error(where, "%s 的 %r 必须是相对文件名，不能带盘符或 .." % (field, name))
            continue
        known[name] = known.get(name, 0) + 1
        if img_dir and not os.path.isfile(os.path.join(img_dir, name)):
            rep.error(where, "%s 引用了不存在的图片：%s" % (field, name))


def check_type(rep, where, q):
    """按题型检查答案口径，返回是否需要 answerLetters 之外的东西。"""
    t = q["type"]
    opts = q["options"]
    letters = q["answerLetters"]
    answer = str(q["answer"] or "")

    if t == "single":
        if len(opts) < 2:
            rep.error(where, "选择题至少要有 2 个选项（当前 %d）" % len(opts))
        if not letters:
            rep.warn(where, "选择题 answerLetters 为空：只会展示答案，不判分")
        labels = [o.get("label") for o in opts if isinstance(o, dict)]
        for lab in letters:
            if lab not in labels:
                rep.error(where, "answerLetters 含未知选项代号 %r（选项为 %s）"
                          % (lab, labels))
        multi = bool(q.get("multiple"))
        if multi and len(letters) <= 1:
            rep.warn(where, "multiple=true 但答案只有 %d 个：引擎会按单选处理"
                     "（点选即判）" % len(letters))
        if not multi and len(letters) > 1:
            rep.warn(where, "multiple=false 但有多个答案：引擎只认单选，"
                     "无法多选作答")
    elif t == "judge":
        if not answer.strip():
            rep.warn(where, "判断题 answer 为空：不参与判分")
        elif answer.strip() not in ("对", "错"):
            rep.error(where, "判断题 answer 必须是「对」或「错」（当前 %r）" % answer)
    elif t == "numeric":
        if not answer.strip():
            rep.warn(where, "数值题 answer 为空：不参与判分")
        elif not NUM_RE.match(answer.strip()):
            rep.warn(where, "数值题 answer 非纯数字 %r：会退化成文本精确比较"
                     % answer)
    elif t == "match":
        if not answer.strip():
            rep.warn(where, "匹配题 answer 为空：不参与判分")
        elif match_rows(answer) == 0:
            rep.error(where, "匹配题 answer 解析不出任何「左 → 右」行：%r"
                      % answer[:40])
    elif t == "short":
        # 简答只做自评，不判分；answer 有没有都不影响。
        pass


def validate(data, img_dir, check_imgs=True):
    rep = Report()
    known = Counter()

    if not isinstance(data, dict):
        rep.error("顶层", "数据必须是一个对象")
        return rep, known, Counter()
    for key in ("generated", "total", "source", "questions"):
        if key not in data:
            rep.error("顶层", "缺少字段 %s" % key)
    qs = data.get("questions")
    if not isinstance(qs, list) or not qs:
        rep.error("顶层", "questions 必须是非空数组")
        return rep, known, Counter()
    if isinstance(data.get("total"), int) and data["total"] != len(qs):
        rep.error("顶层", "total=%s 与实际题数 %d 不一致"
                  % (data["total"], len(qs)))

    seen_id = {}
    seen_no = {}
    type_count = Counter()

    for idx, q in enumerate(qs):
        where = "第 %d 条" % (idx + 1)
        if not isinstance(q, dict):
            rep.error(where, "题目必须是对象")
            continue
        qid = q.get("id")
        no = q.get("no")
        if isinstance(no, int) and not isinstance(no, bool):
            where = "no=%d" % no
        if isinstance(qid, str) and qid.strip():
            where += " id=%s" % qid
            if qid in seen_id:
                rep.error(where, "id 重复（另一处是 %s）" % seen_id[qid])
            seen_id[qid] = where
        else:
            rep.error(where, "id 必须是非空字符串（当前 %r）" % (qid,))

        for key in REQUIRED:
            if key not in q:
                rep.error(where, "缺少必填字段 %s" % key)
        for key in OPTIONAL:
            if key not in q:
                rep.warn(where, "缺少可选字段 %s（引擎按空值处理）" % key)
        if any(k not in q for k in REQUIRED):
            continue

        no = q.get("no")
        if not isinstance(no, int) or isinstance(no, bool):
            rep.error(where, "no 必须是整数（当前 %r）" % (no,))
        else:
            if no in seen_no:
                rep.error(where, "no 重复（另一处是 %s）" % seen_no[no])
            seen_no[no] = where

        if q["type"] not in TYPES:
            rep.error(where, "未知题型 %r（允许 %s）"
                      % (q["type"], "/".join(sorted(TYPES))))
            continue
        type_count[q["type"]] += 1

        if not isinstance(q["stem"], str) or not q["stem"].strip():
            rep.error(where, "stem 必须是非空字符串")
        if not isinstance(q["options"], list):
            rep.error(where, "options 必须是数组")
            q["options"] = []
        if not isinstance(q["answerLetters"], list):
            rep.error(where, "answerLetters 必须是数组")
            q["answerLetters"] = []

        labels = []
        for oi, opt in enumerate(q["options"]):
            if not isinstance(opt, dict):
                rep.error(where, "options[%d] 必须是对象" % oi)
                continue
            for key in ("label", "text", "imgs"):
                if key not in opt:
                    rep.error(where, "options[%d] 缺少 %s" % (oi, key))
            lab = opt.get("label")
            if not isinstance(lab, str) or not lab.strip():
                rep.error(where, "options[%d].label 必须是非空字符串" % oi)
            elif lab in labels:
                # 引擎按 label 判分，重复不会判错，但界面会出现两个同名选项
                rep.warn(where, "选项代号 %r 重复：界面会多渲染一个同名选项，"
                         "建议修数据" % lab)
            else:
                labels.append(lab)
            body = opt.get("text", "")
            if not isinstance(body, str):
                rep.error(where, "options[%d].text 必须是字符串" % oi)
            elif q["type"] == "single" and not body.strip() and not (opt.get("imgs") or []):
                # 判断题的 options 只借 label（对 / 错），text 为空是正常的
                rep.warn(where, "options[%d] 既无文本也无图片：会渲染成空选项"
                         % oi)
            check_img(rep, where, "options[%d].imgs" % oi, opt.get("imgs"),
                      img_dir if check_imgs else None, known)

        for field in IMG_FIELDS:
            check_img(rep, where, field, q.get(field),
                      img_dir if check_imgs else None, known)

        check_type(rep, where, q)

    # no 必须覆盖 1..N，允许乱序但不允许缺号 / 重号
    nums = sorted(n for n in seen_no if isinstance(n, int))
    if nums and nums != list(range(1, len(qs) + 1)):
        missing = sorted(set(range(1, len(qs) + 1)) - set(nums))[:8]
        extra = sorted(set(nums) - set(range(1, len(qs) + 1)))[:8]
        rep.error("no 编号", "应覆盖 1..%d；缺 %s%s，越界 %s%s"
                  % (len(qs), missing, " …" if len(missing) == 8 else "",
                     extra, " …" if len(extra) == 8 else ""))

    return rep, known, type_count


def main():
    ap = argparse.ArgumentParser(description="校验题库 questions.js 的字段与答案口径")
    ap.add_argument("--data", default="assets/quiz/questions.js",
                    help="数据文件（默认 assets/quiz/questions.js）")
    ap.add_argument("--img-dir", default="assets/quiz/img",
                    help="图片目录（默认 assets/quiz/img）")
    ap.add_argument("--no-img", action="store_true", help="跳过图片存在性检查")
    ap.add_argument("--strict", action="store_true", help="警告也视为失败")
    ap.add_argument("--max-print", type=int, default=10, help="每类最多打印条数")
    args = ap.parse_args()

    if not os.path.isfile(args.data):
        print("找不到数据文件：%s" % args.data)
        return 1

    try:
        data = load_data(args.data)
    except Exception as exc:
        print("解析失败：%s" % exc)
        print("提示：questions.js 必须是 `window.X = { ...JSON... };` 形式，"
              "且对象体是合法 JSON（不能有注释 / 尾逗号）。")
        return 1

    img_dir = None
    if not args.no_img:
        img_dir = args.img_dir if os.path.isdir(args.img_dir) else None
        if img_dir is None:
            print("提示：图片目录 %s 不存在，已跳过图片检查" % args.img_dir)

    rep, known, type_count = validate(data, img_dir, not args.no_img)
    qs = data.get("questions") or []

    print("题库校验：%s" % args.data)
    print("  %d 道题 · %s" % (
        len(qs),
        " / ".join("%s %d" % (TYPE_LABEL[t], type_count[t])
                   for t in ["single", "judge", "numeric", "match", "short"]
                   if type_count[t]) or "无"))
    if not args.no_img:
        print("  图片引用 %d 个 · 目录内 %s 个文件" % (
            len(known),
            len(os.listdir(args.img_dir))
            if os.path.isdir(args.img_dir) else "?"))

    for title, items in (("错误", rep.errors), ("警告", rep.warns)):
        if not items:
            continue
        print("\n[%s] 共 %d 条" % (title, len(items)))
        for where, msg in items[:args.max_print]:
            print("  %s  %s" % (where, msg))
        if len(items) > args.max_print:
            print("  …还有 %d 条未显示" % (len(items) - args.max_print))

    print("\n结果：%d 个错误，%d 个警告" % (len(rep.errors), len(rep.warns)))
    if rep.errors:
        print("未通过。修正错误后重跑。")
        return 1
    if args.strict and rep.warns:
        print("未通过（--strict：警告视为失败）。")
        return 1
    print("通过。" + ("（有警告，发版前建议逐条确认）" if rep.warns else ""))
    return 0


if __name__ == "__main__":
    sys.exit(main())
