# Mac trackpad

People with a Mac expect to pinch a photo and swipe back without looking for a button. An app or web app that ignores the trackpad feels
like a visitor. Read this for a Mac app, for Electron, Tauri or Flutter on Mac, and for a website with a map, canvas, timeline,
viewer or sideways scroller.

Checked against official pages on 28 December 2026. Nothing here was tried on a real trackpad yet: try it before you call it done.

## The rule

**Use every gesture that suits the job, and make none of them the only way.** People change gestures or switch them off, and many use a mouse.
Each gesture also has something visible to click and a key or menu item.

| The screen holds | Give it | Also there for everyone |
|---|---|---|
| Photo, PDF, design canvas | Pinch, double-tap with two fingers to zoom in and back, two-finger pan, rotate if turning makes sense | Zoom in, zoom out, actual size, fit, rotate |
| Map | Pinch, pan in every direction | Zoom buttons, search |
| Timeline, calendar, wide table | Sideways scroll, pinch to change the scale | Previous, next, today, a scale control |
| Pages, history, steps you can go back through | Two-finger swipe that follows the fingers | Back and Forward |
| List of messages, files, tasks | Swipe on a row, two-finger click for its menu | The same actions in the menu bar or window, working on the selection |
| Text, links, files | Force click for a preview or look-up | Space for Quick Look where the app has it |
| Snapping, guides, a slider's end | A light tap from the trackpad (native apps) | The visible guide or value |

An ordinary reading page needs none of this. Leave its scrolling, pinch and swipe to the browser.

## Leave these to the system

Mission Control, App Exposé, moving between desktops and full-screen apps, the Apps view, Show Desktop and Notification Centre. Build nothing on three or
four fingers. Finger counts differ between macOS versions and people change them, so don't print them in your help text.

## How it should feel

- **It follows the fingers.** The page or picture moves while they move, and can be taken back half way. Nothing waits for release.
- **Zoom stays under the pointer.** The detail you point at doesn't slide away.
- **Ends are soft.** Past the largest or smallest size it gives a little and comes back.
- **A second pinch carries on** from where the first ended.
- **One flick, one slide.** The scroll that runs on after a flick is not a new command.
- **Content scrolls first.** A swipe only turns the page if the content was already at its edge when the swipe began.
- **Lists and documents keep to one direction; canvases and maps move freely.**
- **Haptics are rare**: only for something the person is doing now, with a visible cue as well.

## Try it

| Do this | It is a fault if |
|---|---|
| Pinch over a corner detail, reverse, go past both limits | nothing happens, the detail slides off, or it jumps or sticks |
| Pinch, let go, pinch again | it starts again from the old size |
| Swipe back slowly and stop half way | nothing moves, or the page leaves anyway |
| Swipe hard to the end of a carousel or table | the browser goes back a page |
| Flick once through slides | two or more go by |
| Pinch out in Safari on a canvas | the tab overview opens and the canvas has lost its state |
| Pinch where there is only text | the page no longer zooms |
| Two-finger click a row, a selection, the canvas | no menu, or it holds something found nowhere else |
| Do every task with a plain mouse, then with keys only | something can't be reached |

## Native: SwiftUI and AppKit

| For | Use |
|---|---|
| Pinch in a viewer | `NSScrollView.allowsMagnification` (off by default) with `minMagnification` and `maxMagnification`. SwiftUI's `ScrollView` has no zoom: wrap an `NSScrollView` or use `MagnifyGesture` |
| Pinch in your own view | `NSMagnificationGestureRecognizer`: size at the start × (1 + `magnification`). SwiftUI: `MagnifyGesture`, macOS 14. Keep a stored size, multiply by the live value, store it in `onEnded` |
| Zoom at the pointer | `setMagnification(_:centeredAt:)`; through `animator()` when a button does it |
| Two-finger double-tap | `rectForSmartMagnification(at:in:)` returns the column or picture under the pointer; `smartMagnify(with:)` in a view without a scroll view |
| Rotate | `RotateGesture` (macOS 14) or `NSRotationGestureRecognizer` |
| Swipe between pages | `trackSwipeEvent(options:dampenAmountThresholdMin:max:usingHandler:)`. First check `NSEvent.isSwipeTrackingFromScrollEventsEnabled`; draw until `isComplete`, which comes after the fingers lift |
| Scroll first, then swipe | `wantsScrollEventsForSwipeTracking(on:)` returns true for `.horizontal` |
| Free movement on a canvas | `usesPredominantAxisScrolling = false` |
| Row actions | `.swipeActions`; `tableView(_:rowActionsForRow:edge:)`. A full swipe runs the first action, so make that one undoable. `.swipeActions` replaces the Delete that `onDelete` gave you |
| Row and canvas menus | `.contextMenu`; in AppKit set the view's `menu` or override `menu(for:)` |
| Force click | `quickLook(with:)`, and call `super` when there is nothing to show. The Space key is yours to add |
| Haptics | `NSHapticFeedbackManager`: `.alignment` for snaps and ends. `NSAlignmentFeedbackFilter` decides when a snap deserves one. SwiftUI: `.sensoryFeedback(.alignment, trigger:)`; `.success` and `.selection` do nothing on a Mac |
| Work after scrolling stops | `.onScrollPhaseChange` (macOS 15), phase `idle`; not `decelerating`, which still moves |
| Pointer shape | `.pointerStyle` (macOS 15): open and closed hand for panning, resize on dividers and edges |

- Prefer gesture recognizers to overriding `mouseDown`. On a Mac with a touch display, gestures with several fingers reach AppKit views only
  through recognizers. When one is cancelled, put back the half-done change.
- Your own scroll code: a mouse wheel sends no phases. Don't wait for an end that never comes, and scale the values when
  `hasPreciseScrollingDeltas` is false. The values already follow the person's scroll direction, so don't flip them.

## Websites and web views

| For | Use |
|---|---|
| Pinch on a canvas or map | A `wheel` listener on **that element only**, with `{ passive: false }`: if `event.ctrlKey`, call `preventDefault()` and zoom by `deltaY` around `clientX`, `clientY`. Works in Chromium, Firefox and Safari 15 or later. Ctrl with a real wheel looks the same, so let it zoom too |
| Pan on a canvas | The same listener without `ctrlKey`: call `preventDefault()` here too, or the page scrolls or goes back, then move by `deltaX` and `deltaY`. On a small map inside a long page, let plain scrolling go to the page instead. Read `deltaMode` first (pixels, lines or pages) |
| Rotate | Safari only: `gesturechange` with `event.rotation`. If you cancel gesture events for this, take `event.scale` from them too, because the wheel events then stop |
| Slides | `scroll-snap-type: x mandatory` and `scroll-snap-stop: always`. Don't count wheel events. `scrollend` tells you it has settled |
| Sideways scroller that sends people back a page | `overscroll-behavior-x: contain` on it. Safari has an open bug and may still go back, so test there and never keep unsaved work only in the page |
| Steps driven by the wheel | Skip events where `event.momentum` is true. Safari and Firefox lack it: allow one step per burst |

- Never cancel pinch or wheel on `document`. The page itself must stay zoomable.
- `touch-action` is about fingers on a screen. It does not stop a trackpad pinch.
- You can't tell a trackpad from a mouse reliably. Give scroll and pinch the same meaning for both.
- Whatever your own code does by pinch, rotate or swipe also needs a single click (WCAG 2.5.1), and whatever it does by dragging works
  without dragging (WCAG 2.5.7).

| Shell | Know this |
|---|---|
| Electron | `setVisualZoomLevelLimits(1, 3)` allows pinch zoom of a document, `scrollBounce: true` gives soft ends. Don't build Back on the `swipe` event: it needs a setting most people don't have |
| WKWebView | Swipe back and pinch are off until `allowsBackForwardNavigationGestures` and `allowsMagnification` are set |
| Tauri 2 | `zoomHotkeysEnabled` adds a script that also reacts to a pinch, probably in jumps of 20%. Test it, and leave it off if you handle the pinch yourself |
| Flutter | Trackpad gestures arrive as `PointerPanZoom` events. On the web, scrolling arrives as `PointerScrollEvent` and a pinch as `PointerScaleEvent`, both in `onPointerSignal`: handle all of them. `InteractiveViewer` already pans and pinches. Leave `PointerDeviceKind.trackpad` out of `supportedDevices` where two fingers must not drag |

**On Windows** a precision touchpad also sends very small steps, so scale by the size of the step and the same code works. WebView2 has pinch and swipe back **on** by default, the opposite of the Mac. Microsoft describes both for touch screens, so test the touchpad separately.
