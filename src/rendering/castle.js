// Paint once at half resolution so the masonry and moon share the sprites' pixel grid.
function buildCastle() {
  const layer = document.createElement("canvas");
  layer.width = 275;
  layer.height = 200;
  const c = layer.getContext("2d");
  const box = (x, y, w, h, color) => {
    c.fillStyle = color;
    c.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const sky = c.createLinearGradient(0, 0, 0, 125);
  sky.addColorStop(0, "#121333");
  sky.addColorStop(0.6, "#694487");
  sky.addColorStop(1, "#ed7282");
  box(0, 0, 275, 200, sky);
  for (let i = 0; i < 100; i++)
    box((i * 53) % 275, (i * i * 7) % 90, 1, 1, "#eee2ff");
  const glow = c.createRadialGradient(137, 51, 15, 137, 51, 58);
  glow.addColorStop(0, "#ffab9399");
  glow.addColorStop(1, "#ff819000");
  box(75, 0, 124, 110, glow);
  for (let y = -21; y <= 21; y++) {
    const r = Math.round(Math.sqrt(455 - y * y));
    box(137 - r, 51 + y, 2 * r + 1, 1, y < 6 ? "#fff1d0" : "#ffd2b4");
  }
  for (let i = 0; i < 25; i++)
    box(
      (i * 41) % 230,
      55 + ((i * 31) % 45),
      10 + (i % 6) * 6,
      1 + (i % 3),
      "#b376a688",
    );
  // Distant spires and lit windows.
  for (let i = 0; i < 25; i++) {
    const x = i * 12,
      y = 83 + ((i * 23) % 27);
    box(x, y, 11, 55, "#382754");
    for (let j = 0; j < 6; j++) box(x + j, y - j * 3, 11 - 2 * j, 3, "#382754");
    box(x + 5, y - 21, 1, 10, "#382754");
    box(x + 4, y + 4, 2, 5, "#ffae84");
  }
  for (let x = 0; x < 275; x += 12) {
    box(x, 116, 8, 9, "#19172f");
    box(x, 116, 8, 1, "#b080a4");
    box(x, 124, 12, 12, "#201d39");
    box(x, 124, 12, 1, "#655277");
  }
  // Receding flagstones and a crimson runner edged in brass.
  let y = 135;
  for (let row = 0; y < 200; row++) {
    const h = 5 + row * 3,
      w = 20 + row * 11;
    for (let x = (-(row % 2) * w) / 2; x < 275; x += w) {
      box(x, y, w, h, "#151328");
      box(x + 1, y + 1, w - 1, h - 1, row % 2 ? "#353049" : "#302942");
      box(x + 1, y + 1, w - 1, 1, "#564867");
    }
    y += h;
  }
  for (y = 136; y < 200; y++) {
    const w = Math.floor(24 + (y - 136) * 1.38);
    box(137 - w, y, 2 * w + 1, 1, "#4a152f");
    box(140 - w, y, 2 * w - 5, 1, "#c18256");
    box(142 - w, y, 2 * w - 9, 1, "#701834");
    box(146 - w, y, 2 * w - 17, 1, "#8c203e");
  }
  for (const side of [1, -1]) {
    c.save();
    if (side < 0) {
      c.translate(275, 0);
      c.scale(-1, 1);
    }
    for (const [x, span] of [
      [8, 75],
      [83, 54],
    ]) {
      for (let i = 0; i < span; i++) {
        const h = Math.floor(64 - 54 * Math.sqrt(i / span));
        box(x + i, 0, 1, h, "#100f24");
        box(x + i, h, 1, 2, "#755783");
        box(x + i, h + 2, 1, 2, "#342645");
      }
    }
    for (const x of [0, 75]) {
      box(x, 0, 17, 138, "#121128");
      box(x + 3, 0, 10, 135, "#302947");
      box(x + 13, 0, 2, 135, "#524264");
      for (let j = 0; j < 138; j += 15) box(x, j, 16, 1, "#19172d");
      for (const j of [32, 39, 124, 132]) {
        box(x - 4, j, 25, 6, "#17152c");
        box(x - 4, j, 25, 2, "#705574");
      }
    }
    for (let i = 0; i < 20; i++) {
      const h = 69 - Math.abs(i - 10);
      box(20 + i, 0, 1, h, i % 6 < 3 ? "#81203f" : "#651939");
      box(20 + i, h, 1, 2, "#e3a05e");
    }
    for (let j = -8; j <= 8; j++)
      box(
        30 - Math.floor((8 - Math.abs(j)) / 2),
        40 + j,
        1 + 2 * Math.floor((8 - Math.abs(j)) / 2),
        1,
        "#ffbb70",
      );
    const fire = c.createRadialGradient(82, 89, 1, 82, 89, 28);
    fire.addColorStop(0, "#ff8b39cc");
    fire.addColorStop(1, "#ff5e2300");
    box(54, 61, 56, 56, fire);
    box(80, 96, 5, 17, "#151127");
    box(75, 95, 15, 4, "#bb6740");
    box(77, 99, 11, 3, "#542e40");
    for (let j = 0; j < 14; j++) {
      const r = 1 + Math.floor(j / 3);
      box(
        82 - r + Math.sin(j * 0.5) * 2,
        81 + j,
        2 * r,
        1,
        j < 7 ? "#ff6634" : "#ffb83d",
      );
    }
    box(80, 89, 4, 6, "#fff3b0");
    c.restore();
  }
  return layer;
}
let castleLayer;
function drawCastle(context) {
  castleLayer ??= buildCastle();
  context.save();
  context.imageSmoothingEnabled = false;
  context.drawImage(castleLayer, 0, 0, 550, 400);
  context.restore();
}
