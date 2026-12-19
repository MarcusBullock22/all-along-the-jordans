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
