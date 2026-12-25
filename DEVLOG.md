# Devlog: building a collection of UI interactions with a team of agents

21 to 25 December 2026. Numbers were counted on 25 December, 00:36 (Berlin time), after the last demo was reviewed.

## What this is

It started because I kept forgetting what interactions are called. The button that fills while you hold it. The scroll that stretches. So I set out to build a reference: every interaction gets its agreed name, a plain description, the actual numbers behind the motion, and a demo you can use.

Four days later it is a collection of 219 interactions, a showcase page, and a bundle of 16 skills that coding agents can use to build websites. I gave the direction and made the calls. Claude planned, ran the agents and did the checking.

## The numbers

| | |
|---|---|
| Interactions | 219 (145 in the first round, 74 added from well-known products) |
| Demo code | about 47,000 lines, one self-contained file per demo |
| Agents run | 220 |
| Agents by model | 131 on Opus, 81 on Sonnet, 8 without a recorded model |
| Agent runs grouped into workflows | 203 agents in 21 workflows |
| Web searches | about 1,100 |
| Web pages requested | 2,309 different pages on 646 sites |
| Actions taken (searches, page reads, commands, edits) | about 9,000, of which 91% by agents |
| Text written by the models | 5.7 million tokens |
| Text processed in total, repeats from cache included | 418 million tokens |
| Demos put through the final browser review | 82 (the 74 new ones and 8 older ones): 15 serious faults and 77 small ones found |
| Messages from me | about 65 |
| Time with work going on | about 8 hours, spread over four days |

"Time with work going on" leaves out every gap longer than ten minutes. I did not measure cost.

The sites read most often: Linear, Apple's developer site, GitHub, Telegram, Vercel, TechCrunch, Google Patents, Notion, Microsoft Learn, Android's developer site, W3C and Figma's help centre. Patents turned out to be useful: they give a date and describe the behaviour in detail.

## How it went

| Step | Agents | What came out |
|---|---|---|
| Master list | 9 | Names checked against official docs. 309 rows to pick from |
| First 16 demos | 6 reviewers | The format every later entry follows |
| The next 100 | 36 | Sonnet built, Opus reviewed and fixed |
| Standard iOS interactions | 8 | 28 more |
| Google's own Material components | 4 | Six demos moved to the official library |
| The skill bundle | 45 | 9 new skills, on top of the ones I already had |
| Showcase page | 10 | Accessibility, search and code reviews, plus three hero ideas |
| Interactions from famous products | 13 | 585 claims checked, 576 confirmed |
| How the originals behave | 8 | A behaviour sheet for each of the 74, written before any code |
| Who started each of the first 145 | 9 | See below |
| Building the 74 | 54 | Build, then a browser test, then fixes |

Another 18 agents did small one-off jobs.

## How one interaction gets made now

1. **Research.** An agent reads the maker's own pages, patents and press from the time, and writes down exactly what the original does.
2. **Refute.** A second agent opens the same links and tries to prove the first one wrong.
3. **Brief.** One sentence says what must be true. That sentence is the test.
4. **Build.** One agent, one folder, no outside libraries.
5. **Try to break it.** A different agent uses the demo in a real browser with mouse, touch and keyboard, in light and dark, at phone width.
6. **Fix and repeat.** Each fault is reproduced first, then fixed, then tested again.
7. **One more run.** The session in charge works every demo once more before it goes on the page.

## What went wrong

**The applause button that didn't applaud.** The first version was a star you switch on and off, with a badge saying it was seen in Medium. In Medium every press counts, up to 50. No review had caught it, because the reviewers checked the code and the badge but never compared the demo with the real thing. I spotted it. That is why steps 1 to 3 exist.

**"Seen in" was the wrong question.** Plenty of products have a tooltip. That says nothing about the tooltip. The badges now name a product only if it started the interaction or made it popular.

**First is hard to prove.** Of the first 145 interactions, 79 have no single origin anyone can point to. Of 40 "they were first" claims, only 27 survived the second reader. Twelve were lowered to "made popular by" and one was thrown out. Before going online I had all 76 badges checked once more, link by link: 14 lost their product name, 6 changed label and 6 got a better link.

**Passing the check is not working.** The edit-in-place demo passed the automatic check while clicking it did nothing. The browser test found it.

**The flip book.** For a while the showcase opened with a stack of demo sheets you flipped through by scrolling. I asked for it, tried it, and it felt forced however we changed it. It's gone, and the page is a plain gallery with search.

## After the count

The numbers above stop on 25 December, 00:36. Since then:

- **It went online** on 25 December. All 219 demos were opened on the live site first at desktop and then at phone size.
- **I changed what it is for.** The gallery was the product. Now the skills are: they should stop an agent from making generic UI. The gallery shows where the motion comes from.
- **I had that claim tested.** The same prompts were built with and without the kit, and three Claude judges compared screenshots without knowing which was which. 22 pages were built over four rounds.
  - Round 1, a long and detailed prompt: only slight differences.
  - Round 2, one short prompt: the kit's page was preferred 9 times out of 9, but the page without it was clearer in 7 of 9.
  - Round 3, after a new rule (look at the first screen as a stranger): preferred 14 times out of 15, and the page without the kit was clearer once.
  - Round 4, after a rule about pictures that stay on screen: preferred over round 3 in 7 of 9, and nothing covered the text on phones any more.
  - It is a small test. The products are made up and the judges are the same kind of model as the builders.
- **It got a new name.** The site was called UI Interactions. It is now Web Design Kit, like the thing you install. UI Interactions is the gallery inside it.

## What I'd tell someone trying this

- Give the builder and the tester different agents. The tester has to use the thing, not read the code.
- Write down what "right" means before anything is built.
- Ask for proof links, then have someone else open them.
- Look at it yourself. The mistakes that mattered most were ones I noticed by using the page.

## How the numbers were counted

They come from the session logs, with repeated entries counted once. Agents whose log has no model name are listed separately. "Pages requested" means an agent asked for the page; some sites turned the request away. Demo code counts every line, blank ones included.
