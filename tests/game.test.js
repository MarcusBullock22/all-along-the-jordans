const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync, existsSync } = require("node:fs");
const { join } = require("node:path");
const vm = require("node:vm");

const file = (path) => join(__dirname, "..", path);
const read = (path) => readFileSync(file(path), "utf8");

test("the page loads each script once and starts the game last", () => {
  const html = read("index.html");
  const paths = Array.from(
    html.matchAll(/<script[^>]+src="([^"]+)"/g),
    (m) => m[1],
  );
  assert.equal(paths.at(-1), "src/main.js");
  assert.equal(new Set(paths).size, paths.length);
  for (const path of paths) new vm.Script(read(path), { filename: path });
  assert.ok(
    html.includes('href="styles/game.css"') &&
      existsSync(file("styles/game.css")),
  );
});

test("all four Flash bitmap slots have an image", () => {
  const context = {
    document: { querySelector: () => ({ getContext: () => ({}) }) },
    Image: class {},
  };
  const images = vm.runInNewContext(
    read("src/rendering/canvas.js") + "\npictures",
    context,
  );
  assert.equal(images.length, 4);
  for (const image of images) assert.ok(existsSync(file(image.src)), image.src);
});

// Evaluate the browser's actual rules with a fresh roster for each route.
for (const route of ["classic", "extended"]) {
  test(
    route + " keeps excess damage at half health and prevents a final counter",
    () => {
      const rules = read("src/gameplay/combat.js");
      const { boss, resolve } = vm.runInNewContext(
        rules +
          `\nfoes = ${route}; ({boss: encounter(foes.length - 1), resolve})`,
      );
      boss.enemy = 101;
      const hit = resolve(boss, 0);
      assert.ok(hit.reveal);
      assert.equal(boss.enemy, 101 - hit.damage);
      assert.equal(hit.loss, 0);
      boss.shades = true;
      assert.equal(resolve(boss, 0).reveal, false);
      boss.enemy = 1;
      assert.equal(resolve(boss, 0).loss, 0);
      assert.equal(boss.enemy, 0);
      assert.equal(boss.retaliates, false);
    },
  );
}
