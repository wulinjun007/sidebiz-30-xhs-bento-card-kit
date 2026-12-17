// t5：页面检查（axe-core、390px 宽度不溢出、锚点、示例墙、AI 标注、图片加载、对外请求）。BASE 可指向线上地址。
import { chromium } from "playwright-core"; import fs from "node:fs"; import { createRequire } from "node:module";
const require = createRequire(import.meta.url); const AXE = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const BASE = process.env.BASE || "http://127.0.0.1:8730/"; const OUT = process.env.OUT || "t5_result.json"; const SHOT = process.env.SHOT || "../screenshots/";
fs.mkdirSync(new URL(SHOT, import.meta.url), { recursive: true });
const R = { at: new Date().toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" }) + "（上海时间）", base: BASE, checks: [] };
const ok = (name, pass, detail) => { R.checks.push({ name, pass: !!pass, detail }); console.log(pass ? "PASS" : "FAIL", name, detail ?? ""); };
const b = await chromium.launch();
async function axe(p, label) {
  await p.addScriptTag({ content: AXE });
  const res = await p.evaluate(async () => await window.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] } }));
  const v = res.violations.map(x => x.id + "×" + x.nodes.length);
  ok("axe（WCAG 2.1 AA）" + label + " 无违规", v.length === 0, v.length ? v.join(", ") : "0 项违规，" + res.passes.length + " 条规则通过");
  return res.violations;
}
for (const w of [1280, 390]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } }); const p = await ctx.newPage();
  const errs = []; p.on("pageerror", e => errs.push(String(e))); p.on("console", m => m.type() === "error" && errs.push(m.text()));
  const ext = new Set(); p.on("request", r => { const u = new URL(r.url()); if (!BASE.startsWith(u.origin) && !u.protocol.startsWith("data")) ext.add(u.origin); });
  for (const page of ["index.html", "app.html"]) {
    await p.goto(BASE + page, { waitUntil: "networkidle" }); await p.waitForTimeout(1200);
    const ov = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
    if (w === 390) ok("390px：" + page + " 页面无横向溢出", ov.sw <= ov.cw, "scrollWidth " + ov.sw + " / 视口 " + ov.cw);
    if (w === 1280) {
      if (page === "index.html") {
        const v = await axe(p, page);
        R.axeIndex = v.map(x => ({ id: x.id, nodes: x.nodes.slice(0, 3).map(n => n.target.join(" ") + " :: " + (n.failureSummary || "").slice(0, 160)) }));
        const anchors = await p.evaluate(() => [...document.querySelectorAll("nav a")].map(a => a.getAttribute("href")).filter(h => !document.querySelector(h)));
        ok("目录 10 个锚点都能跳到", anchors.length === 0, anchors.join(","));
        const last = await p.evaluate(() => [...document.querySelectorAll("main > section")].pop().id); ok("最后一节是 #verify", last === "verify", last);
        ok("示例墙画出 5 张 1080×1440", await p.evaluate(() => { const c = [...document.querySelectorAll("#wall canvas")]; return c.length === 5 && c.every(x => x.width === 1080 && x.height === 1440); }));
        const ai = await p.evaluate(() => [...document.querySelectorAll("figure.ai")].map(f => ({ cap: f.querySelector("figcaption").textContent, w: f.querySelector("img").naturalWidth })));
        ok("3 张插图都标注 AI 生成且已加载", ai.length === 3 && ai.every(a => a.cap.includes("AI 生成") && a.w > 0), ai.map(a => a.w).join(","));
        const broken = await p.evaluate(() => [...document.querySelectorAll("img")].filter(i => !i.naturalWidth && i.loading !== "lazy").map(i => i.getAttribute("src")));
        ok("非懒加载图片全部加载", broken.length === 0, broken.join(","));
        await p.evaluate(() => [...document.querySelectorAll(".gallery img")].forEach(i => i.loading = "eager")); await p.waitForTimeout(800);
        const svgOk = await p.evaluate(() => [...document.querySelectorAll(".gallery img")].filter(i => i.naturalWidth > 0).length); ok("20 张仓库 SVG 全部加载", svgOk === 20, svgOk + "/20");
        const fr = p.frame({ url: /app\.html/ }); ok("嵌入的生成器渲染出卡片", fr ? (await fr.locator("#grid canvas").count()) > 0 : false);
        await p.screenshot({ path: new URL(SHOT + "01-hero.png", import.meta.url).pathname });
        await p.locator("#tool").screenshot({ path: new URL(SHOT + "02-tool.png", import.meta.url).pathname });
      } else { await axe(p, page); }
    } else if (page === "index.html") { await p.screenshot({ path: new URL(SHOT + "03-mobile.png", import.meta.url).pathname, fullPage: false }); }
  }
  ok("页面脚本错误为 0（" + w + "px）", errs.length === 0, errs.slice(0, 3).join(" | "));
  ok("对外请求为 0（" + w + "px）", ext.size === 0, [...ext].join(","));
  await ctx.close();
}
R.pass = R.checks.filter(c => c.pass).length; R.total = R.checks.length;
fs.writeFileSync(new URL("./" + OUT, import.meta.url), JSON.stringify(R, null, 1)); console.log(R.pass + "/" + R.total); await b.close();
