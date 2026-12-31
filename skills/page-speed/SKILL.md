---
name: page-speed
description: Measure and fix the loading performance of ONE web page, then show before and after figures. Lighthouse or the browser's Performance APIs, heaviest requests, Largest Contentful Paint element, layout shifts, long tasks, then fixes in order of gain (hero image, fonts, render-blocking files, unused JavaScript, late 3D/video, reserved space). Use when the user says "the page is slow", "speed up the landing page", "fix LCP / CLS", "improve the Lighthouse score", "why does it take so long to load", "check Core Web Vitals". Not for accessibility (a11y-audit), search tags or AI answers (rank-and-cite), or visual and component clean-up (ui-builder).
metadata:
  author: Pranav Raut
---

# Loading speed for one page

Goal: one page shows its main content sooner, stays still while it loads and answers input
sooner, and a before/after table shows what changed.

A local run gives **lab figures from one machine**. Core Web Vitals are measured on real visitors
at the 75th percentile, after launch. Never say the page passes them, and never call a Lighthouse
score a result for visitors. Thresholds and their sources are in `references/thresholds.md`.

## Workflow

### 1. Find the page and serve it
Name the one page and the stack. Serve the **production build** where there is one: a dev server
ships unminified, unbundled code and gives misleading figures. If the machine has a server
manager, check it first and register the server there.
If a server for this build is already running (the conductor's, when called by it), reuse it.
At the end, stop or unregister only a server that this run started.
Note what the local server does not do (compression, cache headers, HTTP/2, a CDN).

### 2. Measure the baseline
Use the first that works, and say which one you used.

1. **Lighthouse**, if it is already installed (`command -v lighthouse`, or the project's
   `node_modules/.bin/lighthouse`; run the one you found):
   `lighthouse <url> --only-categories=performance --output=json --output-path=<scratch file> --chrome-flags="--headless" --no-enable-error-reporting`
   The default run simulates a phone; add `--preset=desktop` for a second, desktop run.
   Not installed? `npx lighthouse` downloads it: **STOP** and ask first. Offer the download, and
   unless the owner says yes, carry on with method 2 or 3.
2. **Chrome DevTools** through a browser tool: a performance recording, if the tool offers one.
3. **The browser's Performance APIs**: open the page, then run `scripts/collect.js` in it
   (paste it into the console or the tool's script runner).

Method 3 is also the quickest way to get element names and the request list after a
Lighthouse run. For all methods:

- Keep the tab visible. If `hiddenTab` is true, the timings are not usable.
- Do not click, type or scroll before reading LCP: input ends LCP reporting.
- Run three times with a fresh, uncached load and take the middle value. With the script, use
  DevTools "Disable cache" or a newly opened private window for each run. If `cached` is above
  0, the load was not uncached: run it again.
- Use the same tool, viewport, throttling and cache state before and after.
- The script does not throttle. Its figures are not comparable with Lighthouse figures.
- A `null` means the browser does not report that measure. Write "not measured", not 0.
- If `mayBeTruncated` is true, the request count, weight and lists may be incomplete: say so.

Sending the URL to an online tester (PageSpeed Insights, WebPageTest) sends data to an outside
service: **STOP** and ask.

### 3. Diagnose
Write down, with evidence:

- the **LCP element**, and where its time goes: server response, delay before the file is
  requested, download, delay before it is drawn
- the ten **heaviest requests**, and any to other hosts
- **layout shifts**: which nodes moved and when
- **long tasks** and total blocking time, with the script behind them if the tool shows it
- render-blocking files, and unused JavaScript and CSS (DevTools Coverage, after using the page)

Report findings most costly first. Each names the file or element, the measured cost and the fix.

### 4. Fix, in order of gain
Start where your figures show the most time or weight. With no clear leader, use this order.

1. **Hero image**: discoverable in the server's HTML, never lazy-loaded, `fetchpriority="high"`,
   sized with `srcset`/`sizes`, AVIF or WebP with a fallback. Keep the original files.
2. **Fonts**: WOFF2, stored with the site, text visible while loading, preload only what the
   first screen needs, a close fallback so the swap does not move text. Subset only if the
   licence allows it.
3. **Render-blocking files**: `defer` or `type="module"` for scripts; smaller CSS, no `@import`.
4. **Unused JavaScript**: split it off or load it on demand; break up long tasks.
5. **3D, video, embeds**: load after the first screen is usable and when they come near the
   screen, with a poster or still in their place.
6. **Reserved space**: width and height, or `aspect-ratio`, on images, video and embeds.
7. **Caching and compression**: host settings. Do not change them here. Write them into the
   launch notes (see the reference file).

**STOP** before any of these. Show what will happen and wait for the owner's yes:

- installing a package or downloading a tool
- removing a script, service, font, video, effect or feature, even one that looks unused
- lowering image or video quality in a way a visitor could see
- changing copy or legal text
- adding a third-party host or CDN, creating an account, spending money
- deploying, or changing server, host or DNS settings

Change one group at a time and check the page still looks and works as before, on a phone width
too. If a fix breaks something, undo your own edit and say so.

### 5. Re-measure and compare
Repeat step 2 exactly. Check the LCP element again: it may now be a different one.

| Measure (lab) | Before | After |
|---|---|---|
| Largest Contentful Paint | | |
| Cumulative Layout Shift | | |
| Total Blocking Time | | |
| First Contentful Paint | | |
| Requests / total weight | | |

Total Blocking Time stands in for response time; it is not Interaction to Next Paint. With the
script, label the row "blocking time since FCP" (not TBT). Keep results that got worse or did
not move in the table. A change inside the spread of your three runs is noise: say so.

## When called by marketing-website
Run steps 1 to 5 on the built page, after motion is in place. Hand back the table and the
owner's open decisions. If the signature moment is what costs most, report the cost and offer
options; do not cut it yourself. Missing images or assets are listed, never invented.

## Report back
End with a short summary:
- the URL, tool, viewport, throttling and number of runs
- the before/after table, marked as lab figures from one machine
- files changed, and what waits for the owner's yes
- launch notes: cache headers, compression, and checking field data once real visitors exist
- what you did not check (real devices, other browsers, real network, other pages)

No report files unless the user asks. The diff is the deliverable.
