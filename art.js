const canvas = document.querySelector("canvas"),
  ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;
const pictures = [
  "lossless_293_429x337",
  "lossless_271_57x51",
  "lossless_306_221x229",
  "lossless_286_55x53",
].map((name) => {
  const image = new Image();
  image.src = name + ".png";
  return image;
});
function rect(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), w, h);
}
// Integer scanlines keep silhouettes crisp at non-native display sizes.
function oval(x, y, w, h, color) {
  for (let i = -h; i <= h; i++) {
    const radius = Math.round(w * Math.sqrt(1 - (i * i) / h / h));
    rect(x - radius, y + i, 2 * radius + 1, 1, color);
  }
}
const palettes = [
  [
    "#483278",
    "#f88073",
    "#ffdb85",
    "#a45479",
    "#633e70",
    "#342b55",
    "#95bb58",
    "#578045",
  ],
  [
    "#112858",
    "#4986b5",
    "#b8fcfa",
    "#537cb0",
    "#354e8a",
    "#172c57",
    "#defbff",
    "#5eb5dd",
  ],
  [
    "#381733",
    "#d34339",
    "#ffab4a",
    "#942f46",
    "#681f3d",
    "#391832",
    "#ff9741",
    "#b03e28",
  ],
  [
    "#160b2c",
    "#81183f",
    "#ff4248",
    "#671b41",
    "#44153c",
    "#24152e",
    "#e65c55",
    "#882247",
  ],
];
function scenery(stage) {
  const p = palettes[stage];
  let seed = 743;
  const rand = (n) => {
    seed = (seed * 16807) % 2147483647;
    return Math.floor((seed / 2147483647) * n);
  };
  const sky = ctx.createLinearGradient(0, 0, 0, 125);
  p.slice(0, 3).forEach((color, i) => sky.addColorStop(i / 2, color));
  rect(0, 0, 384, 180, sky);
  for (let i = 0; i < 110; i++) rect(rand(384), rand(86), 1, 1, "#fff5b899");
  oval(192, 63, 36, 36, "#fff4b733");
  oval(192, 63, 28, 28, "#fff5bb");
  if (stage === 3) oval(197, 59, 26, 26, "#37132e");
  for (let i = 0; i < 44; i++)
    rect(rand(384), 40 + rand(51), 12 + rand(51), 1 + rand(3), "#ffe0bb44");
  for (let layer = 0; layer < 2; layer++) {
    let drift = 0;
    for (let x = 0; x < 384; x++) {
      drift = Math.max(-6, Math.min(6, drift + rand(3) - 1));
      let y = Math.floor(
        79 +
          layer * 22 +
          15 * Math.cos((x - 193) / 23 + layer) +
          9 * Math.sin(x / 10) +
          drift,
      );
      rect(x, y, 1, 150 - y, p[3 + layer]);
      if (stage === 1) rect(x, y, 1, rand(5) + 1, "#c1ecff");
    }
  }
  // Distant fortress on the horizon.
  for (let i = -2; i <= 2; i++) {
    const x = 192 + 13 * i,
      y = 70 + Math.abs(i) * 12;
    rect(x - 5, y, 11, 136 - y, p[5]);
    for (let j = 0; j < 16; j++)
      rect(
        x - 7 + Math.floor(j / 2),
        y - j,
        15 - 2 * Math.floor(j / 2),
        1,
        p[5],
      );
    rect(x, y + 4, 2, 5, p[2]);
    rect(x, y - 22, 1, 10, p[5]);
    rect(x + 1, y - 22, 8, 4, p[2]);
  }
  for (let x = 0; x < 384; x += 4) {
    const height = rand(28) + 16 + Math.floor(Math.abs(x - 192) / 4);
    for (let j = 0; j < height; j++) {
      const r = Math.floor((height - j) / 6 + rand(3));
      rect(x - r, 145 - j, r * 2, 1, p[5]);
    }
  }
  for (const edge of [0, 384]) {
    for (let k = 0; k < 4; k++) {
      const x = edge + (edge ? -1 : 1) * rand(47);
      rect(x - 4, 0, 10, 144, "#211831");
      for (let j = 0; j < 26; j++)
        oval(
          x + rand(77) - 38,
          rand(66) - 15,
          rand(19) + 5,
          rand(14) + 4,
          "#211831",
        );
    }
  }
  rect(0, 143, 384, 37, "#171125");
  for (let y = 146; y < 180; y += 7)
    for (let x = -rand(16); x < 384;) {
      const w = rand(14) + 8;
      rect(x, y, w - 1, 6, ["#36233e", "#49304a", "#2d203b"][rand(3)]);
      rect(x, y, w - 2, 1, "#624057");
      x += w;
    }
  rect(0, 139, 384, 6, p[7]);
  rect(0, 139, 384, 2, p[6]);
  for (let i = 0; i < 420; i++) {
    let x = rand(384),
      h = rand(6);
    rect(x, 140 - h, 2, h, p[6]);
    rect(x, 144, 2, rand(5), p[7]);
    if (i % 12 === 0) rect(x, 134 - h, 2, 2, p[2]);
  }
  return ctx.getImageData(0, 0, 384, 180);
}
const backdrops = palettes.map((_, i) => scenery(i));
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
function paint(s, time, phase, move, won) {
  ctx.putImageData(
    backdrops[s.home || s.trail ? 0 : s.title ? 3 : s.stage],
    0,
    0,
  );
  for (let j = 0; j < 42; j++)
    rect(
      (j * 73 + time / 90) % 384,
      135 - ((j * 37 + time / 45) % 105),
      1,
      2,
      "#ffed9a",
    );
  if (s.walk) return drawWalk(s);
  if (s.title && !s.trail) return storeScene(time, s);
  const attack = phase < 0.56 ? Math.sin((phase * Math.PI) / 0.56) : 0;
  const counter =
    phase > 0.56 && s.enemy && move !== 3
      ? Math.sin(((phase - 0.56) * Math.PI) / 0.44)
      : 0;
  const x = s.shoes
      ? 192
      : Math.round(90 + (move === 0 || move === 2 ? attack * 143 : 0)),
    y = 140 + Math.round(Math.sin(time / 340) * 1.3 - attack * 7);
  oval(s.shoes ? 192 : 90, 141, 27, 4, "#120f26aa");
  if (s.shades && !won) halo(x, 136, time, true, 30);
  if (s.stage === 3 && s.enemy) halo(293, 136, time, false, 39);
  if (s.trail || s.shoes) sprite(s.shoes ? "front" : "angry", x, y, 2);
  else if (s.index < 6) originalActor(6, x, y, time);
  else
    guy(
      x,
      y,
      2,
      attack > 0.2 ? "strike" : counter > 0.3 ? "guard" : "idle",
      s.shades,
    );
  if (s.shoes) {
    ctx.save();
    ctx.translate(x, y - 36);
    ctx.scale(2, 2);
    lenses(0, 0);
    ctx.restore();
  } else if (s.shades && time % 1900 < 300) spark(x + 7, y - 65, 3, "#78ffff");
  if (s.shoes) {
    shoe(x - 12, y - 6, 1);
    shoe(x + 1, y - 6, 1);
  }
  if (s.title || (won && !s.enemy)) {
    if (s.trail) {
      for (let i = 0; i < 8; i++)
        oval(126 + i * 27, 150 + (i % 2) * 8, 7, 3, "#ab664e");
    } else if (!s.shoes) relic(time);
    return;
  }
  if (s.enemy || phase < 0.36) {
    oval(293, 141, 30, 4, "#120f26aa");
    monster(
      s,
      Math.round(293 - counter * 137),
      Math.round(134 + Math.sin(time / 235) * 3 - counter * 9),
      time,
    );
  }
  if (s.charging)
    chargeOrb(
      293,
      Math.round(134 + Math.sin(time / 235) * 3),
      0.86,
      time,
      time ? Math.max(0, Math.min(1, (time - s.chargeStart) / 850)) : 1,
    );
  if (attack > 0.72 && move !== 1)
    ctx.drawImage(pictures[1], move === 3 ? 65 : 235, 76, 48, 44);
  if (counter > 0.76) ctx.drawImage(pictures[1], 108, 88, 36, 32);
}
