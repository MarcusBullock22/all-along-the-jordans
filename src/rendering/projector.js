// XFL stores vector outlines in twips, but instance transforms in stage pixels.
const vectorPaths = new Map();
function project(c, list, tick = 0) {
  for (const [matrix, item] of list) {
    c.save();
    if (matrix) c.transform(...matrix);
    if (typeof item === "number") {
      c.scale(0.05, 0.05);
      if (!vectorPaths.has(item))
        vectorPaths.set(
          item,
          archive.shapes[item].map(([paint, width, path]) => [
            paint,
            width,
            new Path2D(path),
          ]),
        );
      for (const [paint, width, path] of vectorPaths.get(item)) {
        if (width) {
          c.lineJoin = "round";
          c.lineCap = "round";
          c.strokeStyle = paint;
          c.lineWidth = width * 20;
          c.stroke(path);
        } else {
          c.fillStyle = typeof paint === "string" ? paint : gradient(c, paint);
          c.fill(path, "evenodd");
        }
      }
    } else if (typeof item === "string") {
      const [stop, frames] = archive.symbols[item];
      const frame = stop
        ? Math.min(tick, frames.length - 1)
        : tick % frames.length;
      project(c, frames[frame], tick);
    } else if (Array.isArray(item)) project(c, item, tick);
    else if (item.image)
      c.drawImage(
        pictures[
          {
            "Buttons/fist.gif": 2,
            "Buttons/heal_coss.png": 3,
            "Buttons/barrage.png": 1,
          }[item.image] ?? 0
        ],
        0,
        0,
      );
    else if (item.text) {
      c.textAlign = "left";
      c.font = "bold " + item.size + "px Arial";
      c.fillStyle = item.color;
      item.text
        .split("\r")
        .forEach((line, i) =>
          c.fillText(line, 2, item.size * (1 + i * 1.14), item.width),
        );
    }
    c.restore();
  }
}
function gradient(c, [kind, [a, b, d, e, x, y], stops]) {
  const u = 16384 * a,
    v = 16384 * b;
  const g =
    kind === "LinearGradient"
      ? c.createLinearGradient(20 * x - u, 20 * y - v, 20 * x + u, 20 * y + v)
      : c.createRadialGradient(
          20 * x,
          20 * y,
          0,
          20 * x,
          20 * y,
          Math.hypot(u, v) || 1,
        );
  for (const [p, color] of stops) g.addColorStop(p, color);
  return g;
}
// Registration points in the FLA differ from the visual centers of the sprites.
const actorBounds = [
  [57, 152, 0.42],
  [44, 70, 0.76],
  [120, 277, 0.28],
  [60, 153, 0.51],
  [375, 212, 0.39],
  [126, 419, 0.193],
  [94, 277, 0.25],
];
function originalActor(index, x, y, time) {
  const [mid, feet, scale] = actorBounds[index];
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.translate(-mid, -feet);
  project(ctx, [[null, archive.roster[index]]], Math.floor((time * 24) / 1000));
  ctx.restore();
}
