---
name: "Ekos"
summary: "Observatory control and capture, built into KStars."
category: capture
group: deep-sky
platforms: [windows, macos, linux]
pricing: free
open_source: true
license: "GPL-2.0-or-later"
status: active
tags: [deep-sky, automation]
links:
  website: https://kstars.kde.org
  download: https://kstars.kde.org/download/
  docs: https://kstars-docs.kde.org/
  source: https://invent.kde.org/education/kstars
alternatives: [nina, voyager]
works_with: [indi, phd2, astap]
features:
  - name: "Scheduler"
    about: "Starts, runs and ends the night without you"
    url: https://kstars-docs.kde.org/en/user_manual/ekos-scheduler.html
  - name: "Mount"
    about: "Shows and controls where the mount points"
  - name: "Capture"
    about: "Runs the exposure sequence"
    url: https://kstars-docs.kde.org/en/user_manual/ekos-capture.html
  - name: "Focus"
    about: "Focuses the telescope by star size"
    url: https://kstars-docs.kde.org/en/user_manual/ekos-focus.html
  - name: "Align"
    about: "Solves pictures to center the target and align the mount"
    url: https://kstars-docs.kde.org/en/user_manual/ekos-align.html
  - name: "Guide"
    about: "Keeps the mount on target during exposures"
    url: https://kstars-docs.kde.org/en/user_manual/ekos-guide.html
  - name: "Observatory"
    about: "Controls the dome and watches the weather"
  - name: "Analyze"
    about: "Draws a timeline of the whole session"
    url: https://kstars-docs.kde.org/en/user_manual/ekos-analyze.html
verified: 2026-12-27
---

Ekos is the capture and automation side of KStars. It focuses, aligns, guides and runs image sequences, and its scheduler can handle several targets in one night. It talks to equipment through INDI.

You install KStars to get Ekos. There is no separate download.
