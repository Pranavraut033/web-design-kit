---
id: hold-to-grow-reaction
name: Hold for a bigger reaction
also_called: none
tier: product
sources: https://help.figma.com/hc/en-us/articles/1500004290981-Stamps-emotes-and-high-fives, https://telegram.org/blog/video-stickers-better-reactions, https://www.macrumors.com/2014/06/12/facebook-messenger-video/
originated: Messenger=https://www.macrumors.com/2014/06/12/facebook-messenger-video/
component: button
behaviour: hold
motion: scale
driver: gesture-tracked
platform: any
status: draft
---

## What it does

A quick tap sends a small reaction. Holding the button makes the symbol wiggle and grow, and letting go sends it at the size it has reached. Holding too long pops it like a balloon and sends nothing. Every press sends a new reaction and starts from the small size again. Slide off the button or press Escape to cancel.

## When to use

In a chat or on a shared board, where a reaction is a message of its own and its size says how strongly you mean it. For example, a big thumbs up for a finished trip plan.

## When not to use

For a reaction that is only counted or switched on and off, such as a like on a post, because the size would be lost. Not for serious or work-critical answers, where a pop that sends nothing would annoy.

## Numbers

All values are tuned by eye. The sources give no hold times or sizes.

| Constant | Value | Controls |
|---|---|---|
| `START_DELAY_MS` | 150 | Hold time before growth starts, so a quick tap stays small |
| `GROW_MS` | 1800 | Time to grow from smallest to largest |
| `POP_AFTER_MS` | 900 | Time at full size before it pops |
| `SHRINK_MS` | 220 | Time to shrink back from full size after a cancel |
| `MIN_SIZE_PX` | 28 | Size of a quick tap |
| `MAX_SIZE_PX` | 96 | Largest size |
| `WIGGLE_DEG` | 7 | Wiggle angle at full size, doubled just before the pop |
| `WIGGLE_HZ` | 6 | Wiggles per second |
| `CANCEL_SLOP_PX` | 20 | How far outside the button the pointer may go before it cancels |
| `SEND_MS` | 220 | Time for the sent reaction to settle in the chat |
| `POP_MS` | 260 | Length of the pop |
| `POP_BITS` | 8 | Pieces that fly out of the pop |
| `POP_REACH_PX` | 60 | How far the pieces fly |
| `MAX_SENT` | 8 | Sent reactions kept in the chat; older ones are removed |

## Reduced motion

The symbol still grows while held, because its size is what you are choosing. The wiggle, the flying pieces and the settling movement are removed, and a cancel goes back to the small size at once.
