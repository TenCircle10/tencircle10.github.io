#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Hugo 迁移 go/no-go 判定工具（公式渲染链）。

判定对象：源 md 里声明的公式串 vs Hugo 渲染后 HTML 里到达浏览器的公式串。
原理：本站 kramdown 链已关 math_engine，公式原样透传、由浏览器端 MathJax 3 渲染，
      线上长期验证正确。因此以「源 md 公式串」为正确性基线；只要 Hugo 侧
      Goldmark passthrough 后逐字一致，就证明迁移不会破坏公式渲染。

用法：
  python tools/hugo_check.py extract <html文件>          # 列出从 HTML 抽出的公式串
  python tools/hugo_check.py compare <md> <html>         # 比对单篇：源 md vs Hugo HTML
  python tools/hugo_check.py --check                     # 批量：content/notes 全部样本比对

不做浏览器模拟渲染、不装引擎，纯文本比对。
"""

import argparse
import html
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content" / "notes"
PUBLIC = ROOT / "public" / "notes"

# 公式定界符：与 MathJax 配置一致（$$/$/\[/\(）
BLOCK_DISPLAY = re.compile(r"\$\$(.+?)\$\$", re.S)
INLINE_DOLLAR = re.compile(r"(?<!\$)\$(?!\$)(.+?)(?<!\$)\$(?!\$)", re.S)
BRACKET_DISPLAY = re.compile(r"\\\[(.+?)\\\]", re.S)
PAREN_INLINE = re.compile(r"\\\((.+?)\\\)", re.S)
FENCE = re.compile(r"```.*?```", re.S)
FRONT_MATTER = re.compile(r"\A---\s*\n.*?\n---\s*\n", re.S)


def read_slug(md_path: Path) -> str:
    """Hugo 输出目录由 front matter 的 slug 决定，可能不同于文件名。"""
    text = md_path.read_text(encoding="utf-8")
    m = re.search(r'^slug:\s*"?([^"\n]+)"?\s*$', text, re.M)
    return m.group(1).strip() if m else md_path.stem


def strip_non_text(s: str) -> str:
    """去掉 front matter、fenced code block、MathJax 配置脚本，避免误判为公式。"""
    s = FRONT_MATTER.sub("", s)
    s = FENCE.sub("", s)
    # 渲染后的 HTML 里 <script> 含 MathJax 定界符配置（'$','$$'），非正文公式。
    s = re.sub(r"<script\b[^>]*>.*?</script>", "", s, flags=re.S | re.I)
    return s


def extract_formulas(text: str):
    """
    按出现顺序抽取公式串。先抽双定界符（$$ / \\[...\\]）占据区间，
    再在剩余文本里抽单定界符（$ / \\(...\\)），避免 $$ 被拆成两个 $。
    返回 [(start, formula), ...] 按 start 排序。
    """
    s = strip_non_text(text)
    found = []

    # 双定界符先占位
    occupied = []

    def take(pattern, kind):
        for m in pattern.finditer(s):
            a, b = m.span()
            if any(a >= x0 and b <= x1 for x0, x1 in occupied):
                continue
            occupied.append((a, b))
            body = html.unescape(m.group(1)).strip()
            found.append((a, kind, body))

    take(BLOCK_DISPLAY, "$$")
    take(BRACKET_DISPLAY, r"\[")
    take(INLINE_DOLLAR, "$")
    take(PAREN_INLINE, r"\(")

    found.sort(key=lambda x: x[0])
    return [(kind, body) for _, kind, body in found]


def normalize(s: str) -> str:
    """比对归一化：合并段内空白，保留字符本身（不做 NFKC，避免掩盖差异）。"""
    return re.sub(r"\s+", " ", s).strip()


def compare_pair(md_path: Path, html_path: Path):
    src = md_path.read_text(encoding="utf-8")
    out = html_path.read_text(encoding="utf-8")
    a = extract_formulas(src)
    b = extract_formulas(out)

    issues = []
    if len(a) != len(b):
        issues.append(f"公式条数不同：源 md {len(a)} 条，Hugo HTML {len(b)} 条")
    n = min(len(a), len(b))
    for i in range(n):
        ka, va = a[i]
        kb, vb = b[i]
        if ka != kb or normalize(va) != normalize(vb):
            issues.append(
                f"第 {i+1} 条不一致 [{ka} vs {kb}]\n"
                f"    源 : {va[:160]}\n"
                f"    Hugo: {vb[:160]}"
            )
    return len(a), len(b), issues


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("cmd", nargs="?", help="extract / compare")
    ap.add_argument("args", nargs="*")
    ap.add_argument("--check", action="store_true", help="批量比对 content/notes 全部样本")
    ns = ap.parse_args()

    if ns.check:
        samples = sorted(CONTENT.glob("*.md"))
        if not samples:
            print("没有找到样本笔记，请先复制。")
            return 1
        total_issues = 0
        for md in samples:
            html_path = PUBLIC / read_slug(md) / "index.html"
            if not html_path.exists():
                print(f"[SKIP] {md.name}: 找不到 Hugo 输出 {html_path}")
                total_issues += 1
                continue
            na, nb, issues = compare_pair(md, html_path)
            if issues:
                print(f"[DIFF] {md.name}  ({na}/{nb})")
                for it in issues:
                    print("  - " + it)
                total_issues += len(issues)
            else:
                print(f"[ OK ] {md.name}  ({na} 条公式逐字一致)")
        print(f"\n总计问题数：{total_issues}")
        return 0 if total_issues == 0 else 1

    if ns.cmd == "extract" and len(ns.args) == 1:
        p = Path(ns.args[0])
        for i, (kind, body) in enumerate(extract_formulas(p.read_text(encoding="utf-8")), 1):
            flat = body.replace("\n", "\\n")[:200]
            print(f"{i:3d} [{kind}] {flat}")
        return 0

    if ns.cmd == "compare" and len(ns.args) == 2:
        md, hp = Path(ns.args[0]), Path(ns.args[1])
        na, nb, issues = compare_pair(md, hp)
        print(f"源 md {na} 条 / Hugo HTML {nb} 条")
        if issues:
            for it in issues:
                print("  - " + it)
            return 1
        print("全部逐字一致 → GO")
        return 0

    ap.print_help()
    return 2


if __name__ == "__main__":
    sys.exit(main())
