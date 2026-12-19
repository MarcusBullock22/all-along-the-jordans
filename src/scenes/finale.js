// Original mode follows DarkLordCastle, Zone3_Final_Battle and FINAL.
// The FLA advances the parent timeline on clicks. Child clips run at 24 fps.
let projection = null;
const stage = document.getElementById("stage"),
  pen = stage.getContext("2d");
function openCastle() {
  foes = classic;
  state = encounter(classic.length - 1);
  document.body.classList.remove("cover", "cinematic");
  document.body.classList.add("archive");
  get("reset").disabled = false;
  panel(0, 0);
}
function leaveArchive() {
  document.body.classList.remove("dueling");
  projection = null;
  document.body.classList.remove("archive");
}
// Flash grouped the ellipsis and both hand-drawn auras into vector layers.
// Filter only these groups, leaving the separate character artwork intact.
const legacyOverlays = new Set([98, 103, 139]);
function panel(chapter, index) {
  document.body.classList.remove("dueling");
  // Read speakers before stripping Flash UI. Reaction bubbles group text with a shape.
  const layers = archive.scenes[chapter][index];
  const reaction = layers
    .flatMap(([, v]) => (Array.isArray(v) ? v : []))
    .find(([, v]) => v?.text)?.[1].text;
  const list = layers.filter(([, v]) => {
    if (Array.isArray(v))
      return !v.some(
        ([, part]) => part?.text || (chapter === 1 && legacyOverlays.has(part)),
      );
    if (typeof v === "string")
      return (
        !v.startsWith("Battlefields_Backdrops/") &&
        !v.includes("text_box") &&
        !v.startsWith("All_Buttons/") &&
        v !== "replay_btn"
      );
    return !v?.text;
  });
  const last = index === archive.scenes[chapter].length - 1;
  const complete = chapter === 1 && last;
  projection = {
    victory: complete,
    list,
    // The two lines of the summons share one continuous animation.
    start:
      chapter && index === 9 && projection?.index === 8
        ? projection.start
        : performance.now(),
    chapter,
    index,
  };
  const dialogue =
    layers
      .filter(([, v]) => v?.text)
      .map(([, v]) => v.text.replace(/\r/g, " "))
      .join(" ")
      .replace(/\s+/g, " ")
      .trim() ||
    reaction ||
    "";
  get("place").textContent = chapter ? "FINAL" : "Dark Lord Castle";
  // The new blast includes the impact, so skip the old silent impact frame.
  get("route").textContent = chapter
    ? (complete ? 14 : index + 1) + " / 14"
    : index + 1 + " / " + archive.scenes[chapter].length;
  get("intent").textContent = complete
    ? "Game Complete?"
    : layers.some(
          ([, v]) => typeof v === "string" && v.includes("guy_text_box"),
        )
      ? "Guy"
      : reaction && dialogue === reaction
        ? "Guy"
        : dialogue.length > 1
          ? "Dark Lord"
          : "";
  if (complete) state.shoes = true;
  get("story").textContent = complete
    ? "The throne room falls silent."
    : dialogue;
  get("actions").replaceChildren();
  get("skip").hidden = last;
  get("skip").onclick = () => (chapter ? panel(1, 14) : duel());
  button(complete ? "Replay" : last ? "Fight" : "Next ▸", "", () =>
    complete
      ? startStory()
      : last
        ? duel()
        : panel(chapter, chapter && index === 12 ? 14 : index + 1),
  );
}
// Both campaigns use the regular turn resolver and the same accessible controls.
function duel(next = encounter(foes.length - 1)) {
  state = next;
  projection = { duel: true, start: performance.now() };
  document.body.classList.add("archive", "dueling");
  screen("The Dark Lord draws his greatsword. Watch for heavy hits.");
}

function drawArchive(t) {
  const p = projection;
  const ms = reduced.matches ? 6000 : Math.max(0, t - p.start);
  if (p.victory) return drawVictory(ms);
  if (cut) {
    const elapsed = t - cut.start;
    if (elapsed >= (cut.kind === "hero" ? blastDuration : 2550))
      return finishCut();
    return renderHall({ spell: cut.kind, ms: elapsed });
  }
  if (p.entry !== undefined) return renderHall({ ms, entry: p.entry });
  if (p.duel)
    return renderHall({
      ms,
      battle: true,
      progress:
        busy && !reduced.matches ? Math.max(0, (t - started) / duration) : 1,
    });
  if (!p.chapter) return renderHall({ ms, entry: p.index });
  // Keep the original close-ups and ending card. Replace the hand-drawn
  // charge, speed lines and blast with the same spell used during combat.
  if ([8, 9, 12].includes(p.index))
    return renderHall({
      ms,
      spell: p.index < 12 ? "aura" : "final",
    });
  pen.save();
  const zoom = 1.04 + 0.06 * Math.min(ms / 1800, 1);
  pen.translate(275, 200);
  pen.scale(zoom, zoom);
  pen.translate(-275, -200);
  drawCastle(pen);
  throne(false);
  project(pen, p.list, Math.floor(ms * 0.024));
  pen.restore();
}
