---
name: "Voyager"
summary: "System integration and automation for observatories."
category: capture
group: deep-sky
platforms: [windows]
pricing: paid
price_note: "139 euros, then 39 a year for updates. 45-day trial"
status: active
tags: [deep-sky, automation]
links:
  website: https://software.starkeeper.it
  download: https://software.starkeeper.it/#download_voyager_section
  docs: https://wiki.starkeeper.it
  forum: https://forum.starkeeper.it/
videos:
  - title: "Official quick start with simulators"
    url: https://www.youtube.com/watch?v=TTKLjFbB9vs
    by: "Voyager Astro Imaging"
    minutes: 30
    year: 2019
  - title: "Introduction to Voyager"
    url: https://www.youtube.com/watch?v=OE5ifmvMKPA
    by: "iTelescope Webinars"
    minutes: 71
    year: 2022
  - title: "RoboTarget, the target scheduler"
    url: https://www.youtube.com/watch?v=V_FldTvaLQc
    by: "The Astro Imaging Channel"
    minutes: 74
    year: 2022
  - title: "Choosing Voyager and a tour of its windows"
    url: https://www.youtube.com/watch?v=Z7p15s7unCU
    by: "Astro Republic"
    minutes: 19
    year: 2025
alternatives: [nina, sgpro]
works_with: [phd2, ascom]
features:
  - name: "OnTheFly"
    about: "Runs actions and sequences by hand, without a script"
    url: https://wiki.starkeeper.it/index.php/OnTheFly
  - name: "DragScript"
    about: "Builds the night from blocks you drag into place"
    url: https://wiki.starkeeper.it/index.php/DragScript
  - name: "Research Survey"
    about: "Works through a long list of targets"
    url: https://wiki.starkeeper.it/index.php/Research_Survey
  - name: "RoboFire"
    about: "Autofocus on one star or on the whole field"
  - name: "Web Dashboard"
    about: "Watches and controls the session from a browser"
modules:
  - name: "Viking"
    about: "Manages input and output cards in the observatory"
    kind: add-on
    url: https://software.starkeeper.it/#viking_section
  - name: "Array"
    about: "Runs several telescopes together"
    kind: add-on
    url: https://software.starkeeper.it/#array_section
verified: 2026-12-29
---

Voyager automates a complete setup, including remote observatories. It can drive your equipment itself or link together the programs you already use, such as PHD2, TheSkyX and MaxIm DL.

## Install

1. Install the [ASCOM Platform](/ascom/) and your drivers.
2. For guiding, install PHD2. For pointing, install a plate solver such as ASTAP or PlateSolve2.
3. Choose the version on the [download page](https://software.starkeeper.it/#download_voyager_section). The 64-bit one needs 64-bit drivers. Both can be installed side by side and share their profiles.

Voyager needs administrator rights, and the installer sets them. Do not take them away.

The first start is in demo mode, which stops automatic sequences after 60 minutes. Press Activate TRIAL to use everything for 45 days. A license does not expire and includes one year of updates.

## Start here

The [quick start](https://wiki.starkeeper.it/index.php/Quick_Start) on the wiki uses ASCOM simulators, so you can follow it indoors. It is a few years old, and some windows may look different now.

1. Open Setup from the Section menu. Choose your camera, your mount and the other programs.
2. Save the profile under its own name.
3. Open Startup and click CONNECT. Voyager starts the programs of the profile and connects the devices.
4. Open OnTheFly, type a target such as M42 and click SIMBAD to look up its coordinates.
5. Click Goto, then Camera Shot for the first picture.

Later you build whole nights from blocks in DragScript.

## Common problems

### A red error when Voyager connects to another program

Close that program and let Voyager start it. Check also that the antivirus and the firewall do not block it.

### A device no longer connects

Windows may have given it another COM port. Check the port in the driver. For cameras and mounts, the Slow Polling option can help.

### Pictures from the camera hang

A USB 3 cable should not be longer than 3 meters. With ZWO cameras, lower the download speed in the ASCOM driver.

### The automatic flats never finish

The brightness is measured in a small part of the picture. Make that part larger, or allow a larger error.

### Pictures start before the dome has turned

Check Slave on Sequence Start in the dome setup.

### File names contain "NoCooling"

Voyager writes this when it does not control the temperature. Turn on cooling in the sequence.

The [FAQ](https://wiki.starkeeper.it/index.php/FAQ) has many more answers.
