// The Flash ending looks toward the soles of Guy's crossed high-tops.
const tread = [
  "    #######    ",
  "  ##wwwwwww##  ",
  " #wwrrrrrrrww# ",
  "#wwrrRRRRRrrww#",
  "#wrRRrrrrrRRrw#",
  "#wrRrrwwwrrRrw#",
  "#wrRrwrrrwrRrw#",
  "#wrRrwrrrwrRrw#",
  "#wrRrrwwwrrRrw#",
  "#wrrRrrrrrRrrw#",
  "#wrrrRRRRRrrrw#",
  "#wwrrrrrrrrrww#",
  " #wrrrrrrrrrw# ",
  " #wwwwwwwwwww# ",
  " #wsswwwwssww# ",
  " #wwwsssswww#  ",
  "  #wwwwwwwww#  ",
  "  #wrrrrrrrw#  ",
  "  #wrRRRRRrw#  ",
  "  #wrrrrrrrw#  ",
  "  #wrRRRRRrw#  ",
  "  #wrrrrrrrw#  ",
  "  #wrRRRRRrw#  ",
  "  #wwrrrrrww#  ",
  "   #wwwwwww#   ",
  "    #######    ",
];
// Cache before rotating to keep the tread pixels tightly joined.
const sneakerSprite = document.createElement("canvas");
sneakerSprite.width = 84;
sneakerSprite.height = 130;
function paintSneaker() {
  const c = sneakerSprite.getContext("2d");
  const colors = {
    "#": "#140e23",
    w: "#fff2d8",
    r: "#e52139",
    R: "#ff7360",
    s: "#9697bb",
  };
  c.save();
  c.translate(37, 130);
  // Sidewall and ankle sit behind the sole.
  c.fillStyle = "#140e23";
  c.fillRect(-26, -95, 72, 90);
  c.fillStyle = "#bd1233";
  c.fillRect(-22, -90, 63, 80);
  c.fillStyle = "#fff1d9";
  c.fillRect(28, -76, 13, 6);
  c.fillStyle = "#ff4350";
  c.fillRect(35, -55, 6, 40);
  tread.forEach((row, j) =>
    [...row].forEach((k, i) => {
      if (colors[k]) {
        c.fillStyle = colors[k];
        c.fillRect(i * 5 - 37, j * 5 - 130, 5, 5);
      }
    }),
  );
  c.restore();
}
paintSneaker();
function sneaker(c, x, y, angle) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.scale(0.82, 0.82);
  c.drawImage(sneakerSprite, -37, -130);
  c.restore();
}
function drawVictory(ms) {
  const c = pen;
  c.save();
  c.imageSmoothingEnabled = false;
  drawCastle(c);
  c.fillStyle = "#190b2870";
  c.fillRect(0, 0, 550, 400);
  radiance(c, 270, 120, 190, "#ffb84588");
  for (let i = 0; i < 36; i++) {
    c.fillStyle = i % 3 ? "#ffbb57" : "#fff4bc";
    c.fillRect(
      (i * 73) % 550,
      Math.floor(350 - ((ms * 0.025 + i * 83) % 350)),
      3,
      3,
    );
  }
  c.save();
  c.translate(-43, 0);
  // Keep the occupant anonymous. Only the high-tops catch the light.
  c.save();
  c.translate(400, 323);
  c.scale(1.65, 1.65);
  c.translate(-275, -274);
  throne(false);
  c.restore();
  const shade = "#090818";
  c.fillStyle = shade;
  // A featureless head and reclined shoulders, stepped on a four-pixel grid.
  for (let row = -10; row <= 10; row++) {
    const r = 4 * Math.round(Math.sqrt(110 - row * row));
    c.fillRect(411 - r, 146 + row * 4, 2 * r, 4);
  }
  c.fillRect(390, 178, 36, 34);
  for (let row = 0; row < 25; row++) {
    const left = 364 + Math.max(0, 6 - row) * 4 - Math.floor(row / 3) * 4;
    const right = 448 - Math.max(0, 5 - row) * 4 - Math.floor(row / 6) * 4;
    c.fillRect(left, 190 + row * 4, right - left, 4);
  }
  function leg(x, y, knee, ankle) {
    for (let j = 0; j <= 22; j++) {
      const top =
        j < 11
          ? y + ((knee - y) * j) / 11
          : knee + ((ankle - knee) * (j - 11)) / 11;
      c.fillRect(x - j * 5, Math.round(top / 5) * 5, 12, 54);
    }
  }
  leg(374, 230, 174, 213);
  sneaker(c, 263, 253, -0.6);
  leg(380, 239, 195, 215);
  c.save();
  c.translate(100, 0);
  c.scale(0.9, 1);
  c.fillStyle = "#130f28";
  c.fillRect(71, 259, 225, 72);
  c.fillRect(82, 325, 18, 28);
  c.fillRect(266, 325, 18, 28);
  c.fillStyle = "#761934";
  c.fillRect(76, 265, 215, 57);
  c.fillStyle = "#b73151";
  c.fillRect(76, 265, 215, 16);
  c.fillStyle = "#e3a659";
  c.fillRect(76, 281, 215, 5);
  c.fillRect(76, 319, 215, 4);
  for (let x = 88; x < 290; x += 31) c.fillRect(x, 299, 5, 5);
  c.restore();
  sneaker(c, 274, 260, 0.29);
  c.restore();
  c.restore();
  drawEndTitle(c);
}

// Five-bit rows keep the title aligned with the original pixel art.
const endGlyphs = {
  T: [31, 4, 4, 4, 4, 4, 4],
  H: [17, 17, 17, 31, 17, 17, 17],
  E: [31, 16, 16, 30, 16, 16, 31],
  N: [17, 25, 25, 21, 19, 19, 17],
  D: [30, 17, 17, 17, 17, 17, 30],
  "?": [14, 17, 1, 2, 4, 0, 4],
};
function drawEndTitle(c) {
  c.save();
  for (const outline of [true, false]) {
    let x = 165;
    for (const letter of "THE END?") {
      if (letter === " ") {
        x += 15;
        continue;
      }
      endGlyphs[letter].forEach((bits, row) => {
        c.fillStyle = outline
          ? "#160e28"
          : row < 2
            ? "#fff6cf"
            : row < 5
              ? "#ffda72"
              : "#f49b42";
        for (let col = 0; col < 5; col++) {
          if (!(bits & (16 >> col))) continue;
          const left = x + col * 5,
            top = 11 + row * 5;
          if (outline) c.fillRect(left - 3, top - 3, 11, 14);
          else c.fillRect(left, top, 5, 5);
        }
      });
      x += 30;
    }
  }
  c.restore();
}
