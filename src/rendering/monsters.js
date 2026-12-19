function monster(s, x, y, time) {
  if (s.index < 6) return originalActor(s.index, x, y + 6, time);
  if (s.stage === 3) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(0.86, 0.86);
    if (s.shades) {
      ctx.save();
      ctx.scale(0.88, 0.8);
      eclipseWings(time);
      ctx.restore();
    }
    knight(
      0,
      0,
      s.shades,
      null,
      time,
      s.charging
        ? Math.min(1, time ? Math.max(0, (time - s.chargeStart) / 850) : 1)
        : 0,
    );
    ctx.restore();
    return;
  }
  const [shadow, base, light] = [
    ["#204156", "#34c499", "#95ffe3"],
    ["#233579", "#629fff", "#aaf7ff"],
    ["#862441", "#fa5340", "#ffbd43"],
    ["#681b40", "#c82b49", "#ff7541"],
  ][s.stage];
  if ([1, 8].includes(s.index)) {
    ctx.save();
    ctx.filter = "hue-rotate(" + s.stage * 130 + "deg)";
    ctx.drawImage(pictures[0], x - 32, y - 54, 64, 50);
    ctx.restore();
    return;
  }
  const imp = [3, 6].includes(s.index),
    ink = "#150f28";
  if (imp) {
    for (const d of [-1, 1]) {
      for (let j = 0; j < 28; j++) {
        const a = x + d * (20 + j);
        rect(
          a,
          y - 44 - j,
          2,
          35 - Math.floor(j * 0.55) + Math.round(5 * Math.sin(j * 0.4)),
          ink,
        );
        rect(a, y - 41 - j, 2, 22 - Math.floor(j * 0.5), shadow);
      }
      for (let j = 0; j < 25; j++) {
        const r = Math.floor((26 - j) / 3);
        rect(x + d * (14 + j * 0.55) - r, y - 50 - j, 2 * r + 2, 2, ink);
        rect(
          x + d * (14 + j * 0.55) - r + 2,
          y - 50 - j,
          Math.max(0, 2 * r - 2),
          1,
          "#ffdb95",
        );
      }
    }
  }
  const cy = y - (imp ? 34 : 21);
  oval(x, cy, 29, 25, ink);
  oval(x, cy, 26, 23, shadow);
  oval(x - 2, cy - 4, 23, 18, base);
  oval(x - 11, cy - 15, 6, 3, light);
  oval(x, cy - 18, 2, 1, light);
  for (const d of [-1, 1]) {
    oval(x + d * 18, y - 5, 11, 6, ink);
    oval(x + d * 18, y - 6, 9, 4, base);
    oval(x + d * 11, cy, 7, 7, ink);
    rect(x + d * 11 - 4, cy - 1, 5, 5, "#fff6b7");
    for (let j = 0; j < 12; j++)
      rect(x + d * (4 + j), cy - 5 - Math.floor(j / 2), 3, 4, ink);
  }
  rect(x - 10, cy + 9, 20, 5, ink);
  rect(x - 8, cy + 9, 4, 4, "white");
  rect(x + 5, cy + 9, 4, 4, "white");
}
