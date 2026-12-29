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
videos:
  - title: "Setting up plate solving in N.I.N.A."
    url: https://www.youtube.com/watch?v=Z3KBhI6YOg0
    by: "Urban Astro"
    minutes: 28
    year: 2024
  - title: "Stacking a first narrowband image in ASTAP"
    url: https://www.youtube.com/watch?v=J78J1g6fjiI
    by: "The Narrowband Channel"
    minutes: 6
    year: 2022
  - title: "Photometry with Seestar images"
    url: https://www.youtube.com/watch?v=CjFk0NjvKcI
    by: "Han K"
    minutes: 22
    year: 2026
  - title: "Remove dust spots and a gradient"
    url: https://www.youtube.com/watch?v=3YYOfdnJZsY
    by: "Han K"
    minutes: 6
    year: 2023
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
verified: 2026-12-29
---

ASTAP is the Astrometric Stacking Program. Capture software uses it as a fast offline plate solver, but it also stacks images, measures photometry and works as a FITS viewer.

## Install

You need two downloads from the [ASTAP page](https://www.hnsky.org/astap.htm): the program and one star database.

| Your field of view | Database |
|---|---|
| under 0.5 degree | D80 |
| 0.5 to 6 degrees | D05, D20, D50 or D80 |
| 6 to 20 degrees | G05 |
| over 20 degrees | W08 |

D80 is the largest, about 1.25 GB. If you use a telescope and have the space, take it.

- **Windows:** run both installers. Windows warns about an unknown publisher. Click More info, then Run anyway. Keep the program and the database in the same folder.
- **macOS:** right-click each package and choose Install. Since macOS 15.1 you must allow it in System Settings, Privacy & Security.
- **Mac with an Apple chip:** run this once in the Terminal, or the program does not start:

```
codesign --force -s - /Applications/ASTAP.app/Contents/MacOS/astap
```

- **Linux:** packages for Debian, Ubuntu, Arch and others, also for the Raspberry Pi.

## Start here

1. Open a picture from the File menu or drag it onto the window.
2. Press the solve button. For most FITS files this is all.
3. If it fails, press Ctrl+A or the Σ button and open the Alignment tab.
4. Set the field of view to auto and the search radius to 180 degrees, then solve again. This can take a few minutes.
5. Note the image height in degrees that ASTAP reports. Enter it as the field of view, and later solves are fast.

In a capture program such as [N.I.N.A.](/nina/), choose ASTAP as the plate solver and give the path to the program. Check that the focal length and the pixel size are right there.

## Common problems

### No solution

Go through this list:

- The field height is right within 5 percent.
- The start position is about right, or the search radius is large enough. Try 30 degrees.
- The picture is sharp, not stretched and not saturated.
- Downsampling is 0, which means automatic. After it the picture should still be at least 960 pixels high.

### Not enough stars

ASTAP needs about 30 stars. Expose longer.

### Hot pixels are taken for stars

Raise "Ignore stars less than" in the Alignment tab.

### An OpenSSL error on Linux

Run `sudo apt install libssl-dev`.

The [ASTAP page](https://www.hnsky.org/astap.htm) is also the manual. Questions go to the [forum](https://sourceforge.net/p/astap-program/discussion/).
