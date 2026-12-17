/* 便当格 · 研究档案与设计参考库渲染（数据来自 data/research.js） */
(function () {
  "use strict";
  var D = window.BENTO_RESEARCH;
  if (!D) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function mark(s) {
    return esc(s)
      .replace(/（推断）/g, ' <span class="tag infer">推断</span>')
      .replace(/（建议值）/g, ' <span class="tag sug">建议值</span>');
  }
  function fmt(n) { return Number(n || 0).toLocaleString("en-US"); }
  function fmtStars(n) {
    n = Number(n || 0);
    if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "k";
    return String(n);
  }
  var STATUS_CLASS = { "实测通过": "st-ok", "实测受限": "st-warn", "源码或文档可见": "st-code" };
  var STATUS_TAG = { "实测通过": "ok", "实测受限": "warn", "源码或文档可见": "code" };
  var CAT_COLOR = { "设计系统": "#d9472b", "组件与无障碍": "#5f7c39", "动效与交互": "#c8911a", "卡片与出图": "#3b5f86" };

  /* ================= 研究档案 ================= */
  function initResearch() {
    var R = D.report;

    var verdict = $("#brief-verdict");
    if (verdict) {
      verdict.innerHTML =
        '<div class="verdict-main">' +
          '<p class="eyebrow">结论 · 推断</p>' +
          '<h3>值得做一次 7 天验证，<br>但不卖生成器本身。</h3>' +
          '<p>' + esc(R.verdict) + '</p>' +
          '<p>' + esc(R.rewrite) + '</p>' +
          '<a class="btn btn-light btn-sm" href="app.html">试用免费生成器 →</a>' +
        '</div>' +
        '<div class="verdict-side">' +
          '<h4><i></i>付费卖什么（待做）</h4>' +
          '<ul class="tick-list">' +
            '<li>成套 Figma 源文件：7 种页型 × 3 套配色，文字图层可批量替换</li>' +
            '<li>配色、字体、字号规范 1 页，换字不跑版</li>' +
            '<li>HMI / 交互设计垂直示例，全部自写</li>' +
            '<li>清晰的商用授权、季度上新与售后边界</li>' +
          '</ul>' +
          '<div class="verdict-side-sep"></div>' +
          '<h4 class="no"><i></i>不做什么</h4>' +
          '<ul class="tick-list no">' +
            '<li>不卖生成器本身，不做 AI 自动写文案</li>' +
            '<li>不做账号、云端存储、付款与自动发布</li>' +
            '<li>不抓取、不搬运、不仿照别人的模板外观</li>' +
          '</ul>' +
        '</div>';
    }

    var qa = $("#brief-qa");
    if (qa) {
      qa.innerHTML = R.expert.map(function (x, i) {
        return '<article class="qa-card"><h3 class="qa-q"><span class="mono">0' + (i + 1) + '</span>' + esc(x.q) + '</h3><p class="qa-a">' + mark(x.a) + '</p></article>';
      }).join("");
    }

    var aud = $("#brief-aud");
    if (aud) {
      aud.innerHTML = R.audience.map(function (x) {
        return '<article class="aud-card">' +
          '<h3 class="aud-who">' + esc(x.who) + '</h3>' +
          '<span class="aud-freq">' + esc(x.freq) + '</span>' +
          '<p class="aud-row"><b>排版痛点</b>' + esc(x.pain) + '</p>' +
          '<p class="aud-row"><b>付费触发点</b>' + esc(x.trigger) + '</p>' +
          '<p class="aud-row"><b>付费意愿</b>' + mark(x.pay) + '</p>' +
          '</article>';
      }).join("");
    }

    var mvp = $("#brief-mvp");
    if (mvp) {
      mvp.innerHTML =
        '<div class="verdict-grid brief-mvp">' +
          '<div class="verdict-side"><h4><i></i>MVP：做这些</h4><ul class="tick-list">' + R.mvpIn.map(function (x) { return "<li>" + mark(x) + "</li>"; }).join("") + '</ul></div>' +
          '<div class="verdict-side"><h4 class="no"><i></i>不做清单</h4><ul class="tick-list no">' + R.mvpOut.map(function (x) { return "<li>" + mark(x) + "</li>"; }).join("") + '</ul></div>' +
        '</div>';
    }

    var related = $("#brief-related");
    if (related) {
      related.innerHTML = R.related.map(function (x) {
        return '<li><b>' + esc(x.name) + '</b>' + esc(x.relation) + ' · ' + esc(x.how) + '</li>';
      }).join("");
    }

    var pricing = $("#pricing-grid");
    if (pricing) {
      pricing.innerHTML = R.pricing.map(function (x, i) {
        var m = x.price.match(/^([+＋]?\d+(?:\.\d+)?)\s*(.*)$/) || [null, x.price, ""];
        var rest = m[2].replace(/（建议值）/g, " · 建议值");
        return '<article class="price-card' + (i === 1 ? " featured" : "") + '">' +
          '<p class="price-tier">' + esc(x.tier) + (i === 1 ? " · 主推" : "") + '</p>' +
          '<p class="price-num">' + esc(m[1]) + '<small>' + esc(rest) + '</small></p>' +
          '<p class="price-inc">' + esc(x.includes) + '</p>' +
          '<p class="price-lic">授权：' + esc(x.license) + '</p>' +
          '</article>';
      }).join("");
    }
    var after = $("#after-list");
    if (after) {
      after.innerHTML = R.afterSales.map(function (x, i) {
        return '<div class="note-item"><b>' + String(i + 1).padStart(2, "0") + '</b><span>' + mark(x) + '</span></div>';
      }).join("");
    }

    var timeline = $("#timeline7");
    if (timeline) {
      timeline.innerHTML = R.plan.map(function (x) {
        return '<article class="day-card"><span class="day-chip">' + esc(x.day) + '</span><p class="day-do">' + esc(x.do) + '</p><p class="day-out"><b>产出 / 检查</b>' + esc(x.out) + '</p></article>';
      }).join("");
    }
    var band = $("#band");
    if (band) {
      var order = [
        { cls: "b-stop", label: "止损", x: R.lines[2] },
        { cls: "b-watch", label: "观察", x: R.lines[1] },
        { cls: "b-go", label: "成功", x: R.lines[0] }
      ];
      band.innerHTML = order.map(function (o) {
        return '<div class="' + o.cls + '"><span>' + o.label + '</span><b>' + esc(o.x.rule) + '</b></div>';
      }).join("");
    }

    var go = $("#go-offer");
    if (go) {
      go.innerHTML =
        '<article class="info-card"><h3><span>01</span>3 条标题草稿</h3><ol>' + R.titles.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ol></article>' +
        '<article class="info-card"><h3><span>02</span>展示图结构</h3><ul>' + R.showcase.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ul></article>' +
        '<article class="info-card warm"><h3><span>03</span>上架风险</h3><ul>' + R.listingRisks.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ul></article>';
    }
    var salary = $("#salary-grid");
    if (salary) {
      salary.innerHTML = R.salary.map(function (x) {
        return '<article class="salary-card"><p class="salary-band"><small>年薪档</small>' + esc(x.band) + '</p>' +
          '<p class="salary-row"><b>AI 思维</b>' + esc(x.ai) + '</p>' +
          '<p class="salary-row"><b>评估闭环</b>' + esc(x.loop) + '</p>' +
          '<p class="salary-row"><b>对抗检查</b>' + esc(x.check) + '</p>' +
          '<p class="salary-row"><b>目标函数</b>' + esc(x.goal) + '</p></article>';
      }).join("");
    }

    /* 项目雷达 */
    var grid = $("#project-grid");
    if (grid) {
      grid.innerHTML = D.projects.map(function (p) {
        var st = STATUS_CLASS[p.status] || "st-code";
        var bars = [
          ["业务", p.breakdown.fit, 40, "#d9472b"],
          ["协同", p.breakdown.col, 30, "#c8911a"],
          ["运行", p.breakdown.run, 20, "#5f7c39"],
          ["维护", p.breakdown.mt, 10, "#4b4b52"]
        ].map(function (b) {
          return '<div class="proj-bar" style="--v:' + Math.round(b[1] / b[2] * 100) + '%;--c:' + b[3] + '"><i></i><span>' + b[0] + ' ' + b[1] + '/' + b[2] + '</span></div>';
        }).join("");
        return '<article class="proj-card' + (p.rank <= 3 ? " top" : "") + '" data-status="' + esc(p.status) + '">' +
          '<div class="proj-score"><b>' + p.score + '</b><span>/ 100 分</span></div>' +
          '<div class="proj-body">' +
            '<div class="proj-top"><a class="proj-name" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">' + esc(p.full) + ' ↗</a><span class="proj-badges"><span class="status-pill ' + st + '">' + esc(p.status) + '</span></span></div>' +
            '<p class="proj-mech">' + esc(p.mechanism) + '</p>' +
            '<p class="proj-note">' + esc(p.note) + '</p>' +
            '<div class="proj-bars" aria-label="评分拆分">' + bars + '</div>' +
            '<div class="proj-meta"><span>★ ' + fmt(p.stars) + '</span><span>许可 ' + esc(p.license) + '</span><span>#' + p.rank + '</span></div>' +
          '</div>' +
          '</article>';
      }).join("");
      var pcount = $("#project-count");
      $$("#project-filters .filter-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var val = btn.getAttribute("data-pfilter");
          $$("#project-filters .filter-btn").forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
          var shown = 0;
          $$(".proj-card", grid).forEach(function (card) {
            var show = val === "全部" || card.getAttribute("data-status") === val;
            card.hidden = !show;
            if (show) shown++;
          });
          if (pcount) pcount.innerHTML = "显示 <b>" + shown + "</b> / " + D.projects.length + " 个";
        });
      });
    }

    var top3 = $("#top3-detail");
    if (top3) {
      top3.innerHTML = '<ul class="kv-list">' + D.top3.map(function (t) {
        return '<li><b>' + esc(t.full) + '<br><span class="status-pill ' + (STATUS_CLASS[t.status] || "st-code") + '">' + esc(t.status) + '</span></b>' +
          '<div><span>' + esc(t.detail) + '</span>' + (t.command ? '<code class="cmd">' + esc(t.command) + '</code>' : '') + '</div></li>';
      }).join("") + '</ul>';
    }
    var excluded = $("#excluded-list");
    if (excluded) {
      excluded.innerHTML = '<ul class="kv-list">' + D.excluded.map(function (x) {
        return '<li><b>' + esc(x.name) + '</b><span>' + esc(x.reason) + '</span></li>';
      }).join("") + '</ul>';
    }

    var port3 = $("#port3");
    if (port3) {
      port3.innerHTML = D.port.map(function (x, i) {
        return '<article class="port3-card"><span class="port3-no">0' + (i + 1) + ' / 已移植</span><h3>' + esc(x.title) + '</h3>' +
          '<p class="port3-flow"><span><b>来自</b>' + esc(x.from) + '</span><span><b>本站实现</b>' + esc(x.to) + '</span></p>' +
          '<p class="port3-done">✓ ' + esc(x.evidence) + '</p></article>';
      }).join("");
    }

    var scale = $("#scale-grid");
    if (scale) {
      scale.innerHTML = R.scale.map(function (x) {
        return '<article class="scale-card"><div class="scale-top"><h3 class="scale-trigger">' + esc(x.trigger) + '</h3><span class="sev" data-level="' + x.levelN + '" title="严重度：' + esc(x.level) + '"><i></i><i></i><i></i></span></div>' +
          '<p class="scale-problem">' + esc(x.problem) + '</p><p class="scale-foot">严重度：' + esc(x.level) + '</p></article>';
      }).join("");
    }

    var riskGrid = $("#risk-grid");
    if (riskGrid) {
      riskGrid.innerHTML = R.risks.map(function (x) {
        var lv = x.level === "高" ? "high" : x.level === "中" ? "mid" : "low";
        return '<article class="risk-card" data-level="' + esc(x.level) + '">' +
          '<span class="risk-no">' + String(x.no).padStart(2, "0") + '</span>' +
          '<div class="risk-main"><div class="risk-head"><h3 class="risk-title">' + esc(x.name) + '</h3><span class="risk-lv ' + lv + '">' + esc(x.level) + '</span></div>' +
          '<p class="risk-row"><b>依据</b>' + esc(x.basis) + '</p>' +
          '<p class="risk-row"><b>怎么防</b>' + esc(x.defense) + '</p>' +
          '<p class="risk-hmi">对照 HMI 主线：' + esc(x.hmi) + '</p></div></article>';
      }).join("");
      var rcount = $("#risk-count");
      $$("#risk-filters .filter-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var val = btn.getAttribute("data-rfilter");
          $$("#risk-filters .filter-btn").forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
          var shown = 0;
          $$(".risk-card", riskGrid).forEach(function (card) {
            var show = val === "全部" || card.getAttribute("data-level") === val;
            card.hidden = !show;
            if (show) shown++;
          });
          if (rcount) rcount.innerHTML = "显示 <b>" + shown + "</b> / " + R.risks.length + " 项";
        });
      });
    }

    var models = $("#model-grid");
    if (models) {
      models.innerHTML = R.models.map(function (x) {
        return '<li class="model-card"><b>' + esc(x.name) + '</b><span>' + esc(x.use) + '</span></li>';
      }).join("");
    }
    var extra = $("#model-extra");
    if (extra) {
      extra.innerHTML = R.extraModels.map(function (x) {
        return '<li class="model-card extra"><b>' + esc(x.name) + '</b><span>' + esc(x.use) + '</span></li>';
      }).join("");
    }

    var rounds = $("#rounds");
    if (rounds) {
      rounds.innerHTML = R.rounds.map(function (r) {
        return '<article class="round-card"><div class="round-tag">' + esc(r.round) + '</div><div class="round-body">' +
          '<p class="round-time">' + esc(r.at) + '（上海时间）</p>' +
          '<h3 class="round-problem">' + esc(r.problem) + '</h3>' +
          '<p class="round-row"><b>发现</b>' + esc(r.found) + '</p>' +
          '<p class="round-row"><b>改动</b>' + esc(r.fix) + '</p>' +
          '<p class="round-row"><b>验证</b>' + esc(r.verify) + '</p></div></article>';
      }).join("");
    }
    var trials = $("#trials");
    if (trials) {
      trials.innerHTML = R.trials.map(function (t) {
        return '<article class="trial-card"><p class="trial-label">' + esc(t.label) + '</p><p class="trial-value">' + esc(t.value) + '</p>' +
          (t.file ? '<a href="' + esc(t.file) + '">' + esc(t.file) + '</a>' : '') + '</article>';
      }).join("");
    }
    var gap = $("#verify-gap");
    if (gap) {
      gap.innerHTML = '<b>证据缺口：</b>' + esc(R.afterSales[R.afterSales.length - 1].replace(/^证据缺口：/, "")) +
        ' 价值和效果的验证还没有：没有发布、没有成交，所有价格和阈值都是建议值。浏览器只测了 Chromium；卡片中文字体取决于你电脑上装的字体。';
    }
  }

  /* ================= 设计参考库 ================= */
  function initReferences() {
    var globalGrid = $("#global-grid");
    if (globalGrid) {
      globalGrid.innerHTML = D.globals.map(function (g, i) {
        var host = g.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
        return '<a class="global-card g-' + esc(g.accent) + '" href="' + esc(g.url) + '" target="_blank" rel="noopener noreferrer">' +
          '<div class="global-top"><span>0' + (i + 1) + ' / 09</span><span class="global-tag">' + esc(g.tag) + '</span></div>' +
          '<h3>' + esc(g.name) + '</h3><p>' + esc(g.use) + '</p><span class="global-link">访问 ' + esc(host) + ' ↗</span></a>';
      }).join("");
    }

    var top = $("#ref-top");
    if (top) {
      var sorted = D.refs.slice().sort(function (a, b) { return b.stars - a.stars; }).slice(0, 10);
      var max = sorted[0] ? sorted[0].stars : 1;
      top.innerHTML = sorted.map(function (r) {
        return '<div class="stars-row"><span class="stars-name" title="' + esc(r.full) + '">' + esc(r.full) + '</span>' +
          '<span class="stars-track"><i style="--w:' + Math.max(4, Math.round(r.stars / max * 100)) + '%;--c:' + (CAT_COLOR[r.cat] || "#d9472b") + '"></i></span>' +
          '<span class="stars-val">' + fmtStars(r.stars) + '</span></div>';
      }).join("");
    }

    var grid = $("#ref-grid");
    if (!grid) return;
    var count = $("#ref-count");
    var search = $("#ref-search");
    var state = { cat: "全部", q: "" };

    function card(r) {
      var color = CAT_COLOR[r.cat] || "#d9472b";
      return '<article class="ref-card">' +
        '<div class="ref-top"><span class="ref-cat"><i style="--c:' + color + '"></i>' + esc(r.cat) + '</span>' +
        '<span class="ref-top-right"><span class="ref-license">' + esc(r.license) + '</span><span class="ref-rank">' + esc(r.cat) + ' #' + r.rank + '</span></span></div>' +
        '<div class="ref-title"><a href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer">' + esc(r.full) + ' ↗</a><span>' + esc(r.lang) + '</span></div>' +
        '<p class="ref-desc">' + esc(r.desc || "—") + '</p>' +
        '<div class="ref-use" style="--c:' + color + '"><b>借了什么</b>' + esc(r.use) + '</div>' +
        '<div class="ref-meta"><span><b>★ ' + fmtStars(r.stars) + '</b> stars</span><span>' + fmtStars(r.forks) + ' forks</span><span>最近推送 ' + esc(r.pushed) + '</span></div>' +
        '</article>';
    }
    function render() {
      var q = state.q.trim().toLowerCase();
      var list = D.refs.filter(function (r) {
        if (state.cat !== "全部" && r.cat !== state.cat) return false;
        if (!q) return true;
        return (r.full + " " + r.desc + " " + r.use + " " + r.license + " " + r.lang).toLowerCase().indexOf(q) !== -1;
      });
      grid.innerHTML = list.length ? list.map(card).join("") : '<p class="empty-state">没有匹配的参考。试试清空搜索，或切回「全部 50」。</p>';
      if (count) count.innerHTML = "显示 <b>" + list.length + "</b> / " + D.refs.length + " 个参考";
    }
    $$("#ref-filters .filter-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.cat = btn.getAttribute("data-rf");
        $$("#ref-filters .filter-btn").forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
        render();
      });
    });
    if (search) {
      search.addEventListener("input", function () { state.q = search.value; render(); });
    }
    render();
  }

  if ($("#brief-verdict")) initResearch();
  if ($("#global-grid") || $("#ref-grid")) initReferences();
})();
