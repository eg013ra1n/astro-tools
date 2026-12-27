---
name: "ASCOM Platform"
summary: "Common driver platform for equipment on Windows."
category: capture
group: drivers
platforms: [windows]
pricing: free
open_source: true
license: "CC-BY-SA-3.0"
status: active
links:
  website: https://ascom-standards.org
  download: https://ascom-standards.org/Downloads/Index.htm
  docs: https://ascom-standards.org/Documentation/Index.htm
  source: https://github.com/ASCOMInitiative/ASCOMPlatform
repo: github:ASCOMInitiative/ASCOMPlatform
alternatives: [indi]
works_with: [nina, phd2]
modules:
  - name: "ASCOM Remote"
    about: "Shares Windows drivers over the network as Alpaca"
    kind: add-on
    url: https://github.com/ASCOMInitiative/ASCOMRemote
  - name: "Conform Universal"
    about: "Checks that a driver follows the standard"
    kind: add-on
    url: https://github.com/ASCOMInitiative/ConformU
verified: 2026-12-27
---

ASCOM lets any capture program talk to any mount, focuser, dome or camera that has an ASCOM driver. Most Windows astronomy software needs it, so install the platform first and your device drivers after it.

ASCOM Alpaca is the newer, network-based version of the same idea and works on every system.
