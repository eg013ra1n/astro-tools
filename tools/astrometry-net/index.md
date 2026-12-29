---
name: "Astrometry.net"
summary: "Blind plate solving, online or on your own machine."
category: solve
group: plate-solvers
platforms: [web, linux, macos]
pricing: free
open_source: true
license: "GPL-3.0-or-later"
status: active
links:
  website: https://astrometry.net
  download: https://astrometry.net/use.html
  docs: https://astrometrynet.readthedocs.io/en/latest/
  source: https://github.com/dstndstn/astrometry.net
repo: github:dstndstn/astrometry.net
videos:
  - title: "Identify stars in a photo"
    url: https://www.youtube.com/watch?v=AInFVWIOVx0
    by: "Mick West"
    minutes: 23
    year: 2021
  - title: "Find your target in the field with Astrometry.net"
    url: https://www.youtube.com/watch?v=RcOHqyEVADc
    by: "Astro Venture"
    minutes: 7
    year: 2022
alternatives: [astap, nixta]
verified: 2026-12-29
---

Astrometry.net works out where any sky image points without a hint. This is called blind plate solving. You get the coordinates of the center, the scale and a list of the objects in the picture.

There are two ways to use it:

- **On the web:** upload a picture to the [web service](https://nova.astrometry.net). You install nothing. This is the easy way for a single picture.
- **On your computer:** install the program and its star index. It then works offline, and capture programs such as [Ekos](/ekos/) can use it.

## Install

- **Debian and Ubuntu:** `sudo apt install astrometry.net`
- **macOS:** `brew install astrometry-net`
- **Windows:** there is no Windows version. It should work in WSL, the Linux system inside Windows. [ASTAP](/astap/) is easier there.
- **Docker:** the image `astrometrynet/solver` has the program ready to run.

The program also needs index files, which are maps of star patterns. Each file fits one range of sizes on the sky. Take the ones with patterns between a tenth of your picture and the whole picture. For a picture 1 degree wide these are files 4203 to 4209. The [documentation](https://astrometrynet.readthedocs.io/en/latest/readme.html) has the full table.

## Start here

1. Put the index files into the `data` folder of the installation.
2. Open a terminal in the folder with your picture.
3. Run `solve-field --scale-low 1 picture.jpg`. The number is the smallest width in degrees that you expect.
4. Look for a new file that ends in `.solved`. It means that the solver found the place.
5. Run `wcsinfo picture.wcs` to read the center and the scale.

## Common problems

### No solution for a good picture

The index files do not match the size of your picture. Get the ones for your field of view.

### It takes very long

Tell the program the scale with `--scale-low` and `--scale-high`, so that it can skip files. For large pictures add `--downsample 2` or `--downsample 4`.

### A picture of the whole sky is not solved

The solver expects a flat picture. Cut out a small part near the middle and try that.

### "No module named numpy"

Install the numpy package for Python.

### The web service does not answer

It is sometimes down. Try later, or solve the picture on your computer.
