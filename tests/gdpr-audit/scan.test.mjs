// Runs the real scanner against ./fixture. Needs `node scan.mjs --install` and Chrome.
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { ACCEPT, REJECT, chooseInnerPages, describeUrl, loadCookieDb, lookupCookie, parseArgs, parseCsv, parseEgress, vendorFor } from '../../skills/gdpr-audit/scripts/scan.mjs';
import { startFixture } from './fixture/server.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..');
const SCAN = join(ROOT, 'skills/gdpr-audit/scripts/scan.mjs');
let fixture, tmp;
const results = new Map();

function scan(path) {
  const out = join(tmp, path.replace('/', ''));
  return new Promise((resolve, reject) => {
    execFile('node', [SCAN, `http://localhost:${fixture.port}${path}`, '--out', out, '--headless', '--pages', '1'], { timeout: 180000 }, (err, _o, stderr) => {
      if (err) return reject(new Error(stderr || err.message));
      resolve(JSON.parse(readFileSync(join(out, 'scan.json'), 'utf8')));
    });
  });
}

before(async () => {
  fixture = await startFixture();
  tmp = mkdtempSync(join(tmpdir(), 'gdpr-audit-'));
  const todo = ['/bad', '/good', '/hide-only', '/no-banner', '/fingerprint', '/challenge', '/cmp-rule', '/sticky', '/vendor-link', '/accept-analytics', '/dead-link', '/gone', '/wordpress', '/refusal', '/moved', '/unreadable'];
  // Four at a time: each scan is its own browser.
  await Promise.all([1, 2, 3, 4].map(async () => {
    for (let p; (p = todo.shift());) results.set(p, await scan(p));
  }));
}, { timeout: 900000 });
after(() => { fixture.close(); rmSync(tmp, { recursive: true, force: true }); });

test('unit: CSV, cookie lookup, URL description, vendors, egress', () => {
  assert.deepEqual(parseCsv('a,"b,""c"""\n1,2\n'), [['a', 'b,"c"'], ['1', '2']]);
  const db = loadCookieDb('ID,Platform,Category,Name,Domain,Desc,Ret,Ctrl,Portal,Wild\n1,GA,Analytics,_ga,,d,2y,Google,,0\n2,GA,Analytics,_gac_,,d,2y,Google,,1\n');
  assert.equal(lookupCookie(db, '_ga').category, 'Analytics');
  assert.equal(lookupCookie(db, '_gac_123').platform, 'GA');
  assert.equal(lookupCookie(db, 'nope'), null);
  const d = describeUrl('https://x.io/p?e=me%40a.com&token=abc&q=1');
  assert.deepEqual(d.sensitive.map((s) => s.kind), ['email', 'credential-like']);
  assert.ok(!JSON.stringify(d).includes('me@a.com'), 'values stay out of evidence');
  assert.equal(vendorFor('www.google-analytics.com').vendor, 'Google Analytics');
  assert.equal(vendorFor('www.google.com', '/recaptcha/api.js').vendor, 'Google reCAPTCHA');
  assert.equal(vendorFor('evil-google-analytics.com').vendor, null);
  assert.equal(parseEgress('ip=1.1.1.1\nloc=DE\ntls=x'), 'DE');
});

test('bad site: pre-choice tracking is captured', () => {
  const { summary } = results.get('/bad');
  assert.ok(summary.preChoiceThirdParties.includes('127.0.0.1'));
  assert.ok(summary.preChoiceCookies.includes('_ga'));
  assert.ok(summary.preChoiceStorageKeys.includes('localStorage:uid'));
});

test('bad site: tracking after reject is captured', () => {
  const r = results.get('/bad');
  assert.equal(r.summary.rejectCompleted, true);
  assert.ok(r.scenarios.reject.requests.some((q) => q.path === '/after-reject.gif' && q.phase === 'post-choice'));
  assert.ok(r.summary.newCookiesAfterReject.includes('_fbp'));
  assert.equal(r.scenarios.reject.banner.rejectOnFirstLayer, true);
});

test('bad site: pre-ticked box, HTTP form and cookie lifetime are captured', () => {
  const r = results.get('/bad');
  const form = r.forms.find((f) => f.personalFields.includes('email'));
  assert.deepEqual(form.preTicked, ['Send me marketing']);
  assert.equal(form.insecureAction, true);
  assert.equal(form.actionHost, 'example.com');
  assert.equal(form.offSite, true);
  const ga = r.scenarios.none.cookies.find((c) => c.name === '_ga');
  assert.ok(ga.expiresDays > 300, 'Chrome caps lifetime at 400 days');
  assert.equal(ga.ocd.platform, 'Google Analytics');
});

test('good site: clean before choice and after reject, tracks after accept', () => {
  const { summary } = results.get('/good');
  assert.deepEqual(summary.preChoiceThirdParties, []);
  assert.deepEqual(summary.preChoiceCookies, []);
  assert.equal(summary.rejectCompleted, true);
  assert.deepEqual(summary.thirdPartiesAfterReject, []);
  assert.deepEqual(summary.newCookiesAfterReject, []);
  assert.deepEqual(summary.newThirdPartiesAfterAccept, ['127.0.0.1']);
});

test('accept-only banner with a hide-only rule: reject is not completed', () => {
  const r = results.get('/hide-only');
  assert.equal(r.scenarios.reject.banner.detected, true);
  assert.equal(r.scenarios.reject.banner.cmp, null, 'hide-only rules are cosmetic, and cosmetic rules are off');
  assert.equal(r.summary.rejectCompleted, false);
  assert.equal(r.summary.rejectMethod, 'none-found');
  assert.equal(r.scenarios.accept.banner.action.completed, true);
  assert.ok(r.summary.newThirdPartiesAfterAccept.includes('127.0.0.1'));
});

test('CMP rule clicks what the text patterns miss, and that is not first-layer evidence', () => {
  const r = results.get('/cmp-rule');
  assert.equal(r.scenarios.reject.banner.cmp, 'cookieyes');
  assert.equal(r.summary.rejectMethod, 'autoconsent-click');
  assert.equal(r.summary.rejectCompleted, true);
  assert.equal(r.scenarios.reject.banner.rejectOnFirstLayer, false);
});

test('a click that leaves the banner up is not a completed choice', () => {
  const r = results.get('/sticky');
  assert.equal(r.summary.rejectMethod, 'text-click');
  assert.equal(r.summary.rejectCompleted, false);
  assert.equal(r.scenarios.accept.banner.action.completed, false);
});

test('the site\'s own policy wins over a vendor link', () => {
  const privacy = results.get('/vendor-link').policies.find((p) => p.kind === 'privacy');
  assert.equal(privacy.sameSite, true);
  assert.match(privacy.url, /^http:\/\/localhost/);
});

test('no banner, canvas fingerprint, challenge page', () => {
  const none = results.get('/no-banner');
  assert.equal(none.scenarios.none.banner.detected, false);
  assert.equal(none.summary.rejectMethod, 'none-found');
  assert.equal(none.meta.assessable, true);
  assert.equal(results.get('/fingerprint').scenarios.none.canvas[0].api, 'toDataURL');
  assert.equal(results.get('/challenge').meta.assessable, false);
});

test('policy text is saved and the link is found', () => {
  const r = results.get('/no-banner');
  const privacy = r.policies.find((p) => p.kind === 'privacy');
  assert.equal(privacy.found, true);
  assert.equal(r.scenarios.none.pages[0].hasPrivacyLink, true);
  assert.equal(r.scenarios.none.pages.length, 2, 'inner page visited');
});

test('unit: accept labels, Google tag label, analytics session IDs', () => {
  for (const t of ['Accept analytics', 'Allow analytics cookies', 'Accept optional cookies', 'Accept and continue', 'Accept all']) assert.match(t, ACCEPT);
  for (const t of ['Allow selection', 'Accept selected', 'Accept terms']) assert.doesNotMatch(t, ACCEPT, 'these save a selection or mean something else');
  assert.equal(vendorFor('www.googletagmanager.com', '/gtag/js').vendor, 'Google tag (gtag.js)');
  assert.equal(vendorFor('www.googletagmanager.com', '/gtm.js').vendor, 'Google Tag Manager');
  assert.deepEqual(describeUrl('https://region1.google-analytics.com/g/collect?sid=123').sensitive, []);
  assert.equal(describeUrl('https://x.io/p?sid=123').sensitive[0].kind, 'credential-like');
});

test('purpose-specific accept label is clicked and reported', () => {
  const r = results.get('/accept-analytics');
  assert.equal(r.summary.acceptCompleted, true);
  assert.equal(r.summary.acceptMethod, 'text-click');
  assert.deepEqual(r.summary.newThirdPartiesAfterAccept, ['127.0.0.1']);
  assert.ok(r.scenarios.none.banner.firstLayer.some((c) => c.kind === 'accept'));
});

test('no banner: nothing is labelled post-choice and after-choice fields are null, not empty', () => {
  const r = results.get('/no-banner');
  assert.equal(r.summary.bannerDetected, false);
  for (const k of ['newThirdPartiesAfterReject', 'thirdPartiesAfterReject', 'newCookiesAfterReject', 'newThirdPartiesAfterAccept', 'newCookiesAfterAccept']) assert.equal(r.summary[k], null, k);
  assert.equal(r.summary.acceptCompleted, false);
  assert.equal(r.summary.acceptMethod, 'none-found');
  for (const s of ['reject', 'accept']) assert.ok(r.scenarios[s].requests.every((q) => q.phase === 'pre-choice'), s);
  assert.ok(r.meta.notes.some((n) => /No banner/.test(n)));
});

test('accept that could not be made is flagged, and reject data stays usable', () => {
  const r = results.get('/cmp-rule');
  assert.equal(r.summary.bannerDetected, true);
  const hide = results.get('/hide-only');
  assert.equal(hide.summary.newCookiesAfterReject, null);
  assert.deepEqual(hide.summary.newThirdPartiesAfterAccept, ['127.0.0.1']);
  assert.ok(hide.meta.notes.some((n) => /reject/i.test(n)));
  const sticky = results.get('/sticky');
  assert.deepEqual(sticky.summary.newCookiesAfterReject, [], 'a click was tried, so this is evidence');
  assert.ok(sticky.meta.notes.some((n) => /accept/i.test(n)));
});

test('error pages are marked, not read as pages without a privacy link', () => {
  const r = results.get('/dead-link');
  const dead = r.scenarios.none.pages.find((p) => p.status === 404);
  assert.equal(dead.httpError, true);
  assert.equal(dead.hasPrivacyLink, null);
  assert.equal(r.meta.assessable, true);
  assert.ok(r.meta.notes.some((n) => n.includes('/gone')));
  assert.equal(results.get('/gone').meta.assessable, false, 'a dead landing page');
});

test('final URL is recorded and --help works without dependencies or a URL', async () => {
  assert.match(results.get('/good').meta.finalUrl, /\/good$/);
  const out = await new Promise((resolve, reject) => execFile('node', [SCAN, '--help'], (e, o) => (e ? reject(e) : resolve(o))));
  assert.match(out, /Usage: node scan\.mjs/);
});

test('unit: refusals that contain the word for accept count as reject', () => {
  for (const t of ['Continua senza accettare', 'Non accetto', 'Continuar sin aceptar', 'No aceptar', 'Nie akceptuję', 'Do not accept cookies', 'Don’t allow all', 'Accetta solo i cookie tecnici', 'Aceptar solo cookies necesarias']) assert.match(t, REJECT, t);
  for (const t of ['Accetta tutti', 'Aceptar todas', 'Akceptuję', 'Accept all cookies', 'Allow all']) assert.doesNotMatch(t, REJECT, t);
});

test('unit: broken paths, emails in paths, inner pages under one folder, page limit', () => {
  assert.equal(describeUrl('https://x.io/img/100%.png').path, '/img/100%.png');
  const d = describeUrl('https://x.io/u/jane%40a.com/p');
  assert.equal(d.path, '/u/(email)/p');
  assert.deepEqual(d.sensitive, [{ param: '(path)', kind: 'email' }]);
  const links = (...paths) => ({ links: paths.map((p) => ({ href: `https://x.io${p}` })) });
  const choose = (facts, from) => chooseInnerPages(facts, `https://x.io${from}`, (h) => h, 'x.io', 2);
  assert.deepEqual(choose(links('/de/', '/de/shop', '/de/about', '/de/team'), '/de/'), ['https://x.io/de/shop', 'https://x.io/de/about']);
  assert.deepEqual(choose(links('/', '/blog/a', '/blog/b', '/about'), '/'), ['https://x.io/blog/a', 'https://x.io/about']);
  assert.throws(() => parseArgs(['https://x.io', '--pages', 'abc']), /--pages/);
});

test('broken addresses, a field named "action" and stray OK buttons do not spoil the scan', () => {
  const r = results.get('/wordpress');
  assert.equal(r.scenarios.none.pages[0].hasPrivacyLink, true);
  assert.equal(r.forms.find((f) => f.personalFields.includes('email')).method, 'post');
  assert.equal(r.summary.bannerDetected, false);
  assert.ok(!fixture.hits.includes('/newsletter-sent.gif'), 'the sign-up form was not sent');
});

test('the refuse button is not clicked as accept, and an early fingerprint stays pre-choice', () => {
  const r = results.get('/refusal');
  assert.equal(r.summary.rejectCompleted, true);
  assert.equal(r.scenarios.accept.banner.action.text, 'Accetta tutti');
  for (const s of ['none', 'reject', 'accept']) assert.deepEqual(r.scenarios[s].canvas.map((c) => c.phase), ['pre-choice'], s);
});

test('after a redirect the new domain is first-party, and personal data stays out of the report', () => {
  const r = results.get('/moved');
  assert.deepEqual(r.summary.preChoiceThirdParties, []);
  assert.equal(r.policies.find((p) => p.kind === 'privacy').sameSite, true);
  assert.equal(r.scenarios.none.pages.length, 2, 'inner page visited');
  assert.doesNotMatch(JSON.stringify(r), /s3cret|jane(@|%40)/);
});

test('a page that cannot be read is unknown, not a page without links', () => {
  const r = results.get('/unreadable');
  assert.equal(r.scenarios.none.pages[0].hasPrivacyLink, null);
  assert.equal(r.policies.find((p) => p.kind === 'privacy').found, null);
  assert.ok(r.meta.notes.some((n) => /could not be read/.test(n)));
});
