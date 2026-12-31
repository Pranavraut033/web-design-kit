---
id: presence-dot
name: Presence indicator
also_called: online status, availability, presence, active, away, invisible
tier: standard
sources: https://linear.app/changelog/2020-04-27-improved-my-issues-view, https://docs.slack.dev/apis/web-api/user-presence-and-status/, https://slack.com/help/articles/201864558-Set-your-Slack-status-and-availability
popularised: AIM=https://www.technologyreview.com/2017/12/14/67582/aol-instant-messenger-made-social-media-what-it-is-today/amp/
component: avatar
behaviour: none
motion: colour change
driver: state-transition
platform: any
status: draft
---

## What it does

A small mark on the avatar shows whether a person is active or away. It changes by itself. Using the page makes you active; after a time without input you turn away, and the next input turns you active again. A filled dot means active and a hollow one means away, so the state does not depend on colour alone.

You can also set yourself to away. That stays until you set it back to automatic. Hover, focus or tap a person to see the state in words and the time they were last active.

## When to use

In a chat or a shared document, where it helps to know whether someone can answer now. In a list of support staff, to show who can take a call.

## When not to use

Not where nobody waits for a quick answer, such as comments on a public page. Not without a way to appear away, because it shows people's habits to others.

## Numbers

`IDLE_MS` is shortened for the demo. The second source above says 10 minutes without activity, the third says 30 minutes on desktop. The rest are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `IDLE_MS` | 5000 | Time without input before you turn away |
| `ADA_MS` | 7000 | Time between two changes of the first simulated person |
| `BEN_MS` | 11000 | Time between two changes of the second simulated person |
| `--fade-ms` | 150ms | Fade between the two looks of the mark, and of the details box |

## Reduced motion

The mark and the details box change at once, without a fade. Nothing moves in either case.
