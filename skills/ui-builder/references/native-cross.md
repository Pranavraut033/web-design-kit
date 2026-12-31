# React Native and Flutter

Read `native-apps.md` first, then only your framework here. Both draw one app for several systems, so also look at how it sits on each.
Checked against the official pages on 28 December 2026. Not built or run.

# React Native and Expo

Seen at React Native 0.89 and Expo SDK 58. Several names below depend on the version: read `package.json`.

## The values

- **Nothing is passed down.** There is no app-wide font or colour; only text inside text inherits. So the values live in your own `theme.ts` (colours, type, space, corners, shadow) and
  every screen uses your own `AppText`, `Button`, `Field`, `Card`, `Row`, `Badge`.
- **System colours:** `PlatformColor('label')` on iOS, `PlatformColor('?attr/colorAccent')` on Android, chosen in `Platform.select`. A wrong name breaks at run time. With Expo Router from about
  SDK 55 there is also `Color.ios.*` and `Color.android.material.*`; spelling is not checked either.
- **Own colours need light and dark**, and on iPhone also two for high contrast. Type all four keys, so that a missing one fails the type check.

```ts
type Mode = 'light' | 'dark' | 'highContrastLight' | 'highContrastDark'
const accent: Record<Mode, string> = { ... }
// inside the component or a hook: const scheme = useColorScheme() === 'dark' ? 'dark' : 'light'
Platform.OS === 'ios' ? DynamicColorIOS(accent) : accent[scheme]   // DynamicColorIOS throws on Android, so never inside Platform.select
// Android never picks the two high-contrast values by itself
```

- **Follow the system:** `useColorScheme()` inside the component; `null` means light. A `StyleSheet.create` at the top of a file is made once and can't hold colours that change.
- **An own light and dark switch** needs "System", and the value that gives control back depends on the version: `'auto'` from 0.87, `'unspecified'` from 0.82 to 0.86 (the docs for 0.82 to 0.84 say `null`, but the code no longer takes it), `null` up to 0.81.
- **Expo:** `"userInterfaceStyle": "automatic"`; without the line the app is light only. On Android your own builds, the store one included, also need `expo-system-ui`, or the line is ignored.
- **White flash in dark mode:** give `expo-splash-screen` a `dark` version and set the root colour with `SystemUI.setBackgroundColorAsync`. It needs a new native build.
- **Shadow:** `boxShadow` is the one that works the same on both (Android 9+, inset 10+; New Architecture only, which is always on from 0.82). `shadowOffset`, `shadowOpacity` and `shadowRadius` draw nothing on Android; if the project keeps them,
  pair them with `elevation`.
- **Fonts:** the `expo-font` config plugin (needs its own build), or `useFonts` with the splash held until loaded *or failed*. One file per weight. Name each file after its PostScript name: Android
  goes by the file, iOS by the name inside. Variable fonts only from SDK 58, with limits. On iOS `dynamicTypeRamp="headline"` picks how text grows. Leave `allowFontScaling` on.
- **More contrast** has to be asked for where a colour is a plain value (`DynamicColorIOS` and system colours follow it by themselves): `isDarkerSystemColorsEnabled()` (iOS), `isHighTextContrastEnabled()` (Android). No change event is documented.

## The parts

- **Start from** `Alert`, `Modal` with `presentationStyle="pageSheet"` (iOS), `Switch`, `ActivityIndicator`, `RefreshControl`. If `@expo/ui` is already installed, it has real SwiftUI and Compose controls.
- **`Alert` differs:** Android ignores button styles, shows at most three, and gives them their role by position: one button is positive, two are negative, positive, three are neutral, negative, positive.
- **States live in one `Pressable`:** its style function tells you only `pressed`. Hover comes from `onHoverIn` and `onHoverOut` into your own state, disabled needs a look as well as the prop. Pass
  `accessibilityState={{ disabled, busy, selected }}`. `android_ripple` gives the native press on Android.
- **Lists:** `ListEmptyComponent` shows loading, error or empty, each its own look. "Nothing here" must not flash before the data arrives.
- `ActivityIndicator` has another default colour on each system: pass yours.
- **Messages:** prefer one in the page. A drawn toast must be spoken too, with `announceForAccessibility`.
- **Differences stay inside the part:** `Platform.select` for a value, `Button.ios.tsx` and `Button.android.tsx` for another build. Screens never ask.

## Search for drift

Outside the theme:

```
'#   "#   rgb(   rgba(   'white'   'black'   fontSize:   fontWeight:   fontFamily:   borderRadius:   shadowOffset   shadowOpacity   elevation:
allowFontScaling={false}   maxFontSizeMultiplier   absoluteFillObject (gone in 0.85)   Text imported from 'react-native' in a screen
```

**NativeWind already there?** Keep it. Look also for `[...]` values and colours with no `dark:` partner.

## Seeing it

Jest snapshots show structure, not looks. Take pictures from a running simulator or emulator: `adb exec-out screencap -p > screen.png`, and on a Mac
`xcrun simctl io booted screenshot screen.png` (check with `xcrun simctl help io`). `testOnly_pressed` holds the pressed look.

# Flutter

## Which library is it?

Material and Cupertino are moving out of Flutter into their own packages: `material_ui` and `cupertino_ui`, optional from 3.47, the built-in ones deprecated from 3.50.
**Look at the imports first.** Moving over is a migration: ask.

- A package that already uses `material_ui` in an app that still uses `package:flutter/material.dart` **ignores your theme** and shows Material's light one, with no error. Its dialogs and fields can also crash (no localizations, no `Material` above them): open those too.
- The other way round, a moved app needs `MaterialUiCompatibilityBridge` for older packages. It passes on theme and texts only: older widgets that need a `Material`, `Scaffold` or `ScaffoldMessenger` above them still fail, so test those screens in debug mode.
- `material_ui` changes on its own schedule. Colours that shifted may be an update, not drift.

## The values

- `ThemeData` holds them; read `Theme.of(context).colorScheme` and `.textTheme`. A part that differs extends the theme with `copyWith`.
- **`ColorScheme.fromSeed` does not promise your brand colour.** It makes soft colours from it. If the exact colour matters, pass it (`primary: brand`) and check the text on it. Call it once for light and once
  for dark.
- **Give `MaterialApp` all four themes**, built by one function: `theme`, `darkTheme`, `highContrastTheme`, `highContrastDarkTheme`. Look for a fixed `themeMode:` too: `ThemeMode.light` keeps the app light whatever you add. A missing theme falls back silently: no `darkTheme`, and
  the app stays light. The contrast flag comes only from iOS and Android 14+.
- **What Material lacks** (success, warning, spacing, corners) goes in one `ThemeExtension`, registered in **every** theme. Where it is missing, `extension<AppTokens>()` is `null`, only in that mode.
- **`CupertinoDynamicColor` in a plain `Container` stays light in dark mode.** Call `CupertinoDynamicColor.resolve(color, context)`.
- **Fonts:** list every weight and italic in `pubspec.yaml` with its weight; it is not read from the file name. Then `ThemeData(fontFamily: ...)` once. Leave the text scaler alone.

## The parts

- **Style each once in the theme:** `filledButtonTheme`, `outlinedButtonTheme`, `textButtonTheme`, `inputDecorationTheme`, `cardTheme`, `listTileTheme`, `badgeTheme`, `dialogTheme`, `snackBarTheme`. A `style:` on one widget wins over
  the theme, which is where drift hides. An empty state has no theme: make one widget.
- **States:** `WidgetStateProperty.fromMap({...})`. The first match wins, so disabled and error go before pressed and hovered, and `WidgetState.any` last.
- **Field error:** `InputDecoration(errorText: ...)`, not a red `Text` below.
- **Toast:** `ScaffoldMessenger.of(context).showSnackBar(...)`. From 3.38 one with a button stays until the person acts. Set `persist` on purpose.
- **On Apple systems:** scrolling, text editing and page changes adapt by themselves; dialogs, tab bars and most icons don't. Use `showAdaptiveDialog` with `AlertDialog.adaptive` and `CupertinoDialogAction` for
  its buttons, the `.adaptive` controls, and `Icons.adaptive`. Whether the tab bar looks like Apple's is the owner's choice.
- `visualDensity` is ignored by `IconButton` and `Checkbox` in Material 3: style their own themes.

## Search for drift

In `lib/`, outside the theme:

```
Color(0x   Color.fromARGB(   Color.fromRGBO(   Colors.   CupertinoColors.   TextStyle(   fontSize:   fontFamily:   BorderRadius.circular(
EdgeInsets.   elevation:   .styleFrom(   BoxDecoration(   textScaler:   TextScaler.noScaling
```

Newer Dart (3.10) may leave the type out, so also: `.fromARGB(`, `.fromRGBO(`, `.circular(`, `.all(`, `.symmetric(`, `.only(`.

## Seeing it

- **Widget Previewer** (stable from 3.47): `@Preview(name:, size:, textScaleFactor:, brightness:)` on a public top-level function, then `flutter widget-preview start`. It runs as a web page: native plugins are not
  supported, and `dart:io` and `dart:ffi` calls fail.
- **Golden tests** make pictures without a device: `matchesGoldenFile`, `flutter test --update-goldens`. Load the real fonts first, or letters are squares. Compare on the same machine and version.
