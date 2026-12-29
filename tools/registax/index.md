---
name: "RegiStax"
summary: "Planetary stacking with wavelet sharpening."
category: stack
group: planetary
platforms: [windows]
pricing: free
status: dormant
tags: [planetary]
links:
  website: https://www.astronomie.be/registax/
  download: https://www.astronomie.be/registax/download.html
  docs: https://www.astronomie.be/registax/previewv6.html
videos:
  - title: "Processing planets in RegiStax 6"
    url: https://www.youtube.com/watch?v=SwYOnAHPWbw
    by: "Wido's AstroForum"
    minutes: 23
    year: 2021
  - title: "The wavelet tab, left side"
    url: https://www.youtube.com/watch?v=TsdoIRIFEe0
    by: "wwgeb"
    minutes: 9
    year: 2015
  - title: "The wavelet tab, right side"
    url: https://www.youtube.com/watch?v=9bLSPBePwLk
    by: "wwgeb"
    minutes: 11
    year: 2015
  - title: "waveSharp 3: features and workflow on Jupiter"
    url: https://www.youtube.com/watch?v=8tGOCJtNVpk
    by: "Astro Imager"
    minutes: 11
    year: 2025
alternatives: [autostakkert, planetary-system-stacker]
verified: 2026-12-29
---

RegiStax is best known for its wavelet sliders, which sharpen a stacked planetary image layer by layer. Many people stack in [AutoStakkert!](/autostakkert/) and sharpen here.

The last update is from 2011 and there will be no more. The same author later made waveSharp, which is based on the sharpening part of RegiStax.

## Install

1. Download RegiStax 6 from the [official page](https://www.astronomie.be/registax/) and install it.
2. Install the 6.1.0.8 update into the same folder. Do not uninstall the first version, because the update replaces only one file.

It is a Windows program. On Linux it runs under Wine 1.3.17 or later.

## Start here

1. Stack your video in AutoStakkert! and save the result as TIFF.
2. Press Select in RegiStax and open that file. A single picture goes straight to the wavelets.
3. Move the sliders one by one, a little at a time, and watch the picture.
4. Turn on Automatic to see each change at once. If that is slow, leave it off and press the process button.
5. For a large picture press Do_ALL at the end, or only a part of it gets sharpened.
6. Press Save Image.

Stop before the picture shows grain or bright rings at the edge.

## waveSharp

waveSharp 3 is newer than RegiStax and also free. It runs on 64-bit Windows 10 and 11 and on Linux, and it needs Python 3.10 to 3.13. The Windows installer can add Python for you. It was finished in February 2026, and the author does not plan more versions. You find it on [Codeberg](https://codeberg.org/Corbee/waveSharp3.0).

## Common problems

### The picture is dim or almost gray after stacking a color video

This is a fault in the first version of RegiStax 6. Install the 6.1.0.8 update.

### An AVI file does not load

The same update fixes some of these files. You can also stack the video in AutoStakkert! and open only the result here.

### RAW files from a DSLR do not open

RegiStax 6 does not read them. Use TIFF, FIT, BMP, JPG, AVI or SER.

### It uses too much memory

Set a lower number of processors in the menu bar. Each one needs its own share of memory.

### An error on Linux when I open the first file

Open the file again. The error comes only once.
