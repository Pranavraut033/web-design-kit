# Mac, Windows and Linux: what differs

For a desktop app, above all one made on one system and shipped on others. Each difference is small, and together they decide whether an
app feels at home. Linux is two systems here: **GNOME** and **KDE Plasma** disagree as often as Mac and Windows do.

Checked against official pages on 28 December 2026: macOS 27, Windows 11, current GNOME and Plasma. Nothing was tried on real Windows or Linux
machines. A few KDE rows come from its source code.

**How to use it:** find out which systems the app ships on and read only those columns. Native controls and dialogs get most of this right by
themselves, so use them first. Keep one small table per system in the code for what is left: button order, labels, shortcuts.

## Noticed first

| | Mac | Windows | GNOME | KDE |
|---|---|---|---|---|
| **Buttons in a dialog** | Cancel, then **Save** on the right | **Save**, Don't save, Cancel | Cancel, Discard, **Save** | **Save**, Discard, Cancel |
| **Closing the last window** | app stays, Dock icon brings it back | app ends | Ctrl+Q ends it; no clear rule for the last window | app ends |
| **Menus** | one bar at the top of the screen, with every command | in the window: menu bar or command bar | one menu button in the header bar | menu bar, or a menu button if there are about 15 items or fewer |
| **Window buttons** | left | right: minimise, maximise, close | right, usually only close | both sides, people move them |
| **Settings** | Settings…, own window, Command+, | Settings, a page in the window, applied at once | Preferences, Ctrl+, | Configure *App*…, Ctrl+Shift+, |
| **Leaving** | Quit *App*, Command+Q | Exit, Alt+F4 | not in the menu, Ctrl+Q | File > Quit, Ctrl+Q |
| **About** | first in the app menu | bottom of the Settings page, or Help | last in the menu | Help menu |
| **Capitals on buttons and menus** | Like This | Like this | Like This | Like This |
| **Icons on buttons** | plain symbols | line icons | icon **or** text | icon **and** text |

**Return in a dialog** presses the main button. For something destructive: allowed on a Mac if the person asked for exactly that, not on GNOME, not
advised on Windows, and KDE makes Cancel the default button. The safe choice everywhere: no destructive default. Escape cancels on all four.

## Keys

Command on a Mac is mostly Ctrl elsewhere. These are the ones that are **not** a simple swap:

| | Mac | Windows | GNOME | KDE |
|---|---|---|---|---|
| Redo | Shift+Command+Z | Ctrl+Y | Ctrl+Shift+Z | Ctrl+Shift+Z |
| Rename in a list | Return | F2 | F2 | F2 |
| Open in a list | Command+Down, Command+O | Enter | Enter | Enter |
| Move to bin | Command+Delete | Delete | Delete | Delete |
| Delete for good | ask first | Shift+Delete | Shift+Delete, ask | Shift+Delete, ask |
| Word by word | Option+arrows | Ctrl+arrows | Ctrl+arrows | Ctrl+arrows |
| Home and End in text | scroll the document; Command+arrows go to the line edge | line edge | line edge | line edge |
| Replace | not checked | Ctrl+H | Ctrl+H | Ctrl+R |
| Reload | not checked | F5 | Ctrl+R | F5 |
| Find next | Command+G | F3 | Ctrl+G or F3 | F3 |
| Full screen | Control+Command+F | F11 | no standard key | Ctrl+Shift+F |
| Drag to copy | Option | Ctrl | Ctrl | not documented |
| Drag to move | Command | Shift | Shift | not documented |
| Shown as | ⌃ ⌥ ⇧ ⌘ in that order | Ctrl+Shift+S | Ctrl, Shift | Ctrl, Shift |

Without a key, dragging within one disk moves and to another disk copies, on Mac, Windows and GNOME.
**Alt** opens menus by letter on Windows, GNOME and KDE: don't use it for your own commands. The Windows, Super and Meta key belongs to the system.

## Quieter differences

- **Pointer over buttons:** an arrow, everywhere. The hand is for links on Mac and KDE; Microsoft's own guides disagree about links.
- **Tab:** on a Mac it may skip buttons until a setting is on. On the others it must reach every control. An app tried only on a Mac can hide a
  broken order.
- **Scrollbars:** hidden on a Mac with a trackpad, always there with a mouse. On Windows a bar of 16 px widens over the content: keep
  controls clear of it.
- **Scroll direction** belongs to the person. Never turn the values round yourself.
- **Middle click pastes** the selected text on many Linux desktops. Don't give that button another job in text.
- **Right-click menus:** hide what doesn't apply. No shortcut names inside on a Mac. On Windows and GNOME also Shift+F10. On a Mac's menu **bar**
  it's the reverse: grey, not gone.
- **Double-click on the title bar** maximises on Windows and GNOME. On a Mac it does what the person chose.
- **Text size:** Windows has its own setting up to 225%, apart from the screen scale. GNOME's Large Text is 1.2 times. For KDE test at 14 pt. A Mac only has a
  setting that supporting apps follow, so offer your own zoom.
- **Font:** the system's: SF Pro 13 pt, Segoe UI Variable 14, Adwaita Sans 11, Noto Sans 10. In CSS `"Segoe UI Variable", system-ui`: Windows needs its font named.
- **Dark mode and accent colour:** follow the system, live. An own switch is unwanted on a Mac; elsewhere offer light, dark and follow system. GNOME
  apps are light unless the person says otherwise.
- **Control size:** Mac 28 pt, Windows 40 epx because fingers use it too, GNOME roomy, KDE dense.
- **Icon beside the clock:** normal on a Mac (one colour), hidden away on Windows, a last resort on KDE, unreliable on GNOME. **Never the only way
  back in.**
- **Badges and progress:** Dock and taskbar on Mac and Windows; on Linux only some docks. Show progress in the window as well.
- **Notifications:** ask first on a Mac. None while your window is in front.
- **Start at login:** ask in your app, on every system. Windows does not ask for you.
- **Updates:** on Linux they come from the package manager or store. Don't nag.
- **Files:** `~/Library/Application Support` on a Mac, `%APPDATA%` or `%LOCALAPPDATA%` on Windows, `~/.config`, `~/.local/share` and `~/.cache` on
  Linux through the `XDG_` variables. Always the system's own Open and Save dialogs.
- **Snap and tile:** a minimum width of 500 px or less, better 330, or Windows can't place the window properly.
- **Window position:** restore size and place on Mac, Windows and X11, on a screen that still exists. **On Wayland only the size**: apps can't read
  or set the position, or bring themselves to the front.

## In cross-platform toolkits

| Toolkit | Watch |
|---|---|
| **Any HTML dialog** | Its button order is wrong on two of the four. Use the native dialog, or order the buttons per system |
| **Electron** | Menu `role`s give the right names and keys on a Mac. `role: 'quit'` already says Exit on Windows, so don't give it your own label. `app.setBadgeCount` does nothing on Windows: use `win.setOverlayIcon`. On Linux the badge and progress bar show only on some docks, and there is no updater or login setting |
| **Tauri 2** | Your own menu replaces the default one on a Mac, and copy, paste, undo and Command+Q go with it: add them back. Bring the window back on `RunEvent::Reopen`. No tray clicks on Linux unless you turn on the `linux-ksni` feature: give the tray a menu |
| **Own title bar** | Keep the system's window buttons (`titleBarOverlay`, `titleBarStyle`). An own maximise button on Windows loses the Snap layouts unless it answers `HTMAXBUTTON` |
| **Flutter** | `PlatformMenuBar` works on a Mac only; draw a `MenuBar` elsewhere. Text keys are right per system, dialog order is yours |
| **Qt** | `QDialogButtonBox` with roles orders the buttons, but on Linux without a KDE or GNOME theme it uses the Windows order. `QKeySequence::StandardKey` for shortcuts |
| **libadwaita** | `AdwAlertDialog`, `AdwPreferencesDialog`, `AdwAboutDialog`. The older `AdwMessageDialog`, `AdwPreferencesWindow` and `AdwAboutWindow` are deprecated |

## Try it, on each system you ship on

| Do this | It is a fault if |
|---|---|
| Close with unsaved text, read the question, press Return, then Escape | the order is another system's, or Return throws the text away |
| Close the last window, then come back | a Mac app is gone, or a Windows app still runs unseen |
| Rename, delete, undo and redo in a list by keyboard | another system's keys |
| In a long text: Home, End, by word, to the end | the cursor lands elsewhere than in the system's own editor |
| Look for Settings, About and Quit | they are not where that system keeps them |
| Snap or tile the window to half the screen | it refuses, or something is cut off |
| Change dark mode, accent colour and text size while it runs | nothing happens until a restart |
| Move it between two screens with different scales | blurred, or the wrong size |

Systems you could not try: name them in your report.
