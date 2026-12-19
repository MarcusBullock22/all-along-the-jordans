// Draw on a low-resolution grid. Scanline fills preserve hard edges on diagonal feathers and blades.
const ink = "#130e24",
  ivory = "#fff5ce",
  gold = "#ffb72e",
  iron = "#626487",
  silver = "#b9d5ee";
function poly(color, ...v) {
  const ys = v.filter((_, i) => i % 2);
  for (let y = Math.min(...ys); y < Math.max(...ys); y++) {
    const hits = [];
    for (let i = 0; i < v.length; i += 2) {
      const j = (i + 2) % v.length,
        a = v[i + 1],
        b = v[j + 1];
      if (a > y !== b > y)
        hits.push(Math.round(v[i] + ((v[j] - v[i]) * (y - a)) / (b - a)));
    }
    hits.sort((a, b) => a - b);
    for (let i = 0; i < hits.length; i += 2)
      rect(hits[i], y, hits[i + 1] - hits[i], 1, color);
  }
}
function part(x, y, draw, flip = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip, 1);
  draw();
  ctx.restore();
}
function both(draw) {
  for (const d of [-1, 1]) part(0, 0, () => draw(d), d);
}
function gem(x, y, w, h, base, shine) {
  oval(x, y, w, h, ink);
  oval(x, y, w - 1, h - 1, base);
  if (shine) oval(x - 1, y - 1, Math.max(1, w - 2), Math.max(1, h - 2), shine);
}
