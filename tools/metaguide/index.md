---
name: "MetaGuide"
summary: "Guiding and collimation from a live video star."
category: guide
group: autoguiding
platforms: [windows]
pricing: free
status: active
tags: [collimation]
links:
  website: https://smallstarspot.com/metaguide/
  download: https://smallstarspot.com/metaguide/
  docs: https://smallstarspot.com/metaguide/MetaGuide2024.htm
videos:
  - title: "Collimation and guiding, shown by the author"
    url: https://www.youtube.com/watch?v=hZV43ZHNUKM
    by: "The Astro Imaging Channel"
    minutes: 75
    year: 2020
  - title: "Collimating a reflector with MetaGuide"
    url: https://www.youtube.com/watch?v=5NmNgtQ1SIw
    by: "AstraPharma"
    minutes: 12
    year: 2024
alternatives: [phd2]
works_with: [nina, sgpro, ascom]
verified: 2026-12-29
---

MetaGuide reads a video stream and finds the center of a star many times a second. That reduces the effect of seeing on guiding, and it also shows the Airy pattern so you can collimate on it.

Version 7.1 came out in November 2026. It sets the exposure by itself and works better with large cameras.

## What you need

- A Windows computer.
- A camera with a DirectShow driver, also called WDM. Many planetary and guide cameras have one, but sometimes you must install it separately.
- For guiding, an equatorial mount or a wedge, with an [ASCOM](/ascom/) driver that supports PulseGuide.

## Install

1. If you have an older version, copy your logs and `.mg` files out of the MetaGuide folder.
2. Download the package from the [MetaGuide page](https://smallstarspot.com/metaguide/), unzip it and run `MGSetup.exe`.

The browser or the antivirus program may warn you, because few people have downloaded the new package so far.

## Collimate a telescope

1. Connect the camera and start MetaGuide.
2. Open Setup and fill in the red fields for your telescope and camera.
3. Save this with File, Save As.
4. Point at a bright star high in the sky and focus it.
5. Open VidProps and lower the exposure or the gain until the star is not saturated.
6. Turn the collimation screws a little at a time and bring the star back to the center each time.
7. Stop when the star at the lower right is round and the coma dot sits on its center.

## Guide a mount

1. In Setup, connect to the mount through ASCOM.
2. Press FullCalibrate. This takes one to four minutes.
3. Press Guide.

## Common problems

### The camera is not in the list

It has no DirectShow driver, or the driver is not installed. Look for it on the website of the camera maker. A camera that works in SharpCap may still need it, because [SharpCap](/sharpcap/) can use other drivers as well.

### A QHY camera is not found

Install the WDM Broadcast driver from QHY. Connect the camera in SharpCap, turn on broadcast mode, and then choose the broadcast driver in MetaGuide.

### The mount does not move

Its driver must support PulseGuide. Install the newest ASCOM Platform and the newest driver for the mount.

### A warning about CalFactor

Check the pixel size, focal length and Barlow factor in Setup. With binning, enter the size of the binned pixels.

### It does not hold the star

Change StarThresh and LockRadius.

The manual comes with the program and opens with F1. The [2024 manual](https://smallstarspot.com/metaguide/MetaGuide2024.htm) can be read online.
