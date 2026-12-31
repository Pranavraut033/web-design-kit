---
id: spring-loaded-target
name: Spring-loaded drop target
also_called: spring loading, spring-loaded folders
tier: official
sources: https://developer.apple.com/design/human-interface-guidelines/drag-and-drop, https://support.apple.com/guide/mac-help/change-pointer-control-settings-accessibility-unac899/mac
originated: Apple=https://patents.google.com/patent/US6307545B1/en
component: folder, button
behaviour: drag, hold
motion: flash, open
driver: gesture-tracked
platform: ios, desktop
status: draft
---

## What it does

While something is being dragged, holding it over a folder or button makes it flash and then open. The drag is still going, so the person can drop inside or go deeper. If they release without dropping anywhere new, the view closes back.

## When to use

When the place to drop something may be hidden inside a folder, tab or view, and dropping must be possible in one drag.

## When not to use

Not where opening is slow or changes data. Not as the only way to move something; offer a Move command too.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `DWELL_MS` | 800 | Time held over a target before it reacts |
| `FLASH_MS` | 90 | Length of each half of a flash |
| `FLASH_COUNT` | 2 | Number of flashes before opening |
| `OPEN_MS` | 250 | Folder opening animation |
| `FADE_MS` | 150 | Fade time under reduced motion |
| `DRAG_START_PX` | 4 | Movement before a press becomes a drag |
| `STIFFNESS` | 400 | Spring that returns an undropped file |
| `DAMPING` | 30 | Damping of that spring |

## Reduced motion

The folder contents fade in without scaling. An undropped file goes back at once. The flash stays, because it warns that the folder is about to open.
