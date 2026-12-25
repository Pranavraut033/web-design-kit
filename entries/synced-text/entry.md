---
id: synced-text
name: Time-synced text
also_called: time-synced lyrics, real-time lyrics, synchronized lyrics
tier: standard
sources: https://newsroom.spotify.com/2025-09-15/free-experience-updates-features-tips/, https://support.spotify.com/us/article/lyrics/, https://support.apple.com/en-us/105076
component: text
behaviour: none
motion: highlight, scroll
driver: self-playing
platform: any
status: draft
---

## What it does

While a song plays, the line being sung is highlighted and the others are dimmer. When the next line starts, the highlight moves to it and the text scrolls up, so the current line stays at the same height. Each line has its own start time, so long and short lines both match the sound. Pausing stops the highlight where it is. Tapping a line jumps the song to that line and plays from there. At the end it stops on the last line.

## When to use

For words that belong to a recording: song lyrics, a poem read aloud, or the transcript of a talk. It helps people follow along and find a spot again.

## When not to use

Not when there are no real start times for each line; show plain, still text instead of guessing an even pace. Not for text people read at their own speed, such as an article.

## Numbers

No source gives any numbers. All values are tuned by eye, and the start times fit the made-up song.

| Constant | Value | Controls |
|---|---|---|
| `LINES` | 1.2, 4.0, 6.2, 7.9, 12.1, 14.6, 16.4, 20.8, 23.2 | Start time of each line, in seconds, with its words |
| `SONG_S` | 26 | Length of the song |
| `SCROLL_MS` | 350 | Time for the text to move to the next line |
| `ANCHOR_PX` | 66 | Height, from the top of the text area, where the current line sits |
| `MAX_FRAME_S` | 0.1 | Longest time one frame can add, so a hidden tab does not skip ahead |

## Reduced motion

The text jumps to the next line at once instead of scrolling. The highlight and the playhead stay, because they show the position in the song.
