# Add or correct a tool

1. Create a folder in `tools/`. Its name becomes the address of the page, so keep it short: `tools/siril/` becomes `/siril/`.
2. Put an `index.md` in it. Copy the example below or a similar tool.
3. Open a pull request. A check tells you if a field is missing or misspelled.

You never place stars by hand: the map arranges them from `category` and `group`.

```yaml
---
name: "Siril"
summary: "Calibration, stacking and processing in one program."  # up to 90 characters
category: stack                # from categories.yml
group: deep-sky                # a constellation of that category
also: [process]                # optional: other categories to list it in
platforms: [windows, macos, linux]   # also: web, ios, android
pricing: free                  # free, freemium or paid
price_note: "30-day trial"     # optional
open_source: true              # leave out if it is not
license: "GPL-3.0"
status: active                 # active, dormant or discontinued
tags: [deep-sky]               # from tags.yml
links:
  website: https://siril.org   # the only required link
  download: https://siril.org/download/
  docs: https://siril.readthedocs.io
  source: https://gitlab.com/free-astro/siril
repo: gitlab:free-astro/siril  # github:owner/name or gitlab:owner/name, shows the latest version
videos:
  - title: "Siril 1.4 beginner tutorial: from raw to finished"
    url: https://www.youtube.com/watch?v=KMED8_sWu5c
    by: "Deep Space Astro"     # optional, like the next two
    minutes: 31
    year: 2025
alternatives: [deepskystacker] # folder names of other tools
works_with: [graxpert]
verified: 2026-12-27           # the day you checked the facts on the official site
---

A few sentences: what it does and who it suits.

## Install

## Start here

## Common problems
```

Pictures and a forum link are optional. Put the files in the same folder and add:

```yaml
links:
  forum: https://discuss.pixls.us/siril
logo: ./logo.png
screenshots:
  - src: ./main-window.png
    alt: "Siril with a stacked image open"
```

## Functions and plug-ins

Large programs are made of parts, and people often look for the part: polar alignment, a flat wizard, a plugin.

`features` lists what the program does by itself. The list appears on its page, and the search finds it.

```yaml
features:
  - name: "Flat Wizard"        # up to 40 characters, as the program calls it
    about: "Finds the exposure time for flat frames"   # up to 90 characters
    url: https://nighttime-imaging.eu/docs/master/site/tabs/flatwizard.html   # optional: its own page
```

`modules` lists what plugs into the program: plugins, scripts and extensions. They are drawn on the map. A planet is a category, and its moons are the plug-ins:

```yaml
modules:
  - name: "Polar alignment"    # the category
    about: "Aligns the mount with the pole"
    modules:
      - name: "Three Point Polar Alignment"
        about: "Works almost anywhere in the sky, no view of the pole needed"
        kind: add-on           # add-on is installed separately, built-in ships with the program
        url: https://github.com/isbeorn/nina.plugin.polaralignment
      - name: "GraXpert"
        about: "Runs GraXpert on the open picture"
        kind: add-on
        tool: graxpert         # optional: it has its own folder in tools/
```

A program with only a few plug-ins needs no categories: give each one a `kind`, and it is a planet without moons.

Choose what people look for by name, and skip menus and settings. Name a category after the job, not after the author. Keep a program at 3 to 16 planets and a category at 3 to 10 moons where you can. A name may appear only once in a program. Leave both lists out for a program that does one thing.

## Rules

- Write plain Markdown. HTML in a tool file fails the check.
- Link only to the author's own site or repository. Never add installers to this repository.
- Do not guess. Leave out `pricing` or `license` if the official site does not state it, and leave out `verified` until you have checked the facts.
- Do not write the version by hand. Set `repo` and it updates daily.
- Do not delete software that is no longer developed. Set `status: discontinued` and name a replacement in `alternatives`.
- Use logos and screenshots only if their license or author allows it.
- Your text is published under [CC BY 4.0](tools/LICENSE) and your code under the [MIT license](LICENSE). Send only what you wrote yourself.

## A new category

Add it to `categories.yml` with a `galaxy` of its own; the comments at the top of the file explain the fields. Then run `npm run galaxies` in `site/` and commit the pictures it writes to `site/src/assets/galaxies/`. The build tells you if a picture is missing or out of date. A category must not have the same id as a tool, because both are addresses on the site: `/capture/`, `/nina/`.
