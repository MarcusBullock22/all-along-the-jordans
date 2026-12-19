const get = (id) => document.getElementById(id);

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
