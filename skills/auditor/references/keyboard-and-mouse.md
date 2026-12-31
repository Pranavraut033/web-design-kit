# Keyboard and mouse: desktop apps and desktop websites

For anything used at a desk. Then read what else fits: `desktop-systems.md` for how Mac, Windows and Linux differ, `mac-trackpad.md` for a Mac,
`touch-and-mouse.md` when the computer also has a touch screen. For what each framework gets wrong, see `apps.md`.

Checked against official pages on 28 December 2026. **Must** means a WCAG criterion for web content; for apps it is good practice.

## Keyboard

**Moving around**
- **Tab goes from group to group, arrows move inside.** A toolbar, list, tab row, menu or set of radio buttons is one Tab stop.
- **Focus is always visible** (web: **must**), at least 3:1 against what is around it. A mouse click needs no ring: use `:focus-visible`.
  Sticky bars don't cover the focused thing: `scroll-padding`.
- **Start where the person starts:** the first field, or the control used first. Never switch off the control that has focus: move focus first.
- **Dialogs:** focus goes in, Tab stays in, Escape closes, focus returns to what opened it. If it can't be undone, prefer to start on
  the safe button.
- **Safari doesn't focus a button when it is clicked.** Remember the opener yourself.
- **On a Mac, Tab may skip buttons and links** until a setting is on. In Safari try Option-Tab before you call it broken.
- **Typing jumps to a match** in lists of more than about seven items, and Home and End work.

**Shortcuts**
- Frequent commands have one, and people can find it: in the menu bar beside the command, and in the tooltip.
- A shortcut is never the only way, and neither is a right-click.
- **Leave alone:** what the system and the browser own, such as Ctrl or Command with W, N, T, L or R in a browser tab, the Windows or Super key, and
  Control-Option on a Mac.
- **Single letters** work only while their own area has focus, or can be switched off (web: **must**, 2.1.4). Never while someone types.
- **Other keyboards exist.** Avoid Ctrl+Alt (it types characters in many languages) and shortcuts on `@ [ ] { } \ ~ | < >`. Compare
  `event.key` for letters; `event.code` only for positions, as in games.
- **Enter that finishes a Japanese, Chinese or Korean word must not send.** Check `event.isComposing` and `event.keyCode === 229`.
- Held keys repeat. Guard anything that must happen once.

## Mouse

- **Sizes:** Mac controls 28 × 28 pt, at least 20. Web **must** be 24 × 24 px or spaced. Dividers at least 5 px to grab. Dense is fine for tables and tools;
  let people choose if the same screen also serves touch.
- **Act on release,** and allow about 3 px of wobble. Sliding off cancels.
- **Hover hints, it never hides.** A control shown on hover also shows on keyboard focus, and its action is also in a menu.
- **Tooltips** come after about half a second and quickly for the next one. They name the control and its shortcut. Nothing essential and nothing
  clickable inside.
- **What opens on hover** stays while the pointer moves onto it, and can be closed without moving the pointer, usually with Escape (web: **must**, 1.4.13, if it covers something). Submenus forgive a
  diagonal move: wait before closing.
- **Pointer shape:** in apps, buttons keep the arrow. The hand is for links, the I-beam for text, arrows for resizing, open and closed hand for
  panning. Remove a blanket `cursor: pointer` from Electron and Tauri apps.
- **Right-click** selects the row, then opens its menu. Hide what doesn't apply.
- **Double-click** is a shortcut for opening, never the only way.
- **Middle-click** on a link opens a new tab, so navigation is real links, not `div`s with a handler.
- **Select:** click, Shift for a range, Ctrl or Command to add. By keyboard: Shift with arrows, Space, select all.
- **Wheel:** scrolls what is under the pointer without a click, stops at the end of a side panel, and never changes a number field by accident.
- **Text can be selected and copied.** Buttons and toolbars are the exception, not the page.

## Drag and drop

- It starts after about 3 px of movement. **Escape cancels.** The drop can be undone.
- Show where it will land, how many things are coming, and whether it copies, moves or is refused.
- Within one place it moves; to another app or container it copies.
- **There is always a way without dragging** (web: **must**, 2.5.7): Move up, Move to, a number field.
- Files dropped beside the drop zone must not replace the page: cancel `dragover` and `drop` on the window, but only when files are being dragged, so dropping text into a field still works. A file button does the same job.

## Window

- Scrollbars may always be visible and take room: `scrollbar-gutter: stable`, and don't treat `100vw` as the usable width.
- It works at the smallest size you allow. On GNOME that is no larger than 1024 × 600, a sensible limit elsewhere too.
- A web page asks before closing **only** while there are unsaved changes: add `beforeunload` then, and remove it after saving.

## Try it

| Do this | It is a fault if |
|---|---|
| Put the mouse away and do the main task | you get stuck, or can't see where you are |
| Open and close every dialog and menu by keyboard | focus is lost at the top of the page |
| Press, slide off, let go | it still fires |
| Start a drag, press Escape | it drops anyway |
| Move diagonally into a submenu | it closes |
| Hold Shift, then Ctrl or Command, and click rows | the selection is lost |
| Scroll over a number field and to the end of a side panel | the number changes, the page behind moves |
| Switch scrollbars to always visible | something is cut off or jumps sideways |
| Type with a German or French layout | a shortcut types a character, or can't be typed |
