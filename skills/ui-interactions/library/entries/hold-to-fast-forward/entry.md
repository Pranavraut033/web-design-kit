---
id: hold-to-fast-forward
name: Hold to fast-forward
also_called: long-press 2x, tap and hold to speed up, fast-forward
tier: standard
sources: https://www.engadget.com/apps/instagram-will-let-you-watch-reels-at-twice-the-speed-120047663.html, https://telegram.org/blog/dynamic-video-quality-and-more, https://techcrunch.com/2023/07/18/youtube-test-2x-playback-speed
component: video
behaviour: hold
motion: speed change
driver: gesture-tracked
platform: any
status: draft
---

## What it does

Pressing and holding a playing video runs it at double speed, and a label at the top says so. Letting go returns it to normal speed at once and the video keeps playing. Nothing stays switched on. While still holding, sliding right raises the speed a little more and sliding back lowers it. A quick tap still plays or pauses. A swipe up or down on a touch screen scrolls the page as usual, and ends a hold that is running.

## When to use

For video where people want to pass a slow part without losing their place, such as a long recipe or a recorded talk. It suits short jumps ahead that end when something interesting appears.

## When not to use

Not as the only speed control: someone who wants a whole lecture at double speed needs a setting that stays on. Not where holding the video already does something else, such as opening a menu.

## Numbers

The double speed and the 2.5 limit come from the listed sources. The rest are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `HOLD_MS` | 400 | Press time before the speed changes; a shorter press is a tap |
| `NORMAL_RATE_X` | 1 | Speed when nothing is held |
| `FAST_RATE_X` | 2 | Speed while held (from the sources) |
| `MAX_RATE_X` | 2.5 | Top speed after sliding right (from a listed source) |
| `SLIDE_PX` | 100 | Slide distance from double speed to top speed |
| `MOVE_SLOP_PX` | 10 | Movement in any direction before the hold starts that cancels the press |
| `VIDEO_S` | 24 | Length of the drawn video, which then loops |
| `SCENE_PX_PER_S` | 60 | How fast the scene passes at normal speed |
| `MAX_FRAME_S` | 0.1 | Longest time one frame can add, so a hidden tab does not skip ahead |

## Reduced motion

The scene changes in still steps, one per second of video, instead of sliding past. At double speed the steps come twice as often. The progress bar stays, and the speed label appears without a fade.
