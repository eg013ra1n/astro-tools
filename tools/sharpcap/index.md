---
name: "SharpCap"
summary: "Camera capture with live stacking and polar alignment."
category: capture
group: planetary
platforms: [windows]
pricing: freemium
price_note: "SharpCap Pro costs 14 pounds a year"
status: active
tags: [planetary, live-stacking]
links:
  website: https://www.sharpcap.co.uk
  download: https://www.sharpcap.co.uk/sharpcap/downloads
  docs: https://docs.sharpcap.co.uk
  forum: https://forums.sharpcap.co.uk
videos:
  - title: "Capture the planets with SharpCap"
    url: https://www.youtube.com/watch?v=Y658mty5vRI
    by: "Astro La Vista"
    minutes: 6
    year: 2022
  - title: "Live stacking with SharpCap Pro"
    url: https://www.youtube.com/watch?v=ZnQ6pJbks8Y
    by: "JSC Astronomical Society"
    minutes: 20
    year: 2022
  - title: "Polar alignment with SharpCap"
    url: https://www.youtube.com/watch?v=8H4Zw5KrLA0
    by: "Michael Owen Astronomy"
    minutes: 14
    year: 2024
  - title: "Planetary live stacking in SharpCap 4.1"
    url: https://www.youtube.com/watch?v=cni1cPYaYYk
    by: "The Astro Imaging Channel"
    minutes: 83
    year: 2023
alternatives: [firecapture, astrodmx]
works_with: [autostakkert]
features:
  - name: "Live Stacking"
    about: "Adds frames up on screen while you watch"
  - name: "Polar Align"
    about: "Guides polar alignment and shows how far off the mount is"
  - name: "Smart Histogram"
    about: "Suggests exposure and gain for your sky"
  - name: "Sensor Analysis"
    about: "Measures gain, read noise and full well of a camera"
  - name: "Focus Assistant"
    about: "Scores the focus, also with a Bahtinov mask"
  - name: "Seeing Monitor"
    about: "Follows the seeing and can start capture when it is good"
  - name: "Sequencer"
    about: "Runs capture steps one after another"
  - name: "Deep Sky Sequence Planner"
    about: "Plans exposures for a night of deep-sky work"
verified: 2026-12-29
---

SharpCap records planets, the Moon and the Sun, and stacks deep-sky frames live while you watch. Its polar alignment tool and its sensor analysis are useful even if you image with another program.

## Install

SharpCap runs on Windows only: 11, 10, 8.1, and 7 with Service Pack 1. For cameras with many pixels the manual recommends 16 GB of memory, or at least 8 GB.

1. Install the driver of your camera and restart Windows. Connect the camera only after that.
2. Run the installer from the [download page](https://www.sharpcap.co.uk/sharpcap/downloads).

## Free or Pro

The same download holds both versions, and a license key turns on the Pro features.

- **Free:** capture to all file formats, live stacking, sensor analysis, the seeing monitor, focus scores, and measuring the polar alignment error.
- **Pro:** guided polar alignment, dark and flat correction, automatic stretch and sharpening in live stacks, autofocus, the smart histogram, the sequencer and scripts.

You can try the Pro features first with the built-in test cameras. With a real camera you can try them too, but SharpCap then saves nothing until you restart it. The [comparison](https://www.sharpcap.co.uk/feature-comparison) lists everything.

## Start here

1. Choose your camera in the Cameras menu. If it is listed twice, take the upper one.
2. Focus the telescope roughly by eye before you use the focus tools.
3. Watch the histogram and set the exposure and gain. The curve must not touch the left edge. If the picture is too dark, make the exposure longer first, then raise the gain.
4. Press Snapshot for one picture or Start Capture for a video. A bar appears with a link to the file.
5. For deep-sky objects choose Live Stack in the Tools menu. Press Save there at any time.

## Common problems

### The camera is not in the menu

Install the newest driver and the newest SharpCap, restart Windows and connect the camera again.

### Live stacking does not add frames

It needs at least three stars in every frame. Improve the focus, expose longer, or adjust the star detection on the Alignment tab.

### "The license is not valid"

Some mail programs change the text of the license. Copy it from the text file attached to the mail instead, with every line.

### The license has expired, but I renewed it

A renewal gives you a new key. Enter it in place of the old one.

### The update fails

Download the newest version from the site and install it by hand.

The [manual](https://docs.sharpcap.co.uk) covers every feature.
