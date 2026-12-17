# -*- coding: utf-8 -*-
"""生成 index.html、media/*.svg、samples/*.json、report.md、iterations/ROUND_LOG.md。
python3 _gen_site.py。内容在 _content.py / _repos.py / _rounds.py，测试结果从 trials/*.json 读取。"""
import json, html, re, pathlib, datetime
from _content import *
from _repos import REPOS, EXCLUDED, PORT
from _rounds import ROUNDS
ROOT = pathlib.Path(__file__).parent
E = lambda s: html.escape(str(s), quote=True)
TZ = datetime.timezone(datetime.timedelta(hours=8))
def sh(iso):
    if not iso: return "未知"
    return datetime.datetime.fromisoformat(iso.replace("Z", "+00:00")).astimezone(TZ).strftime("%Y-%m-%d %H:%M")
RAW = json.loads((ROOT / "samples/raw-info.json").read_text(encoding="utf-8"))
META = {r["name"]: r for r in RAW["repos"]}
def J(p):
    f = ROOT / p
    return json.loads(f.read_text(encoding="utf-8")) if f.exists() else None
T1L, T1LV = J("trials/t1_live_result.json"), J("trials/t1_live_verify_result.json")
T1, T1V, T3, T5, T5L = J("trials/t1_result.json"), J("trials/t1_verify_result.json"), J("trials/t3_result.json"), J("trials/t5_result.json"), J("trials/t5_live_result.json")

rows = []
for name, fit, col, run, mt_, st, mech, note in REPOS:
    m = META[name]
    lic = m.get("licText") or m.get("lic") or "未知"
    rows.append(dict(name=name, full=m.get("full") or name, stars=m.get("stars"), lic=lic, sha=m.get("sha"), date=sh(m.get("date")), fit=fit, col=col, run=run, mt=mt_, score=fit + col + run + mt_, status=st, mech=mech, note=note))
rows.sort(key=lambda r: -r["score"])
for i, r in enumerate(rows): r["rank"] = i + 1
(ROOT / "samples/ranked-repos.json").write_text(json.dumps(rows, ensure_ascii=False, indent=1), encoding="utf-8")
(ROOT / "samples/verified-repos.json").write_text(json.dumps({"queried": sh(RAW["queriedFrom"]) + " – " + sh(RAW["queriedTo"])[11:], "tz": "Asia/Shanghai", "via": RAW["via"], "weights": {"业务适配": 40, "本地远程协同": 30, "运行追踪恢复": 20, "维护许可": 10}, "included": [{k: r[k] for k in ("rank", "full", "stars", "lic", "sha", "date", "score", "status")} for r in rows], "excluded": [{"name": a, "reason": b} for a, b in EXCLUDED]}, ensure_ascii=False, indent=1), encoding="utf-8")

INK, OAT, PAPER, TOM, MAT, MUTE = "#1D1A16", "#EFE6D6", "#FBF7EE", "#D9472B", "#6F8F45", "#5E554A"
SANS = "PingFang SC, Hiragino Sans GB, Noto Sans CJK SC, Microsoft YaHei, sans-serif"
def wrap(t, n):
    out, cur, w = [], "", 0.0
    for tk in re.findall(r"[A-Za-z0-9_.\-/+:()×@#%]+ ?|.", t):
        tw = sum(0.56 if ord(c) < 128 else 1 for c in tk)
        if w + tw > n and cur: out.append(cur.rstrip()); cur, w = "", 0.0
        cur += tk; w += tw
    if cur: out.append(cur.rstrip())
    return out
def box(x, y, w, h, fill, r=16, sw=4): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{INK}" stroke-width="{sw}"/>'
def txt(x, y, s, size=18, fill=INK, w=500, anchor="start"): return f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{w}" fill="{fill}" text-anchor="{anchor}">{E(s)}</text>'
STCOL = {"实测通过": "#56722F", "实测受限": "#C23D22", "官方演示可见": "#8A6416", "源码或文档可见": "#6B6257", "待核验": "#6B6257"}
def repo_svg(r):
    W, H = 560, 300
    s = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" font-family="{SANS}" role="img" aria-label="{E(r["full"])}：{r["score"]} 分，{r["status"]}">', f'<rect width="{W}" height="{H}" fill="{OAT}"/>']
    s.append(box(10, 10, 92, 64, INK, 14)); s.append(txt(56, 54, f'#{r["rank"]}', 30, OAT, 800, "middle"))
    s.append(box(112, 10, W - 122, 64, PAPER, 14)); s.append(txt(128, 40, r["full"], 19, INK, 800)); s.append(txt(128, 63, f'★ {r["stars"]} · {r["lic"]} · {r["sha"]} · {r["date"][:10]}', 14, MUTE, 500))
    s.append(box(10, 86, W - 20, 70, "#fff", 14))
    x0, total_w = 26, W - 52
    segs = [("业务", r["fit"], 40, TOM), ("协同", r["col"], 30, MAT), ("运行", r["run"], 20, "#B7892B"), ("维护", r["mt"], 10, INK)]
    x = x0
    for lab, v, mx, c in segs:
        ww = total_w * mx / 100
        s.append(f'<rect x="{x:.0f}" y="100" width="{ww - 4:.0f}" height="22" rx="6" fill="#EEE6D8"/>')
        s.append(f'<rect x="{x:.0f}" y="100" width="{(ww - 4) * v / mx:.0f}" height="22" rx="6" fill="{c}"/>')
        s.append(txt(x, 144, f'{lab} {v}/{mx}', 13, INK, 700)); x += ww
    s.append(box(10, 168, 150, 52, STCOL[r["status"]], 14)); s.append(txt(85, 201, r["status"], 17, "#fff", 800, "middle"))
    s.append(box(170, 168, 110, 52, PAPER, 14)); s.append(txt(225, 201, f'{r["score"]} 分', 20, INK, 800, "middle"))
    s.append(box(10, 230, W - 20, 60, PAPER, 14))
    for i, l in enumerate(wrap("机制：" + r["mech"], 31)[:2]): s.append(txt(26, 256 + i * 22, l, 15, INK, 600))
    s.append("</svg>")
    return "".join(s)
(ROOT / "media/repos").mkdir(parents=True, exist_ok=True)
for r in rows:
    r["svg"] = "media/repos/%02d.svg" % r["rank"]
    (ROOT / r["svg"]).write_text(repo_svg(r), encoding="utf-8")

def branch_svg():
    W, H = 980, 420
    s = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" font-family="{SANS}" role="img" aria-label="三分支流程：正常导出、字体超时降级、溢出人工退回">', f'<rect width="{W}" height="{H}" fill="{OAT}"/>',
         '<defs><marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#1D1A16"/></marker></defs>']
    def ar(x1, y1, x2, y2): return f'<path d="M{x1},{y1} L{x2},{y2}" stroke="{INK}" stroke-width="4" marker-end="url(#a)"/>'
    s += [box(20, 170, 170, 80, PAPER), txt(105, 205, "输入文字", 20, INK, 800, "middle"), txt(105, 230, "#类型 标题 + 内容行", 13, MUTE, 500, "middle")]
    s += [box(240, 170, 170, 80, "#fff"), txt(325, 205, "解析 + 排版", 20, INK, 800, "middle"), txt(325, 230, "从大字号往下试", 13, MUTE, 500, "middle"), ar(190, 210, 236, 210)]
    lanes = [(40, "#56722F", "正常", "放得下、字体就绪", "画 1080×1440 → PNG / ZIP（附原稿）", "t1 端到端测试覆盖"),
             (170, "#8A6416", "超时", "字体 3 秒没就绪", "先用系统字体排版，页面提示已降级", "设计值 3 秒（建议值）"),
             (300, "#C23D22", "人工退回", "最小字号仍放不下 / 超过条目上限", "卡上标红「内容超出」，你拆卡或删字后重新生成", "t1：边界输入有提示")]
    for y, c, name, cond, act, ev in lanes:
        s += [ar(410, 210, 466, y + 40), box(470, y, 130, 80, c), txt(535, y + 48, name, 22, "#fff", 800, "middle")]
        s += [box(620, y, 340, 80, "#fff")]
        s += [txt(636, y + 26, "条件：" + cond, 14, INK, 700), txt(636, y + 50, act, 14, INK, 500), txt(636, y + 70, ev, 12, MUTE, 500)]
    s.append("</svg>")
    return "".join(s)
(ROOT / "media/branches.svg").write_text(branch_svg(), encoding="utf-8")

def flow_svg():
    W, H = 980, 230
    s = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" font-family="{SANS}" role="img" aria-label="生成流程：写文字、标模板、自动排版、查溢出、导出">', f'<rect width="{W}" height="{H}" fill="{OAT}"/>',
         '<defs><marker id="b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#1D1A16"/></marker></defs>']
    steps = [("写文字", "一行一条", PAPER, INK), ("标模板", "#流程图 等 4 种", PAPER, INK), ("自动排版", "字号从大往小试", "#fff", INK), ("查溢出", "放不下就标红", "#C23D22", "#fff"), ("导出", "PNG / ZIP + 原稿", "#56722F", "#fff")]
    x = 20
    for i, (a, b, f, c) in enumerate(steps):
        s += [box(x, 60, 164, 110, f), txt(x + 82, 108, a, 22, c, 800, "middle"), txt(x + 82, 138, b, 14, c, 500, "middle")]
        if i < len(steps) - 1: s.append(f'<path d="M{x + 168},115 L{x + 192},115" stroke="{INK}" stroke-width="4" marker-end="url(#b)"/>')
        x += 196
    s.append("</svg>")
    return "".join(s)
(ROOT / "media/flow.svg").write_text(flow_svg(), encoding="utf-8")

def table(head, body, cls=""):
    h = "".join(f'<th scope="col">{E(x)}</th>' for x in head)
    b = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in row) + "</tr>" for row in body)
    return f'<div class="tw" tabindex="0" role="region" aria-label="{E(head[0])}等列的表格，可横向滚动"><table class="{cls}"><thead><tr>{h}</tr></thead><tbody>{b}</tbody></table></div>'
def ul(items): return "<ul>" + "".join(f"<li>{E(i)}</li>" for i in items) + "</ul>"
def mark(s):
    s = E(s)
    return s.replace("（推断）", ' <span class="tag t-inf">推断</span>').replace("（建议值）", ' <span class="tag t-sug">建议值</span>')
def sec(id_, no, title, lead, body, cls=""):
    return f'<section id="{id_}" class="sec {cls}"><header class="sh"><p class="no">{no}</p><h2>{E(title)}</h2></header><p class="lead">{lead}</p>{body}</section>'

top3 = rows[:3]
T3R = (T3 or {}).get("repos", {})
def t3line(name):
    r = T3R.get(name, {})
    if not r: return "未运行"
    if name.endswith("XHS-TextCard"):
        z = r.get("zipImages") or [["", [0, 0]]]
        return f'{r.get("status")}：导出 {r.get("download")}，内含 {len(r.get("zipImages", []))} 张 PNG，尺寸 {z[0][1][0]}×{z[0][1][1]}（3:4）；页面脚本报错 {len(r.get("pageErrors", []))} 条，不影响导出'
    if name.endswith("html-to-image"): return f'{r.get("status")}：{r.get("ms")} ms 导出 {r["imageSize"][0]}×{r["imageSize"][1]} PNG，{r.get("bytes")} 字节'
    return f'{r.get("status")}：页面能打开；编辑框在新建稿件前隐藏且只读，脚本没走通导出'
CMDS = {
 "geekfoxcharlie/XHS-TextCard": "git clone --depth 1 https://github.com/geekfoxcharlie/XHS-TextCard.git && cd XHS-TextCard && python3 -m http.server 8731  # 打开 http://127.0.0.1:8731/editor.html",
 "bubkoo/html-to-image": "npm i html-to-image  # 页面里 htmlToImage.toPng(node, { width: 1080, height: 1440, pixelRatio: 1 })",
 "fxyadela/write-then-publish": "git clone --depth 1 https://github.com/fxyadela/write-then-publish.git && cd write-then-publish && python3 server.py  # 先新建稿件，再粘贴正文，最后用下载菜单导出 ZIP",
}

H = []
H.append('<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">')
H.append('<title>方向 30｜便当格干货卡：流程图、对比表、清单、步骤卡片生成器</title><meta name="description" content="给知识博主用的 3:4 干货卡片模板与网页生成器：输入文字自动排版，导出 1080×1440 PNG 或整套 ZIP。含 ①–⑤ 落地方案、20 个仓库核验和测试记录。"><link rel="stylesheet" href="styles.css"></head><body>')
H.append('<a class="skip" href="#main">跳到正文</a><div class="frame">')
facts = [("4", "种模板：流程图、对比表、清单、步骤"), ("1080×1440", "3:4 PNG，单张或整套 ZIP"), ("0", "个对外请求，文字不离开你的浏览器（t1 实测）")]
H.append('<header class="hero"><div class="hero-txt"><p class="kicker">副业方向 30 · 知识博主的信息图 / 流程图卡片模板库</p><h1>便当格干货卡</h1>')
H.append('<p class="sub">一段文字进去，一套 3:4 卡片出来。燕麦底、番茄红、抹茶绿、粗黑描边，四种版式都已经排好，换字就能用。生成器免费放在下面，付费的成套 Figma 版还没做，先看 7 天验证结果再说。</p>')
H.append('<ul class="facts">' + "".join(f"<li><b>{E(a)}</b>{E(b)}</li>" for a, b in facts) + "</ul>")
H.append('<p class="cta"><a class="btn" href="#tool">在本页试生成器</a> <a class="btn ghost" href="app.html">单独打开</a></p></div>')
H.append('<figure class="ai hero-img"><img data-img="hero" alt="俯视的便当盒，每格放着一张画有箭头、勾选框、编号圆圈的小卡片" width="760" height="570"><figcaption><span class="aib">AI 生成</span>封面插图</figcaption></figure></header>')
nav = [("tool", "05 工具"), ("brief", "01 方案"), ("salary", "02 四档思维"), ("github", "03 仓库"), ("principles", "04 七问"), ("scale", "06 放大"), ("risks", "07 风险"), ("models", "08 模型"), ("rounds", "09 迭代"), ("verify", "10 验证")]
H.append('<nav aria-label="目录"><ol>' + "".join(f'<li><a href="#{a}">{E(b)}</a></li>' for a, b in nav) + '</ol></nav><main id="main">')

body = '<iframe id="tool-frame" src="app.html" title="便当格干货卡生成器（嵌入）" loading="lazy"></iframe>'
body += '<p class="small"><a href="app.html">单独打开生成器</a> · <a href="lib/card-core.js">排版核心 card-core.js</a> · <a href="data/samples.js">示例文字</a></p>'
body += '<h3>示例墙：同一套规则排出的 5 张</h3><p class="small">下面 5 张是页面打开时用 card-core.js 现场画的，不是图片文件。内容全部自写。</p><div id="wall" class="wall" role="group" aria-label="示例卡片墙"></div>'
body += '<h3>生成流程</h3><img class="wide" src="media/flow.svg" alt="流程：写文字、标模板、自动排版、查溢出、导出 PNG 或 ZIP" width="980" height="230">'
body += '<div class="duo"><figure class="ai"><img data-img="mock" alt="木桌上的手机显示一张红绿色块的竖版卡片，旁边是一张印着六张同类卡片的纸和一支铅笔" width="520" height="693"><figcaption><span class="aib">AI 生成</span>展示图草案，示意，不是真实商品图</figcaption></figure>'
body += '<figure class="ai"><img data-img="sketch" alt="方格纸上手绘的四种版式线框：流程图、两栏对比、勾选清单、编号步骤" width="760" height="570"><figcaption><span class="aib">AI 生成</span>版式草图</figcaption></figure></div>'
H.append(sec("tool", "05", "工具：在本页试生成器", "每张卡第一行写「#流程图 标题」这样的类型和标题，下面一行一条内容，卡与卡之间用 --- 隔开。改字后 0.25 秒自动重排；内容放不下时会先缩字号，缩到下限还放不下就在卡上标红，提示你拆卡。", body, "tool"))

b = "<h3>专家 4 问</h3>" + table(["问题", "回答"], [[E(q), mark(a)] for q, a in EXPERT])
b += f'<h3>重写后的需求</h3><p class="note">{E(REWRITE)}</p>'
b += "<h3>和已有方向怎么分工</h3>" + table(["方向", "关系", "本方向怎么用"], [[E(a), E(c), E(d)] for a, c, d in RELATED])
b += "<h3>① 买家和付费触发点</h3>" + table(["人群", "更新频率", "排版痛点", "付费触发点", "付费意愿"], [[E(a), mark(c), E(d), E(e), mark(f)] for a, c, d, e, f in AUDIENCE])
b += '<div class="duo"><div class="cell"><h3>② MVP：做这些</h3>' + ul(MVP_IN) + '</div><div class="cell red"><h3>② 不做清单</h3>' + ul(MVP_OUT) + "</div></div>"
b += "<h3>③ 定价阶梯</h3>" + table(["档位", "价格", "包含", "授权"], [[E(a), mark(c), E(d), E(e)] for a, c, d, e in PRICING]) + "<h4>授权与售后边界</h4>" + ul(AFTER_SALES)
b += "<h3>④ 7 天验证计划</h3>" + table(["时间", "做什么", "产出 / 检查"], [[E(a), E(c), E(d)] for a, c, d in PLAN])
b += '<div class="lines">' + "".join(f'<div class="ln ln{i}"><b>{E(a)}</b><p>{E(c)}</p></div>' for i, (a, c) in enumerate(LINES)) + "</div>"
b += '<h3>⑤ 标题、展示结构、风险</h3><div class="trio"><div class="cell"><h4>3 条标题草稿</h4><ol>' + "".join(f"<li>{E(t)}</li>" for t in TITLES) + '</ol></div><div class="cell"><h4>展示图结构</h4>' + ul(SHOWCASE) + '</div><div class="cell red"><h4>上架风险</h4>' + ul(LISTING_RISKS) + "</div></div>"
b += '<p class="small">已知证据只有任务书给的第三方榜单累计已售数据（素材类 18 个商品累计已售 95,651；手抄报线稿类中位 4.9 元），不是月销量，也不是单品成交。面向知识博主的信息图模板没有单独的成交样本。</p>'
H.append(sec("brief", "01", "方案：专家 4 问，重写需求，①–⑤", mark("结论先行：值得做 7 天验证，但不卖生成器本身。生成器免费公开，用来展示；付费卖成套 Figma 版、规范和授权（推断）。"), b))

b = table(["年薪档", "AI 思维", "评估闭环", "对抗检查", "目标函数"], [[f"<b>{E(a)}</b>", E(c), E(d), E(e), E(f)] for a, c, d, e, f in SALARY])
H.append(sec("salary", "02", "年薪四档的 AI 思维", '这一节全部是推断 <span class="tag t-inf">推断</span>，用来对照自己现在做事处在哪一档。', b))

b = table(["#", "仓库", "最新 commit（上海时间）", "★", "许可", "业务 40", "协同 30", "运行 20", "维护 10", "总分", "状态"],
          [[str(r["rank"]), f'<a href="https://github.com/{E(r["full"])}">{E(r["full"])}</a>', f'{E(r["sha"])} · {E(r["date"])}', str(r["stars"]), E(r["lic"]), str(r["fit"]), str(r["col"]), str(r["run"]), str(r["mt"]), f'<b>{r["score"]}</b>', f'<span class="st" style="--c:{STCOL[r["status"]]}">{E(r["status"])}</span>'] for r in rows], "repos")
b += f'<p class="small">核验时间 {E(sh(RAW["queriedFrom"]))} – {E(sh(RAW["queriedTo"])[11:])}（上海时间），经 GitHub connector 逐个读取仓库信息和最新 commit；许可证显示 NOASSERTION 的，另外读了 LICENSE 原文。原始数据：<a href="samples/raw-info.json">raw-info.json</a> · <a href="samples/verified-repos.json">verified-repos.json</a></p>'
b += "<h3>Top 3 本机实测</h3>" + table(["仓库", "结果", "复现命令"], [[E(r["full"]), E(t3line(r["full"])), f'<code>{E(CMDS.get(r["full"], ""))}</code>'] for r in top3])
b += "<h3>最值得移植的机制</h3>" + table(["机制", "来自", "本站状态"], [[E(a), E(c), E(d)] for a, c, d in PORT])
b += '<h3>三分支：正常、超时、人工退回</h3><img class="wide" src="media/branches.svg" alt="三分支：放得下就导出；字体 3 秒没就绪先用系统字体；放不下就在卡上标红退回给人拆卡" width="980" height="420">'
b += '<h3>20 张仓库卡</h3><div class="gallery">' + "".join(f'<figure><img src="{r["svg"]}" alt="{E(r["full"])}：{r["score"]} 分，{E(r["status"])}，机制：{E(r["mech"])}" width="560" height="300" loading="lazy"><figcaption>{E(r["note"])}</figcaption></figure>' for r in rows) + "</div>"
b += "<h3>排除的仓库</h3>" + table(["仓库", "原因"], [[E(a), E(c)] for a, c in EXCLUDED])
H.append(sec("github", "03", "GitHub 仓库调研：20 个，逐个核验", "Top 3 里有两个实测通过，一个实测受限。最重要的发现不是技术：Ant-Card 的作者在 README 里写，AI 生图出现后，这类以美感为卖点的模板产品赛道被终结了。所以本方向不卖「好看」，卖「成套、可改、不出错」。", b))

b = '<ol class="qs">' + "".join(f"<li><b>{E(q)}</b><p>{mark(a)}</p></li>" for q, a in PRINCIPLES) + "</ol>"
b += f'<div class="verdict"><p><b>{E(CONCLUSION)}</b></p><h3>行动</h3>' + ul(ACTIONS) + "</div>"
H.append(sec("principles", "04", "第一性原理 7 问", "从「买家到底买什么」倒推，结论和行动在最后。", b))
b = table(["如果……多 100 倍", "会出什么问题", "严重度"], [[E(a), E(c), E(d)] for a, c, d in SCALE])
H.append(sec("scale", "06", "100 倍放大分析", "只分析，本轮不改代码。", b))
b = table(["#", "风险", "等级", "依据", "怎么防", "对照 HMI 求职主线"], [[str(i + 1), E(a), E(c), E(d), E(e), E(f)] for i, (a, c, d, e, f) in enumerate(RISKS)])
H.append(sec("risks", "07", "20 项风险，对照 HMI 主线", "最高的两项：免费替代品已经能做，以及占用求职时间。后者有硬上限：每天 1.5 小时（建议值）。", b))
b = '<ol class="models">' + "".join(f"<li><b>{E(a)}</b><span>{E(c)}</span></li>" for a, c in MODELS) + "</ol><h3>补充模型</h3>" + '<ul class="models extra">' + "".join(f"<li><b>{E(a)}</b><span>{E(c)}</span></li>" for a, c in EXTRA_MODELS) + "</ul>"
H.append(sec("models", "08", "20 个思维模型 + 补充", "每个模型只写它在这个方向上的具体用法。", b))
b = table(["轮次", "时间（上海）", "问题", "怎么发现的", "怎么改", "怎么验证"], [[E(a), E(c), E(d), E(e), E(f), E(g)] for a, c, d, e, f, g in ROUNDS])
b += '<p class="small">完整记录：<a href="iterations/ROUND_LOG.md">iterations/ROUND_LOG.md</a></p>'
H.append(sec("rounds", "09", "5 轮去 AI 味", "每轮只改一个看得见的问题，改完重跑测试。", b))

vb = []
if T1: vb.append(("t1 生成器端到端（本地 Chromium）", f'{T1["pass"]}/{T1["total"]}', "trials/t1_result.json"))
if T1L: vb.append(("t1 生成器端到端（线上 GitHub Pages）", f'{T1L["pass"]}/{T1L["total"]}', "trials/t1_live_result.json"))
if T1LV: vb.append(("t1 线上导出文件用 Pillow 打开核对", ("通过" if T1LV["pass"] else "未通过") + f'：ZIP 内 {len(T1LV["zip"])} 张全部 1080×1440；ZIP 附 {len(T1LV.get("source_txt", []))} 份原稿', "trials/t1_live_verify_result.json"))
if T1V: vb.append(("t1 导出文件用 Pillow 打开核对", ("通过" if T1V["pass"] else "未通过") + f'：{len(T1V["files"])} 个 PNG + ZIP 内 {len(T1V["zip"])} 张，全部 1080×1440；ZIP 附 {len(T1V.get("source_txt", []))} 份原稿', "trials/t1_verify_result.json"))
if T3: vb.append(("t3 Top 3 仓库实测", " / ".join(f'{k.split("/")[1]} {v.get("status")}' for k, v in T3R.items()), "trials/t3_result.json"))
for lab, T in (("本地", T5), ("线上 GitHub Pages", T5L)):
    if T:
        vb.append((f"t5 页面检查（{lab}）", f'{T["pass"]}/{T["total"]}', "trials/" + ("t5_result.json" if lab == "本地" else "t5_live_result.json")))
        for c in [c for c in T["checks"] if "axe" in c["name"] or "390" in c["name"]]:
            vb.append(("　" + c["name"], ("通过" if c["pass"] else "未通过") + (f'：{c.get("detail")}' if c.get("detail") else ""), ""))
b = table(["检查", "结果", "记录"], [[E(a), E(c), (f'<a href="{E(d)}">{E(d)}</a>' if d else "")] for a, c, d in vb])
b += '<p class="small">价值和效果的验证还没有：没有发布、没有成交，所有价格和阈值都是建议值。浏览器只测了 Chromium；卡片中文字体取决于你电脑上装的字体。</p>'
H.append(sec("verify", "10", "验证", "所有测试结果都放在这一节。", b))
H.append('</main><footer class="foot"><p>方向 30 · 代码 MIT · 示例文字自写 · 插图为 AI 生成 · 不抓取、不发布任何平台内容 · 页面生成于 ' + datetime.datetime.now(TZ).strftime("%Y-%m-%d %H:%M") + "（上海时间）</p></footer></div>")
H.append('<script src="lib/card-core.js"></script><script src="data/samples.js"></script><script src="assets/img-data.js"></script><script src="wall.js"></script></body></html>')
(ROOT / "index.html").write_text("".join(H), encoding="utf-8")

def mt(head, body): return "| " + " | ".join(head) + " |\n|" + "---|" * len(head) + "\n" + "".join("| " + " | ".join(str(c).replace("|", "/").replace("\n", " ") for c in r) + " |\n" for r in body) + "\n"
BT = chr(96)
R = ["# 方向 30｜知识博主的小红书干货信息图 / 流程图卡片模板库：便当格干货卡 — 完整报告\n\n",
     "在线页面：https://wulinjun007.github.io/sidebiz-30-xhs-bento-card-kit/  \n生成器：https://wulinjun007.github.io/sidebiz-30-xhs-bento-card-kit/app.html  \n仓库：https://github.com/wulinjun007/sidebiz-30-xhs-bento-card-kit\n\n",
     "> 示例内容全部自写；价格、阈值为建议值；判断标推断；时间为上海时间。没有打开或抓取小红书，没有发布任何内容。\n\n",
     "## 01 方案\n\n", "结论：值得做 7 天验证，但不卖生成器本身；付费卖成套 Figma 版、规范和授权（推断）。\n\n",
     "### 专家 4 问\n\n", mt(["问题", "回答"], EXPERT), "### 重写后的需求\n\n", REWRITE + "\n\n",
     "### 和已有方向的分工\n\n", mt(["方向", "关系", "本方向怎么用"], RELATED),
     "### ① 买家和付费触发点\n\n", mt(["人群", "更新频率", "排版痛点", "付费触发点", "付费意愿"], AUDIENCE),
     "### ② MVP\n\n", "".join("- " + x + "\n" for x in MVP_IN), "\n**不做清单**\n\n", "".join("- " + x + "\n" for x in MVP_OUT),
     "\n### ③ 定价阶梯（建议值）\n\n", mt(["档位", "价格", "包含", "授权"], PRICING), "".join("- " + x + "\n" for x in AFTER_SALES),
     "\n### ④ 7 天验证\n\n", mt(["时间", "做什么", "产出 / 检查"], PLAN), mt(["线", "条件"], LINES),
     "### ⑤ 标题、展示结构、风险\n\n", "".join(f"{i + 1}. {t}\n" for i, t in enumerate(TITLES)), "\n", "".join("- " + x + "\n" for x in SHOWCASE), "\n", "".join("- " + x + "\n" for x in LISTING_RISKS),
     "\n## 02 年薪四档的 AI 思维（推断）\n\n", mt(["年薪档", "AI 思维", "评估闭环", "对抗检查", "目标函数"], SALARY),
     "## 03 GitHub 仓库调研\n\n", f'核验时间 {sh(RAW["queriedFrom"])} – {sh(RAW["queriedTo"])[11:]}（上海时间）。评分：业务适配 40 / 本地远程协同 30 / 运行追踪恢复 20 / 维护许可 10。\n\n',
     mt(["#", "仓库", "commit", "日期（上海）", "★", "许可", "业务", "协同", "运行", "维护", "总分", "状态", "机制"], [[r["rank"], r["full"], r["sha"], r["date"], r["stars"], r["lic"], r["fit"], r["col"], r["run"], r["mt"], r["score"], r["status"], r["mech"]] for r in rows]),
     "### Top 3 实测\n\n", mt(["仓库", "结果", "复现命令"], [[r["full"], t3line(r["full"]), BT + CMDS.get(r["full"], "") + BT] for r in top3]),
     "### 最值得移植的机制\n\n", mt(["机制", "来自", "本站状态"], PORT), "### 排除\n\n", mt(["仓库", "原因"], EXCLUDED),
     "图：media/repos/01.svg – 20.svg（每个仓库一张），media/branches.svg（正常 / 超时 / 人工退回）。\n",
     "\n## 04 第一性原理 7 问\n\n", "".join(f"{i + 1}. **{q}** {a}\n" for i, (q, a) in enumerate(PRINCIPLES)), "\n" + CONCLUSION + "\n\n", "".join("- " + x + "\n" for x in ACTIONS),
     "\n## 05 网站与工具\n\n", "- app.html + app.js + lib/card-core.js：零依赖生成器，4 种模板，1080×1440，PNG / ZIP（附原稿 00-原稿.txt，可导回）\n- 插图 3 张为 AI 生成（media/*-ai.jpg，页面内嵌压缩版 assets/img-data.js）\n- Pages 只从 gh-pages 分支发布\n",
     "\n## 06 100 倍放大（只分析，不改代码）\n\n", mt(["如果……多 100 倍", "会出什么问题", "严重度"], SCALE),
     "## 07 20 项风险\n\n", mt(["#", "风险", "等级", "依据", "怎么防", "对照 HMI 主线"], [[i + 1, *r] for i, r in enumerate(RISKS)]),
     "## 08 思维模型\n\n", "".join(f"{i + 1}. **{a}**：{c}\n" for i, (a, c) in enumerate(MODELS)), "\n补充：\n\n", "".join(f"- **{a}**：{c}\n" for a, c in EXTRA_MODELS),
     "\n## 09 5 轮去 AI 味\n\n", mt(["轮次", "时间", "问题", "发现", "修改", "验证"], ROUNDS),
     "## 10 验证\n\n", mt(["检查", "结果", "记录"], vb),
     "## 需要你本人确认\n\n", "- 是否做付费成套版，以及定价（全部是建议值）\n- 是否发布展示笔记；发布由你本人操作\n- 示例文字和生成器代码同在 MIT 仓库里，付费版是否另设授权\n- 17 的 3D 资产授权确认后，卡片里才会用到它\n"]
(ROOT / "report.md").write_text("".join(R), encoding="utf-8")
(ROOT / "iterations/ROUND_LOG.md").write_text("# ROUND_LOG — 方向 30 五轮去 AI 味（上海时间）\n\n" + "".join(f"## {a}｜{c}\n\n- 问题：{d}\n- 怎么发现：{e}\n- 怎么改：{f}\n- 怎么验证：{g}\n\n" for a, c, d, e, f, g in ROUNDS), encoding="utf-8")
print("rows", len(rows), "top3", [r["full"] for r in top3], "verify rows", len(vb))
