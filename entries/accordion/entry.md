---
id: accordion
name: Accordion
also_called: expand and collapse
tier: standard
sources: https://www.nngroup.com/articles/accordions-on-desktop/
component: accordion
behaviour: tap
motion: expand
driver: state-transition
platform: any
status: draft
---

## What it does

Tapping a heading opens its panel in place and pushes the rest down. Tapping again closes it. Several panels can be open at once.

## When to use

For long pages where people need only a few parts, such as help questions or settings groups.

## When not to use

When people need most of the content, show it all with headings. Do not hide things they must see before acting, such as a price or a warning.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `EXPAND_MS` | 240 | Time to open or close a panel and turn the arrow |

## Reduced motion

Panels open and close at once. The arrow flips without turning.
