# Commands

**Output rule:** write all outputs into a new, empty output folder, and compare names with existing
files before copying anything into the site. Overwriting an existing asset is a STOP.

Checked 2026-12-23 with ffmpeg 9.0.1, cwebp, macOS `sips` and exiftool, on short synthetic test files.
Quality numbers are starting points: look at the result and compare sizes. Never write over an
original. Published files must not carry the owner's location or camera data: use the flags below,
start stills from the clean master under Images, and check the final files. Not run here: the `npm` and `gltf-transform` lines. Check your build with `ffmpeg -encoders`; builds differ.

Option docs: `man ffmpeg` (`-map_metadata`), `man sips` (`--matchTo`, `--resampleWidth`); MP4 flags https://ffmpeg.org/ffmpeg-formats.html ; cwebp
https://developers.google.com/speed/webp/docs/cwebp ; other options: `ffmpeg -h encoder=NAME`,
`ffmpeg -h filter=NAME`.

## Looping hero video

`-an` removes audio, `-movflags +faststart` moves the index to the front of the MP4, `-map_metadata -1`
stops location and comment tags being copied. CRF values from
https://web.dev/articles/replace-gifs-with-videos

```bash
ffmpeg -i in.mov -an -map_metadata -1 -vf "scale=1280:-2" -c:v libx264 -crf 25 -pix_fmt yuv420p -movflags +faststart hero.mp4
ffmpeg -i in.mov -an -map_metadata -1 -vf "scale=1280:-2" -c:v libvpx-vp9 -b:v 0 -crf 41 -pix_fmt yuv420p hero.webm
ffmpeg -i hero.mp4 -frames:v 1 hero-poster.png
cwebp -q 80 -metadata none hero-poster.png -o hero-poster.webp
```

### Buttons instead of native controls

Works for a silent loop and for a film with sound: leave out the Sound button when the file has no
sound, and the Bigger button when nobody needs it. The dialog is the same element on the page and
shown big, so the film keeps playing from where it was.

```html
<div class="film-slot">
  <dialog class="film" open aria-label="Product film">
    <video loop muted playsinline preload="metadata" poster="hero-poster.webp" width="1280" height="720">
      <source src="hero.webm" type="video/webm">
      <source src="hero.mp4" type="video/mp4">
    </video>
    <div class="film-buttons" hidden>
      <button type="button" data-do="play">Play</button>
      <button type="button" data-do="sound">Sound on</button>
      <button type="button" data-do="big">Bigger</button>
    </div>
  </dialog>
</div>
<style>
  .film-slot { aspect-ratio: 16 / 9; }
  .film { position: relative; display: block; width: 100%; height: 100%; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; background: #000; }
  .film:modal { position: fixed; inset: 0; width: 100vw; height: 100dvh; }
  .film video { display: block; width: 100%; height: 100%; object-fit: contain; }
  .film-buttons { position: absolute; right: 12px; bottom: 12px; display: flex; gap: 8px; }
  .film-buttons[hidden] { display: none; }
  .film-buttons button { min-height: 44px; padding: 0 16px; border: 1px solid #fff; border-radius: 6px; background: #111; color: #fff; font: inherit; font-weight: 600; line-height: 1; cursor: pointer; }
  html:has(.film:modal) { overflow: hidden; }
</style>
<script>
  document.querySelectorAll('.film').forEach(film => {
    const video = film.querySelector('video'), bar = film.querySelector('.film-buttons');
    const [playButton, soundButton, bigButton] = ['play', 'sound', 'big'].map(name => bar.querySelector(`[data-do=${name}]`));
    const label = () => {
      playButton.textContent = video.paused ? 'Play' : 'Pause';
      if (soundButton) soundButton.textContent = video.muted ? 'Sound on' : 'Sound off';
      if (bigButton) bigButton.textContent = film.matches(':modal') ? 'Close' : 'Bigger';
    };
    const play = () => video.play().catch(label);
    ['play', 'pause', 'volumechange'].forEach(type => video.addEventListener(type, label));
    playButton.addEventListener('click', () => (video.paused ? play() : video.pause()));
    soundButton?.addEventListener('click', () => { video.muted = !video.muted; });
    bigButton?.addEventListener('click', () => {
      if (film.matches(':modal')) return film.close();
      film.removeAttribute('open'); film.showModal(); bigButton.focus(); label();
    });
    film.addEventListener('close', () => { film.setAttribute('open', ''); label(); bigButton.focus(); });   // back in its place on the page
    bar.hidden = false; label();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) play();
  });
</script>
```

There is no `autoplay`: the script starts the video only when reduced motion is not set, otherwise
the poster stays until the visitor presses the button. Give the buttons the site's own colours and
type. For a film with sound, leave `-an` out of the commands above and add `-c:a aac` (MP4) or
`-c:a libopus` (WebM).

## Images

First make a clean master of each still (photo, screenshot, art) and run the later commands on it.
`sips` converts the colours to sRGB; `sidedata=mode=delete` then removes location and camera data,
and the colour profile with them, so keep this order. `-map_metadata -1` alone left the GPS position
in a PNG. `ffmpeg` also applied the rotation tag of a test JPEG, which a direct `cwebp` run did not.

```bash
sips -s format png -m "/System/Library/ColorSync/Profiles/sRGB Profile.icc" photo.jpg --out srgb.png
ffmpeg -i srgb.png -vf "sidedata=mode=delete" -map_metadata -1 -frames:v 1 in.png
```

`-resize W 0` keeps the aspect ratio. `cwebp -metadata none` (the default) drops metadata, the colour
profile too: on a Display P3 source that was not converted, the colours shift. Without `sips`,
`-metadata icc` keeps only the profile.

Export each layout width in AVIF and WebP, plus a JPEG fallback (PNG if it has transparency). These
widths suit an `in.png` at least 1600 px wide; for a narrower one, pick smaller widths, since these
commands would upscale it.

```bash
for w in 800 1600; do
  cwebp -q 80 -m 6 -resize $w 0 -metadata none in.png -o out-$w.webp
  ffmpeg -i in.png -vf "scale=$w:-2" -frames:v 1 -c:v libsvtav1 -crf 30 -pix_fmt yuv420p out-$w.avif
  sips -s format jpeg -s formatOptions 80 --resampleWidth $w in.png --out out-$w.jpg
done
# macOS alternative for the AVIF line, per width; in.png must be the clean master
sips -s format avif --resampleWidth 1600 in.png --out out-1600.avif
# fallback for an image with transparency, in place of the JPEG
sips -s format png --resampleWidth 1600 in.png --out out-1600.png
```

`sips` copies location data into its output from an uncleaned source. The `libsvtav1` and JPEG
outputs drop transparency: for cut-outs, use WebP with a PNG fallback.

The browser takes the first `<source>` it supports and otherwise the `<img>`
(https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/picture). Set `sizes` to the
width the image takes in the layout, and `width` and `height` to the fallback file's pixels. This is
a hero; below the first screen, replace `fetchpriority="high"` with `loading="lazy"`. The snippet was not
checked in a browser.

```html
<picture>
  <source type="image/avif" srcset="out-800.avif 800w, out-1600.avif 1600w" sizes="(max-width: 800px) 100vw, 800px">
  <source type="image/webp" srcset="out-800.webp 800w, out-1600.webp 1600w" sizes="(max-width: 800px) 100vw, 800px">
  <img src="out-1600.jpg" srcset="out-800.jpg 800w, out-1600.jpg 1600w" sizes="(max-width: 800px) 100vw, 800px"
       width="1600" height="900" alt="[NEEDS: alt text for this image]" fetchpriority="high">
</picture>
```

## Scroll-scrubbed sequence

Export PNG frames, then convert. Pick the fewest frames that still read smoothly and report the
total weight. The page draws them on a canvas (`drawImage`:
https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/drawImage).

```bash
mkdir -p seq && ffmpeg -i in.mp4 -map_metadata -1 -vf "fps=12,scale=1280:-2" seq/frame_%04d.png
for f in seq/*.png; do cwebp -quiet -q 75 "$f" -o "${f%.png}.webp"; done
du -ch seq/*.webp | tail -1
```

## Cut-outs

For footage or art on a flat green backdrop (for a still, make `green.png` as a clean master first, for its colours). Tune the two numbers (similarity, blend) and check the
edges on both a light and a dark background.

```bash
# still
ffmpeg -i green.png -frames:v 1 -vf "sidedata=mode=delete,chromakey=0x00FF00:0.12:0.05,format=rgba" -map_metadata -1 cut.png
cwebp -q 85 -alpha_q 100 cut.png -o cut.webp
# video: WebM with alpha
ffmpeg -i green.mp4 -an -map_metadata -1 -vf "chromakey=0x00FF00:0.12:0.05,format=yuva420p" -c:v libvpx-vp9 -b:v 0 -crf 35 cut.webm
# video: HEVC with alpha (macOS only)
ffmpeg -i green.mp4 -an -map_metadata -1 -vf "chromakey=0x00FF00:0.12:0.05,format=bgra" -c:v hevc_videotoolbox -alpha_quality 0.75 -tag:v hvc1 cut.mov
```

WebM alpha in Chrome: https://developer.chrome.com/blog/alpha-transparency-in-chrome-video
HEVC with alpha in Safari: https://developer.apple.com/videos/play/wwdc2019/506/
Offer both files and test transparency in Safari, Chrome and Firefox; source order and `type`
values decide which file each one picks, so try them. A solid box in any browser means: use a still
cut-out there. These encodes were not checked in a browser.

## 3D model (GLB)

Installing is a STOP. From https://gltf-transform.dev/cli

```bash
npm install --global @gltf-transform/cli
gltf-transform optimize in.glb out.glb --compress draco --texture-compress webp
```

Load the compressed file in the real viewer. If the viewer needs a decoder, serve it from the site.

## Share image

Meta recommends at least 1200 x 630, close to 1.91:1, under 8 MB
(https://developers.facebook.com/docs/sharing/webmasters/images/). Open Graph also defines
`og:image:width`, `og:image:height` and `og:image:alt` (https://ogp.me/). The crop is centred, so
keep words and faces away from the edges and look at the result. `in.png` is the clean master.

```bash
ffmpeg -i in.png -vf "sidedata=mode=delete,scale=1200:630:force_original_aspect_ratio=increase,crop=1200:630" -map_metadata -1 -frames:v 1 og.png
```

## Favicons and app icons

Start from a square master (512 x 512 or larger), made clean as under Images.

```bash
sips -z 512 512 master.png --out icon-512.png
sips -z 192 192 master.png --out icon-192.png
sips -z 180 180 master.png --out apple-touch-icon.png
sips -z 48 48 master.png --out icon-48.png
ffmpeg -i icon-48.png favicon.ico
```

- Search favicon: square; larger than 48 x 48 is recommended
  (https://developers.google.com/search/docs/appearance/favicon-in-search). So point
  `<link rel="icon">` at `icon-192.png`, not only at the 48 px files.
- `<link rel="apple-touch-icon" href="/apple-touch-icon.png">`; Apple's example uses 180 x 180
  (https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/ConfiguringWebApplications/ConfiguringWebApplications.html).
- A web app manifest needs 192 and 512 icons for Chromium (https://web.dev/articles/add-manifest).
- A `"purpose": "maskable"` icon keeps its content inside a centred circle with radius 40% of the
  width (https://web.dev/articles/maskable-icon).

## UI sounds

Find the peak, then set the gain yourself; raise or lower so clicks sit quietly. Adjust the fade
start (`st`) to the clip length.

```bash
ffmpeg -i click.wav -af volumedetect -f null -
ffmpeg -i click.wav -af "silenceremove=start_periods=1:start_threshold=-50dB,afade=t=out:st=0.4:d=0.1,volume=-6dB" -map_metadata -1 -c:a libmp3lame -b:a 128k click.mp3
ffmpeg -i click.wav -map_metadata -1 -c:a libopus -b:a 96k click.opus
```

The second command trims leading silence. For Opus, repeat the same `-af` to match the MP3.

Browsers generally allow autoplay only when muted or after the visitor has interacted
(https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay). This skill's rule is
stricter: no sound without a click. WCAG 1.4.2 covers audio that plays by itself for more than 3
seconds (https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html).

## Metadata check

Run on the final files; `published/` stands for the folder that ships.

```bash
exiftool -r -a -G1 -location:all -location -make -model -artist -creator -comment -usercomment published/
```

No location, camera or person tag should be listed (an encoder's own version comment is harmless).
If `exiftool` is missing, installing it is a STOP; without it, report this check as not run.
