---
name: "ASTAP"
summary: "Offline plate solver that also stacks and views FITS."
category: solve
group: plate-solvers
also: [stack]
platforms: [windows, macos, linux]
pricing: free
open_source: true
license: "MPL-2.0"
status: active
tags: [deep-sky]
links:
  website: https://www.hnsky.org/astap.htm
  download: https://www.hnsky.org/astap.htm
  docs: https://www.hnsky.org/astap.htm
  source: https://github.com/han-k59/astap
  forum: https://sourceforge.net/p/astap-program/discussion/
alternatives: [astrometry-net, nixta]
works_with: [nina, ekos]
features:
  - name: "Plate solver"
    about: "Finds where a picture was taken, offline"
  - name: "Stacking"
    about: "Calibrates and stacks frames, also mosaics"
  - name: "Live stacking"
    about: "Stacks new frames as they arrive in a folder"
  - name: "Blink"
    about: "Flips through frames to find what moved"
  - name: "Photometry"
    about: "Measures variable stars"
  - name: "CCD inspector"
    about: "Shows tilt and star shapes across the frame"
  - name: "FITS viewer"
    about: "Opens frames and labels stars and objects"
verified: 2026-12-27
---

ASTAP is the Astrometric Stacking Program. Capture software uses it as a fast offline plate solver, but it also stacks images, measures photometry and works as a FITS viewer.

You need the program and one star database. Pick the database that matches your field of view.
