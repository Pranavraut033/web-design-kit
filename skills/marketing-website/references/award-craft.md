# Award-level craft

Checked 2026-12-23. Re-check the Awwwards pages if this is more than six months old.
"Confirmed" means read on the source page that day. "Observed" means seen in a small sample of
winners, not a rule. This file describes a level to aim at. It is not a way to predict a score.

## What the Awwwards jury scores (confirmed)

Source: https://www.awwwards.com/about-evaluation/

| Criterion | Weight |
|---|---|
| Design | 40% |
| Usability | 30% |
| Creativity | 20% |
| Content | 10% |

- At least 18 jury members score an approved site.
- Honorable Mention: a jury score of 6.5 or more.
- Site of the Day winners go to a second, developer jury. A score above 7 there earns the
  Developer Award.

What follows from the weights: **design and usability are 70%.** A clever effect on a page that
is hard to read or slow to use loses more than it gains.

## What the developer jury looks at

From the guidelines the evaluation page links to (version 0.7, dated 2016, which itself says
a revision is coming). Its weights, as a guide only: performance 20, responsive and mobile 20,
semantics and SEO 20, markup 15, animation 15, accessibility 10. The list: semantics and SEO, performance, responsive and mobile,
markup and metadata, animations and transitions (smooth, stable frame rate, sensible easing),
accessibility (keyboard, focus, contrast, nothing available only on hover, content readable
without JavaScript, a pause control for motion that runs on its own for more than 5 seconds).

Steps 5 to 12 of the skill cover this list. Do not skip them for a "design" page.

## Observed in recent winners (small sample, six product pages, 2025 to 2026)

- **A story told by scrolling**: all six are tagged or described that way. In the ones
  looked at closely, each screen makes one point and an element is carried from one screen
  into the next. Open them in a live browser before leaning on this.
- **3D or WebGL** in five of six. Common, not required; the one without it still won.
- **A custom hero** tied to the product, not a stock layout.
- **A loader** in about half. The good ones track real loading, end exactly on the first
  frame of the hero, and are skipped on a repeat visit.
- **Cursor response** in about half.
- **Type chosen for a reason** linked to the product's world.
- In the score breakdowns seen, **usability was the lowest jury sub-score every time, and
  accessibility the lowest, or tied for lowest, developer sub-score.** That is where a careful page can stand out.

Sample pages: awwwards.com/sites/ followed by `terminal-industries`, `anime-js`,
`the-renaissance-edition`, `loopsii`, `oryzo-ai`, `floema`. Use them as a starting point for
step 1, then find references closer to the product at hand.

## Direction rules (this skill's own, drawn from the above)

1. **One idea, carried through.** Pick the idea in step 1 and let type, colour, motion and
   copy all serve it. Piled-on effects read as no idea.
2. **One signature moment.** Make it the product doing its real thing, live and touchable.
   A visitor should be able to describe it in a sentence.
3. **Type first.** Large, confident display type on a clear scale, with real space around it.
   The page should look designed in a still screenshot.
4. **Pacing.** Alternate dense and quiet screens. Give the important line a screen to itself,
   at a size that fills it. A scroll scene earns each step with a visible change.
5. **Real content.** Real product, real screenshots, real words. No placeholder text, no
   stock-grade filler, no invented proof.
6. **Motion with a reason.** Each effect shows where something came from, what changed, or
   what to look at next. If you cannot say which, remove it.
7. **The phone is not an afterthought.** Design the phone layout on purpose; simplify heavy
   effects there instead of shrinking them.

## The signature moment and the scroll story

- **Commit to one signature moment**: the single thing a visitor will remember and describe
  to someone else. It is the product doing its real thing, live, at a scale that owns the
  screen. An effect from a catalogue is a way to build it, never the idea itself.
  In full mode find it with `look-outside`, if installed, **before** you open the reference sites: it starts from real
  behaviour (light, weight, wind, wear) and pitches a few live sketches. The owner picks one. With no owner present,
  build its recommended pick and list the others as an open decision.
  With no access to the real product or its screenshots, the moment is an **illustration**:
  label it as an illustration **on the page** and for the owner, invent no features, screens, data or results, and make sure the
  headline and title claim nothing that only the drawing shows.
- **Plan the scroll story**: which element is carried from one screen into the next (the
  product visual growing, pinning, changing state as the copy advances). A page of separate
  blocks with nothing carried through is a template.
  **Never put a pinned or scroll-driven scene between the visitor and what they came for.** If the page's job
  is to browse, search or use something, that starts on the first screen and scrolling is plain scrolling.
  Making the scene shorter or adding buttons does not cure it: people still feel forced through it.
  There the signature moment reacts when the visitor acts on it.

## Clichés to avoid unless the brief truly calls for them

- Scroll hijacking: Nielsen Norman Group's testing found it disorients people, worst with
  text to read and on phones (https://www.nngroup.com/articles/scrolljacking-101/).
- The template look: centred hero, three feature cards, logo strip, call-to-action band.
- A bento grid used by default.
- A loader that is only decoration, or that runs on every visit.
- A custom cursor that hides the real one and adds nothing.
- Purple-to-blue gradients, glass panels and glow as the whole visual idea.
- Text that appears letter by letter everywhere, so nothing can be read at a glance.
