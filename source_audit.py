# -*- coding: utf-8 -*-
"""题库源覆盖审计：源材料里的题，是不是都进到站点的题库里了？

两个题库各查一遍：

* 机械工程题库 —— 源是 `机械工程题库-md/*.md`（每份 front matter 里写明题数，
  正文里每题一个 `ID:xxxx`）。逐个 ID 对比站点 `assets/quiz/questions.js`，
  报出「源里有、库里没有」的漏题与「库里有、源里没有」的异常。
* 人工智能与计算科学 —— 源是 `网页复习版/md/*.md`（11 份）。源侧按每份材料
  自己的格式数一遍题目标记，抽取侧复用 `build_review.py` 的抽取函数拿到
  「入库 / 跳过（原因）」，再和站点 `assets/review/questions.js` 对账。

只读脚本，不改任何文件。用法：

    python source_audit.py
    python source_audit.py --mech-src <机械题库目录> --ai-src <网页复习版目录>
"""
from __future__ import unicode_literals

import argparse
import collections
import io
import json
import os
import re
import sys

REPO = os.path.dirname(os.path.abspath(__file__))
DEFAULT_MECH = r"C:\Users\35032\AppData\Roaming\reasonix\global-workspace\机械工程题库"
DEFAULT_AI = (r"C:\Users\35032\AppData\Roaming\reasonix\global-workspace"
              r"\人工智能与计算科学题库\网页复习版")

sys.path.insert(0, REPO)
import build_review  # noqa: E402  （抽取逻辑只有一份，审计复用它，别再抄一遍）


# --------------------------------------------------------------------------
# 工具
# --------------------------------------------------------------------------

def load_questions_js(path, global_name):
    """读 `window.<NAME> = {...};` 并解析成 dict。"""
    raw = io.open(path, encoding="utf-8").read()
    raw = re.sub(r"^\s*window\.%s\s*=\s*" % re.escape(global_name), "", raw)
    raw = re.sub(r";\s*$", "", raw.strip())
    return json.loads(raw)


def read(path):
    return io.open(path, encoding="utf-8").read().replace("\r\n", "\n")


def front_matter(text):
    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    if not m:
        return {}
    out = {}
    for line in m.group(1).split("\n"):
        if ":" not in line:
            continue
        k, v = line.split(":", 1)
        out[k.strip()] = v.strip().strip('"')
    return out


def head(title):
    print("\n" + title)
    print("-" * 72)


def table(rows, widths):
    for row in rows:
        cells = []
        for w, v in zip(widths, row):
            cells.append(str(v).ljust(w) if isinstance(v, str) else str(v).rjust(w))
        print("  " + "  ".join(cells))


# --------------------------------------------------------------------------
# 机械工程题库
# --------------------------------------------------------------------------

def audit_mech(src, repo):
    md_dir = os.path.join(src, "机械工程题库-md")
    js_path = os.path.join(repo, "assets", "quiz", "questions.js")
    head("机械工程题库 · 源 → 库 覆盖审计")
    if not os.path.isdir(md_dir):
        print("  源目录不存在：" + md_dir)
        return
    if not os.path.exists(js_path):
        print("  站点数据不存在：" + js_path)
        return

    bank = load_questions_js(js_path, "QUIZ_DATA")
    bank_ids = set(q["id"] for q in bank["questions"])

    rows = []
    src_ids = set()
    total_blocks = 0
    for name in sorted(os.listdir(md_dir)):
        if not name.endswith(".md") or name == "README.md":
            continue
        text = read(os.path.join(md_dir, name))
        fm = front_matter(text)
        blocks = re.findall(r"^## 第\s*(\d+)\s*题", text, re.M)
        ids = re.findall(r"`ID:(\d+)`", text)
        src_ids.update(ids)
        total_blocks += len(blocks)
        rows.append((name, fm.get("题数", "—"), len(blocks), len(ids),
                     len(set(ids) & bank_ids), len(set(ids) - bank_ids)))

    table(rows, [26, 8, 8, 8, 8, 8])
    print("\n  源合计：题块 %d 个，唯一 ID %d 个" % (total_blocks, len(src_ids)))
    print("  站点库：%d 题，唯一 ID %d 个" % (len(bank["questions"]), len(bank_ids)))
    missing = sorted(src_ids - bank_ids)
    extra = sorted(bank_ids - src_ids)
    print("  漏题（源里有、库里没有）：%d" % len(missing))
    if missing:
        print("    " + ", ".join(missing[:40]) + (" …" if len(missing) > 40 else ""))
    print("  多余（库里有、源里没有）：%d" % len(extra))
    if extra:
        print("    " + ", ".join(extra[:40]) + (" …" if len(extra) > 40 else ""))


# --------------------------------------------------------------------------
# 人工智能与计算科学
# --------------------------------------------------------------------------

# 源侧「题目标记」计数：每份材料格式不同，各用各的识别式。
# 只数「看起来是一道题」的标记，用来和入库数对照；不是权威题数，只是上限。
SOURCE_COUNTERS = {
    "01-真题回忆版-2025.md": (
        "按「选择 / 判断题 / 主观题」分段里的 `N. 题干` 计数",
        lambda text: count_sections_01(text)),
    "02-考试题库-回忆版.md": (
        "全文 `N. 题干` 计数（材料自述没附答案，按设计不入库）",
        lambda text: len(re.findall(r"^\d+\.\s+\S", text, re.M))),
    "03-试卷D.md": (
        "全文 `N. 题干` 计数（只有题目清单、无答案，按设计不入库）",
        lambda text: len(re.findall(r"^\d+\.\s+\S", text, re.M))),
    "04-试卷D-带解析.md": (
        "`### N.` 计为主观题题块 + `#### (N)` 计子问",
        lambda text: (len(re.findall(r"^###\s+\d+\.", text, re.M)),
                      len(re.findall(r"^####\s*\(\d+\)", text, re.M)))),
    "05-划重点粗记-2025.md": (
        "要点式笔记，没有成题结构",
        lambda text: 0),
    "06-A期末复习笔记.md": (
        "图片型 PDF，正文只有水印文字",
        lambda text: 0),
    "07-期末考点复习课-扩充版.md": (
        "`### 选择题/判断题/填空题/综合题 N` 计数",
        lambda text: len(re.findall(r"^###\s+(?:选择题|判断题|填空题|综合题)\s*\d+",
                                    text, re.M))),
    "08-复习参考-lamper.md": (
        "末尾填空题段落里按 `N.` 切块计数",
        lambda text: count_chunks_08(text)),
    "09-期末复习笔记-仅作参考.md": (
        "A 段 `N．` + B 段 `N.` 两段合计",
        lambda text: count_09(text)),
    "10-题库-MOOC.md": (
        "`答案：XXXX` 组数 / 组内题数",
        lambda text: count_10(text)),
    "11-题库-乐学.md": (
        "`**试题 N**` 计数",
        lambda text: len(re.findall(r"^\*\*试题\s*\d+\*\*", text, re.M))),
}


def count_sections_01(text):
    section = ""
    n = 0
    for line in text.split("\n"):
        s = line.strip()
        if s in ("选择", "判断题", "主观题"):
            section = s
            continue
        if not section:
            continue
        if re.match(r"^\d+\.\s+\S", s):
            n += 1
    return n


def count_chunks_08(text):
    host = next((x for x in text.split("\n")
                 if "在微机中" in x and "VGA" in x and "BirdT" in x), "")
    if not host:
        return 0
    line = host[host.find("3. 在微机中"):]
    return len([c for c in re.split(r"(?=\d+[.、]\s)", line)
                if re.match(r"\d+[.、]\s", c.strip())])


def count_09(text):
    lines = text.split("\n")
    a_start = next((i for i, line in enumerate(lines)
                    if "课程改革之前的大学计算机基础试题题库" in line), None)
    b_start = next((i for i, line in enumerate(lines)
                    if line.strip() == "教材练习题"), None)
    if a_start is None or b_start is None:
        return 0
    a = len(re.findall(r"^\d+[．.]\s*\S", "\n".join(lines[a_start + 1:b_start]), re.M))
    b = len(re.findall(r"^\d+[.、]\s*\S", "\n".join(lines[b_start + 1:]), re.M))
    return a + b


def count_10(text):
    lines = text.split("\n")
    ans_pos = [i for i, line in enumerate(lines) if re.search(r"答案：\s*[A-Z\s]+", line)]
    items = 0
    for gi, start in enumerate(ans_pos):
        end = ans_pos[gi + 1] if gi + 1 < len(ans_pos) else len(lines)
        for line in lines[start + 1:end]:
            if re.match(r"^\s*(\d+)\s*\\?\.?\s*(单选|判断|填空)?\s*(.+)$", line):
                items += 1
    return (len(ans_pos), items)


def classify(reason):
    """把跳过原因归到大类，便于看「为什么没入库」。"""
    if "选项不足" in reason:
        return "选项不足"
    if "没有答案" in reason or "没答案" in reason or "没有「正确答案是」" in reason:
        return "缺答案"
    if "答案不可靠" in reason:
        return "答案不可靠"
    if "答案不是字母" in reason:
        return "答案格式异常"
    if "数量不符" in reason:
        return "答案与题量不符"
    if "题干为空" in reason or "题干异常" in reason:
        return "题干异常"
    if "答案异常" in reason:
        return "答案异常"
    return "其它"


def audit_ai(src, repo):
    md_dir = os.path.join(src, "md")
    js_path = os.path.join(repo, "assets", "review", "questions.js")
    head("人工智能与计算科学 · 源 → 库 覆盖审计")
    if not os.path.isdir(md_dir):
        print("  源目录不存在：" + md_dir)
        return
    if not os.path.exists(js_path):
        print("  站点数据不存在：" + js_path)
        return

    bank = load_questions_js(js_path, "AI_QUIZ_DATA")
    bank_ids = set(q["id"] for q in bank["questions"])

    print("  一、源材料里的题目标记数（各材料格式不同，逐份统计）")
    rows = []
    for name in sorted(SOURCE_COUNTERS):
        path = os.path.join(md_dir, name)
        if not os.path.exists(path):
            rows.append((name, "缺文件", "", "", ""))
            continue
        how, value = SOURCE_COUNTERS[name]
        value = how and value or value
        text = read(path)
        n = SOURCE_COUNTERS[name][1](text)
        if isinstance(n, tuple):
            n = " / ".join(str(x) for x in n)
        rows.append((name, n, "", "", SOURCE_COUNTERS[name][0]))
    table([(r[0], r[1], r[4]) for r in rows], [30, 10, 58])

    print("\n  二、抽取结果（复用 build_review.py 的抽取逻辑）")
    raw_in = 0
    all_warns = []
    per_file = []
    candidates = []
    for name, fn in (("09 复习笔记", build_review.extract_09),
                     ("08 lamper手册", build_review.extract_08),
                     ("07 复习课扩充", build_review.extract_07),
                     ("04 试卷D解析", build_review.extract_04),
                     ("01 真题回忆", build_review.extract_01),
                     ("11 乐学题库", build_review.extract_11),
                     ("10 MOOC题库", build_review.extract_10)):
        qs, ws = fn(src)
        raw_in += len(qs)
        all_warns.extend(ws)
        candidates.extend(qs)
        per_file.append((name, len(qs), len(ws)))

    table(per_file, [18, 8, 8])
    # 与 build_review.main() 同口径：先按 odd_reason 分流怪题，再按题干去重，
    # 剩下的才是真正入库的题。早期版本这里直接拿候选数对账，494 vs 404 差 90
    # 正是那批怪题，误报成「数据与脚本不同步」。
    clean, odd, seen_stem = [], [], {}
    for q in candidates:
        reason = build_review.odd_reason(q)
        if reason:
            odd.append(q)
            continue
        key = re.sub(r"[\s\u3000]+", "", q.get("stem") or "")
        if key in seen_stem:
            odd.append(q)
            continue
        seen_stem[key] = q["id"]
        clean.append(q)
    total_in = len(clean)
    print("  抽取候选 %d 题；怪题 / 题干重复 %d 条；应入库 %d 题；站点库 %d 题"
          % (raw_in, len(odd), total_in, len(bank["questions"])))

    print("\n  三、跳过原因分类（源材料本身缺答案或格式不确定）")
    hist = collections.Counter(classify(w) for w in all_warns)
    for reason, n in hist.most_common():
        print("    %-14s %4d 条" % (reason, n))
    print("    合计 %d 条" % len(all_warns))

    print("\n  四、跳过原因的可救性（逐条看源文，判断是「源里没答案」还是「解析器没抓到」）")
    recoverability(src)

    print("\n  五、站点库对账")
    print("    库中 ID 数 %d；抽取重跑得到 %d 题" % (len(bank_ids), total_in))
    if total_in != len(bank["questions"]):
        print("    ⚠️ 数量不一致：重跑抽取 %d ≠ 库里 %d（数据与脚本不同步，需重跑生成）"
              % (total_in, len(bank["questions"])))
    else:
        print("    ✓ 数量一致")


def recoverability(src):
    """把跳过的那 377 条逐类判断：源里真没答案，还是解析规则没覆盖。

    判断依据写死在这里，方便以后改解析规则时对照着看数字变化。
    """
    md = os.path.join(src, "md")

    # ---- 09 A 段：题号行 + 括号答案 ----
    text = read(os.path.join(md, "09-期末复习笔记-仅作参考.md"))
    lines = text.split("\n")
    a_start = next((i for i, l in enumerate(lines)
                    if "课程改革之前的大学计算机基础试题题库" in l), None)
    b_start = next((i for i, l in enumerate(lines)
                    if l.strip() == "教材练习题"), None)
    if a_start is not None and b_start is not None:
        def plain(line):
            line = re.sub(r"\s+", " ", line).strip()
            return "" if (not line or line.startswith("<!--")
                          or line.startswith("![page") or line.isdigit()) else line
        sec = [plain(x) for x in lines[a_start + 1:b_start]]
        heads = [i for i, l in enumerate(sec) if re.match(r"^\d+[．.]\s*\S", l)]
        letter = textans = crossline = none = 0
        for k, i in enumerate(heads):
            end = heads[k + 1] if k + 1 < len(heads) else len(sec)
            head = sec[i]
            if re.search(r"[（(]\s*([A-Da-d])\s*[）)]", head):
                letter += 1
                continue
            if re.search(r"[（(]([^（）()]*)[）)]", head):
                textans += 1
                continue
            # 题干跨行：答案在续行里
            joined = " ".join(sec[i:end])
            if re.search(r"[（(]\s*([A-Da-d]|“[^”]+”)\s*[）)]", joined):
                crossline += 1
            else:
                none += 1
        print("    09-A 共 %d 道：字母答案 %d（其中选项用「A、」分隔而被跳过的可救）、"
              "括号内是文字答案 %d（填空题，可救）、题干跨行 %d（可救）、确实无答案 %d"
              % (len(heads), letter, textans, crossline, none))

        # ---- 09 B 段 ----
        secB = lines[b_start + 1:]
        headsB = [i for i, l in enumerate(secB) if re.match(r"^\d+[.、]\s*\S", l)]
        shi = colon = 0
        for k, i in enumerate(headsB):
            end = headsB[k + 1] if k + 1 < len(headsB) else len(secB)
            blk = [x.strip() for x in secB[i:end] if x.strip()]
            if any(re.match(r"^正确的?答案是", x) for x in blk):
                shi += 1
            elif any(re.match(r"^正确答案[：:]", x) for x in blk):
                colon += 1
        print("    09-B 共 %d 行编号：带「正确的答案是」%d（已入库）、冒号式「正确答案：」%d（可救）、"
              "其余 %d 行是章节目录 / 知识点，不是题"
              % (len(headsB), shi, colon, len(headsB) - shi - colon))

    # ---- 10 MOOC：答案数 vs 唯一题号数 ----
    text = read(os.path.join(md, "10-题库-MOOC.md"))
    lines = text.split("\n")
    pos = [(i, re.findall(r"[A-Z]", m.group(1))) for i, line in enumerate(lines)
           for m in [re.search(r"答案：\s*([A-Z\s]+)", line)] if m]
    fixable = 0
    detail = []
    for gi, (st, ans) in enumerate(pos):
        end = pos[gi + 1][0] if gi + 1 < len(pos) else len(lines)
        nums = set()
        for line in lines[st + 1:end]:
            m = re.match(r"^\s*(\d+)\s*\\?\.?\s*(单选|判断|填空)?\s*(.+)$", line)
            if m:
                nums.add(m.group(1))
        same = len(nums) == len(ans)
        detail.append("组%d 答案%d/题号%d%s" % (gi + 1, len(ans), len(nums),
                                               "✓" if same else "✗"))
        if same and len(nums) > 0:
            fixable += len(ans)
    print("    10 MOOC：%s；按唯一题号配对后 %d 题可救（当前脚本按行序配对，多行题干被算成多题）"
          % ("，".join(detail), fixable))

    # ---- 07 综合题：答案写在「解答」块里 ----
    text = read(os.path.join(md, "07-期末考点复习课-扩充版.md"))
    lines = text.split("\n")
    heads = [i for i, l in enumerate(lines) if l.startswith("### ")]
    comp = 0
    for k, st in enumerate(heads):
        title = lines[st][4:].strip()
        if not re.match(r"^综合题\s*\d+", title):
            continue
        end = heads[k + 1] if k + 1 < len(heads) else len(lines)
        blk = [l for l in lines[st:end] if l.strip()]
        if any(re.match(r"^答案[：:]?", l.strip()) for l in blk):
            continue
        # 同一题号后面若跟着「解答」块，答案其实在里面
        if any("解答" in l for l in blk):
            comp += 1
    print("    07：综合题 %d 道没有「答案：」行，但同题号的「解答」块里写了答案，可救" % comp)

    # ---- 08：填空题里带答案的 vs 纯选择题 ----
    text = read(os.path.join(md, "08-复习参考-lamper.md"))
    host = next((x for x in text.split("\n")
                 if "在微机中" in x and "VGA" in x and "BirdT" in x), "")
    if host:
        line = host[host.find("3. 在微机中"):]
        chunks = [c for c in re.split(r"(?=\d+[.、]\s)", line)
                  if re.match(r"\d+[.、]\s", c.strip())]
        has = sum(1 for c in chunks
                  if re.search(r"[（(][^（）()\s][^（）()]*[）)]", c))
        print("    08：填空段落 %d 块，其中 %d 块括号里带答案（已入库）、%d 块是选择题"
              "（手册原注「答案回复可见」，源里确实没有答案）"
              % (len(chunks), has, len(chunks) - has))


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--mech-src", default=DEFAULT_MECH, help="机械工程题库源目录")
    ap.add_argument("--ai-src", default=DEFAULT_AI, help="网页复习版目录（含 md/）")
    ap.add_argument("--repo", default=REPO, help="站点仓库目录")
    ap.add_argument("--only", choices=["mech", "ai"], help="只审一个题库")
    args = ap.parse_args()

    if args.only != "ai":
        audit_mech(args.mech_src, args.repo)
    if args.only != "mech":
        audit_ai(args.ai_src, args.repo)
    print()
