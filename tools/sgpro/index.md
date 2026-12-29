---
name: "SGPro"
summary: "Sequence Generator Pro runs multi-target imaging nights."
category: capture
group: deep-sky
platforms: [windows]
pricing: freemium
price_note: "Lite is free. Pro costs 149 dollars, then 59 a year for updates"
status: active
tags: [deep-sky, automation, mosaics]
links:
  website: https://www.sequencegeneratorpro.com
  download: https://www.sequencegeneratorpro.com/downloads/
  docs: https://help.sequencegeneratorpro.com
  forum: https://forum.sequencegeneratorpro.com
videos:
  - title: "SGPro part 1: general principles"
    url: https://www.youtube.com/watch?v=1bH37KMYWmA
    by: "Chris Woodhouse"
    minutes: 18
    year: 2019
  - title: "SGPro part 3: setting up a sequence"
    url: https://www.youtube.com/watch?v=2kMT5RgYgJw
    by: "Chris Woodhouse"
    minutes: 23
    year: 2019
  - title: "SGPro part 6: running a sequence"
    url: https://www.youtube.com/watch?v=khkqUVxjqWU
    by: "Chris Woodhouse"
    minutes: 23
    year: 2019
  - title: "SGPro part 8: meridian flips"
    url: https://www.youtube.com/watch?v=bhxdLVvrI2I
    by: "Chris Woodhouse"
    minutes: 11
    year: 2019
alternatives: [nina, voyager]
works_with: [phd2, ascom]
features:
  - name: "Mosaic and Framing Wizard"
    about: "Frames a target or a mosaic on a survey picture"
    url: https://help.sequencegeneratorpro.com/Helpers%20and%20Wizards/FramingAndMosaicWizard.html
  - name: "Flats Wizard"
    about: "Adds flat frames to the sequence"
    url: https://help.sequencegeneratorpro.com/Helpers%20and%20Wizards/FlatsWizard.html
  - name: "Flats Calibration Wizard"
    about: "Finds the exposure time for flat frames"
    url: https://help.sequencegeneratorpro.com/Helpers%20and%20Wizards/FlatsCalibrationWizard.html
  - name: "Image Grader"
    about: "Marks frames as good or bad"
    url: https://help.sequencegeneratorpro.com/Helpers%20and%20Wizards/ImageGrader.html
  - name: "Planning Tools"
    about: "Shows when a target is high enough"
    url: https://help.sequencegeneratorpro.com/Helpers%20and%20Wizards/PlanningTools.html
verified: 2026-12-29
---

Sequence Generator Pro automates deep-sky imaging: it slews, centers, focuses, guides and moves on to the next target.

## Install

1. Install the [ASCOM Platform](/ascom/) and the ASCOM driver of each device. Some devices also need the driver of their maker.
2. Choose the version. Take the 64-bit one only if all your drivers are 64-bit. If you are not sure, take the 32-bit version with 32-bit drivers.
3. Run the installer from the [download page](https://www.sequencegeneratorpro.com/downloads/). It lists Windows 8, 10 and 11.

The makers recommend 6 GB of memory and a full HD screen, because the windows hold a lot of information.

A new installation starts a 45-day trial of Pro. After that it becomes SGPro Lite, which runs sequences with several targets but leaves out equipment profiles, autofocus, centering, meridian flips and mosaics. If you buy Pro and later stop paying, you keep the version you have.

## Start here

You can try all this indoors with the ASCOM simulators.

1. Open the Equipment Profile Manager and save a profile with your camera, mount, focuser and plate solver.
2. Press Ctrl+Shift+N to make a new sequence from that profile.
3. Connect the camera and open Frame and Focus. Press Start to take pictures in a loop, and focus.
4. Click the + under the target list. Then fill in the events of the target: filter, exposure time and number of frames.
5. Click the gear next to the target to enter its coordinates and turn on centering.
6. Press Run Sequence or F5.

The help has a longer [tutorial for color cameras](https://help.sequencegeneratorpro.com/Getting%20Started/OneShotColorOSCAndDSLRCameras.html) and one for mono cameras.

## Common problems

### Equipment does not connect, with an error about COM or CLSID

SGPro and the driver do not match. With 64-bit SGPro every driver and helper program must be 64-bit, and with 32-bit SGPro every one must be 32-bit.

### SGPro hangs when it starts

It opens the last sequence by itself. Rename that file and start again. A missing ASCOM Platform can look the same.

### A target is skipped

Only targets with a check mark run.

### The profiles are gone

SGPro may have gone back to its standard folder after its settings were damaged. Choose your profile folder again in the options.

### No activation left

One license covers three computers at a time. Deactivate one that you no longer use.

For help from the makers, choose Report a Problem in the Help menu and add the log.
