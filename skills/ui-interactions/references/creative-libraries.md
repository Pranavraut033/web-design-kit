# Libraries for a look you would not draw by hand

Moving colour, print dots, liquid metal, hand-drawn lines, things with weight. Good free libraries do these better than a first
attempt from scratch. For a button, a menu or a list, use the entries and no library.

## When to reach for one

- **The page's main picture, once.** One look per page, tied to what the product is. A second one makes both ordinary.
- **After the owner's yes.** Say what it adds for the visitor, roughly how heavy it is and what you would do without it.
- **Not** behind long text, in an app people use all day, or where CSS does nearly the same (a still gradient, a mask, a blend mode).

## Pick by the look

| Look wanted | Library | Licence | Mind |
|---|---|---|---|
| Liquid metal, print dots, grain, dithering, paper, fluted glass, water, smoke, light rays, soft gradients on a flat surface | `@paper-design/shaders`; in React `@paper-design/shaders-react` | Apache-2.0 | [Code](https://github.com/paper-design/shaders). No other packages needed. Any 0.0.x release may change names |
| A soft gradient with real folds and light, in React | `@shadergradient/react` | MIT | [Code](https://github.com/ruucm/shadergradient). Brings three.js with it, so only when 3D is there anyway |
| Real objects, light and shadow | `three`; in React `@react-three/fiber` with `@react-three/drei` for ready parts | MIT | Read `realistic-scenes.md`, start from `scenes.md` |
| Glow, depth blur or film grain over a 3D scene | `postprocessing` | Zlib | Often one three.js version behind, see below |
| Things that fall, knock and pile up in 3D | `@dimforge/rapier3d-compat` | Apache-2.0 | About 2 MB. The scene `fall-and-pile` uses it |
| The same, flat: tags, letters, stickers | `matter-js` | MIT | Few releases. Works; expect no quick fixes |
| Boxes, arrows and charts that look drawn by hand | `roughjs` | MIT | Under 9 KB by its own count. Fix the `seed`, or every redraw wobbles |
| A pen line that gets thicker and thinner | `perfect-freehand` | MIT | Gives you the outline; you draw it |
| Long sequences, scenes tied to scrolling | `gsap` | [Its own, free](https://gsap.com/community/standard-license/) | Not MIT: read it when the product is itself an animation tool |
| Springs, layout changes and gestures in React or Vue | `motion` | MIT | `motion-v` for Vue |
| Sequences and drawn SVG lines, without a framework | `animejs` | MIT | Browser features may already be enough |
| Light smoothing of the scroll wheel | `lenis` | MIT | Rarely needed. Never change distance or direction |
| Hundreds of moving pictures on a flat canvas | `pixi.js` | MIT | Too much for one effect |
| An animation a designer already made in After Effects | `lottie-web` | MIT | Plays a file; needs the file |

Not here does not mean not allowed. Check a new one the same way: licence, last release, whether anybody answers its issues, size.

## Always the newest, and one that fits

1. **Never write a version from memory.** Install `name@latest`. Then read the README and the types of the version **you just
   installed**: names in your memory, and in our demos, may be older.
2. The project's waiting period stays (`min-release-age=7`, see `marketing-website`'s `engineering.md`). npm then takes the newest version
   that is at least a week old. That is wanted: harmful versions are often found within days.
3. **The newest of each may not fit together.** On 31 December 2026 the newest `postprocessing` refused the newest `three`. When
   npm stops with `ERESOLVE`, take the older version of the one the other names, never `--force`, and write down why.
4. The lockfile goes into git, so the live site only changes when somebody updates and looks.
5. In an existing project, use what is installed. A new major version is a job of its own, with the owner's yes.

## Make it this product's

Everybody has seen the default settings. What makes the look yours:

- **Start from a real thing:** molten type for a foundry, print dots for a newspaper, colour drawing out of a flower for tea. If you
  cannot name the thing, choose another look.
- **Your own colours, named after something.** Purple into blue is what everybody gets.
- **Let the hand or a fact drive it:** heat, minutes, distance, what is in stock. A loop that only runs is wallpaper.
- **Turn it down.** Halve speed and distortion before judging.

Three to open and use, all with Paper Shaders: `https://webdesignkit.pranavraut.dev/looks/<id>/demo`. Numbers and limits are in
`library/looks/<id>/entry.md`, in this skill's folder.

| Demo | What it does | Code, gzip |
|---|---|---|
| `melting-type` | A cast metal letter. Hold to melt, let go and it sets | 12 KB |
| `print-dots` | A picture in four inks, with a loupe that shows the dots and counts the ink | 28 KB, picture 57 KB |
| `steeping-tea` | Colour drawing out into water, by the minute. Stir it | 27 KB |

## What the library leaves to you

- **Pixels.** Paper Shaders draws up to 8.3 million by default. For something soft, 1 to 2 million look the same and spare the battery.
- **Rest.** At speed 0 it stops drawing: go there when nothing is happening. Paper Shaders also stops off screen; check others.
- **Reduced motion.** One still picture; the controls change it at once. Movement longer than five seconds needs a pause button.
- **No WebGL, or the picture is lost.** Real page content underneath, text that does not ask for a gesture that is not there, and space
  kept for controls that appear later, so nothing jumps.
- **Words stay text.** The canvas is hidden from screen readers; what it says is also in the page.
- **Size.** Build with and without it and compare. The size npm shows is not what a visitor downloads.
- **Look at the movement,** not at one picture: `auditor`'s `scripts/record.mjs`.

## Traps

- **"Glass" that bends the page behind it** often works from a screenshot of the page: text underneath goes stale and scrolling lags. Try
  `backdrop-filter` first, and say what it cannot do.
- **Read the licence file,** not the badge. "MIT + Commons Clause" lets the owner use a component in a site but not sell or pass on
  the component. PolyForm Shield forbids products that compete with the maker. Neither is open source; tell the owner.
- **Copied snippets** from galleries and videos have no licence unless one is written there. Take the idea, find the library.
- **Files from another company's server** (a script tag to a CDN) tell that company who visits. Install the package.

## Credit

Keep the licence text the package brings, and name the library with a link in the README or on the page's credits, also where the licence
does not ask for it.
