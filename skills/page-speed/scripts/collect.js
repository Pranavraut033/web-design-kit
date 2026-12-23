// Paste into the page (browser-tool script runner or DevTools console) after it has loaded.
// Reads the browser's Performance APIs and returns one object. Lab figures only.
// Entry types a browser does not support come back as null, not as zero.
(async () => {
  const supported = PerformanceObserver.supportedEntryTypes || [];
  const read = (type) => supported.includes(type) ? new Promise((done) => {
    const entries = [];
    const po = new PerformanceObserver((list) => entries.push(...list.getEntries()));
    po.observe({ type, buffered: true });
    setTimeout(() => { entries.push(...po.takeRecords()); po.disconnect(); done(entries); }, 300);
  }) : null;
  const name = (el) => !el || !el.tagName ? null :
    el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') +
    [...el.classList].slice(0, 3).map((c) => '.' + c).join('');
  const round = (n) => Math.round(n);

  const [paint, lcp, shifts, tasks] = await Promise.all(
    ['paint', 'largest-contentful-paint', 'layout-shift', 'longtask'].map(read));
  const nav = performance.getEntriesByType('navigation')[0];
  const fcp = paint?.find((e) => e.name === 'first-contentful-paint')?.startTime ?? null;
  const last = lcp?.at(-1);

  // CLS: largest session window (shifts under 1 s apart, window at most 5 s).
  let cls = null, movers = null;
  if (shifts) {
    let score = 0, first = 0, prev = 0;
    cls = 0;
    const real = shifts.filter((s) => !s.hadRecentInput);
    for (const s of real) {
      if (score && s.startTime - prev < 1000 && s.startTime - first < 5000) score += s.value;
      else { score = s.value; first = s.startTime; }
      prev = s.startTime;
      cls = Math.max(cls, score);
    }
    cls = Number(cls.toFixed(3));
    movers = real.sort((a, b) => b.value - a.value).slice(0, 5).map((s) => ({
      at: round(s.startTime), value: Number(s.value.toFixed(3)),
      nodes: (s.sources || []).map((x) => name(x.node)).filter(Boolean) }));
  }

  const res = performance.getEntriesByType('resource');
  const all = nav ? [nav, ...res] : res; // the HTML document is a request too
  const knowsBlocking = 'renderBlockingStatus' in PerformanceResourceTiming.prototype;
  const size = (r) => r.encodedBodySize || r.transferSize || 0;
  const row = (r) => ({ url: r.name, type: r.initiatorType, kB: round(size(r) / 1024),
    ms: round(r.duration), blocking: knowsBlocking ? r.renderBlockingStatus === 'blocking' : null });

  return {
    url: location.href,
    viewport: innerWidth + 'x' + innerHeight,
    hiddenTab: document.visibilityState !== 'visible', // true: timings are not usable
    ttfb: nav ? round(nav.responseStart) : null,
    load: nav ? round(nav.loadEventEnd) : null,
    fcp: fcp === null ? null : round(fcp),
    lcp: last ? { ms: round(last.startTime), element: name(last.element), url: last.url || null } : null,
    cls,
    biggestShifts: movers,
    longTasks: tasks ? tasks.map((t) => ({ at: round(t.startTime), ms: round(t.duration) })) : null,
    // Not Lighthouse's TBT: everything over 50 ms per task, from FCP until now.
    blockingSinceFcp: tasks && fcp !== null ? round(tasks.filter((t) => t.startTime >= fcp)
      .reduce((sum, t) => sum + Math.max(0, t.duration - 50), 0)) : null,
    requests: all.length,
    totalKB: round(all.reduce((sum, r) => sum + size(r), 0) / 1024),
    unknownSize: all.filter((r) => !size(r)).length,
    // The resource buffer starts at 250 entries: at that point requests may be missing.
    mayBeTruncated: res.length >= 250,
    otherHosts: [...new Set(res.map((r) => new URL(r.name).host).filter((h) => h && h !== location.host))],
    heaviest: [...all].sort((a, b) => size(b) - size(a)).slice(0, 10).map(row),
    renderBlocking: knowsBlocking
      ? res.filter((r) => r.renderBlockingStatus === 'blocking').map(row) : null,
    // Same-origin files not downloaded in full: above 0 means this was not an uncached load.
    cached: all.filter((r) => new URL(r.name).origin === location.origin &&
      r.transferSize < r.encodedBodySize).length,
    // Candidates only (a fixed CSS size also reserves space): check against biggestShifts.
    mediaWithoutSize: [...document.querySelectorAll('img, video, iframe')]
      .filter((el) => !(el.getAttribute('width') && el.getAttribute('height')) &&
        getComputedStyle(el).aspectRatio === 'auto').map(name),
    lazyOnFirstScreen: [...document.querySelectorAll('img[loading="lazy"]')]
      .filter((el) => { const b = el.getBoundingClientRect(); return b.top < innerHeight && b.bottom > 0; })
      .map(name),
  };
})()
