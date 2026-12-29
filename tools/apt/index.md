---
name: "APT"
summary: "Session control for cameras, mounts and focusers."
category: capture
group: deep-sky
platforms: [windows]
pricing: freemium
price_note: "Free demo without a time limit. Full version 18.70 euros"
status: active
tags: [deep-sky]
links:
  website: https://www.astrophotography.app
  download: https://www.astrophotography.app/downloads.php
  docs: https://www.astrophotography.app/usersguide/
videos:
  - title: "APT walkthrough, with PHD2 guiding"
    url: https://www.youtube.com/watch?v=icd9Tlrb9Jg
    by: "AstroBackyard"
    minutes: 28
    year: 2019
  - title: "Starting APT and connecting the camera"
    url: https://www.youtube.com/watch?v=dzHuNEcq61k
    by: "Southern Cross Amateur Astro"
    minutes: 8
    year: 2023
  - title: "The Camera tab"
    url: https://www.youtube.com/watch?v=Su2BTkKDEUY
    by: "Southern Cross Amateur Astro"
    minutes: 30
    year: 2025
  - title: "PointCraft and plate solving"
    url: https://www.youtube.com/watch?v=WSKfOeqvj7Q
    by: "Southern Cross Amateur Astro"
    minutes: 19
    year: 2024
alternatives: [nina, sgpro]
works_with: [phd2, ascom]
features:
  - name: "Plan Editor"
    about: "Builds lists of exposures"
    url: https://astrophotography.app/usersguide/plan_editor.htm
  - name: "Object Browser"
    about: "Keeps and picks targets"
    url: https://astrophotography.app/usersguide/object_browser.htm
  - name: "Deep Sky Darkness calculator"
    about: "Finds the hours without Sun and Moon"
    url: https://astrophotography.app/usersguide/deep_sky_darkness_calculator.htm
  - name: "DARV"
    about: "Polar alignment from one long exposure"
    url: https://astrophotography.app/usersguide/darv.htm
  - name: "Bahtinov Aid"
    about: "Reads the focus from a Bahtinov mask"
    url: https://astrophotography.app/usersguide/bahtinov_aid.htm
  - name: "PointCraft"
    about: "Points the telescope by plate solving"
    url: https://astrophotography.app/usersguide/pointcraft_and_plate_solving.htm
  - name: "Collimation Aid"
    about: "Draws circles to help with collimation"
    url: https://astrophotography.app/usersguide/collimation_aid.htm
  - name: "CCD Flats Aid"
    about: "Finds the exposure time for flat frames"
    url: https://astrophotography.app/usersguide/ccd_flats_aid.htm
verified: 2026-12-29
---

Astro Photography Tool runs an imaging session with DSLR and dedicated astronomy cameras. It controls Canon and Nikon cameras directly, and the demo is enough to learn with your own equipment.

## Install

APT runs on Windows 7 to 11. Get the demo from the [download page](https://www.astrophotography.app/downloads.php).

- **Demo:** it has almost all features and no time limit. A red message in the preview reminds you that it is the demo. Among the missing things are automatic focusing of Canon lenses, scripts, framing masks and starting a plan at a set darkness.
- **Full version:** the key costs 18.70 euros and comes by mail. It includes one year of updates and works on all your computers. After that you pay 6 euros a year, only if you want newer versions.
- **Camera drivers:** the download page also has a package with newer drivers for ZWO, QHY, ToupTek and other brands.
- **Plate solver:** none is included. Install [ASTAP](/astap/) or another supported solver yourself.

## Start here

1. On the Camera tab, hold Shift and click Connect to choose the type of your camera. Later a simple click is enough.
2. On the Gear tab, connect the mount, the focuser and the filter wheel.
3. On the Tools tab, open the Settings and check where pictures are saved.
4. Open the Plan Editor from the Camera tab and make a list of exposures.
5. Press Start on the Camera tab. The pictures appear in the preview.

Once a plate solver is installed, open PointCraft with Alt+P. It finds out where the telescope points and moves it to the target.

## Common problems

### PointCraft solves nothing

It needs a solver. Install one, then choose its folder in the PointCraft settings.

### PlateSolve 2 or 3 fails

Do not put it into Program Files. If you start APT as administrator, set up PlateSolve as administrator too. It can also fail with short lenses, or when Windows does not write numbers the US or UK way. ASTAP is the easier choice then.

### A plan cannot be edited

It is running. You can still edit the other plans.

### The key did not arrive

It is sent after PayPal marks the payment as completed. Wait an hour or two and look in the spam folder, then write to the support address.

The [user guide](https://www.astrophotography.app/usersguide/) explains every button and links more videos.
