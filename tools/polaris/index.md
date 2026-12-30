---
name: "Polaris Astro Controller"
summary: "Runs the rig from a small computer, controlled in a browser."
category: capture
group: deep-sky
also: [guide, stack, process]
platforms: [windows, macos, linux, ios, android]
pricing: free
price_note: "Optional cloud assistant by subscription"
open_source: true
license: "AGPL-3.0"
status: active
tags: [deep-sky, planetary, automation, live-stacking, mosaics, star-removal]
links:
  website: https://polaris-astro.app.br/
  download: https://polaris-astro.app.br/install
  docs: https://polaris-astro.app.br/handbook/
  source: https://github.com/DanWBR/NINA.Polaris
  forum: https://github.com/DanWBR/NINA.Polaris/discussions
repo: github:DanWBR/NINA.Polaris
alternatives: [nina, ekos]
works_with: [indi, ascom, phd2, astap, astrometry-net]
features:
  - name: "RIGS"
    about: "Keeps each telescope setup and connects its devices"
    url: https://polaris-astro.app.br/handbook/05-rigs-and-drivers.html
  - name: "POLAR"
    about: "Three-point polar alignment by plate solving"
    url: https://polaris-astro.app.br/handbook/09-polar-alignment.html
  - name: "SKY"
    about: "Offline sky map with framing, mosaics and tonight's targets"
    url: https://polaris-astro.app.br/handbook/10-sky-explorer.html
  - name: "FOCUS"
    about: "Autofocus, a Bahtinov mask helper and a tilt check"
    url: https://polaris-astro.app.br/handbook/11-focusing.html
  - name: "GUIDE"
    about: "Built-in autoguider, or control of PHD2"
    url: https://polaris-astro.app.br/handbook/12-autoguiding.html
  - name: "AUTORUN"
    about: "Simple exposure sequences for one target"
    url: https://polaris-astro.app.br/handbook/14-autorun-flats.html
  - name: "Flat Wizard"
    about: "Finds the flat exposure for each filter"
    url: https://polaris-astro.app.br/handbook/14-autorun-flats.html
  - name: "Advanced Sequencer"
    about: "Builds the night as a tree of steps, like N.I.N.A."
    url: https://polaris-astro.app.br/handbook/15-advanced-sequencer.html
  - name: "PLAN"
    about: "Images several targets in one night"
    url: https://polaris-astro.app.br/handbook/16-night-planner.html
  - name: "LIVE"
    about: "Stacks frames while you capture"
    url: https://polaris-astro.app.br/handbook/17-live-stacking.html
  - name: "VIDEO"
    about: "Records planets and stacks the sharpest frames"
    url: https://polaris-astro.app.br/handbook/18-planetary.html
  - name: "STUDIO"
    about: "Calibrates and stacks the frames of the night"
    url: https://polaris-astro.app.br/handbook/20-studio.html
  - name: "EDITOR"
    about: "Adjusts light and color, then exports the picture"
    url: https://polaris-astro.app.br/handbook/25-editor.html
verified: 2026-12-30
---

Polaris runs on a Raspberry Pi, a mini PC or another computer at the telescope. You control it from a browser on a phone, tablet or laptop. It covers the night from polar alignment to the finished picture, so it suits you if you want one program and no desktop at the mount.

It is a community fork of [N.I.N.A.](/nina/) and is not supported by the N.I.N.A. team. Bring questions about Polaris to its own project.

## Install

The developer calls 2 GB of memory the sensible minimum. All downloads and steps are on the [install page](https://polaris-astro.app.br/install).

- **Ready-made image:** there are images for several Raspberry Pi, Orange Pi and Radxa boards and for x86-64 PCs. Write one to a card or USB stick and start from it. Polaris is already installed.
- **Raspberry Pi OS, Debian, Ubuntu:** download the `.deb` for your processor and install it, for example with `sudo apt install ./polaris_arm64.deb`. It can later update itself from the browser.
- **Other Linux systems:** unpack the `.tar.gz` and start `./NINA.Polaris`.
- **Windows:** run the installer. It needs no administrator rights, unless you let it open the network for other devices.
- **macOS:** there are archives for Apple and Intel chips. They are not signed, so run the `xattr` command from the install page first. The developer still calls this version young.
- **Android and iOS:** the apps only connect to a computer that runs Polaris. The iOS app comes through TestFlight.

Equipment connects through INDI on Linux and macOS, through ASCOM on Windows, and through Alpaca everywhere. Cameras from several brands, among them ZWO, SVBONY, Player One, ToupTek and Altair, also work directly.

## Start here

1. Open `https://<name-or-address>:5000` in a browser and accept the certificate once. The phone app finds Polaris by itself. A new image without a known network opens its own Wi-Fi, named `Polaris-Hotspot-` and four characters.
2. Let the setup wizard look for your equipment, and enter the focal length when it asks.
3. In FOCUS, press Start AF.
4. In SKY, search for a target and use Slew & center.
5. In GUIDE, connect the guide camera, press Loop, calibrate and start guiding.
6. Use LIVE to watch the picture build up, or AUTORUN for a list of exposures. You can close the browser: the session runs on the computer at the telescope.

To practice without equipment, use the [simulator](https://polaris-astro.app.br/handbook/08-simulator.html).

## Common problems

### The browser warns about the certificate

This is expected. Polaris signs its own certificate because it runs on your network. Accept it once on each device.

### Another device cannot open Polaris

The firewall must let TCP port 5000 through, and UDP port 5353 for addresses that end in `.local`. If the name does not work, use the IP address from your router.

### A focuser or camera drops out under load on a Raspberry Pi

The USB ports often give too little power. Connect the hungry devices through a powered USB hub.

### Plate solving fails

Check that the picture shows stars and that the focal length in RIGS is right. ASTAP also needs its star database.

### All the equipment seems to fail at once

Often only the Wi-Fi between your browser and Polaris is weak, and the session goes on. Look at the connection sign in the activity bar and move closer to the access point.

### The live preview is black

The browser could not start WebGL2. Turn on "Force JPEG mode" in the settings.

The handbook has a longer [troubleshooting chapter](https://polaris-astro.app.br/handbook/92-troubleshooting.html).
