// Exactly one renderer owns the canvas on each frame.
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

function frame(t) {
  if (projection) {
    drawArchive(t);
  } else if (cut) {
    cinemaFrame(t);
  } else {
    const progress = Math.min(1, Math.max(0, (t - started) / duration));
    paint(
      state,
      reduced.matches ? 0 : t,
      reduced.matches ? 1 : progress,
      move,
      won,
    );
  }
  requestAnimationFrame(frame);
}

startStory();
Promise.all(pictures.map((pic) => pic.decode())).then(() =>
  requestAnimationFrame(frame),
);
