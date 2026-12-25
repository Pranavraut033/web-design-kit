---
id: command-palette
name: Command palette
also_called: command bar
tier: standard
sources: unverified
popularised: Sublime Text=https://techinch.com/blog/the-history-of-command-palettes
component: dialog
behaviour: key press, typing
motion: fade, scale
driver: state-transition
platform: desktop, web
status: draft
---

## What it does

A shortcut opens a search box over the app. Typing filters a list of actions by name. The letters only have to appear in order, so "tfw" finds "Toggle full width"; unbroken matches and word starts come first. Arrows move the highlight, Enter runs the action and the box closes.

## When to use

In apps with many actions, for people who use the keyboard. It reaches any action without hunting through menus.

## When not to use

Not as the only way to reach an action, because nobody can guess the names. Not worth it in a small app with a few visible buttons. On phones use a normal search screen.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `IN_MS` | 180 | Time for the palette to appear |
| `OUT_MS` | 120 | Time for it to leave |
| `FROM_SCALE` | 0.96 | Size it grows from |

## Reduced motion

The palette and the dimmed backdrop appear and go at once, with no fade or growth.
