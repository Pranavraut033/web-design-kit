---
id: story-tap-zones
name: Story tap navigation
also_called: tap to go back and forward, rewind, tap to fast-forward
tier: product
sources: https://about.instagram.com/blog/announcements/introducing-instagram-stories, https://techcrunch.com/2016/08/02/instagram-stories/, https://www.buzzfeednews.com/article/katienotopoulos/instagrams-stories-sucks-for-lefties
popularised: Instagram=https://www.pedestrian.tv/tech-gaming/snapchat-gets-its-revenge-on-instagram-by-copying-stories-biggest-feature/
component: story viewer
behaviour: tap
motion: cut, fill
driver: state-transition
platform: android, ios
status: draft
---

## What it does

A set of pictures plays by itself, with one thin bar per picture at the top. A tap on the right side cuts to the next picture. A tap on the left side goes back one. The tap areas have no visible buttons. Every tap moves one step. Pressing and holding pauses the timer, and letting go continues it without skipping. A sideways swipe jumps to another person's whole story. After the last picture the viewer closes.

## When to use

For a short set of full-screen pictures or clips that people look through quickly with one thumb, such as photos from a trip or the steps of a recipe.

## When not to use

Not for content people need to study or compare, such as a long article or a table, because it moves on by itself. Not as the only way to move on a desktop page, where people expect to see buttons.

## Numbers

No source gives the zone widths or the time per picture. All values are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `PICTURE_MS` | 5000 | Time each picture shows before the next one |
| `HOLD_MS` | 250 | A press longer than this is a pause, not a tap |
| `SWIPE_PX` | 40 | Sideways distance that counts as a swipe to another story |
| `BACK_ZONE_RATIO` | 0.33 | Share of the width, from the left, that goes back |
| `MAX_FRAME_MS` | 100 | Longest time one frame can add, so a hidden tab does not skip ahead |

## Reduced motion

Pictures already change with a plain cut, so nothing slides. The bars keep filling because they show how much time is left. Hold or Space pauses the set.
