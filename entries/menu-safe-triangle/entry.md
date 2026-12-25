---
id: menu-safe-triangle
name: Submenu safe triangle
also_called: safe area, V-shaped buffer zone, menu aim, triangle principle, diagonal problem, mega menu
tier: standard
sources: https://bjk5.com/post/44698559168/breaking-down-amazons-mega-dropdown, https://asktog.com/columns/022DesignedToGiveFitts.html, https://linear.app/now/invisible-details
originated: Apple=https://asktog.com/columns/022DesignedToGiveFitts.html
component: menu
behaviour: hover
motion: none
driver: gesture-tracked
platform: desktop, web
status: draft
---

## What it does

Pointing at a menu item opens its submenu at the side. An invisible triangle runs from the pointer to the two near corners of the submenu. While the pointer moves inside it, the items it crosses do not light up and the submenu stays open. Moving straight up or down leaves the triangle, so the next item opens at once.

The triangle is redrawn from the pointer as it moves. This is the later web form. In the older desktop form the edges stayed fixed.

## When to use

A menu whose items open submenus to the side. A shop or documentation menu where each category on the left shows a panel on the right.

## When not to use

A menu with no submenus, or one whose submenus open on click; there is nothing to protect. A menu used only by touch, because there is no pointer travelling over the other items.

## Numbers

| Constant | Value | Controls |
|---|---|---|
| `REST_MS` | 500 | Rest on another item inside the triangle before it opens anyway. About half a second is reported for old Mac menus in a developer note from 2000; other accounts differ |
| `TRAIL_PX` | 6 | How far back the direction of movement is measured, so one uneven pixel does not count as a turn. Tuned by eye |

The triangle itself has no size setting. The pointer and the submenu decide it.

## Reduced motion

Nothing changes. The menus open and close at once with no movement, and the drawn triangle only follows the pointer.
