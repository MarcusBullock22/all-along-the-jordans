// Checkout, grab, and getaway share a fixed camera. The shoe box follows its owner.
function sign(label, x, y, size, color) {
  ctx.save();
  ctx.font = "bold " + size + "px monospace";
  ctx.textAlign = "center";
  ctx.fillStyle = color;
  ctx.fillText(label, x, y);
  ctx.restore();
}
function shop() {
  rect(0, 0, 384, 180, "#2b233a");
  for (let i = 0; i < 8; i++)
    for (let j = 0; j < 14; j++)
      rect(
        j * 34 - (i % 2) * 17,
        32 + i * 12,
        33,
        11,
        (i + j) % 3 ? "#644253" : "#583c50",
      );
  for (let y = 0; y < 4; y++)
    for (let x = 0; x < 13; x++)
      rect(x * 32, 128 + y * 14, 31, 13, (x + y) % 2 ? "#9a7180" : "#634b67");
  rect(0, 0, 384, 31, ink);
  for (let i = 0; i < 48; i++) rect(i * 8, 0, 4, 27, "#f8ecca");
  rect(113, 0, 158, 31, ink);
  rect(0, 29, 384, 3, "#ff3445");
  sign("Foot Locker", 192, 22, 20, "#ff5249");
  for (const x of [7, 99, 192]) {
    rect(x, 39, 86, 80, ink);
    rect(x + 3, 42, 80, 74, "#28213c");
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        const a = x + 7 + 25 * j,
          b = 47 + i * 24;
        rect(a, b + 9, 19, 3, "#161328");
        rect(
          a + 2,
          b + 1,
          9,
          8,
          ["#48decf", "#fda730", "#944cc7", "#6293ff"][(x + i + j) % 4],
        );
        rect(a + 3, b + 5, 14, 5, ivory);
        rect(a + 2, b + 8, 17, 2, "#a9a9be");
      }
      rect(x + 2, 60 + i * 24, 82, 3, "#ab8498");
    }
  }
  rect(293, 36, 88, 96, ink);
  rect(298, 42, 78, 85, "#7966ac");
  rect(298, 58, 78, 52, "#ef9876");
  oval(344, 76, 15, 15, "#ffe09b");
  for (let j = 0; j < 13; j++) {
    const h = 10 + ((j * 37) % 23);
    rect(298 + j * 6, 111 - h, 6, h, "#483761");
  }
  rect(298, 108, 78, 20, "#40344f");
  rect(298, 119, 78, 2, "#e6c597");
  rect(318, 37, 38, 13, "#097369");
  sign("EXIT", 337, 47, 10, ivory);
  rect(0, 105, 94, 36, ink);
  rect(0, 110, 90, 27, "#a02446");
  rect(0, 105, 95, 4, ivory);
  rect(13, 79, 57, 26, ink);
  rect(16, 82, 51, 18, "#135457");
  sign("PAID", 42, 95, 12, "#68ffd6");
  sign("CHECKOUT", 45, 128, 11, ivory);
  rect(75, 102, 8, 17, "#fff9d5");
  rect(76, 108, 6, 1, ink);
  rect(76, 113, 5, 1, ink);
}
function boxOfJordans(x, y) {
  rect(x - 22, y - 2, 45, 17, ink);
  rect(x - 20, y, 41, 13, "#c32439");
  rect(x - 22, y, 45, 4, "#ff533f");
  rect(x + 9, y + 6, 9, 5, ivory);
  shoe(x - 20, y - 17, 2);
  shoe(x - 3, y - 15, 2);
}
function storeScene(time, s) {
  const step = s.storeStep,
    ms = time ? Math.max(0, time - s.escapeTime) : 1450;
  shop();
  oval(127, 151, 32, 5, "#40283b");
  sprite(
    step === 2 ? "knees" : step === 1 && ms > 1100 ? "angry" : "shopper",
    127,
    151,
    3,
    step === 0 || (step === 1 && ms <= 1100),
  );
  if (step === 0) {
    boxOfJordans(170, 116);
    spark(188, 95, 3 + Math.round(2 * Math.sin(ms / 180)), ivory);
    return;
  }
  if (step === 2) {
    sign("!!!", 126, 48, 17, "#fff499");
    return;
  }
  const grab = ms >= 850;
  const x = Math.round(
    grab ? 210 + (ms - 850) * 0.155 : 399 - (ms * 189) / 850,
  );
  const frame = ["runA", "runB", "runA", "runC"][Math.floor(ms / 95) % 4];
  const hop = Math.round(Math.abs(Math.sin(ms / 66)) * 6);
  if (x < 473) {
    oval(x, 151, 30, 5, "#40283b");
    sprite(frame, x, 151 - hop, 2.8, !grab);
  }
  if (grab) {
    boxOfJordans(
      x - 36 + Math.min(64, Math.round((ms - 850) * 0.28)),
      116 - hop,
    );
    for (let j = 0; j < 3; j++) rect(x - 86, 123 + 7 * j, 18 + j * 3, 2, ivory);
  } else boxOfJordans(170, 116);
}
