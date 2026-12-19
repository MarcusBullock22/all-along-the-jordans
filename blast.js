const blastDuration = 5700;
function tip(x, y, scale, progress) {
  const angle = bladeAngle(progress);
  return [
    Math.round(x - scale * (28 + reach * Math.cos(angle))),
    Math.round(y - scale * (27 + reach * Math.sin(angle))),
  ];
}
function chargeOrb(x, y, scale, time, progress) {
  const [cx, cy] = tip(x, y, scale, progress);
  const r = Math.round(scale * (3 + progress * 19 + Math.sin(time / 80)));
  for (let i = 0; i < 32; i++) {
    const angle = i * 2.4 + time / 900,
      d = r + ((((i * 43 + 1200 - (time % 1200)) / 1200) * 39) % 39);
    rect(
      cx + Math.cos(angle) * d,
      cy + Math.sin(angle) * d,
      2,
      2,
      i % 2 ? "#de6eff" : ivory,
    );
  }
  for (let i = 0; i < 4; i++) {
    const a = i * 1.57 + time / 370;
    bolt(
      cx + Math.cos(a) * r * 2,
      cy + Math.sin(a) * r * 2,
      cx,
      cy,
      time,
      "#ab21ff",
    );
  }
  for (const [ratio, color] of [
    [1, "#461077"],
    [0.86, "#ad24ff"],
    [0.68, "#f76eff"],
    [0.51, "#fff3ff"],
  ]) {
    const n = Math.round(r * ratio);
    oval(cx, cy, n, n, color);
  }
  spark(cx, cy, r + 5, "#ffe1ff");
}
function bar(text, color) {
  rect(0, 0, 384, 7, ink);
  rect(0, 150, 384, 30, ink);
  rect(0, 150, 384, 2, color);
  ctx.save();
  ctx.fillStyle = ivory;
  ctx.textAlign = "center";
  ctx.font = "bold 14px monospace";
  ctx.fillText(text, 192, 170);
  ctx.restore();
}
function blastFrame(t) {
  const cyan = "#61faff",
    purple = "#c248ff";
  ctx.putImageData(backdrops[3], 0, 0);
  rect(0, 0, 384, 180, "#0b0524a8");
  // Cut to the weapon, then to Guy as the shot crosses the arena.
  if (t < 1650) {
    const f = Math.min(1, t / 1250);
    ctx.save();
    ctx.translate(277, 143);
    ctx.scale(1.29, 1.29);
    knight(0, 0, false, null, t, f);
    ctx.restore();
    chargeOrb(277, 143, 1.29, t, f);
    if (t > 1350) {
      const front = Math.round(103 - (t - 1350) * 0.47);
      rect(front, 68, 104 - front, 42, purple);
      rect(front, 78, 104 - front, 23, ivory);
      oval(front, 89, 18, 18, ivory);
    }
    bar("DARK LORD   /   WORLD BREAKER", purple);
    return;
  }
  if (t < 2930) {
    const f = Math.min(1, (t - 1650) / 1050);
    rect(0, 0, 384, 180, "#130b2a");
    for (let i = 0; i < 56; i++)
      rect(
        ((i * 43 + t * 0.3) % 470) - 80,
        (i * 37) % 151,
        17 + (i % 50),
        2,
        i % 3 ? "#362371" : purple,
      );
    guy(184, 267, 6);
    ctx.save();
    ctx.translate(184, Math.round(74 - (1 - f) ** 2 * 106));
    ctx.scale(4.5, 4.5);
    lenses(0, 0);
    ctx.restore();
    if (f > 0.74) spark(167 + Math.round((f - 0.74) * 245), 70, 12, cyan);
    bar("GUY   /   SHADELESS SHADES", cyan);
    return;
  }
  const travel = Math.min(1, (t - 2930) / 380),
    block = Math.max(0, t - 3310),
    fade = Math.min(1, Math.max(0, t - 4550) / 560);
  const shake = Math.round(Math.sin(t / 26) * 3 * (1 - fade));
  const start = 119,
    end = 247;
  ctx.save();
  ctx.translate(361, 141);
  ctx.scale(0.86, 0.86);
  knight(0, 0, false, null, t, 1);
  ctx.restore();
  halo(59, 145, t, true, 37);
  guy(59, 143, 2.4, "guard", true);
  if (fade < 1) {
    const front = Math.round(end - (end - start) * travel);
    const width = Math.round((16 + shake) * (1 - fade));
    for (let i = 0; i < 8; i++)
      rect(
        front + ((i * 53 + t * 0.4) % (end - front + 1)),
        104 + Math.round(Math.sin(i + t / 94) * width * 1.7),
        22,
        2,
        purple,
      );
    for (const [k, c] of [
      [1.6, "#7309c9"],
      [1.25, purple],
      [1, "#ff8cf9"],
      [0.7, "#fff4ff"],
    ]) {
      const h = Math.round(k * width);
      rect(front, 105 - h, end - front, 2 * h, c);
      oval(front, 105, h, h, c);
    }
    bolt(front, 105, end, 105, t, purple);
    if (!fade) chargeOrb(361, 141, 0.86, t, 1);
  }
  // The impact splits around the lens shield, never reaching Guy.
  if (block > 0) {
    const shield = Math.min(1, block / 100) * (1 - Math.max(0, t - 5100) / 600);
    for (let j = -57; j <= 57; j++) {
      const x = start - 13 - Math.round((j * j) / 100);
      rect(x, 99 + j, Math.ceil(10 * shield), 1, "#007fbe");
      rect(x, 99 + j, Math.ceil(5 * shield), 1, cyan);
      rect(x, 99 + j, 2, 1, ivory);
    }
    rect(62, 66, 34, 2, cyan);
    spark(69, 66, 7, ivory);
    if (fade < 1) {
      for (const d of [-1, 1]) {
        bolt(112, 103, 208, 103 + d * 81, t, cyan);
        for (let j = 0; j < 18; j++) {
          const delta = (j * 13 + block / 6) % 90;
          rect(
            112 + (delta * (j % 5)) / 3,
            103 + d * delta,
            3,
            3,
            j % 2 ? cyan : ivory,
          );
        }
      }
      spark(111, 103, 24 + shake, ivory);
    }
  }
  bar(
    block > 0 ? "BLOCKED    /    0 DAMAGE" : "WORLD BREAKER",
    block > 0 ? cyan : purple,
  );
}
// One audio bus lets Skip silence every scheduled cue immediately.
function blastAudio() {
  const bus = audio.createGain();
  bus.connect(audio.destination);
  cut.sound = bus;
  for (const [delay, start, end, duration] of [
    [0, 45, 260, 1.35],
    [1.35, 180, 35, 0.48],
    [2.55, 850, 1750, 0.29],
    [2.94, 155, 42, 0.65],
    [3.31, 990, 490, 1.08],
    [3.31, 74, 30, 1.3],
    [4.6, 440, 880, 0.66],
  ]) {
    const osc = audio.createOscillator(),
      gain = audio.createGain(),
      at = audio.currentTime + delay;
    osc.type = "triangle";
    osc.connect(gain);
    gain.connect(bus);
    osc.frequency.setValueAtTime(start, at);
    osc.frequency.exponentialRampToValueAtTime(end, at + duration);
    gain.gain.setValueAtTime(0.001, at);
    gain.gain.linearRampToValueAtTime(0.16, at + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, at + duration);
    osc.start(at);
    osc.stop(at + duration);
  }
}
