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
        about: "Shows quasars brighter than magnitude 18"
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
verified: 2026-12-27
---

Stellarium shows the sky as you would see it with your eyes, binoculars or a small telescope, for any place and date. Use it to learn the sky, check when a target clears the trees, and preview how it fits your field of view.

## Good to know

- The Oculars plugin draws the frame of your camera and telescope over the sky.
- The telescope control plugin can point a connected mount.
