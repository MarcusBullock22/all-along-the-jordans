// Cache the vector-derived Flash grids once, at one canvas pixel per original art cell.
const actors = {};
for (const [name, rows] of Object.entries(flashFrames)) {
  const sheet = document.createElement("canvas");
  sheet.width = rows[0].length;
  sheet.height = rows.length;
  const brush = sheet.getContext("2d");
  rows.forEach((line, y) =>
    [...line].forEach((key, x) => {
      if (key === " ") return;
      brush.fillStyle = flashPalette[key];
      brush.fillRect(x, y, 1, 1);
    }),
  );
  actors[name] = sheet;
}
function sprite(name, x, feet, scale, flip = false) {
  const sheet = actors[name];
  ctx.save();
  ctx.translate(Math.round(x), Math.round(feet));
  if (flip) ctx.scale(-1, 1);
  const w = Math.round(sheet.width * scale),
    h = Math.round(sheet.height * scale);
  ctx.drawImage(sheet, -Math.floor(w / 2), -h, w, h);
  ctx.restore();
}
function lenses(x, y) {
  rect(x - 7, y - 2, 15, 2, ink);
  for (const a of [-6, 1]) {
    rect(x + a, y, 6, 3, ink);
    rect(x + a + 1, y + 3, 4, 1, ink);
    rect(x + a + 1, y, 3, 1, "#39deff");
    rect(x + a + 1, y + 1, 1, 1, ivory);
  }
}
// Keep the 2013 battle stance and reveal the dark lenses only after World Breaker.
function guy(x, y, scale = 2, pose = "idle", glasses = false) {
  const unit = scale * 0.75;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(unit, unit);
  if (pose === "strike") ctx.transform(1, 0, -0.14, 1, 0, 0);
  if (pose === "guard") ctx.translate(0, 1);
  sprite("guy", 0, 0, 1);
  if (!glasses) {
    rect(-4, -44, 8, 3, "#ffda93");
    rect(-3, -44, 5, 1, "#824700");
    rect(0, -43, 2, 2, ink);
    rect(-1, -43, 1, 2, ivory);
  } else lenses(0, -43);
  ctx.restore();
}
