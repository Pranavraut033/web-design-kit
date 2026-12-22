---
id: skeleton-shimmer
name: Skeleton shimmer
also_called: skeleton screen, skeleton loader, shimmer placeholder, content placeholder
tier: standard
sources: https://www.nngroup.com/articles/skeleton-screens/
component: list
behaviour: none
motion: shimmer
driver: self-playing
platform: any
status: draft
---

## What it does

Grey shapes the same size as the coming content stand in while it loads, with a soft highlight sweeping across them. The real content then fades in without anything moving.

## When to use

For loads of roughly a fifth of a second to a few seconds where the layout is known in advance: lists, feeds, cards, profiles.

## When not to use

For very fast loads, where it only flickers. For unknown layouts, or long jobs that can report progress, use a spinner or a progress bar.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `LOAD_MS` | 2200 | Fake load time |
| `FAST_LOAD_MS` | 150 | Fake load time with Fast load ticked |
| `SHOW_AFTER_MS` | 200 | Wait before the skeleton appears |
| `--shimmer-ms` | 1400ms | Time for one sweep |
| `--band-width` | 40% | Width of the highlight band |
| `--band-opacity` | 0.7 (0.2 in dark mode) | Strength of the highlight band |
| `--fade-ms` | 200ms | Cross-fade from skeleton to content |

## Reduced motion

The placeholders stay still with no sweep. The cross-fade stays.
