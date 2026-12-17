/* 示例墙：用 card-core.js 现场画 5 张示例卡 */
(function () {
  var K = window.CardCore, wall = document.getElementById("wall"); if (!K || !wall) return;
  function draw() {
    wall.textContent = "";
    var deck = K.parseDeck(window.CARD_SAMPLES.deck);
    deck.cards.forEach(function (c, i) {
      var r = K.renderCanvas(document, c, { index: i, total: deck.cards.length, sign: "@HMI 设计笔记", series: "座舱交互干货" });
      r.canvas.setAttribute("role", "img"); r.canvas.setAttribute("aria-label", K.TYPES[c.type].label + "示例：" + c.title + "。" + c.items.join("；"));
      wall.appendChild(r.canvas);
    });
  }
  if (document.fonts && document.fonts.ready) { var d = false; document.fonts.ready.then(function () { if (!d) { d = true; draw(); } }); setTimeout(function () { if (!d) { d = true; draw(); } }, 3000); } else draw();
})();
