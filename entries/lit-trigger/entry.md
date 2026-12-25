---
id: lit-trigger
name: Open-state trigger highlight
also_called: active state, open state
tier: standard
sources: https://linear.app/changelog/2021-11-08-linear-preview-new-filters, https://www.raycast.com/changelog/macos/2-15, https://www.radix-ui.com/primitives/docs/components/dropdown-menu
component: button
behaviour: tap
motion: highlight
driver: state-transition
platform: any
status: draft
---

## What it does

The button or row that opened a menu stays marked for exactly as long as the menu is open. The mark does not depend on the pointer, so it stays while you move into the menu. A button gets a filled look. A right-clicked row gets an outline, and its selection does not change. Only one thing is marked at a time.

## When to use

A toolbar with several menu buttons side by side, so it is clear which one the open menu belongs to. A list with a right-click menu, so people can check they are about to act on the right row.

## When not to use

When the menu covers its button, because the mark cannot be seen. For a switch or a filter that stays on after the menu closes; that needs its own lasting style, or the two states get mixed up.

## Numbers

All values are tuned by eye. The sources state none.

| Constant | Value | Controls |
|---|---|---|
| `HOLD_MS` | 450 | Touch hold on a row that counts as a right-click |
| `HOLD_SLOP_PX` | 10 | Finger movement that cancels the touch hold |
| `MENU_GAP_PX` | 6 | Space between a button and its menu |
| `MENU_EDGE_PX` | 8 | Smallest space between the menu and the edge of the card |
| `--menu-in-ms` | 120ms | Fade-in of the menu |

The mark itself has no transition. It appears and goes away at once.

## Reduced motion

The menu appears without its fade. The mark is the same, because it never moves.
