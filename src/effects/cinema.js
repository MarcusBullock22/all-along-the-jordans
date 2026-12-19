// Keep the underlying turn frozen while the camera cuts to a power-up.
let cut = null;
function charge(kind, finish) {
  if (reduced.matches) return finish();
  cut = { kind, finish, start: performance.now() };
  document.body.classList.add("cinematic");
  get("actions").replaceChildren();
  get("intent").textContent =
    kind === "lord" ? "Dark Lord  /  Eclipse" : "Guy  /  Shadeless Shades";
  get("story").textContent =
    kind === "lord"
      ? "The Dark Lord rises and draws the eclipse into his blade."
      : "The Dark Lord fires. Guy slides on the Shadeless Shades.";
  get("reset").disabled = true;
  get("skip").hidden = false;
  get("skip").onclick = finishCut;
  button("Skip animation", "", finishCut);
  if (enabled && kind === "hero") blastAudio();
  if (enabled && kind === "lord") {
    const bass = kind === "lord" ? 55 : 220;
    for (const [i, n] of [1, 1.5, 2, 3, 4].entries()) {
      const at = audio.currentTime + i * 0.31,
        osc = audio.createOscillator(),
        gain = audio.createGain();
      osc.type = "triangle";
      osc.frequency.value = bass * n;
      osc.connect(gain);
      gain.connect(audio.destination);
      gain.gain.setValueAtTime(0.12, at);
      gain.gain.exponentialRampToValueAtTime(0.001, at + 0.42);
      osc.start(at);
      osc.stop(at + 0.43);
    }
  }
}
function finishCut() {
  if (!cut) return;
  const { finish } = cut;
  cut.sound?.disconnect();
  cut = null;
  document.body.classList.remove("cinematic");
  get("reset").disabled = false;
  finish();
}
function spark(x, y, r, color) {
  rect(x - r, y, r * 2 + 1, 1, color);
  rect(x, y - r, 1, r * 2 + 1, color);
  rect(x - 1, y - 1, 3, 3, ivory);
}
function halo(x, y, t, hero, radius) {
  const a = hero ? "#37eefe" : "#ff4346",
    b = hero ? "#a1ffff" : "#ffc55c";
  for (let i = 0; i < 22; i++) {
    const f = (t / 900 + i * 0.238) % 1,
      h = Math.floor(f * radius * 2);
    const dx = Math.round(Math.sin(i * 5.78 + t / 470) * radius);
    rect(x + dx, y - h, 2, Math.floor(3 + 7 * (1 - f)), i % 2 ? a : b);
    if (i % 6 === 0) spark(x + dx, y - h, 2, b);
  }
}
function bolt(x, y, x2, y2, t, color) {
  const n = 11;
  for (let i = 0; i < n; i++) {
    const a = i / n,
      b = (i + 1) / n;
    const point = (k) =>
      Math.round(
        x +
          (x2 - x) * k +
          (k === 0 || k === 1
            ? 0
            : Math.sin(k * 98 + Math.floor(t / 175)) * 12),
      );
    const l = point(a),
      r = point(b);
    const steps = Math.max(Math.abs(l - r), Math.ceil(Math.abs(y2 - y) / n), 1);
    for (let j = 0; j < steps; j++) {
      const px = l + ((r - l) * j) / steps,
        py = y + (y2 - y) * (a + j / steps / n);
      rect(px - 1, py - 1, 3, 3, color);
      rect(px, py, 1, 1, ivory);
    }
  }
}
function eclipseWings(t) {
  both(() => {
    const h = Math.round(6 * Math.sin(t / 175));
    for (let j = 0; j < 5; j++) {
      const x = 89 - j * 9,
        y = -93 + h + j * 14;
      poly(
        ink,
        14,
        -49,
        43,
        -69,
        x,
        y,
        x - 9,
        y + 19,
        47,
        -28 + j * 3,
        13,
        -30,
      );
      poly(
        "#86123c",
        19,
        -47,
        47,
        -65,
        x - 2,
        y + 3,
        x - 13,
        y + 16,
        47,
        -34 + j * 3,
      );
      poly("#ff5838", 27, -47, x - 2, y + 3, x - 16, y + 15);
    }
  });
}
function cinemaFrame(time) {
  const elapsed = Math.max(0, time - cut.start);
  if (elapsed >= (cut.kind === "hero" ? blastDuration : 2550)) {
    finishCut();
    return;
  }
  if (cut.kind === "hero") return blastFrame(elapsed);
  const f = elapsed / 2550;
  const rise = Math.min(1, f * 2);
  rect(0, 0, 384, 180, "#0b081d");
  const rad = Math.round(24 + rise * 44);
  oval(216, 79, rad, rad, "#f66169");
  oval(222, 76, rad - 4, rad - 4, "#380f32");
  for (const dir of [-1, 1]) {
    bolt(216 + dir * 144, 0, 216 + dir * 52, 141, time, "#fd3a71");
    halo(216 + dir * 56, 151, elapsed, false, 42);
  }
  ctx.save();
  ctx.translate(216, 142);
  ctx.scale(1.3, 1.3);
  if (f > 0.28) eclipseWings(elapsed);
  knight(0, 0, false, null, elapsed, Math.sin(Math.PI * f) * 0.78);
  ctx.restore();
  bar(f > 0.52 ? "ECLIPSE AWAKENED" : "THE DARK LORD", "#ff4036");
}
