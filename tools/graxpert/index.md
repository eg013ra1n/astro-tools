---
name: "GraXpert"
summary: "Extracts gradients and reduces noise."
category: process
group: neural-networks
platforms: [windows, macos, linux]
pricing: free
open_source: true
license: "GPL-3.0"
status: active
tags: [deep-sky]
links:
  website: https://graxpert.com
  download: https://github.com/Dark-Matters-Astro/GraXpert/releases/latest
  docs: https://github.com/Dark-Matters-Astro/GraXpert#readme
  source: https://github.com/Dark-Matters-Astro/GraXpert
repo: github:Dark-Matters-Astro/GraXpert
videos:
  - title: "Free gradient removal with GraXpert"
    url: https://www.youtube.com/watch?v=yGLgKpsg76E
    by: "Ariel's Cosmic Corner"
    minutes: 16
    year: 2025
  - title: "Using GraXpert in Siril"
    url: https://www.youtube.com/watch?v=m-Oz1KSBTOk
    by: "Cosmic Curiosity"
    minutes: 9
    year: 2025
  - title: "Background extraction step by step"
    url: https://www.youtube.com/watch?v=iIgQ3-r3WCM
    by: "Deep Space Astro"
    minutes: 16
    year: 2023
  - title: "Noise reduction in GraXpert 3.0"
    url: https://www.youtube.com/watch?v=ZDqvIn5Vnig
    by: "astrophotocologne"
    minutes: 9
    year: 2024
works_with: [siril, pixinsight]
features:
  - name: "Background extraction"
    about: "Removes gradients by hand, automatically or with a neural network"
  - name: "Denoising"
    about: "Removes noise with a neural network"
verified: 2026-12-29
---

GraXpert removes the uneven background that light pollution and the Moon leave in an image. Use an automatic method for a quick result, or place sample points yourself. It also has noise reduction.

Version 4.0 came out in October 2026 at a [new address](https://github.com/Dark-Matters-Astro/GraXpert). The old page on GitHub still shows version 3.0.2.

## Install

Take the file for your system from the [latest release](https://github.com/Dark-Matters-Astro/GraXpert/releases/latest).

- **Windows 10 and later:** run the installer. If Windows warns about an unknown publisher, choose More info, then Run anyway.
- **macOS:** the `arm64` file is for Apple chips and needs macOS 14. The `x86_64` file is for Intel and needs macOS 15. Open it and drag GraXpert into Applications.
- **Linux:** make the program executable with `chmod u+x`. To use an NVIDIA card you need CUDA 13.

The neural networks are not in the download. GraXpert asks to fetch them the first time you use one.

## Start here

1. Stack your image, but do not stretch it. Crop the ragged edges.
2. Press Load Image.
3. Open Background Extraction and choose a method. AI and Sample-free need no points.
4. Press Calculate Background.
5. Compare the picture with the background that was found. If parts of the nebula are in the background, use another method and place the points yourself, away from the object.
6. If you like, open Denoising and press Denoise Image.
7. Save as 32-bit FITS or XISF, so that no detail is lost.

## In other programs

- **[Siril](/siril/):** set the path to GraXpert in Preferences, Miscellaneous. Then get the script GraXpert-AI in the Scripts menu.
- **[PixInsight](/pixinsight/):** GraXpert can be called from there as well. Run the AI method once in GraXpert itself first, so that it downloads its network.

## Common problems

### PixInsight says that no model is found

Start GraXpert alone, open any picture, run the AI background extraction and confirm the download.

### "DLL load failed" on Windows 10

Turn off Hardware Acceleration in the Advanced tab on the right.

### Deconvolution is missing

Version 4.0 does not have it, because the results were not good enough for the developers. The test versions 3.1 on the [old page](https://github.com/Steffenhir/GraXpert/releases) still do.

### May I use it for paid work?

The program is open source, but the neural networks are licensed only for non-commercial use.
