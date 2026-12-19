// Local origin is the gauntlet. Both the blade and the projectile use the same reach and angle.
const reach = 105;
function bladeAngle(charge) {
  return -0.215 + 0.35 * charge;
}
function greatsword(charge, t, enraged) {
  ctx.save();
  ctx.rotate(bladeAngle(charge));
  const voidBlack = "#090619",
    metal = "#423856",
    rim = "#a59bc7",
    light = "#ebe3ff",
    fire = enraged ? "#ff3161" : "#b654ff";
  rect(-14, -3, 33, 7, voidBlack);
  for (let i = 3; i < 17; i += 4) rect(i, -2, 2, 4, metal);
  gem(19, 0, 4, 4, rim, fire);
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.scale(1, side);
    // A split spine, stepped cutting edges and hooked quillons.
    poly(
      voidBlack,
      -11,
      0,
      -17,
      14,
      -32,
      19,
      -28,
      12,
      -56,
      13,
      -61,
      10,
      -78,
      12,
      -reach,
      0,
    );
    poly(
      rim,
      -18,
      0,
      -23,
      11,
      -31,
      16,
      -27,
      9,
      -56,
      11,
      -61,
      8,
      -78,
      10,
      -101,
      0,
    );
    poly(metal, -18, 0, -26, 8, -55, 9, -60, 6, -77, 8, -98, 0);
    poly(light, -38, 10, -56, 11, -69, 6, -56, 9);
    poly(light, -74, 9, -78, 10, -102, 0, -78, 8);
    poly(voidBlack, -17, 0, -26, 5, -49, 7, -53, 4, -78, 6, -97, 0);
    poly(fire, -18, 0, -28, 3, -51, 4, -46, 2, -83, 2, -92, 0);
    for (const x of [-36, -57, -72]) {
      poly(voidBlack, x - 6, 0, x, 5, x + 6, 0);
      poly(fire, x - 3, 0, x, 3, x + 3, 0);
    }
    poly(voidBlack, -4, 0, -2, 13, -11, 22, -28, 26, -16, 16, -22, 8, -41, 0);
    poly(rim, -6, 0, -5, 12, -12, 20, -25, 24, -13, 16, -20, 6, -33, 0);
    poly(metal, -7, 0, -6, 12, -12, 19, -20, 22, -10, 15, -18, 6, -30, 0);
    poly(voidBlack, -9, 0, -10, 11, -21, 5, -35, 0);
    poly(fire, -12, 0, -11, 7, -17, 4, -29, 0);
    ctx.restore();
  }
  gem(-14, 0, 8, 8, voidBlack, fire);
  poly(light, -18, 0, -14, -6, -10, 0, -14, 6);
  if (charge > 0) {
    const end = -14 - Math.round(charge * 91);
    rect(end, -1, -14 - end, 3, "#fff2ff");
    spark(end, 0, 7, fire);
    for (let i = 0; i < 6; i++)
      spark(
        -14 - Math.round(((t / 9 + i * 17) % 91) * charge),
        Math.round(Math.sin(i + t / 150) * 5),
        2,
        fire,
      );
  }
  ctx.restore();
}
