const canvas = document.querySelector("canvas"),
  ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;
// The Flash projector uses numeric bitmap slots. Keep this order stable.
const pictures = [
  "lossless_293_429x337",
  "lossless_271_57x51",
  "lossless_306_221x229",
  "lossless_286_55x53",
].map((name) => {
  const image = new Image();
  image.src = "assets/images/" + name + ".png";
  return image;
});
function rect(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), w, h);
}
// Integer scanlines keep silhouettes crisp at non-native display sizes.
function oval(x, y, w, h, color) {
  for (let i = -h; i <= h; i++) {
    const radius = Math.round(w * Math.sqrt(1 - (i * i) / h / h));
    rect(x - radius, y + i, 2 * radius + 1, 1, color);
  }
}
