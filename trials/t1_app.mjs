// t1：卡片生成器端到端实测（Chromium，Playwright）。导出 PNG 与 ZIP 落盘，再由 t1_verify.py 用 Pillow 打开核对尺寸。
import { chromium } from "playwright-core"; import fs from "node:fs";
const BASE = process.env.BASE || "http://127.0.0.1:8730/"; const out = new URL("./out/", import.meta.url).pathname; fs.mkdirSync(out, { recursive: true });
const R = { at: new Date().toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" }) + "（上海时间）", base: BASE, checks: [] };
const ok = (name, pass, detail) => { R.checks.push({ name, pass: !!pass, detail }); console.log(pass ? "PASS" : "FAIL", name, detail ?? ""); };
const b = await chromium.launch(); const ctx = await b.newContext({ acceptDownloads: true, viewport: { width: 1280, height: 900 } }); const p = await ctx.newPage();
const errs = []; p.on("pageerror", e => errs.push(String(e))); p.on("console", m => m.type() === "error" && errs.push(m.text()));
const reqs = new Set(); p.on("request", r => { const u = new URL(r.url()); if (!BASE.startsWith(u.origin)) reqs.add(u.origin); });
await p.goto(BASE + "app.html"); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForSelector("#grid canvas");
ok("整套示例渲染 5 张", (await p.locator("#grid canvas").count()) === 5);
for (const [k, n] of [["flow",1],["compare",1],["check",1],["steps",1],["deck",5]]) { await p.click('.presets [data-p="'+k+'"]'); ok("示例「" + k + "」渲染 " + n + " 张", (await p.locator("#grid canvas").count()) === n); }
const dims = await p.evaluate(() => [...document.querySelectorAll("#grid canvas")].map(c => c.width + "x" + c.height));
ok("画布尺寸全部 1080x1440", dims.every(d => d === "1080x1440"), dims.join(","));
const warns = await p.locator("figcaption em").count(); ok("整套示例无排版警告", warns === 0, "警告数 " + warns);
for (let i = 0; i < 5; i++) { const bytes = await p.evaluate(async i => Array.from(await window.__cards.pngBytes(i)), i); fs.writeFileSync(out + "card-" + (i + 1) + ".png", Buffer.from(bytes)); }
ok("逐张 PNG 落盘 5 个", fs.readdirSync(out).filter(f => /^card-\d\.png$/.test(f)).length === 5);
const [dl] = await Promise.all([p.waitForEvent("download"), p.click("#zip")]); const zp = out + "deck.zip"; await dl.saveAs(zp);
ok("点「批量导出 ZIP」得到下载文件", fs.statSync(zp).size > 10000, dl.suggestedFilename() + " " + fs.statSync(zp).size + " B");
await p.click('#grid .pick >> nth=2'); const [d1] = await Promise.all([p.waitForEvent("download"), p.click("#one")]); await d1.saveAs(out + "single.png");
ok("点「导出选中的一张」得到第 3 张", /^03-/.test(d1.suggestedFilename()), d1.suggestedFilename());
const srcNow = await p.inputValue("#src"); fs.writeFileSync(out + "原稿-导入测试.txt", srcNow.replace("#步骤 一张卡讲清楚", "#步骤 导回后改过的标题"));
await p.fill("#src", "#清单 临时\n[ ] a"); await p.waitForTimeout(400);
await p.setInputFiles("#imp", out + "原稿-导入测试.txt"); await p.waitForTimeout(600);
ok("导入原稿后恢复 5 张并带上修改", (await p.locator("#grid canvas").count()) === 5 && (await p.inputValue("#src")).includes("导回后改过的标题"), await p.textContent("#msg"));
// 边界：超长标题、超量条目、错误类型、空卡、3 列以上对比、全英文长串
const edge = "#清单 这是一个特别特别长的标题用来测试标题自动缩小字号和换行是否还能放得下的情况\n" + Array.from({length: 12}, (_, i) => "[ ] 第 " + (i+1) + " 条：检查告警分级是否只靠颜色区分，夜间模式是否单独验证对比度").join("\n")
 + "\n---\n#海报 不支持的类型\n内容\n---\n#步骤 空的\n---\n#对比表 四列\nA | B | C | D\n1 | 2 | 3 | 4\n---\n#流程图 English\nSuperLongUnbrokenIdentifierWithoutSpacesThatMustStillWrapInsideTheBox_v2_final_final\nok";
await p.fill("#src", edge); await p.waitForTimeout(600);
const ev = await p.evaluate(() => ({ n: document.querySelectorAll("#grid canvas").length, errs: [...document.querySelectorAll("#errs li")].map(l => l.textContent), warns: [...document.querySelectorAll("figcaption em")].map(e => e.textContent) }));
ok("错误类型给出提示", ev.errs.some(e => e.includes("第一行")), ev.errs.join(" / "));
ok("空卡给出提示", ev.errs.some(e => e.includes("没有内容")));
ok("超量条目给出警告", ev.warns.some(w => w.includes("超过")), ev.warns.join(" / "));
ok("4 列对比表提示只取 3 列", ev.warns.some(w => w.includes("最多 3 列")));
ok("边界输入仍渲染其余卡片且无脚本错误", ev.n === 4 && errs.length === 0, "卡片 " + ev.n + "，脚本错误 " + errs.length);
const eb = await p.evaluate(async () => Array.from(await window.__cards.pngBytes(0))); fs.writeFileSync(out + "edge-overflow.png", Buffer.from(eb));
await p.reload(); ok("刷新后保留输入（localStorage）", (await p.inputValue("#src")).startsWith("#清单 这是一个特别"));
await p.evaluate(() => localStorage.clear());
ok("对外请求 0 个", reqs.size === 0, [...reqs].join(","));
R.errors = errs; R.pass = R.checks.filter(c => c.pass).length; R.total = R.checks.length;
fs.writeFileSync(new URL("./" + (process.env.OUT || "t1_result.json"), import.meta.url), JSON.stringify(R, null, 1)); console.log(R.pass + "/" + R.total); await b.close();
