# Looking at the page

Read this at the end of step 5 and again in step 12. Both checks need screenshots of the served page, desktop and phone.

## Ambition check

Take a desktop and a phone screenshot and put them next to
your reference sites. Ask: does the first screen have one dominant thing at real scale? Is
the type doing visible work? Is there a reason to scroll? If the honest answer is "clean but
forgettable", go back: bigger signature moment, stronger type contrast, a carried element,
more real material. Do this before polishing, not after.
Then say in one line what each big effect does for the visitor. If there is no answer, or it makes people
step through everything to reach one thing, take it out, however well it is made.

## Stranger check

A page can be distinctive and still leave people guessing.
Look at the same screenshots as someone who has never heard of the product:

- **First screen, desktop and phone:** the product itself is visible, already showing a result,
  not an empty frame, a cropped edge or type alone. The sentence that says what it is and who it
  is for sits next to the headline and comes before the button. From this screen alone, answer:
  what is it, who is it for, what do I get? If you need a second screen, fix the first one.
- **Product visuals carry the details that prove the point:** the name, the amount, the date, the
  outcome. "The bill went up" is thin; which change, on which service, by how much, is the product.
  Sample data is fine when labelled; put the label under the visual, never as its first line.
- **States agree:** a voted row has its mark filled in, a finished step looks finished, totals add up.
- **No half-empty screens.** Screenshot every scroll step at both sizes. Each one shows something
  new and large enough to matter. If small text floats beside a visual that barely changes, make
  the text bigger, merge steps or shorten the scene. Quiet space around one strong thing is fine;
  space because nothing was made is not.
- **A pinned visual earns every step.** If a visual stays on screen while the text moves on, put
  the step screenshots side by side: the picture itself must look clearly different in each (a new
  state, a closer crop, another part of the product), not the same frame with one small mark
  changed. Where it does not, drop the pin and give that step its own visual, or cut the step.
- **On the phone** nothing in the product visual touches or overflows its box. Do not pin a visual
  there by default: put each step's own picture above its text. If one is pinned, it stays under a
  third of the screen, no text slides behind it or is cut by it, and no blank gap follows it.

## Final check (step 12)

Look at the served page yourself. Screenshots, not source reading.

- Desktop and phone width (375 px), light and dark if both exist.
- **Use the signature moment**: drag it, click it, scroll through it, by pointer and by keyboard.
- Reduced motion on: the page still reads and nothing is missing.
- JavaScript off or the raw HTML: the content is all there.
- No console errors; no request to another host the owner has not agreed to.
- The swap test: put a competitor's logo on it. If it still fits, the direction was too generic.
- The memory test: can you state the signature moment in one sentence after looking away?
- The stranger check from step 5, again, on the finished page.

If a check fails, fix it and check again. After any copy change approved in step 10 or
privacy change approved in step 11, repeat this step, run gdpr-audit's own re-scan, and
re-run `a11y-audit` and `page-speed` on anything that was added.
