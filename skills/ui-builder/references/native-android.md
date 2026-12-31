# Android: Jetpack Compose and Views

Read `native-apps.md` first. **Check the project's `material3` version before you use a name:** 1.5.0 (18 November 2026) changed a lot.
Checked against Google's pages on 28 December 2026. Not built or run.

New screens belong in Compose. Views and Material Components for Views get fixes only, no new features. Both can live in one app, so a Views app can move a screen at
a time, if the owner wants that. Restyling a Views app as it is stays fine.

## Compose: the theme

- **One theme composable** wraps the app and chooses light or dark: `AppTheme(darkTheme: Boolean = isSystemInDarkTheme(), ...)` around `MaterialTheme(colorScheme, typography, shapes)`.
  Screens read `MaterialTheme.colorScheme.*`, `.typography.*`, `.shapes.*` and never ask for the mode.
- **Set every colour role in both schemes.** `lightColorScheme()` and `darkColorScheme()` fill what you leave out with Material's own colours, silently: purple accents, purple-tinted surfaces, a red for errors. Making the
  whole set from the brand colour with Material Theme Builder is often easier than by hand; its old GitHub repo is archived, so check that the web or Figma version works.
- **Pairs:** `primary`/`onPrimary`, `primaryContainer`/`onPrimaryContainer`, `surface`/`onSurface`, `error`/`onError`. Quieter text is `onSurfaceVariant`. Text of one pair on the
  surface of another often lacks contrast: measure it. `onSurface` and `onSurfaceVariant` are fine on all the surface colours.
- **Corners:** 4, 8, 12, 16, 28 dp for extra small to extra large. **Type:** display, headline, title, body, label, each large, medium and small. **Spacing:** Material has none in the theme.
- **What Material lacks** (success, warning, spacing) goes in a class of your own, handed down once:

```kotlin
@Immutable data class ExtendedColors(val success: Color, val onSuccess: Color)   // no default values
val LocalExtendedColors = staticCompositionLocalOf<ExtendedColors> { error("AppTheme is missing") }
```

  Without defaults, a colour missing in light or dark does not compile. `AppTheme` must hand the set down with `CompositionLocalProvider(LocalExtendedColors provides colors) { ... }`; a screen or preview outside it crashes.
- **Depth:** the surface steps, `surfaceContainerLowest` to `surfaceContainerHighest`. `tonalElevation` tints only a `Surface` whose colour is `colorScheme.surface`; on any other
  it does nothing. Shadows only to lift something off a busy background.
- **Font:** files in `res/font`, lower-case names. From 1.5.0 `Typography(fontFamily = Brand)` sets it on every style that names no font of its own; before that, set it on each style. Changing `bodyLarge` alone does not
  change `bodyLargeEmphasized`. Sizes and line heights in `sp`.

**Colours from the wallpaper** (Android 12+): `dynamicLightColorScheme(context)`, always with your own scheme for older phones. Keep the own scheme if the brand must be recognised. Colours that
carry meaning stay outside it as your own roles.

**More contrast** (Android 14+): dynamic colours follow it in Views. A fixed brand scheme does not: read `UiModeManager.getContrast()` and choose a stronger scheme.
We found no page that says whether Compose's dynamic colours follow it.

## Compose: the parts

| Part | Start from |
|---|---|
| Button | `Button`, `FilledTonalButton`, `OutlinedButton`, `TextButton`, `IconButton` |
| Field | `TextField`, `OutlinedTextField` with `isError` and `supportingText` |
| Card, row | `Card`, `ListItem` (from 1.5.0 the headline is the last lambda; `headlineContent =` is old) |
| Badge | `BadgedBox(badge = { Badge { Text("$n") } }) { Icon(...) }` |
| Dialog | `AlertDialog`. Plain `Dialog` comes with no surface, shape or size |
| Message | One `SnackbarHost` in the `Scaffold`, `showSnackbar(message, actionLabel = "Undo", duration = SnackbarDuration.Long)`; without `duration`, a message with an action stays until dismissed |
| Loading | `CircularProgressIndicator`, `LinearProgressIndicator`; with `progress = { p }` when the amount is known |
| Empty state | None listed: write one and use it everywhere |

- **One wrapper per part** (`AppButton`, `AppCard`), when you replace one of Material's systems or need your own values: Material's parts keep reading Material's. Screens call only the wrapper. If the
  theme alone gives the right look, no wrapper is needed.
- **States:** a Material part or `Modifier.clickable` brings pressed, hover, focus and keyboard. A hand-made pointer handler brings none. An own press effect is one `Indication`, passed to your own `clickable` parts (Material's buttons keep their ripple),
  not one per part.
- **Disabled:** `enabled = false`. For own colours, Google's sample uses 12% of the text colour for the surface and 38% for the text.
- **Still experimental in 1.5.0:** `LoadingIndicator`, `MaterialShapes`, `AppBarWithSearch`. Don't build on the Compose Styles API: Google took its guide back and is reshaping it.
- Raising `material3` during polish changes sliders, bottom sheets and checkbox sizes. Ask first, then compare those.

## Views

- Theme from `Theme.Material3.DayNight.*` in `res/values/themes.xml`, dark values in `res/values-night/`. Layouts use `?attr/colorSurface`, not a colour value.
- **One place per part:** the default style in the theme: `materialButtonStyle`, `materialButtonOutlinedStyle`, `textInputStyle`, `materialAlertDialogTheme`, each with a parent from `Widget.Material3.*` or
  `ThemeOverlay.Material3.*`. One odd button gets a `style=` in the layout.
- **Type and corners** are theme attributes too: `textAppearanceBodyLarge`, `shapeAppearanceCornerMedium`.
- **Font:** a font family XML in `res/font`, set in the text appearance styles, so weights are chosen for you.
- **Field error:** `TextInputLayout.setError(text)`; `null` clears it.
- Wallpaper colours: `DynamicColors.applyToActivitiesIfAvailable(this)` once. Contrast: `ColorContrast.applyToActivitiesIfAvailable(...)` with a medium and a high overlay.
- In-app light and dark choice: `UiModeManager.setApplicationNightMode` (Android 12+), `AppCompatDelegate.setDefaultNightMode` before.

## Looks carried over

A drawn back arrow at the bottom, or a "press back again" note. iPhone switches and dialogs. A splash screen of your own that shows after the system's one (Android 12+): style that one with
`core-splashscreen`. A hand-coloured bar behind the clock: where content scrolls under it (edge to edge), a gradient from `surfaceContainer` to clear is one option. In dark mode also check notifications, home screen widgets, one-colour icons and the start background.

## Search for drift

**Compose**, outside the theme files:

```
Color(0x   Color.White   Color.Black   Color.Gray   Color.Red   TextStyle(   fontSize =   fontFamily =   fontWeight =
RoundedCornerShape(   isSystemInDarkTheme()   buttonColors(   cardColors(   [0-9]\.sp\b   [0-9]\.dp\b
```

The last two are regular expressions; search the others as plain text (`rg -F`). The last is noisy: look only for sizes outside the app's spacing steps. Many `buttonColors(` or `cardColors(` mean a wrapper is missing.

**Views:** in `res/layout` and `res/drawable`: `="#`, `android:textSize=`, `android:fontFamily=`, `cornerRadius=`. In `styles.xml` values sit between tags: `>#`, `textSize">`, `fontFamily">`. In code: `Color.parseColor`, `Color.WHITE`, `setTextSize(`.
For `@color/...`, check that a night value exists.

## Seeing it

- `@PreviewLightDark`, `@PreviewFontScales`, `@PreviewScreenSizes`, `@PreviewDynamicColors`; `@PreviewParameter` for empty, loading, error and full. A preview has no network and can't make a
  `ViewModel`: the screen takes state and events as parameters.
- Views: `tools:text`, `tools:visibility`, `tools:listitem`, `tools:itemCount` fill a layout in the editor and are left out of the app.
- **Picture tests from previews** are experimental and need an alpha Android Gradle plugin. The older `com.android.compose.screenshot` plugin is no longer looked after. Use what the project has; don't add this unasked.
- On an emulator: `adb exec-out screencap -p > screen.png`.
