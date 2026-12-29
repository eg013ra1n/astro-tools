---
name: "Cartes du Ciel"
summary: "Sky charts drawn from large star and object catalogs."
category: plan
group: planetariums
platforms: [windows, macos, linux]
pricing: free
open_source: true
license: "GPL-2.0-or-later"
status: active
links:
  website: https://www.ap-i.net/skychart/en/start
  download: https://www.ap-i.net/skychart/en/download
  docs: https://www.ap-i.net/skychart/en/documentation/start
  source: https://github.com/pchev/skychart
videos:
  - title: "Setup and workflow with Cartes du Ciel and CCDciel"
    url: https://www.youtube.com/watch?v=vtliLcb46uE
    by: "Basil Rowe"
    minutes: 26
    year: 2017
alternatives: [stellarium, kstars]
verified: 2026-12-29
---

Cartes du Ciel, also called SkyChart, draws printable sky charts from many star and nebula catalogs. It suits observers who want a precise map more than a realistic view. The download is small, and capture programs such as N.I.N.A. can take a target from it.

## Install

The [download page](https://www.ap-i.net/skychart/en/download) has the stable version and a link to the beta, which gets new features first. Beta versions have an odd number, such as 4.3.

- **Windows:** run the installer. To update, install the new version over the old one in the same folder.
- **macOS:** open the disk image, right-click the package and choose Open, because it is not signed.
- **Linux:** install the package `libpasastro` as well. For Debian and Ubuntu there is a [repository](https://www.ap-i.net/skychart/en/documentation/installation_on_linux_debian).

The basic star catalog comes with the program. For fainter stars and more objects, add the [extra catalogs](https://www.ap-i.net/skychart/en/documentation/installation_of_extra_catalogs). The Gaia one takes from 1 GB to 39 GB, depending on how faint the stars go. You can also install catalogs from the Update menu.

## Start here

1. Open Setup, Observatory. Press Internet Location, correct the place and choose the right time zone.
2. Check the time in Setup, Day / Time.
3. Turn catalogs on or off in Setup, Catalog.
4. Choose File, Print for a paper chart, in color or in black on white.
5. For a telescope, choose the driver in Setup, System, Telescope: ASCOM on Windows, INDI on macOS and Linux. Then open the control panel in the Telescope menu and press Connect.

## Common problems

### There are no stars

Install the base catalog and check that the star catalogs are turned on in Setup, Catalog.

### The sky is blue

It is day in the program, or the Moon is up. Change the time, or the sky color in the Display settings.

### My extra catalogs are gone after an update

On Windows, removing the old version also deletes the catalogs and settings. Next time install the new version over the old one.

### Files cannot be written on Windows

Do not unpack catalogs into the program folder. Do not run the program as administrator either: the author advises against it.

### Every letter appears twice in the search box on Linux

This is a problem with some input methods. Install `ibus-gtk` and start the program with `GTK_IM_MODULE=ibus skychart`.

The [FAQ](https://www.ap-i.net/skychart/en/documentation/faq) has more answers.
