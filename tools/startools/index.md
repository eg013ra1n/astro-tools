---
name: "StarTools"
summary: "Processing that tracks noise through every step."
category: process
group: suites
platforms: [windows, macos, linux]
pricing: paid
price_note: "69 Australian dollars once. The free trial cannot save"
status: active
tags: [deep-sky]
links:
  website: https://www.startools.org
  download: https://www.startools.org/downloads
  docs: https://www.startools.org/modules/introduction/quick-start
  forum: https://forum.startools.org
videos:
  - title: "A simple workflow with imperfect real data"
    url: https://www.youtube.com/watch?v=IDY3ov2dQe4
    by: "StarToolsAstro"
    minutes: 14
    year: 2019
  - title: "Basic workflow from start to final image"
    url: https://www.youtube.com/watch?v=uC-cJHqIaE8
    by: "StarTools Astro Software Imaging and Processing"
    minutes: 44
    year: 2021
  - title: "Getting started with StarTools"
    url: https://www.youtube.com/watch?v=bQbqVhHupqU
    by: "Kevin Francis"
    minutes: 27
    year: 2020
  - title: "The Pillars of Creation from Hubble data"
    url: https://www.youtube.com/watch?v=-Xj-tbgQ2Fs
    by: "StarToolsAstro"
    minutes: 18
    year: 2019
alternatives: [pixinsight, siril]
features:
  - name: "AutoDev"
    about: "Stretches the picture by the detail it finds"
    url: https://www.startools.org/modules/autodev
  - name: "Bin"
    about: "Trades resolution for less noise"
    url: https://www.startools.org/modules/bin
  - name: "Wipe"
    about: "Removes gradients and light pollution"
    url: https://www.startools.org/modules/wipe
  - name: "Contrast"
    about: "Improves local contrast"
    url: https://www.startools.org/modules/contrast
  - name: "HDR"
    about: "Recovers detail in bright cores"
    url: https://www.startools.org/modules/hdr
  - name: "Sharp"
    about: "Sharpens structure at several scales"
    url: https://www.startools.org/modules/sharp
  - name: "SVDecon"
    about: "Deconvolution that adapts across the frame"
    url: https://www.startools.org/modules/sv-decon
  - name: "Color"
    about: "Balances and corrects color"
    url: https://www.startools.org/modules/color
  - name: "Shrink"
    about: "Makes stars smaller and tighter"
    url: https://www.startools.org/modules/magic
  - name: "Super Structure"
    about: "Brings large nebulae out of the star field"
    url: https://www.startools.org/modules/super-structure
  - name: "Compose"
    about: "Combines LRGB and narrowband channels"
    url: https://www.startools.org/modules/composite
  - name: "Denoise"
    about: "Removes noise as the last step"
    url: https://www.startools.org/modules/denoise
verified: 2026-12-29
---

StarTools takes a stacked image and works on it in modules. It remembers how each step changed the noise, so you can apply deconvolution or noise reduction after stretching.

You can use the trial for as long as you like. It does everything except save your picture. The full license does not expire and includes two years of updates.

## Install

There is one zip file for all systems on the [download page](https://www.startools.org/downloads). Extract it and start the program for your system. Nothing else has to be installed on Windows and macOS.

- **Windows:** 7 or later, 64-bit.
- **macOS:** 10.7 or later. If macOS refuses to start it, follow the short instructions on the download page. They remove the block with two Terminal commands.
- **Linux:** a 64-bit system with X11 or Wayland. Install `zenity` and `wmctrl` as well.

16 GB of memory and an SSD are recommended. A graphics card helps but is not required.

## Prepare the stack

StarTools needs the stack as it comes from the stacking program. Do not stretch it, balance its colors or reduce its noise before. If you do, the results are poor, and this is the most common mistake.

## Start here

1. Open the stack. When the program asks about the data, the first answer is always safe.
2. Launch AutoDev. The picture looks bad now, and this is intended, because it shows every fault. Keep the result.
3. Crop the edges. Use Bin if the stars are spread over many pixels.
4. Open Wipe to remove gradients and dark corners.
5. Launch AutoDev again and redo the stretch. Draw a box around the object if there is much empty sky.
6. Bring out detail with Contrast, HDR and Sharp.
7. Open Color. If green is left over, use Cap Green.
8. Switch Tracking off. The program then removes the noise as the last step.

The icons follow this order from left to right and top to bottom.

## Common problems

### The antivirus program reports a Trojan

The developers say this is a false alarm, caused by malware with a similar name. Make sure that you downloaded the file from startools.org.

### "Could not create Tracking data files"

The disk is full, or an antivirus or backup program blocks writing. Free some space first.

### It crashes during heavy work

The system needs more virtual memory. Allow two to three times the size of your physical memory.

### It is unstable on an old Intel Mac

Put an empty file with the name `openclforcecpu.cfg` in the StarTools folder. The program then does not use the graphics chip.

The [quick start](https://www.startools.org/modules/introduction/quick-start) shows the same steps with pictures. Questions go to the [forum](https://forum.startools.org).
