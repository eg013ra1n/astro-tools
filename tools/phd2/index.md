---
name: "PHD2"
summary: "Autoguiding that keeps long exposures on target."
category: guide
group: autoguiding
platforms: [windows, macos, linux]
pricing: free
open_source: true
license: "BSD-3-Clause"
status: active
tags: [deep-sky]
links:
  website: https://openphdguiding.org
  download: https://openphdguiding.org/downloads/
  docs: https://openphdguiding.org/documentation/
  source: https://github.com/OpenPHDGuiding/phd2
repo: github:OpenPHDGuiding/phd2
videos:
  - title: "PHD2 made easy, for beginners"
    url: https://www.youtube.com/watch?v=AnlD0CHdyd4
    by: "AstroOnBudget"
    minutes: 4
    year: 2021
  - title: "The ins and outs of PHD2 calibration, by a PHD2 developer"
    url: https://www.youtube.com/watch?v=MzjyjEpDW90
    by: "The Astro Imaging Channel"
    minutes: 94
    year: 2022
  - title: "De-mystifying the Guiding Assistant, by a PHD2 developer"
    url: https://www.youtube.com/watch?v=LbhxX7PH2CE
    by: "The Astro Imaging Channel"
    minutes: 91
    year: 2021
  - title: "Everything about autoguiding in one video"
    url: https://www.youtube.com/watch?v=CmBkjtokHFA
    by: "Cuiv, The Lazy Geek"
    minutes: 73
    year: 2024
alternatives: [metaguide]
works_with: [nina, ekos, sgpro]
features:
  - name: "Guiding Assistant"
    about: "Measures seeing and the mount, then suggests settings"
    url: https://openphdguiding.org/man-dev/Tools.htm
  - name: "Calibration Assistant"
    about: "Picks a good place in the sky and calibrates there"
    url: https://openphdguiding.org/man-dev/Tools.htm
  - name: "Drift Alignment"
    about: "Polar alignment by the drift of a star"
    url: https://openphdguiding.org/man-dev/Tutorials.htm
  - name: "Static Polar Alignment"
    about: "Polar alignment with the stars around the pole"
    url: https://openphdguiding.org/man-dev/Tutorials.htm
  - name: "Polar Drift Alignment"
    about: "Polar alignment by drift near the pole"
    url: https://openphdguiding.org/man-dev/Tutorials.htm
  - name: "Comet Tracking"
    about: "Guides on a star while the lock point follows a comet"
    url: https://openphdguiding.org/man-dev/Tools.htm
  - name: "Star-Cross Tool"
    about: "Tests whether the mount moves as it should"
    url: https://openphdguiding.org/man-dev/Tools.htm
verified: 2026-12-29
---

PHD2 watches a guide star and sends small corrections to the mount. The name comes from "push here dummy", and basic guiding really is that short. The Guiding Assistant measures your mount and suggests settings.

## Install

PHD2 does not include drivers. Install those of your guide camera and mount first, and the ASCOM driver as well if you connect through ASCOM.

- **Windows:** run the installer from the [download page](https://openphdguiding.org/downloads/).
- **macOS:** there are two versions, one for macOS 14 Sonoma and newer, one for macOS 10.14 to 13.
- **Ubuntu:** use the packages by Patrick Chevalley, linked from the download page.
- **Other Linux systems:** [build it from source](https://github.com/OpenPHDGuiding/phd2/wiki/BuildingPHD2OnLinux).

To update, install the new version over the old one. Do not uninstall first, because that deletes your profiles and settings.

## Start here

1. At the first start a wizard creates your equipment profile. Enter the focal length of the guide scope with care, and leave the dark library turned on.
2. Press the USB button and then Connect All.
3. Press the loop button and focus until you see clear stars. If the picture is too dark, move the gamma slider: it changes only the view.
4. For the calibration, point near the celestial equator, at most 20 degrees away, and within two hours of the meridian. Press Auto-select Star, then Guide. PHD2 calibrates and starts to guide.
5. Run the Guiding Assistant from the Tools menu and apply what it suggests. Then slew to your target.

The manual describes [each step](https://openphdguiding.org/man/Basic_use.htm).

## Common problems

### The camera times out or disconnects

A bad USB cable or port is the most common cause. Try a short, good cable. In the Windows Device Manager, open each USB hub and forbid the system to switch it off to save power.

### "Too few steps" in the calibration

Make the calibration step size smaller until you get at least 8 steps in both directions. If the wizard set the step size, check the focal length and the guide speed of the mount.

### Far fewer steps in declination than in right ascension

The gears of the declination axis have play, called backlash. Before you calibrate, move the mount north at guide speed for 10 to 20 seconds.

### The guide star gets lost

First check the focus of the guide camera with the Star Profile tool. Clouds, wind and poor tracking do the same.

### PHD2 follows a hot pixel

Make a dark library in the Darks menu. Then raise Minimum-HFD on the Guiding tab of the Advanced Settings, so that tiny bright dots no longer count as stars.

### The picture is all white, all black or full of noise

There are no stars in it. This is normal indoors and in daylight, so test the camera at night.

### My old guide camera is gone

On Windows, version 2.6.14 dropped Fishcamp, Meade DSI, SAC4-2 and SSAG cameras. Stay with an older version to use them.

The [troubleshooting page](https://openphdguiding.org/man/Trouble_shooting.htm) of the manual goes deeper.
