---
name: "StarNet"
summary: "Removes stars from an image."
category: process
group: neural-networks
platforms: [windows, macos, linux]
pricing: free
status: active
tags: [deep-sky, star-removal, plugin]
links:
  website: https://starnetastro.com/
  download: https://starnetastro.com/cli-tools/starnet/
  docs: https://starnetastro.com/documentation/
videos:
  - title: "StarNet2 in PixInsight 1.9"
    url: https://www.youtube.com/watch?v=rtDMiRbL5RU
    by: "Tully Fisher Astro"
    minutes: 6
    year: 2025
  - title: "StarNet in Siril"
    url: https://www.youtube.com/watch?v=yTZ0Ea2PWNs
    by: "AstroDwarf"
    minutes: 16
    year: 2024
  - title: "How to use StarNet in one minute"
    url: https://www.youtube.com/watch?v=imEDULoEaZs
    by: "AstroOnBudget"
    minutes: 1
    year: 2025
works_with: [siril, pixinsight]
verified: 2026-12-29
---

StarNet uses a neural network to take the stars out of an image. You can then stretch the nebula without bloating the stars, and put them back at the end. It comes as a PixInsight module, a command-line tool and a Photoshop plugin.

The current version is called StarNet2. It is free, but the source code is closed.

## Install

### PixInsight

You need version 1.9.6 or later.

1. Open Resources, Updates, Manage Repositories.
2. Click Add and enter `https://pixinsight.starnetastro.com/`.
3. Check for updates, apply them and restart PixInsight.

The address does not open in a browser. That is normal.

### Siril

1. Install the [command-line tool](https://starnetastro.com/cli-tools/starnet/) with its installer. It exists for Windows, macOS and Linux.
2. In [Siril](/siril/), open Scripts, Get Scripts, and select StarNet.
3. Run the script. It finds StarNet by itself if you kept the standard folder.

### Photoshop

The [plugin](https://starnetastro.com/ps-plugins/) needs Photoshop 26.11.7 or later. It does not work in Affinity Photo.

## Start here

1. Finish the steps that need stars first, such as color calibration and deconvolution.
2. Run StarNet. If the image is not stretched yet, turn on Linear data.
3. Ask for a star image as well, so that you can put the stars back.
4. Stretch and sharpen the image without stars.
5. Stretch the star image gently and combine the two.

Keep the normal stride of 256. For a wide field with small stars try 384.

## Common problems

### A window opens and closes at once

The command-line tool has no window of its own. Open a terminal and run it from there, or use it through Siril.

### Some stars are left

Use a color image instead of a gray one if you can. Remove the last few by hand with a clone tool.

### The Photoshop plugin refuses the picture

It accepts only stretched pictures with 8 or 16 bits.

### The plugin is not in the Photoshop menu

Close Photoshop. Disable the plugin in Creative Cloud under Manage plugins, then enable it again.

### An old command fails with "--eight"

This option is gone since version 2.6. Delete it from the command.

More tips are in the [documentation](https://starnetastro.com/documentation/).
