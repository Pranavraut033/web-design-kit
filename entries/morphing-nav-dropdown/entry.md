---
id: morphing-nav-dropdown
name: Morphing dropdown menu
also_called: morphing dropdown, morphing navigation
tier: product
sources: https://lokeshdhakar.com/dev-201-stripe.coms-main-navigation/, https://css-tricks.com/building-a-complex-ui-animation-in-react-simply/, https://codyhouse.co/gem/stripe-navigation
originated: Stripe=https://codyhouse.co/gem/stripe-navigation
component: menu
behaviour: hover
motion: morph, slide
driver: state-transition
platform: web
status: draft
---

## What it does

Pointing at a menu item swings one panel open under it. Moving to another item keeps that same panel: it slides across and changes width and height to fit the new content. The old content fades out to one side and the new content comes in from the other. The side depends on the direction you moved. Leaving the menu and the panel tilts the panel back and fades it.

## When to use

A site header with three to five menu items that each open a different set of links. A menu where people look through several items before they choose.

## When not to use

A menu with one drop-down, because there is nothing to move between. A narrow phone layout, where one menu button that shows every link is easier to use.

## Numbers

The sources measured or rebuilt this pattern. Their values are not from the original code.

| Constant | Value | Controls |
|---|---|---|
| `--move-ms` | 400ms | Slide and resize of the panel, the arrow and the lower section. From a source |
| `--swing-ms` | 300ms | Swing and fade when the panel opens or closes. From a source |
| `--fade-ms` | 200ms | Crossfade of the content, half of the move time. From a source |
| `--tilt-deg` | -15deg | Tilt of the closed panel. From a source |
| `--perspective-px` | 2000px | Depth of the tilt. From a source |
| `--shift-px` | 20px | Sideways movement of the content. From a source |
| `--gap-px` | 10px | Space between the menu and the panel; the pointer can cross it. Tuned by eye |
| `CLOSE_DELAY_MS` | 120 | Wait before closing after the pointer leaves. Tuned by eye |
| `MORPH_MIN_OPACITY` | 0.05 | Above this, a closing panel slides to the next item instead of opening in place. Tuned by eye |

The panel widths, 236, 200 and 150 px, are made to fit this small card. The heights come from the content.

## Reduced motion

The panel changes place and size at once, with no tilt and no sideways movement. Opening and closing is a 120 ms fade.
