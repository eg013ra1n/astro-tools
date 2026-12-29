---
name: "FireCapture"
summary: "High-speed video capture for planets, Moon and Sun."
category: capture
group: planetary
platforms: [windows, macos, linux]
pricing: free
price_note: "Free for private use"
status: active
tags: [planetary]
links:
  website: https://www.firecapture.de
  download: https://www.firecapture.de/#download
videos:
  - title: "Official tutorial 1: installation and troubleshooting"
    url: https://www.youtube.com/watch?v=CKSHKb2pv8E
    by: "FireCapture"
    minutes: 15
    year: 2014
  - title: "Official tutorial 2: first steps"
    url: https://www.youtube.com/watch?v=DJ1SpbCmM9U
    by: "FireCapture"
    minutes: 14
    year: 2014
  - title: "Tips for photographing planets"
    url: https://www.youtube.com/watch?v=yDAR3I3u9PA
    by: "Dylan O'Donnell"
    minutes: 13
    year: 2020
  - title: "Saturn from capture to finished picture"
    url: https://www.youtube.com/watch?v=vOFZ9PrnBAk
    by: "Astro Imager"
    minutes: 19
    year: 2026
alternatives: [sharpcap, astrodmx]
works_with: [autostakkert, registax]
verified: 2026-12-29
---

FireCapture records fast video from planetary cameras and keeps the planet centered in a small region of the sensor. It names files by planet, time and filter, which saves work when you stack. It also has a plugin system.

## Install

The [download table](https://www.firecapture.de) has one column for each system and shows which cameras work there.

- **Windows:** 64-bit. For 32-bit Windows there is only the older version 2.6.
- **macOS:** a build for Intel processors. The site does not say how it runs on Apple chips.
- **Linux:** a `.deb` package for 64-bit PCs, and links to packages for other systems.
- **Raspberry Pi:** a `.deb` package for the 64-bit system.

ZWO, QHY, Player One, SVBONY, ToupTek, Altair and OGMA cameras work on all four. ASCOM and several other camera brands work only on Windows.

The first start offers to copy the settings of an older version.

## Start here

1. Start FireCapture with the camera connected. New users are led through the basic settings.
2. Choose the camera controls you want to see: click More and make them visible.
3. Set a limit for the recording, such as a time or a number of frames, so that all videos have the same length.
4. Record, and watch the status panel. It shows the frame rate and how many frames were lost in the last minute.
5. For several filters use Autorun. It repeats a sequence such as R, G, B with the limit you set.

There is no written manual. The official videos below were made with an older version, but they show the basics. The [release notes of version 2.7](https://www.firecapture.de/ReleaseNotes.pdf) explain most of the newer features.

## Common problems

### A yellow warning blinks and frames are lost

The computer does not get the data fast enough. With ZWO and QHY cameras, change the USBTraffic setting.

### The preview is slow in 16 bit

Turn on multicore support in the general settings. It also speeds up live dark and flat correction.

### The mount or filter wheel does not connect on macOS or Linux

FireCapture uses INDI there. Open the INDI settings in the Hardware menu, turn on the INDI server, check its address and port, and press Connect.

### A second FireCapture does not start

To run two cameras, turn on "allow multiple FC instances" in the general settings, and keep the settings of the second one outside your home folder.
