# Finger: phones, tablets and touch screens

For anything a finger will use: a phone or tablet app, and every website, because most of them are opened on a phone. If the same screen
also gets a mouse or keyboard, read `touch-and-mouse.md` too. For what each framework gets wrong, see `apps.md`.

Checked against official pages and the original studies on 28 December 2026. Not tried on real phones yet.
**Must** below means a WCAG criterion for web content; for apps the same points are good practice. The rest is platform advice.

## Sizes

| Where | Finger area | Space around it |
|---|---|---|
| iPhone, iPad | 44 × 44 pt | about 12 pt around a control with a shape, 24 pt around a bare icon or text |
| Android | 48 × 48 dp | 8 dp |
| Windows touch | 40 × 40 epx, or 32 tall when at least 120 wide | 4 epx on touch-first screens |
| Web | 44 × 44 px for real controls; **must** be 24 × 24 px or spaced so 24 px circles don't overlap | |

- The drawing may be smaller than the finger area. Make the **clickable element** bigger with padding, not the icon.
- Two enlarged areas must not overlap. In Compose, reserve the room with `minimumInteractiveComponentSize()`, placed before size modifiers.
- In SwiftUI, `.contentShape(Rectangle())` after `.padding()` makes the padding count.
- Keypads, steppers and number grids: about 9.6 mm a key, since people tap them fast.

## Hands

- **There is no single thumb zone.** Reach changes with the phone, the hand and the grip. In one 2013 study of people in public, when phones were smaller, 49% used one hand, 36%
  cradled the phone and 15% used both hands. They switched often, and about a third of one-handed users used the left thumb.
- So: main actions low or in the middle, where either hand gets them. Never the only copy in a top corner.
- **Keep opposites apart.** Edit and delete, minus and plus: taps land a little beside where people aim, and how far off depends on the place on the screen.
- **The finger hides what it touches.** Show a slider's value, a drag preview or a picked letter above it.
- Destructive: never the default button. Last in a long-press menu on iPhone; at the top, in red, in an action sheet with at most four buttons, Cancel included.

## Gestures

- **Every swipe, pinch, long press and drag has something visible to tap that does the same** (web: **must** for swipes, pinches and drags, 2.5.1 and 2.5.7; for a long press it is good advice). A swipe can't
  stand in for another swipe. Signatures and ordinary scrolling are exempt.
- **Stay off the edges.** The system owns the side edges (back) and the bottom (home). On Android an app can protect at most 200 dp of the
  side for precise drags, and nothing at the bottom.
- iPhone also owns three-finger swipes and pinches for undo, copy and paste.
- **Shake or tilt** also needs a button, and a way to switch it off (web: **must**, 2.5.4).
- **Nothing needs hover.** Row actions, hints and menus have a tap or are always there.

## Press

- Every control changes while the finger is on it.
- It acts when the finger **lifts**, so sliding off cancels. Not in `touchstart`, `pointerdown` or `onPressIn`. Keypads and
  instruments may act at once.
- Haptics: the system's named ones (confirm, reject, tick, toggle), rarely, always with something to see. No raw buzzing. On the web
  don't count on vibration: iPhones have none.

## Scroll against drag, on the web

- A sideways drag surface gets `touch-action: pan-y pinch-zoom`. `pan-y` alone blocks zooming. `none` only for a map, game or canvas.
- When the page takes the finger over, `pointercancel` arrives: put everything back as it was.
- `touch-action: manipulation` stops fast taps from zooming. Never block zoom for the whole page.
- `overscroll-behavior: contain` on a sheet's scroll area keeps the page behind still. On iPhone it does nothing on a short sheet that
  can't scroll, so lock the page as well.

## On-screen keyboard

- **The right keyboard:** `type` for email, phone and web address; `inputmode="numeric"` or `"decimal"` for codes and amounts. The Return key
  says what it does: `enterkeyhint="next"`, `"search"`, `"send"`.
- **Nobody retypes:** `autocomplete` with `username`, `current-password`, `new-password`, `one-time-code`; on iOS
  `textContentType = .oneTimeCode`.
- **Fields are at least 16 px**, or an iPhone zooms the page on focus.
- **The send button stays in view.** `interactive-widget=resizes-content` in the viewport tag: Chrome 108, Firefox 133, iOS Safari 27.3. For
  older iPhones, follow `window.visualViewport`.

## The shape of the screen

- **Full height on the web:** `100svh` always fits; `100dvh` follows the browser bars and moves the content while scrolling.
- **Notch and home bar on the web:** `viewport-fit=cover`, then `env(safe-area-inset-bottom)` on bottom bars, and left and right in landscape.
- **Width of the window, never "is it a tablet".** Under 600 dp one column; from 840 dp there is room for two. A window under 480 dp tall stays with
  one. The window changes while the app runs: split screen, rotating, unfolding.
- **Any orientation.** An app that targets Android 16 (API 36) can't lock to portrait on a screen of 600 dp or more; games are exempt. On the web it **must** not be locked unless the content needs it (1.3.4).
- **Foldables:** no dialog or menu across the fold. Half open, split the screen at the fold.
- **iPad:** every pane can still be reached when the window is narrow, and the chosen row stays marked.

## Try it

| Do this | It is a fault if |
|---|---|
| Use it one-handed with the right thumb, then the left | the main action needs a second hand or a stretch |
| Tap 1 to 2 mm beside a small icon | nothing happens, or its neighbour answers |
| Press, slide off, lift | it still fires |
| Do every task without swiping, pinching or holding | something can't be done |
| Drag a slider near the side edge | the app goes back |
| Scroll with the finger starting on each thing that can be dragged | the page is stuck |
| Tap plus ten times, fast | the page zooms, or taps get lost |
| Fill the form with the on-screen keyboard only | wrong keys, a hidden field or a hidden button |
| Turn it, split the screen, unfold it | something is cut off or typed text is gone |

A phone-sized browser window finds layout faults. It does not show reach, grip, the real keyboard or haptics: say so.
