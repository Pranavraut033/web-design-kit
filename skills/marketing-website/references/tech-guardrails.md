# Technical guard rails

Checked 2026-12-23. Versions and browser support move fast: look up the current state before
relying on a library feature or a new CSS feature. Sources are linked so you can.

## The budget (confirmed, https://web.dev/articles/vitals)

Measured at the 75th percentile of real visitors' page loads, phone and desktop separately.
A local run can only give lab figures (loading and layout shift; use Total Blocking Time as a
stand-in for response time), so report those as lab figures and nothing more:

| Measure | Good |
|---|---|
| Largest Contentful Paint (main content visible) | within 2.5 s |
| Interaction to Next Paint (response to a tap or key) | 200 ms or less |
| Cumulative Layout Shift (things jumping) | 0.1 or less |

How to stay inside it:
- The hero's main image or text must not wait for JavaScript, a loader or a 3D scene.
  Do not lazy-load it; give the image `fetchpriority="high"` (https://web.dev/articles/optimize-lcp).
- Reserve space for every image, video and embed (width and height set) so nothing jumps.
- Load heavy things (3D, video, big libraries) after the first screen is usable, and only when
  they come near the screen.
- Animate `transform` and `opacity`. Stop loops and rendering when the element is off screen
  or the tab is hidden.

## Choosing tools

Take the first that does the job:

1. **CSS alone**: transitions, keyframes, `position: sticky`, scroll snap for short carousels.
2. **Newer CSS and browser features**: scroll-driven animations and view transitions. Check
   current browser support first (https://webstatus.dev) and make sure the page is complete
   without them.
3. **A small amount of your own JavaScript**: `IntersectionObserver` for reveal on scroll,
   pointer events and `requestAnimationFrame` for anything that follows the pointer.
4. **A library**, only when the signature moment needs it:
   - GSAP for long, sequenced or scroll-scrubbed timelines. It is free to use under its own
     licence, which is not MIT; read it before shipping
     (https://gsap.com/community/standard-license/).
   - Lenis for smooth scrolling, as a narrow exception: light smoothing only, never a change
     of scroll distance or direction, and only if the design truly depends on it. It turns
     its smoothing off for reduced-motion visitors, but your other animations are still
     yours to handle
     (https://github.com/darkroomengineering/lenis).
   - Three.js (or React Three Fiber in a React project) for 3D.
   - Rive or Lottie for designed vector animation.
   - Moving gradients, grain, print dots, liquid metal, hand-drawn lines: `ui-interactions`'
     `references/creative-libraries.md` says which, and how to keep it from looking like everybody's.

   Install the newest version, never one from memory, and read the README that came with it.

Whatever you pick: ask before installing it (the skill's step 5), then ship it from the
site's own files. Do not add a script, font or media tag that points at another company's
server. That keeps the privacy step clean and removes a point of failure. Outside services
the owner already uses or the page's job needs are the owner's decision, not yours.

Framework, language, styling and installing: `engineering.md`. Keep the site's packages out of any folder that other people install.

## Content and search

- Every word a visitor or a search engine needs is in the HTML the server sends. Split-text
  and reveal effects start from real text in the page; they never inject it.
- A canvas or 3D scene has a text equivalent next to it.
- Headings are real headings in order, one `h1`.

## Motion and accessibility

- `prefers-reduced-motion: reduce` gets a version with movement removed or swapped for a
  short fade. Test it; do not assume.
- Motion that starts by itself and runs longer than 5 seconds needs a way to pause or stop it
  (WCAG 2.2.2, https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html).
- Scrolling keeps its normal distance and direction. Pinned sections are short and never trap
  the keyboard.
- Nothing is available only on hover. Everything works by keyboard with a visible focus ring.
- Never use the browser's own video controls. Draw the buttons on the page: play and pause, sound
  only if there is sound, and Bigger only if needed, opening on the same page (see `site-media`).
- Looping video is muted, has `playsinline`, does not start for reduced-motion visitors, and
  is decoration only. No sound without a
  click.

## Fonts, images, video

- Fonts: WOFF2, subset to the characters used, stored with the site, at most two families.
  Preload only the one the hero needs (https://web.dev/articles/font-best-practices).
  Check the font's licence allows web use.
- Images: AVIF or WebP with a fallback, sized for the layout, lazy below the first screen.
- Replace animated GIFs with video: `loop muted playsinline`, started by a small script only
  when reduced motion is off, with a pause button (see `site-media`). The format advice is
  from https://web.dev/articles/replace-gifs-with-videos.

## Before calling it done

- No console errors.
- The network panel shows no request to another host that the owner has not agreed to.
- The page is complete with JavaScript off.
- It has been looked at on a phone-width screen, not just resized in the head.
