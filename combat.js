// Each fight previews the next enemy attack. A guard converts a dangerous turn into focus.
const areas = ["Amberwood", "Frostspire", "Ember Pass", "The Black Throne"];
const classic = [
  "Plue",
  "Fish",
  "Moleman",
  "Gorlak",
  "Harpies Nest",
  "Dragon Knights",
  "Dark Lord",
];
const extended = [
  ...classic.slice(0, -1),
  "Ash Imp",
  "Cinder Blob",
  "Hellfin",
  "Dark Lord",
];
let foes = classic;
function level(s) {
  return Math.min(
    5,
    1 + Math.floor(((s.index + Number(!s.enemy)) * 4) / (foes.length - 1)),
  );
}
function encounter(index = 0, hp = 100, energy = 0, potions = 2) {
  const boss = index === foes.length - 1,
    stage = boss ? 3 : Math.floor(index / 3),
    max = boss ? 200 : 38 + index * 6;
  return { index, stage, max, enemy: max, hp, energy, potions, turn: 0 };
}
function incoming(s) {
  const pattern = s.stage === 3 ? [14, 32, 18, 38] : [7, 9, 22, 6, 15];
  return pattern[(s.turn + s.index) % pattern.length] + s.stage * 2;
}
function power(s, burst = false) {
  const base = burst ? 46 + (level(s) - 1) * 2 : 16 + (level(s) - 1) * 2;
  return s.shades ? Math.floor(base * 1.5) : base;
}
function resolve(s, move) {
  let damage = 0,
    loss = incoming(s);
  switch (move) {
    case 0:
      damage = power(s);
      s.energy++;
      break;
    case 1:
      if (s.guarded) return;
      damage = 6;
      loss = 0;
      s.energy += 2;
      break;
    case 2:
      if (s.energy < 3) return;
      damage = power(s, true);
      s.energy -= 3;
      break;
    case 3:
      if (!s.potions || s.hp === 100) return;
      s.potions--;
      s.hp = Math.min(100, s.hp + 45);
      loss = 0;
      break;
    default:
      return;
  }
  s.energy = Math.min(3, s.energy);
  // Half health triggers the Shades once, without absorbing excess damage.
  damage = Math.min(s.enemy, damage);
  s.enemy -= damage;
  const reveal =
    s.stage === 3 && !s.shades && s.enemy > 0 && s.enemy <= s.max / 2;
  // A blocked or dodged attack still animates. A defeated or interrupted foe cannot attack.
  s.retaliates = s.enemy > 0 && !reveal;
  if (!s.retaliates) loss = 0;
  s.hp = Math.max(0, s.hp - loss);
  s.guarded = move === 1;
  s.turn++;
  return { damage, loss, reveal };
}
// A cleared stage is a full rest. Smaller encounters carry focus and restore 12 HP.
function advance(s) {
  const next = s.index + 1;
  return next % 3
    ? encounter(next, Math.min(100, s.hp + 12), s.energy, s.potions)
    : encounter(next);
}
