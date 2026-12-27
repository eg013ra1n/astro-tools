---
name: "KStars"
summary: "Desktop planetarium that also hosts Ekos."
category: plan
group: planetariums
platforms: [windows, macos, linux]
pricing: free
open_source: true
license: "GPL-2.0-or-later"
status: active
links:
  website: https://kstars.kde.org
  download: https://kstars.kde.org/download/
  docs: https://kstars-docs.kde.org/
  source: https://invent.kde.org/education/kstars
alternatives: [stellarium, cartes-du-ciel]
works_with: [ekos, indi]
features:
  - name: "Ekos"
    about: "Runs the camera, mount and focuser through the night"
    tool: ekos
  - name: "FITS Viewer"
    about: "Opens and measures your frames"
    url: https://kstars-docs.kde.org/en/user_manual/fitsviewer.html
  - name: "Observation Planner"
    about: "Collects targets and shows when they are up"
    url: https://kstars-docs.kde.org/en/user_manual/tools.html
  - name: "Imaging Planner"
    about: "Sorts targets by how many hours you can image them"
    url: https://kstars-docs.kde.org/en/user_manual/tools.html
  - name: "What's up Tonight"
    about: "Lists what is above the horizon this evening"
    url: https://kstars-docs.kde.org/en/user_manual/tools.html
verified: 2026-12-27
---

KStars is the planetarium from the KDE project. It plans observing sessions and shows the sky for any date and place. The Ekos capture suite is part of the same program, so you can go from choosing a target to imaging it without switching apps.
