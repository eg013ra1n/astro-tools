---
name: "BlurXTerminator"
summary: "Deconvolution for PixInsight and the command line."
category: process
group: neural-networks
platforms: [windows, macos, linux]
pricing: paid
price_note: "99.95 US dollars once. There is a free trial"
status: active
tags: [deep-sky, plugin]
links:
  website: https://www.rc-astro.com/software/bxt/
  download: https://www.rc-astro.com/pixinsight-installation/
  docs: https://www.rc-astro.com/blurxterminator-technical-manual/
videos:
  - title: "What is new in AI version 4"
    url: https://www.youtube.com/watch?v=nLyZGzT8T5c
    by: "Adam Block"
    minutes: 41
    year: 2023
  - title: "BlurXTerminator with its author, short version"
    url: https://www.youtube.com/watch?v=bc91GAHrL2Q
    by: "Adam Block"
    minutes: 49
    year: 2023
  - title: "A first look at BlurXTerminator"
    url: https://www.youtube.com/watch?v=lwX7WnQQNiY
    by: "lukomatico"
    minutes: 12
    year: 2022
  - title: "How to install the RC Astro plug-ins"
    url: https://www.youtube.com/watch?v=1clZ7lH5WFA
    by: "ThatAstroChap"
    minutes: 5
    year: 2024
works_with: [pixinsight]
verified: 2026-12-29
---

BlurXTerminator sharpens stars and nebula detail and can correct mild star shape errors. It works on linear data, so use it before you stretch the image. It runs inside [PixInsight](/pixinsight/) or as a command-line tool.

One license covers three computers and also works in [Siril](/siril/) and Seti Astro Suite Pro. There is no Photoshop version.

## Install in PixInsight

1. Open Resources, Updates, Manage Repositories.
2. Click Add and enter `https://www.rc-astro.com/PixInsight`.
3. Run Resources, Updates, Check for Updates. Apply the update and restart PixInsight.
4. Find the tool under Process, RCAstro.
5. Click the small wrench at the bottom of its window, enter your license key and press Validate. The same works for a trial key.

You need the internet only to validate the key.

The processor must support AVX and AVX2, which some older and low-power ones do not. Try the free trial on your computer before you buy.

## Start here

1. Stack the image, combine the channels and remove the gradients. Do not stretch it.
2. If stars in the corners are long, tick Correct Only and run the tool once. Untick it afterwards.
3. Leave Automatic PSF on. The tool then measures the blur from the stars in the picture.
4. Run it with the standard values and compare before and after.
5. Change one slider at a time:
   - **Sharpen Stars** makes stars smaller.
   - **Adjust Star Halos** makes the glow around them larger or smaller.
   - **Sharpen Nonstellar** sharpens nebulae and galaxies.
6. Reduce the noise after this step, not before.

## Common problems

### Dark rings around stars

Lower Sharpen Stars, or raise Adjust Star Halos.

### The tool is gone from the Process menu

An antivirus program may have removed it. Run Process, Modules, Install Modules, press Search and then Install.

### There are no updates any more

The old separate repositories for each RC Astro tool no longer work with PixInsight 1.9.5. Add the address above.

### The license cannot be validated

Open [validate.rc-astro.com](https://validate.rc-astro.com) in a browser. If the page does not open, a firewall or your network blocks it.

### It does not load, or PixInsight crashes at the start

The processor probably has no AVX. On Windows also install the current Visual C++ runtime from Microsoft.

The [manual](https://www.rc-astro.com/blurxterminator-technical-manual/) explains every slider.
