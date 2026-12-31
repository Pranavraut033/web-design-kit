---
id: hold-or-toggle-key
name: Hold versus toggle key
also_called: spring loaded cursors, sticky mode, temporary mode, push-to-talk, hold-to-talk, hold to act
tier: standard
sources: https://linear.app/changelog/2019-09-23-improved-peek, https://manual.raycast.com/ai/dictation, https://download.autodesk.com/global/docs/softimage2014/en_us/files/interface_AccessingCommandsandTools.htm
component: key
behaviour: hold, tap
motion: switch
driver: state-transition
platform: desktop
status: draft
---

## What it does

One key works in two ways. Hold it and the preview stays open only until you let go. Tap it and the preview stays open until you tap again. It opens as soon as the key goes down, and the length of the press is judged on release. Moving to another row while it is open updates it. Escape closes it.

## When to use

For something people want either for a glance or for a while, such as a preview of the selected row in a list. Also for a microphone key: hold it for one sentence, tap it for a long note.

## When not to use

Not for actions that happen once, such as delete or send, because there is nothing to keep on. Not when the start is costly or hard to undo, because it starts before the key knows whether you are tapping or holding. In a text field the space bar has to type a space, so use another key there.

## Numbers

All values are tuned by eye. No source listed above gives a time that separates a tap from a hold.

| Constant | Value | Controls |
|---|---|---|
| `HOLD_MS` | 250 | A press this long or longer is a hold and closes on release; a shorter one is a tap |
| `PRESS_SCALE` | 0.97 | Shrink of the on-screen key while it is down |

## Reduced motion

The preview opens and closes at once for everyone. The on-screen key changes colour when pressed but no longer shrinks.
