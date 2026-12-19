// The scene owns the action buttons until the last line hands control back to combat.
const scenes = {
  intro: [
    [
      "Guy  /  Foot Locker",
      "Dude! I just bought the LAST pair of red Jordans! Cost me an arm and a leg, but it was freaking worth it!",
      "Grab the box",
    ],
    [
      "Dark Lord",
      "You don’t deserve the power of these Jordans. I shall make them mine!",
      "Go after him",
    ],
    [
      "Guy",
      "NOOOOOO!!! I’ll get them back, you cape ’n’ hood wearing freak!",
      "Follow the footprints",
    ],
    [
      "The road to the Black Throne",
      "The thief vanished into the woods. Three guards blocked the cave and three more guarded the bridge. Guy still had the receipt.",
      "Start the journey",
    ],
  ],
  challenge: [
    ["Guy", "Hey, tin can. Give me back my red Jordans."],
    [
      "Dark Lord",
      "I have conquered three kingdoms. These are the first shoes I’ve ever owned that don’t squeak.",
    ],
    ["Guy", "I heard you all the way across the mall.", "Fight the Dark Lord"],
  ],
  reveal: [
    [
      "Dark Lord",
      "You want your shoes back? Fine. Let’s see what’s left of you to wear them.",
      "Stand your ground",
    ],
    ["Guy", "Man, that’s bright.", "Put on the shades"],
    ["Dark Lord", "HE BLOCKED IT?! That blast split a mountain!"],
    [
      "Dark Lord",
      "Wait. Those are the SHADELESS SHADES! How the HELL did you get those?!",
    ],
    ["Guy", "I’ll tell you when I get my Jordans back.", "Resume the fight"],
  ],
  ending: [
    [
      "Dark Lord",
      "Fine. Take your Jordans. Just tell me where you found those shades.",
      "Lace up",
    ],
    ["Guy", "Gas station. Two for five.", "Walk home"],
    [
      "Epilogue  /  Back in red",
      "The throne room falls silent. A pair of red Jordans rests in the moonlight.",
      "Play again",
    ],
  ],
};
function scene(name, step = 0) {
  if (projection?.duel)
    projection.entry = name === "challenge" ? [0, 3, 4][step] : undefined;
  const lines = scenes[name];
  const [speaker, line, label] = lines[step];
  const intro = name === "intro",
    ending = name === "ending";
  state.charging = name === "reveal" && step < 2;
  if (step === 0) state.chargeStart = performance.now();
  get("skip").hidden = false;
  get("skip").onclick = () => {
    if (projection?.duel) projection.entry = undefined;
    if (intro) return scene("intro", 3);
    if (ending) return scene("ending", 2);
    if (name === "reveal") {
      state.charging = false;
      state.shades = true;
    }
    screen(
      state.shades
        ? "Shadeless Shades equipped. Strike and Burst gain 50% damage."
        : "The Dark Lord draws his greatsword.",
    );
  };
  if (intro) {
    state.storeStep = step;
    state.escapeTime = performance.now();
  }
  state.title = intro;
  state.trail = intro && step === 3;
  state.home = ending && step === 2;
  if (state.home) {
    projection = { victory: true, start: performance.now() };
    document.body.classList.add("archive");
  }
  state.shoes = ending && step >= 1;
  if (name === "reveal" && step === 2) {
    state.shades = true;
    tone(920);
  }
  document.body.classList.toggle("cover", intro || ending);
  get("place").textContent = {
    intro: step < 3 ? "Foot Locker  /  Release day" : "The chase",
    challenge: "The Black Throne",
    reveal: `Dark Lord • ${state.enemy} / ${state.max} HP`,
    ending: "Victory • " + foes.length + " / " + foes.length,
  }[name];
  get("route").textContent = step + 1 + " / " + lines.length;
  get("intent").textContent = speaker;
  get("story").textContent = line;
  get("actions").replaceChildren();
  const detail =
    name === "reveal" && step === 2
      ? "Blast blocked · 0 damage · +50% power"
      : state.shades && !ending
        ? "Shadeless Shades · +50% Strike & Burst"
        : intro
          ? ["Purchase complete", "He’s getting away!", "The chase begins", ""][
              step
            ]
          : ending && !state.home
            ? "Red Jordans recovered"
            : "";
  if (intro && step === 3) {
    get("skip").hidden = true;
    button("Original story", "Six mobs · 2013 ending", () => {
      foes = classic;
      begin(encounter());
    });
    button("Long route", "Nine mobs · World Breaker", () => {
      foes = extended;
      begin(encounter());
    });
    return;
  }
  if (ending && step === 2) get("skip").hidden = true;
  button(label || "Next ▸", detail, () => {
    if (name === "reveal" && step === 1)
      return charge("hero", () => scene("reveal", 2));
    if (name === "challenge" && step === lines.length - 1)
      return charge("lord", () => {
        projection.entry = undefined;
        screen("The Dark Lord draws his greatsword. Watch for heavy hits.");
      });
    if (step + 1 < lines.length) return scene(name, step + 1);
    if (ending) return startStory();
    if (intro) return begin(encounter());
    screen(
      state.shades
        ? "Shadeless Shades active. Strike and Burst now deal 50% more damage."
        : "The Dark Lord draws his greatsword. Watch for heavy hits.",
    );
  });
}
function startStory() {
  leaveArchive();
  foes = classic;
  state = encounter();
  won = false;
  scene("intro");
}
