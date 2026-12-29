---
name: "Nixta"
summary: "Solves large full-resolution frames without downsampling."
category: solve
group: plate-solvers
platforms: [windows]
pricing: free
status: active
tags: [deep-sky]
links:
  website: https://artfrom.space/nixta/
  download: https://artfrom.space/nixta/
  docs: https://artfrom.space/nixta/
alternatives: [astap, astrometry-net]
works_with: [nina, sgpro, apt]
verified: 2026-12-29
---

Nixta is a plate solver that takes the place of [ASTAP](/astap/): it accepts the same command-line options and writes the same result files. Point N.I.N.A., SGPro or APT at it instead. It works offline with star catalogs built from Gaia data.

It is made for large files. It solves full-resolution frames without making them smaller first.

Nixta is made by the author of this site.

## Install

You need 64-bit Windows 10 or 11 and a processor with AVX2. That is Intel from about 2013 and AMD from about 2015. Small computers with an N100 processor are fine too.

1. Download the installer from the [Nixta page](https://artfrom.space/nixta/). It needs no administrator rights.
2. Windows may warn you, because the program is not signed. Choose More info, then Run anyway.
3. At the end your browser opens the Nixta page on your own computer.
4. Pick a star catalog there. One click downloads and installs it.

## Start here

In [N.I.N.A.](/nina/):

1. Open Options, Plate Solving.
2. Choose ASTAP as the plate solver.
3. Set its path to `%LOCALAPPDATA%\Programs\Nixta\nixta.exe`.
4. Solve a frame as usual.

In [SGPro](/sgpro/) and [APT](/apt/), enter the same path where the program asks for ASTAP.

To see earlier solves, open Nixta from the Start menu.

## Which catalog

Dense catalogs are for narrow fields, light ones for wide fields. The Nixta page shows the smallest field of view for each. You can install several side by side.

## Common problems

### A picture is not solved

Check that the catalog fits your field of view. Then check the focal length and the pixel size in your capture program.

### Solving is slow

Nixta is fast when it gets a position and a scale, and capture programs send both. Without them it is slower than ASTAP at the moment.

### I cannot open the Nixta page from another computer

It answers only on the computer where it runs, at `http://127.0.0.1:8966`. This is on purpose.

### Another program already uses that port

Start Nixta with `nixta serve --port` and a different number.

### I do not want it to start with Windows

Turn it off in the Task Manager, on the Startup tab.
