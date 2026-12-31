---
description: Start here. Shows this session everything Web Design Kit can do and opens the right skill for the job.
argument-hint: "[what you want, or nothing to see the choices]"
disable-model-invocation: true
---

# Manbun: the way into Web Design Kit

You now have a design team's worth of skills. The user should not have to know their names: they say what they want, you pick.

The request: $ARGUMENTS

1. **House rules.** If the page "Manbun is on" is not in this conversation, read `${CLAUDE_PLUGIN_ROOT}/hooks/always-on.md` and
   keep to it.
2. **With a request:** pick from the table, say in one line which skill you are opening and why, open it with the Skill tool
   (`web-design-kit:<name>`) and start. One skill first; it calls the others it needs. If two fit equally and the difference
   matters to the user, ask one short question. If nothing fits, say so and just help.
3. **Without a request:** take a quick look at the folder (is there a site, an app, or nothing yet?). Then reply in under 120
   words: what you see, the two or three jobs that would help most here, each as something they can say back, and one question.
   Do not print the table. Change nothing yet.

Later in this conversation, come back to the table when the job changes. If a skill is missing from your skill list or has no
description there, it still exists: open it by name, or read `${CLAUDE_PLUGIN_ROOT}/skills/<name>/SKILL.md`.

| They want | Open |
|---|---|
| A whole marketing site or landing page, new or redone, also a quick draft | `marketing-website` |
| Colours, fonts, a look of its own | `brand-first-design` |
| To see a few designs before any code | `design-mockups` |
| An idea nobody else has, a memorable main moment | `look-outside` |
| A named effect, a gesture, movement (219 with working demos) | `ui-interactions` |
| Large motion: 3D, particles, dust, sunlight, water, sand pictures, a product that comes apart, things that swing, fall or turn (working scenes) | `ui-interactions` |
| It works but feels stiff, cheap or jumpy; or a check of the small interactions on a page, in a flow or in a whole app | `auditor` |
| App screens tidied: components, spacing, dark mode | `ui-builder` |
| Headlines, page text, button and error words | `page-copy` |
| Pricing, sign-up, contact form, FAQ, testimonials | `conversion-blocks` |
| Pictures, hero video, share image, favicon, sound | `site-media` |
| Reference sites kept or found | `reference-sites` |
| Can everyone use it: keyboard, contrast, screen reader | `a11y-audit` |
| The page loads slowly | `page-speed` |
| Found in Google and AI answers | `rank-and-cite` |
| Counting visitors | `privacy-analytics` |
| Cookies, consent, privacy check | `gdpr-audit` |
| German imprint and privacy notice drafts | `legal-pages-de` |
| Going live: host, domain, HTTPS | `site-launch` |
