---
name: "AutoStakkert!"
summary: "Planetary stacking with local motion correction."
category: stack
group: planetary
platforms: [windows]
pricing: free
price_note: "Free for private, non-commercial use"
status: active
tags: [planetary]
links:
  website: https://www.autostakkert.com
  download: https://www.autostakkert.com/wp/download/
  docs: https://www.autostakkert.com/wp/guides/
videos:
  - title: "Planets with AutoStakkert! and waveSharp"
    url: https://www.youtube.com/watch?v=1yORUsbH4aU
    by: "Late Night Astronomy"
    minutes: 15
    year: 2025
  - title: "SharpCap, AutoStakkert! and RegiStax"
    url: https://www.youtube.com/watch?v=LlgkMHoIdB4
    by: "Astro La Vista"
    minutes: 15
    year: 2025
  - title: "Saturn from capture to final image"
    url: https://www.youtube.com/watch?v=vOFZ9PrnBAk
    by: "Astro Imager"
    minutes: 19
    year: 2026
  - title: "Moon and planets in AutoStakkert!"
    url: https://www.youtube.com/watch?v=rR3VEuSYEJo
    by: "Horizon Astronomy"
    minutes: 13
    year: 2021
alternatives: [registax, planetary-system-stacker]
works_with: [firecapture, sharpcap, registax]
verified: 2026-12-29
---

AutoStakkert! picks the sharpest frames from a planetary, lunar or solar video and stacks them. It tracks many alignment points, so it can correct for air that moves different parts of the image in different directions.

The stack comes out soft. You sharpen it afterwards, for example with the wavelets in [RegiStax](/registax/).

## Install

Download the zip file from the [download page](https://www.autostakkert.com/wp/download/) and extract it to a folder of your choice. There is no installer. To remove the program, delete the folder.

- **4.0.11** is the version that the author calls reasonably stable.
- **4.0.13** is a newer beta. Take it if you want to use drizzle on color videos, because older versions can crash there.

It is a Windows program. The author says that it also runs under Wine on Linux and macOS. It is free at home and for schools and libraries. For work you need to buy a license from the author.

## Start here

1. Record a video as SER or uncompressed AVI. Compressed video loses detail.
2. Drag the file onto the window, or press Open.
3. Choose Planet for a planet, or Surface for close-ups of the Moon and the Sun.
4. If the planet is small in the frame, make the frame smaller with the size sliders. This saves a lot of time.
5. Press Analyse. A graph shows how many frames are good.
6. Place the alignment points. The grid button does it for you. On a planet you can also click them by hand, but not too small and not on the edge.
7. Choose the percentage of frames to stack. You can enter several and compare the results.
8. Press Stack. The result lands in a new folder next to the video.

These steps follow the [guide](https://www.astrokraai.nl/software/manual/as2_planet.html) on the author's site. It was written for version 2, so some buttons may look different now.

## Common problems

### The video does not open

It is probably compressed. For compressed video put `ffmpeg.exe` in the same folder as `autostakkert.exe`, and the program will convert it.

### The stack shows seams

Tick Force Global Quality, so that all points use the same frames.

### The result is blurred

Try larger alignment points and a smaller percentage of frames.

### Stacking is very slow

Make the frame smaller and turn drizzle off. Most recordings do not need it.

### Is it still developed?

Slowly. In November 2026 the author wrote that work had nearly stopped, but that a new version may come. The [post](https://www.autostakkert.com/wp/is-there-a-future-for-autostakkert/) explains why.
