---
id: favicon-state
name: Tab icon shows state
also_called: dynamic favicon, tab icon, status favicon
tier: standard
sources: https://unsung.aresluna.org/mediums-writerly-favicons/, https://vercel.com/blog/dashboard-redesign, https://www.netlify.com/blog/2018/05/22/netlify-now-shows-your-deploy-status-on-its-favicon/
component: browser tab
behaviour: none
motion: swap
driver: state-transition
platform: web
status: draft
---

## What it does

The small icon in the browser tab changes when the state of the page changes. You can read the state while you look at another tab. Each new state replaces the last one at once, with no animation. The tab title changes too, for people who cannot see the icon.

## When to use

For slow work that people leave running in another tab, such as a build, an upload or an export. Also to tell a draft page from a published one when many tabs of the same site are open.

## When not to use

Not for a state that lasts under a second or two, because nobody has time to leave the tab. Not as the only sign of a failure: some browsers are slow to update the icon or do not show it, so say it in the page as well.

Do not rely on colour alone. Give each state its own shape, and keep the shape simple enough to read at 16 by 16 pixels.

## Numbers

`ICON_PX` comes from a source listed above. The rest are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `ICON_PX` | 16 | Size of the grid the icon is drawn on; it is drawn at double resolution to stay sharp |
| `QUEUED_MS` | 1500 | How long the pretend build waits in the queue |
| `BUILD_MS` | 3500 | How long the pretend build runs, long enough to switch tabs |

## Reduced motion

The icon swap is instant for everyone, so it stays. Only the short colour change on the buttons is removed.
