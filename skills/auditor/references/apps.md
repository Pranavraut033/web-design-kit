# Apps: phone, tablet and desktop

For anything that is not a page in a browser tab. The 21 patterns in `SKILL.md` still apply: a dead button is dead everywhere. This
file adds what people expect from an app on their own device, and where each framework gets it wrong by default.

**Read only what you need:** *Things to try*, then your platform, then your framework.
How it is used matters as much as the framework: `touch.md`, `keyboard-and-mouse.md`, `touch-and-mouse.md`, `mac-trackpad.md`, and
`desktop-systems.md` for what Mac, Windows and Linux do differently.
Motion and named effects: `ui-interactions` works for every platform. Web layout inside Tauri: `ui-builder`, `references/ui-ux.md` section 10.

The framework notes were checked against the official documentation on 28 December 2026. APIs change: look up the version the project
uses before you rely on a name here. The desktop checks were tried on Mac apps only; the rest has not been tested on real apps yet.

**A change to an existing app** gets these checks only for what you add and what your change moves. Report old faults and leave them.
**A new app** gets the core job first, then the checks. Skip what makes no sense for it, and say so.

## Things to try

"I used it and it worked" misses these. Do the action, then compare it with the fault.

### Every app

| Do this | It is a fault if |
|---|---|
| Press the same spot twice, fast, on everything that starts, stops, adds or removes | the second press hits another control, or undoes the first |
| Watch the screen while a message or button appears | anything under the finger or pointer moves |
| Type half a value and press the main button at once | the old value is used |
| Change a field, leave it, undo. Delete three things, undo three times | the change stays, something else changes, or typed text is missing |
| Search for two facts from different fields. Then select an item and search until it is hidden | it is not found, or something you can't see gets deleted |
| Open the largest realistic item and a list of 1,000 | typing trails, scrolling shows gaps |
| Pick another item while the first is still loading | the old item's details show under the new name |
| Let something new arrive while you type or read | the cursor, the scroll position or an open row is lost |
| Close the app, or let the system end it, and open it again | you start from zero: place, choices or a half-written text are gone |
| Go offline, or make saving fail, then type and leave | the change is lost without a word, or an alert comes with every key |
| Damage the saved file in a test copy and start | the app looks empty, saves over the file, or locks the person out |
| Set the largest system text size | labels are cut or buttons leave the screen |

### Phone and tablet

| Do this | It is a fault if |
|---|---|
| Open the keyboard in the lowest field | it covers the field or the main button |
| With the keyboard open, tap the main button once | the tap only closes the keyboard |
| Swipe back, slowly, and let go half way | nothing follows the finger, or the screen is left anyway |
| Swipe an edit sheet down after typing | the text is gone without a question |
| Rotate, unfold or resize in the middle of a form | text, scroll position or an open part is lost |
| Look at the top, the bottom and, in landscape, the sides | something sits under the status bar, the camera or the home bar |
| Switch tabs and come back | the tab starts from its first screen |

### Desktop

| Do this | It is a fault if |
|---|---|
| Do the main task by keyboard only: save, find, undo, delete, close | you need the mouse |
| Right-click a row, a selection and a text field | nothing happens |
| Select several rows with Shift and Ctrl or Command, then delete | only one goes |
| Drop a file on the window and on the app icon | it is refused in silence |
| Move the divider, then walk through rows of different kinds | the divider or the preview jumps |
| Resize small, quit, reopen | size, sorting or column widths are forgotten |
| Start the app a second time | a second copy opens, or nothing seems to happen |
| Quit with unsaved changes, by shortcut as well as by the close button | one of the two skips the question |

## What people expect, by platform

- **iPhone and iPad.** Edge swipe goes back. Sheets close by swiping, but not over unsaved text. Shake or three-finger swipe undoes. The
  keyboard fits the field: email, number, a labelled Return key.
- **Android.** Back shows where it leads, can be let go half way, and undoes one step. The app draws behind the system bars and keeps controls clear of
  them. It fills large and folded screens in any orientation. Up never leaves the app.
- **Mac.** Every main command is in the menu bar with its shortcut; what can't be used now is grey there, not gone. Command-comma opens settings in a
  window. Closing the last window usually leaves the app running, and the Dock icon brings a window back. A menu bar app has no such menus: Return
  does the main action, Escape closes, and Return never replaces something that is running.
- **Windows.** Ctrl shortcuts and F2 to rename. The main button comes first and Cancel last; Enter does the main action if you set a default, Escape the safe one. Don't make a destructive action the default.
  Looks right at 150% and 200% scaling.
- **Linux (GNOME).** Ctrl+W, Ctrl+Q, Ctrl+comma, Ctrl+? and F10 work. The window works narrow. Undo in a toast where undo is real; ask only where it isn't. Restore the
  window's size, not its position.
- **Linux (KDE Plasma)** differs: settings are "Configure" with Ctrl+Shift+comma, buttons run Save, Discard, Cancel, and there is a File > Quit.

## Where frameworks trip people up

### SwiftUI

| People see | Do |
|---|---|
| The divider jumps when another row is chosen | Don't put `.id(item.id)` directly on a pane of `HSplitView`. Put it inside a container that stays |
| The old item's details under the new title | `.task(id: item.id)`, clear or show loading at its start, and check for cancellation before you assign |
| A swipe closes the sheet and the text is gone | `.interactiveDismissDisabled(hasChanges)` with visible Cancel and Done, and `confirmationDialog` to discard |
| Every start begins at the first screen | `@SceneStorage` for small things such as the selected tab. It goes when its window is closed, so the last open item belongs in `@AppStorage` or your own store |
| Typing trails | Don't load images or PDFs in `body`. Load once per item, off the main thread, at the size shown |
| No Settings item on Mac | A `Settings { }` scene; `.commands` and `keyboardShortcut` for the other menus |

### UIKit and AppKit

| People see | Do |
|---|---|
| The keyboard covers the field | Constrain the content to `view.keyboardLayoutGuide.topAnchor`; `keyboardDismissMode` on the scroll view |
| A row shows another row's picture or tick while scrolling | Set every property for every cell, the empty case too, and check that a late image still belongs to the item |
| Command-Q skips the question the close button asks (AppKit) | `applicationShouldTerminate(_:)`. If it returns `.terminateLater`, always call `reply(toApplicationShouldTerminate:)`, or the app can never quit |
| The first click only wakes the window (AppKit) | `acceptsFirstMouse(for:)` on harmless controls only |
| A crash when a closed window is opened again (AppKit) | `isReleasedWhenClosed = false`; `setFrameAutosaveName(_:)` keeps size and place |

### Jetpack Compose

| People see | Do |
|---|---|
| Open parts and half-filled forms reset after rotating | `rememberSaveable`, `rememberTextFieldState`; screen data in a `ViewModel` |
| A row's state is lost when a new one arrives | `items(list, key = { it.id })`; `Modifier.animateItem()` if rows should move |
| The keyboard covers the send button | `enableEdgeToEdge()`, `adjustResize` in the manifest, `Modifier.imePadding()` on what must stay visible |
| No preview on swipe back, or back does nothing | Switch `BackHandler` on only while there is something to catch. In `PredictiveBackHandler`, reset on `CancellationException` and throw it again |

### Android Views

| People see | Do |
|---|---|
| Custom back steps silently stop on Android 16 | `OnBackPressedCallback` on `onBackPressedDispatcher`, enabled only when needed, in place of `onBackPressed` |
| The last row or the round button is under the navigation bar | Insets for system bars and display cutout together; padding on the list with `clipToPadding="false"`, margin on the button |
| A list jumps to the top after rotating | `stateRestorationPolicy = PREVENT_WHEN_EMPTY` on the adapter |

### React Native and Expo

| People see | Do |
|---|---|
| The first tap on Send only closes the keyboard | `keyboardShouldPersistTaps="handled"` on the scroll view or list |
| The keyboard covers the field | `KeyboardAvoidingView` with a `behavior` on both platforms, and the header height as `keyboardVerticalOffset` |
| Buttons feel dead | `Pressable` with a pressed style, `android_ripple`, and `hitSlop` on small ones |
| Content under the notch or system bars | `react-native-safe-area-context`, not `SafeAreaView` from `react-native` |
| Back does nothing in a `Modal` | Close it in `onRequestClose`; `BackHandler` does not run while it is open |
| Blank gaps in a fast flick | On `FlatList`: a stable `keyExtractor`, `memo()` rows, `getItemLayout` for fixed heights |
| No system back animation (Expo) | `android.predictiveBackGestureEnabled`, then try your own back steps again |

### Flutter

| People see | Do |
|---|---|
| Swipe back does nothing and nobody says why | `PopScope` with `canPop: false` only while there are unsaved changes, `onPopInvokedWithResult`, and a visible Cancel |
| No ripple on a card | Paint the background with `Ink`, not `Container`, under the `InkWell` |
| Buttons behind the system bars | `SafeArea` or `SliverSafeArea`. Don't rely on the edge-to-edge opt-out |
| Android switches on an iPhone | `Switch.adaptive()` and the other `.adaptive()` controls |
| Long lists open slowly | `ListView.builder`, with `itemExtent` when rows are equal |
| Large text is cut | No fixed heights around text; `Expanded` or `Flexible` in rows |

### Electron

| People see | Do |
|---|---|
| A white flash at start | `show: false`, then `show()` on `ready-to-show`, and `backgroundColor` set to the app's own |
| Right-click does nothing in text fields | Handle `context-menu` on `webContents` and build a menu with the edit roles and spelling suggestions |
| A second copy opens | `app.requestSingleInstanceLock()`; in `second-instance`, restore and focus the window |
| Mac shortcuts dead on Windows and Linux | `CmdOrCtrl` in menu accelerators. Not `globalShortcut`, which also catches keys in other apps |
| Buttons in your own title bar ignore clicks | `app-region: no-drag` on each control |
| The window forgets its place | Save and restore its bounds, and check that the screen it was on still exists. On Linux with Wayland only the size can be restored |
| On Mac, the Dock icon brings nothing back | Don't quit in `window-all-closed` on `darwin`; make a window in `activate` if there is none |

### Tauri 2

| People see | Do |
|---|---|
| Copy, paste and undo stop working on Mac after you add a menu | Start from `Menu::default`, or add an Edit menu with the predefined items |
| The window starts in one place and jumps | `visible: false` and the window-state plugin. If the app can quit while hidden, call `show()` yourself |
| Drag to reorder fails on Windows | `dragDropEnabled: false`. This also turns off Tauri's own file-drop events |
| Only gaps in the title bar drag the window | `data-tauri-drag-region="deep"` (2.11 and later); before that, the plain attribute on each child that is not a control |
| It works in Chrome but not in the app | Mac and Linux use WebKit. Test the real app on the oldest system you support |
| A second copy opens | The single-instance plugin, registered first. Its callback must show, unminimize and focus the window |

### WinUI 3, WPF and .NET MAUI

| People see | Do |
|---|---|
| Enter does nothing in a dialog (WinUI) | `DefaultButton` and `CloseButtonText` on `ContentDialog`; for a delete, make Close the default |
| The window is tiny on a sharp screen (WinUI) | Multiply the size by `XamlRoot.RasterizationScale`, once the content has loaded |
| A second copy opens (WinUI) | `AppInstance.FindOrRegisterForKey` in your own `Main`, before any window, then redirect and wait for it to finish |
| Ctrl+S saves the old text (WPF) | `UpdateSourceTrigger=PropertyChanged`, or `UpdateSource()` before saving |
| A long list opens slowly (WPF) | Keep virtualization on, `VirtualizationMode=Recycling`, and leave `CanContentScroll` true |
| A list won't scroll (MAUI) | Put `CollectionView` in a `Grid` row with a limited height, not in a stack |

### GTK 4 and libadwaita

| People see | Do |
|---|---|
| Each start opens another window | In `activate`, present the existing window and make one only if there is none |
| The window freezes while a file loads | The async GIO calls or `GTask`, and update widgets in the callback |
| Narrow windows cut off controls | `AdwBreakpoint` that collapses the split view, and a `width-request` and `height-request` on the window |
| Size forgotten | Bind `default-width`, `default-height` and `maximized` to `GSettings` |

## Trying it without harm or noise

Someone is probably using this computer while you test.

- **Phone apps:** use a simulator or emulator, and say that no real phone was used.
- **Desktop apps:** test the real view in a small program of your own first, with the window never brought to the front. Ask before you use the visible
  app, and say for how long. If nobody can answer, leave it out and report it.
- **No sound.** A key nobody handles plays the alert sound, and a test sends hundreds. On a Mac, start test programs with
  `sandbox-exec -p '(version 1)(allow default)(deny mach-lookup (global-name-regex #"^com\.apple\.audio"))' <program>`
- Use made-up data in a separate folder, never the person's own. Don't open file choosers.
- Stop only the copy you started, by its process id. Delete only what you made.
- A control that ignores your test event may be ignoring the test. Check it a second way before you call it a fault.

When you report, name what you could not try: a real device, a screen reader, another system, a real drag from another app.
