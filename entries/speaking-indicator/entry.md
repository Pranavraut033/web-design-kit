---
id: speaking-indicator
name: Speaking indicator
also_called: speaker indicator, audio volume indicator, audio pulse
tier: standard
sources: https://help.figma.com/hc/en-us/articles/1500004414622--Coming-soon-Use-audio-to-chat-with-your-team, https://telegram.org/blog/voice-chats, https://getstream.io/video/docs/android/ui-cookbook/audio-volume-indicator.md
component: avatar
behaviour: none
motion: pulse
driver: self-playing
platform: any
status: draft
---

## What it does

A ring around the avatar of the person who talks grows and shrinks with the loudness of the voice. A loud voice gives a large ring, a quiet voice a small one. In silence, and when the person is muted, the ring goes back to nothing and stays still. Two people talking at once have two moving rings.

In the demo, two people take turns by themselves. The slider is your own loudness.

## When to use

In a group call, to show who is talking. Next to your own picture, to show that the microphone picks you up before you start.

## When not to use

Not as a sign that a call is merely open; use a still icon for that. Not in a call between two people, where it is clear who is talking.

## Numbers

All values are tuned by eye. The first two sources give no numbers; the third updates its example levels every 300 ms, which is slower than here.

| Constant | Value | Controls |
|---|---|---|
| `MAX_GROW` | 0.45 | How much larger than the avatar the ring is at full loudness |
| `SYLLABLE_MS` | 130 | Time between two loudness values of the generated voice |
| `ATTACK_MS` | 50 | How fast the ring follows a louder sound |
| `RELEASE_MS` | 160 | How fast the ring sinks when the sound drops |
| `TURNS` | 700 to 3200 ms | Who talks in the generated call, how loud and how long |
| `STILL_SCALE` | 1.2 | Ring size with reduced motion |

## Reduced motion

The ring keeps one size and does not follow each syllable. It fades in while the person talks, stronger for a louder voice, and fades out when they stop.
