// Shared turn state connects the combat rules, HUD and animation loop.
let state = encounter(),
  busy = false,
  started = -1000,
  move = 0,
  won = false;
const duration = 650;

function begin(next) {
  if (next.stage === 3) {
    if (projection?.duel) return duel(next);
    if (foes === classic) return openCastle();
    duel(next);
    return scene("challenge");
  }
  state = next;
  document.body.classList.remove("cover");
  screen(
    [
      "A muddy footprint points into the woods. Three guards block the trail.",
      "A red lace hangs from a frozen branch. Guy’s socks are starting to crunch.",
      "A sign reads ‘No shoes, no entry.’ Guy keeps walking.",
      "",
    ][next.stage],
  );
}
function act(id) {
  if (busy) return;
  const result = resolve(state, id);
  if (!result) return;
  move = id;
  busy = true;
  started = performance.now();
  get("reset").disabled = true;
  for (const el of get("actions").children) el.disabled = true;
  tone([260, 170, 710, 550][move]);
  setTimeout(() => {
    busy = false;
    tone(state.enemy ? 130 : 800);
    // Original Story saves the spoken reveal and spell for the Flash ending.
    if (result.reveal && foes === classic) {
      state.shades = true;
      return screen(
        `Guy dealt ${result.damage} damage. Shadeless Shades equipped. Strike and Burst gain 50% damage.`,
      );
    }
    if (result.reveal) {
      screen("");
      return scene("reveal");
    }
    screen(
      move === 3
        ? "Guy used a potion and dodged the attack."
        : "Guy dealt " +
            result.damage +
            " damage. " +
            (!state.enemy
              ? "Knockout!"
              : result.loss
                ? "Guy took " + result.loss + " damage."
                : "Guard blocked the entire hit."),
    );
  }, duration);
}
