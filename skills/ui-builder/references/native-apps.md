# Polishing a native app

For apps that are not web pages: SwiftUI, UIKit, AppKit, Compose, Android Views, React Native, Flutter, WinUI, WPF, .NET MAUI, GTK, Qt.
It replaces the Tailwind and CSS parts of `SKILL.md`. The order of work, the ground rules and the report stay the same.

**Read this page, then only the one that fits.** Look for `pubspec.yaml` and `package.json` first: Flutter and React Native projects also hold an `.xcodeproj` and a `build.gradle`.

| The project has | Read |
|---|---|
| `.xcodeproj`, `Package.swift`, SwiftUI, UIKit, AppKit | `native-apple.md` |
| `build.gradle`, Compose, `res/layout` | `native-android.md` |
| `pubspec.yaml`, or `react-native` or `expo` in `package.json` | `native-cross.md` |
| `.csproj` with WinUI, WPF or MAUI; GTK, libadwaita, Qt Quick, Kirigami | `native-windows-linux.md` |

Tauri and Electron draw web pages: stay with `SKILL.md`. How an app behaves in use: `auditor`'s `references/apps.md`. Accessibility pass: `a11y-audit`.

Checked against official pages on 28 December 2026. Nothing here was built or run. **Look up the version the project uses first:** many
names below are new, and the newest one may not exist there.

## 1. Look before changing

- Find the framework and its version, the oldest system the app supports, the theme file, the shared components, and any design library already in use.
- See every screen you were asked about in light and dark, once with the largest text size if the system has one. These are the "before" pictures. If a theme or shared part you change reaches other screens, say so first and look at those too.
- Search for drift with the list in the family page. A hit is a question, not a fault: drawings, photos and the theme file itself may hold fixed values.
- List the states each screen lacks: empty, no results, loading, error, disabled, busy.
- **Moving to another library, a newer design system or a newer framework version is a migration, not polish.** Say what it would bring, and ask.

## 2. One place for the values

1. **Start with the system's named colours** and use each for what its name says: a separator colour is not a text colour. Never copy a system colour as a number;
   it changes between releases.
2. **Own colours get a name for their job**, with a value for light, dark and, where the framework has a place for it, high contrast. Choose a form where a missing one is noticed. Several frameworks
   fill the gap silently: the app looks right in light and wrong in the mode nobody opened.
3. **Colours come in pairs.** Text on a coloured surface uses the colour made for that surface. Check 4.5:1 for text and 3:1 for large text and
   signs, in every mode.
4. **Type is a named style, not a number.** Use the platform's styles first.
5. **Spacing and corners:** the system's defaults first, then a short list of your own in one file. Most frameworks have no spacing scale.
6. **Depth:** follow the platform. Often it is a lighter or tinted surface, not a shadow.

**Dark mode follows the system.** Screens never ask which mode is on; the theme does, or in React Native your own shared parts. A forced mode is a fault unless the app is meant to be dark, such as a
video player. If the owner already has a light and dark switch, keep it and report it. If it has no "System" choice, propose one and wait for a yes.

**An own font must grow with the system text size** where the framework supports it, and so must the line height. Native Mac apps have no Dynamic Type, and for WPF we found no source. Ship every weight you use: a missing one is faked or replaced
without a word. A wrong font name also fails silently, so look at the letters.

## 3. One place for each part

Same short list as `SKILL.md`: button, field, card, badge, dialog, toolbar, segmented control, row, empty state, message.

- **Start from the platform's own control** and restyle it through the theme or its style hook. A control drawn from scratch loses focus, hover, keyboard, screen
  reader names and high contrast, and you have to build each again.
- Where the theme can't reach, make one wrapper and have every screen use it.
- **Few versions, named for their job:** primary, secondary, quiet, danger.
- **Every state is set in that one place:** rest, pressed, focused, disabled, busy; hover where there is a pointer; selected where it applies. Order matters where the first
  match wins.
- An empty screen says why it is empty and offers the next step. Use the ready-made one if there is one.
- A field's error sits at the field, in words. A message in passing is never the only place for something important.

## 4. Screen by screen

- Replace fixed values with names, and hand-made parts with the shared ones. Change the look only, and add the states you listed as missing; no new features.
- One main action per screen. Danger is never the main one.
- Don't make it look the same on every system. Keep the brand in colour, type and words; let sheets, switches, dialogs and back follow the platform. Swapping a bar for the platform's own is the owner's choice: ask.

**It looks home-made or carried over when:** switches, dialogs or icons come from the other platform; a back button is drawn by hand where the system has one; a bar has
its own painted background; a white flash shows at start in dark mode; the framework's own default font or colours were never decided on.

## 5. See it

| Best first | Then | Limits to say out loud |
|---|---|---|
| Previews of each part in every state, with made-up data | A simulator or emulator, with screenshots | A preview is not a device: no network, sometimes other drawing |
| The same preview in light, dark and large text | Picture tests, if the project has them | Pictures differ between machines and versions: compare on the same one |

A screen can be previewed only if it takes its data from outside. If it loads its own, split the look from the loading, and nothing more.

- Look at each screen in light, dark, more contrast and the largest text size, plus one empty, one loading and one error.
- Phone apps: use a simulator or emulator without bringing windows to the front. Desktop apps, or no previews (WPF): show the parts in a small test program, and ask before you use the visible app. `apps.md` says how, without noise.
- Report what you saw only in a preview, and that no real device was used.
