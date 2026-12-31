---
id: print-dots
name: Print under a loupe
kind: look
technique: four-colour print dots from Paper Shaders, drawn twice, once enlarged inside the loupe
library: "@paper-design/shaders, Apache-2.0, https://github.com/paper-design/shaders"
weight: 28 KB gzip of code and a picture of 57 KB; fonts come on top
status: draft
---

## What it does

A photo printed in cyan, magenta, yellow and black dots. Drag the loupe, click the sheet or use the arrow keys: it shows the dots seven times larger and says how much of each ink lies under its middle. When the page opens and whenever the loupe comes to rest, the loupe prints its spot again, one ink after another: cyan, then yellow on top, and it turns green. An ink can also be unticked. Without this, dark green looked like green dots, because black fills the gaps. Newspaper or Magazine changes the size of the dots.

## When to use

Printers, newspapers, posters, comics, anything about colour or making pictures. The gesture explains something true.

## When not to use

Product photos people must judge, faces at small size, text inside the picture.

## Numbers

| Constant | Value | Controls |
|---|---|---|
| `ZOOM` | 7 | How much the loupe enlarges |
| `KEY_STEP` | 0.03 | One arrow key, as a part of the sheet; Shift four times as far |
| `BARE_MS` / `INK_MS` / `HOLD_MS` | 350 / 450 / 550 | Bare paper, one ink arriving, time to look at it. An ink under 4 % takes no turn |
| `CONTRAST` | 1.12 | Contrast of the print; the ink numbers use the same sum |
| dot size | .62 newspaper, .34 magazine | The library's `u_size` |

The inks are the picture's own values under the loupe, worked out like the shader does it. They are not a printer's profile.

## Simpler version

The dotted picture as a normal image, and a second enlarged one shown on tap.

## Reduced motion

The loupe does not print by itself and "Print again" is not shown. The tick boxes take an ink out at once.

## Without WebGL or script

The plain photo. Loupe, controls and the sentence about dragging are gone.

## What it costs

Draws while the loupe prints (two to four seconds) or something changes, nothing at rest. Up to 4 million pixels for the sheet, because dots need sharp edges. Measured in headless Chrome on a Mac, 31 December 2026.

## Not checked

Safari, Firefox, a real phone, a weak graphics chip, a screen reader. The picture is a still of this repository's own scene `fall-and-pile`, with its greens made stronger.
