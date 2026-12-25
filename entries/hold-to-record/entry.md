---
id: hold-to-record
name: Hold to record
also_called: push-to-talk
tier: standard
sources: https://telegram.org/blog/video-messages-and-telescope, https://www.androidpolice.com/2018/12/11/instagram-lets-you-send-short-voice-notes-in-direct-messages/, https://digitaltrends.com/mobile/how-to-use-instagram-voice-message-feature
component: button
behaviour: hold, drag
motion: scale, slide
driver: gesture-tracked
platform: android, ios
status: draft
---

## What it does

Recording runs while the microphone button is held. Letting go sends the message. Sliding left to the bin throws it away. Sliding up to the padlock locks the recording, so the finger can lift; a send button and a delete button then end it. A quick tap records nothing and shows a hint.

With the keyboard: hold Space or Enter to record, release to send, press L to lock and Escape to cancel.

## When to use

For short voice or video messages in a chat, where one gesture should start, stop and send. For a walkie-talkie button in a group call.

## When not to use

For long recordings such as an interview or a lecture; use a start and stop button. Not where a message must be checked before it goes out, because letting go sends it at once.

## Numbers

`MAX_MS` comes from the third source above (December 2018, may have changed). The rest are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `MAX_MS` | 60000 | Longest message; it is sent by itself at this point |
| `MIN_MS` | 300 | A shorter press counts as a tap and records nothing |
| `LOCK_SHOW_MS` | 400 | Delay before the padlock appears |
| `CANCEL_PX` | 130 | Slide to the left that throws the recording away |
| `LOCK_PX` | 80 | Slide up that locks the recording |
| `AXIS_PX` | 8 | Movement before the slide settles on left or up |
| `MIC_SCALE` | 1.15 | Size of the button while held |
| `STIFFNESS` | 400 | Spring that brings the button back |
| `DAMPING` | 30 | How quickly that spring settles |
| `WAVE_MS` | 100 | Time between two bars of the drawn waveform |
| `WAVE_BARS` | 20 | Bars in a message and in the bar while locked; a narrow bar cuts off the oldest |
| `MAX_MESSAGES` | 3 | Messages kept on screen |

## Reduced motion

The button still follows the finger, because that shows how close the slide is. It returns at once instead of springing back, does not grow, and the red dot does not blink. New messages appear without sliding in.
