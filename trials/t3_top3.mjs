// t3：Top 3 仓库本机实测（Chromium + Playwright）。XHS-TextCard / write-then-publish 为浅克隆后本地静态服务；html-to-image 用 npm 包。
import { chromium } from "playwright-core"; import fs from "node:fs"; import { execSync } from "node:child_process";
const out = new URL("./out/top3/", import.meta.url).pathname; fs.mkdirSync(out, { recursive: true });
const MD = "# 语音指令听错了怎么兜底\n\n## 1. 先复述确认\n置信度低时，不直接执行。\n\n## 2. 留撤销入口\n执行后 5 秒内可以撤销。\n\n## 3. 记录误识别\n把听错的词记下来，下次优先确认。";
const R = { at: new Date().toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" }) + "（上海时间）", repos: {} };
const sizeOf = f => JSON.parse(execSync("python3 -c \"import sys,json;from PIL import Image;im=Image.open(sys.argv[1]);im.load();print(json.dumps(im.size))\" '" + f + "'").toString());
const b = await chromium.launch();
async function page() { const c = await b.newContext({ acceptDownloads: true, viewport: { width: 1400, height: 900 } }); const p = await c.newPage(); const errs = []; p.on("pageerror", e => errs.push(String(e).slice(0, 160))); return { p, errs, c }; }
// 1) XHS-TextCard
{ const r = R.repos["geekfoxcharlie/XHS-TextCard"] = { steps: [] }; const { p, errs } = await page();
  try { await p.goto("http://127.0.0.1:8731/editor.html", { waitUntil: "load" }); r.steps.push("editor.html 加载");
    await p.fill("#text-input", MD); await p.waitForTimeout(2500);
    r.previewCanvas = await p.locator("canvas").count(); r.steps.push("预览 canvas 数：" + r.previewCanvas);
    await p.waitForSelector("#download-all-btn:not([disabled])", { timeout: 10000 });
    const [d] = await Promise.all([p.waitForEvent("download", { timeout: 30000 }), p.click("#download-all-btn")]);
    const f = out + "xhs-" + d.suggestedFilename(); await d.saveAs(f); r.download = d.suggestedFilename(); r.bytes = fs.statSync(f).size;
    if (/\.zip$/i.test(f)) { const z = JSON.parse(execSync("python3 -c \"import sys,json,zipfile,io;from PIL import Image;z=zipfile.ZipFile(sys.argv[1]);print(json.dumps([[n,Image.open(io.BytesIO(z.read(n))).size] for n in z.namelist() if n.lower().endswith(('.png','.jpg','.jpeg'))]))\" '" + f + "'").toString()); r.zipImages = z; }
    else r.imageSize = sizeOf(f);
    r.status = "实测通过";
  } catch (e) { r.status = "实测受限"; r.error = String(e).slice(0, 300); }
  r.pageErrors = errs; }
// 2) html-to-image：同一张便当卡用 DOM 写，再 toPng
{ const r = R.repos["bubkoo/html-to-image"] = { steps: [] }; const { p, errs } = await page();
  try { await p.goto("http://127.0.0.1:8730/trials/t3_dom_card.html"); await p.addScriptTag({ path: new URL("./node_modules/html-to-image/dist/html-to-image.js", import.meta.url).pathname });
    const t0 = Date.now(); const data = await p.evaluate(async () => window.htmlToImage.toPng(document.getElementById("card"), { pixelRatio: 1, width: 1080, height: 1440, cacheBust: true }));
    r.ms = Date.now() - t0; const f = out + "html-to-image.png"; fs.writeFileSync(f, Buffer.from(data.split(",")[1], "base64")); r.imageSize = sizeOf(f); r.bytes = fs.statSync(f).size;
    r.status = r.imageSize[0] === 1080 && r.imageSize[1] === 1440 ? "实测通过" : "实测受限";
  } catch (e) { r.status = "实测受限"; r.error = String(e).slice(0, 300); }
  r.pageErrors = errs; }
// 3) write-then-publish
{ const r = R.repos["fxyadela/write-then-publish"] = { steps: [] }; const { p, errs } = await page();
  try { await p.goto("http://127.0.0.1:8732/index.html", { waitUntil: "load" }); r.steps.push("index.html 加载");
    await p.waitForSelector("#contentInput", { timeout: 15000 }); await p.fill("#contentInput", MD); await p.waitForTimeout(3000);
    r.previewCards = await p.evaluate(() => document.querySelectorAll("[class*=card]").length); r.steps.push("含 card 类名的元素数：" + r.previewCards);
    const menuBtn = p.locator('[aria-controls="downloadMenu"]'); if (await menuBtn.count()) { await menuBtn.first().click({ timeout: 5000 }); r.steps.push("打开下载菜单"); }
    const dlP = p.waitForEvent("download", { timeout: 40000 });
    await p.locator("#downloadZipBtn").click({ timeout: 8000, force: true }); r.steps.push("点下载 ZIP");
    if (await p.locator("#exportNameDialog[open]").count()) { await p.locator('#exportNameForm [type=submit]').first().click({ timeout: 5000 }); r.steps.push("确认文件名"); }
    const d = await dlP; const f = out + "wtp-" + d.suggestedFilename(); await d.saveAs(f); r.download = d.suggestedFilename(); r.bytes = fs.statSync(f).size;
    if (/\.zip$/i.test(f)) r.zipImages = JSON.parse(execSync("python3 -c \"import sys,json,zipfile,io;from PIL import Image;z=zipfile.ZipFile(sys.argv[1]);print(json.dumps([[n,Image.open(io.BytesIO(z.read(n))).size] for n in z.namelist() if n.lower().endswith(('.png','.jpg','.jpeg'))]))\" '" + f + "'").toString());
    r.status = "实测通过";
  } catch (e) { r.status = "实测受限"; r.error = String(e).slice(0, 300); await p.screenshot({ path: out + "wtp-state.png" }).catch(() => {}); }
  r.pageErrors = errs; }
fs.writeFileSync(new URL("./t3_result.json", import.meta.url), JSON.stringify(R, null, 1)); console.log(JSON.stringify(R, null, 1)); await b.close();
