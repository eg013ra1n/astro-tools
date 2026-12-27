---
name: "Siril"
summary: "Calibration, stacking and processing in one program."
category: stack
group: deep-sky
also: [process]
platforms: [windows, macos, linux]
pricing: free
open_source: true
license: "GPL-3.0"
status: active
tags: [deep-sky]
links:
  website: https://siril.org
  download: https://siril.org/download/
  docs: https://siril.readthedocs.io
  source: https://gitlab.com/free-astro/siril
repo: gitlab:free-astro/siril
videos:
  - title: "Siril on YouTube"
    url: https://www.youtube.com/@Siril
alternatives: [deepskystacker, pixinsight, astro-pixel-processor]
works_with: [graxpert, starnet]
features:
  - name: "Preprocessing"
    about: "Calibrates, aligns and stacks the frames"
    url: https://siril.readthedocs.io/en/stable/Preprocessing.html
  - name: "Livestacking"
    about: "Stacks frames as they arrive in a folder"
    url: https://siril.readthedocs.io/en/stable/Livestack.html
  - name: "Background Extraction"
    about: "Removes gradients"
    url: https://siril.readthedocs.io/en/stable/processing/background.html
  - name: "Color Calibration"
    about: "Calibrates color with star catalogs"
    url: https://siril.readthedocs.io/en/stable/processing/color_calibritation.html
  - name: "Image stretching"
    about: "Turns linear data into a visible picture"
    url: https://siril.readthedocs.io/en/stable/processing/stretching.html
  - name: "Pixel Math"
    about: "Combines images with formulas"
    url: https://siril.readthedocs.io/en/stable/processing/pixelmath.html
  - name: "Photometry"
    about: "Measures brightness and draws light curves"
    url: https://siril.readthedocs.io/en/stable/Photometry.html
  - name: "Scripting"
    about: "Repeats a workflow with one click"
    url: https://siril.readthedocs.io/en/stable/Scripts.html
modules:
  - name: "Stacking scripts"
    about: "From raw frames to a stacked image in one go"
    url: https://gitlab.com/free-astro/siril-scripts/-/tree/main/preprocessing
    modules:
      - name: "Naztronomy OSC"
        about: "For color cameras"
        kind: add-on
      - name: "Naztronomy Mono"
        about: "For mono cameras with filters"
        kind: add-on
      - name: "Naztronomy Smart Telescope"
        about: "For frames from smart telescopes"
        kind: add-on
      - name: "AstroT3kStack"
        about: "Lets you drop weak frames before the stack"
        kind: add-on
      - name: "Comet startrails"
        about: "Star trails that look like comets"
        kind: add-on
  - name: "Neural networks"
    about: "Sharpening, noise and star removal by outside programs"
    url: https://gitlab.com/free-astro/siril-scripts
    modules:
      - name: "GraXpert"
        about: "Removes gradients and noise"
        kind: add-on
        url: https://siril.readthedocs.io/en/stable/processing/graxpert.html
        tool: graxpert
      - name: "StarNet"
        about: "Splits a picture into stars and background"
        kind: add-on
        url: https://siril.readthedocs.io/en/stable/processing/stars.html
        tool: starnet
      - name: "BlurXTerminator"
        about: "Sharpens stars and detail"
        kind: add-on
        tool: blurxterminator
      - name: "NoiseXTerminator"
        about: "Removes noise"
        kind: add-on
        url: https://www.rc-astro.com/software/nxt/
      - name: "StarXTerminator"
        about: "Removes the stars"
        kind: add-on
        url: https://www.rc-astro.com/software/sxt/
      - name: "DeepSNR"
        about: "Removes noise"
        kind: add-on
        url: https://starnetastro.com/
      - name: "Cosmic Clarity"
        about: "Sharpening, denoising and star removal from Seti Astro"
        kind: add-on
      - name: "Aberration Remover"
        about: "Repairs stars stretched by the optics"
        kind: add-on
  - name: "VeraLux"
    about: "A set of scripts from stretching to final color"
    url: https://gitlab.com/free-astro/siril-scripts/-/tree/main/VeraLux
    modules:
      - name: "Nox"
        about: "Reduces gradients"
        kind: add-on
      - name: "Alchemy"
        about: "Balances and mixes narrowband channels"
        kind: add-on
      - name: "HyperMetric Stretch"
        about: "Stretches without washing out star color"
        kind: add-on
      - name: "StarComposer"
        about: "Puts the stars back into a starless picture"
        kind: add-on
      - name: "Silentium"
        about: "Reduces noise"
        kind: add-on
      - name: "Revela"
        about: "Brings out texture and local contrast"
        kind: add-on
      - name: "Curves"
        about: "Fine control of tones"
        kind: add-on
      - name: "Vectra"
        about: "Adjusts single colors"
        kind: add-on
  - name: "Processing scripts"
    about: "Single steps written by Siril users"
    url: https://gitlab.com/free-astro/siril-scripts/-/tree/main/processing
    modules:
      - name: "AutoBGE"
        about: "Removes the background without placing samples"
        kind: add-on
      - name: "Statistical Stretch"
        about: "Stretches to a target brightness"
        kind: add-on
      - name: "HDR Multiscale"
        about: "Recovers bright cores after stretching"
        kind: add-on
      - name: "Narrowband Normalization"
        about: "Balances narrowband channels"
        kind: add-on
      - name: "Continuum Subtraction"
        about: "Leaves only the nebula in a narrowband image"
        kind: add-on
      - name: "Palette Picker"
        about: "Compares narrowband palettes"
        kind: add-on
      - name: "Star Reduction"
        about: "Makes the stars smaller"
        kind: add-on
      - name: "Halo Swatter"
        about: "Removes halos around bright stars"
        kind: add-on
        url: https://cloudyagain.com/halo-swatter/
  - name: "Tools and labels"
    about: "Inspect frames and label objects"
    url: https://gitlab.com/free-astro/siril-scripts/-/tree/main/utility
    modules:
      - name: "Blink, browse, filter and sort"
        about: "Flips through frames and picks the good ones"
        kind: add-on
      - name: "Asteroid and Comet Finder"
        about: "Finds known asteroids and comets in the frame"
        kind: add-on
      - name: "DG Modern Annotator"
        about: "Labels objects in a solved picture"
        kind: add-on
        url: https://daiangan.github.io/siril-dg-modern-annotator/
      - name: "Galaxy Annotations"
        about: "Labels galaxies"
        kind: add-on
      - name: "Satellite Trail Removal"
        about: "Removes satellite trails"
        kind: add-on
verified: 2026-12-27
---

Siril takes the raw frames from your camera, calibrates them with darks, flats and bias, aligns them and stacks them into one image. The same program then handles background extraction, color calibration and stretching.

## Start here

1. Sort your files into folders named `lights`, `darks`, `flats` and `biases`.
2. Set the folder that holds them as the working directory.
3. Run the preprocessing script that matches your camera.

The [official tutorials](https://siril.org/tutorials/) cover each step.
