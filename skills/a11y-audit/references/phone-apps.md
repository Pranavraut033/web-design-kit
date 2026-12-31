# Accessibility checks for phone and tablet apps

For apps on iPhone, iPad and Android: SwiftUI, UIKit, Compose, Android Views, React Native, Flutter. It replaces the web manual pass (step 4) in
`SKILL.md`; scope, report, fixes and honesty rules stay the same. Finger sizes and gestures in full: `auditor`'s `references/touch.md`.

Checked against official pages on 28 December 2026. Not run on real devices.

## How WCAG applies

- WCAG was written for web pages. **WCAG2ICT** (W3C note, December 2025) says how to read it for apps. Read CSS px as pt on iPhone and dp on Android.
- **Don't report as faults in one app:** no skip link, no second way to find a screen, help in different places. Those are about sets of web pages.
- Mark each finding with where it comes from: the **criterion**, or the **platform guideline** (Apple or Android). A 26 pt control
  passes 2.5.8 and still misses Apple's smallest size, 28. Apple also wants a tap area of 44 pt on buttons.
- The European standard EN 301 549 has its own chapter for apps (11), web views inside them included. Name it if asked; which law applies is not yours to say.

## The pass

Order matters: the first three stop people completely.

| Check | Do this | It is a fault if |
|---|---|---|
| **Names** (4.1.2) | Read the accessibility tree of each screen | an icon button has no name, five are all "Delete", the name says "button", or it differs from the visible text (2.5.3) |
| **State** (4.1.2) | Switch, select, expand, then read again | the state is missing or old |
| **Reach** | Do every swipe, long press and drag without it | a swipe or drag has no visible button or other single-tap way (2.5.1, 2.5.7), or a gesture has no named action |
| **Order** (1.3.2) | Walk through in screen reader order | it jumps between cards or columns |
| **Grouping** | The same walk | a row takes five stops instead of one, or a label and its switch are apart |
| **Headings** (1.3.1) | List them | section titles are plain text |
| **New screens and sheets** (2.4.3) | Open, close, refresh | the reader stays behind the sheet, can't leave, or jumps to the top on refresh |
| **Messages** (4.1.3) | Save, fail, search | the result appears silently |
| **Text size** (1.4.4) | Largest system size, at least 200% | cut, overlapping, or the main button is off screen |
| **Contrast** (1.4.3, 1.4.11) | Light and dark, and with more contrast switched on | text under 4.5:1 (3:1 when large), states under 3:1 |
| **Colour alone** (1.4.1) | Look at status, charts, errors in grey | they can't be told apart |
| **Sizes** (2.5.8) | Measure | under 24 units and not spaced; as a platform finding, drawn under 28 pt or with a tap area under 44 pt (iPhone) or 48 dp (Android) |
| **Motion** | Switch on reduced motion | parallax, zoom or spin still run, or a carousel moves on by itself with no way to stop it |
| **Moving by itself** (2.2.2) | Watch for five seconds | no way to pause it |
| **Time** (2.2.1) | Wait on toasts and codes | a message with a button goes before it can be reached |
| **Turning** (1.3.4) | Rotate | locked without need |
| **Sign-in** (3.3.8) | Paste, password manager | blocked |
| **Sound and video** (1.2.2) | Play | no captions, or sound is the only sign |
| **Keyboard** (2.1.1) | Attach one: Tab, arrows, Escape | a control can't be reached, or focus can't be seen |

## Fixing it

| | SwiftUI | UIKit | Compose | Android Views | React Native | Flutter |
|---|---|---|---|---|---|---|
| Name | `accessibilityLabel` | `accessibilityLabel` | `contentDescription`, visible text | `contentDescription`, `labelFor` | `accessibilityLabel` | `Semantics(label:)` |
| Hide decoration | `accessibilityHidden(true)` | `isAccessibilityElement = false` | `contentDescription = null` | `importantForAccessibility="no"` | `accessibilityElementsHidden` (iOS) **and** `importantForAccessibility="no-hide-descendants"` (Android) | `ExcludeSemantics` |
| One stop per row | `accessibilityElement(children: .combine)` | container element | `semantics(mergeDescendants = true)`, `toggleable` on the row | `screenReaderFocusable` | `accessible` | `MergeSemantics` |
| Heading | `.isHeader` trait | `.header` trait | `heading()` | `accessibilityHeading` | `accessibilityRole="header"` | `Semantics(header: true)` |
| Action for a gesture | `accessibilityAction(named:)` | `accessibilityCustomActions` | `customActions` | `ViewCompat.addAccessibilityAction` | `accessibilityActions` **and** `onAccessibilityAction` | `customSemanticsActions` |
| Message | `AccessibilityNotification.Announcement` | `UIAccessibility.post` | `liveRegion = Polite` | `accessibilityLiveRegion` | `accessibilityLiveRegion` (Android) **and** `announceForAccessibility` (iOS) | `Semantics(liveRegion: true)` |
| Reduced motion | `accessibilityReduceMotion` | `isReduceMotionEnabled` | system animations stop, your own canvas doesn't | the same | `isReduceMotionEnabled()` | `MediaQuery.reduceMotionOf` from 3.50; `disableAnimations` alone misses iPhones |

- **Text size, iPhone:** text styles, not fixed sizes. In UIKit also `adjustsFontForContentSizeCategory` and `numberOfLines = 0`. Rows side by side become a stack at
  the accessibility sizes. Tab bars stay small: give them the large content viewer.
- **Text size, Android:** `sp` for text and line height, never for padding. From Android 14 large text grows less than small text, so never multiply by `fontScale`.
- **React Native:** leave `allowFontScaling` on and don't cap it tightly.
- **Custom sheet in UIKit:** `accessibilityViewIsModal`, `accessibilityPerformEscape`, and post `screenChanged` with the element to go to.
- **Android 16** deprecates one-off spoken announcements: use pane titles, live regions and field errors. Never a live region on a countdown.
- **Compose:** `isTraversalGroup = true` on each card or column keeps it together.
- **Voice Control:** `accessibilityInputLabels` in SwiftUI, `accessibilityUserInputLabels` in UIKit, the most likely word first.
- **Photos under Smart Invert:** `accessibilityIgnoresInvertColors`.
- Never build a separate screen for screen reader users, and don't switch behaviour because one is running.

## Tools, without a real phone and without sound

| | Command or call | Shows |
|---|---|---|
| iOS Simulator | `xcrun simctl ui booted content_size accessibility-extra-extra-extra-large`, `increase_contrast enabled`, `appearance dark` | large text, contrast, dark. Put them back afterwards |
| iOS tests | `try app.performAccessibilityAudit()` on **each** screen (iOS 17) | contrast, small areas, cut text, missing names |
| Mac with Simulator | Accessibility Inspector, Audit | the same, with the tree |
| Android emulator | `adb shell settings put system font_scale 2.0`, `adb shell settings put global animator_duration_scale 0` | large text, no Animator animations (screen and window transitions need `transition_animation_scale` and `window_animation_scale` at 0 too). Put them back afterwards |
| Compose tests | `enableAccessibilityChecks()` from `ui-test-junit4-accessibility` (1.8), then an action or `onRoot().tryPerformAccessibilityChecks()` | names, sizes, contrast |
| Views tests | `AccessibilityChecks.enable().setRunChecksFromRootView(true)` | the same |
| Flutter tests | `meetsGuideline(androidTapTargetGuideline)`, `iOSTapTargetGuideline`, `labeledTapTargetGuideline`, `textContrastGuideline` | sizes, names, contrast |

- These see only the screen that is open, in the state it is in.
- **The Simulator has no VoiceOver, Voice Control or Switch Control.** Always list them as not checked, with TalkBack on a real phone.
- A clean result is not proof. Never say the app is accessible.
- **App Store accessibility labels:** claim a feature only if every common task works with it, sign-in and buying included. That's the owner's
  decision and needs a test on a real device.
