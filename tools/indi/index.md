---
name: "INDI"
summary: "Driver library and server for astronomy equipment."
category: capture
group: drivers
platforms: [linux, macos]
pricing: free
open_source: true
license: "LGPL-2.1"
status: active
links:
  website: https://indilib.org
  download: https://indilib.org/download.html
  docs: https://docs.indilib.org/
  source: https://github.com/indilib/indi
repo: github:indilib/indi
alternatives: [ascom]
works_with: [ekos, kstars, phd2]
verified: 2026-12-27
---

INDI runs drivers for mounts, cameras, focusers and domes on a server. Your capture program connects to it over the network, so a small computer at the telescope can do the work while you sit indoors.
