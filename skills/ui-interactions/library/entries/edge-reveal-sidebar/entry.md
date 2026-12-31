---
id: edge-reveal-sidebar
name: Edge-reveal sidebar
also_called: hover sidebar
tier: standard
sources: https://linear.app/changelog/2023-01-31-issue-reminders, https://www.thurrott.com/cloud/web-browsers/302299/arc-for-windows-11-review, https://community.obsidian.md/plugins/arc-hover-sidebar
component: sidebar
behaviour: hover
motion: slide
driver: state-transition
platform: desktop, web
status: draft
---

## What it does

The sidebar is hidden and the content fills the window. Taking the pointer to the left edge of the window makes the sidebar slide out over the content, without a click. It stays while the pointer is on it, and its items can be clicked. It slides back when the pointer leaves it.

The button, or the `[` key, fixes the sidebar open. It then sits beside the content and the edge does nothing. Pressing again hides it. Escape closes a sidebar that is only peeking. On touch, a tap on the edge opens it and a tap on the content closes it.

## When to use

In desktop apps where people want the full width for their work but still switch places often, such as a writing app or a browser with its tabs in a sidebar.

## When not to use

Not as the only way to open the sidebar, because nothing on screen shows that the edge does something. Not at an edge where people often go for something else, such as a scroll bar or a drawing tool.

## Numbers

| Constant | Value | Controls |
|---|---|---|
| `EDGE_PX` | 12 | Width of the zone at the edge that opens the sidebar. The add-on in `sources` uses 5; it is wider here because the pointer does not stop at the edge of a small demo window. Tuned by eye |
| `TOUCH_EDGE_PX` | 24 | The same zone for a finger. Tuned by eye |
| `CLOSE_DELAY_MS` | 250 | Wait after the pointer leaves, so that a small slip does not close it. Tuned by eye |
| `SIDEBAR_PX` | 136 | Width of the sidebar. Tuned by eye |
| `CONTENT_MIN_PX` | 96 | Least width left for the content when the sidebar is fixed open. In a very small window the sidebar gets narrower to keep it. Tuned by eye |
| `--slide-ms` | 220 ms | Time to slide in or out. Tuned by eye |

## Reduced motion

The sidebar appears and disappears at once, with no slide. The content also moves aside at once when the sidebar is fixed open.
