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
        am = re.search(r"[（(]\s*([A-Da-d])\s*[）)]", head)
        if not am:
            warns.append("09-A 第 %d 题括号里没答案，跳过" % (k + 1))
            continue
        answer = am.group(1).lower()
        stem = clean(head[:am.start()] + "____" + head[am.end():])
        opts = []
        for line in section[i + 1:end]:
            for fm in re.finditer(r"([A-D])[．.]\s*(.*?)(?=\s+[A-D][．.]|$)", line):
                opts.append(opt(fm.group(1).lower(), fm.group(2)))
        if len(opts) < 2:
            warns.append("09-A 第 %d 题选项不足，跳过" % (k + 1))
            continue
        text_of = next((o["text"] for o in opts if o["label"] == answer), answer)
        out.append(make_q("ai09-a-q%d" % (k + 1), "single", stem,
                          opts, text_of, [answer], ""))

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
                   if re.match(r"^正确的?答案是", line)), None)
        if ai is None:
            warns.append("09-B 第 %d 题没有「正确答案是」，跳过" % (k + 1))
            continue
        answer = clean(re.sub(r"^正确的?答案是[：:]?\s*", "", block[ai]))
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
            out.append(make_q("ai09-b-q%d" % seq, "judge", stem,
                              [opt("对", ""), opt("错", "")], answer, [], ""))
        elif (len(answer) >= 1 and answer[0] in "abcd" and
              (len(answer) == 1 or answer[1:2] in ".．、 ")) and opts:
            letter = answer[0]
            text_of = next((o["text"] for o in opts if o["label"] == letter), answer)
            out.append(make_q("ai09-b-q%d" % seq, "single", stem,
                              opts, text_of, [letter], ""))
        else:
            out.append(make_q("ai09-b-q%d" % seq, "short", stem, [], answer, [], ""))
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
            cur = {"kind": m.group(1), "num": m.group(2),
                   "lines": [m.group(3)] + lines[start + 1:end]}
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
            warns.append("07 %s 第 %s 题没有答案，跳过" % (b["kind"], b["num"]))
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
    for chunk in chunks:
        m = re.match(r"\*\*试题\s*(\d+)\*\*\s*(.*)", chunk, re.S)
        if not m:
            continue
        num, rest = m.group(1), m.group(2)
        # 答案取第一个括号：后半段常跟「(7000H-3001H+1=...)」这类演算，
        # 取最后一个会把演算当成答案。
        am = re.search(r"[（(]([^（）()]*)[）)]", rest)
        if not am:
            warns.append("11 第 %s 题没有括号答案，跳过" % num)
            continue
        answer = clean(am.group(1)).lower()
        stem = rest[:am.start()].strip()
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
            out.append(make_q("ai11-q%d" % seq, "judge", stem,
                              [opt("对", ""), opt("错", "")], letter, [], ""))
        elif len(answer) == 1 and answer in "abcd" and options:
            text_of = next((o["text"] for o in options if o["label"] == answer), answer)
            out.append(make_q("ai11-q%d" % seq, "single", stem,
                              options, text_of, [answer], ""))
        else:
            out.append(make_q("ai11-q%d" % seq, "short", stem, [], answer, [], ""))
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
        for i, line in enumerate(segment):
            m = re.match(r"^\s*(\d+)\s*\\?\.?\s*(单选|判断|填空)?\s*(.+)$", line)
            if not m:
                continue
            num, kind, stem = m.group(1), m.group(2) or "", m.group(3)
            opts = []
            # 选项常分成两行（A/B 一行、C/D 一行），多看几行并按代号去重
            seen = set()
            for follow in segment[i + 1:i + 8]:
                for fm in re.finditer(r"·\s*([A-D])\.\s*(.*?)(?=\s*·\s*[A-D]\.|$)", follow):
                    label = fm.group(1).lower()
                    if label in seen:
                        continue
                    seen.add(label)
                    opts.append(opt(label, fm.group(2)))
            items.append((num, kind, stem.strip(), opts))

        usable = [it for it in items if it[3] or it[1] == "判断"]
        if len(usable) != len(answers):
            warns.append("10 第 %d 组答案 %d 个、可判题 %d 道，数量不符，整组跳过"
                         % (gi + 1, len(answers), len(usable)))
            continue
        for k, (num, kind, stem, opts) in enumerate(usable):
            a = answers[k].lower()
            if kind == "判断":
                out.append(make_q("ai10-%d-j-%s" % (gi + 1, num), "judge", stem,
                                  [opt("对", ""), opt("错", "")],
                                  "对" if a == "t" else "错", [], ""))
            else:
                text_of = next((o["text"] for o in opts if o["label"] == a), a)
                out.append(make_q("ai10-%d-c-%s" % (gi + 1, num), "single",
                                  stem, opts, text_of, [a], ""))
    return out, warns


def write_questions(questions, dry_run):
    # 源材料没给解析的题，用 ai_solutions.json 里的 AI 解析补上，并显式标注来源。
    # 该文件由人工审阅后维护，脚本只读；新增题目没有对应解析就保持空着。
    sol_path = os.path.join(DEST, "assets", "review", "ai_solutions.json")
    ai_solutions = {}
    if os.path.exists(sol_path):
        ai_solutions = json.loads(io.open(sol_path, encoding="utf-8").read())
    filled = 0
    for i, q in enumerate(questions, 1):
        q["no"] = i
        if not q.get("solution", "").strip() and q["id"] in ai_solutions:
            q["solution"] = "【AI 生成解析，仅供复习参考】" + ai_solutions[q["id"]]
            filled += 1
    print("AI 解析补入 %d 题（标注「AI 生成解析」）" % filled)
    data = {
        "generated": "2026-12-07",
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

    path = write_questions(questions, args.dry_run)
    print("题目总数 %d -> %s" % (len(questions), os.path.relpath(path, DEST)))
    if warns:
        print("跳过 %d 条（源材料本身缺答案或格式不确定）：" % len(warns))
        for w in warns[:20]:
            print("  - " + w)
        if len(warns) > 20:
            print("  ... 其余 %d 条略" % (len(warns) - 20))


if __name__ == "__main__":
    main()
