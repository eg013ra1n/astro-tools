---
name: "Aladin Lite"
summary: "Browse professional sky surveys in the browser."
category: plan
group: framing
platforms: [web]
pricing: free
open_source: true
license: "LGPL-3.0-or-later"
status: active
links:
  website: https://aladin.cds.unistra.fr/AladinLite/
  docs: https://cds-astro.github.io/aladin-lite/
  source: https://github.com/cds-astro/aladin-lite
repo: github:cds-astro/aladin-lite
alternatives: [telescopius]
verified: 2026-12-29
---

Aladin Lite is the web viewer of the Strasbourg astronomical data center. It shows sky surveys in many wavelengths, so you can see how faint dust or hydrogen spreads around a target before you image it.

There is nothing to install and no account. Open the [viewer](https://aladin.cds.unistra.fr/AladinLite/) in a current browser. For heavier work, such as measuring and processing survey pictures, the same center offers the desktop program [Aladin](https://aladin.cds.unistra.fr/).

## Start here

1. Click the coordinates at the top left, type a target such as `M42` and press Enter.
2. Zoom with the mouse wheel. The numbers at the bottom left show the size of the view in degrees. Zoom until they match your camera, and you see what it would see.
3. Choose another survey in the list at the bottom. DSS2 is visible light, 2MASS and AllWISE are infrared, GALEX is ultraviolet.
4. For more than a thousand other surveys, open the layers button at the top left. Click the plus next to Surveys and then Browse HiPS, which is the name of the survey format. The folder "Gas-lines" has the hydrogen pictures.
5. To name the objects in the view, tick SIMBAD in the Catalogs panel on the right.
6. Click the share button on the left. "Get view URL" copies a link to exactly this view, and "Take a snapshot" saves a picture.

## Common problems

### The view stays black

Aladin Lite draws with WebGL2. Use a current browser and turn on hardware acceleration in its settings.

### A survey has a hole at my target

Many surveys cover only a part of the sky. Go back to DSS2, which covers all of it.

### My own list of objects does not load

"Add catalogue" takes CSV and VOTable files. The coordinates must be in degrees, and you have to choose the columns for right ascension and declination.

### The search for a catalog shows nothing

Type at least two letters.

## Put it on your own site

You can show the viewer on your own web page with a few lines of code. The [project page](https://github.com/cds-astro/aladin-lite) has an example. The authors ask you to keep the Aladin logo and its link, and to use a fixed version, not the newest beta.
