---
id: hover-preview-card
name: Hover preview card
also_called: link preview, hover card
tier: standard
sources: https://www.nngroup.com/articles/timing-exposing-content/
component: card
behaviour: hover
motion: fade, scale
driver: state-transition
platform: web, desktop
status: draft
---

## What it does

A small card with details opens after the pointer rests on a link. It stays open while the pointer is on the link or the card, and closes shortly after both are left.

## When to use

To let people check where a link goes, or who a name belongs to, without leaving the page.

## When not to use

For anything people must see to finish the task, or for actions. Touch users may never find it, so the link itself has to work without it.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `OPEN_DELAY_MS` | 500 | Rest time before the card opens |
| `CLOSE_DELAY_MS` | 250 | Grace time to move onto the card |
| `IN_MS` | 180 | Enter time |
| `OUT_MS` | 140 | Exit time |
| `FROM_SCALE` | 0.95 | Size the card grows from |
| `OFFSET_PX` | 8 | Gap between link and card |
| `SLIDE_PX` | 4 | Distance the card slides down as it opens |

## Reduced motion

The card only fades, in 100 ms. It does not scale or slide. The delays stay.
