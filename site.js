/* 便当格 · 首页交互
   约束：零外部依赖、零网络请求；动效只用于状态解释；所有交互都有键盘与读屏路径。 */
(function () {
  "use strict";

  var K = window.CardCore;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var APP_KEY = "bento-cards-v1";
  var QKEY = "bento-quick-v1";
  var SETTINGS_KEY = "bento-settings-v1";
  var SIGN = "@HMI 设计笔记";
  var SERIES = "座舱交互干货";
  var FOOT = "收藏备用 · 转给需要的人";

  /* ---------- 导航 / 滚动 / 显现 ---------- */
  var nav = document.getElementById("site-nav");
  function onScroll() { if (nav) nav.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var navToggle = document.getElementById("nav-toggle");
  var mobileMenu = document.getElementById("mobile-menu");
  function closeMenu() {
    if (!navToggle || !mobileMenu) return;
    mobileMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "打开菜单");
  }
  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", function () {
      var open = !mobileMenu.classList.contains("is-open");
      mobileMenu.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
    });
    $$("a", mobileMenu).forEach(function (a) { a.addEventListener("click", closeMenu); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });
    window.addEventListener("resize", function () { if (window.innerWidth > 760) closeMenu(); });
  }

  var revealEls = $$("[data-reveal]");
  if (revealEls.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
        });
      }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
      revealEls.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- 通用分段控件滑块 ---------- */
  function makeSeg(seg, getActive, onSelect, tabMode) {
    var thumb = $(".seg-thumb", seg);
    var btns = $$(".seg-btn", seg);
    function move() {
      if (!thumb) return;
      var active = getActive();
      if (!active) return;
      thumb.style.width = active.offsetWidth + "px";
      thumb.style.transform = "translateX(" + active.offsetLeft + "px)";
      seg.classList.add("is-ready");
    }
    function select(btn, focus) {
      if (tabMode) {
        btns.forEach(function (b) {
          var on = b === btn;
          b.setAttribute("aria-selected", String(on));
          b.tabIndex = on ? 0 : -1;
        });
      } else {
        btns.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("is-on", on);
          b.setAttribute("aria-pressed", String(on));
        });
      }
      move();
      if (focus) btn.focus();
      if (onSelect) onSelect(btn);
    }
    btns.forEach(function (btn, i) {
      btn.addEventListener("click", function () { select(btn, false); });
      btn.addEventListener("keydown", function (e) {
        if (!tabMode) return;
        var next = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") next = btns[(i + 1) % btns.length];
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = btns[(i - 1 + btns.length) % btns.length];
        else if (e.key === "Home") next = btns[0];
        else if (e.key === "End") next = btns[btns.length - 1];
        if (next) { e.preventDefault(); select(next, true); }
      });
    });
    window.addEventListener("resize", move);
    if ("ResizeObserver" in window) { try { new ResizeObserver(move).observe(seg); } catch (e) {} }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(move);
    setTimeout(move, 80);
    return { move: move, select: select };
  }

  /* ---------- Hero 示例墙 + Lightbox ---------- */
  var TPL_INFO = {
    flow: {
      no: "01 / 04 · 流程图",
      name: "流程图",
      title: "把兜底路径画成一条线",
      desc: "适合讲清「先做什么、出错怎么办」。一行一个节点，最多 7 个；行首加 ! 标红为关键分支，最后一个节点自动标绿。",
      specs: [["适合", "步骤、因果、兜底路径"], ["上限", "7 个节点（建议值）"], ["标记", "<code>!</code> 关键节点 · 末节点自动标绿"]],
      code: "#流程图 语音指令听错了，系统怎么兜底\n用户说出指令\n系统识别，并给出置信度\n!置信度低：先复述确认，不直接执行\n用户确认，或者改口\n执行，同时留 5 秒撤销入口"
    },
    compare: {
      no: "02 / 04 · 对比表",
      name: "对比表",
      title: "两栏放一起，差异一眼看见",
      desc: "适合讲清「A 和 B 怎么选」。用 | 分列，支持 2 或 3 列，第一行是表头；左列自动用番茄红、右列用抹茶绿区分。",
      specs: [["适合", "方案对比、前后差异、选型"], ["上限", "8 行（建议值）· 最多 3 列"], ["写法", "用 <code>|</code> 分列，第一行是表头"]],
      code: "#对比表 触控屏和实体按键，各放什么功能\n维度 | 触控屏 | 实体按键\n盲操 | 要看屏，不适合 | 靠手感定位，适合\n功能数量 | 可以一直加 | 受面板空间限制\n行驶中调节 | 层级越少越好 | 温度、音量、除雾优先"
    },
    check: {
      no: "03 / 04 · 清单",
      name: "清单",
      title: "勾选状态，就是阅读进度",
      desc: "适合自查表和准备清单。行首写 [x] 为已完成、[ ] 为待办；已勾选项自动加粗，未勾选项保留空框和更轻的字重。",
      specs: [["适合", "自查表、准备清单、避坑项"], ["上限", "9 条（建议值）· 每条约 1–2 行"], ["写法", "<code>[x]</code> 已完成 · <code>[ ]</code> 待办"]],
      code: "#清单 HMI 作品集发出去之前，自查 6 项\n[x] 每个界面写清场景：行驶中还是停车\n[x] 告警分级，颜色不是唯一提示\n[ ] 夜间模式单独检查文字对比度\n[ ] 标注触控目标尺寸"
    },
    steps: {
      no: "04 / 04 · 步骤",
      name: "步骤",
      title: "把方法拆成可执行的四步",
      desc: "适合教程和行动清单。写成「步骤名：说明」，冒号前加粗当小标题、冒号后用小字补充细节；最多 6 步，每步说明不超过两行。",
      specs: [["适合", "教程、行动计划、准备步骤"], ["上限", "6 步（建议值）· 每步 1–2 行说明"], ["写法", "<code>步骤名：说明</code>，冒号可用中英文"]],
      code: "#步骤 游戏交互转 HMI：4 周准备法\n第 1 周：补规范：读分心指南和告警分级，摘 10 条能落到作品里的规则\n第 2 周：改旧作品：挑一个游戏 HUD 项目，换成驾驶场景重讲\n第 3 周：做新案例：一个座舱小功能，画出正常、超时、出错三种状态"
    }
  };

  var wall = document.getElementById("wall");
  var wallCards = [];
  var wallCanvases = [];
  var lightbox = document.getElementById("lightbox");
  var lbIndex = 0;

  function renderWall() {
    if (!wall || !K || !window.CARD_SAMPLES) return;
    var deck = K.parseDeck(window.CARD_SAMPLES.deck);
    wallCards = deck.cards;
    wallCanvases = [];
    wall.textContent = "";
    deck.cards.forEach(function (card, i) {
      var r = K.renderCanvas(document, card, { index: i, total: deck.cards.length, sign: SIGN, series: SERIES, foot: FOOT });
      r.canvas.setAttribute("role", "img");
      r.canvas.setAttribute("aria-label", K.TYPES[card.type].label + "示例：" + card.title + "。" + card.items.join("；"));
      var tile = document.createElement("figure");
      tile.className = "hero-tile";
      tile.style.setProperty("--i", i);
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hero-tile-btn";
      btn.setAttribute("aria-label", "放大预览第 " + (i + 1) + " 张：" + K.TYPES[card.type].label + "「" + card.title + "」");
      btn.appendChild(r.canvas);
      var hint = document.createElement("span");
      hint.className = "tile-hint";
      hint.setAttribute("aria-hidden", "true");
      hint.textContent = "点击放大";
      btn.appendChild(hint);
      btn.addEventListener("click", function () { openLightbox(i); });
      tile.appendChild(btn);
      wall.appendChild(tile);
      wallCanvases.push(r.canvas);
    });
  }

  function renderLightbox() {
    if (!lightbox || !wallCards.length || !K) return;
    var card = wallCards[lbIndex];
    var info = TPL_INFO[card.type];
    var stage = document.getElementById("lb-stage");
    var r = K.renderCanvas(document, card, { index: lbIndex, total: wallCards.length, sign: SIGN, series: SERIES, foot: FOOT });
    r.canvas.setAttribute("role", "img");
    r.canvas.setAttribute("aria-label", info.name + "示例：" + card.title);
    stage.textContent = "";
    stage.appendChild(r.canvas);
    document.getElementById("lb-kicker").textContent = "示例 " + String(lbIndex + 1).padStart(2, "0") + " / " + String(wallCards.length).padStart(2, "0") + " · " + info.name;
    document.getElementById("lb-title").textContent = card.title;
    document.getElementById("lb-desc").textContent = info.desc + " 示例文字全部自写，HMI / 交互设计方向。";
    document.getElementById("lb-pos").textContent = (lbIndex + 1) + " / " + wallCards.length;
    document.getElementById("lb-use").href = "app.html?preset=" + card.type;
  }
  function openLightbox(i) {
    if (!lightbox || !wallCards.length) return;
    lbIndex = (i + wallCards.length) % wallCards.length;
    renderLightbox();
    if (typeof lightbox.showModal === "function") {
      if (!lightbox.open) lightbox.showModal();
      document.documentElement.style.overflow = "hidden";
    }
  }
  function closeLightbox() {
    if (lightbox && lightbox.open) lightbox.close();
    document.documentElement.style.overflow = "";
  }
  if (lightbox) {
    document.getElementById("lb-close").addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });
    lightbox.addEventListener("close", function () { document.documentElement.style.overflow = ""; });
    lightbox.addEventListener("cancel", function () { document.documentElement.style.overflow = ""; });
    document.getElementById("lb-prev").addEventListener("click", function () { if (wallCards.length) { lbIndex = (lbIndex - 1 + wallCards.length) % wallCards.length; renderLightbox(); } });
    document.getElementById("lb-next").addEventListener("click", function () { if (wallCards.length) { lbIndex = (lbIndex + 1) % wallCards.length; renderLightbox(); } });
    document.addEventListener("keydown", function (e) {
      if (!lightbox.open) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); document.getElementById("lb-prev").click(); }
      if (e.key === "ArrowRight") { e.preventDefault(); document.getElementById("lb-next").click(); }
    });
  }

  /* ---------- 模板切换 ---------- */
  var tplSeg = $(".tpl-seg");
  var tplCanvas = document.getElementById("tpl-canvas");
  var currentTpl = "flow";
  function renderTemplate(key, animate) {
    if (!K || !window.CARD_SAMPLES || !tplCanvas) return;
    currentTpl = key;
    var info = TPL_INFO[key];
    var parsed = K.parseDeck(window.CARD_SAMPLES[key]);
    tplCanvas.textContent = "";
    tplCanvas.classList.remove("swap");
    if (parsed.cards.length) {
      var r = K.renderCanvas(document, parsed.cards[0], { index: 0, total: 1, sign: SIGN, series: SERIES, foot: FOOT });
      r.canvas.setAttribute("role", "img");
      r.canvas.setAttribute("aria-label", info.name + "模板示例：" + parsed.cards[0].title);
      tplCanvas.appendChild(r.canvas);
    }
    if (animate) { void tplCanvas.offsetWidth; tplCanvas.classList.add("swap"); }
    document.getElementById("tpl-no").textContent = info.no;
    document.getElementById("tpl-title").textContent = info.title;
    document.getElementById("tpl-desc").textContent = info.desc;
    var specs = document.getElementById("tpl-specs");
    specs.innerHTML = info.specs.map(function (s) { return "<div><dt>" + s[0] + "</dt><dd>" + s[1] + "</dd></div>"; }).join("");
    document.getElementById("tpl-code").textContent = info.code;
    document.getElementById("tpl-link").href = "app.html?preset=" + key;
    var panel = document.getElementById("tpl-panel");
    if (panel) panel.setAttribute("aria-labelledby", "tab-" + key);
  }
  var tplControl = null;
  if (tplSeg) {
    tplControl = makeSeg(tplSeg, function () { return $(".seg-btn[aria-selected='true']", tplSeg); }, function (btn) {
      renderTemplate(btn.getAttribute("data-tpl"), true);
    }, true);
  }

  /* ---------- 快速试排 ---------- */
  var qSrc = document.getElementById("q-src");
  var qSign = document.getElementById("q-sign");
  var qSeries = document.getElementById("q-series");
  var qGrid = document.getElementById("q-grid");
  var qCount = document.getElementById("q-count");
  var qErrs = document.getElementById("q-errs");
  var qMsg = document.getElementById("q-msg");
  var qZip = document.getElementById("q-zip");
  var qOne = document.getElementById("q-one");
  var qOpen = document.getElementById("q-open");
  var qSeg = $(".q-seg");
  var qState = { cards: [], canvases: [], sel: 0 };

  function qOpts(i) {
    return {
      index: i,
      total: qState.cards.length,
      sign: (qSign && qSign.value.trim()) || "@你的账号",
      series: (qSeries && qSeries.value.trim()) || "干货卡",
      foot: FOOT
    };
  }
  function qSave() { try { if (qSrc) localStorage.setItem(QKEY, qSrc.value); } catch (e) {} }
  function qSay(text) { if (qMsg) qMsg.textContent = text; }
  function qSelect(i) {
    qState.sel = i;
    $$(".q-card", qGrid).forEach(function (el, idx) { el.classList.toggle("is-sel", idx === i); });
    var card = qState.cards[i];
    if (card) qSay("已选中第 " + (i + 1) + " 张：" + K.TYPES[card.type].label + "「" + card.title + "」");
  }
  function qRender() {
    if (!K || !qGrid || !qSrc) return;
    var parsed = K.parseDeck(qSrc.value);
    qState.cards = parsed.cards;
    qState.canvases = [];
    qGrid.textContent = "";
    if (qErrs) {
      qErrs.textContent = "";
      parsed.errors.forEach(function (m) {
        var li = document.createElement("li");
        li.textContent = m;
        qErrs.appendChild(li);
      });
    }
    if (qState.sel >= parsed.cards.length) qState.sel = 0;
    parsed.cards.forEach(function (card, i) {
      var r = K.renderCanvas(document, card, qOpts(i));
      qState.canvases.push(r.canvas);
      var fig = document.createElement("figure");
      fig.className = "card";
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "q-card" + (i === qState.sel ? " is-sel" : "");
      btn.setAttribute("aria-label", "选中第 " + (i + 1) + " 张：" + K.TYPES[card.type].label + "「" + card.title + "」");
      btn.setAttribute("aria-pressed", String(i === qState.sel));
      r.canvas.setAttribute("role", "img");
      r.canvas.setAttribute("aria-label", K.TYPES[card.type].label + "卡片预览：" + card.title);
      btn.appendChild(r.canvas);
      var name = document.createElement("span");
      name.className = "q-name";
      name.textContent = K.fileName(card, i).replace(/\.png$/, "");
      btn.appendChild(name);
      btn.addEventListener("click", function () {
        qState.sel = i;
        $$(".q-card", qGrid).forEach(function (el, idx) {
          el.classList.toggle("is-sel", idx === i);
          el.setAttribute("aria-pressed", String(idx === i));
        });
        qSelect(i);
      });
      fig.appendChild(btn);
      qGrid.appendChild(fig);
    });
    if (qCount) qCount.textContent = parsed.cards.length + " 张 · 1080×1440";
    [qZip, qOne].forEach(function (b) { if (b) b.disabled = !parsed.cards.length; });
    if (!parsed.cards.length) qSay("没有可排版的卡片，请检查第一行是否为 #类型 标题。");
  }
  function bytesOf(cv) {
    return new Promise(function (resolve, reject) {
      cv.toBlob(function (blob) {
        if (!blob) { reject(new Error("导出失败")); return; }
        blob.arrayBuffer().then(function (ab) { resolve(new Uint8Array(ab)); }, reject);
      }, "image/png");
    });
  }
  function download(blob, name) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }
  function stamp() {
    var d = new Date();
    var p = function (n) { return String(n).padStart(2, "0"); };
    return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + "-" + p(d.getHours()) + p(d.getMinutes());
  }
  function qZipBytes() {
    return Promise.all(qState.canvases.map(bytesOf)).then(function (list) {
      var files = [{ name: "00-原稿.txt", bytes: new TextEncoder().encode(qSrc.value) }];
      return K.makeZip(files.concat(list.map(function (b, i) { return { name: K.fileName(qState.cards[i], i), bytes: b }; })));
    });
  }
  if (qSrc && qGrid) {
    try { qSrc.value = localStorage.getItem(QKEY) || window.CARD_SAMPLES.deck; } catch (e) { qSrc.value = window.CARD_SAMPLES.deck; }
    var qControl = null;
    if (qSeg) {
      qControl = makeSeg(qSeg, function () { return $(".seg-btn.is-on", qSeg); }, function (btn) {
        var key = btn.getAttribute("data-qpreset");
        if (!window.CARD_SAMPLES[key]) return;
        qSrc.value = window.CARD_SAMPLES[key];
        qState.sel = 0;
        qSave();
        qRender();
        qSay("已载入示例：" + btn.textContent + " · " + qState.cards.length + " 张");
      }, false);
    }
    var qTimer = null;
    function onQInput() {
      clearTimeout(qTimer);
      qTimer = setTimeout(function () {
        qSave();
        qRender();
        if (qState.cards.length) qSay("已自动重排：" + qState.cards.length + " 张，改动保存在本机。");
      }, 250);
    }
    [qSrc, qSign, qSeries].forEach(function (el) { if (el) el.addEventListener("input", onQInput); });
    if (qZip) qZip.addEventListener("click", function () {
      qSay("正在打包 " + qState.cards.length + " 张…");
      qZipBytes().then(function (z) {
        download(new Blob([z], { type: "application/zip" }), "便当格-" + stamp() + ".zip");
        qSay("已导出 ZIP：" + qState.cards.length + " 张，每张 1080×1440，内含 00-原稿.txt。");
      }, function (e) { qSay("导出失败：" + (e && e.message ? e.message : "未知错误")); });
    });
    if (qOne) qOne.addEventListener("click", function () {
      if (!qState.canvases.length) return;
      var i = qState.sel;
      bytesOf(qState.canvases[i]).then(function (b) {
        download(new Blob([b], { type: "image/png" }), K.fileName(qState.cards[i], i));
        qSay("已导出第 " + (i + 1) + " 张：" + K.fileName(qState.cards[i], i));
      }, function (e) { qSay("导出失败：" + (e && e.message ? e.message : "未知错误")); });
    });
    if (qOpen) qOpen.addEventListener("click", function () {
      try {
        localStorage.setItem(APP_KEY, qSrc.value);
        localStorage.setItem(SETTINGS_KEY, JSON.stringify({ sign: qSign.value.trim(), series: qSeries.value.trim(), foot: FOOT }));
      } catch (e) {}
    });
    // 初始载入：若 URL 带 ?preset=，直接载入对应示例
    try {
      var preset = new URLSearchParams(window.location.search).get("preset");
      if (preset && window.CARD_SAMPLES[preset]) {
        qSrc.value = window.CARD_SAMPLES[preset];
        var pbtn = $(".q-seg .seg-btn[data-qpreset='" + preset + "']", document);
        if (pbtn && qControl) qControl.select(pbtn, false);
      }
    } catch (e) {}
  }

  /* ---------- 项目雷达 ---------- */
  function fmtStars(n) {
    if (n >= 1000) return (n / 1000).toFixed(n >= 100000 ? 1 : 1).replace(/\.0$/, "") + "k";
    return String(n);
  }
  var STATUS_COLOR = { "实测通过": "#ff7659", "实测受限": "#e3b341", "源码或文档可见": "#8e8e98" };
  function initRadar() {
    var data = window.BENTO_RESEARCH;
    if (!data) return;
    var statsEl = document.getElementById("radar-stats");
    if (statsEl) {
      var s = data.stats;
      statsEl.innerHTML =
        '<div class="stat-tile"><span class="stat-value">' + s.projects + '</span><span class="stat-label">个直接相关仓库，逐个核验评分、许可与最新提交</span></div>' +
        '<div class="stat-tile go"><span class="stat-value">' + s.testedTop3 + ' / 3</span><span class="stat-label">Top 3 本机实测通过；1 个实测受限</span></div>' +
        '<div class="stat-tile hot"><span class="stat-value">' + s.topScore + '</span><span class="stat-label">最高分：XHS-TextCard（实测通过，MIT）</span></div>' +
        '<div class="stat-tile"><span class="stat-value">' + s.designRefs + '</span><span class="stat-label">个 GitHub 设计 / 组件 / 动效参考，见参考库</span></div>';
    }

    var scatter = document.getElementById("scatter");
    if (scatter) {
      var xMin = 50, xMax = 86, yMin = 1.8, yMax = 5.2;
      var yTicks = [{ v: 100, l: "100" }, { v: 1000, l: "1k" }, { v: 10000, l: "10k" }, { v: 100000, l: "100k" }];
      var yAxis = $(".scatter-y");
      if (yAxis) {
        yAxis.innerHTML = "";
        yTicks.forEach(function (t) {
          var span = document.createElement("span");
          span.textContent = t.l;
          span.style.bottom = ((Math.log(t.v) / Math.LN10 - yMin) / (yMax - yMin) * 100).toFixed(2) + "%";
          yAxis.appendChild(span);
        });
      }
      var xAxis = $(".scatter-x");
      if (xAxis) {
        var ticks = [51, 60, 70, 80, 85];
        xAxis.innerHTML = "";
        ticks.forEach(function (v, i) {
          var span = document.createElement("span");
          span.textContent = v + (i === 0 || i === ticks.length - 1 ? " 分" : "");
          var pct = (v - xMin) / (xMax - xMin) * 100;
          span.style.left = pct + "%";
          if (i === 0) span.style.transform = "translateX(0)";
          else if (i === ticks.length - 1) span.style.transform = "translateX(-100%)";
          xAxis.appendChild(span);
        });
      }
      scatter.innerHTML = "";
      data.projects.forEach(function (p) {
        var log = Math.log(Math.max(p.stars, 10)) / Math.LN10;
        var x = (p.score - xMin) / (xMax - xMin) * 100;
        var y = (log - yMin) / (yMax - yMin) * 100;
        var size = 13 + (log - yMin) / (yMax - yMin) * 21;
        var a = document.createElement("a");
        a.className = "bubble" + (x < 22 ? " tip-left" : x > 76 ? " tip-right" : "") + (x > 72 ? " label-left" : "");
        a.href = p.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.style.setProperty("--x", x.toFixed(2) + "%");
        a.style.setProperty("--y", y.toFixed(2) + "%");
        a.style.setProperty("--s", size.toFixed(1) + "px");
        a.style.setProperty("--c", STATUS_COLOR[p.status] || "#8e8e98");
        a.setAttribute("aria-label", "仓库 " + p.full + "：" + p.score + " 分，" + p.stars + " stars，" + p.status + "。点击跳转 GitHub。");
        var tip = document.createElement("span");
        tip.className = "bubble-tooltip";
        tip.innerHTML = "<strong>" + p.full + "</strong><span>" + p.score + " 分 · ★ " + p.stars.toLocaleString("en-US") + " · " + p.status + "</span>";
        a.appendChild(tip);
        if (p.rank <= 3) {
          var lab = document.createElement("span");
          lab.className = "bubble-label";
          lab.textContent = p.name;
          a.appendChild(lab);
        }
        scatter.appendChild(a);
      });
    }

    var top3El = document.getElementById("top3-list");
    if (top3El) {
      top3El.innerHTML = data.top3.map(function (t, i) {
        var p = data.projects.filter(function (x) { return x.full === t.full; })[0] || { stars: "", license: "", score: "", name: t.full.split("/").pop() };
        var ok = t.status === "实测通过";
        return '<li class="top3-item">' +
          '<div class="t3-top"><a class="t3-name" href="' + t.url + '" target="_blank" rel="noopener noreferrer">' + (i + 1) + ". " + t.full + '</a><span class="t3-status ' + (ok ? "ok" : "warn") + '">' + t.status + '</span></div>' +
          '<p class="t3-detail">' + t.detail + '</p>' +
          '<p class="t3-meta"><span>★ ' + Number(p.stars).toLocaleString("en-US") + ' · ' + p.license + '</span><span>' + p.score + ' 分</span></p>' +
          '</li>';
      }).join("");
    }

    var portEl = document.getElementById("port-grid");
    if (portEl) {
      portEl.innerHTML = data.port.map(function (x, i) {
        return '<article class="port-card">' +
          '<span class="port-no mono">0' + (i + 1) + ' / 已移植</span>' +
          '<h3>' + x.title + '</h3>' +
          '<p class="port-row"><b>来自</b>' + x.from + '</p>' +
          '<p class="port-row"><b>本站实现</b>' + x.to + '</p>' +
          '<p class="port-done">✓ ' + x.evidence + '</p>' +
          '</article>';
      }).join("");
    }
  }

  /* ---------- 启动：等字体就绪再绘制，3 秒超时降级 ---------- */
  var started = false;
  function start() {
    if (started || !K) return;
    started = true;
    renderWall();
    renderTemplate("flow", false);
    qRender();
    if (tplControl) tplControl.move();
    initRadar();
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(start);
    setTimeout(start, 3000);
  } else {
    start();
  }
})();
