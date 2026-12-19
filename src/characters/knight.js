// The original blue blade gives way to the enchanted greatsword during the charge.
function knight(x, y, enraged, stride = null, t = 0, cast = 0) {
  ctx.save();
  ctx.translate(x, y);
  if (!enraged && cast === 0) {
    ctx.drawImage(actors.lord, -102, -100, 136, 106);
  } else {
    // Keep the cloak and gauntlet, replacing only the blade portion of the Flash symbol.
    ctx.drawImage(actors.lord, 41, 0, 27, 53, -20, -100, 54, 106);
    part(-28, -27, () => greatsword(cast, t, enraged));
  }
  ctx.restore();
}
function shoe(x, y, scale) {
  const rows = [
    "kkkkkk",
    "krrrrk",
    "krwwrrk",
    "krrrwwrk",
    "krkkrrwwkkk",
    "krrrkkkkrrrk",
    "kwwwwwwwwwwk",
    " kkkkkkkkkk",
  ];
  const colors = { r: "#f51e37", w: "#fff0cc", k: "#190f20" };
  rows.forEach((line, j) =>
    [...line].forEach((pixel, i) => {
      if (colors[pixel])
        rect(x + i * scale, y + j * scale, scale, scale, colors[pixel]);
    }),
  );
}
function relic(time) {
  const y = Math.round(86 + Math.sin(time / 350) * 3);
  oval(192, 141, 28, 3, "#190f28");
  oval(192, y + 14, 36, 36, "#ffb93b33");
  shoe(166, y - 7, 3);
  shoe(183, y + 5, 3);
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3 + time / 2200;
    const x = 192 + 39 * Math.cos(a),
      v = y + 10 + 32 * Math.sin(a);
    rect(x - 2, v, 5, 1, "#ffdd85");
    rect(x, v - 2, 1, 5, "#fff6ba");
  }
}
