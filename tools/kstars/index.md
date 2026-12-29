---
name: "KStars"
summary: "Desktop planetarium that also hosts Ekos."
category: plan
group: planetariums
platforms: [windows, macos, linux]
pricing: free
open_source: true
license: "GPL-2.0-or-later"
status: active
links:
  website: https://kstars.kde.org
  download: https://kstars.kde.org/download/
  docs: https://kstars-docs.kde.org/
  source: https://invent.kde.org/education/kstars
videos:
  - title: "Introduction to KStars"
    url: https://www.youtube.com/watch?v=6G45DbEoP5s
    by: "Stellar Mate"
    minutes: 16
    year: 2017
  - title: "Basic use of KStars"
    url: https://www.youtube.com/watch?v=7RWA6QMlIdY
    by: "KStars"
    minutes: 13
    year: 2016
  - title: "Planning a visual deep-sky night"
    url: https://www.youtube.com/watch?v=9WNBuO-PRSo
    by: "KStars"
    minutes: 17
    year: 2016
alternatives: [stellarium, cartes-du-ciel]
works_with: [ekos, indi]
features:
  - name: "Ekos"
    about: "Runs the camera, mount and focuser through the night"
    tool: ekos
  - name: "FITS Viewer"
    about: "Opens and measures your frames"
    url: https://kstars-docs.kde.org/en/user_manual/fitsviewer.html
  - name: "Observation Planner"
    about: "Collects targets and shows when they are up"
    url: https://kstars-docs.kde.org/en/user_manual/tools.html
  - name: "Imaging Planner"
    about: "Sorts targets by how many hours you can image them"
    url: https://kstars-docs.kde.org/en/user_manual/tools.html
  - name: "What's up Tonight"
    about: "Lists what is above the horizon this evening"
    url: https://kstars-docs.kde.org/en/user_manual/tools.html
verified: 2026-12-29
---

KStars is the planetarium from the KDE project. It plans observing sessions and shows the sky for any date and place. The capture suite [Ekos](/ekos/) is part of the same program, so you can go from choosing a target to imaging it without switching apps.

## Install

- **Windows 10 and later:** the 64-bit installer from the [Windows page](https://kstars.kde.org/download/windows/).
- **macOS:** one installer for Apple chips (macOS 11 and later) and one for Intel (10.15 and later). "About This Mac" tells you which chip you have.
- **Linux:** the Flatpak `org.kde.kstars` from Flathub. A new stable version comes about every two months. The [Linux page](https://kstars.kde.org/download/linux/) also has a nightly version, which may be unstable. Both can be installed side by side.

## Start here

1. The Setup Wizard opens the first time. Choose your city on its second page.
2. On the last page, press Download Extra Data to add more catalogs and pictures.
3. Move the map with the mouse or the arrow keys, and zoom with the wheel.
4. Press Ctrl+F and type the name of an object. The map centers it and follows it.
5. Right-click an object to see more actions, such as Center & Track.
6. Open the Observation Planner to collect targets for the night.
7. With a telescope connected, the telescope toolbar has a button that slews to the object in the center.

## Common problems

### The map keeps moving

It follows the object you centered. Drag the map or press Stop Tracking.

### I only see the ground

The object is below the horizon. Choose another time or object, or hide the ground with the Ground button.

### An object is not found

KStars can ask online databases for names it does not know. Turn this on in Settings, Configure KStars, Catalogs. Then check the spelling.

### The telescope is not connected to the serial or USB port

Check that the mount is on and the cable works. Make sure that your user may use the port and that the right port is set in the INDI Control Panel.

### The telescope marker is in the wrong place

Center a known star in the telescope and sync on it. Then check the time, the time zone and the place in KStars and in the mount.

Parts of the [handbook](https://kstars-docs.kde.org/) are older than the program, so some menus may look different.
