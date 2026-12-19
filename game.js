const get = (id) => document.getElementById(id);
let state = encounter(),
  busy = false,
  started = -1000,
  move = 0,
  audio,
  enabled = false,
  won = false;
const duration = 650;
const helpDialog = get("help");
get("guide").onclick = () => helpDialog.showModal();
get("resume").onclick = () => helpDialog.close();
helpDialog.onclose = () => get("guide").focus({ preventScroll: true });
function tone(freq) {
  if (!enabled) return;
  const osc = audio.createOscillator(),
    gain = audio.createGain();
  osc.type = "triangle";
  osc.frequency.value = freq;
  osc.connect(gain);
  gain.connect(audio.destination);
  gain.gain.setValueAtTime(0.15, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.25);
  osc.start();
  osc.stop(audio.currentTime + 0.26);
}
get("sound").onclick = () => {
  audio ??= new AudioContext();
  audio.resume();
  enabled = !enabled;
  get("sound").textContent = enabled ? "Sound on" : "Sound off";
  tone(550);
};
function button(name, detail, handler, disabled = false) {
  const el = document.createElement("button");
  el.textContent = name;
  const sub = document.createElement("em");
  sub.textContent = detail;
  el.append(sub);
  el.onclick = handler;
  el.disabled = disabled;
  get("actions").append(el);
}
function screen(message) {
  const s = state,
    boss = s.stage === 3;
  get("skip").hidden = true;
  won = boss && !s.enemy;
  get("place").textContent =
    (boss ? "FINAL" : "0" + (s.stage + 1)) + " / " + areas[s.stage];
  get("route").innerHTML = foes
    .map(
      (_, i) =>
        '<i class="' +
        (i < s.index || (i === s.index && !s.enemy)
          ? "past"
          : i === s.index
            ? "now"
            : "") +
        '"></i>',
    )
    .join("");
  get("enemy").textContent = foes[s.index];
  get("hp").textContent = s.hp + "/100";
  get("ehp").textContent = s.enemy + "/" + s.max;
  get("life").value = s.hp;
  get("foe").max = s.max;
  get("foe").value = s.enemy;
  get("focus").textContent =
    (s.shades ? "SHADES +50% · " : "") +
    "LV " +
    level(s) +
    " · FOCUS " +
    "◆".repeat(s.energy) +
    "◇".repeat(3 - s.energy) +
    " · " +
    (s.index + Number(!s.enemy)) +
    "/" +
    foes.length +
    " KO";
  get("actions").replaceChildren();
  get("reset").disabled = false;
  const caption = get("intent"),
    story = get("story");
  story.textContent = message;
  if (projection?.duel) projection.entry = undefined;
  if (!s.hp) {
    caption.textContent = "Guy went down!";
    story.textContent =
      "Your Jordans are still out there. Take another shot with full supplies.";
    button("Retry fight", foes[s.index], () => begin(encounter(s.index)));
  } else if (!s.enemy) {
    if (won) {
      if (foes === classic) return panel(1, 0);
      leaveArchive();
      return scene("ending");
    }
    caption.textContent = foes[s.index] + " defeated!";
    button(
      "Continue",
      (s.index % 3 === 2 ? "Full rest" : "Recover 12 HP") +
        " · " +
        (s.index % 3 === 2 ? gate(s) : foes[s.index + 1]),
      () => travel(s),
    );
  } else {
    caption.textContent =
      foes[s.index] +
      " prepares " +
      (incoming(s) >= 20 ? "a heavy hit" : "a strike") +
      " · " +
      incoming(s) +
      " damage";

    button("Strike", power(s) + " dmg · +1 focus", () => act(0));
    button(
      "Guard",
      s.guarded ? "Cooling down" : "Block · 6 dmg · +2",
      () => act(1),
      s.guarded,
    );
    button(
      "Burst",
      power(s, true) + " dmg · 3 focus",
      () => act(2),
      s.energy < 3,
    );
    button(
      "Potion ×" + s.potions,
      "Heal 45 · safe",
      () => act(3),
      !s.potions || s.hp === 100,
    );
  }
}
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
get("reset").onclick = () => {
  if (!busy && confirm("Return to the prologue and start over?")) startStory();
};
document.addEventListener("keydown", (e) => {
  if (get("help").open) return;
  if (!busy && !e.repeat && /^[1-4]$/.test(e.key))
    get("actions").children[Number(e.key) - 1]?.click();
});
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
function frame(t) {
  if (projection) {
    drawArchive(t);
    requestAnimationFrame(frame);
    return;
  }
  if (cut) {
    cinemaFrame(t);
    requestAnimationFrame(frame);
    return;
  }
  paint(
    state,
    reduced.matches ? 0 : t,
    reduced.matches ? 1 : Math.min(1, Math.max(0, (t - started) / duration)),
    move,
    won,
  );
  requestAnimationFrame(frame);
}
startStory();
Promise.all(pictures.map((pic) => pic.decode())).then(() =>
  requestAnimationFrame(frame),
);
