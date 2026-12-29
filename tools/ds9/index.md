---
name: "SAOImage DS9"
summary: "FITS viewer used by professional astronomers."
category: organize
group: library
platforms: [windows, macos, linux]
pricing: free
open_source: true
license: "GPL-3.0"
status: active
links:
  website: https://sites.google.com/cfa.harvard.edu/saoimageds9
  download: https://sites.google.com/cfa.harvard.edu/saoimageds9/download
  docs: https://sites.google.com/cfa.harvard.edu/saoimageds9/documentation
  source: https://github.com/SAOImageDS9/SAOImageDS9
repo: github:SAOImageDS9/SAOImageDS9
videos:
  - title: "SAOImage DS9 introductory tutorial"
    url: https://www.youtube.com/watch?v=XGrfwf_Ojv8
    by: "4ciaodemos"
    minutes: 58
    year: 2026
  - title: "The basics of DS9, part 1"
    url: https://www.youtube.com/watch?v=C8QBwrKbEtc
    by: "Luisa Rebull"
    minutes: 11
    year: 2013
  - title: "Three-color images from FITS files"
    url: https://www.youtube.com/watch?v=G77RcsAfMGM
    by: "Jimmy Newland"
    minutes: 10
    year: 2018
verified: 2026-12-29
---

DS9 opens FITS images and tables, draws regions, overlays catalogs and compares frames side by side. It is funded by the Chandra X-ray Center and is built for analysis. It does not stack or edit your pictures.

For amateurs it is a good way to look into a FITS file: the real pixel values, the header, and the position on the sky.

## Install

All versions are on the [download page](https://sites.google.com/cfa.harvard.edu/saoimageds9/download).

- **Windows:** the 64-bit installer.
- **macOS 12 and later:** take the Aqua version and drag it into Applications. If macOS says that the app is damaged, run this in the Terminal:

```
xattr -c /Applications/SAOImageDS9.app
```

- **Linux:** packages for the common systems, or the Flatpak. The program is one file and needs no installation.

## Start here

1. Open a file with File, Open.
2. If the picture is almost black, choose Scale, ZScale. This is the quickest way to see faint detail.
3. Hold the right mouse button and drag to change brightness and contrast.
4. Move the mouse over the picture. The panel at the top shows the pixel value and the coordinates.
5. Choose File, Header to read the data that the camera program wrote into the file.

To compare two pictures of the same place:

1. Choose Frame, New Frame and open the second file.
2. Choose Frame, Match Frames, WCS. Both now show the same piece of sky. This needs solved pictures.
3. Choose Frame, Blink Frames to switch between them, or Tile Frames to see them side by side.

## Common problems

### The picture is black or white

A few very bright pixels set the range. Choose ZScale, or a percentage such as 99.5 in the Scale menu.

### The picture is all white, but the color bar looks normal

The header gives a wrong area for the image. Turn off DATASEC in the Scale menu.

### Catalogs or image servers do not work

DS9 needs a temporary folder where it may write. Set one in the preferences.

### I want one part of a file with several images

Write its number after the name, such as `m31.fits[2]`. On Windows, first change the file dialog in Edit, Preferences, General, because the normal one does not accept this.

The [documentation](https://sites.google.com/cfa.harvard.edu/saoimageds9/documentation) has a reference manual and more videos. Some of its pages are old, and menus may have moved.
