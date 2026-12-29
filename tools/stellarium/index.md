---
name: "Stellarium"
summary: "Planetarium with a realistic 3D sky."
category: plan
group: planetariums
platforms: [windows, macos, linux]
pricing: free
open_source: true
license: "GPL-2.0"
status: active
links:
  website: https://stellarium.org/
  download: https://github.com/Stellarium/stellarium/releases
  docs: https://stellarium.org/guide/
  source: https://github.com/Stellarium/stellarium
repo: github:Stellarium/stellarium
videos:
  - title: "Set your place, a date and your camera, and plan a night"
    url: https://www.youtube.com/watch?v=tKyja_iSuNM
    by: "Mike Shaw"
    minutes: 31
    year: 2022
  - title: "Sky surveys in Stellarium for astrophotography"
    url: https://www.youtube.com/watch?v=5ddQDw-COX4
    by: "Frosth Astrophotography"
    minutes: 37
    year: 2025
  - title: "Drive your telescope mount from Stellarium"
    url: https://www.youtube.com/watch?v=27e6YJ09gds
    by: "Amy Astro"
    minutes: 17
    year: 2021
alternatives: [cartes-du-ciel, kstars, skysafari]
modules:
  - name: "Observing"
    about: "Helps at the telescope"
    modules:
      - name: "Oculars"
        about: "Shows the view through your eyepiece or camera"
        kind: built-in
      - name: "Telescope Control"
        about: "Points a GoTo mount at the selected object"
        kind: built-in
      - name: "Observability Analysis"
        about: "Tells when an object can be seen through the year"
        kind: built-in
      - name: "Mosaic Camera"
        about: "Draws the sensors of a survey camera on the sky"
        kind: built-in
      - name: "Angle Measure"
        about: "Measures the angle between two points"
        kind: built-in
  - name: "Sky objects"
    about: "Adds more things to the sky"
    modules:
      - name: "Satellites"
        about: "Predicts where satellites pass"
        kind: built-in
      - name: "Exoplanets"
        about: "Marks the stars that have known planets"
        kind: built-in
      - name: "Solar System Editor"
        about: "Adds asteroids and comets from the Minor Planet Center"
        kind: built-in
      - name: "Meteor Showers"
        about: "Shows active meteor showers and their radiants"
        kind: built-in
      - name: "Bright Novae"
        about: "Shows bright novae of the Milky Way"
        kind: built-in
      - name: "Historical Supernovae"
        about: "Shows bright supernovae of the past"
        kind: built-in
      - name: "Quasars"
        about: "Shows quasars brighter than magnitude 16"
        kind: built-in
      - name: "Pulsars"
        about: "Shows where the pulsars are"
        kind: built-in
  - name: "Landscapes and calendars"
    about: "Places and times on Earth"
    modules:
      - name: "3D Sceneries"
        about: "Lets you walk through a landscape under the sky"
        kind: built-in
      - name: "ArchaeoLines"
        about: "Draws lines for the study of ancient sites"
        kind: built-in
      - name: "Calendars"
        about: "Shows the date in calendars of the world"
        kind: built-in
      - name: "Equation of Time"
        about: "Shows how far a sundial is off the clock"
        kind: built-in
  - name: "Network"
    about: "Connects Stellarium to other computers"
    modules:
      - name: "Remote Control"
        about: "Controls Stellarium from a web browser"
        kind: built-in
      - name: "Remote Sync"
        about: "Keeps several copies of Stellarium in step"
        kind: built-in
      - name: "Online Queries"
        about: "Looks up objects in online services"
        kind: built-in
verified: 2026-12-29
---

Stellarium shows the sky as you would see it with your eyes, binoculars or a small telescope, for any place and date. Use it to learn the sky, check when a target clears the trees, and preview how it fits your field of view.

The free desktop program is described here. Stellarium Mobile, the phone app, and Stellarium Web are separate products.

## Install

The graphics card must support at least OpenGL 2.1. The makers recommend OpenGL 3.3 and 4 GB of memory. Take the files from the [release page](https://github.com/Stellarium/stellarium/releases):

- **Windows 10 and later:** the installer with `qt6` in its name. There is one for normal PCs (`win64`) and one for ARM.
- **Windows 7 and 8:** the installer with `qt5` in its name.
- **macOS 12 and later:** the `qt6` file. Older Intel Macs need the `qt5` one.
- **Ubuntu:** add the repository `ppa:stellarium/stellarium-releases` and install `stellarium`.
- **Other Linux systems:** an AppImage, a Flatpak or a Snap.

If you remove an old version on Windows, answer No when it asks to delete your data. Otherwise your landscapes are gone.

## Start here

1. Press F6 and set your place: type your city or click the map. Tick "use as default".
2. Drag the sky with the mouse and zoom with the wheel.
3. Press L to let time run faster, J to slow it down, K for normal speed and 8 to come back to now.
4. Press F2 and open the Plugins tab. Choose Oculars, tick "Load at startup" and restart Stellarium.
5. Enter your telescope and camera in the Oculars settings. Stellarium then draws the frame of your camera over the sky.

The Telescope Control plugin is turned on the same way and points a connected mount.

## Common problems

### Stellarium starts with a graphics error on Windows

Start "Stellarium (ANGLE mode)" or "Stellarium (MESA mode)" from the Start menu. If one works, keep it. A newer graphics driver can help too.

### It is slow on an old computer

Start it with the option `--low-graphics`, which turns off the demanding effects.

### The sky is wrong for my place

Stellarium guesses the place from your internet address. Set it by hand with F6, tick "use as default" and turn off "Get location from Network".

### The settings of a plugin do not open

A plugin starts to work only after you restart Stellarium.

### Everything is tiny on a 4K screen

On Windows, start "Stellarium (200%)" from the Start menu.

### Can the mount hit the Sun?

Yes. Stellarium does not stop a telescope from pointing at the Sun. Never slew in daylight without a proper solar filter.

The [user guide](https://stellarium.org/guide/) describes every window and plugin.
