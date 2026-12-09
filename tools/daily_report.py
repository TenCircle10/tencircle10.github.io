# -*- coding: utf-8 -*-
"""每天从 Cloudflare Web Analytics 拉数据，生成逐页统计 MD 报告 + 前台今日访客 JSON。

用法：
  CF_API_TOKEN=xxx CF_ACCOUNT_ID=yyy python tools/daily_report.py
  CF_API_TOKEN=xxx CF_ACCOUNT_ID=yyy python tools/daily_report.py --date 2026-12-08
  python tools/daily_report.py --dry-run          # 不请求，只打印将查询的日期

凭证从环境变量读（不要写进源码）：
  CF_API_TOKEN   : Cloudflare API Token，权限 = Account / Analytics / Read
  CF_ACCOUNT_ID  : Cloudflare Account ID（dash 右侧栏可见）

产物：
  stats/YYYY-MM-DD.md         每日报告（MD，逐页明细 + 各维度 + 性能）
  stats/index.md              仪表盘（最近 7 天表格 + 全部日报链接）
  assets/stats/today.json     前台「今日访客」小字读这个文件
  assets/stats/history.json   累积汇总（按日期 upsert，仪表盘数据源，留 90 天）
"""
import argparse
import datetime as dt
import io
import json
import os
import sys
import urllib.request

API = "https://api.cloudflare.com/client/v4/graphql"
SITE_HOST = "tencircle10.github.io"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STATS_DIR = os.path.join(ROOT, "stats")
ASSET_DIR = os.path.join(ROOT, "assets", "stats")
HISTORY_FILE = os.path.join(ASSET_DIR, "history.json")
HISTORY_KEEP = 90   # history.json 最多留 90 天，够看趋势又不让文件无限涨


def graphql(token, query, variables):
    body = json.dumps({"query": query, "variables": variables}).encode("utf-8")
    req = urllib.request.Request(
        API,
        data=body,
        headers={"Authorization": "Bearer " + token, "Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=30) as r:
        payload = json.loads(r.read().decode("utf-8"))
    if payload.get("errors"):
        raise RuntimeError("GraphQL 错误: " + json.dumps(payload["errors"], ensure_ascii=False))
    return payload.get("data") or {}


def query_day(token, account, day):
    """拉近 24 小时（UTC）的总访客、逐页、国家、来源、设备、性能。"""
    start = day + "T00:00:00Z"
    end = (dt.date.fromisoformat(day) + dt.timedelta(days=1)).isoformat() + "T00:00:00Z"
    # 注意：GraphQL 查询体必须保持纯 ASCII —— CF 解析器不接受中文全角字符，
    # 连 # 注释里的中文也会触发 "Unexpected character" 语法错误。
    # rumPageloadEventsAdaptiveGroups 只暴露 count/dimensions/avg，没有 uniq。
    q = """
    query DayStats($account: String!, $start: Time!, $end: Time!, $host: String!) {
      viewer {
        accounts(filter: { accountTag: $account }) {
          visitors: rumPageloadEventsAdaptiveGroups(
            filter: { datetime_geq: $start, datetime_lt: $end, requestHost: $host }
            limit: 1
          ) { count }

          pages: rumPageloadEventsAdaptiveGroups(
            filter: { datetime_geq: $start, datetime_lt: $end, requestHost: $host }
            limit: 100 orderBy: [count_DESC]
          ) { count dimensions { requestPath } }

          countries: rumPageloadEventsAdaptiveGroups(
            filter: { datetime_geq: $start, datetime_lt: $end, requestHost: $host }
            limit: 20 orderBy: [count_DESC]
          ) { count dimensions { countryName } }

          referrers: rumPageloadEventsAdaptiveGroups(
            filter: { datetime_geq: $start, datetime_lt: $end, requestHost: $host }
            limit: 20 orderBy: [count_DESC]
          ) { count dimensions { refererHost } }

          devices: rumPageloadEventsAdaptiveGroups(
            filter: { datetime_geq: $start, datetime_lt: $end, requestHost: $host }
            limit: 10 orderBy: [count_DESC]
          ) { count dimensions { deviceType } }

          perf: rumPerformanceEventsAdaptiveGroups(
            filter: { datetime_geq: $start, datetime_lt: $end, requestHost: $host }
            limit: 1
          ) { count quantiles { pageLoadTimeP50 pageLoadTimeP75 pageLoadTimeP90 } }
        }
      }
    }
    """
    data = graphql(token, q, {
        "account": account, "start": start, "end": end, "host": SITE_HOST,
    })
    accts = (data.get("viewer") or {}).get("accounts") or []
    if not accts:
        raise RuntimeError("GraphQL 未返回 account 数据，检查 CF_ACCOUNT_ID 是否正确")
    return accts[0]


def uniq_count(rows):
    for r in rows:
        u = (r.get("uniq") or {}).get("uniques")
        if u is not None:
            return u
    return None


def dim_table(rows, dim, label):
    out = ["| %s | 浏览量 |" % label, "|---|---:|"]
    for r in rows:
        d = (r.get("dimensions") or {}).get(dim) or "(直接访问/未知)"
        out.append("| %s | %s |" % (d, r.get("count", 0)))
    if len(out) == 2:
        out.append("| （无数据） | 0 |")
    return "\n".join(out)


def build_md(day, a):
    visitors = a.get("visitors") or []
    views = sum(r.get("count", 0) for r in visitors)
    uv = uniq_count(visitors)
    pages = a.get("pages") or []
    pages_sorted = sorted(pages, key=lambda r: r.get("count", 0), reverse=True)

    lines = [
        "---",
        "layout: note",
        'title: "站点访问日报 · %s"' % day,
        'permalink: "/stats/%s/"' % day,
        'description: "站点 %s 的访问日报，逐页浏览量与访客数快照。"' % day,
        "home_link: false",
        "---",
        "",
        "# 站点访问日报 · " + day,
        "",
        "> 数据源：Cloudflare Web Analytics（`rumPageloadEventsAdaptiveGroups`），",
        "> 统计区间：%s 00:00 – 24:00 UTC。主机：`%s`。" % (day, SITE_HOST),
        "",
        "## 总览",
        "",
        "| 指标 | 数值 |",
        "|---|---:|",
        "| 页面浏览量（PV） | %d |" % views,
        "| 独立访客（UV） | %s |" % (uv if uv is not None else "—"),
        "| 被统计的页面数 | %d |" % len(pages_sorted),
        "",
        "> UV 说明：`rumPageloadEventsAdaptiveGroups` 数据集不提供 `uniq` 聚合，",
        "> 该口径下无法取独立访客数，故显示「—」；PV 与逐页数据不受影响。",
        "",
        "## 逐页访问（按浏览量降序）",
        "",
        "| 页面 URL | 浏览量 |",
        "|---|---:|",
    ]
    for r in pages_sorted:
        p = (r.get("dimensions") or {}).get("requestPath") or "/"
        lines.append("| `%s` | %s |" % (p, r.get("count", 0)))
    if not pages_sorted:
        lines.append("| （无数据） | 0 |")

    lines += [
        "",
        "## 国家 / 地区",
        "",
        dim_table(a.get("countries") or [], "countryName", "国家 / 地区"),
        "",
        "## 来源站点",
        "",
        dim_table(a.get("referrers") or [], "refererHost", "来源"),
        "",
        "## 设备类型",
        "",
        dim_table(a.get("devices") or [], "deviceType", "设备"),
        "",
        "## 加载性能",
        "",
    ]
    perf = a.get("perf") or []
    if perf and perf[0].get("quantiles"):
        q = perf[0]["quantiles"]

        def ms(v):
            return "—" if v is None else "%.0f ms" % (v / 1000.0)

        lines += [
            "| 分位 | 页面加载时间 |",
            "|---|---:|",
            "| P50 | %s |" % ms(q.get("pageLoadTimeP50")),
            "| P75 | %s |" % ms(q.get("pageLoadTimeP75")),
            "| P90 | %s |" % ms(q.get("pageLoadTimeP90")),
            "> Cloudflare 原始单位为微秒，已换算为毫秒。",
        ]
    else:
        lines.append("（无性能数据）")

    lines += [
        "",
        "---",
        "",
        "由 `tools/daily_report.py` 自动生成。后台数据 7 天后会被 Cloudflare 采样，",
        "本 MD 报告是当时的备份快照，长期留存逐页数字以本仓库为准。",
    ]
    return "\n".join(lines) + "\n"


def update_history(day, views, uv, page_count):
    """把当天汇总写进 history.json（按日期 upsert，倒序，最多留 HISTORY_KEEP 天）。

    history.json 是仪表盘的数据源：仪表盘只读它、不扫 stats/*.md，
    这样即使某天的 MD 被手动删掉，历史数字也还在。
    """
    rows = []
    if os.path.exists(HISTORY_FILE):
        try:
            with io.open(HISTORY_FILE, encoding="utf-8") as f:
                rows = json.load(f).get("days", [])
        except (ValueError, OSError):
            rows = []   # 文件坏了就当空表重建，不让一次写入失败卡住整套流程
    entry = {"date": day, "pv": views, "uv": uv, "pages": page_count}
    rows = [r for r in rows if r.get("date") != day] + [entry]
    rows.sort(key=lambda r: r.get("date", ""), reverse=True)
    payload = {
        "updated": dt.datetime.utcnow().isoformat() + "Z",
        "days": rows[:HISTORY_KEEP],
    }
    io.open(HISTORY_FILE, "w", encoding="utf-8", newline="\n").write(
        json.dumps(payload, ensure_ascii=False, indent=2) + "\n"
    )
    return payload["days"]


def write_index():
    """生成 /stats/ 解锁页：内容固定，不含任何统计数字（数字在密文里）。

    页面只放一个密码表单，解密与渲染交给 assets/stats/unlock.js。
    这里不读 history —— 明文数字绝不落到 stats/index.md。
    """
    lines = [
        "---",
        "layout: note",
        'title: "站点访问统计"',
        'permalink: "/stats/"',
        'description: "站点访问统计（加密）：输入密码后在本机解密显示。"',
        "home_link: false",
        "---",
        "",
        "# 站点访问统计",
        "",
        "报表以密文保存。输入密码后在**本机浏览器**解密显示——密码不会发送到",
        "任何服务器，也不会保存在本机（刷新后需重新输入）。",
        "",
        '<form id="stats-unlock" style="margin:18px 0;">',
        '  <input type="password" id="stats-pass" placeholder="访问密码" autocomplete="off"',
        '         style="padding:6px 10px;border:1px solid var(--border-color,#ccc);border-radius:4px;" />',
        '  <button type="submit" style="padding:6px 14px;">解锁</button>',
        '  <span id="stats-msg" style="margin-left:10px;color:var(--text-muted,#888);font-size:.8rem;"></span>',
        "</form>",
        "",
        '<div id="stats-view" hidden></div>',
        "",
        '<script src="/assets/stats/unlock.js"></script>',
    ]
    io.open(os.path.join(STATS_DIR, "index.md"), "w", encoding="utf-8", newline="\n").write(
        "\n".join(lines) + "\n"
    )


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--date", help="要统计的日期 YYYY-MM-DD，默认昨天")
    ap.add_argument("--dry-run", action="store_true", help="不发请求，只打印日期")
    args = ap.parse_args()

    day = args.date or (dt.date.today() - dt.timedelta(days=1)).isoformat()
    if args.dry_run:
        print("将查询 %s（UTC），主机 %s" % (day, SITE_HOST))
        return

    token = os.environ.get("CF_API_TOKEN", "")
    account = os.environ.get("CF_ACCOUNT_ID", "")
    if not token or not account:
        print("缺少环境变量 CF_API_TOKEN / CF_ACCOUNT_ID", file=sys.stderr)
        sys.exit(2)

    a = query_day(token, account, day)
    os.makedirs(STATS_DIR, exist_ok=True)
    os.makedirs(ASSET_DIR, exist_ok=True)

    md = build_md(day, a)
    io.open(os.path.join(STATS_DIR, day + ".md"), "w", encoding="utf-8", newline="\n").write(md)

    visitors = a.get("visitors") or []
    views = sum(r.get("count", 0) for r in visitors)
    uv = uniq_count(visitors)
    today = {
        "date": day,
        # 取不到 UV 时写 null（不是 0），前台只认数字，会整块隐藏，避免显示假的「今日访客 0」。
        "today_visitors": uv,
        "today_views": views,
        "generated": dt.datetime.utcnow().isoformat() + "Z",
    }
    io.open(os.path.join(ASSET_DIR, "today.json"), "w", encoding="utf-8", newline="\n").write(
        json.dumps(today, ensure_ascii=False, indent=2) + "\n"
    )
    page_count = len(a.get("pages") or [])
    update_history(day, views, uv, page_count)
    write_index()
    print("已生成 stats/%s.md、stats/index.md、assets/stats/today.json、assets/stats/history.json" % day)
    print("  PV=%d UV=%s 页面数=%d" % (views, uv, page_count))


if __name__ == "__main__":
    main()
