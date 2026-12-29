---
name: "Astro Pixel Processor"
summary: "Stacking and mosaics with a guided workflow."
category: stack
group: deep-sky
also: [process]
platforms: [windows, macos, linux]
pricing: paid
price_note: "30-day trial, then 83.30 euros a year or 238 once, VAT included"
status: active
tags: [deep-sky, mosaics]
links:
  website: https://www.astropixelprocessor.com
  download: https://www.astropixelprocessor.com/downloads/
  docs: https://www.astropixelprocessor.com/video-tutorials/
  forum: https://www.astropixelprocessor.com/community/
videos:
  - title: "Beginner stacking tutorial, with a mosaic"
    url: https://www.youtube.com/watch?v=9kGSjt0SEgo
    by: "lukomatico"
    minutes: 17
    year: 2023
  - title: "A fast workflow with Astro Pixel Processor"
    url: https://www.youtube.com/watch?v=cDZPrHE8sko
    by: "Space Tech Tips"
    minutes: 12
    year: 2023
  - title: "Adaptive deep-sky stretch"
    url: https://www.youtube.com/watch?v=T1tgGhC6wHg
    by: "Astro Pixel Processor"
    minutes: 26
    year: 2026
  - title: "Improved registration of mosaics"
    url: https://www.youtube.com/watch?v=x8wKLsQN8vo
    by: "Astro Pixel Processor"
    minutes: 13
    year: 2025
alternatives: [siril, pixinsight]
verified: 2026-12-29
---

Astro Pixel Processor, or APP, leads you through calibration, registration, normalization and integration with numbered tabs. It is known for joining mosaic panels cleanly.

## Install

Installers for all systems are on the [downloads page](https://www.astropixelprocessor.com/downloads/). Java comes with them.

- **Windows:** the 64-bit installer.
- **macOS 11 and later:** one installer for Intel and one for Apple chips. If macOS blocks it, allow apps from identified developers in Privacy & Security.
- **Linux:** RPM, DEB or AppImage. Make the AppImage executable. For a 4K screen there is a HiDPI version.

The program starts only with a license, and that includes the free trial, which you order in the [shop](https://www.astropixelprocessor.com/shop/).

| License | Price with VAT | Good to know |
|---|---|---|
| Trial | free | 30 days, needs internet at every start |
| Renter's | 83.30 euros | 365 days, then the program stops until you renew |
| Owner's | 238 euros | never expires |

Each license works on three computers. Keep the code in a safe place.

## Start here

1. Choose a working directory when APP starts. This is where it saves its results.
2. Click the CFG button at the top left and give the program more memory. It starts with only 2 GB. Leave at least 1 GB for the system, then restart APP.
3. In tab 1, press Lights and pick your frames. Load darks, flats and bias with their own buttons.
4. Leave tab 0, RAW/FITS, as it is for a normal color camera stack.
5. Go through the tabs in order: 3 finds the stars, 4 registers, 5 normalizes.
6. Start the integration in tab 6. This makes the final stack.

The default settings are fine for a first try.

## Common problems

### My files do not appear after I chose the folder

The working directory is only for results. Pick the pictures with the Lights button in tab 1.

### It runs out of memory

Raise the limit with the CFG button, as in step 2.

### Stars do not line up

Look at the registration error, called RMS. If it is above 0.5 pixel, turn on Distortion Correction in tab 4 and register again.

### Integration stops with a Java error

Install the latest version. If the error stays, check that all frames registered correctly.

### The license is gone after a Windows update

The update can clear the folder that holds it. Enter the code again. If you have lost it, write to support with your order details.

There is no full manual yet; the developer is writing one. Until then use the [video tutorials](https://www.astropixelprocessor.com/video-tutorials/) and the [forum](https://www.astropixelprocessor.com/community/).
