#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把「人工智能与计算科学题库 / 网页复习版」的交接产物转成站点页面。

输入（默认路径见 SRC）：
    md/*.md       11 份内容页，原样渲染，只改图片路径与 front matter
    assets/       688 个图片文件（由人工一次性复制到 assets/review/，本脚本不搬）

输出：
    review/*.md                 11 个 Jekyll 阅读页
    assets/review/questions.js  结构化题目（与 assets/quiz/questions.js 同构）

可重复执行：每次都从源 md 重新生成，不读自己上一次的产物。
只从「带答案」的材料提取题目：04（试卷 D 带解析）、01（真题回忆）、
11（乐学）、10（MOOC）。02 / 03 没有答案，只做阅读页，不硬造判分数据。

用法：
    python build_review.py                 # 用默认交接目录
    python build_review.py --src <目录>    # 指定另一份交接产物
    python build_review.py --dry-run       # 只报告，不写文件
"""

import argparse
import io
import json
import os
import re
import sys

if hasattr(sys.stdout, "reconfigure"):
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass

DEFAULT_SRC = r"C:\Users\35032\AppData\Roaming\reasonix\global-workspace\人工智能与计算科学题库\网页复习版"
DEST = os.path.dirname(os.path.abspath(__file__))
BASE = "/artificial-intelligence-review/"

# 原文件名 → (英译 slug, 分组, 一句话说明)。地址用英译连字符，和机械题库一致。
PAGES = [
    ("01-真题回忆版-2025.md", "2025-exam-recall", "真题", "2025 年真题回忆版，考生整理，非官方"),
    ("02-考试题库-回忆版.md", "exam-bank-recall", "题库", "同学回忆整合的考试题库，原文件自述可能不准确"),
    ("03-试卷D.md", "paper-d", "试卷", "试卷 D 题目清单，来源未标注"),
    ("04-试卷D-带解析.md", "paper-d-explained", "试卷", "试卷 D 带解析版，解析作者未标注"),
    ("05-划重点粗记-2025.md", "2025-key-points", "笔记", "2025 划重点粗记，学生个人笔记，非官方重点"),
    ("06-A期末复习笔记.md", "final-notes-a", "笔记", "外部复习笔记，带 BITFJH 水印，仅作参考"),
    ("07-期末考点复习课-扩充版.md", "final-review-lecture", "笔记", "期末考点复习课扩充版，按 2026 大纲与课件整理"),
    ("08-复习参考-lamper.md", "review-reference-lamper", "笔记", "BirdT 学习社复习手册，CC BY-SA 4.0"),
    ("09-期末复习笔记-仅作参考.md", "final-notes-reference-only", "笔记", "仅作参考，并非题库"),
    ("10-题库-MOOC.md", "question-bank-mooc", "题库", "MOOC 平台课程习题"),
    ("11-题库-乐学.md", "question-bank-lexue", "题库", "乐学平台课程习题，年份与作者未标注"),
]

ZERO_WIDTH = "\ufeff\u200b\u200c\u200d"


def clean(text):
    """去掉零宽字符、转义反斜杠、压掉多余空白。"""
    if text is None:
        return ""
    for ch in ZERO_WIDTH:
        text = text.replace(ch, "")
    text = text.replace("\\*", "*").replace("\\_", "_")
    return re.sub(r"[ \t]+", " ", text).strip()


def split_front_matter(text):
    """返回 (front matter dict, 正文)。只认文件开头那一段 ---。"""
    if not text.startswith("---"):
        return {}, text
    lines = text.split("\n")
    end = None
    for i in range(1, len(lines)):
        if lines[i].strip() == "---":
            end = i
            break
    if end is None:
        return {}, text
    fm = {}
    key = None
    for line in lines[1:end]:
        m = re.match(r"^([A-Za-z_][A-Za-z0-9_]*):\s*(.*)$", line)
        if m:
            key = m.group(1)
            fm[key] = m.group(2).strip().strip('"')
        elif key and line.strip():
            fm[key] += " " + line.strip()
    return fm, "\n".join(lines[end + 1:])


def yaml_str(value):
    """用 JSON 双引号字符串当 YAML 值，省得中文冒号把 front matter 弄坏。"""
    return json.dumps(value, ensure_ascii=False)


# PDF 转 md 时每页的页眉 / 页脚 / 水印都会被一起带进来，同一段话在正文里
# 重复七八次。只认两种形态：以「注：」开头的免责句、纯大写水印字样。
# 正文里成对出现的句子（如「课件依据（PDF页码）」）不在此列，绝不能一刀切去重。
BOILERPLATE_RE = re.compile(r"^(?:注[:：][^\n]*|(?:[A-Z]{3,}[ \t]*)+)$")


def drop_page_boilerplate(text):
    """页眉 / 页脚 / 水印只各保留一次，返回 (新正文, 删掉的段数)。

    按「种类」去重而不是按原文：水印每页字数不一样（BITFJH / BITFJH BITFJH …），
    逐字比对会留下七八个变体，仍然是一屏噪声。
    """
    kinds = set()
    kept = []
    dropped = 0
    for block in text.split("\n\n"):
        t = block.strip()
        if t and BOILERPLATE_RE.match(t):
            kind = "note" if t.startswith("注") else "mark"
            if kind in kinds:
                dropped += 1
                continue
            kinds.add(kind)
        kept.append(block)
    return "\n\n".join(kept), dropped


def build_pages(src, dry_run):
    """生成 11 个 Jekyll 阅读页。"""
    made = []
    for filename, slug, group, desc in PAGES:
        src_path = os.path.join(src, "md", filename)
        if not os.path.exists(src_path):
            raise IOError("找不到源 md：" + src_path)
        text = io.open(src_path, encoding="utf-8").read()
        fm, body = split_front_matter(text)

        # 交接文档里的图片是相对于 md/ 的 ../assets/...，站点里统一挪到
        # /assets/review/ 下，绝对路径无论页面 permalink 多深都不会错。
        body = body.replace("../assets/", "/assets/review/")

        # PDF 转换把键盘按键写成了 <Shift> <Ctrl> <F10> 这类尖括号，
        # 浏览器会当未知 HTML 标签吃掉，按键名反而看不见；转义成文本。
        body = re.sub(r"<(Ctrl|Shift|shift|F10|Alt|A)>", r"&lt;\1&gt;", body)
        body = re.sub(r"<([A-Da-d])\.(?=\s)", r"&lt;\1.", body)

        # 页眉 / 页脚 / 水印去重（见 drop_page_boilerplate）
        body, dup = drop_page_boilerplate(body)
        if dup:
            print("  [dedupe] %s 删除重复样板段落 %d 处" % (filename, dup))

        title = clean(fm.get("title") or os.path.splitext(filename)[0])
        note = clean(fm.get("source_note") or "")
        permalink = BASE + slug + "/"
        header = "\n".join([
            "---",
            "layout: note",
            "title: " + yaml_str(title),
            "permalink: " + yaml_str(permalink),
            "description: " + yaml_str(desc),
            "source_note: " + yaml_str(note),
            "review_group: " + yaml_str(group),
            "generated_by: build_review.py",
            # 复习区块是单向入口：导航栏的头像 / 昵称不链接到主页
            "home_link: false",
            "---",
            "",
        ])
        out_path = os.path.join(DEST, "review", slug + ".md")
        made.append((filename, out_path, header + body.lstrip("\n")))

    if not dry_run:
        os.makedirs(os.path.join(DEST, "review"), exist_ok=True)
        for _, path, content in made:
            io.open(path, "w", encoding="utf-8", newline="\n").write(content)
    return made


def make_q(qid, qtype, stem, options, answer, letters, solution):
    return {
        "no": 0,
        "id": qid,
        "type": qtype,
        "multiple": False,
        "stem": clean(stem),
        "stemImgs": [],
        "options": options,
        "answer": clean(answer),
        "answerLetters": letters,
        "answerImgs": [],
        "solution": clean(solution),
        "solutionImgs": [],
        "status": "未作答",
    }


def opt(label, text):
    return {"label": label, "text": clean(text), "imgs": []}


def split_stem_options(lines):
    """把一段正文分成「题干行」和「选项行」。

    判定：一行里有两个以上选项标签，或行首就是标签 → 算选项行；
    只有一处标签且不在行首（如题干里的「（A）」）→ 仍算题干行。
    """
    stem_lines, opt_lines = [], []
    for ln in lines:
        labels = LABEL_RE.findall(ln)
        if len(labels) >= 2 or (labels and LABEL_RE.match(ln)):
            opt_lines.append(ln)
        else:
            stem_lines.append(ln)
    return stem_lines, opt_lines


LABEL_RE = re.compile(r"(?<![A-Za-z0-9])([A-Da-d])\s*\\?\s*[.．、)）]\s*")


def parse_options(text):
    """从一段文字里抽出选项。

    源材料的选项写法很杂：A. / A．/ A、/ a\\. / A)，选项之间可能用空格、
    换行、· 或 / 分隔，甚至挤在同一行。统一按「标签 + 分隔符」切，
    取到下一个标签之前的文字作为选项内容；同一字母只取第一次。
    """
    out = []
    seen = set()
    for line in text.split("\n"):
        marks = list(LABEL_RE.finditer(line))
        if not marks:
            continue
        for i, m in enumerate(marks):
            label = m.group(1).lower()
            if label in seen:
                continue
            seen.add(label)
            end = marks[i + 1].start() if i + 1 < len(marks) else len(line)
            value = clean(line[m.end():end]).lstrip("·.．、 \t")
            if not value:
                continue
            out.append(opt(label, value))
    return out


def extract_04(src):
    """试卷 D 带解析：### N. 是题，#### (N) 是主观题的子问。"""
    path = os.path.join(src, "md", "04-试卷D-带解析.md")
    text = io.open(path, encoding="utf-8").read().replace("\r\n", "\n")
    lines = text.split("\n")
    starts = [i for i, line in enumerate(lines) if re.match(r"^###\s+\d+\.", line)]
    out, warns = [], []
    seq = 0

    for idx, start in enumerate(starts):
        end = starts[idx + 1] if idx + 1 < len(starts) else len(lines)
        block = lines[start:end]
        m = re.match(r"^###\s+(\d+)\.\s*(.*)$", block[0])
        num, stem = m.group(1), m.group(2)
        stem = re.sub(r"（\s*）\(\s*\)$", "", stem).strip()
        stem = re.sub(r"（\s*）$", "", stem).strip()

        options = []
        for line in block:
            mo = re.match(r"^\s+([A-D])\.\s*(.+)$", line)
            if mo:
                options.append(opt(mo.group(1).lower(), mo.group(2)))

        # 答案与解析可能写成 **答案：** 后换行，所以按行收集到下一个标记为止
        answer_lines, solution_lines, where = [], [], None
        for line in block:
            if line.startswith("**答案"):
                where = "a"
                rest = re.sub(r"^\*\*答案：?\*\*?\s*", "", line).replace("**", "").strip()
                if rest:
                    answer_lines.append(rest)
                continue
            if line.startswith("**解析"):
                where = "s"
                rest = re.sub(r"^\*\*解析：?\*\*?\s*", "", line).replace("**", "").strip()
                if rest:
                    solution_lines.append(rest)
                continue
            if line.startswith("#") or line.startswith("题目背景"):
                where = None
                continue
            if where == "a" and line.strip():
                answer_lines.append(line.strip())
            elif where == "s" and line.strip():
                solution_lines.append(line.strip())

        answer = " ".join(answer_lines)
        solution = " ".join(solution_lines)
        if not answer:
            warns.append("04 第 %s 题没有答案，跳过" % num)
            continue

        seq += 1
        if options:
            letters = [ch.lower() for ch in answer.upper() if ch in "ABCD"]
            if not letters:
                warns.append("04 第 %s 题答案不是字母：%s" % (num, answer[:30]))
                continue
            text_of = next((o["text"] for o in options if o["label"] == letters[0]), answer)
            out.append(make_q("ai04-q%d" % seq, "single", stem, options,
                              text_of, letters, solution))
        else:
            out.append(make_q("ai04-q%d" % seq, "short", stem, [], answer, [], solution))

        # 主观题的 (1)(2)… 拆成独立小题，方便单独复习
        subs = [i for i, line in enumerate(block) if re.match(r"^####\s*\(\d+\)", line)]
        for k, s in enumerate(subs):
            e = subs[k + 1] if k + 1 < len(subs) else len(block)
            sub_block = block[s:e]
            sub_stem = re.sub(r"^####\s*\(\d+\)\s*", "", sub_block[0]).strip()
            sub_answer, sub_solution, where = [], [], None
            for line in sub_block[1:]:
                if line.startswith("**答案"):
                    where = "a"
                    rest = re.sub(r"^\*\*答案：?\*\*?\s*", "", line).replace("**", "").strip()
                    if rest:
                        sub_answer.append(rest)
                    continue
                if line.startswith("**解析"):
                    where = "s"
                    rest = re.sub(r"^\*\*解析：?\*\*?\s*", "", line).replace("**", "").strip()
                    if rest:
                        sub_solution.append(rest)
                    continue
                if line.strip() and where == "a":
                    sub_answer.append(line.strip())
                elif line.strip() and where == "s":
                    sub_solution.append(line.strip())
            if sub_answer:
                out.append(make_q("ai04-q%d-%d" % (seq, k + 1), "short", sub_stem,
                                  [], " ".join(sub_answer), [], " ".join(sub_solution)))

    return out, warns


def extract_09(src):
    """复习笔记：后半段藏着两份题库，共 117 道带答案的题。

    A 段「课程改革之前的大学计算机基础试题题库」：题干里写（ C ），下面 A-D 选项。
    B 段各章「教材练习题」：题后另起一行「正确答案是：…」。
    """
    path = os.path.join(src, "md", "09-期末复习笔记-仅作参考.md")
    lines = io.open(path, encoding="utf-8").read().replace("\r\n", "\n").split("\n")
    out, warns = [], []

    a_start = next((i for i, line in enumerate(lines)
                    if "课程改革之前的大学计算机基础试题题库" in line), None)
    b_start = next((i for i, line in enumerate(lines)
                    if line.strip() == "教材练习题"), None)
    if a_start is None or b_start is None:
        return out, ["09 找不到题库段起点"]

    def plain(line):
        line = clean(line)
        return "" if (not line or line.startswith("<!--")
                      or line.startswith("![page") or line.isdigit()) else line

    # A 段：题号 + 括号答案，选项在随后几行
    section = [plain(x) for x in lines[a_start + 1:b_start]]
    heads = [i for i, line in enumerate(section)
             if re.match(r"^\d+[．.]\s*\S", line)]
    for k, i in enumerate(heads):
        end = heads[k + 1] if k + 1 < len(heads) else len(section)
        head = section[i]
        # 题干可能跨行（答案落在续行里），所以把到下一题之前的正文都并进来看；
        # 但选项行要单独摘出去，否则会混进题干里
        body = [section[i]] + [x for x in section[i + 1:end] if x]
        stem_lines, opt_lines = split_stem_options(body)
        stem_source = " ".join(stem_lines)

        # 答案两种形态：括号里是单个字母 = 选择题；括号里是文字 = 填空 / 简答
        # （「（ ）」这种空格不算答案）
        am = re.search(r"[（(]\s*([A-Da-d])\s*[）)]", stem_source)
        am_text = None
        if not am:
            am_text = re.search(r"[（(]\s*([^（）()\s][^（）()]{0,29})\s*[）)]", stem_source)

        # 选项：源里分隔符有四种写法 A. / A．/ A、/ A)，且常常挤在一行
        opts = parse_options("\n".join(opt_lines))

        if am and len(opts) >= 2:
            answer = am.group(1).lower()
            stem = clean(stem_source[:am.start()] + "____" + stem_source[am.end():])
            text_of = next((o["text"] for o in opts if o["label"] == answer), answer)
            out.append(make_q("ai09-a-q%d" % (k + 1), "single", stem,
                              opts, text_of, [answer], ""))
        elif am_text:
            # 括号里是一段文字 = 填空 / 名词解释，按简答题录（不判分，只展示）
            answer = clean(am_text.group(1))
            stem = clean(stem_source[:am_text.start()] + "____" + stem_source[am_text.end():])
            out.append(make_q("ai09-a-q%d" % (k + 1), "short", stem, [], answer, [], ""))
        elif am:
            warns.append("09-A 第 %d 题选项不足，跳过" % (k + 1))
            continue
        else:
            warns.append("09-A 第 %d 题括号里没答案，跳过" % (k + 1))
            continue

    # B 段：题号开头，题后 1~8 行内有「正确答案是」
    section = lines[b_start + 1:]
    heads = [i for i, line in enumerate(section)
             if re.match(r"^\d+[.、]\s*\S", line)]
    seq = 0
    for k, i in enumerate(heads):
        end = heads[k + 1] if k + 1 < len(heads) else len(section)
        block = [plain(x) for x in section[i:end]]
        block = [x for x in block if x]
        ai = next((j for j, line in enumerate(block)
                   if re.match(r"^正确的?答案[是：:]", line)), None)
        if ai is None:
            warns.append("09-B 第 %d 题没有「正确答案是」，跳过" % (k + 1))
            continue
        answer = clean(re.sub(r"^正确的?答案[是：:]?\s*", "", block[ai]))
        answer = answer.strip('"“” ').rstrip("。.").strip('"“” ')
        before = block[:ai]
        stem_parts, opts = [], []
        for line in before:
            found = list(re.finditer(r"([a-d])[.．]\s*(.*?)(?=\s+[a-d][.．]|$)", line))
            if len(found) >= 2:
                for fm in found:
                    opts.append(opt(fm.group(1).lower(), fm.group(2)))
            else:
                stem_parts.append(line)
        stem = clean(" ".join(stem_parts))
        seq += 1
        if answer in ("对", "错"):
            out.append(make_q("ai09-b-q%d" % (k + 1), "judge", stem,
                              [opt("对", ""), opt("错", "")], answer, [], ""))
        elif (len(answer) >= 1 and answer[0] in "abcd" and
              (len(answer) == 1 or answer[1:2] in ".．、 ")) and opts:
            letter = answer[0]
            text_of = next((o["text"] for o in opts if o["label"] == letter), answer)
            out.append(make_q("ai09-b-q%d" % (k + 1), "single", stem,
                              opts, text_of, [letter], ""))
        else:
            out.append(make_q("ai09-b-q%d" % (k + 1), "short", stem, [], answer, [], ""))
    return out, warns


def extract_08(src):
    """lamper 复习手册：末尾一行长文本里嵌了 20 道括号答案填空题。

    前面「二、选择题(答案回复可见)」那组没有答案，不入库，只在阅读页保留。
    本材料是 CC BY-SA 4.0，刷题页介绍里保留署名与协议链接。
    """
    path = os.path.join(src, "md", "08-复习参考-lamper.md")
    text = io.open(path, encoding="utf-8").read().replace("\r\n", "\n")
    host = next((x for x in text.split("\n")
                 if "在微机中" in x and "VGA" in x and "BirdT" in x), "")
    if not host:
        return [], ["08 找不到填空题段落"]
    line = host[host.find("3. 在微机中"):]
    chunks = re.split(r"(?=\d+[.、]\s)", line)
    out, warns = [], []
    seq = 0
    for chunk in chunks:
        m = re.match(r"(\d+)[.、]\s*(.*)$", chunk.strip())
        if not m:
            continue
        num, body = m.group(1), m.group(2).strip()
        am = re.search(r"[（(]([^（）()\s][^（）()]*)[）)]", body)
        if not am:
            warns.append("08 第 %s 题括号里没答案，跳过" % num)
            continue
        answer = clean(am.group(1))
        stem = clean(body[:am.start()] + "____" + body[am.end():])
        stem = re.sub(r"\s+[A-D]\s+.*$", "", stem)
        if not stem or len(answer) > 30:
            warns.append("08 第 %s 题答案或题干异常，跳过" % num)
            continue
        seq += 1
        out.append(make_q("ai08-f-q%d" % seq, "short", stem, [], answer, [], ""))
    return out, warns


def extract_07(src):
    """期末考点复习课扩充版：### 题型 N 标题 分块，附答案与 ①②③ 解析。

    这份是质量最高的来源：50 选择 + 22 判断 + 25 填空 + 6 综合。
    个别题的题干被转换成了独立的 ### 小标题（题型前缀缺失），
    这种块并回上一题，否则题干会丢。
    """
    path = os.path.join(src, "md", "07-期末考点复习课-扩充版.md")
    text = io.open(path, encoding="utf-8").read().replace("\r\n", "\n")
    lines = text.split("\n")
    heads = [i for i, line in enumerate(lines) if line.startswith("### ")]
    blocks, cur = [], None
    for k, start in enumerate(heads):
        end = heads[k + 1] if k + 1 < len(heads) else len(lines)
        title = lines[start][4:].strip()
        m = re.match(r"^(选择题|判断题|填空题|综合题)\s*(\d+)\s*(.*)$", title)
        if m:
            kind, num, rest = m.group(1), m.group(2), m.group(3)
            if rest.startswith("解答") and cur is not None and cur["num"] == num:
                # 同一题的「解答」块（综合题把解答单独开成小标题）：
                # 并回题目块，题干取解答之前的内容，解答全文当解析
                cur["lines"].extend([rest] + lines[start + 1:end])
                continue
            cur = {"kind": kind, "num": num,
                   "lines": [rest] + lines[start + 1:end]}
            blocks.append(cur)
        elif cur is not None:
            # 没有题型前缀的 ### 块，是上一题被拆开的题干
            cur["lines"].insert(0, title)
            cur["lines"].extend(lines[start + 1:end])

    out, warns = [], []
    for b in blocks:
        raw = [line for line in b["lines"]
               if line.strip() and not line.startswith("![page")
               and not line.startswith("<!--")
               and not re.fullmatch(r"\d+", line.strip())]
        ai = next((i for i, line in enumerate(raw)
                   if re.match(r"^答案[：:]?", line)), None)
        if ai is None:
            # 综合题：答案不在「答案：」行，而在同一题的「解答」块里
            si = next((i for i, line in enumerate(raw)
                       if line.strip().startswith("解答")), None)
            if si is None:
                warns.append("07 %s 第 %s 题没有答案，跳过" % (b["kind"], b["num"]))
                continue
            head_part = raw[:si]
            sol_part = raw[si:]
            stem_lines = []
            for line in head_part:
                found = list(re.finditer(r"([A-D])\.\s*(.*?)(?=\s+[A-D]\.|$)", line))
                if len(found) >= 2:
                    continue
                stem_lines.append(line)
            stem = clean(" ".join(stem_lines))
            stem = re.sub(r"^题目[：:]\s*", "", stem)
            if not stem:
                warns.append("07 %s 第 %s 题题干为空，跳过" % (b["kind"], b["num"]))
                continue
            qid_s = "ai07-%s-q%s" % ({"选择题": "c", "判断题": "j",
                                       "填空题": "f", "综合题": "s"}.get(b["kind"], "x"),
                                      b["num"])
            out.append(make_q(qid_s, "short", stem, [],
                              "见下方详解（该题的解答写在解析里）", [],
                              " ".join(sol_part)))
            continue
        answer_line = re.sub(r"^答案[：:]?\s*", "", raw[ai]).strip()

        before, after = raw[:ai], raw[ai + 1:]

        # 解析：①②③ 及后续说明，遇到「课件依据」就停
        sol = []
        for line in after:
            if line.startswith("课件依据"):
                break
            line = re.sub(r"^[①②③④⑤⑥]\s*", "", line).strip()
            if line:
                sol.append(line)

        options = []
        stem_lines = []
        for line in before:
            found = list(re.finditer(r"([A-D])\.\s*(.*?)(?=\s+[A-D]\.|$)", line))
            if len(found) >= 2:
                for fm in found:
                    options.append(opt(fm.group(1).lower(), fm.group(2)))
            else:
                stem_lines.append(line)
        stem = clean(" ".join(stem_lines))
        if not stem:
            warns.append("07 %s 第 %s 题题干为空，跳过" % (b["kind"], b["num"]))
            continue

        kind = b["kind"]
        qid = "ai07-%s-q%s" % ({"选择题": "c", "判断题": "j",
                                "填空题": "f", "综合题": "s"}.get(kind, "x"), b["num"])
        if kind == "选择题":
            letter = answer_line[0].lower() if answer_line else ""
            if letter not in "abcd" or len(options) < 2:
                warns.append("07 选择题 第 %s 题答案或选项异常，跳过" % b["num"])
                continue
            text_of = next((o["text"] for o in options if o["label"] == letter), answer_line)
            out.append(make_q(qid, "single", stem, options,
                              text_of, [letter], " ".join(sol)))
        elif kind == "判断题":
            if "正确" in answer_line or answer_line.upper() in ("T", "TRUE", "对"):
                letter = "对"
            elif "错误" in answer_line or answer_line.upper() in ("F", "FALSE", "错"):
                letter = "错"
            else:
                warns.append("07 判断题 第 %s 题答案异常：%s，跳过" % (b["num"], answer_line))
                continue
            out.append(make_q(qid, "judge", stem,
                              [opt("对", ""), opt("错", "")], letter, [], " ".join(sol)))
        else:
            out.append(make_q(qid, "short", stem, [], answer_line, [], " ".join(sol)))
    return out, warns


def extract_01(src):
    """真题回忆版：按「选择 / 判断题 / 主观题」分段，答案取题末括号。"""
    path = os.path.join(src, "md", "01-真题回忆版-2025.md")
    lines = io.open(path, encoding="utf-8").read().replace("\r\n", "\n").split("\n")
    section, out, warns = "", [], []
    seq = 0
    for line in lines:
        s = line.strip()
        if s in ("选择", "判断题", "主观题"):
            section = s
            continue
        if s in ("一、", "二、"):
            continue
        m = re.match(r"^(\d+)\.\s+(.+)$", s)
        if not m or not section:
            continue
        num, stem = m.group(1), m.group(2).strip()
        am = re.search(r"（([^（）]*)\）\s*$", stem)
        if not am:
            warns.append("01 %s 第 %s 题题末没有答案，跳过" % (section, num))
            continue
        answer = clean(am.group(1))
        stem = stem[:am.start()].strip()
        if not answer or "忘" in answer or answer in ("?", "？"):
            warns.append("01 %s 第 %s 题答案不可靠（%s），跳过" % (section, num, answer))
            continue
        seq += 1
        if section == "判断题":
            letter = "对" if answer.upper() in ("T", "TRUE", "对", "√") else "错"
            q = make_q("ai01-q%d" % seq, "judge", stem,
                       [opt("对", ""), opt("错", "")], letter, [], "")
        else:
            q = make_q("ai01-q%d" % seq, "short", stem, [], answer, [], "")
        out.append(q)
    return out, warns


def extract_11(src):
    """乐学题库：**试题 N** 开头，括号里是答案，选项写成一行 a. b. c. d.。"""
    path = os.path.join(src, "md", "11-题库-乐学.md")
    text = io.open(path, encoding="utf-8").read().replace("\r\n", "\n")
    chunks = re.split(r"(?=\*\*试题\s*\d+\*\*)", text)
    out, warns = [], []
    seq = 0
    set_no = 1
    last_num = 0
    for chunk in chunks:
        m = re.match(r"\*\*试题\s*(\d+)\*\*\s*(.*)", chunk, re.S)
        if not m:
            continue
        num, rest = m.group(1), m.group(2)
        # 几套题各从 1 开始编号，题号回到 1 就说明换了一套
        if int(num) <= int(last_num or 0):
            set_no += 1
        last_num = num
        # 答案取第一个括号：后半段常跟「(7000H-3001H+1=...)」这类演算，
        # 取最后一个会把演算当成答案。
        am = re.search(r"[（(]([^（）()]*)[）)]", rest)
        if not am:
            warns.append("11 第 %s 题没有括号答案，跳过" % num)
            continue
        answer = clean(am.group(1)).lower()
        stem = rest[:am.start()].strip()
        if not stem:
            # 答案写在最前面（如「（ 寄存器 ）是用来临时存放数据…」），题干在答案之后
            stem = rest[am.end():].strip()
        if not stem:
            warns.append("11 第 %s 题答案写在题干开头，题干为空，跳过" % num)
            continue
        if not answer or "忘" in answer:
            warns.append("11 第 %s 题答案不可靠（%s），跳过" % (num, answer))
            continue

        options = []
        lm = re.search(r"(?:^|\n)\s*([a-d]\.[^\n]{2,200})", rest)
        if lm:
            for part in re.split(r"\s+(?=[a-d]\.)", lm.group(1).strip()):
                mo = re.match(r"([a-d])\.\s*(.*)", part.strip())
                if mo:
                    options.append(opt(mo.group(1), mo.group(2)))

        seq += 1
        if answer in ("t", "f", "true", "false", "对", "错", "√", "×"):
            letter = "对" if answer in ("t", "true", "对", "√") else "错"
            out.append(make_q("ai11-s%d-q%s" % (set_no, num), "judge", stem,
                              [opt("对", ""), opt("错", "")], letter, [], ""))
        elif len(answer) == 1 and answer in "abcd" and options:
            text_of = next((o["text"] for o in options if o["label"] == answer), answer)
            out.append(make_q("ai11-s%d-q%s" % (set_no, num), "single", stem,
                              options, text_of, [answer], ""))
        else:
            out.append(make_q("ai11-s%d-q%s" % (set_no, num), "short", stem, [], answer, [], ""))
    return out, warns


def extract_10(src):
    """MOOC 题库：按「答案：XXXX」串给紧随其后的题目顺序配答案。"""
    path = os.path.join(src, "md", "10-题库-MOOC.md")
    lines = io.open(path, encoding="utf-8").read().replace("\r\n", "\n").split("\n")
    out, warns = [], []
    ans_positions = [(i, re.findall(r"[A-Z]", m.group(1)))
                     for i, line in enumerate(lines)
                     for m in [re.search(r"答案：\s*([A-Z\s]+)", line)] if m]

    for gi, (start, answers) in enumerate(ans_positions):
        end = ans_positions[gi + 1][0] if gi + 1 < len(ans_positions) else len(lines)
        segment = lines[start + 1:end]
        items = []
        seen_nums = set()
        for i, line in enumerate(segment):
            m = re.match(r"^\s*(\d+)\s*\\?\.?\s*(单选|判断|填空)?\s*(.+)$", line)
            if not m:
                continue
            num, kind, stem = m.group(1), m.group(2) or "", m.group(3)
            # 同一个题号只算一题：源里一道题的题干常占好几行，
            # 按行数配答案会把「一道题」数成好几道，整组就判成数量不符被丢掉
            if num in seen_nums:
                continue
            seen_nums.add(num)
            # 选项：本题到下一题之间的正文（选项常分两行，甚至挤在一行）
            tail = []
            for follow in segment[i + 1:]:
                if re.match(r"^\s*(\d+)\s*\\?\.?\s*(单选|判断|填空)?\s*\S", follow):
                    break        # 下一题开始了，选项别越界
                tail.append(follow)
            opts = parse_options("\n".join(tail))
            items.append((num, kind, stem.strip(), opts))

        # 答案串按顺序对到题目上（每组「答案个数」与「题号个数」相等，已核对）。
        # 对不上的组整组丢弃：宁可少收，也不能把答案安到别的题上。
        letters = [a.lower() for a in answers]
        paired = []
        broken = False
        for k, (num, kind, stem, opts) in enumerate(items):
            if k >= len(letters):
                broken = True
                break
            a = letters[k]
            if a in ("t", "f", "true", "false", "对", "错", "√", "×"):
                paired.append((num, stem, opts, a, "judge"))
            elif a in "abcd" and opts:
                paired.append((num, stem, opts, a, "single"))
            else:
                broken = True
                break
        if broken or len(paired) != len(letters):
            warns.append("10 第 %d 组答案 %d 个、可配题 %d 道，数量或题型不符，整组跳过"
                         % (gi + 1, len(answers), len(paired)))
            continue
        for num, stem, opts, a, kind in paired:
            if kind == "judge":
                out.append(make_q("ai10-%d-j-%s" % (gi + 1, num), "judge", stem,
                                  [opt("对", ""), opt("错", "")],
                                  "对" if a in ("t", "true", "对", "√") else "错", [], ""))
            else:
                text_of = next((o["text"] for o in opts if o["label"] == a), a)
                out.append(make_q("ai10-%d-c-%s" % (gi + 1, num), "single",
                                  stem, opts, text_of, [a], ""))
    return out, warns


# ---------------------------------------------------------------- 怪题判定
#
# 题库是从 PDF / Word 转出来的 Markdown 里挑的，有些条目并不是一道干净的题：
#   · 题干里混进了大段讲义正文或相邻题目（多题粘连）；
#   · 括号里的答案与题干对不上（上下答案不符）；
#   · 答案本身异常（空、或长到不像答案）。
# 这类条目按使用方的规矩当作「怪题」：单独整理成 Word 供人工复核，
# **不进题库**，以免刷题时遇到莫名其妙的内容。

ODD_STEM_MAX = 120          # 题干超过这个字数，判定为混入了无关内容
QNUM_RE = re.compile(r"(?:(?<=^)|(?<=[\s，。；、]))\d{1,2}\s*[．.、](?!\d)")


# 人工复核后判定为怪题的条目（id → 理由）。
# 这些题源里确实写了个「答案」，但答案和题干对不上，照样不入库，
# 单独列进怪题清单交人工定夺。
MANUAL_ODD = {
    "ai09-a-q61": "选项四项读下来都对，原题的「错误项」指不出来",
    "ai09-a-q72": "题问「既可输入又可输出」，答案却是硬盘驱动器（属存储设备）",
    "ai09-a-q81": "题干说字长 4 位，答案却是 32 位（按 4 字节才对）",
    "ai09-a-q135": "答案是「P13 表1.2」，指向教材插图而不是答案",
    "ai09-a-q141": "答案是「P13 表1.2」，指向教材插图而不是答案",
    "ai09-a-q175": "题干残缺（问主存储器的优点），答案「内存」答非所问",
    "ai10-5-j-5": "题干问「描述正确的是」却按判断题给对/错，题型与题干矛盾",
}


def odd_reason(q):
    """返回空字符串表示这题没问题；否则返回判定理由。"""
    stem = (q.get("stem") or "").strip()
    answer = (q.get("answer") or "").strip()
    if q.get("id") in MANUAL_ODD:
        return MANUAL_ODD[q["id"]]
    if not stem:
        return "题干为空"
    if len(stem) > ODD_STEM_MAX:
        return "题干超过 %d 字，混入了大段无关内容" % ODD_STEM_MAX
    marks = QNUM_RE.findall(stem)
    if len(marks) >= 2:
        return "题干里出现 %d 处题号，多题粘连" % len(marks)
    if q.get("type") == "single":
        labels = set(o["label"] for o in q.get("options") or [])
        letters = q.get("answerLetters") or []
        if letters and not all(l in labels for l in letters):
            return "答案字母不在选项里（上下答案不符）"
    if len(answer) > 40:
        return "答案异常（超过 40 字）"
    if answer == "略":
        return "原文件此处没有给出答案（只写了「略」）"
    if len(answer) == 1 and answer.isdigit():
        return "答案是单个数字，多半是把原文件的序号当成了答案"
    return ""


def write_odd(odd, dry_run):
    """怪题清单：JSON 存档 + Word 清单（Word 需要 python-docx，没有就只出 JSON）。"""
    if not odd:
        return None
    path = os.path.join(DEST, "assets", "review", "odd_questions.json")
    if not dry_run:
        io.open(path, "w", encoding="utf-8", newline="\n").write(
            json.dumps(odd, ensure_ascii=False, indent=1))
    try:
        from docx import Document
        from docx.shared import Pt
    except Exception:
        print("（没装 python-docx，怪题只出 JSON，不生成 Word）")
        return path

    doc = Document()
    style = doc.styles["Normal"]
    style.font.name = "Microsoft YaHei"
    style.font.size = Pt(10.5)
    doc.add_heading("人工智能与计算科学题库 · 怪题清单", level=1)
    doc.add_paragraph(
        "下列条目从复习材料里提取出来时判定为「怪题」，按约定不录入题库，"
        "请人工复核后决定去留。判定标准见 build_review.py 的 odd_reason()。")
    doc.add_paragraph("共 %d 条。" % len(odd))
    for i, q in enumerate(odd, 1):
        doc.add_heading("%d. [%s] %s" % (i, q["id"], q.get("odd_reason", "")), level=3)
        doc.add_paragraph("题型：%s" % q.get("type", ""))
        doc.add_paragraph("题干：%s" % (q.get("stem") or "").strip())
        opts = q.get("options") or []
        if opts:
            doc.add_paragraph("选项：%s" % "　".join(
                "%s. %s" % (o["label"], o["text"]) for o in opts))
        doc.add_paragraph("提取到的答案：%s" % (q.get("answer") or "").strip())
    word = os.path.join(DEST, "AI题库怪题清单.docx")
    if not dry_run:
        doc.save(word)
    print("怪题清单 -> %s" % os.path.relpath(word, DEST))
    return word


def stem_key(stem):
    """题干归一化：去掉所有空白后作比较键，用来在 id 变化时找回同一条题。"""
    return re.sub(r"[\s\u3000]+", "", stem or "")


def dedupe_ids(questions):
    """id 必须唯一：同 id 的题共用一份解析与错题记录，重复就等于出错。
    发现重复就给后面的加 -2、-3 后缀，并打日志。"""
    seen = {}
    for q in questions:
        base = q["id"]
        n = seen.get(base, 0) + 1
        seen[base] = n
        if n > 1:
            q["id"] = "%s-%d" % (base, n)
            print("  [id] 重复的 id %s 改为 %s" % (base, q["id"]))


def write_questions(questions, dry_run):
    # 源材料没给解析的题，用 ai_solutions.json 里的 AI 解析补上，并显式标注来源。
    # 该文件由人工审阅后维护，脚本只读；新增题目没有对应解析就保持空着。
    sol_path = os.path.join(DEST, "assets", "review", "ai_solutions.json")
    ai_solutions = {}
    sol_by_stem = {}
    if os.path.exists(sol_path):
        raw = json.loads(io.open(sol_path, encoding="utf-8").read())
        if isinstance(raw.get("by_id"), dict):
            ai_solutions = raw["by_id"]
            sol_by_stem = raw.get("by_stem") or {}
        else:
            ai_solutions = raw          # 老格式：整份就是 id → 解析
    filled = 0
    used = {}
    for i, q in enumerate(questions, 1):
        q["no"] = i
        if not q.get("solution", "").strip():
            # 先按 id 找；id 变了（抽题规则调整）就按题干找，解析不会丢
            text = ai_solutions.get(q["id"]) or sol_by_stem.get(stem_key(q.get("stem")))
            if text:
                # 标注不写进解析正文：正文前缀会干扰阅读。用独立布尔标记，
                # 由前端在详解末尾渲染成胶囊（见 appendAnswerBlocks）。
                q["solution"] = text
                q["aiSolution"] = True
                used[q["id"]] = text
                filled += 1
    print("AI 解析补入 %d 题（标注「AI 生成解析」）" % filled)
    # 回写：把这次用上的解析并回 ai_solutions.json，文件始终是「全量映射」
    merged_map = dict(ai_solutions)
    merged_map.update(used)
    # 题干索引：以后抽题规则改了、id 位移了，也能按题干把解析找回来
    stem_index = dict(sol_by_stem)
    for q in questions:
        if q["id"] in merged_map:
            stem_index[stem_key(q.get("stem"))] = q["id"]
    if not dry_run:
        io.open(sol_path, "w", encoding="utf-8", newline="\n").write(
            json.dumps({"by_id": merged_map, "by_stem": stem_index},
                       ensure_ascii=False, indent=1))
    dedupe_ids(questions)
    data = {
        "generated": "2026-12-09",
        "total": len(questions),
        "source": "人工智能与计算科学复习材料（真题回忆版 / 试卷D带解析 / MOOC / 乐学）",
        "questions": questions,
    }
    path = os.path.join(DEST, "assets", "review", "questions.js")
    content = ("window.AI_QUIZ_DATA = " +
               json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n")
    if not dry_run:
        io.open(path, "w", encoding="utf-8", newline="\n").write(content)
    return path


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--src", default=DEFAULT_SRC, help="交接产物目录")
    ap.add_argument("--dry-run", action="store_true", help="只报告，不写文件")
    args = ap.parse_args()

    made = build_pages(args.src, args.dry_run)
    print("阅读页 %d 份：" % len(made))
    for filename, path, _ in made:
        print("  %-28s -> %s" % (filename, os.path.relpath(path, DEST)))

    questions, warns = [], []
    for name, fn in (("09 复习笔记", extract_09),
                     ("08 lamper手册", extract_08),
                     ("07 复习课扩充", extract_07),
                     ("04 试卷D解析", extract_04),
                     ("01 真题回忆", extract_01),
                     ("11 乐学题库", extract_11),
                     ("10 MOOC题库", extract_10)):
        qs, ws = fn(args.src)
        print("%s：%d 题" % (name, len(qs)))
        questions.extend(qs)
        warns.extend(ws)

    # 怪题分流 + 题干去重：不合格的、重复的都不进题库
    clean, odd, seen_stem = [], [], {}
    for q in questions:
        reason = odd_reason(q)
        if reason:
            q["odd_reason"] = reason
            odd.append(q)
            continue
        key = re.sub(r"[\s\u3000]+", "", q.get("stem") or "")
        if key in seen_stem:
            q["odd_reason"] = "与 %s 题干重复" % seen_stem[key]
            odd.append(q)
            continue
        seen_stem[key] = q["id"]
        clean.append(q)
    print("题库收录 %d 题；判为怪题 %d 题（不进库，见 odd_questions.json / Word 清单）"
          % (len(clean), len(odd)))
    write_odd(odd, args.dry_run)

    path = write_questions(clean, args.dry_run)
    print("题目总数 %d -> %s" % (len(clean), os.path.relpath(path, DEST)))
    if warns:
        print("跳过 %d 条（源材料本身缺答案或格式不确定）：" % len(warns))
        for w in warns[:20]:
            print("  - " + w)
        if len(warns) > 20:
            print("  ... 其余 %d 条略" % (len(warns) - 20))


if __name__ == "__main__":
    main()
