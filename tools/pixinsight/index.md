---
name: "PixInsight"
summary: "Processing platform made for astronomical images."
category: process
group: suites
also: [stack]
platforms: [windows, macos, linux]
pricing: paid
price_note: "300 euros, plus VAT in the EU. 45-day trial"
status: active
tags: [deep-sky, mosaics]
links:
  website: https://pixinsight.com
  docs: https://pixinsight.com/resources/
  forum: https://pixinsight.com/forum/
videos:
  - title: "Introduction to PixInsight, official series"
    url: https://www.youtube.com/playlist?list=PL0Nr1Pazdc5-itJshDQVx98a3Snq46Tik
    by: "PixInsight"
    year: 2022
  - title: "Fundamental concepts: the linear image"
    url: https://www.youtube.com/watch?v=EEm4NNm8lxY
    by: "PixInsight"
    minutes: 8
    year: 2025
  - title: "Easy beginner's workflow"
    url: https://www.youtube.com/watch?v=_MpfyJnGTPQ
    by: "Peter Zelinka"
    minutes: 43
    year: 2025
alternatives: [siril, startools]
works_with: [blurxterminator, starnet, graxpert]
features:
  - name: "Weighted Batch Preprocessing"
    about: "Calibrates, aligns and stacks a whole session in one run"
  - name: "SubframeSelector"
    about: "Measures every frame, so you can drop the weak ones"
  - name: "StarAlignment"
    about: "Lines up frames and mosaic panels by their stars"
  - name: "ImageIntegration"
    about: "Combines aligned frames and rejects satellites and hot pixels"
  - name: "DynamicBackgroundExtraction"
    about: "Removes gradients with samples you place yourself"
  - name: "MultiscaleGradientCorrection"
    about: "Corrects gradients with data from the MARS sky survey"
  - name: "SpectrophotometricColorCalibration"
    about: "Calibrates color with star spectra from Gaia"
    url: https://pixinsight.com/doc/docs/SPCC/SPCC.html
  - name: "HistogramTransformation"
    about: "Stretches the linear picture into a visible one"
  - name: "PixelMath"
    about: "Combines images with formulas"
modules:
  - name: "Gradients"
    about: "Removes light pollution and uneven background"
    modules:
      - name: "GraXpert"
        about: "Removes gradients and noise, called from a script"
        kind: add-on
        tool: graxpert
  - name: "Sharpening and noise"
    about: "Neural networks for detail and noise"
    modules:
      - name: "BlurXTerminator"
        about: "Sharpens stars and detail with a neural network"
        kind: add-on
        tool: blurxterminator
      - name: "NoiseXTerminator"
        about: "Removes noise with a neural network"
        kind: add-on
        url: https://www.rc-astro.com/software/nxt/
      - name: "DeepSNR"
        about: "Removes noise, made by the author of StarNet"
        kind: add-on
        url: https://starnetastro.com/pi-modules/
  - name: "Stars"
    about: "Takes the stars out, so you can work on the nebula"
    modules:
      - name: "StarNet"
        about: "Removes the stars from a picture"
        kind: add-on
        url: https://starnetastro.com/pi-modules/
        tool: starnet
      - name: "StarXTerminator"
        about: "Removes the stars with a neural network"
        kind: add-on
        url: https://www.rc-astro.com/software/sxt/
verified: 2026-12-29
---

PixInsight covers the whole path from raw frames to the finished picture with hundreds of tools and scripts. It takes time to learn. Many specialised tools, such as BlurXTerminator, are made as PixInsight modules.

## Try and buy

The [trial](https://pixinsight.com/trial/) is free and has all features. It runs for 45 days on one computer and needs the internet at every start. The developers approve each request, so give your real name and address. They do not accept Microsoft mail such as Outlook or Hotmail.

A [license](https://pixinsight.com/buy/) costs 300 euros, plus VAT in the EU. It covers Linux, macOS and Windows on every computer you own, and updates are included. There are no refunds, so use the trial first.

## Install

The [system requirements](https://pixinsight.com/sysreq/) for version 1.9.4 are strict:

- **Windows** 11
- **macOS** 15 or 26
- **Linux**, 64-bit, with glibc 2.35 or newer
- On Windows and Linux, a processor with AVX2 and FMA3
- 32 GB of memory for real work with current cameras

On Windows, run the installer over the old version. On macOS, first move the old PixInsight folder from Applications to the Trash. On Linux, unpack the archive into a new, empty folder and run `./installer` as root. If you unpack it over an old version, the files mix.

At the first start PixInsight asks for the activation codes from your e-mail.

## Start here

1. Open RESOURCES > Learning and read the Quick-Start Guide. It explains the windows and processes one easy example, and the sample images are free to download.
2. Watch the official introduction, a series of short parts. It is under Videos on this page.
3. Stack your own frames with WeightedBatchPreprocessing, which does calibration, alignment and stacking in one run.
4. Try each tool on a preview, a marked part of the image, before you apply it to the whole picture.

## Common problems

### The trial does not start

It checks the license online each time. Allow PixInsight in your firewall and antivirus software.

### A tool is missing after an update

Antivirus software may have blocked its module. Open PROCESS > Modules > Install Modules, press Search, then Install.

### "Error opening file for writing" during installation on Windows

Restart the computer before you run the installer again. The developers also advise to scan it for malware.

### PixInsight asks for activation again

This happens on a new computer, after a new system, or when the license file is lost. Request new codes in the activation window. For a computer without internet, copy the file `PixInsightLicense` from one that is already activated.

The [official FAQ](https://pixinsight.com/faq/) covers licenses and installation in detail.
