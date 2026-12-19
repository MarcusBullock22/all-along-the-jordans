// Additive light is confined to the spell pass. Each strand follows the
// same travelling wave front so the shield catches the entire impact.
function radiance(c, x, y, r, color) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, color.slice(0, 7) + "00");
  c.fillStyle = g;
  c.fillRect(x - r, y - r, 2 * r, 2 * r);
}
function spellFX(c, kind, ms) {
  const casting = kind === "hero" || kind === "final";
  const t = kind === "impact" ? 3650 + Math.min(ms, 1550) : ms;
  const phase = t * 0.003;
  const fire = casting || kind === "impact" ? easeHall((t - 2550) / 510) : 0;
  const fade =
    casting || kind === "impact" ? 1 - easeHall((t - 4100) / 1350) : 1;
  const size =
    kind === "aura"
      ? 0.8
      : kind === "lord"
        ? Math.sin(Math.PI * Math.min(1, t / 2550))
        : easeHall(t / 2200);
  c.save();
  c.fillStyle = "rgba(10,3,36," + 0.52 * fade * size + ")";
  c.fillRect(0, 0, 550, 400);
  c.globalCompositeOperation = "lighter";
  c.globalAlpha = fade;
  const x = 350,
    y = 219,
    r = 12 + 34 * size + 3 * Math.sin(phase * 3);
  radiance(c, x, y, r * 3, "#7624ffa0");
  for (let i = 0; i < 76; i++) {
    const f = (i / 76 + t * 0.00045) % 1,
      a = i * 2.4 + phase + f * 1.9;
    const d = (1 - f) * 151 + r * 0.6;
    c.fillStyle = i % 3 ? "#aa65ff" : "#ff92dc";
    c.fillRect(
      Math.round(x + Math.cos(a) * d),
      Math.round(y + Math.sin(a) * d * 0.76),
      2 + (i % 3),
      2,
    );
  }
  for (let i = 0; i < 5; i++) {
    c.strokeStyle = i % 2 ? "#be66ff" : "#753edf";
    c.lineWidth = 2;
    c.beginPath();
    c.ellipse(x, y, r * 1.25, r * 0.55, phase + i * 1.26, 0, 4.6);
    c.stroke();
  }
  radiance(c, x, y, r, "#ffdfff");
  if (fire) {
    const end = x - 189 * fire;
    for (let i = 0; i < 11; i++) {
      c.beginPath();
      c.moveTo(x, y);
      for (let j = 0; j <= 64; j++) {
        const f = j / 64;
        const wave =
          Math.sin(f * 13 + phase * 5 + i * 1.8) * Math.sin(Math.PI * f);
        c.lineTo(
          x + (end - x) * f,
          y + wave * (i * 2.9) + Math.sin(phase * 9 + i + j * 0.32) * i * 0.55,
        );
      }
      c.lineWidth = i === 0 ? 35 : i === 1 ? 8 : 2;
      c.strokeStyle = i === 0 ? "#7622f682" : i === 1 ? "#ffeaff" : "#bc59f7";
      c.stroke();
    }
    if (fire > 0.95) {
      radiance(c, 161, y, 80, "#40ebffff");
      for (let i = 0; i < 48; i++) {
        const f = (i * 0.31 + t * 0.0016) % 1,
          a = i * 2.4;
        c.fillStyle = "#affaff";
        c.fillRect(161 + f * Math.cos(a) * 80, y + f * Math.sin(a) * 120, 4, 2);
      }
    }
  }
  if (t > 2130 && kind !== "aura" && kind !== "lord") {
    const shield = easeHall((t - 2130) / 400);
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.ellipse(151 + i * 5, y, 16 * shield, 99 * shield, 0, 0, 7);
      c.strokeStyle = i === 1 ? "#cdffff" : "#14a6ee";
      c.lineWidth = i === 1 ? 3 : 1;
      c.stroke();
    }
    radiance(c, 110, 205, 40, "#00ffffa0");
  }
  c.restore();
}
function moveFX(c, id, f, x) {
  c.save();
  c.globalCompositeOperation = "lighter";
  const amount = Math.sin(Math.PI * f);
  if (id === 1 || id === 3) {
    radiance(c, x, 248, 105 * amount + 1, id === 1 ? "#289fffff" : "#46ff9aaa");
    c.strokeStyle = id === 1 ? "#73faff" : "#88ffc2";
    c.lineWidth = 4;
    c.beginPath();
    c.arc(x, 252, 85, -1.2, 1.2);
    c.stroke();
  } else if (f < 0.55) {
    radiance(
      c,
      x + 46,
      250,
      (id === 2 ? 115 : 65) * amount + 1,
      id === 2 ? "#22eaff" : "#ffb449",
    );
    for (let i = 0; i < 8; i++) {
      c.fillStyle = id === 2 ? "#8fffee" : "#ffcb77";
      c.fillRect(x - 120 + i * 10, 210 + i * 11, 100 - i * 7, 2);
    }
  }
  c.restore();
}
