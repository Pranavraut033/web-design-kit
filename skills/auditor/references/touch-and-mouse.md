# Finger, mouse, pen and keyboard on one device

A Windows laptop with a touch screen, a Mac with a touch display, an iPad with a trackpad, an Android tablet at a desk, a touch monitor on Linux.
Read `touch.md` and `keyboard-and-mouse.md` for the basics. This page is about both at once.

Checked against official pages on 28 December 2026. Not tried on such devices yet.

## The rule

**Don't guess the device. Answer the hand that is touching it now.** People switch between finger, mouse and keys within one task. There is no
"touch mode" and no "desktop mode": everything works all the time, and only the details follow the last press.

- **The layout stays still.** Changing from mouse to finger moves nothing.
- **The finger area grows, the drawing doesn't have to.**
- **Everything on hover has a tap.** Everything on right-click also opens by holding.
- **Everything by finger also works by mouse and keys.** A strip you swipe has arrows, or follows the wheel.

| Job | Finger | Mouse or trackpad | Keyboard |
|---|---|---|---|
| Menu for a thing | hold | right-click, two-finger click | menu key or Shift+F10 on Windows and Linux |
| Move a thing | hold, then drag | drag | Move command |
| Hidden row buttons | tap the row or select it | hover | focus the row |
| Tooltip | hold, or no tooltip needed | hover | focus |
| Zoom | pinch | pinch, Ctrl or Command with the wheel | plus, minus, 0 |
| Several rows | a Select button | Shift and Ctrl or Command | Shift with arrows |

## Websites

- Never decide by user agent or width. An iPad's Safari says it is a Mac, and large screens have touch.
- `pointer` and `hover` describe **one** input the browser picked. `any-pointer: coarse` is true if **any** finger can come. Use
  it to give room, and never to remove something. No query sees a keyboard.

```css
.icon-button { min-width: 32px; min-height: 32px; }
@media (any-pointer: coarse) { .icon-button { min-width: 44px; min-height: 44px; } }

.row-actions { opacity: 1; }
@media (hover: hover) and (not (any-pointer: coarse)) {
  .row-actions { opacity: 0; }
  .row:hover .row-actions, .row:focus-within .row-actions { opacity: 1; }
}
```

- For behaviour, read `event.pointerType` on **each** `pointerdown`: `mouse`, `pen`, `touch`, or empty when unknown. Never store the first one.
- Listen to `click` and pointer events, never touch events alone.
- After a tap, `:hover` can stick. Put decorative hover styles inside `@media (hover: hover)`.
- `:focus-visible` shows the ring for keys and hides it for taps. Text fields always show it.
- A menu opened from the keyboard has no pointer position: place it at the focused element.

## Windows

- 40 × 40 epx to the touch. WinUI's own controls do this. **Compact sizing only on a dense panel**, never the whole app.
- Set `ContextFlyout`: it answers right-click, hold and the keyboard. Don't build menus on the right mouse button.
- The touch keyboard must not cover the field: standard text controls handle it; for your own layout use `InputPane`.
- Windows 11 has no tablet mode. Code that waits for the Windows 10 signal never adapts.
- A pen coming near cancels the finger. Clean up in `PointerCanceled` and `PointerCaptureLost`.

## Mac with a touch display

Apple added this to its guidelines in October 2026. Touch comes second: every function still works with pointer and keyboard.

- Layout and control size stay as they are. Standard controls take care of their own finger area.
- Tap clicks, hold opens the menu, hold and move drags, **one** finger scrolls, two fingers pinch or turn. There is no hover.
- An important control that appears on hover also appears when someone taps near it, without firing. Tooltips need no touch version.
- AppKit: use target-action and gesture recognizers. Overriding `mouseDown` on a control still works for one finger, but blocks everything else until it lifts. `NSApp.currentEvent` in an action may be the wrong event.
- You can try touch through Sidecar on an iPad.

## iPad with trackpad and keyboard

- Room for the pointer: about 12 pt around shapes, 24 pt around bare icons. In a bar, the areas touch so the highlight doesn't flicker.
- Pointer effects: highlight for bar items, lift for small single things, hover for large ones: `hoverEffect`, `UIPointerInteraction`.
- Tab moves between areas, arrows inside. Name your shortcuts with `discoverabilityTitle` so people find them.
- Custom gestures: a trackpad pinch has `numberOfTouches` 0, and `location(ofTouch:in:)` then crashes.
- Hovering with the Pencil shows a preview and never does anything.

## Android tablets, foldables and ChromeOS

- Right-click and two-finger tap open the same menu as holding: `OnContextClickListener`. Clickable things react to hover.
- Tab and arrows do the main task, Enter sends in a chat, Escape closes, Ctrl with the wheel zooms. Text fields show focus when a screen is for typing.
- Plugging in or removing a keyboard loses nothing.
- List your shortcuts for Meta+/ with `onProvideKeyboardShortcuts`.
- A palm on the screen leaves no mark: undo on `ACTION_CANCEL` and `FLAG_CANCELED`.

## Linux

- Every tooltip also appears by holding, and holds nothing essential. Hold opens the menu: `GtkGestureLongPress`.
- Use two fingers at most. Three and four, and drags from the top and bottom edge, belong to the system.

## Flutter and Electron

- **Flutter** goes compact on every desktop, touch or not. Set `visualDensity` to `standard` where a finger is possible. A mouse can't drag a strip by
  default: `dragDevices` replaces the whole list, so name touch, stylus, trackpad and mouse.
- **Electron:** pass `params.menuSourceType` to `menu.popup({ sourceType })`, so a menu opened by finger acts like one (Windows and Linux).

## Try it

| Do this | It is a fault if |
|---|---|
| Tap a button, click the next, press Tab | the layout moves, a hover look stays, or the ring is missing |
| Do every task with a finger, then again with mouse and keys only | one way can't finish it |
| Hold a row, then right-click it | the menus differ, or one is missing |
| Hold a row and start to scroll | the menu opens anyway |
| Drag with a finger, then with the mouse, then with a pen | one scrolls the page or stays stuck |
| Tap a field with no keyboard attached | the on-screen keyboard covers it |
| Attach or remove the keyboard while typing | text or place is lost |
