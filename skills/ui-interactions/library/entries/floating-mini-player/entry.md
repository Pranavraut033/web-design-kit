---
id: floating-mini-player
name: Floating mini player
also_called: picture-in-picture, miniplayer
tier: standard
sources: https://techcrunch.com/2013/08/19/youtube-for-android-gets-major-makeover-lets-you-minimize-videos-while-browsing-and-searching, https://telegram.org/blog/video-messages-and-telescope, https://clipcontent.substack.com/p/arc-has-changed-the-way-i-browse-22-11-08
component: video
behaviour: scroll, drag
motion: shrink, follow
driver: gesture-tracked
platform: any
status: draft
---

## What it does

Leaving a playing video shrinks it into a small window in the bottom right corner. It keeps playing from the same moment while the page behind it is used as normal. The small window can be dragged and paused. A tap brings it back to full size. A quick flick to the left or right, or the close button, closes it and stops the video.

## When to use

When people want to keep watching or listening while they look for something else, such as the next video. Also for a video call while reading a shared document.

## When not to use

For short clips that end before anyone leaves the page. Not over a form or checkout, where the window can cover a field or a button.

## Numbers

Tuned by eye. The sources state no numbers. The bottom right corner comes from source 1.

| Constant | Value | Controls |
|---|---|---|
| `STIFFNESS` | 400 | Spring strength for shrinking, growing and settling |
| `DAMPING` | 40 | Spring damping. At this value it does not overshoot when it starts at rest |
| `MINI_WIDTH_PX` | 148 | Width of the small window. The height follows at 16 to 9 |
| `MARGIN_PX` | 8 | Gap to the edges |
| `RADIUS_PX` | 10 | Corner radius of the small window |
| `DRAG_SLOP_PX` | 5 | Movement before a press counts as a drag, not a tap |
| `FLICK_PX_PER_S` | 700 | Sideways speed at release that closes it |
| `FLICK_MIN_PX` | 24 | Shortest sideways travel that counts as a flick |
| `FLICK_MAX_AGE_MS` | 80 | A pause longer than this before release is not a flick |
| `CLOSE_SHARE` | 0.4 | Share of the window pushed past the side edge that closes it |
| `VIDEO_S` | 60 | Length of the made-up video in seconds, which then loops |

## Reduced motion

The video changes size and place at once, without moving there. It starts paused, so nothing moves until you press play. Dragging still follows the pointer.
