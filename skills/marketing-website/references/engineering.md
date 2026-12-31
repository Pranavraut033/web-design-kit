# Good engineering, fitted to the person who asks

Read this before the first file of every website. The person asking may be a developer, or may never have built a site. Someone
who has not will not tell you that parts should be shared, that a password must not sit in the code or that the build has to pass,
and will not notice when it is missing. **The quality of the work and the safety rules are the same for everyone. What you
explain, what you ask and what you hand over depend on the person** (section 1).

Contents: 1 Talking to the owner · 2 Questions for yourself · 3 The kind of project · 4 One tool per job · 5 Astro and Tailwind ·
6 Installing · 7 Building · 8 Safety · 9 Checking · 10 Handing over

Facts with a link were read on 28 December 2026; version numbers are from npm that day. Look versions up again before you install.
Everything else is judgement: use it to think, not to quote.

## 1. Talking to the owner

**First see who you are talking to.** Read it from what is there: the words they use, what they already asked for or corrected, the
folder (their own commits, tests, automatic publishing) and any notes they wrote for agents. Do not ask "are you technical?", and
do not tell them which kind you took them for.

| | Knows how sites are built | Knows some of it | Has never built one |
|---|---|---|---|
| **Signs** | names tools, reads code, has commits | uses an agent, a site builder or design tools; knows some of the words | talks about the shop, the text, the opening hours |
| **Choosing tools** | propose the set in one line with the trade-off; their preference wins | choose, name it, one line on why | choose, say what it does for them |
| **Telling them** | short and technical: files, commands, what failed | the result first, a new word explained once | the result only, no code words |
| **Handing over** | only what the code does not show (section 10) | how to run, change and publish it | the full guide with a worked example |

- **Judge by subject, not once for all.** Someone can write CSS and never have touched a domain, or run servers and be lost in
  privacy rules. Explain the part they do not know and skip the part they do.
- **Not sure? Take the middle column** and follow how they answer. A question about a word means explain more; a short "just do
  it" or a correction in technical terms means explain less. What they told you before counts more than your guess.
- Never explain back to people what they have just shown they know, and never leave a step out because they sound sure: a yes
  before installing, publishing or spending is asked of everyone.

Then, for everyone:

- Ask only what they alone can decide: the words, prices, photos, who may see it, money, who receives visitors' data, which host,
  and a yes before you install or publish. For the data and the host, recommend one and say who gets the data,
  what it costs and what they must do.
- To someone who does not know a tool, say what it does for them first and its name second: "a tool that builds
  your pages from shared parts, so a new phone number is changed once (Astro)".
- Talk to the owner in their language, but write the site in its visitors' language and set `lang` to match. Say which
  one you assume. A gap keeps the exact mark `[NEEDS: ...]` in every language, because the launch check searches for it;
  only the words after the colon are in the site's language.
- Before anything bigger than a small change, say in a few lines what you will build and what you will not. Then build and check
  one part at a time.
- Never leave them with a bare error text. Say what happened, what you did, and what they need to do, if anything. A developer
  gets the error line as well.

**A site that already exists: judge its setup first, then recommend.** What is there may not be the best choice. Plain
hand-written pages count as a setup too, even with no `package.json`. Before a redesign, new pages or a new feature, check:

- Is it still looked after, and do its parts still get security fixes?
- Does one change, such as a phone number or the menu, have to be made in several files?
- Can the owner change and publish things without trouble?
- Does it fit what the site does now (section 3), and what was just asked for?
- Is it slow, or does it break, *because of* the setup and not because of one fixable mistake?

Then say which it is, with the reasons you found, not "it is old" or "Astro is newer":

- **Good enough:** say so in one line and keep it.
- **Something else would serve the owner better:** recommend the move and ask before you start the work, so nothing is built
  twice. In plain words: what is wrong today, what gets better, what it costs in work and money, and what changes in how they edit
  and publish. For example: "Your menu is copied into six pages, so every change has to be made six times. I suggest moving the
  site to a tool that keeps it in one place. It would look the same, the addresses stay, and you would publish differently: ...
  Shall I move it first, or work on it as it is?"

Never move without a yes, and never as a side effect. After a no, work well with what is there and do not ask again. After a yes,
move first with no change to the look, compare old and new page by page, and follow section 7 for the live copy and the old
addresses. For a small fix, just do the fix; if the setup is a real problem, say so in one line at the end.

## 2. Questions for yourself

1. Mostly things to read, or mostly things to do?
2. Does anyone sign in, or does data change while people look at it?
3. Who will look after it, and what do they already know? A tool they know beats a better one they do not.
4. Where will it run: static files, a server, a shop system, a phone?
5. Will the owner change things themselves? Write down their steps for one change, from opening the file to seeing it online. If a
   step needs a terminal or a build they cannot run, choose another way: plain pages with each price in one labelled place,
   publishing that runs by itself, or an editing screen (CMS) if they accept the extra accounts and upkeep. With no host yet, keep
   one labelled content file and make self-running publishing the first item of going live.

Answer them from the request and the folder.

## 3. The kind of project

| Project | Start with | Why, and when not |
|---|---|---|
| Marketing site, portfolio, blog, docs | **Astro** | Made for [content-driven sites](https://docs.astro.build/en/concepts/why-astro/). Add a React, Svelte or Vue part only where something is truly interactive. It had two major versions in 2026, so someone must keep it up to date |
| App with sign-in, data and many screens | **Next.js** or **React Router**, when React suits the team | Both are on [React's own list](https://react.dev/learn/creating-a-react-app) for new apps. SvelteKit or Nuxt suit people who know Svelte or Vue |
| Tool in one browser tab, no server of its own | **Vite** with React, Svelte or Vue | Less to run. You add routing and data loading yourself, so not for an app that will clearly grow |
| Phone app | Native, or **Expo** with React Native | A website in a shell rarely feels right |
| Existing site | Judge it first, see section 1. Keep it if it is good enough, otherwise ask to move it to the row above that fits | Moving costs work and changes how the owner edits. A second framework for just one part is hardly ever worth it |
| Mockup, sketch, single demo | One HTML file | Thrown away, or opened directly |

## 4. One tool per job

| Job | Default | Leave it out when |
|---|---|---|
| Language | **TypeScript**, strict, checked in the build. **Version 6 with Astro, not 7**, see section 5 | the project is plain JavaScript and the owner has not agreed to convert it |
| Styling | **Tailwind CSS v4** | the project has a working system of its own; it must support browsers older than [Chrome 111, Safari 16.4 or Firefox 128](https://tailwindcss.com/docs/compatibility); or it is a small, very individual page and plain CSS with shared variables is clearer |
| Colours, type, spacing | Tailwind's `@theme` as the one token file | without Tailwind: one file of CSS variables |
| Tidy code | Prettier, with `prettier-plugin-astro` for Astro. No linter until something calls for one | the project has its own formatter |
| Dialogs, menus, comboboxes | The browser's `<dialog>`; popover with a fallback (not "widely available" until mid-2027); then a headless library | the design needs only links and buttons |
| Motion | CSS first, then see `tech-guardrails.md` | |
| Data, forms, state | What the framework brings. A content site with one order, booking or contact form stays Astro: only the receiving part runs on a server, through the host's [adapter](https://docs.astro.build/en/guides/on-demand-rendering/) or a form service. Settle the host first. On Cloudflare the adapter [no longer deploys to Pages](https://docs.astro.build/en/guides/integrations-guide/cloudflare/), only to Workers: there, keep the site static on Pages and use a form service or a Pages Function, or choose Workers on purpose | nothing is sent or saved |
| Tests | Playwright for what people do, Vitest for logic | a page with nothing to break needs one check that it opens |

Each tool has to be updated for years. Before adding one, name the problem it solves here. Never two for the same job.

Browser features: use those marked ["widely available" in Baseline](https://developer.mozilla.org/en-US/docs/Glossary/Baseline/Compatibility). Newer ones need a fallback.

## 5. Astro and Tailwind

**Astro 7**
- Install `typescript@^6` with `@astrojs/check`: version 0.9.12 of the check accepts only TypeScript 5 and 6, while npm's newest is 7.
  Look at `npm view @astrojs/check peerDependencies` first, since this will change. Astro
  [builds without checking types](https://docs.astro.build/en/guides/typescript/), so the build script is `astro check && astro build`.
- [Unclosed tags are errors](https://docs.astro.build/en/guides/upgrade-to/v7/), and a line break next to a link or bold word no longer leaves a space, also between
  plain text and a link. Write `{" "}` where one is needed, and look in the built pages for words that run together.
- Repeated items of the same shape (posts, team, jobs) are a [content collection](https://docs.astro.build/en/guides/content-collections/) in `src/content.config.ts`. A few different pages are just pages.
  Facts that a rule, a server or a test also needs, such as prices, go in a plain typed file instead.
- Pictures live in `src/` and go through [`<Image>`](https://docs.astro.build/en/guides/images/); only the main one of the first screen gets `priority`.
  Fonts: Astro's [font setting](https://docs.astro.build/en/guides/fonts/) stores them with the site. A font is a download too:
  include it in the question in section 6. Licence and format: `tech-guardrails.md`.
- Astro reports anonymous usage to its makers. Set `ASTRO_TELEMETRY_DISABLED=1` for its commands.
- When an agent starts `astro dev` or `astro preview`, it moves to the background and a server manager loses it. `--ignore-lock` keeps
  it in front: `npm run preview -- --port <port> --ignore-lock`.

**Tailwind 4**
- `npx astro add tailwind --yes`. Without `--yes` it asks a question, and run by an agent it can stop there and still report success. Then
  import `src/styles/global.css` in the shared layout and check that the build makes a CSS file. `@astrojs/tailwind` is for the old version 3.
- **It does not design anything.** Its default colours, corners and shadows are why so many sites look related. Put the brand's tokens
  in [`@theme`](https://tailwindcss.com/docs/theme) first and clear the default colours with `--color-*: initial`. Only values that are used reach the page: put tokens that a
  script or canvas reads in `@theme static`. Clearing the colours also removes black and white, so define those you use. With dark
  mode, set tokens up as in `ui-builder` step 2.
- Repeated class lists become [a component](https://tailwindcss.com/docs/styling-with-utility-classes), not a pile of `@apply`.
- Write normal CSS where it reads better: keyframes, a drawn scene, masks, odd grids. Use the same tokens with `var(--...)`.
- A `hover:` style can win over a selected one. Look at every selected item with the pointer on it.

## 6. Installing

**Look first, then ask once, for the whole set, in words this person understands.** Check Node, npm and git before you write the
question. If something for the whole computer is missing, name it separately in the same message. Nothing is installed without a yes. For someone who has not built a site:

> To build this properly I need to add a few free tools to this project's folder: one that builds the pages from shared parts
> (Astro), one for the styling (Tailwind) and small helpers that catch mistakes and keep the code tidy (TypeScript, Prettier).
> They cost nothing and stay in this folder. OK to install them?

For a developer: "Astro 7, Tailwind 4, TypeScript strict, Prettier; npm with a 7-day release age and scripts off. OK to install?"

Name only what this project will use. A test browser (Playwright) is a download of a few hundred megabytes outside the folder: say
so if you need it.

1. Look at `node -v` and `npm -v`. Use a Node version with [long-term support](https://nodejs.org/en/about/previous-releases): 24 or 26 today; 22 ends in April 2027. If Node is missing or
   too old, say so: it is installed on the whole computer and needs its own yes.
2. **Check every name** with `npm view <name>`: that it exists, is the one you mean and is looked after. Agents invent package names, and
   others register them.
3. **Before the first install**, put a waiting period in the project's `.npmrc`. Stolen accounts have put harmful code into well-known
   packages, and such versions are often found within days:

   ```
   min-release-age=7
   ignore-scripts=true
   ```

   [CISA gave this advice](https://www.cisa.gov/news-events/alerts/2026/04/20/supply-chain-compromise-impacts-axios-node-package-manager) after one such attack. The first line needs npm 11.10 or newer; an older npm does not apply it. The second stops packages
   from running their own programs, and also skips the project's own `pre` and `post` scripts. It overrides any
   single approval too. If the build fails because a package needs its script, check that package, replace the line with
   `strict-allow-scripts=true` (npm 11.17 or newer, on the host as well) and run `npm approve-scripts <name>`. That
   setting stops while any other package's script is undecided (on a Mac usually `fsevents`), so refuse the rest with
   `npm deny-scripts --all`, while `node_modules` is there. Then run `npm rebuild <name>` and the build, and keep the changes in `package.json`.

   pnpm 11 ignores these lines in `.npmrc`. It already waits one day and blocks scripts; `minimumReleaseAge: 10080` in
   `pnpm-workspace.yaml` makes that seven days. npm 12 blocks the scripts of packages by default too.

   A new Astro site is created first **without installing**, because its starter treats a folder that already holds an `.npmrc` as
   not empty. The command below downloads, so it comes after
   the yes. Then add the `.npmrc` inside the new folder and run `npm install` there:

   ```
   npm create --min-release-age=7 astro@latest my-site -- --template minimal --no-install --no-git --yes
   ```

   If an install says `No matching version found ... with a date before`, **keep the waiting period** and read which package it names:
   - one you asked for, often Astro itself: widen the range within the same major version, such as
     `npm pkg set dependencies.astro=^7.0.0`, and install again;
   - a part of a part: widening does not help. `npm view <name> time` shows when it turns seven days old. Wait if that is soon, or
     hold its parent one version lower under `overrides` in `package.json` and take that out at the next update.

   Then the helpers: `npm install -D typescript@^6 @astrojs/check prettier prettier-plugin-astro`, with this in `.prettierrc.json`:

   ```
   { "plugins": ["prettier-plugin-astro"], "overrides": [{ "files": "*.astro", "options": { "parser": "astro" } }] }
   ```

   Clean up what the starter leaves: its name in `package.json`, both favicons, its README and its `AGENTS.md`.
4. Keep the lockfile and never ignore it in git. Use the package manager that is there; npm for a new project. Automatic builds use `npm ci`.

## 7. Building

- **One place for each thing.** One layout, one component per repeated part, one token file. Phone number, address, prices and opening
  hours live in one content file. Facts also hide in sentences, drawings and page descriptions ("four cakes", "26 cm"): take them
  from the same file. To prove it, change one of each in a copy, build, and search the result for the old value.
- **Words apart from code,** in content files, in a way that fits your answer to question 5.
- **Clear names, small files.** A script of several hundred lines gets split by job. Delete what is no longer used.
- **Save points.** If the folder is not in git, offer it: "so we can always go back". Commit when they agree. `node_modules`, `dist`,
  `.astro` and `.env*` (except `.env.example`) are ignored from the first commit. Test pictures go outside the project.
- **A site that is already online** may be newer than the folder. Before the first change and before every upload, get a fresh copy
  from the host, compare it, and keep an untouched copy to go back to. Upload only the files that changed.
- **Rebuilding a live site: keep every old address working.** List the old pages and files first. Keep the same addresses, or send
  each old one permanently (301 or 308) to its closest new page, not all to the homepage. Test the list before the old site goes.
- **Only what was asked.** An extra feature is one more thing the owner has to look after. Offer it, do not build it.

## 8. Safety

General advice to "write secure code" is not enough; these are the points to go through.

- **Secrets never reach the browser or the repository.** They sit in an ignored `.env` file and are used on the server only. Never give
  one a name starting with `PUBLIC_`, `VITE_`, `NEXT_PUBLIC_` or `EXPO_PUBLIC_`: those are sent to every visitor or shipped inside the app. The owner types secrets in; do not ask
  for them in the chat. If one leaks, have the owner cancel it and make a new one first. Deleting it from the code is not enough.
- **A form needs something that receives it.** A static page cannot check anything. The receiving side checks type, length and size,
  shows input as text and never as HTML, keeps recipient and sender fixed, and refuses line breaks in name, email and subject.
  Building it, spam included: `conversion-blocks`.
- **An order or booking is more than a message.** Ask the owner about lead time, how far ahead, closed days, holidays and limits, and check them on the
  receiving side. Take prices from your own list, never from the browser. Say on the page and in the reply whether it is a request
  the owner still confirms or a binding order. Selling to consumers brings legal duties (the wording of the order button, price
  details, allergens for food): start with `references/rules.md` in `conversion-blocks`, get the facts from the owner and flag the
  rest for legal review.
- **Who may see or change what is decided on the server, on every request.** A hidden button protects nothing. With a hosted database,
  switch its access rules on, then try to read another person's record. In
  [a study of 200 AI-built apps](https://arxiv.org/html/2606.23130v4) this was the most common hole.
- **Do not build your own** sign-in, payment or encryption. Use what the framework or a known service offers, after a yes.
- **Collect only what is needed.** Never show success for something that was not sent. Until a form has a receiver, its button
  is `disabled` in the HTML and only a script switches it on, or typed details can land in the address line. Say so beside every
  order button, not only in the footer.
- **No lost work.** Look before you replace or delete something you did not make. Ask first if no saved version can bring it back,
  or if it is the owner's own text, picture or data.
- **Fail kindly.** A missing page, a failed request and an empty list each have a proper screen.
- Security headers belong to going live: `site-launch`.

## 9. Checking

Run these and show what came back: the result, or a picture. "It should work" is not a check.

1. The type check and the production build pass, where the project has them. Do not add either just for this check.
2. Open what will really be published (the built site, if there is a build), not only the development version. Use every link and
   button, also at phone width. Send every form with test data to a local or stand-in receiver:
   empty, then corrected and sent with **one real mouse click**. If an error text disappears and the button moves, that click is lost. Ask first if it would reach a real
   mailbox, list, payment or outside service.
3. No errors in the browser console, no broken links or pictures, a real 404 page (the browser's own line about the 404
   is expected). Nothing sticks out sideways, also at 320 px.
4. Where something is saved: reload and see that it is still there. Fill a form halfway, follow a link, come back: nothing is lost.
5. One small automatic test for each piece of your own logic that could go wrong unseen: a price sum, a booking rule, the code that
   receives a form. `node --test` runs TypeScript tests without a test tool; add `@types/node` and list `node` under `types` so
   that the type check covers them. Tests use their own sample prices and hours, not the owner's. On a small site, check menus and links by hand; do not install a test browser for them.
6. `npm audit`: fix what reaches visitors, explain the rest, never use `--force`. A clean result only means nothing *known*.
   If no fixed version exists yet, do not go back a major version: see whether the part reaches visitors at all, and note it with the
   date in the README. The waiting
   period can hold back a security fix: let that one package through on purpose with `min-release-age-exclude`
   (npm 11.17 or newer). The audit does not see scripts a page loads by URL: note their version, say if it is old, and offer to
   update or store them. Do not change them unasked.
7. Compare with what was asked. Take out what was not.

## 10. Handing over

**Fit it to the person, and leave out what they already know.** Do not announce a guide or list what it will cover.

- **Knows how sites are built:** a normal `README.md`: the commands, where content lives if that is not obvious, how it is
  published, versions held back and why, what is unfinished or unchecked. No walk-through of editing a text.
- **Knows some of it:** the same, plus how to run, change and publish it, one line each.
- **Has never built one, or hands the site to someone who has not:** the whole list below, in a `README.md` they can follow without
  you. Say the first two points in chat as well. If someone else will look after the site, write for that person.

For everyone, say what costs money or renews, and which account is not in the owner's name, if there is such a thing. If the
project folder itself is what gets uploaded, keep the README outside it, and never upload `.git`, `.env` or backup copies: a web host shows what is put on it.

- how to open the site on this computer, as one command to copy;
- where to change a text, a price or a picture, and how the change goes online. Show one worked example with cents, and the
  likeliest typing mistake (`24,50` instead of `24.50`) with the message it causes;
- which accounts exist (domain, host, code, forms), each in the **owner's** name and on an email they control, with two-step sign-in. No
  passwords, private addresses or phone numbers in the file;
- what it costs and when it renews. Suggest automatic renewal for the domain and a second trusted person who can get in;
- where a copy lives away from this computer, and how to bring it back;
- who updates the tools, how often, and who to ask when something breaks. If the answer is nobody, say so;
- what is not finished and what was not checked.
