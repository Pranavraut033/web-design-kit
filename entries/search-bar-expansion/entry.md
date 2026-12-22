---
id: search-bar-expansion
name: Search bar to search screen
also_called: search view expansion
tier: official
sources: https://raw.githubusercontent.com/material-components/material-components-android/master/docs/components/Search.md
component: search field
behaviour: tap
motion: expand
driver: state-transition
platform: android
status: draft
---

## What it does

A rounded search bar grows into a full-screen search view with suggestions. The back arrow shrinks it into the bar again.

## When to use

When search is a main entry point and needs room for history and suggestions.

## When not to use

Not when results filter a visible list in place; keep the field where it is.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `OPEN_MS` | 300 | Bar grows to full screen |
| `CLOSE_MS` | 250 | View shrinks back |
| `FADE_MS` | 150 | Suggestion fade |
| `FADE_DELAY_MS` | 100 | Wait before suggestions appear |
| `EASE` | cubic-bezier(0.2, 0, 0, 1) | Curve of the growth |

## Reduced motion

The view opens and closes at once. Only the suggestions fade, over 150 ms.
