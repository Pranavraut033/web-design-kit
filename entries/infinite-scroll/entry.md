---
id: infinite-scroll
name: Infinite scroll loader
also_called: infinite scrolling, load more button, integrated pagination
tier: standard
sources: https://www.nngroup.com/articles/infinite-scrolling-tips/
component: list
behaviour: scroll
motion: append
driver: state-transition
platform: any
status: draft
---

## What it does

More items are added as the end of the list comes near. After a few automatic loads, a Load more button takes over.

## When to use

For feeds browsed for fun, with no clear end and no need to return to an exact place.

## When not to use

When people search for one item, compare items, or need the page footer. Use pages or a button.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `BATCH_ITEMS` | 10 | Items added per load |
| `LOAD_AHEAD_PX` | 120 | Distance from the end that starts a load |
| `LOAD_MS` | 900 | Pretend network delay |
| `AUTO_BATCHES` | 2 | Loads that happen without a button |
| `TOTAL_BATCHES` | 5 | Loads before the list ends |

## Reduced motion

The spinner is hidden and the word Loading stays. New items appear without a fade.
