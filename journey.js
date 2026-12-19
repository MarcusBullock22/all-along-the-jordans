function gate(s) {
  return ["Cave", "Bridge", "Throne gate"][s.stage];
}
const directions = {
  ArrowLeft: [-1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  ArrowRight: [1, 0],
};
function travel(s) {
  if (s.enemy || s.stage === 3) return;
  if (s.index % 3 !== 2) return begin(advance(s));
  s.walk = { x: 0, y: 1, target: s.stage % 2 ? 2 : 0 };
  document.body.classList.add("cover");
  get("place").textContent = "Zone cleared · " + gate(s);
  get("intent").textContent = "Walk to the glowing marker";
  get("story").textContent =
    "Use the arrows to reach the " +
    gate(s).toLowerCase() +
    ". You’ll recover all HP and potions on the other side.";
  get("actions").replaceChildren();
  Object.keys(directions).forEach((key, i) =>
    button(["←", "↑", "↓", "→"][i], key.slice(5), () => walk(key)),
  );
}
function walk(key) {
  const w = state.walk;
  if (!w) return;
  const [dx, dy] = directions[key];
  w.x = Math.max(0, Math.min(6, w.x + dx));
  w.y = Math.max(0, Math.min(2, w.y + dy));
  if (w.x === 6 && w.y === w.target) begin(advance(state));
}
document.addEventListener("keydown", (e) => {
  if (state.walk && directions[e.key] && !get("help").open) {
    e.preventDefault();
    walk(e.key);
  }
});
function drawWalk(s) {
  const w = s.walk,
    y = 99 + w.target * 31;
  rect(0, 81, 384, 99, "#31243e");
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 7; i++)
      oval(38 + 51 * i, 99 + 31 * j, 19, 5, "#59465f");
  if (s.stage === 1) {
    rect(245, 81, 60, 99, "#356589");
    for (let j = 0; j < 9; j++) rect(241 + 8 * j, y - 14, 7, 28, "#bd824c");
  } else {
    oval(344, y - 13, 33, 30, "#786480");
    oval(344, y - 10, 22, 24, "#150e24");
  }
  oval(344, y, 20, 6, "#ffbf55");
  oval(344, y, 16, 4, "#433245");
  for (let i = 0; i < 7; i++)
    rect(337 + i, y - 23 + i, 15 - i * 2, 1, "#ffdc85");
  sprite("shopper", 38 + w.x * 51, 99 + w.y * 31, 1.3, true);
}
