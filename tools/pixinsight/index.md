---
name: "PixInsight"
summary: "Processing platform made for astronomical images."
category: process
group: suites
also: [stack]
platforms: [windows, macos, linux]
pricing: paid
price_note: "45-day trial license"
status: active
tags: [deep-sky, mosaics]
links:
  website: https://pixinsight.com
  docs: https://pixinsight.com/resources/
  forum: https://pixinsight.com/forum/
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
verified: 2026-12-27
---

PixInsight covers the whole path from raw frames to the finished picture with hundreds of tools and scripts. It takes time to learn. Many specialised tools, such as BlurXTerminator, are made as PixInsight modules.
