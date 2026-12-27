---
name: "StarTools"
summary: "Processing that tracks noise through every step."
category: process
group: suites
platforms: [windows, macos, linux]
pricing: paid
price_note: "Free trial"
status: active
tags: [deep-sky]
links:
  website: https://www.startools.org
  download: https://www.startools.org/downloads
  docs: https://www.startools.org/modules
  forum: https://forum.startools.org
videos:
  - title: "StarTools on YouTube"
    url: https://www.youtube.com/channel/UCGcBPHxlrEQnQ2_sSRxRLdQ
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
verified: 2026-12-27
---

StarTools takes a stacked image and works on it in modules. It remembers how each step changed the noise, so you can apply deconvolution or noise reduction after stretching.
