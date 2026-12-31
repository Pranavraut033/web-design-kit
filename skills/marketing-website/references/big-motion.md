# Big motion: 3D, particles, liquid, film

Read this in step 1, before you name the signature moment, and whenever the owner asks for 3D, particles or something
"alive". Small effects such as a button or a menu are step 7's business, not this page's.

## 1. Does the page need it?

Start from the product, not from the effect. Most pages are better with good photos and small movements.

| Situation | What to do |
|---|---|
| People want to turn, open or look inside the thing | Suggest a 3D object |
| The page needs a place or a mood: morning light, a workshop | Offer a drawn or 3D scene next to a simpler version |
| The product moves, pours, falls or makes something | Show that, as film if there is footage, else as a scene |
| Local service, shop, blog, most small businesses | Good photos. Do not raise 3D unless the owner does |
| App or dashboard | None, unless the data itself has three dimensions |
| Fast mode, or nobody there to answer | None of the heavy kinds. List it as an open idea |

## 2. Which kind

One main kind per page. The rest stays quiet.

| Kind | Good for | Careful |
|---|---|---|
| Particles | flour, dust in light, sparks, snow: something real and small | loose dots behind a headline are a known sign of an AI-made page |
| 3D object | shape, material, how it opens | faces, animals, plants, cloth and food look fake when built in code: use photos or film |
| Physics | things with weight that people pick up or knock over | the engine is about 1.6 MB: only when touching it is the point |
| Liquid, melting pictures | drinks, paint, change from one state to another | hard to read text over; heavy on phones |
| Light and shadow | rooms, time of day, lamps, windows | keep words readable at the darkest moment |
| Film or image sequence | real footage exists, or one fixed path | total weight; own buttons, no browser controls |
| Drawn lines, moving type, pattern | explaining a process; a brand with little to photograph | letters that arrive one by one cannot be read |

## 3. Ask by showing

Heavy kinds need the owner's yes before you build them: 3D, large particle scenes, liquid, physics, film. Show, do not
describe: a rough live sketch of the heavy version and of the simpler one, side by side, then one question in their words:

> I'd make the lamp turn as people scroll. It takes longer to build, makes the page heavier, and phones may need a simpler
> version. The other option is a short video. Which one?

To a developer, one line with the library, its size and the fallback is enough. A new library is a second yes (step 1).

## 4. Build it so it looks real

Describing a scene is not enough; light, material and weight have to be set on purpose. Before the first line of code read, if
installed, `ui-interactions`' `references/realistic-scenes.md`, and start from the nearest effect in its scene library.
Without it, keep this order: one plain grey object with one main light, something real to reflect and a soft dark patch where
it touches the ground; compare it with a photo of the real thing; then materials with uneven shine and slightly rounded edges;
then movement with true sizes that comes to rest; effects last.

Always: words are page text, not part of the picture. There is a still picture for reduced motion, for no WebGL and while it
loads. Movement that starts by itself has a pause button. It stops when off screen. A finger can still scroll past it.
