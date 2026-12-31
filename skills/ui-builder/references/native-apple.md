# iPhone, iPad and Mac: SwiftUI, UIKit, AppKit

Read `native-apps.md` first. Version numbers are the first system that has the call.
Checked against Apple's pages on 28 December 2026. Not built or run.

## Glass

Standard bars, sheets, popovers and controls take the Liquid Glass look by themselves when the app is built with the current SDK and runs on 26 or later.

- **First take things away:** own backgrounds behind navigation bars, tab bars, toolbars, sheets and popovers. They fight the glass and the fade at the scroll edge. Only when the app is built with the current SDK; if it also supports older systems, check the bars there. If the background is the brand's, ask first.
- **Glass is for controls and navigation, not for content.** No glass cards, rows or page backgrounds, and no glass on glass. Content that needs a see-through layer uses
  the standard materials (`.regularMaterial`, `UIBlurEffect`, `NSVisualEffectView`).
- **Own button:** `.buttonStyle(.glass)` or `.glassProminent`; UIKit `UIButton.Configuration.glass()`; AppKit `NSButton.BezelStyle.glass`. **Own shape:** `.glassEffect(...)`
  as the last of the look modifiers, neighbours together in one `GlassEffectContainer`. All from 26. A few of these only: many slow drawing.
- Regular glass by default. Clear glass is for controls over photos and video; think about a dark layer of about a third under it when the picture is bright.
- Colour the background of the one main action, not several buttons and not their labels.
- Own bar over scrolling content: `safeAreaBar(edge:...)` (26), not a painted background. Before 26: `safeAreaInset(edge:...)`.
- `UIDesignRequiresCompatibility` kept the old look. It is ignored once you build for the 27 releases: plan the new look and say so.

## Colours

| | SwiftUI | UIKit | AppKit |
|---|---|---|---|
| Text | `.primary`, `.secondary`, `.tertiary` | `label`, `secondaryLabel` | `labelColor`, `secondaryLabelColor` |
| Surfaces | `.background` | `systemBackground`, `secondarySystemBackground`; `systemGroupedBackground` for grouped lists | `windowBackgroundColor`, `controlBackgroundColor` |
| Lines, accent | `.separator`, `.tint` | `separator`, `tintColor` | `separatorColor`, `controlAccentColor` |

- **Own colour:** one Color Set in `Assets.xcassets` with light, dark and the high-contrast version of each. No code is needed to switch.
- **Use the generated name**, `Color(.brandName)` or `UIColor(resource: .brandName)` (Xcode 15), not `Color("brandName")`: a wrong name then fails to compile. It does not
  tell you that the dark value is missing. Open the set and look.
- **One `AccentColor`.** On a Mac the person's own accent replaces it unless theirs is set to Multicolor. `.tint` always holds, so keep it for meaning.
- Sheets and popovers on iPhone and iPad get a lighter dark background by themselves. Your own colour there hides the difference.
- **A layer colour does not follow dark mode.** `CGColor` is fixed when you set it.
  - UIKit: set it in `updateProperties()` (26) or in `layoutSubviews()` or `draw(_:)`, which follow the mode by themselves from iOS 18. On iOS 17: `registerForTraitChanges`. If the app still supports iOS 16 or older, keep `traitCollectionDidChange` for those.
  - AppKit: in `updateLayer()`, which only runs if `wantsUpdateLayer` returns `true`.

## Type, space, corners

- **Text styles**, `.font(.body)`, `UIFont.preferredFont(forTextStyle:)`, `NSFont.preferredFont(forTextStyle:)`. Body is 17 pt on iPhone, 13 pt on Mac; the smallest
  sensible is 11 and 10. Mac has no Dynamic Type. Avoid the thin weights.
- **Own font:** `Font.custom("PostScriptName", size: 32, relativeTo: .title)`; UIKit `UIFontMetrics(forTextStyle:).scaledFont(for:)`. `fixedSize:` never grows. Bold and italic are
  not made for you. Register it: `UIAppFonts` on iOS, `ATSApplicationFontsPath` on Mac.
- **Space that grows with text:** `@ScaledMetric(relativeTo: .body)`.
- **Padding:** `.padding()` with no number is the system's own. Apple has no named spacing scale that we found; keep your few numbers in one file.
- **Corners near the edge of a card, sheet or window follow it:** `.rect(corners: .concentric(minimum: 12), isUniform: true)`, with `.containerShape(...)` on your own container (26). Keep
  the minimum: without it, corners far from the edge can come out square.

## Parts

| Part | Start from | Style it once with |
|---|---|---|
| Button | `.bordered`, `.borderedProminent`, `.glass`; UIKit `UIButton.Configuration` | your own `ButtonStyle` |
| Field | `TextField` in a `Form` | your own wrapper view: only built-in field styles exist |
| Card | `GroupBox` | `GroupBoxStyle` |
| Row | `LabeledContent`, `List`; UIKit `UIListContentConfiguration` | `LabeledContentStyle`; built-in `.listStyle` |
| Badge | `.badge(n)`, only in rows, tabs, toolbars and menus | `.badgeProminence` |
| Empty, no results | `ContentUnavailableView`, `.search` (iOS 17, macOS 14); UIKit `UIContentUnavailableConfiguration`. We found none for AppKit | |
| Loading | `ProgressView`; `.redacted(reason:)` on sample content; `.refreshable` | `ProgressViewStyle` |
| Question | `.alert`, `.confirmationDialog` on the control that opened it; AppKit `beginSheetModal` | |

- A style put on a container reaches every matching control inside. That is the "one place".
- **An own `ButtonStyle` gives you the label, `isPressed` and the role. The rest is yours:** disabled through `@Environment(\.isEnabled)`, focus, hover, busy. With Show Borders
  switched on (`accessibilityShowBorders`), draw an edge.
- **UIKit busy button:** set the look in `button.configurationUpdateHandler = { ... }` with `showsActivityIndicator`, and call `setNeedsUpdateConfiguration()` when your own busy flag changes.
  Without that call a plain flag changes nothing; an `@Observable` model read in the handler is followed by itself from iOS 26 (iOS 18 with the `UIObservationTrackingEnabled` key).
- Roles: `.destructive` and `.cancel`; `.confirm` and `.close` from 26. Never make the destructive one prominent. Apple allows one or two prominent buttons per view; keep to one.
- Sizes: `.controlSize(...)` on the group, not heights on each button. Own controls: 44 pt on iPhone and 28 on Mac as the normal size.
- UIKit action sheet, on iPhone too: set `sourceItem` (iOS 16) or `sourceView` on its `popoverPresentationController`.
- There is no standard toast. Put the message where the thing is.
- Icons: SF Symbols, sized with the text. Not in the app icon or logo. An older system lacks the newer ones.
- Section titles in Title Case ("Account Details"): in the 26 design they are no longer turned into capitals.

## Looks carried over

Painted toolbar backgrounds. Circles drawn around toolbar symbols. Text and icon buttons in one toolbar group, or more than about three groups. A hand-made overflow menu. The app's
name as window title. A custom Back button labelled "Back". On a Mac, the main buttons at the bottom edge of a window. An iPad layout on a Mac with a touch display: keep
desktop sizes and make the tap areas larger.

## Search for drift

```
Color(red:  Color(white:  Color(hue:  Color(.sRGB  Color.white  Color.black  .foregroundStyle(.white)  .foregroundStyle(.black)
UIColor(red:  UIColor(white:  NSColor(red:  NSColor(srgb  NSColor(calibrated  darkText  lightText  .cgColor
.system(size:  fixedSize:  systemFont(ofSize:  boldSystemFont(ofSize:
RoundedRectangle(cornerRadius:  .rect(cornerRadius:  .cornerRadius(  .shadow(  .padding(<number>  .frame(height:
Color("  UIColor(named:  .preferredColorScheme(  overrideUserInterfaceStyle  UIUserInterfaceStyle
```

- `preferredColorScheme` inside a preview is fine. `systemFont(ofSize:)` is a weak sign on a Mac. `Font.custom` without `relativeTo:` grows with body text: check that this is the right style.
- **Old calls to replace while you are there:** `foregroundColor` → `foregroundStyle`, `.cornerRadius` → `clipShape`, `.accentColor(` → the catalogue accent or `.tint`,
  `PreviewProvider` → `#Preview`, `traitCollectionDidChange` → the calls above.

## Seeing it

- `#Preview("Row states", traits: .sizeThatFitsLayout) { VStack { ... } }` with every state in one stack; works for UIKit and AppKit views too. `traits:` needs iOS 17 or macOS 14: leave it out for an older target. `#Preview(arguments:)` draws
  a grid, SwiftUI only, and needs Xcode 27 and a recent target. Xcode's Variants show light and dark, text sizes and contrast.
- **Xcode 27 lets an agent render previews and drive simulators** through its own MCP server: the owner allows it in Xcode's Intelligence settings, `xcrun mcpbridge` connects, and the
  project must be open. Tool names differ between releases, so read the list.
- UI tests: `XCUIScreen.main.screenshot()`, with `XCUIDevice.shared.appearance = .dark`.
- Not `ImageRenderer` for whole screens: many real controls come out as placeholders.
- Try dark with Increase Contrast and with Reduce Transparency, alone and together.
