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
