(function () {
  "use strict";
  var K = window.CardCore, $ = function (id) { return document.getElementById(id); };
  var state = { cards: [], canvases: [], sel: 0 };
  var KEY = "bento-cards-v1";
  var SETTINGS_KEY = "bento-settings-v1";
  var src = $("src");

  function setSource(text) { src.value = text; }
  function syncPresetButtons() {
    var val = src.value;
    var matched = null;
    var S = window.CARD_SAMPLES || {};
    ["flow", "compare", "check", "steps", "deck"].forEach(function (k) { if (S[k] === val) matched = k; });
    Array.prototype.forEach.call(document.querySelectorAll(".presets button"), function (b) {
      var on = b.dataset.p === matched;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", String(on));
    });
  }
  function loadSettings() {
    try {
      var s = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "null");
      if (s && typeof s === "object") {
        if (typeof s.sign === "string" && s.sign) $("sign").value = s.sign;
        if (typeof s.series === "string" && s.series) $("series").value = s.series;
        if (typeof s.foot === "string") $("foot").value = s.foot;
      }
    } catch (e) {}
  }
  function saveSettings() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify({ sign: $("sign").value.trim(), series: $("series").value.trim(), foot: $("foot").value.trim() }));
    } catch (e) {}
  }

  loadSettings();
  var loaded = null;
  try {
    var preset = new URLSearchParams(window.location.search).get("preset");
    if (preset && window.CARD_SAMPLES && typeof window.CARD_SAMPLES[preset] === "string") loaded = window.CARD_SAMPLES[preset];
    if (loaded == null) loaded = localStorage.getItem(KEY) || window.CARD_SAMPLES.deck;
  } catch (e) { loaded = window.CARD_SAMPLES.deck; }
  setSource(loaded);
  syncPresetButtons();

  function opts(i) {
    return {
      index: i,
      total: state.cards.length,
      sign: $("sign").value.trim() || "@你的账号",
      series: $("series").value.trim() || "干货卡",
      foot: $("foot").value.trim()
    };
  }
  function say(t) { $("msg").textContent = t; }
  function select(i) {
    if (!state.cards[i]) return;
    state.sel = i;
    var figs = document.querySelectorAll("#grid .card");
    Array.prototype.forEach.call(figs, function (fig, idx) {
      var on = idx === i;
      fig.classList.toggle("sel", on);
      var btn = fig.querySelector(".pick");
      if (btn) btn.setAttribute("aria-pressed", String(on));
    });
    var c = state.cards[i];
    say("已选中第 " + (i + 1) + " 张：" + K.TYPES[c.type].label + "「" + c.title + "」");
  }
  function render() {
    var parsed = K.parseDeck(src.value);
    state.cards = parsed.cards; state.canvases = [];
    var grid = $("grid"); grid.textContent = "";
    var errs = $("errs"); errs.textContent = "";
    parsed.errors.forEach(function (m) { var li = document.createElement("li"); li.textContent = m; errs.appendChild(li); });
    if (state.sel >= state.cards.length) state.sel = 0;
    state.cards.forEach(function (card, i) {
      var r = K.renderCanvas(document, card, opts(i));
      state.canvases.push(r.canvas);
      var fig = document.createElement("figure"); fig.className = "card" + (i === state.sel ? " sel" : "");
      var b = document.createElement("button"); b.type = "button"; b.className = "pick"; b.setAttribute("aria-pressed", i === state.sel ? "true" : "false");
      b.setAttribute("aria-label", "选中第 " + (i + 1) + " 张：" + K.TYPES[card.type].label + "「" + card.title + "」");
      r.canvas.setAttribute("role", "img"); r.canvas.setAttribute("aria-label", K.TYPES[card.type].label + "卡片预览：" + card.title);
      b.appendChild(r.canvas); fig.appendChild(b);
      var cap = document.createElement("figcaption");
      cap.innerHTML = "<span></span>"; cap.firstChild.textContent = K.fileName(card, i);
      r.warnings.forEach(function (w) { var s = document.createElement("em"); s.textContent = w; cap.appendChild(s); });
      fig.appendChild(cap);
      b.addEventListener("click", function () { select(i); });
      grid.appendChild(fig);
    });
    $("count").textContent = "· " + state.cards.length + " 张";
    ["zip", "one", "each"].forEach(function (id) { $(id).disabled = !state.cards.length; });
  }
  function bytesOf(cv) {
    return new Promise(function (ok, bad) { cv.toBlob(function (bl) { if (!bl) return bad(new Error("导出失败")); bl.arrayBuffer().then(function (ab) { ok(new Uint8Array(ab)); }, bad); }, "image/png"); });
  }
  function download(blob, name) {
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }
  function stamp() { var d = new Date(), p = function (n) { return String(n).padStart(2, "0"); }; return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + "-" + p(d.getHours()) + p(d.getMinutes()); }
  function zipBytes() {
    return Promise.all(state.canvases.map(bytesOf)).then(function (list) {
      var files = [{ name: "00-原稿.txt", bytes: new TextEncoder().encode(src.value) }];
      return K.makeZip(files.concat(list.map(function (b, i) { return { name: K.fileName(state.cards[i], i), bytes: b }; })));
    });
  }
  $("zip").addEventListener("click", function () {
    say("正在打包 " + state.cards.length + " 张…");
    zipBytes().then(function (z) { download(new Blob([z], { type: "application/zip" }), "便当格-" + stamp() + ".zip"); say("已导出 ZIP：" + state.cards.length + " 张，每张 1080×1440，内含 00-原稿.txt"); }, function (e) { say("导出失败：" + e.message); });
  });
  $("one").addEventListener("click", function () {
    if (!state.cards.length) return;
    var i = state.sel; bytesOf(state.canvases[i]).then(function (b) { download(new Blob([b], { type: "image/png" }), K.fileName(state.cards[i], i)); say("已导出第 " + (i + 1) + " 张：" + K.fileName(state.cards[i], i)); });
  });
  $("each").addEventListener("click", function () {
    if (!state.cards.length) return;
    var i = 0; (function next() { if (i >= state.canvases.length) return say("已逐张下载 " + i + " 张"); var k = i++; bytesOf(state.canvases[k]).then(function (b) { download(new Blob([b], { type: "image/png" }), K.fileName(state.cards[k], k)); setTimeout(next, 400); }); })();
  });
  Array.prototype.forEach.call(document.querySelectorAll(".presets button"), function (b) {
    b.addEventListener("click", function () {
      setSource(window.CARD_SAMPLES[b.dataset.p]); state.sel = 0;
      syncPresetButtons();
      save(); render(); say("已载入示例：" + b.textContent + " · " + state.cards.length + " 张");
    });
  });
  $("imp").addEventListener("change", function () {
    var f = this.files && this.files[0]; if (!f) return;
    f.text().then(function (txt) { setSource(txt); state.sel = 0; syncPresetButtons(); save(); render(); say("已导入原稿：" + f.name + "，共 " + state.cards.length + " 张"); });
  });
  var t;
  function save() { try { localStorage.setItem(KEY, src.value); } catch (e) {} }
  function onMeta() { saveSettings(); clearTimeout(t); t = setTimeout(render, 250); }
  $("sign").addEventListener("input", onMeta);
  $("series").addEventListener("input", onMeta);
  $("foot").addEventListener("input", onMeta);
  src.addEventListener("input", function () {
    syncPresetButtons();
    clearTimeout(t);
    t = setTimeout(function () { save(); render(); }, 250);
  });
  window.__cards = { state: state, render: render, select: select, zipBytes: zipBytes, pngBytes: function (i) { return bytesOf(state.canvases[i]); } };
  /* 超时分支：字体 3 秒内没就绪，就先用系统字体画，并提示 */
  if (document.fonts && document.fonts.ready) {
    var done = false;
    document.fonts.ready.then(function () { if (!done) { done = true; render(); } });
    setTimeout(function () { if (!done) { done = true; render(); say("字体加载超过 3 秒，已先用系统字体排版"); } }, 3000);
  } else render();
})();
