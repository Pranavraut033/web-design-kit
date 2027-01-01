# Changelog

All notable changes to this project are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

Versions up to 0.6.0 come from before this repository.

## [Unreleased]

### Fixed
- `ui-interactions` and `gdpr-audit` say so when a skill site delivered them without all their files, and offer the full kit.

## [1.0.0] - 2026-12-31

### Added
- A guide to free libraries for special looks (gradients, grain, print dots, liquid metal, hand-drawn lines) in `ui-interactions`, with three demos.
- A weekly check that reports when one of those libraries changes version, licence or stops.
- Six finishing touches in `ui-builder`: matching inner corners, see-through borders, clean gradients, faded scroll edges, soft icon swaps and blended product photos.
- `brand-first-design` checks the plan against a neighbouring product before building, avoids the look used last time, and names seven more signs of an AI-made page.
- `page-copy` bans made-up "live" details and themed words on ordinary buttons, and keeps an action's name from button to message.
- An icon for plugin directories.

### Changed
- The website and the demos moved out of this repository, which now holds only the plugin. `ui-interactions` opens the demos online. The history starts new here.
- The interactions, scenes and looks now sit inside the `ui-interactions` skill, in `library/`, so the skill is complete on its own.
- `ui-interactions` may use a library for a page's main picture, after the owner's yes. Small effects still need none.

## [0.6.0] - 2026-12-29

### Breaking Changes
- `fix-the-feel` is now called `auditor`. The old command `/web-design-kit:fix-the-feel` is gone.

### Added
- Eight large-motion scenes in `scenes/`: dust in light, a jug you turn, falling blocks, hanging pans, water, sun across a room, a sand picture and a coffee pot that comes apart. `ui-interactions` starts from them.
- Manbun, one page of design rules that loads when a Claude Code session starts.
- `/web-design-kit:manbun`, one command that knows every skill in the kit.
- `auditor` checks a page, a flow or a whole app, and works on phone and desktop apps.
- Guides for touch, keyboard and mouse, both together, the Mac trackpad, the desktop systems and 13 app frameworks.
- `ui-builder` covers native apps, and `a11y-audit` covers websites, phone apps and desktop apps.
- An engineering guide in `marketing-website` that fits the advice to the person asking.
- Install steps for agents other than Claude Code, and a small zip with each release.

### Changed
- `marketing-website` judges an existing setup first and asks before moving it.

### Fixed
- `ui-interactions` and `auditor` did not load in GitHub Copilot, because of a colon in their descriptions.
