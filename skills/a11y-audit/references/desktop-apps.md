# Accessibility checks for desktop apps

For Mac, Windows and Linux apps: SwiftUI, AppKit, WinUI, WPF, .NET MAUI, GTK, Electron, Tauri. It replaces the web manual pass (step 4) in `SKILL.md`; scope,
report, fixes and honesty rules stay the same. In Electron and Tauri the content is a web page: do the web pass **and** this one. Keys and mouse
in full: `auditor`'s `references/keyboard-and-mouse.md`.

Checked against official pages on 28 December 2026. Not run on real Windows or Linux machines.

## How WCAG applies

- **WCAG2ICT** (W3C note, December 2025) says how to read WCAG for programs. Read CSS px as pt on a Mac and epx on Windows.
- **Don't report as faults in one program:** no skip link, no second way to find a window, the same menu in another order, help in different places.
- Mark each finding as the **criterion** or the **platform guideline**. They differ: Apple accepts 20 pt controls on a Mac, 2.5.8 asks for 24 or
  spacing. A platform's own unchanged control is exempt.
- The European standard EN 301 549 covers programs in chapter 11. Name it if asked; which law applies is not yours to say.

## The pass

| Check | Do this | It is a fault if |
|---|---|---|
| **Keyboard** (2.1.1, 2.1.2) | Put the mouse away and do every main task. On a Mac switch on Full Keyboard Access first | something can't be reached or left |
| **Focus** (2.4.7, 2.4.11, 2.4.3) | Watch it all the way, through dialogs too | it can't be seen, is covered, runs in odd order, or is lost after closing |
| **Names, roles, states** (4.1.2) | Read the accessibility tree | nameless icon buttons, "Save button" as the name, or a custom control that is missing or just a "group" |
| **Tables and trees** (1.3.1) | Read a cell in the tree | no row, column, header or level |
| **Messages** (4.1.3) | Save, fail, search | the result shows but is never announced |
| **Dragging** (2.5.7) | Reorder, move, resize with single clicks | only dragging works. A keyboard way alone is not enough |
| **Text size** (1.4.4) | Windows text size 225%, GNOME Large Text, KDE font 14, the app's own zoom to 200% | text is cut, or nothing grows |
| **Contrast** (1.4.3, 1.4.11) | Light, dark and the high-contrast settings, switched while it runs | text, focus, selection or edges vanish |
| **Colour alone** (1.4.1) | Look at status and charts in grey | they can't be told apart |
| **Motion** | Switch on reduced motion | sliding and zooming go on |
| **Hover pop-ups** (1.4.13) | Hover, move onto it, press Escape | it vanishes, or can't be closed |
| **Press** (2.5.2) | Press, slide off, let go | it still fires |
| **Time** (2.2.1) | Wait on messages and sign-ins | they go before they can be read, with no way to extend |
| **Shortcuts** (2.1.4) | Type single letters in different places | a letter fires a command outside its own control and can't be turned off or changed. Also a fault for the platform: Control-Option on a Mac, Caps Lock or Insert on Windows, which belong to screen readers |

## Fixing it

**Mac**
- Real controls first. A drawn one adopts the matching protocol (`NSAccessibilityButton`, `NSAccessibilitySlider`), or in SwiftUI a custom `ButtonStyle` or
  `accessibilityRepresentation`.
- Announce: `AccessibilityNotification.Announcement("…").post()` (macOS 14), or `NSAccessibility.post` with `.announcementRequested`.
- Follow the display settings while running: `accessibilityDisplayShouldIncreaseContrast`, `…ReduceTransparency`, `…DifferentiateWithoutColor`, `…ReduceMotion` on
  `NSWorkspace.shared`, and their change notification.
- Voice Control: `accessibilityInputLabels`, with the visible word first.

**Windows**
- Names: `AutomationProperties.Name` or `LabeledBy`, without the word "button".
- A custom control needs `OnCreateAutomationPeer`, a control type and a pattern such as `IInvokeProvider`.
- **`LiveSetting` alone says nothing:** after changing the text, raise `LiveRegionChanged`.
- Contrast themes in WinUI: a `HighContrast` dictionary with the `SystemColor…` pairs, no fixed colours. WPF works differently: not checked here.
- Text size: no fixed heights around text, wrapping on. Text you draw yourself must follow `TextScaleFactorChanged`.
- F6 between panes and arrows inside. F6 is not automatic: build it.
- Own title bar: keep the system buttons, and let your own controls take clicks.

**.NET MAUI**
- `SemanticProperties.Description` on pictures and icon buttons, never on a `Label`: it silences the text.

**Linux**
- GTK 4: set the role when the widget is made, `LABELLED_BY` for fields, `gtk_accessible_announce` (4.14) for messages.
- Own styles: CSS variables and `@media (prefers-contrast: more)`.

**Electron and Tauri**
- Under Windows contrast themes shadows and gradients vanish. Focus and edges need a real `outline` or `border`, transparent if you like. Use real `button`s and test
  `@media (forced-colors: active)`.
- Zoom with plus, minus and 0 up to 200%: `zoomIn`, `zoomOut`, `resetZoom` roles in Electron, `zoomHotkeysEnabled` in Tauri, which on Mac and Linux also needs the permission `core:webview:allow-set-webview-zoom`.
- Electron builds its accessibility tree when a screen reader asks. A test tool may see an empty window: switch it on for the test with
  `app.setAccessibilitySupportEnabled(true)` after `ready` (Mac and Windows only), not for everyone.

## Tools, without sound

| | Tool | Shows |
|---|---|---|
| Mac | Accessibility Inspector, Audit; `try app.performAccessibilityAudit()` in UI tests (macOS 14) | names, contrast, small areas, broken structure. Not cut text |
| Windows | Accessibility Insights, or `AxeWindowsCLI.exe --processid <id> --outputdirectory <folder>` | faults in the UI Automation tree. Read the output, not the exit code |
| GTK | `GTK_A11Y=test` with `gtk_test_accessible_has_role()` | roles and states, without Orca |
| Electron, Tauri | the browser tools from the web pass, on the same content | Tauri's real window uses another engine on Mac and Linux: say so |

- Don't start VoiceOver, Narrator or Orca on a computer someone is using: they speak aloud and change how keys work. Ask first.
- Always list as not checked: real screen readers, people with disabilities, and each system you didn't run it on.
- A clean result is not proof. Never say the app is accessible.
