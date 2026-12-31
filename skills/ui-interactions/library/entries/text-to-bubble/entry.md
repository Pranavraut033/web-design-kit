---
id: text-to-bubble
name: Message send animation
also_called: message sending animation
tier: standard
sources: https://patents.google.com/patent/US20080055269A1/en, https://patents.google.com/patent/US9304675B2/en, https://telegram.org/blog/video-1000
originated: Apple=https://patents.google.com/patent/US20080055269A1/en
component: chat field
behaviour: send
motion: fly, morph
driver: state-transition
platform: android, ios
status: draft
---

## What it does

On send, the typed words leave the text field from the place where they were typed. They travel up to your side of the chat, and a bubble forms around them on the way. The bubble is as large as the message needs, and a longer message takes a little longer to get its bubble. Older messages move up in the same movement. The field is empty and ready at once, so a second message can fly while the first is still moving.

## When to use

In a chat, where the text field sits right below the conversation. In a comment box, when the new comment appears close to the field.

## When not to use

Not when the sent text lands far away or on another page, because the eye cannot follow it. Not for a form that can be refused after sending, because the movement says the message has gone.

## Numbers

All values are tuned by eye. The sources describe the movement but give no numbers.

| Constant | Value | Controls |
|---|---|---|
| `STIFFNESS` | 170 | Spring that pulls a message to its place |
| `DAMPING` | 26 | How quickly that spring settles, without overshoot |
| `FORM_MS` | 220 | Time for the bubble to form around one line |
| `FORM_LINE_MS` | 50 | Extra forming time for each further line |
| `FORM_SCALE` | 0.7 | Size of the bubble when it starts to form |
| `LINE_PX` | 24 | Line height of the field and the bubble |

## Reduced motion

Nothing flies. The finished bubble appears at the bottom of the chat, the older messages are at their new places at once, and the field is empty.
