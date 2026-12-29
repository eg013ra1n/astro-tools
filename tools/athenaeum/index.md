---
name: "Athenaeum"
summary: "Library manager for thousands of FITS and XISF frames."
category: organize
group: library
also: [stack]
platforms: [windows, macos, linux]
pricing: free
open_source: true
license: "Apache-2.0"
status: active
tags: [deep-sky]
links:
  website: https://artfrom.space/athenaeum/
  download: https://artfrom.space/releases/download/
  docs: https://artfrom.space/getting-started/
  source: https://github.com/eg013ra1n/athenaeum
works_with: [siril, pixinsight]
features:
  - name: "File Manager"
    about: "Scans folders and reads the headers of every frame"
  - name: "Shoot Calendar"
    about: "Shows which nights you captured data"
  - name: "Objects Library"
    about: "Groups frames of the same target by coordinates"
  - name: "Sky Chart"
    about: "Shows on a sky map where your frames are"
  - name: "Equipment Library"
    about: "Follows camera and telescope use"
  - name: "Calibration Library"
    about: "Matches darks, flats and bias to your lights"
  - name: "Stacking"
    about: "Turns a frame set into a master light"
  - name: "Export"
    about: "Lays files out for PixInsight or Siril"
  - name: "Transfers"
    about: "Sends frames between your own computers"
  - name: "Plate Solving"
    about: "Solves frames offline with a Gaia catalog"
  - name: "Blink Viewer"
    about: "Flips through frames to compare them"
verified: 2026-12-29
---

Athenaeum catalogs your frames by target, measures their quality, matches calibration files and stacks the result or exports it for another stacker.

Athenaeum is made by the author of this site.

## Install

Installers are on the [download page](https://artfrom.space/releases/download/).

- **Windows, 64-bit:** run the installer. It is not signed yet, so Windows may warn you.
- **macOS 11 and later:** one file for Apple chips and one for Intel. Drag the app into Applications, or it cannot update itself.
- **Linux:** the AppImage updates itself. Make it executable first. There is also a `.deb` package, which you update by hand.
- **Docker:** runs on a home server and opens in a browser. The [installation page](https://artfrom.space/installation/) has the command.

## Start here

1. Open File Manager and stay on the Folders tab.
2. Click Add Folder, choose Monitored folder and pick the folder with your pictures.
3. Click Add, then Scan now. The program reads every FITS and XISF file.
4. Open Objects, then the Stage tab, and click Auto Generate. Your lights are now grouped by target.
5. Open a target, go to Lights Analysis & Stats and click Analyze. Each frame gets a star size, a star count and a verdict.
6. Select the bad frames, check them with Blink and send them to the Black Hole. You can bring them back from there.
7. Open Calibration Coverage and click Find Calibration, then Create all masters.
8. Open the Stacking tab and run it. You get one master for each filter.

To stack in [PixInsight](/pixinsight/) instead, open the Export tab, pick Calibrated lights and click Export to WBPP.

## Is it safe for my files?

Edits to the metadata stay in the catalog and do not change your files. Remove folder only makes the program forget the folder. A deleted file goes to the Black Hole first, where you can restore it. Send to Void deletes it for good.

## Common problems

### "Star catalog not downloaded"

Plate solving needs a star catalog. Click Download now, or get it in Settings, Plate Solving.

### A frame is refused by the plate solver

Trailed frames are skipped, because they can give a wrong position.

### Calibrated lights is gray in Export

Some frames have no master yet. Follow the link to Coverage and build the missing ones.

### Corners are too bright after calibration

The flat has no dark or bias linked to it. Link one with the same gain and offset.

### Frames are missing after I moved a drive

In File Manager, Folders, click Relink and show the new place.

### The Docker version shows no files

`ATHENAEUM_ALLOWED_PATHS` must list the folders that you mounted in the container.

The [guide](https://artfrom.space/getting-started/) shows a whole night from the first scan to the stack.
