# Windows and Linux: WinUI, WPF, MAUI, GTK, Qt

Read `native-apps.md` first, then only your framework here. What the systems themselves do differently: `auditor`'s `references/desktop-systems.md`.
Checked against the official pages on 28 December 2026. Not built or run, on Windows or Linux.

# WinUI 3

- **Own colours** go in `ResourceDictionary.ThemeDictionaries` in `App.xaml`, under `Light`, `Dark` and `HighContrast`, the same keys in each. In `HighContrast` use only the system's colours (`SystemColor...`), in their pairs: `WindowText` on `Window`, `ButtonText` on `ButtonFace`, `HighlightText` on `Highlight`. `GrayText` is for disabled only, `Hotlight` for links only.
- **`{ThemeResource}` follows a change, `{StaticResource}` is read once.** Use `ThemeResource` in styles and pages. Inside the theme dictionaries it is the other way round, except for `SystemAccentColor` and `SystemColor...`.
- **Leave `RequestedTheme` out** of `App.xaml`: then the app follows the system.
- **Use the built-in names first:** `TextFillColorPrimaryBrush`, `...SecondaryBrush`, `CardBackgroundFillColorDefaultBrush`, `CardStrokeColorDefaultBrush`, `LayerFillColorDefaultBrush`, `AccentTextFillColorPrimaryBrush`. The accent is the
  person's own colour. A brand accent overrides `SystemAccentColor` and its six shades.
- **Type:** `CaptionTextBlockStyle` (12), `BodyTextBlockStyle` (14), `BodyStrongTextBlockStyle`, `SubtitleTextBlockStyle` (20), `TitleTextBlockStyle` (28). Emphasis is Semibold. Text grows to 225% by itself; a control with a fixed height doesn't.
- **Corners:** 4 for controls, 8 for windows, flyouts and dialogs, 0 where edges touch. Change `ControlCornerRadius` and `OverlayCornerRadius` once. **Space:** 8 between buttons, 12 between cards, 16 from the edge to text.
- **Mica** is the window's base, once: `<Window.SystemBackdrop><MicaBackdrop/></Window.SystemBackdrop>`, with clear layers above. **Acrylic** is for flyouts and menus, and for panes that open over content.
- **Restyle by keys, not by a new template:** `ButtonBackground`, `ButtonBackgroundPointerOver`, `ButtonBackgroundPressed`, `ButtonForegroundDisabled` in the theme dictionaries. An own style is `BasedOn` the default one, or its states are lost.
- **Start from** `InfoBar` (lasting status, not "Saved"), `InfoBadge`, `ContentDialog`, `ProgressBar`, `ProgressRing` (when the person has to wait). A `ContentDialog` fails if `XamlRoot` is not set.
- **Contrast themes:** a `Foreground` set on text in a list row stays the wrong colour when the row is selected: leave it out in the `HighContrast` version. Only when no fixed colour is left anywhere, set `HighContrastAdjustment="None"` on `Application`: it turns off Windows' own rescue of unreadable text in the whole app. If you are not sure, leave it out. Try all four themes.
- **Seeing it:** XAML Hot Reload. `RenderTargetBitmap` saves a page, but without flyouts, popups and hidden parts.

**Search:** `Background="#`, `Foreground="#`, `BorderBrush="#`, `Value="#`, `Color="#`, `Background="White"` and other colour names, `FontSize="`, `Property="FontSize"`, `FontWeight="Bold"`, `CornerRadius="`, `RequestedTheme=`, `{StaticResource ...Brush}` outside the theme dictionaries.

# WPF

- **The default look is from Windows 8.** On .NET 9 and later `<Application ThemeMode="System">` gives the Windows 11 look with light, dark and accent. Microsoft still calls it unfinished: it changes every
  screen, so ask first.
- **`DynamicResource` for everything that follows the theme.** `StaticResource` is not read again.
- With that theme on, contrast themes work by themselves for everything that isn't a fixed colour.
- **One place:** a `Style` with `TargetType` and no key reaches every control of that type; add `BasedOn="{StaticResource {x:Type Button}}"`.
- **Hover on a button: a trigger in your style changes nothing you can see**, because the built-in template paints over it. With the new theme, override `ButtonBackgroundPointerOver`, `ButtonBackgroundPressed`, `ButtonBackgroundDisabled` and their border and text
  keys. One override counts for light, dark and contrast themes alike, so a fixed colour there breaks them: swap it when the theme changes and leave it out in contrast themes. With the old look, copy the template and edit that.
- **Font:** build action `Resource`, then `FontFamily="./resources/#My Family"`. A wrong name falls back silently.
- Badge, toast and empty state: not researched. Look for what the project already has.

**Search:** as for WinUI, plus `{StaticResource` with a system or theme key.

# .NET MAUI

- **Every colour in a style has both:** `{AppThemeBinding Light={StaticResource Ink}, Dark={StaticResource InkDark}}`. There is no value for high contrast, and we found no page about it: test it. Leave `UserAppTheme` alone.
- **The default font is Open Sans on every system.** It looks carried over. Decide: the system's, or the brand's, with build action `MauiFont` and `ConfigureFonts`.
- **One place:** styles without a key in the app's resources. They skip subclasses unless `ApplyToDerivedTypes="True"`. Variants: `Class="Destructive"` on the `Style`, `StyleClass="Destructive"` on the control. A value on the control wins over the style.
- **States** in the style with `VisualStateManager`: `Normal`, `Disabled`, `Focused` and `PointerOver` on every control; `Pressed` on `Button` and `ImageButton`; `Selected` on `CollectionView` items. Always include `Normal`, even empty.
- **What a style can't reach:** the handler, `EntryHandler.Mapper.AppendToMapping(...)`. It changes every control of that type; for some only, make a subclass and test for it.
- **Empty list:** `CollectionView.EmptyView`. `ListView`, `TableView`, `Page.IsBusy` and `DisplayAlert` are old from .NET 10: `CollectionView`, `ActivityIndicator`, `DisplayAlertAsync`.
- .NET 11 gives several Android controls the Material 3 look: check Android again after an upgrade.
- **Seeing it:** XAML Hot Reload; `Screenshot.Default.CaptureAsync()` for the current screen.

**Search:** `TextColor="`, `BackgroundColor="`, `Value="#`, `Color="#`, `Colors.` in code, `FontSize="`, `CornerRadius="`, `FontAutoScalingEnabled="False"`, colours without `AppThemeBinding`.

# GTK 4 and libadwaita

- **Colours are CSS variables** (GTK 4.16): `var(--accent-bg-color)` with `--accent-fg-color`; the same for `destructive`, `success`, `warning`, `error`, `window`, `view`, `card`, `dialog`. `--accent-color` is for text in the accent.
  The accent is the person's own; override it only for a brand that needs it.
- **Dark and high contrast come by themselves.** An own choice goes through `AdwStyleManager` with a "System" option. Exceptions go in `style.css` with `@media (prefers-color-scheme: dark)` and
  `(prefers-contrast: more)` (GTK 4.20). Separate `style-dark.css` and `style-hc.css` are old since libadwaita 1.9; keep them only for older versions.
- **Type and versions are style classes:** `title-1` to `title-4`, `heading`, `body`, `caption`, `numeric`; `suggested-action`, `destructive-action`, `flat`, `pill`, `card`, `dimmed` (libadwaita 1.7; before that `dim-label`).
- **Start from** `AdwActionRow`, `AdwSwitchRow`, `AdwEntryRow` in an `AdwPreferencesGroup`; `AdwStatusPage` for empty and error; `AdwToast` with Undo; `AdwBanner` for a message that stays; `AdwAlertDialog` for a question; `AdwSpinner`.
- **States in CSS:** `:hover`, `:active`, `:focus-visible`, `:disabled`, `:checked`, `:selected`, `:backdrop` for a window in the background. Unlike the web, `:focus-visible` matches the parents too.
- **Seeing it:** Ctrl+Shift+I opens the inspector. `gtk4-builder-tool screenshot --css=style.css file.ui out.png` makes a picture of a `.ui` file without the app, but it knows only GTK's own widgets. For `Adw...` widgets, loading libadwaita through `LD_PRELOAD` may help; otherwise take the picture from the running app.

**Search:** hex colours (ignore `#id`), `rgb(`, `rgba(`, `font-size:`, and old names: `@define-color`, `@theme_`, `shade(`, `alpha(`, `mix(` (not `color-mix(`, which is current), `dim-label`, `large-title`, `app-notification`.

# Qt Quick and Kirigami

- **Kirigami:** colours from `Kirigami.Theme` (`textColor`, `backgroundColor`, `highlightColor`), sizes from `Kirigami.Units` (`smallSpacing`, `largeSpacing`, `gridUnit`, `cornerRadius`). If you override colours, set `inherit: false` and
  replace every one you use. Text: `Kirigami.Heading` level 1 to 5 and `Kirigami.Theme.defaultFont`.
- **Kirigami parts:** `PlaceholderMessage` with one helpful action for empty and error, `LoadingPlaceholder`, `InlineMessage` with a type.
- **Plain Qt Quick has another default style on each system.** An own look needs one base: import `QtQuick.Controls.Basic` (or Fusion, Material, Universal) and write one file per control with your `background` and `contentItem`,
  driven by `down`, `enabled`, `visualFocus`. Don't restyle the macOS and Windows styles: they are not made for it.
- **Dark:** `Application.styleHints.colorScheme` (6.5). **Contrast:** `Application.styleHints.accessibility.contrastPreference` (6.10).
- **Font:** `FontLoader { id: f; source: "Brand.ttf" }`, then `font.family: f.name`.
- **Seeing it:** `item.grabToImage(function(result) { result.saveToFile("x.png") })`.

**Search:** `color: "`, `"#`, `Qt.rgba(`, `font.pixelSize`, `font.pointSize`, `radius:` and margins with a number.
