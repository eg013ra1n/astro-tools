---
name: "Ekos"
summary: "Observatory control and capture, built into KStars."
category: capture
group: deep-sky
platforms: [windows, macos, linux]
pricing: free
open_source: true
license: "GPL-2.0-or-later"
status: active
tags: [deep-sky, automation]
links:
  website: https://kstars.kde.org
  download: https://kstars.kde.org/download/
  docs: https://kstars-docs.kde.org/
  source: https://invent.kde.org/education/kstars
videos:
  - title: "Ekos introduction: profiles and equipment"
    url: https://www.youtube.com/watch?v=tudcspscSQY
    by: "Stellar Mate"
    minutes: 15
    year: 2018
  - title: "Control your GoTo mount with Ekos and KStars"
    url: https://www.youtube.com/watch?v=arLKICye5dE
    by: "52 Night Sky"
    minutes: 14
    year: 2021
  - title: "Polar alignment in Ekos without seeing Polaris"
    url: https://www.youtube.com/watch?v=iOp7hrxw0oU
    by: "52 Night Sky"
    minutes: 11
    year: 2021
  - title: "Three ways to use KStars, Ekos and INDI from afar"
    url: https://www.youtube.com/watch?v=VjhPxPuQsDc
    by: "Christopher Kovacs"
    minutes: 23
    year: 2021
alternatives: [nina, voyager]
works_with: [indi, phd2, astap]
features:
  - name: "Scheduler"
    about: "Starts, runs and ends the night without you"
    url: https://kstars-docs.kde.org/en/user_manual/ekos-scheduler.html
  - name: "Mount"
    about: "Shows and controls where the mount points"
  - name: "Capture"
    about: "Runs the exposure sequence"
    url: https://kstars-docs.kde.org/en/user_manual/ekos-capture.html
  - name: "Focus"
    about: "Focuses the telescope by star size"
    url: https://kstars-docs.kde.org/en/user_manual/ekos-focus.html
  - name: "Align"
    about: "Solves pictures to center the target and align the mount"
    url: https://kstars-docs.kde.org/en/user_manual/ekos-align.html
  - name: "Guide"
    about: "Keeps the mount on target during exposures"
    url: https://kstars-docs.kde.org/en/user_manual/ekos-guide.html
  - name: "Observatory"
    about: "Controls the dome and watches the weather"
  - name: "Analyze"
    about: "Draws a timeline of the whole session"
    url: https://kstars-docs.kde.org/en/user_manual/ekos-analyze.html
verified: 2026-12-29
---

Ekos is the capture and automation side of KStars. It focuses, aligns, guides and runs image sequences, and its scheduler can handle several targets in one night. It talks to equipment through INDI.

## Install

You install KStars to get Ekos. There is no separate download.

- **Linux:** the [Flatpak](https://kstars.kde.org/download/linux/) brings INDI and its drivers along.
- **macOS:** there is one installer for Apple chips (macOS 11 and later) and one for Intel (10.15 and later). INDI is included.
- **Windows 10 and later:** the installer gives you KStars and Ekos, but INDI does not run on Windows itself. Connect your equipment to another computer that runs INDI, for example a Raspberry Pi at the telescope, and let Ekos control it over the network.

## Start here

1. Start KStars. The Profile Wizard opens the first time and asks whether your equipment is attached to this computer or to another one.
2. Open Ekos from the Tools menu or with Ctrl+K.
3. In the Profile Editor choose your mount, camera and other devices. To practice first, take the Simulators profile.
4. Click Start INDI. A tab appears for each part of the work, such as Mount, Capture and Focus.
5. In Capture, set the exposure and click Preview for a test picture.
6. In Align, click Capture & Solve. Ekos now knows where the telescope points.
7. Add your exposures to the Sequence Queue and click Start Sequence.

## Common problems

### Ekos cannot reach the server on another computer

Set the profile to remote and enter the address of that computer. The port is 7624, and the firewall there must let it through.

### Align never finds a solution

The solver needs index files that match your field of view. Open the options of the Align tab, go to the index files, and download those that cover 100% to 10% of your field. The complete set is over 30 GB, so do not take them all.

### The guiding calibration fails

Focus the guide camera, improve the polar alignment, and set the binning to 2x2. The handbook suggests the star detection profile "Guide-Default".

### A device does not connect after the port changed

Turn on Port Selector in the Profile Editor. Ekos then asks for the port before it connects.

### The sequence cannot be changed

Ekos locks the queue while a sequence or the scheduler runs. Stop it first.

### My settings are gone in the Flatpak

The Flatpak keeps its own settings. The [Linux page](https://kstars.kde.org/download/linux/) shows how to copy the old ones.

The [handbook](https://kstars-docs.kde.org/en/user_manual/ekos.html) describes every tab.
