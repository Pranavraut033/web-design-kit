# Choosing and setting type

Read this when a design needs fonts, or when the owner asks about fonts alone. For fonts alone, do steps 0 and 1 of the
skill, then this page: keep the project's colours and layout as they are.

Lines with a link were read on 28 December 2026. The rest is craft advice, not a measured result.

## 1. Look at lettering before looking at fonts

Go back to the anchor and ask how words were made there. Painted on a van, stamped on a sack, typed on a delivery note,
cut into stone, set in metal for a timetable? The way it was made gives the features to search for:

| Made by | Look for |
|---|---|
| Brush or sign painter | strokes that swell, wide round letters, some bounce |
| Stamp, stencil, crate | condensed, heavy, blunt ends, gaps |
| Typewriter, till, form | even widths, open shapes, plain figures |
| Engraving, stone, certificate | sharp thin strokes, wide capitals |
| Road, station, machine label | open shapes, clear figures, no charm |
| Small print, newspaper | sturdy, narrow, tall small letters |

Write one line: "The lettering here is ___ because it was ___, so I need ___." Search with those words, not with
"modern" or "elegant".

## 2. Shortlist three, and do not take the first

The first font that comes to mind comes to every agent's mind. Inter and Roboto are the known ones, but there is a second
row: of 59 pages in this kit's own tests, for quite different products, 9 used Bricolage Grotesque and 8 used Archivo.
They are good fonts. They need the same written reason as Inter.

- Three candidates for the main face, from three different kinds, not three similar sans.
- One family often does both jobs, if its widths and weights differ enough.
- A second family must do something the first cannot. Two that nearly match look like a mistake. At most two.
- System fonts chosen on purpose are a fair answer when nothing may be downloaded. Name the fallbacks for Windows and
  Android too, since they will look different there.

## 3. Try them with the real words

Never judge a font by its name or its specimen page. Set the page's own headline, one real paragraph, a button, and a
line with a price, date or number. Put the three next to each other at real size, on a wide screen and at 375 px, and
look at a screenshot. **Trying a font from a website means a download or an outside request: get the owner's yes first**,
naming the font, where it comes from and its size.

Reject a font when:

- a letter the content needs is missing: ä ö ü ß, é, ł, ₹, €, or a whole script. A missing letter falls back to another font
  in the middle of a word;
- the weight is not in the file. The browser then fakes bold or italic. `font-synthesis: none` shows it;
- I, l and 1, or O and 0, look alike where people read codes, amounts or names;
- figures jump in a table or a timer, and `font-variant-numeric: tabular-nums` changes nothing;
- the paragraph is tiring at 16 px, however good the headline looks.

If the owner is there, show the picture of all three and say which you would take. If not, choose and keep the picture.

## 4. Set it well

This matters as much as which font it is.

- **Few sizes, far apart.** Four or five for a page. The headline should be clearly the largest thing, not one step up.
- **Large type goes tighter, small type looser.** Headline line height about 1.0 to 1.15, text about 1.45 to 1.65. Tighten
  letter spacing only on large type; open it a little on small capitals.
- **Lines of about 45 to 75 characters** for reading. Set it with `max-width` in `ch`.
- **Break headlines on purpose.** `text-wrap: balance`, then read it at phone width: no single word left alone, no long
  German word pushed off the edge.
- **Growing sizes keep a `rem` part**, such as `clamp(2rem, 1.2rem + 4vw, 5rem)`. Text sized only by the window can stop
  growing when someone zooms, which is a
  [known accessibility failure](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html).
- **Real quotes, dashes and signs** for the page's language: “English”, „Deutsch“, 3 × 4, not 3 x 4.

## 5. Licence and files

- **Read the licence that comes with that font.** "Free" often means free to try. Check web use, commercial use and
  whether the files may sit in a public repository. Never take a font from another company's site.
- **SIL Open Font License:** hosting on a website is allowed, and the licence text should travel with the files. Cutting a
  font down to fewer characters counts as changing it, and a changed font may not keep a name its maker has reserved
  ([OFL FAQ](https://openfontlicense.org/ofl-faq/), 1.8, 1.10, 2.6). Look for "Reserved Font Name" in the licence before
  you subset, and rename the font if there is one.
- **Store the files with the site,** as WOFF2. A link to a font host sends every visitor's address to that company, which is
  a privacy question for `gdpr-audit`.
- **Only what is used.** One variable file can replace several weights, but
  [is not always smaller](https://web.dev/articles/font-best-practices): compare. Preload only the font of the first screen.
- **No jump when it loads.** Give the fallback `size-adjust`, and `ascent-override` where supported, so it takes the same
  space ([web.dev](https://web.dev/articles/css-size-adjust)). Check in the browser that the page does not move.

## In a phone or desktop app

Sections 1 to 3 hold, except the CSS properties and px sizes in section 3: try the font in the app at its own sizes. The rest differs:

- **The system font is a normal choice for reading text and controls.** It fits the platform and, set through the platform's text styles, follows the person's text size where the system has one (native Mac apps don't).
  Spend the brand's own face on what is large and rare: a title, an amount, an empty screen.
- **An own font must still grow with the system text size.** How: `ui-builder`'s `references/native-apps.md`.
- **The licence must allow putting the font inside an app.** That is often a separate permission from web use.
- Ship the font with the app. `ch`, `clamp()`, WOFF2 and `document.fonts` below and above are for the web.

## 6. Check

- The font really loaded: `document.fonts.check('700 1em "Name"')` alone can mislead when the name is unknown, so also see
  a request for the file with status 200 and look at the letters.
- Block the font file: the page still reads, and nothing overlaps.
- Zoom to 200%: headlines grow and nothing is cut off.
- Swap test for type: set the headline in the font of a rival product. If nobody would notice, go back to section 1.

Report the fonts, the reason in one line, licence and source, files and sizes, and what you did not see (Windows, Android,
other languages).
