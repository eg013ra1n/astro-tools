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
verified: 2026-12-27
---

PHD2 watches a guide star and sends small corrections to the mount. The name comes from "push here dummy", and basic guiding really is that short. The Guiding Assistant measures your mount and suggests settings.

## Start here

1. Create an equipment profile with the focal length of your guide scope.
2. Take a dark library when the program asks for it.
3. Calibrate near the celestial equator, then slew to your target.
