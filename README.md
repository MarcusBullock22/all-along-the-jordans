# All Along the Jordans

[Play in your browser](https://marcusportfolio-six.vercel.app/games/jordans/index.html) · [Original Flash game and storyboards](https://github.com/MarcusBullock22/game-development-archive)

Guy buys the last pair of red Jordans. The Dark Lord steals them. Fight through three stages and reach the throne room to take them back.

Run `python -m http.server 8000` from this directory and open http://localhost:8000. Use the arrow keys or on-screen controls to move. Choose an ability each turn during combat.

## Where to make changes

| Task | Start here |
| --- | --- |
| Follow startup and the animation loop | [main.js](src/main.js) |
| Adjust damage, focus, potions or enemy order | [combat.js](src/gameplay/combat.js) |
| Change how turns and encounters progress | [encounters.js](src/gameplay/encounters.js) |
| Change movement between zones | [journey.js](src/gameplay/journey.js) |
| Edit the prologue, route choice or long-route dialogue | [story.js](src/scenes/story.js) |
| Adjust the original castle sequence and ending | [finale.js](src/scenes/finale.js) and [victory.js](src/scenes/victory.js) |
| Change Guy, the Dark Lord or the sword | [Characters](src/characters) |
| Adjust the Shades, blast or spell animations | [Effects](src/effects) |
| Draw backgrounds, monsters or battle frames | [Rendering](src/rendering) |
| Change health bars, action buttons, keyboard controls or sound | [Interface](src/ui) |
| Adjust layout and responsive styles | [game.css](styles/game.css) |

## How a turn works

1. The [HUD](src/ui/hud.js) creates the available action buttons. Keyboard shortcuts activate those same buttons.
2. The encounter controller locks input and calls `resolve` in the combat rules. It waits for the hit animation before advancing the story or restoring input.
3. The frame loop draws the current battle, cutscene or castle sequence. The original route uses the Flash timeline for the finale. The long route uses the scripted reveal.

[The entry page](index.html) loads deferred classic scripts in order. They share a browser scope so the game also works when opened directly from disk. Keep startup last. The generated [Flash data](assets/data) feeds the projector and sprite renderer. Preserve the bitmap order in [canvas.js](src/rendering/canvas.js) when replacing [images](assets/images).

## Verify a change

Run `node --test tests/game.test.js` with Node.js 20 or newer. No package installation is required. The tests check script parsing, bitmap paths and boss damage on both routes.

In a browser, open and close Help, choose a route, clear a stage and walk to the marker. Check the half-health transition, ending and replay on each route.

## Publish the portfolio copy

The [portfolio](https://github.com/MarcusBullock22/engineering-portfolio/tree/main/public/games/jordans) serves a separate static copy. Copy `index.html`, `src/`, `styles/` and `assets/` together into `public/games/jordans/`. Verify the nested game URL before removing obsolete files from that copy.
