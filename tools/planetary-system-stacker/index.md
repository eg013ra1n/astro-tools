---
name: "Planetary System Stacker"
summary: "Planetary stacker with alignment point tracking."
category: stack
group: planetary
platforms: [windows, macos, linux]
pricing: free
open_source: true
license: "GPL-3.0"
status: active
tags: [planetary]
links:
  website: https://github.com/Rolf-Hempel/PlanetarySystemStacker
  download: https://github.com/Rolf-Hempel/PlanetarySystemStacker/releases
  docs: https://github.com/Rolf-Hempel/PlanetarySystemStacker/blob/master/Documentation/PlanetarySystemStacker_User-Guide.pdf
  source: https://github.com/Rolf-Hempel/PlanetarySystemStacker
  forum: https://github.com/Rolf-Hempel/PlanetarySystemStacker/issues
repo: github:Rolf-Hempel/PlanetarySystemStacker
videos:
  - title: "The Moon with Planetary System Stacker and darktable"
    url: https://www.youtube.com/watch?v=NjetHlQS38I
    by: "Rob Tilsley"
    minutes: 15
    year: 2021
alternatives: [autostakkert, registax]
verified: 2026-12-29
---

Planetary System Stacker makes one sharp image from a video of the Moon, the Sun or a planet. It does the same job as [AutoStakkert!](/autostakkert/), but it is open source and also runs on Linux and macOS. After stacking you can sharpen the result in the same program.

## Install

- **Windows:** the installer from the [releases page](https://github.com/Rolf-Hempel/PlanetarySystemStacker/releases) has everything in it. Remove an older version first.
- **Linux and macOS:** install it with Python, as shown below. Use Python 3.10, because newer versions cause errors.

```
python3.10 -m venv pss
source pss/bin/activate
pip3 install planetary-system-stacker
PlanetarySystemStacker
```

The first two lines make a separate folder for the program, so that it does not get in the way of other Python programs. The guide recommends at least 16 GB of memory. With less it still works, but more slowly.

The author has no Mac and cannot help with problems there.

## Start here

1. Start the program. The first time, a window with the settings opens. You can keep the standard values.
2. Hold the mouse over the name of a setting to read what it does.
3. Choose File, Open and add a video, or a folder with single pictures.
4. Leave Automatic off for the first job and press Start / Continue. The program now stops at each step and shows you what it does.
5. When you are happy with the settings, turn Automatic on. The other jobs then run by themselves.

A single picture can be added too. The program then only sharpens it.

## Common problems

### The installation stops with "pkgutil.ImpImporter"

Your Python is too new. Version 3.12 no longer has a part that the installation needs. Use 3.10.

### "Failed building wheel for numpy"

This happens with Python 3.11. Use 3.10 here as well.

### "module compiled against API version"

Another version of numpy on your computer gets in the way. Install the program in its own environment, as shown above.

### "Too little RAM for this job" on a Mac

The program can misread the free memory. Set the value yourself in the Workflow tab of the settings, under Maximum RAM.

### It does not run on a server without a screen

The command-line version also needs a display.

The [user guide](https://github.com/Rolf-Hempel/PlanetarySystemStacker/blob/master/Documentation/PlanetarySystemStacker_User-Guide.pdf) explains every setting. Its advice on Python versions is old.
