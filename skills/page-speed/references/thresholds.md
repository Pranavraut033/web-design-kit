# Thresholds and facts

Checked 2026-12-23. Each line was read on the page linked next to it.

## Core Web Vitals (field measures)

Judged on real visitors at the 75th percentile of page loads, phone and desktop separately.

| Measure | Good | Poor | Source |
|---|---|---|---|
| Largest Contentful Paint | 2.5 s or less | over 4.0 s | https://web.dev/articles/lcp |
| Interaction to Next Paint | 200 ms or less | over 500 ms | https://web.dev/articles/inp |
| Cumulative Layout Shift | 0.1 or less | over 0.25 | https://web.dev/articles/cls |

- Lab tools help during development; only field data shows what visitors get. Lighthouse cannot
  measure INP. https://web.dev/articles/vitals
- CLS is the largest burst of shifts (gaps under 1 s, at most 5 s), not the sum of all of them.
  https://web.dev/articles/evolving-cls

## Total Blocking Time (lab measure)

- A task over 50 ms is long; the part above 50 ms is its blocking time. Good is under 200 ms on
  average mobile hardware. It is a stand-in for INP, not a replacement. https://web.dev/articles/tbt
- Long-task entries are not available in all widely used browsers.
  https://developer.mozilla.org/en-US/docs/Web/API/PerformanceLongTaskTiming

## Largest Contentful Paint

- Rough healthy split: server response about 40%, delay before the resource loads under 10%,
  download about 40%, delay before drawing under 10%. https://web.dev/articles/optimize-lcp
- Never lazy-load the LCP image. `fetchpriority="high"` on one or two images at most. Same page.
- If a video is the LCP element, give it a poster and preload that poster with high priority.
  https://web.dev/articles/lazy-loading-video

## Fixes

- Images: AVIF, then WebP, then a fallback inside `<picture>`; `srcset` with `sizes`; lazy-load
  below the first screen. https://web.dev/learn/performance/image-performance
- Fonts: WOFF2; `font-display: swap` or `optional`; preload only the most important ones.
  https://web.dev/articles/font-best-practices
- Scripts without `async`, `defer` or `type="module"` block parsing; CSS blocks rendering.
  https://web.dev/learn/performance/optimize-resource-loading
- Layout shift: set width and height or `aspect-ratio`, reserve room for late content, animate
  `transform`. https://web.dev/articles/optimize-cls
- Unused code: DevTools Coverage finds unused JavaScript and CSS. It records the code needed to
  load the page and keeps recording while you interact with it.
  https://developer.chrome.com/docs/devtools/coverage

## Measuring

- Scores vary between runs and machines; treat them as a spread.
  https://developer.chrome.com/docs/lighthouse/performance/performance-scoring
- Lighthouse command line: needs Node 22 or later.
  https://github.com/GoogleChrome/lighthouse/blob/main/readme.md
- A resource from another host reports size 0 unless that host allows timing access, so weights
  from `scripts/collect.js` can be too low (`unknownSize` counts these).
  https://developer.mozilla.org/en-US/docs/Web/API/PerformanceResourceTiming/transferSize

## Launch notes (host settings, owner decides)

- Files with a version or hash in the name: `Cache-Control: max-age=31536000`. HTML:
  `Cache-Control: no-cache` with an `ETag`. https://web.dev/articles/http-cache
- Compress HTML, CSS, JavaScript and SVG, with Brotli where possible, else gzip.
  https://web.dev/articles/reduce-network-payloads-using-text-compression
