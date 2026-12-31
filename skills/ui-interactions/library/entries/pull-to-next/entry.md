---
id: pull-to-next
name: Pull past the end for the next one
also_called: jump to next channel, tug gesture, pull for next article
tier: standard
sources: https://telegram.org/blog/live-streams-forwarding-next-channel, https://raw.githubusercontent.com/DrKLO/Telegram/master/TMessagesProj/src/main/java/org/telegram/ui/ChatPullingDownDrawable.java, https://www.testingcatalog.com/telegram-beta-8-0-0-got-an-endless-channel-feed-and-video-live-stream-support-for-channel-voice-chats.md
component: page
behaviour: drag
motion: pull
driver: gesture-tracked
platform: android, ios
status: draft
---

## What it does

At the end of a page, pulling further lifts the content and shows a round badge with a picture of what comes next. At the full pull the badge bounces, the picture fills the circle, the name appears and the text changes to release to open. Letting go then opens the next unread page at its top. Letting go earlier, or sliding back first, opens nothing. When nothing unread is left, the badge shows a check mark.

## When to use

For reading through a set in order, such as unread notes or the articles in a feed. The reader moves on without going back to the list.

## When not to use

Not for one long list, where loading more items at the end is simpler. Not as the only way forward, because the pull is hidden until someone tries it and hard to do with a keyboard.

## Numbers

Rows marked "source" come from the published source code listed in the front matter, with its units read as px. The rest are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `PULL_PX` | 110 | Lift at full pull, where release opens the next page (source) |
| `CIRCLE_PX` | 56 | Size of the badge (source) |
| `PICTURE_PX` | 40 | Size of the picture before the full pull; it grows to `CIRCLE_PX` (source) |
| `READY_MS` | 250 | Change to the release state (source) |
| `BACK_MS` | 220 | Change back when the pull is reduced (source) |
| `BOUNCE_MS` | 180, 120, 100 | The three parts of the badge bounce (source) |
| `BOUNCE_PX` | 4 | Height of the bounce (source) |
| `FADE_IN_RATIO` | 0.2 | Part of the pull over which the badge fades in (source) |
| `RESIST_RATIO` | 0.65 | Lift per px of finger movement past the end |
| `EXTRA_PX` | 40 | Most the content can lift beyond the full pull |
| `STRETCH_PX` | 120 | Size used by the rubber-band pull at the top |
| `SLOP_PX` | 4 | Movement before a press counts as a drag |
| `KEY_STEP_PX` | 48 | Distance one arrow key press scrolls |
| `ENTER_MS` | 250 | Entrance of the next page |
| `ENTER_PX` | 40 | Distance the next page rises as it enters |
| `STIFFNESS_PER_S2` | 400 | Pull of the spring towards its rest position |
| `DAMPING_PER_S` | 40 | Damping of the spring, high enough not to wobble |
| `FRICTION_PER_S` | 4 | How fast a flick slows down |

## Reduced motion

The content still follows the finger. The spring back, coasting, bounce and page entrance are removed, and the badge changes state at once.
