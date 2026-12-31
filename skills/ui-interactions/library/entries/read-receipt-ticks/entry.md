---
id: read-receipt-ticks
name: Read receipt ticks
also_called: message status
tier: official
sources: https://support.apple.com/en-us/104972
component: message
behaviour: none
motion: swap
driver: state-transition
platform: any
status: draft
---

## What it does

A small mark on a sent message changes as the message moves along: a clock while sending, one tick when sent, two ticks when delivered, and coloured ticks when read.

## When to use

In chat, where the sender wants to know if the message arrived. Keep the mark in the same place so the change is easy to notice.

## When not to use

Not where reading status is private or unreliable. Do not rely on colour alone; give each state a text label for screen readers.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `SENT_MS` | 700 | Delay from send to one tick |
| `DELIVERED_MS` | 1700 | Delay from send to two ticks |
| `READ_MS` | 3400 | Delay from send to the read colour |
| `SWAP_MS` | 180 | Time for one mark to replace another |
| `KEEP_COUNT` | 6 | Most messages kept in the demo |

## Reduced motion

The marks swap at once, with no slide or colour fade.
