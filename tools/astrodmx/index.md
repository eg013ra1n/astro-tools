---
name: "AstroDMx Capture"
summary: "Capture for planetary, lunar and deep-sky imaging."
category: capture
group: planetary
platforms: [windows, macos, linux]
pricing: free
price_note: "Donations welcome"
status: active
tags: [planetary, deep-sky]
links:
  website: https://www.astrodmx-capture.org.uk
  download: https://www.astrodmx-capture.org.uk/astrodmx-capture-downloads/
  docs: https://www.astrodmx-capture.org.uk/documentation/
alternatives: [firecapture, sharpcap]
verified: 2026-12-29
---

AstroDMx Capture works the same way on Linux, Raspberry Pi, macOS and Windows. That makes it a good choice if you image from a Mac or a small Linux computer. It supports the cameras of many brands, among them ZWO, QHY, Player One, SVBONY, Altair and ToupTek, and many Canon and Nikon cameras.

## Install

The program is not signed, because that costs the author money every year. Windows and macOS therefore warn you or block it.

- **Windows 10 and 11, 64-bit:** if the browser blocks the file, choose Keep. When SmartScreen appears, click More info and then Run anyway.
- **macOS 10.14 and later:** drag the app into Applications. Then open Terminal and run `xattr -cr /Applications/AstroDMx\ Capture.app`. Repeat this after each new version.
- **Debian, Ubuntu, Raspberry Pi OS:** open the `.deb` file and install it.
- **Fedora and similar:** install the `.rpm` file from a terminal.
- **Other Linux systems:** there is an archive with an install script.

## Start here

1. Connect the camera with the button in the bar under the menus.
2. Type the exposure next to its slider, for example `150ms`, `5s` or `1m5s`, and press Enter.
3. Check the picture and the histogram on the right.
4. Click Capture at the top. Choose the folder, a name for the session and the file format.
5. In that window press C to start, P to pause and S to stop.

By default the files carry the object name, a number and the date.

## Common problems

### macOS says the app is damaged

It is not. Run the `xattr` command from the install section.

### A Canon or Nikon camera "could not be claimed" on Windows

Replace its USB driver with WinUSB, using the free tool Zadig. You do this once. The [Windows page](https://www.astrodmx-capture.org.uk/astrodmx-technical-help-for-windows/) shows how, and how to go back.

### The window is blank on Linux

This happens under Wayland, most often with several monitors. Log in to an X11 session instead, or use one monitor.

### Nothing happens when you start it on Linux

Usually a package is missing. Start the program from a terminal to see which one. The [Linux page](https://www.astrodmx-capture.org.uk/astrodmx-technical-help-for-linux/) gives the commands.

### A webcam does not work on macOS 12 and later

The system locks such cameras. AstroDMx shows a command: copy it into Terminal each time you connect the camera.

More is on the page of [known issues](https://www.astrodmx-capture.org.uk/astrodmx-capture-known-issues/).
