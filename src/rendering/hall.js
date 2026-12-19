// The camera and actors use the same floor coordinates, even during a dolly.
const easeHall = (n) => {
  const a = Math.max(0, Math.min(n, 1));
  return a * a * (3 - 2 * a);
};
function throne(seated) {
  const c = pen;
  c.save();
  c.translate(275, 274);
  c.scale(2, 2);
  function slab(x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
  for (let i = 0; i < 3; i++) {
    const w = 48 - i * 6;
    slab(-w, 6 - i * 5, w * 2, 5, "#16142c");
    slab(-w, 6 - i * 5, w * 2, 1, "#917096");
    slab(-21, 6 - i * 5, 42, 5, "#952345");
  }
  slab(-26, -66, 52, 62, "#100d22");
  slab(-21, -68, 42, 61, "#bf8249");
  slab(-19, -66, 38, 57, "#501434");
  for (let i = 0; i < 17; i++) {
    slab(-20 + i, -68 - i, 40 - i * 2, 2, "#c99355");
    slab(-17 + i, -66 - i, 34 - i * 2, 2, "#5f173e");
  }
  for (const d of [-1, 1]) {
    const x = d * 24;
    slab(x - 3, -74, 7, 70, "#241933");
    slab(x - 2, -74, 2, 70, "#edb962");
    for (let i = 0; i < 5; i++)
      slab(x - i, -84 + i * 2, i * 2 + 1, 2, "#df9859");
    slab(x - 5, -26, 11, 21, "#191728");
    slab(x - 6, -27, 13, 3, "#eeab58");
    slab(x - 2, -22, 3, 15, "#825237");
  }
  slab(-18, -18, 36, 5, "#c02e53");
  for (let i = -5; i <= 5; i++) {
    const w = 5 - Math.abs(i);
    slab(-w, i - 73, w * 2 + 1, 1, i < 0 ? "#c9ffff" : "#27aae2");
  }
  if (seated) {
    // Helmet and cuirass above bent, armoured knees.
    c.drawImage(actors.hood, -22, -57, 44, 41);
    for (const d of [-1, 1]) {
      let x = d * 9;
      slab(x - 5, -20, 11, 17, "#0b0c18");
      slab(x - 5, -20, 11, 3, "#84859e");
      slab(x - 4, -16, 8, 2, "#344262");
      slab(x - 5, -6, 11, 2, "#6d758f");
      slab(x - 6, -4, 13, 3, "#11101a");
      slab(x - 6, -2, 13, 1, "#b13953");
    }
  }
  c.restore();
}
function hallGuy(x, y, shades) {
  const c = pen,
    s = actors.guy;
  c.save();
  c.translate(Math.round(x), Math.round(y));
  c.scale(3, 3);
  c.drawImage(s, -13, -53);
  if (shades) {
    c.fillStyle = "#070b19";
    c.fillRect(-6, -44, 14, 3);
    c.fillStyle = "#94ffff";
    c.fillRect(-5, -44, 3, 1);
    c.fillRect(2, -44, 3, 1);
  }
  c.restore();
}
function renderHall({ ms, entry = -1, battle = false, progress = 1, spell }) {
  const c = pen,
    rising = entry === 5 || spell === "lord";
  const rise = rising ? easeHall(ms / 1400) : 1;
  const seated =
    entry >= 0 ? entry < 5 || rise < 0.1 : spell === "lord" && rise < 0.1;
  const sprint = Math.sin(Math.PI * Math.min(1, progress * 2));
  const counter =
    battle && state.retaliates
      ? Math.sin(Math.PI * Math.max(0, Math.min(1, progress * 2 - 1)))
      : 0;
  const strike = battle && (move === 0 || move === 2) ? sprint : 0;
  const focus = entry === 3 || entry === 4;
  const zoom = focus ? 1.24 : 1 + 0.095 * strike + 0.07 * counter;
  const camera = entry === 4 ? 215 : 275 + strike * 22 - counter * 16;
  c.save();
  c.imageSmoothingEnabled = false;
  c.translate(275, 200);
  c.scale(zoom, zoom);
  c.translate(-camera, -200);
  drawCastle(c);
  throne(seated);
  const x = 102 + strike * 196;
  const y = 337;
  const lx = 275 + rise * 167 - counter * 131,
    ly = 273 + rise * 64 - 46 * Math.sin(Math.PI * rise);
  function shadow(x, y, r) {
    c.fillStyle = "#09081988";
    c.beginPath();
    c.ellipse(x, y, r, 8, 0, 0, 7);
    c.fill();
  }
  shadow(x, y, 45);
  if (!seated) {
    shadow(lx, 273 + rise * 64, 52);
    const size = 2.4 + rise * 0.85;
    c.drawImage(
      actors.lord,
      Math.round(lx - 51 * size),
      Math.round(ly - 53 * size),
      Math.round(68 * size),
      Math.round(53 * size),
    );
  }
  hallGuy(
    x,
    y,
    state.shades ||
      (spell === "hero" && ms > 2200) ||
      ["aura", "final", "impact"].includes(spell),
  );
  if (spell || state.charging) spellFX(c, spell || "aura", ms);
  if (battle && progress < 1) moveFX(c, move, progress, x);
  c.restore();
}
