---
name: site-media
description: Plan, source, make and prepare the pictures, video and sound of a marketing page - product screenshots, device frames, hero image or looping video, scroll image sequences, cut-outs, 3D model files, illustrations, icons, social share image, favicons, UI sounds - with a licence line for each. Use for "make the hero video", "we need an OG image", "our link preview has no picture", "add favicons", "compress these images", "cut out this product", "find a free photo", "add a click sound". Not for motion built in code (ui-interactions), brand colours and type (brand-first-design), meta tags (rank-and-cite), load-speed audits (page-speed), or a whole page (marketing-website).
metadata:
  author: Pranav Raut
---

# Site media

One job: every picture and sound on the page exists, is the right weight and format, and has a known
source. Code that moves or plays them belongs to the page build.

## Rules that hold throughout

- **Order of preference:** the owner's real assets, then free licensed libraries, then generation.
- **STOP** means: show what will happen (what is sent, to whom, the cost, what changes), then wait
  for the owner's yes. One yes covers one run. STOP before: any paid call; any generation or upload
  that sends a prompt, image or screenshot to an outside service, free ones included; creating an
  account; installing a package or model; deleting or overwriting an existing asset; changing the
  owner's copy.
- **Never fake the product.** An AI-made or mocked-up product image is labelled for the owner and is
  never presented as a real screenshot. Never invent screens, data, results, logos or endorsements.
- **Every asset gets a manifest line**, including the owner's own.
- Assets are stored with the site. Never hotlink.

## Workflow

### 1. List what the page needs
Read the page plan, or the page itself. Write one row per asset: section, what it must show,
kind, display size, and whether it is on the first screen. Cut any asset with no job.
With brand tokens from `brand-first-design`, use them for backgrounds, frames and illustrations.

### 2. Take stock of what exists
Look in the repo and ask once for what is missing: logo (vector if any), screenshots, photos,
footage, brand sounds. Ask who made each one and whether it may be used on a public site.

Screenshots come from the real product, running with demo data. Capture at twice the display size
with a browser or screenshot tool. Check every one for names, emails, keys and customer data; if it
has any, recapture with demo data. Draw device frames in CSS or SVG, or use a frame with a recorded
licence.

### 3. Fill the gaps
1. **Free libraries.** Check the licence on the file's own page, not only the site's summary.
   See `references/sources-and-licences.md`.
2. **Generation**, only for what is still missing.
   - With a media-generation skill, if one is installed: call it and name the job (find or make an
     image, a clip, a cut-out, an upscale, a 3D model, a sound). Always: search its library first,
     show prompts before generating, show the cost of every paid call and wait for a yes, and let
     the owner pick the take. Where its own rules are stricter, they win.
   - Without it, or if it reports it is unavailable: use libraries, code-drawn SVG or CSS art, the
     owner's own recording, and ffmpeg. Any other generator is a STOP, with its licence terms read
     and recorded first.

Do not use GIFs or stickers whose commercial rights are not recorded. You cannot hear: the owner
picks every sound.

**A character or mascot, only if the owner wants one:** SVG with named parts (head, brows, eyelids, mouth)
is the easiest to move and recolour. Show a few clearly different ones, large and at favicon size, and
let the owner choose. Do not imitate another product's mascot. It stands still with reduced motion.

### 4. Prepare each file
Follow the formats in marketing-website's `references/tech-guardrails.md` when present. Commands are
in `references/commands.md`. Keep originals outside the published folder and write new files.

| Use | Deliver |
|---|---|
| Photo, screenshot | AVIF or WebP plus a fallback, at layout sizes; `width` and `height` set |
| Hero image | Same, **not** lazy, `fetchpriority="high"` |
| Below the first screen | Same, `loading="lazy"` |
| Looping hero video | Short, silent WebM and MP4, poster image; `loop muted playsinline`, no `autoplay`; script starts it unless reduced motion; own buttons, never `controls` |
| Scroll-scrubbed sequence | Numbered WebP frames at one size, plus a still for reduced motion |
| Cut-out, moving or still | WebP or PNG with alpha; video with alpha needs two files |
| WebGL hero model | Compressed GLB, plus a still shown before it loads and if it cannot |
| Icons | One SVG set, one style |
| Share image | 1200 x 630 PNG or JPEG |
| Favicons | PNG icon, `favicon.ico`, touch icon, manifest icons |
| UI sounds | Very short files, MP3 or Opus |

**No native video controls.** Never put `controls` on a `<video>`: the browser's grey bar looks
different everywhere and belongs to no brand. Draw the buttons on the page, in the site's own style
(`references/commands.md` has a tested set):
- **Play and pause, always.** A video that starts by itself needs it however short the clip,
  because the motion runs past 5 seconds (WCAG 2.2.2).
- **Sound on and off, only if the file has sound.** It starts muted. No sound track, no button.
- **Bigger, only if the detail is hard to see at its size.** It opens in a dialog on the same page,
  with a visible Close button and Escape. Never a new page or tab with no way back.
- **A film people sit and watch** (a talk, a tutorial) also needs a seek bar, and captions if anyone
  speaks.

Every button has a text name, works by keyboard and is at least 44px high. To show a web page rather
than a film of it, use the page itself in an `<iframe>`, with the same Bigger button.

Set a weight limit for video, sequences and models with the owner, then report real sizes against it.

### 5. Sound
Add sound only if the owner asked for it or agreed to it. It never plays before a click, there is a
visible off switch, the choice is remembered, and the page makes full sense without it.

### 6. Write the manifest
One file in the repo, outside the published folder (for example `ASSETS.md`). Format in
`references/sources-and-licences.md`. Put required credits where the licence says they must show;
show the owner that visible text first.

### 7. Hand off
Give the build the paths, sizes, alt text and loading behaviour. `rank-and-cite` (if installed)
owns the share-image and other meta tags. `ui-interactions` (if installed) owns scrubbing, 3D
movement and the sound toggle's feel.
When `marketing-website` runs this, it is its step 4: after the words, before the build.

### 8. Check the files, then the page
**Files, always:** dimensions, size, no audio track in the video, no location or camera data (the
metadata check in `references/commands.md`), and alpha on a scratch page. A film whose sound was agreed
keeps its audio track.

**Page, when one exists:** open it at desktop and phone width. Search the source for `controls` on a
video. Press every video button, by mouse and keyboard, and come back from the bigger view. Check that each file loads from the
site itself, nothing jumps, reduced motion shows stills, no sound plays on load, and the tab icon
appears. Test alpha video in each target browser. Say which browsers you did not try.

With no page yet (under `marketing-website`), do not build one: hand the page checks to its step 12
and report them as not done.

## Report back
- assets made or prepared, with sizes, and the manifest path
- labelled AI-made or simulated images, and where each appears
- missing assets and unknown rights, each as `[NEEDS: what is missing]` for the owner
- paid calls made and what they cost
- what was not checked. Do not call the page accessible, compliant or passing.
