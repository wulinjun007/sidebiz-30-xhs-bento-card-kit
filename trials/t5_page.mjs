// t5：页面与交互检查（axe-core WCAG 2.1 AA、390px 不溢出、锚点、首页交互、研究档案筛选、参考库筛选、0 外部请求、reduced-motion）。
// BASE 可指向本地或线上地址。运行前需在 trials/ 下安装依赖（npm install）或提供 playwright-core / axe-core。
import { chromium } from "playwright-core";
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const AXE = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const BASE = process.env.BASE || "http://127.0.0.1:8730/";
const OUT = process.env.OUT || "t5_result.json";
const SHOTDIR = process.env.SHOTDIR || "";
const PAGES = ["index.html", "app.html", "research.html", "references.html"];
const R = { at: new Date().toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" }) + "（上海时间）", base: BASE, checks: [] };
const ok = (name, pass, detail) => { R.checks.push({ name, pass: !!pass, detail: detail == null ? "" : String(detail) }); console.log((pass ? "PASS " : "FAIL ") + name + (detail != null && detail !== "" ? " — " + detail : "")); };

async function runAxe(p, label) {
  await p.addScriptTag({ content: AXE });
  const res = await p.evaluate(async () => await window.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] } }));
  const v = res.violations.map(x => x.id + "×" + x.nodes.length);
  ok("axe（WCAG 2.1 AA）" + label + " 无违规", v.length === 0, v.length ? v.join(", ") : "0 项违规，" + res.passes.length + " 条规则通过");
  return res.violations;
}
async function settle(p) {
  await p.evaluate(async () => { if (document.fonts && document.fonts.ready) { try { await document.fonts.ready; } catch (e) {} } });
  await p.waitForTimeout(900);
}
async function revealAll(p) {
  const h = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 700) { await p.evaluate(yy => window.scrollTo({ top: yy, behavior: "instant" }), y); await p.waitForTimeout(35); }
  await p.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await p.waitForTimeout(900);
}

const b = await chromium.launch();

/* ---------- 1) 桌面 1280：逐页 axe + 结构 + 外部请求 ---------- */
for (const pg of PAGES) {
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  const p = await ctx.newPage();
  const errs = [];
  p.on("pageerror", e => errs.push(String(e)));
  p.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
  const ext = new Set();
  p.on("request", r => { const u = new URL(r.url()); if (!BASE.startsWith(u.origin) && !u.protocol.startsWith("data")) ext.add(u.origin); });
  await p.goto(BASE + pg, { waitUntil: "domcontentloaded" });
  await settle(p);
  await revealAll(p);
  await runAxe(p, " " + pg);
  const anchors = await p.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute("href")).filter(h => h.length > 1 && !document.querySelector(h)));
  ok(pg + " 页内锚点全部可跳转", anchors.length === 0, anchors.join(","));
  const extBlank = await p.evaluate(() => [...document.querySelectorAll('a[target="_blank"]')].filter(a => !(a.getAttribute("rel") || "").includes("noopener")).length);
  ok(pg + " 新窗口外链均带 rel=noopener", extBlank === 0, extBlank + " 个缺失");
  const brokenImgs = await p.evaluate(() => [...document.querySelectorAll("img")].filter(i => !i.naturalWidth).map(i => i.getAttribute("src")));
  ok(pg + " 没有加载失败的图片", brokenImgs.length === 0, brokenImgs.join(","));
  ok(pg + " 无脚本错误", errs.length === 0, errs.slice(0, 2).join(" | "));
  ok(pg + " 对外请求为 0", ext.size === 0, [...ext].join(","));

  if (pg === "index.html") {
    ok("首页示例墙现场渲染 5 张 1080×1440", await p.evaluate(() => { const c = [...document.querySelectorAll("#wall canvas")]; return c.length === 5 && c.every(x => x.width === 1080 && x.height === 1440); }));
    ok("首页示例卡都在按钮里（可点击放大）", await p.evaluate(() => document.querySelectorAll("#wall .hero-tile-btn").length === 5));
    await p.click('#wall .hero-tile-btn >> nth=0');
    await p.waitForTimeout(350);
    const lb = await p.evaluate(() => { const d = document.getElementById("lightbox"); const c = d.querySelector("canvas"); return { open: d.open, w: c && c.width, h: c && c.height, title: document.getElementById("lb-title").textContent, pos: document.getElementById("lb-pos").textContent }; });
    ok("点击第 1 张打开 Lightbox，画布 1080×1440", lb.open && lb.w === 1080 && lb.h === 1440, JSON.stringify(lb));
    await p.click("#lb-next");
    const lb2 = await p.evaluate(() => ({ title: document.getElementById("lb-title").textContent, pos: document.getElementById("lb-pos").textContent, href: document.getElementById("lb-use").getAttribute("href") }));
    ok("Lightbox 下一张切换并更新「用这个版式」链接", lb2.pos === "2 / 5" && /app\.html\?preset=/.test(lb2.href), JSON.stringify(lb2));
    await p.keyboard.press("Escape");
    await p.waitForTimeout(150);
    ok("Lightbox 按 Esc 关闭并恢复滚动", await p.evaluate(() => !document.getElementById("lightbox").open && document.documentElement.style.overflow === ""));

    // 模板切换
    ok("模板区 4 个 tab 且首屏渲染 1 张 1080×1440", await p.evaluate(() => document.querySelectorAll('.tpl-seg [role="tab"]').length === 4 && document.querySelector("#tpl-canvas canvas")?.width === 1080));
    await p.click("#tab-compare");
    await p.waitForTimeout(450);
    const t2 = await p.evaluate(() => ({ no: document.getElementById("tpl-no").textContent, href: document.getElementById("tpl-link").getAttribute("href"), w: document.querySelector("#tpl-canvas canvas")?.width, sel: document.getElementById("tab-compare").getAttribute("aria-selected") }));
    ok("切换「对比表」更新文案、预览与开始链接", /02 \/ 04/.test(t2.no) && t2.href === "app.html?preset=compare" && t2.w === 1080 && t2.sel === "true", JSON.stringify(t2));
    await p.focus("#tab-compare"); await p.keyboard.press("ArrowRight"); await p.waitForTimeout(350);
    ok("模板 tab 支持方向键切换", await p.evaluate(() => document.getElementById("tab-check").getAttribute("aria-selected") === "true"));
    await p.click("#tab-flow"); await p.waitForTimeout(250);

    // 快速试排
    ok("快速试排初始 5 张、无外部请求", await p.evaluate(() => document.querySelectorAll("#q-grid canvas").length === 5));
    await p.click('.q-seg [data-qpreset="compare"]');
    await p.waitForTimeout(350);
    ok("快速试排切换「对比表」示例渲染 1 张", await p.evaluate(() => document.querySelectorAll("#q-grid canvas").length === 1 && document.getElementById("q-count").textContent.includes("1 张")));
    const [dl] = await Promise.all([p.waitForEvent("download"), p.click("#q-zip")]);
    const zp = "/tmp/bento-t5-quick.zip";
    await dl.saveAs(zp);
    ok("快速试排导出整套 ZIP 得到下载文件", fs.statSync(zp).size > 10000, dl.suggestedFilename() + " " + fs.statSync(zp).size + " B");
    fs.rmSync(zp, { force: true });
    await p.click('.q-seg [data-qpreset="deck"]'); await p.waitForTimeout(350);
    await p.click("#q-grid .q-card >> nth=1"); await p.waitForTimeout(150);
    ok("快速试排可点选单张并更新状态", await p.evaluate(() => document.querySelectorAll("#q-grid .q-card.is-sel").length === 1 && document.getElementById("q-msg").textContent.includes("已选中第 2 张")));
    await p.fill("#q-src", "#清单 临时测试\n[ ] 只有一条"); await p.waitForTimeout(450);
    ok("快速试排改字后 0.25 秒自动重排", await p.evaluate(() => document.querySelectorAll("#q-grid canvas").length === 1 && document.getElementById("q-count").textContent.includes("1 张")));

    // 项目雷达
    const radar = await p.evaluate(() => ({ bubbles: document.querySelectorAll("#scatter .bubble").length, stats: document.querySelectorAll("#radar-stats .stat-tile").length, top3: document.querySelectorAll("#top3-list .top3-item").length, ports: document.querySelectorAll("#port-grid .port-card").length }));
    ok("项目雷达渲染 20 个气泡、4 个统计、Top 3、3 个移植机制", radar.bubbles === 20 && radar.stats === 4 && radar.top3 === 3 && radar.ports === 3, JSON.stringify(radar));
    await p.focus("#scatter .bubble >> nth=0"); await p.waitForTimeout(200);
    ok("气泡可通过键盘聚焦显示 tooltip", await p.evaluate(() => { const el = document.querySelector("#scatter .bubble"); return el === document.activeElement && el.querySelector(".bubble-tooltip") && getComputedStyle(el.querySelector(".bubble-tooltip")).visibility === "visible"; }));

    // 快速试排 -> 完整生成器交接（最后执行，会跳转）
    await p.fill("#q-src", "#对比表 交接测试\n维度 | A | B\n速度 | 快 | 慢");
    await p.waitForTimeout(400);
    await Promise.all([p.waitForURL(/app\.html/), p.click("#q-open")]);
    await settle(p);
    ok("「在完整生成器打开」把文字带入工作台", await p.evaluate(() => document.getElementById("src").value.startsWith("#对比表 交接测试") && document.querySelectorAll("#grid canvas").length === 1));
    await p.evaluate(() => { try { localStorage.clear(); } catch (e) {} });
  }

  if (pg === "research.html") {
    const st = await p.evaluate(() => ({
      projects: document.querySelectorAll("#project-grid .proj-card").length,
      prices: document.querySelectorAll("#pricing-grid .price-card").length,
      days: document.querySelectorAll("#timeline7 .day-card").length,
      risks: document.querySelectorAll("#risk-grid .risk-card").length,
      models: document.querySelectorAll("#model-grid .model-card").length,
      extra: document.querySelectorAll("#model-extra .model-card").length,
      rounds: document.querySelectorAll("#rounds .round-card").length,
      scale: document.querySelectorAll("#scale-grid .scale-card").length,
      trials: document.querySelectorAll("#trials .trial-card").length
    }));
    ok("研究档案：20 仓库 / 4 定价 / 6 天 / 20 风险 / 20+3 模型 / 6 轮 / 7 放大", st.projects === 20 && st.prices === 4 && st.days === 6 && st.risks === 20 && st.models === 20 && st.extra === 3 && st.rounds === 6 && st.scale === 7 && st.trials >= 7, JSON.stringify(st));
    await p.click('#project-filters [data-pfilter="实测通过"]');
    const pf = await p.evaluate(() => ({ shown: [...document.querySelectorAll("#project-grid .proj-card")].filter(x => !x.hidden).length, count: document.getElementById("project-count").textContent }));
    ok("项目筛选「实测通过」显示 2 个", pf.shown === 2 && /2/.test(pf.count), JSON.stringify(pf));
    await p.click('#project-filters [data-pfilter="全部"]');
    ok("项目筛选「全部」恢复 20 个", await p.evaluate(() => [...document.querySelectorAll("#project-grid .proj-card")].filter(x => !x.hidden).length === 20));
    await p.click('#risk-filters [data-rfilter="高"]');
    const rh = await p.evaluate(() => ({ shown: [...document.querySelectorAll("#risk-grid .risk-card")].filter(x => !x.hidden).length, count: document.getElementById("risk-count").textContent }));
    ok("风险筛选「高」显示 5 项", rh.shown === 5 && /5/.test(rh.count), JSON.stringify(rh));
    await p.click('#risk-filters [data-rfilter="中"]');
    ok("风险筛选「中」显示 9 项", await p.evaluate(() => [...document.querySelectorAll("#risk-grid .risk-card")].filter(x => !x.hidden).length === 9));
    await p.click('#risk-filters [data-rfilter="低"]');
    ok("风险筛选「低」显示 6 项", await p.evaluate(() => [...document.querySelectorAll("#risk-grid .risk-card")].filter(x => !x.hidden).length === 6));
    await p.click('#risk-filters [data-rfilter="全部"]');
    ok("风险筛选「全部」恢复 20 项", await p.evaluate(() => [...document.querySelectorAll("#risk-grid .risk-card")].filter(x => !x.hidden).length === 20));
  }

  if (pg === "references.html") {
    const base = await p.evaluate(() => ({ refs: document.querySelectorAll("#ref-grid .ref-card").length, globals: document.querySelectorAll("#global-grid .global-card").length, top: document.querySelectorAll("#ref-top .stars-row").length, cats: document.querySelectorAll("#ref-filters .filter-btn").length }));
    ok("参考库：50 个仓库、9 个全球参考、Top 10 条形图、5 个筛选项", base.refs === 50 && base.globals === 9 && base.top === 10 && base.cats === 5, JSON.stringify(base));
    await p.click('#ref-filters [data-rf="设计系统"]');
    ok("参考筛选「设计系统」显示 14 个", await p.evaluate(() => document.querySelectorAll("#ref-grid .ref-card").length === 14 && document.getElementById("ref-count").textContent.includes("14")));
    await p.click('#ref-filters [data-rf="全部"]');
    await p.fill("#ref-search", "satori"); await p.waitForTimeout(200);
    const sr = await p.evaluate(() => [...document.querySelectorAll("#ref-grid .ref-card .ref-title a")].map(a => a.textContent));
    ok("参考搜索「satori」命中 satori", sr.some(x => /satori/i.test(x)), sr.join(" | "));
    await p.fill("#ref-search", "zzzz-no-such"); await p.waitForTimeout(200);
    ok("参考搜索无结果时显示空状态", await p.evaluate(() => !!document.querySelector("#ref-grid .empty-state")));
    await p.fill("#ref-search", ""); await p.waitForTimeout(200);
    ok("清空搜索恢复 50 个", await p.evaluate(() => document.querySelectorAll("#ref-grid .ref-card").length === 50));
  }

  if (pg === "app.html") {
    ok("生成器保留 5 个示例按钮与 4 个模板", await p.evaluate(() => document.querySelectorAll(".presets button").length === 5 && document.querySelectorAll("#grid canvas").length === 5));
    await p.click('.presets [data-p="steps"]'); await p.waitForTimeout(350);
    ok("生成器点击「步骤」预设渲染 1 张", await p.evaluate(() => document.querySelectorAll("#grid canvas").length === 1 && document.getElementById("count").textContent.includes("1 张")));
    await p.click('.presets [data-p="deck"]'); await p.waitForTimeout(350);
  }

  if (SHOTDIR) { fs.mkdirSync(SHOTDIR, { recursive: true }); await p.screenshot({ path: SHOTDIR + pg.replace(".html", "-desktop.png"), fullPage: false }); }
  await ctx.close();
}

/* ---------- 2) 移动 390：无溢出 + axe + 菜单 ---------- */
for (const pg of PAGES) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  const p = await ctx.newPage();
  const errs = [];
  p.on("pageerror", e => errs.push(String(e)));
  p.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
  const ext = new Set();
  p.on("request", r => { const u = new URL(r.url()); if (!BASE.startsWith(u.origin) && !u.protocol.startsWith("data")) ext.add(u.origin); });
  await p.goto(BASE + pg, { waitUntil: "domcontentloaded" });
  await settle(p);
  const ov = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
  ok("390px：" + pg + " 页面无横向溢出", ov.sw <= ov.cw, "scrollWidth " + ov.sw + " / 视口 " + ov.cw);
  await revealAll(p);
  await runAxe(p, "390px " + pg);
  ok("390px：" + pg + " 无脚本错误、0 外部请求", errs.length === 0 && ext.size === 0, errs.slice(0, 2).join(" | ") + " " + [...ext].join(","));
  if (pg === "index.html") {
    await p.click("#nav-toggle"); await p.waitForTimeout(200);
    ok("移动端菜单可打开", await p.evaluate(() => document.getElementById("mobile-menu").classList.contains("is-open") && document.getElementById("nav-toggle").getAttribute("aria-expanded") === "true"));
    await p.keyboard.press("Escape"); await p.waitForTimeout(200);
    ok("移动端菜单按 Esc 关闭", await p.evaluate(() => !document.getElementById("mobile-menu").classList.contains("is-open") && document.getElementById("nav-toggle").getAttribute("aria-expanded") === "false"));
  }
  if (SHOTDIR) await p.screenshot({ path: SHOTDIR + pg.replace(".html", "-mobile.png"), fullPage: false });
  await ctx.close();
}

/* ---------- 3) prefers-reduced-motion ---------- */
{
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
  const p = await ctx.newPage();
  await p.goto(BASE + "index.html", { waitUntil: "domcontentloaded" });
  await settle(p);
  const rm = await p.evaluate(() => {
    const el = document.querySelector("[data-reveal]");
    const cs = getComputedStyle(el);
    const tile = document.querySelector(".hero-tile");
    return { opacity: cs.opacity, transform: cs.transform, tileAnim: tile ? getComputedStyle(tile).animationName : "", wall: document.querySelectorAll("#wall canvas").length };
  });
  ok("reduced-motion：显现内容直接可见、不位移，示例墙仍渲染 5 张", rm.opacity === "1" && rm.transform === "none" && rm.wall === 5, JSON.stringify(rm));
  await ctx.close();
}

R.pass = R.checks.filter(c => c.pass).length;
R.total = R.checks.length;
fs.writeFileSync(new URL("./" + OUT, import.meta.url), JSON.stringify(R, null, 1));
console.log("\n" + R.pass + "/" + R.total + " checks passed");
await b.close();
process.exit(R.pass === R.total ? 0 : 1);
