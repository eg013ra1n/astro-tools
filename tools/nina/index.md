---
name: "N.I.N.A."
summary: "Imaging suite with a sequencer for full nights of capture."
category: capture
group: deep-sky
platforms: [windows]
pricing: free
open_source: true
license: "MPL-2.0"
status: active
tags: [deep-sky, automation]
links:
  website: https://nighttime-imaging.eu
  download: https://nighttime-imaging.eu/download/
  docs: https://nighttime-imaging.eu/docs/master/site/
  source: https://github.com/isbeorn/nina
repo: github:isbeorn/nina
videos:
  - title: "Become a N.I.N.A. master, part 1"
    url: https://www.youtube.com/watch?v=3FMqeQ-HYRo
    by: "Cuiv, The Lazy Geek"
    minutes: 73
    year: 2025
  - title: "The Advanced Sequencer, part 2 of the same guide"
    url: https://www.youtube.com/watch?v=YSyV9gjv7Kg
    by: "Cuiv, The Lazy Geek"
    minutes: 77
    year: 2025
  - title: "As easy as 1-2-3: setup and basic workflow"
    url: https://www.youtube.com/watch?v=mTe7ki5kqvA
    by: "View into Space"
    minutes: 29
    year: 2023
alternatives: [ekos, apt, sgpro, voyager]
works_with: [phd2, astap, nixta, ascom]
features:
  - name: "Equipment"
    about: "Connects the camera, mount, focuser and the rest"
    url: https://nighttime-imaging.eu/docs/master/site/tabs/equipment/equipment.html
  - name: "Sky Atlas"
    about: "Finds targets that are up tonight"
    url: https://nighttime-imaging.eu/docs/master/site/tabs/skyatlas.html
  - name: "Framing Assistant"
    about: "Shows your field of view on a sky survey"
    url: https://nighttime-imaging.eu/docs/master/site/tabs/framing.html
  - name: "Imaging"
    about: "Live view of the session: frames, guiding, focus"
    url: https://nighttime-imaging.eu/docs/master/site/tabs/imaging.html
  - name: "Flat Wizard"
    about: "Finds the exposure time for flat frames"
    url: https://nighttime-imaging.eu/docs/master/site/tabs/flatwizard.html
  - name: "Advanced Sequencer"
    about: "Runs the night by conditions and triggers"
    url: https://nighttime-imaging.eu/docs/master/site/sequencer/advanced/advanced.html
modules:
  - name: "Polar alignment"
    about: "Aligns the mount with the pole"
    modules:
      - name: "Three Point Polar Alignment"
        about: "Works almost anywhere in the sky, no view of the pole needed"
        kind: add-on
        url: https://github.com/isbeorn/nina.plugin.polaralignment
      - name: "2-Point Polar Alignment"
        about: "Fast: the home position and one turn of 90 degrees"
        kind: add-on
        url: https://github.com/nirzons/TwoPointPolarAlignment
      - name: "Polar Align Live"
        about: "Live view with a bullseye, also on a phone or tablet"
        kind: add-on
        url: https://github.com/gmilleok0612/SmartPolarAlign
  - name: "Focus and optics"
    about: "Autofocus, tilt and collimation"
    modules:
      - name: "Hocus Focus"
        about: "Better star detection, autofocus and tilt correction"
        kind: add-on
        url: https://ghilios.github.io/hocus-focus/
      - name: "Lens AF"
        about: "Autofocus with a Canon or Nikon camera lens"
        kind: add-on
        url: https://github.com/christian-photo/Camera-Lens-AF
      - name: "BahtiFocus"
        about: "Reads the focus from a Bahtinov mask"
        kind: add-on
        url: https://github.com/CanardConfit/BahtiFocus
      - name: "Manual Focuser"
        about: "Live star size for focusing by hand"
        kind: add-on
        url: https://github.com/squallseo/Nina.Manualfocuser
      - name: "RGB HFR Analyzer"
        about: "Shows how sharp each color channel is"
        kind: add-on
        url: https://github.com/ToniEjido/RGB-HFR-Analyzer
      - name: "Filter Offset Calculator"
        about: "Measures how far the focus moves between filters"
        kind: add-on
      - name: "Autofocus Report Analysis"
        about: "Finds the temperature slope in your autofocus logs"
        kind: add-on
        url: https://github.com/isbeorn/nina.plugin.autofocusanalysis
      - name: "Collimation Helper for SkyWave"
        about: "Takes defocused star frames for SkyWave collimation"
        kind: add-on
        url: https://github.com/joergs-git/Skywave-Collimation-helper-for-NINA
      - name: "ASG Electronically Assisted Tilt"
        about: "Drives the ASG Astronomy tilt corrector"
        kind: add-on
        url: https://github.com/Josh-Jones-76/ASG.EAT.Plugin
  - name: "Targets and planning"
    about: "What to image tonight, and for how long"
    modules:
      - name: "Target Scheduler"
        about: "Picks the next target by itself through the night"
        kind: add-on
        url: https://tcpalmer.github.io/nina-scheduler/
      - name: "Tonight's Best"
        about: "Ranks the best deep-sky targets for your equipment"
        kind: add-on
        url: https://github.com/CCDASTRO/TonightsBest-NINA
      - name: "Orbitals"
        about: "Follows comets, asteroids, planets, the Moon and the Sun"
        kind: add-on
        url: https://github.com/ghilios/NINA.Joko.Plugin.Orbitals
      - name: "Perihelion"
        about: "Tracks comets and asteroids from the Imaging tab"
        kind: add-on
        url: https://github.com/OryxAstro/perihelion
      - name: "NEOCP Helper"
        about: "Builds sequences for newly found near-Earth objects"
        kind: add-on
        url: https://github.com/rbarbera/NINA.RBarbera.Plugin.NEOCPHelper
      - name: "ExoPlanets"
        about: "Finds exoplanet transits and variable stars to observe"
        kind: add-on
        url: https://github.com/NickHardy/ExoPlanets
      - name: "Target Planning"
        about: "Helps to plan future sessions"
        kind: add-on
        url: https://github.com/tcpalmer/nina.plugin.targetplanning
      - name: "Smart Filters"
        about: "Works out how many exposures each filter needs"
        kind: add-on
        url: https://github.com/latelierastro/Smart-Filters
      - name: "Exposure Calculator"
        about: "Recommends an exposure time from read noise and sky glow"
        kind: add-on
        url: https://github.com/isbeorn/nina.plugin.exposurecalculator
      - name: "Moon Angle"
        about: "Skips targets that are too close to the Moon"
        kind: add-on
        url: https://github.com/daleghent/nina-moon-angle
  - name: "Sequencing"
    about: "New instructions for the Advanced Sequencer"
    modules:
      - name: "Sequencer+"
        about: "Adds variables, conditions and reusable functions"
        kind: add-on
        url: https://github.com/palmito9/Nina.SequencerPlus
      - name: "Orbuculum"
        about: "Looks ahead to the next target and reacts to it"
        kind: add-on
        url: https://github.com/isbeorn/nina.plugin.orbuculum
      - name: "DynamicSequencer"
        about: "Chooses targets while the sequence runs"
        kind: add-on
        url: https://github.com/DanielHeEGG/DynamicSequencer
      - name: "Synchronization"
        about: "Keeps several cameras on one mount in step"
        kind: add-on
        url: https://github.com/isbeorn/nina.plugin.synchronization
      - name: "Device Actions and Commands"
        about: "Sends special commands to ASCOM drivers"
        kind: add-on
        url: https://github.com/daleghent/nina-device-commands-actions
      - name: "Python Scripting"
        about: "Runs Python scripts inside N.I.N.A."
        kind: add-on
        url: https://github.com/isbeorn/nina.plugin.python
      - name: "Inject Autofocus"
        about: "Adds an autofocus run by hand when you want one"
        kind: add-on
        url: https://github.com/charleshagen/InjectAutofocus
      - name: "Shutdown PC"
        about: "Closes N.I.N.A. or the computer at the end"
        kind: add-on
        url: https://github.com/daleghent/nina-shutdown-pc
  - name: "Flats and calibration"
    about: "Flats, darks and bias without babysitting"
    modules:
      - name: "Smart Calibration Frames"
        about: "Automates flats, flat darks, bias and darks per filter"
        kind: add-on
        url: https://github.com/gmilleok0612/SmartCalFrames
      - name: "SkyFlats"
        about: "Sky flats guided by a sky quality meter"
        kind: add-on
        url: https://github.com/photon1503/SkyFlats
      - name: "Multi-Filter Sky Flats"
        about: "Takes twilight flats for a list of filters in order"
        kind: add-on
        url: https://github.com/jewzaam-labs/nina-multi-filter-sky-flats
      - name: "Flat Epoch"
        about: "Takes just the flats that match your saved lights"
        kind: add-on
        url: https://github.com/GrahamHollis/NINA-Plugin-Flat-Epoch
      - name: "FasterFlats"
        about: "Turns off autostretch while flats are taken"
        kind: add-on
        url: https://github.com/naixx/FasterFlats
  - name: "Stacking and quality"
    about: "Watches frames as they come in"
    modules:
      - name: "Livestack"
        about: "Stacks the frames while the session runs"
        kind: add-on
        url: https://github.com/isbeorn/nina.plugin.livestack
      - name: "PixInsight Tools"
        about: "Live stacking with PixInsight"
        kind: add-on
        url: https://github.com/isbeorn/nina.plugin.pixinsighttools
      - name: "QualitySessionMeter"
        about: "Checks every frame and counts the good ones"
        kind: add-on
        url: https://github.com/astropuzzo/QualitySessionMeter
      - name: "Star Sentinel"
        about: "Stops the sequence when the star count drops"
        kind: add-on
        url: https://github.com/michelegz/nina.plugin.starsentinel
      - name: "Solve Every Light"
        about: "Plate solves each light and writes the result into it"
        kind: add-on
        url: https://github.com/astroalex80/NINA.Plugin.SolveEveryLight
      - name: "Session Metadata"
        about: "Saves extra details about the session"
        kind: add-on
        url: https://github.com/tcpalmer/nina.plugin.sessionmetadata
      - name: "NINA.Luckyimaging"
        about: "Takes short frames for lucky imaging"
        kind: add-on
        url: https://github.com/NickHardy/LuckyImaging
  - name: "Mounts and guiding"
    about: "Tools for certain mounts, and for PHD2"
    modules:
      - name: "10 Micron Tools"
        about: "Builds pointing models for 10 Micron mounts"
        kind: add-on
        url: https://github.com/ghilios/NINA.Joko.Plugin.TenMicron
      - name: "Astro-Physics Tools"
        about: "Works with Astro-Physics mounts and APCC Pro"
        kind: add-on
        url: https://github.com/daleghent/nina-astro-physics-tools
      - name: "ASA Tools"
        about: "Builds pointing models for ASA mounts"
        kind: add-on
        url: https://github.com/photon1503/NINA.Photon.Plugin.ASA
      - name: "PlaneWave Tools"
        about: "Manages PlaneWave telescope systems"
        kind: add-on
        url: https://github.com/daleghent/nina-planewave-tools
      - name: "OnStepX Tools"
        about: "Sets up OnStepX mounts and builds pointing models"
        kind: add-on
        url: https://github.com/MichelMoriniaux/NINA.Plugin.OnStepXTools
      - name: "Point3D"
        about: "Shows a model of how the telescope points"
        kind: add-on
        url: https://github.com/FlyingKiwis/Nina.Point3D
      - name: "Scope Control"
        about: "Moves the mount from the Imaging tab"
        kind: add-on
        url: https://github.com/isbeorn/nina.plugin.scopecontrol
      - name: "Phd2 Tools"
        about: "More control over PHD2"
        kind: add-on
        url: https://github.com/isbeorn/nina.plugin.phd2tools
      - name: "Dither Statistics"
        about: "Shows how well dithering works"
        kind: add-on
        url: https://github.com/Thierrytsch/NINA-DitherStatistics
      - name: "GuidingAnalyzer"
        about: "Analyzes PHD2 guiding logs"
        kind: add-on
        url: https://github.com/jphf007/GuidingAnalyzer
  - name: "Cameras and power"
    about: "Cameras, plugs and switches without an ASCOM driver"
    modules:
      - name: "Sony Camera Plugin"
        about: "Sony cameras and their lenses"
        kind: add-on
        url: https://github.com/dougforpres/NINASonyCameraPlugin
      - name: "Nikon Ekrynox SDK"
        about: "Nikon cameras over a direct connection"
        kind: add-on
        url: https://github.com/Ekrynox/Nikon-Ekrynox-SDK-for-NINA
      - name: "OM System Camera"
        about: "OM System and Olympus cameras and lenses"
        kind: add-on
        url: https://github.com/aglotero/NINA.Plugin.OMCamera
      - name: "LumixCamera"
        about: "Lumix cameras over USB"
        kind: add-on
        url: https://github.com/totoantibes/NinaLumixPlugin
      - name: "Pentax Camera and Focuser Driver"
        about: "Pentax cameras such as K-1, KP and K-70"
        kind: add-on
        url: https://github.com/richromano/NINAPextaxDriver
      - name: "Smart Plug Control"
        about: "Switches TP-Link Kasa and Tapo plugs"
        kind: add-on
        url: https://github.com/crepusculum-space/nina.plugin.smartplugcontrol
      - name: "Home Assistant"
        about: "Uses Home Assistant devices as switches"
        kind: add-on
        url: https://github.com/caelo-works/nina.plugin.homeassistant
  - name: "Alerts and remote control"
    about: "Follow and run the session from elsewhere"
    modules:
      - name: "Touch 'N' Stars"
        about: "Controls N.I.N.A. from a phone or tablet"
        kind: add-on
        url: https://github.com/Touch-N-Stars/N.I.N.A-Plugin-for-Touch-N-Stars
      - name: "Ground Station"
        about: "Sends failures and messages to many services"
        kind: add-on
        url: https://daleghent.com/ground-station
      - name: "Discord Alert"
        about: "Sends alerts to Discord"
        kind: add-on
        url: https://github.com/FlyingKiwis/Nina.DiscordAlert
      - name: "Night Summary"
        about: "Sends a report when the sequence ends"
        kind: add-on
        url: https://github.com/vorticose/nina.plugin.nightsummary
      - name: "StarMessenger"
        about: "Sends session news to your phone or email"
        kind: add-on
        url: https://github.com/LowHouse78/StarMessenger/tree/main
      - name: "Web Session History Viewer"
        about: "Shows past and running sessions in a browser"
        kind: add-on
        url: https://github.com/tcpalmer/nina.plugin.web
      - name: "Advanced API"
        about: "Lets other programs control N.I.N.A."
        kind: add-on
        url: https://github.com/christian-photo/ninaAPI
  - name: "Weather and safety"
    about: "Clouds, horizons and obstacles"
    modules:
      - name: "Clear-O-Meter"
        about: "Starts and stops imaging by the clouds"
        kind: add-on
        url: https://github.com/palmito9/Nina.ClearOMeter
      - name: "AI Weather"
        about: "Watches the sky with an all-sky camera"
        kind: add-on
        url: https://github.com/michelebergo/nina.plugin.aiweather
      - name: "Horizon Creator"
        about: "Records your horizon with the telescope itself"
        kind: add-on
        url: https://github.com/christian-photo/HorizonCreator
      - name: "Horizon Studio"
        about: "Traces your horizon in daylight with a camera"
        kind: add-on
        url: https://github.com/nirzons/HorizonStudio
      - name: "Maximum Horizon"
        about: "Avoids targets hidden by things overhead"
        kind: add-on
        url: https://github.com/astro-roro/Maximum-Horizon
verified: 2026-12-27
---

N.I.N.A. stands for Nighttime Imaging 'N' Astronomy. It runs the camera, mount, focuser, filter wheel and rotator, and its Advanced Sequencer can carry a whole night without supervision. Plugins extend it further.

## Install

You need 64-bit Windows 10 or later, 3 GB of memory and 500 MB of disk space. With the pictures for the Sky Atlas it takes 3 GB of disk space.

1. Install the [ASCOM Platform](https://ascom-standards.org) and the drivers of your camera, mount and focuser.
2. Take the installer under "Releases" on the [download page](https://nighttime-imaging.eu/download/). Betas and nightly builds are for testing.
3. Install a plate solver, such as ASTAP, so the mount can center targets. For guiding, add PHD2.

N.I.N.A. talks to many cameras directly. Where it does, the manual prefers that to the ASCOM driver.

## Start here

1. On the Equipment tab, choose your camera and press Connect. Do the same for the mount and the other devices.
2. Open Options, then Equipment, and check the pixel size of the camera. DSLRs and some drivers do not report it.
3. In Options, open Imaging and choose the folder for your pictures. FITS is a good format to keep.
4. On the Imaging tab, turn on Star Analysis and take a test picture. Focus until the HFR value is as low as it gets: smaller stars mean better focus.
5. In the sequencer, create a target. Enter the number of pictures, their length and type, turn on "Slew to Target" and press Start Sequence.

The [quick start](https://nighttime-imaging.eu/docs/master/site/quickstart/equipment.html) shows each step with pictures.

## Common problems

### The camera is not in the list

Press the refresh button next to the list. If the camera is still missing, install its driver and refresh again.

### A driver stopped working after an update to version 3

Version 3 runs on .NET 8, and some older ASCOM drivers fail there. The 64-bit program also cannot reach drivers that exist only in 32-bit form. Choose the ASCOM Device Hub in the device list and let it run the driver. The manual has [the steps](https://nighttime-imaging.eu/docs/master/site/troubleshooting/ascom_connection_issues.html).

### The window is blank over a remote connection

Without a connected display, Windows does not draw accelerated graphics. Turn off Options > General > Advanced > Hardware Acceleration and restart N.I.N.A.

### Icons disappear or windows are drawn wrong

An audio service called Nahimic causes this on some computers. Open `services.msc` and stop "Nahimic Service".

### The installation stops halfway

Antivirus software is the usual cause. The manual advises to switch it off for the installation. Turn it back on right after.

### N.I.N.A. crashes

Look for the log in `%LOCALAPPDATA%\NINA\Logs` and for the crash dump in `%LOCALAPPDATA%\NINA\CrashDump`. Add both when you ask for help.
