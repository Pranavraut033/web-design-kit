---
id: magnetic-button
name: Magnetic button
also_called: magnetic hover, magnetic cursor, sticky button
tier: award
sources: https://ui.aceternity.com/components/magnetic-button, https://tympanus.net/codrops/2020/08/05/magnetic-buttons/
component: button
behaviour: hover
motion: spring
driver: gesture-tracked
platform: web, desktop
status: draft
---

## What it does

When the pointer comes near, the button leans toward it, and its label leans a little further. When the pointer moves away, the button springs back.

## When to use

For a single standout action on a marketing or portfolio page, with plenty of space around it.

## When not to use

In dense interfaces, forms or tools people use all day, because a moving target is harder to hit. It does nothing on touch screens.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `RADIUS_PX` | 90 | Distance from the centre where the pull starts |
| `STRENGTH` | 0.35 | Share of the pointer offset the button moves |
| `LABEL_STRENGTH` | 0.5 | Share of the pointer offset the label moves in total |
| `STIFFNESS` | 150 | Spring pull toward the target |
| `DAMPING` | 15 | How fast the spring settles |

## Reduced motion

The effect is off. The button stays still and works as a normal button.
