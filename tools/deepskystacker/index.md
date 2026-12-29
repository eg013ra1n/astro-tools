---
name: "DeepSkyStacker"
summary: "Registers and stacks deep-sky exposures."
category: stack
group: deep-sky
platforms: [windows, macos, linux]
pricing: free
open_source: true
license: "BSD-3-Clause"
status: active
tags: [deep-sky]
links:
  website: https://github.com/deepskystacker/DSS
  download: https://github.com/deepskystacker/DSS/releases
  source: https://github.com/deepskystacker/DSS
  forum: https://groups.io/g/DeepSkyStacker
repo: github:deepskystacker/DSS
videos:
  - title: "Image stacking in DeepSkyStacker"
    url: https://www.youtube.com/watch?v=4DbUkgjf6gs
    by: "AstroBackyard"
    minutes: 10
    year: 2024
  - title: "DeepSkyStacker for beginners"
    url: https://www.youtube.com/watch?v=CBNCuXB9Gx4
    by: "Late Night Astronomy"
    minutes: 20
    year: 2021
  - title: "An absolute beginner's guide to DeepSkyStacker"
    url: https://www.youtube.com/watch?v=ml4L7tNHs8s
    by: "AstroFarsography"
    minutes: 17
    year: 2022
alternatives: [siril, astro-pixel-processor]
verified: 2026-12-29
---

DeepSkyStacker is where many people stack their first image. Load your lights and calibration frames, let it score the lights, and stack the best of them. You will finish the image in another program, such as [Siril](/siril/).

## Install

Take the file for your system from the [release page](https://github.com/deepskystacker/DSS/releases).

- **Windows 10 and later, 64-bit:** run the installer. If Windows blocks it, right-click the file, open Properties and choose Unblock. Older or 32-bit systems need version 4.2.6.
- **macOS:** open the `.dmg` and run the installer inside. If macOS stops it, allow it in System Settings, Privacy & Security, App Management. Then run it again.
- **Linux:** make the `.run` file executable and start it with `sudo`. Install `kchmviewer` first, because the help needs it.

## The five kinds of frames

- **Light:** the pictures of the object itself.
- **Dark:** same exposure, ISO and temperature as the lights, but with the lens covered.
- **Flat:** an evenly lit surface, taken without moving the camera or the focus. It removes dust shadows and dark corners.
- **Dark flat:** a dark frame for the flats, with their exposure and ISO.
- **Bias or offset:** the shortest exposure the camera can do, with the lens covered.

You can start with lights only and add the others later.

## Start here

1. Open the Registering and Stacking tab.
2. Add your files by type with the commands on the left: picture files, dark files, flat files, dark flat files and offset/bias files.
3. For RAW files, check the Raw DDP settings.
4. Click Register checked pictures.
5. Tick Stack after registering and enter the percentage of the best pictures to keep.
6. Start, and wait. The result opens in the Processing tab and is also saved as `AutoSave.tif`.
7. Open that file in your processing program and stretch it there.

## Common problems

### The result is black

This is normal. The stack holds a far wider range of brightness than a screen can show. Stretch it in your processing program.

### Few stars found, or frames marked NC

DeepSkyStacker needs 8 stars that all frames share. Lower the star detection threshold until each frame shows dozens or hundreds of stars. Remove frames with long or blurred stars.

### Thousands of stars, but the alignment is wrong

Hot pixels are counted as stars. Raise the threshold, turn on the detection of hot pixels and use dark frames.

### The stack has no color

The FITS files hold raw color data, but the program does not know it. Set the Bayer pattern in the Raw/FITS DDP Settings.

### It stops or crashes with large images

Turn drizzle off first, because it needs a lot of memory. If you must use it, stack only a custom rectangle.

### Photoshop does not open the result

Save it as a 32-bit rational TIFF, not as 32-bit integer.

### On Linux it does not start and names a Qt plugin

Install `libxcb-cursor0`.

Questions go to the [DeepSkyStacker group](https://groups.io/g/DeepSkyStacker), which also has a wiki.
