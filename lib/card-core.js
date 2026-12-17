/* card-core.js — 便当格卡片生成器核心：解析、排版、Canvas 绘制、ZIP 打包。无第三方依赖，MIT。 */
(function (root) {
  "use strict";
  var W = 1080, H = 1440;
  var C = { oat: "#EFE6D6", paper: "#FBF7EE", ink: "#1D1A16", tomato: "#D9472B", matcha: "#6F8F45", matchaPale: "#DCE6C8", tomatoPale: "#F6D5CB", mute: "#6B6257" };
  var FONT = '"PingFang SC","Hiragino Sans GB","Noto Sans CJK SC","Source Han Sans SC","Microsoft YaHei","Noto Serif CJK SC",sans-serif';
  var TYPES = {
    flow: { label: "流程图", alias: ["流程", "流程图", "flow"], max: 7 },
    compare: { label: "对比表", alias: ["对比", "对比表", "compare"], max: 8 },
    check: { label: "清单", alias: ["清单", "checklist", "check"], max: 9 },
    steps: { label: "步骤", alias: ["步骤", "steps", "step"], max: 6 }
  };
  function typeOf(word) {
    word = (word || "").trim().toLowerCase();
    for (var k in TYPES) if (TYPES[k].alias.indexOf(word) >= 0) return k;
    return null;
  }
  /* 文本格式：每张卡以「#类型 标题」开头，卡与卡之间用 --- 分隔。 */
  function parseDeck(text) {
    var blocks = String(text || "").replace(/\r/g, "").split(/^\s*-{3,}\s*$/m);
    var cards = [], errors = [];
    blocks.forEach(function (blk, bi) {
      var lines = blk.split("\n").map(function (s) { return s.trim(); }).filter(Boolean);
      if (!lines.length) return;
      var m = /^#\s*(\S+)\s*(.*)$/.exec(lines[0]);
      var type = m ? typeOf(m[1]) : null;
      if (!type) { errors.push("第 " + (cards.length + 1) + " 张：第一行要写「#流程图 标题」「#对比表」「#清单」或「#步骤」"); return; }
      var title = (m[2] || "").trim() || TYPES[type].label;
      var items = lines.slice(1).map(function (s) { return s.replace(/^[-*•]\s+/, ""); });
      if (!items.length) errors.push("第 " + (cards.length + 1) + " 张「" + title + "」没有内容行");
      cards.push({ type: type, title: title, items: items });
    });
    return { cards: cards, errors: errors };
  }
  function isWide(ch) { return /[\u2E80-\uFFEF]/.test(ch); }
  function tokens(t) { return String(t).match(/[A-Za-z0-9_.\-\/+%#@&]+|\s+|./g) || []; }
  function wrap(ctx, text, maxW) {
    var out = [], cur = "";
    tokens(text).forEach(function (tk) {
      if (/^\s+$/.test(tk) && !cur) return;
      var trial = cur + tk;
      if (ctx.measureText(trial).width <= maxW || !cur) {
        if (ctx.measureText(trial).width > maxW && !cur) { /* 超长英文串：逐字断 */
          tk.split("").forEach(function (ch) { if (ctx.measureText(cur + ch).width > maxW && cur) { out.push(cur); cur = ch; } else cur += ch; });
        } else cur = trial;
      } else {
        if (/^[，。、；：！？）》」』,.;:!?)]$/.test(tk) && cur.length > 1) { /* 避头点：标点不放行首 */
          var last = cur.slice(-1); out.push(cur.slice(0, -1)); cur = last + tk;
        } else { out.push(cur.replace(/\s+$/, "")); cur = /^\s+$/.test(tk) ? "" : tk; }
      }
    });
    if (cur) out.push(cur);
    /* 孤字：末行只剩 1 个字时，从上一行挪一个字下来 */
    var n = out.length;
    if (n > 1 && out[n - 1].length === 1 && out[n - 2].length > 3) { out[n - 1] = out[n - 2].slice(-1) + out[n - 1]; out[n - 2] = out[n - 2].slice(0, -1); }
    return out;
  }
  function font(ctx, size, bold) { ctx.font = (bold ? "800 " : "500 ") + size + "px " + FONT; }
  function rr(ctx, x, y, w, h, r, fill, stroke, lw) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke !== false) { ctx.lineWidth = lw || 6; ctx.strokeStyle = C.ink; ctx.stroke(); }
  }
  function textLines(ctx, lines, x, y, lh, color, align) {
    ctx.fillStyle = color || C.ink; ctx.textAlign = align || "left"; ctx.textBaseline = "top";
    lines.forEach(function (l, i) { ctx.fillText(l, x, y + i * lh); });
    ctx.textAlign = "left";
  }
  /* 在 [max..min] 字号里找能放下的最大字号；measure(size) 返回所需高度 */
  function fit(max, min, avail, measure) {
    for (var s = max; s >= min; s -= 2) { var h = measure(s); if (h <= avail) return { size: s, h: h, ok: true }; }
    return { size: min, h: measure(min), ok: false };
  }
  var BODY = { x: 56, y: 452, w: W - 112, h: 828 };
  function splitPair(s) { var i = s.search(/[:：]/); return i > 0 && i < 24 ? [s.slice(0, i).trim(), s.slice(i + 1).trim()] : [s, ""]; }

  function drawFlow(ctx, items, warn) {
    var n = items.length, gap = 40, pad = 24;
    var nodes = items.map(function (s) { var hi = /^!/.test(s); return { t: s.replace(/^!\s*/, ""), hi: hi }; });
    var boxW = BODY.w - 20, availEach = (BODY.h - gap * (n - 1)) / n;
    var f = fit(64, 26, BODY.h, function (sz) {
      font(ctx, sz, true); var tot = 0;
      nodes.forEach(function (nd) { nd.lines = wrap(ctx, nd.t, boxW - pad * 2 - sz * 1.5); nd.h = Math.max(nd.lines.length * sz * 1.32 + pad * 2, sz * 1.32 + pad * 2); tot += nd.h; });
      return tot + gap * (n - 1);
    });
    if (!f.ok) warn("内容太多，最小字号仍放不下，建议拆成两张");
    var extra = Math.min((BODY.h - f.h) / Math.max(n, 1), 40), y = BODY.y + Math.max(0, (BODY.h - f.h - extra * n) / 2);
    nodes.forEach(function (nd, i) {
      var h = nd.h + extra, x = BODY.x + 10, last = i === n - 1 && n > 1;
      var fill = nd.hi ? C.tomato : last ? C.matcha : C.paper, col = nd.hi || last ? "#fff" : C.ink;
      rr(ctx, x, y, boxW, h, 28, fill);
      font(ctx, Math.round(f.size * 0.72), true); ctx.fillStyle = col; ctx.textBaseline = "middle"; ctx.fillText(String(i + 1).padStart(2, "0"), x + pad, y + h / 2);
      font(ctx, f.size, true);
      textLines(ctx, nd.lines, x + pad + f.size * 1.5, y + (h - nd.lines.length * f.size * 1.32) / 2 + f.size * 0.12, f.size * 1.32, col);
      y += h;
      if (i < n - 1) { var cx = BODY.x + BODY.w / 2; ctx.fillStyle = C.ink; ctx.fillRect(cx - 4, y + 4, 8, gap - 20); ctx.beginPath(); ctx.moveTo(cx - 16, y + gap - 20); ctx.lineTo(cx + 16, y + gap - 20); ctx.lineTo(cx, y + gap - 4); ctx.closePath(); ctx.fill(); y += gap; }
    });
    return f.size;
  }
  function drawCompare(ctx, items, warn) {
    var rows = items.map(function (s) { return s.split(/\s*[|｜]\s*/); });
    var cols = Math.max.apply(null, rows.map(function (r) { return r.length; }));
    if (cols < 2) { warn("对比表每行至少要有两列，用 | 分隔"); cols = 2; }
    if (cols > 3) { warn("对比表最多 3 列，多出的列已忽略"); cols = 3; }
    rows = rows.map(function (r) { while (r.length < cols) r.push(""); return r.slice(0, cols); });
    var gap = 16, lead = cols === 3 ? 0.26 : 0;
    var colW = cols === 3 ? [BODY.w * lead, (BODY.w * (1 - lead) - gap * 2) / 2, (BODY.w * (1 - lead) - gap * 2) / 2] : [(BODY.w - gap) / 2, (BODY.w - gap) / 2];
    var f = fit(48, 22, BODY.h, function (sz) {
      font(ctx, sz, false); var tot = 0;
      rows.forEach(function (r, ri) { r.lines = r.map(function (c, ci) { font(ctx, sz, ri === 0 || (cols === 3 && ci === 0)); return wrap(ctx, c, colW[ci] - 44); }); r.h = Math.max.apply(null, r.lines.map(function (l) { return l.length; })) * sz * 1.34 + 40; tot += r.h; });
      return tot + gap * (rows.length - 1);
    });
    if (!f.ok) warn("对比表放不下，建议减少行数或缩短单元格文字");
    var y = BODY.y + Math.max(0, (BODY.h - f.h) / 2);
    rows.forEach(function (r, ri) {
      var x = BODY.x;
      r.forEach(function (c, ci) {
        var head = ri === 0, key = cols === 3 && ci === 0;
        var a = cols === 3 ? ci - 1 : ci; /* 0 = 番茄列, 1 = 抹茶列 */
        var fill = head ? (key ? C.ink : a === 0 ? C.tomato : C.matcha) : key ? C.oat : a === 0 ? C.tomatoPale : C.matchaPale;
        rr(ctx, x, y, colW[ci], r.h, 22, fill, true, 5);
        font(ctx, f.size, head || key);
        textLines(ctx, r.lines[ci], x + 22, y + 20 + f.size * 0.1, f.size * 1.34, head ? "#fff" : C.ink);
        x += colW[ci] + gap;
      });
      y += r.h + gap;
    });
    return f.size;
  }
  function drawCheck(ctx, items, warn) {
    var gap = 18, box = 64;
    var rows = items.map(function (s) { var m = /^\[( |x|X|√)?\]\s*/.exec(s); return { t: s.replace(/^\[( |x|X|√)?\]\s*/, ""), done: !!(m && m[1] && m[1] !== " ") }; });
    var tw = BODY.w - box - 90;
    var f = fit(56, 24, BODY.h, function (sz) {
      font(ctx, sz, false); var tot = 0;
      rows.forEach(function (r) { r.lines = wrap(ctx, r.t, tw); r.h = Math.max(r.lines.length * sz * 1.34 + 44, box + 32); tot += r.h; });
      return tot + gap * (rows.length - 1);
    });
    if (!f.ok) warn("清单放不下，建议每条压到一行，或拆成两张");
    var y = BODY.y + Math.max(0, (BODY.h - f.h) / 2);
    rows.forEach(function (r, i) {
      rr(ctx, BODY.x, y, BODY.w, r.h, 26, i % 2 ? C.paper : "#fff", true, 5);
      var bx = BODY.x + 28, by = y + (r.h - box) / 2;
      rr(ctx, bx, by, box, box, 14, r.done ? C.matcha : "#fff", true, 5);
      if (r.done) { ctx.strokeStyle = "#fff"; ctx.lineWidth = 9; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(bx + 15, by + 33); ctx.lineTo(bx + 28, by + 46); ctx.lineTo(bx + 50, by + 18); ctx.stroke(); ctx.lineCap = "butt"; }
      font(ctx, f.size, r.done);
      textLines(ctx, r.lines, bx + box + 30, y + (r.h - r.lines.length * f.size * 1.34) / 2 + f.size * 0.12, f.size * 1.34, C.ink);
      y += r.h + gap;
    });
    return f.size;
  }
  function drawSteps(ctx, items, warn) {
    var gap = 22, dot = 92;
    var rows = items.map(function (s) { var p = splitPair(s); return { h1: p[0], d: p[1] }; });
    var tw = BODY.w - dot - 80;
    var f = fit(62, 24, BODY.h, function (sz) {
      var tot = 0;
      rows.forEach(function (r) { font(ctx, sz, true); r.l1 = wrap(ctx, r.h1, tw); font(ctx, Math.round(sz * 0.78), false); r.l2 = r.d ? wrap(ctx, r.d, tw) : []; r.h = Math.max(r.l1.length * sz * 1.3 + r.l2.length * sz * 0.78 * 1.4 + (r.l2.length ? 14 : 0) + 48, dot + 28); tot += r.h; });
      return tot + gap * (rows.length - 1);
    });
    if (!f.ok) warn("步骤说明太长，建议每步说明不超过两行");
    var y = BODY.y + Math.max(0, (BODY.h - f.h) / 2);
    rows.forEach(function (r, i) {
      var cx = BODY.x + dot / 2, cy = y + r.h / 2;
      if (i < rows.length - 1) { ctx.fillStyle = C.ink; ctx.fillRect(cx - 4, cy, 8, r.h / 2 + gap + 30); }
      ctx.beginPath(); ctx.arc(cx, cy, dot / 2, 0, Math.PI * 2); ctx.fillStyle = i === rows.length - 1 ? C.matcha : C.tomato; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke();
      font(ctx, 44, true); ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(String(i + 1), cx, cy + 2); ctx.textAlign = "left";
      var x = BODY.x + dot + 30; rr(ctx, x, y, BODY.w - dot - 30, r.h, 26, C.paper, true, 5);
      var ty = y + (r.h - (r.l1.length * f.size * 1.3 + r.l2.length * f.size * 0.78 * 1.4 + (r.l2.length ? 14 : 0))) / 2;
      font(ctx, f.size, true); textLines(ctx, r.l1, x + 28, ty + f.size * 0.1, f.size * 1.3, C.ink);
      font(ctx, Math.round(f.size * 0.78), false); textLines(ctx, r.l2, x + 28, ty + r.l1.length * f.size * 1.3 + 14, f.size * 0.78 * 1.4, C.mute);
      y += r.h + gap;
    });
    return f.size;
  }
  var DRAW = { flow: drawFlow, compare: drawCompare, check: drawCheck, steps: drawSteps };

  /* 画一张卡。opts: { index, total, sign }；返回 { warnings, bodySize, titleSize } */
  function drawCard(ctx, card, opts) {
    opts = opts || {}; var warnings = [];
    function warn(m) { warnings.push(m); }
    ctx.save(); ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = C.oat; ctx.fillRect(0, 0, W, H);
    /* 顶部两格：类型 + 页码 */
    rr(ctx, 56, 56, 300, 96, 26, C.tomato);
    font(ctx, 40, true); ctx.fillStyle = "#fff"; ctx.textBaseline = "middle"; ctx.textAlign = "center"; ctx.fillText(TYPES[card.type].label, 206, 106);
    rr(ctx, W - 56 - 220, 56, 220, 96, 26, C.matcha);
    font(ctx, 40, true); ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    var pg = String((opts.index || 0) + 1).padStart(2, "0") + " / " + String(opts.total || 1).padStart(2, "0");
    ctx.fillText(pg, W - 56 - 110, 106); ctx.textAlign = "left";
    rr(ctx, 56 + 300 + 24, 56, W - 112 - 300 - 220 - 48, 96, 26, C.paper);
    font(ctx, 30, false); ctx.fillStyle = C.mute; ctx.textAlign = "center"; ctx.fillText(opts.series || "干货卡", W / 2 - 40, 106); ctx.textAlign = "left";
    /* 标题格 */
    var tw = W - 112 - 72;
    var tf = fit(84, 48, 236, function (sz) { font(ctx, sz, true); return wrap(ctx, card.title, tw).length * sz * 1.22; });
    if (!tf.ok) warn("标题太长，建议 20 字以内（建议值）");
    rr(ctx, 56, 176, W - 112, 252, 30, "#fff");
    font(ctx, tf.size, true); var tl = wrap(ctx, card.title, tw);
    textLines(ctx, tl, 92, 176 + (252 - tl.length * tf.size * 1.22) / 2 + tf.size * 0.08, tf.size * 1.22, C.ink);
    if (card.items.length > TYPES[card.type].max) warn(TYPES[card.type].label + "超过 " + TYPES[card.type].max + " 条（建议值），小屏上会显得挤");
    ctx.save(); ctx.beginPath(); ctx.rect(0, BODY.y - 8, W, BODY.h + 16); ctx.clip();
    var bs = card.items.length ? DRAW[card.type](ctx, card.items, warn) : 0;
    ctx.restore();
    if (warnings.some(function (w) { return /放不下|太长，建议每步/.test(w); })) { /* 溢出：截断并在卡上标出，避免压住署名 */
      var g = ctx.createLinearGradient(0, BODY.y + BODY.h - 120, 0, BODY.y + BODY.h + 8); g.addColorStop(0, "rgba(239,230,214,0)"); g.addColorStop(1, C.oat);
      ctx.fillStyle = g; ctx.fillRect(0, BODY.y + BODY.h - 120, W, 128);
      rr(ctx, W / 2 - 230, BODY.y + BODY.h - 60, 460, 64, 20, C.tomato, true, 5);
      font(ctx, 30, true); ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("内容超出 · 请拆成两张", W / 2, BODY.y + BODY.h - 28); ctx.textAlign = "left";
    }
    /* 底部署名格 */
    rr(ctx, 56, H - 56 - 96, W - 112, 96, 26, C.ink, false);
    font(ctx, 32, true); ctx.fillStyle = C.oat; ctx.textBaseline = "middle"; ctx.fillText(opts.sign || "@你的账号", 92, H - 56 - 48);
    font(ctx, 28, false); ctx.textAlign = "right"; ctx.fillText(opts.foot || "收藏备用 · 转给需要的人", W - 92, H - 56 - 48); ctx.textAlign = "left";
    ctx.restore();
    return { warnings: warnings, bodySize: bs, titleSize: tf.size };
  }
  function renderCanvas(doc, card, opts) {
    var cv = doc.createElement("canvas"); cv.width = W; cv.height = H;
    var res = drawCard(cv.getContext("2d"), card, opts); res.canvas = cv; return res;
  }
  /* ---- ZIP（store，不压缩；PNG 本身已压缩） ---- */
  var CRC = null;
  function crc32(u8) {
    if (!CRC) { CRC = new Uint32Array(256); for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; CRC[n] = c >>> 0; } }
    var crc = 0xFFFFFFFF; for (var i = 0; i < u8.length; i++) crc = CRC[(crc ^ u8[i]) & 0xFF] ^ (crc >>> 8);
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }
  function makeZip(files) {
    var enc = new TextEncoder(), parts = [], central = [], off = 0;
    var d = new Date(), dt = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate(), tm = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
    files.forEach(function (f) {
      var name = enc.encode(f.name), data = f.bytes, crc = crc32(data);
      var lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(8, 0, true);
      lh.setUint16(10, tm, true); lh.setUint16(12, dt, true); lh.setUint32(14, crc, true); lh.setUint32(18, data.length, true); lh.setUint32(22, data.length, true);
      lh.setUint16(26, name.length, true); lh.setUint16(28, 0, true);
      parts.push(new Uint8Array(lh.buffer), name, data);
      var ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint16(10, 0, true);
      ch.setUint16(12, tm, true); ch.setUint16(14, dt, true); ch.setUint32(16, crc, true); ch.setUint32(20, data.length, true); ch.setUint32(24, data.length, true);
      ch.setUint16(28, name.length, true); ch.setUint32(42, off, true);
      central.push(new Uint8Array(ch.buffer), name);
      off += 30 + name.length + data.length;
    });
    var csize = central.reduce(function (a, b) { return a + b.length; }, 0);
    var end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, csize, true); end.setUint32(16, off, true);
    var all = parts.concat(central, [new Uint8Array(end.buffer)]), len = all.reduce(function (a, b) { return a + b.length; }, 0), out = new Uint8Array(len), p = 0;
    all.forEach(function (a) { out.set(a, p); p += a.length; });
    return out;
  }
  function fileName(card, i) { return String(i + 1).padStart(2, "0") + "-" + TYPES[card.type].label + "-" + card.title.replace(/[\\\/:*?"<>|\s]+/g, "").slice(0, 16) + ".png"; }
  var api = { W: W, H: H, COLORS: C, TYPES: TYPES, parseDeck: parseDeck, wrap: wrap, drawCard: drawCard, renderCanvas: renderCanvas, crc32: crc32, makeZip: makeZip, fileName: fileName };
  if (typeof module === "object" && module.exports) module.exports = api; else root.CardCore = api;
})(typeof window !== "undefined" ? window : this);
