---
id: optimistic-update
name: Optimistic update with retry
also_called: instant save
tier: standard
sources: unverified
component: list, button
behaviour: tap
motion: none
driver: state-transition
platform: any
status: draft
---

## What it does

The change shows at once and saves in the background. Success is silent. If the save fails, the change is undone and a Retry button appears.

## When to use

For small, frequent changes that almost always succeed, such as a favourite, a like or a ticked task.

## When not to use

For payments, deletions that cannot be restored, or anything where showing success too early does harm.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `SAVE_MS` | 1200 | Pretend time the server takes to answer |

## Reduced motion

There is no movement to remove except the small press shrink on Retry, which is turned off.
