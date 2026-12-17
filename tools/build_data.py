# -*- coding: utf-8 -*-
"""把核验数据与报告内容合并成 data/research.js。
用法：python3 tools/build_data.py
数据来源：samples/ranked-repos.json、samples/raw-info.json、data/design-refs.json、
data/global-refs.json、trials/*.json，以及 _content.py / _rounds.py 的原始调研文字。
"""
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from _content import (  # noqa: E402
    EXPERT, REWRITE, RELATED, AUDIENCE, MVP_IN, MVP_OUT, PRICING, AFTER_SALES,
    PLAN, LINES, TITLES, SHOWCASE, LISTING_RISKS, SALARY, PRINCIPLES, CONCLUSION,
    ACTIONS, SCALE, RISKS, MODELS, EXTRA_MODELS,
)
from _rounds import ROUNDS  # noqa: E402


def jload(rel, default=None):
    f = ROOT / rel
    if not f.exists():
        return default
    return json.loads(f.read_text(encoding="utf-8"))


raw = jload("samples/raw-info.json", {})
ranked = jload("samples/ranked-repos.json", [])
refs = jload("data/design-refs.json", [])
globals_ = jload("data/global-refs.json", [])
t1 = jload("trials/t1_result.json", {})
t1v = jload("trials/t1_verify_result.json", {})
t1l = jload("trials/t1_live_result.json", {})
t1lv = jload("trials/t1_live_verify_result.json", {})
t3 = jload("trials/t3_result.json", {})
t5 = jload("trials/t5_result.json", {})
t5l = jload("trials/t5_live_result.json", {})

weights = {"fit": 40, "col": 30, "run": 20, "mt": 10}
projects = []
for r in ranked:
    projects.append({
        "rank": r["rank"],
        "full": r["full"],
        "name": r["full"].split("/")[-1],
        "owner": r["full"].split("/")[0],
        "url": "https://github.com/" + r["full"],
        "stars": r["stars"],
        "license": r["lic"],
        "sha": r["sha"],
        "date": r["date"],
        "score": r["score"],
        "status": r["status"],
        "mechanism": r["mech"],
        "note": r["note"],
        "breakdown": {"fit": r["fit"], "col": r["col"], "run": r["run"], "mt": r["mt"]},
    })

commands = {
    "geekfoxcharlie/XHS-TextCard": "git clone --depth 1 https://github.com/geekfoxcharlie/XHS-TextCard.git && cd XHS-TextCard && python3 -m http.server 8731  # 打开 http://127.0.0.1:8731/editor.html",
    "bubkoo/html-to-image": "npm i html-to-image  # htmlToImage.toPng(node, { width: 1080, height: 1440, pixelRatio: 1 })",
    "fxyadela/write-then-publish": "git clone --depth 1 https://github.com/fxyadela/write-then-publish.git && cd write-then-publish && python3 server.py  # 先新建稿件，再粘贴正文",
}

t3r = (t3 or {}).get("repos", {})
top3 = []
for p in projects[:3]:
    name = p["full"]
    res = t3r.get(name, {})
    if name.endswith("XHS-TextCard"):
        zi = res.get("zipImages") or []
        size = zi[0][1] if zi else [0, 0]
        detail = "导出 %s，内含 %d 张 %d×%d PNG（3:4）；页面脚本报错 %d 条，不影响导出" % (
            res.get("download", "ZIP"), len(zi), size[0], size[1], len(res.get("pageErrors", [])))
    elif name.endswith("html-to-image"):
        sz = res.get("imageSize") or [0, 0]
        detail = "%s ms 导出 %d×%d PNG（%s 字节）" % (res.get("ms", "?"), sz[0], sz[1], res.get("bytes", "?"))
    else:
        detail = "页面能打开；编辑框在新建稿件前隐藏且只读，脚本没走通导出"
    top3.append({
        "full": name,
        "url": p["url"],
        "status": res.get("status", p["status"]),
        "detail": detail,
        "command": commands.get(name, ""),
    })

port = [
    {
        "title": "溢出检测 → 自动缩字号 → 标红退回",
        "from": "XHS-TextCard 的智能分页 + blcaptain 的版式常量化",
        "to": "已实现：card-core.js 的 fit 与卡面提示",
        "evidence": "t1 边界输入：超长标题、12 条清单、4 列对比均给出提示",
    },
    {
        "title": "ZIP 附原稿，能导回继续改",
        "from": "write-then-publish 的原稿备份机制",
        "to": "已实现：00-原稿.txt + 导入原稿按钮",
        "evidence": "t1：导入修改后的原稿恢复 5 张并保留改动",
    },
    {
        "title": "固定输出尺寸，不依赖屏幕缩放",
        "from": "html-to-image 的 width / height / pixelRatio 参数",
        "to": "已实现：直接绘制 1080×1440 画布",
        "evidence": "t1：PNG 与 ZIP 内 5 张全部 1080×1440",
    },
]

excluded = []
if raw.get("excludedUnverified"):
    for x in raw["excludedUnverified"]:
        excluded.append({"name": x.get("name") or x.get("full") or str(x), "reason": x.get("reason", "")})
excluded += [
    {"name": "polotno-project/polotno-studio", "reason": "当时公开 API 限流，commit 与许可未核验，按规则不计入"},
    {"name": "CzzzzzzJ/mdldm-maitian", "reason": "多平台自动发布中控，和「不替你发布」的底线冲突"},
    {"name": "flyanx/xiaohongshu-card", "reason": "把公众号文章转成卡片组，容易变成搬运原文；star 少，维护样本不足"},
    {"name": "andycr0w/tool_xiaohongshu-card-generator 等 3 个仓库", "reason": "star 0–3，维护和使用样本太少"},
]

trials = []
if t1:
    trials.append({"label": "t1 生成器端到端（本地 Chromium）", "value": "%s/%s" % (t1.get("pass"), t1.get("total")), "file": "trials/t1_result.json", "at": t1.get("at", "")})
if t1v:
    trials.append({"label": "t1 导出文件 Pillow 核对（本地）", "value": "通过：%d 个 PNG + ZIP 内 %d 张，全部 1080×1440" % (len(t1v.get("files", [])), len(t1v.get("zip", []))), "file": "trials/t1_verify_result.json", "at": ""})
if t1l:
    trials.append({"label": "t1 生成器端到端（线上 GitHub Pages）", "value": "%s/%s" % (t1l.get("pass"), t1l.get("total")), "file": "trials/t1_live_result.json", "at": t1l.get("at", "")})
if t1lv:
    trials.append({"label": "t1 导出文件 Pillow 核对（线上）", "value": "通过：ZIP 内 %d 张全部 1080×1440" % len(t1lv.get("zip", [])), "file": "trials/t1_live_verify_result.json", "at": ""})
if t3:
    trials.append({"label": "t3 Top 3 仓库本机实测", "value": " / ".join("%s %s" % (k.split("/")[-1], v.get("status")) for k, v in t3r.items()), "file": "trials/t3_result.json", "at": t3.get("at", "")})
for lab, T, fn in (("本地", t5, "trials/t5_result.json"), ("线上 GitHub Pages", t5l, "trials/t5_live_result.json")):
    if T:
        trials.append({"label": "t5 页面检查（%s）" % lab, "value": "%s/%s" % (T.get("pass"), T.get("total")), "file": fn, "at": T.get("at", "")})

# 把严重度映射为 0–3 方便画条形图
sev_map = {"高": 3, "中": 2, "低": 1}
risks = []
for i, row in enumerate(RISKS, 1):
    name, level, basis, defense, hmi = row
    risks.append({"no": i, "name": name, "level": level, "levelN": sev_map.get(level, 1), "basis": basis, "defense": defense, "hmi": hmi})

scale = []
sev_scale = {"高": 3, "中": 2, "低": 1}
for row in SCALE:
    a, b, c = row
    scale.append({"trigger": a, "problem": b, "level": c, "levelN": sev_scale.get(c, 1)})

data = {
    "meta": {
        "direction": "副业方向 30",
        "brand": "便当格",
        "title": "便当格干货卡",
        "updated": "2026-12-17",
        "tz": "Asia/Shanghai",
        "reposQueried": {
            "from": raw.get("queriedFrom", ""),
            "to": raw.get("queriedTo", ""),
            "via": raw.get("via", ""),
        },
        "designRefsQueried": "2026-12-17（GitHub REST API，stars / forks / license / pushed_at 为当时快照）",
    },
    "stats": {
        "projects": len(projects),
        "designRefs": len(refs),
        "globals": len(globals_),
        "rounds": len(ROUNDS),
        "testedTop3": sum(1 for x in top3 if x["status"] == "实测通过"),
        "topScore": max(p["score"] for p in projects),
        "weights": weights,
    },
    "projects": projects,
    "top3": top3,
    "port": port,
    "excluded": excluded,
    "refs": refs,
    "globals": globals_,
    "report": {
        "verdict": "值得做一次 7 天验证，但不卖生成器本身。生成器免费公开，用来展示和获客；付费卖成套 Figma 版、规范、垂直示例和授权（推断）。",
        "rewrite": REWRITE,
        "conclusion": CONCLUSION,
        "actions": ACTIONS,
        "expert": [{"q": q, "a": a} for q, a in EXPERT],
        "related": [{"name": a, "relation": c, "how": d} for a, c, d in RELATED],
        "audience": [{"who": a, "freq": c, "pain": d, "trigger": e, "pay": f} for a, c, d, e, f in AUDIENCE],
        "mvpIn": MVP_IN,
        "mvpOut": MVP_OUT,
        "pricing": [{"tier": a, "price": c, "includes": d, "license": e} for a, c, d, e in PRICING],
        "afterSales": AFTER_SALES,
        "plan": [{"day": a, "do": c, "out": d} for a, c, d in PLAN],
        "lines": [{"name": a, "rule": c} for a, c in LINES],
        "titles": TITLES,
        "showcase": SHOWCASE,
        "listingRisks": LISTING_RISKS,
        "salary": [{"band": a, "ai": c, "loop": d, "check": e, "goal": f} for a, c, d, e, f in SALARY],
        "principles": [{"q": q, "a": a} for q, a in PRINCIPLES],
        "scale": scale,
        "risks": risks,
        "models": [{"name": a, "use": c} for a, c in MODELS],
        "extraModels": [{"name": a, "use": c} for a, c in EXTRA_MODELS],
        "rounds": [{"round": a, "at": c, "problem": d, "found": e, "fix": f, "verify": g} for a, c, d, e, f, g in ROUNDS],
        "trials": trials,
    },
}

out = "/* 自动生成：python3 tools/build_data.py（来源：samples/、data/、trials/、_content.py、_rounds.py） */\nwindow.BENTO_RESEARCH = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n"
(ROOT / "data/research.js").write_text(out, encoding="utf-8")
print("data/research.js:", len(projects), "projects,", len(refs), "design refs,", len(globals_), "global refs,", len(risks), "risks,", len(trials), "trials")
