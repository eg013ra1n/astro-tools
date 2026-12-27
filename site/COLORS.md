# Colors

The atlas is the inside of a ship at night. Around it is black space; the panels are the same dark metal, one step lighter. Two things give light: calm warm-white text, and the heat of the black hole. Heat means one thing only: **you are here, this is chosen.** There is no light theme and no large light surface anywhere.

All values live in `src/styles/tokens.css`. The page, the map canvas, the dial and the shader of the hole read them from there. Nothing else in the code may contain a color value, and the build stops if it does.

## The colors

### Dark
| Token | Value | Job |
|---|---|---|
| `--space` | `#04060a` | The sky: page and map background, the halo around names on the map. |
| `--hull` | `#0b0f15` | Every surface you read on: header, reading panel, strip of new versions. |
| `--hull-raised` | `#171d27` | A row or button under the pointer; secondary buttons; code. |
| `--hull-pressed` | `#222a37` | The same while pressed. |
| `--seam` | `#262e3a` | Hairlines between rows and where hull meets space. Decoration; never the only sign of anything. |
| `--edge` | `#68748a` | Outlines that must be seen: the search line, secondary buttons, the status badge. |

Space and hull share one hue, so the panels read as plates of the ship and not as a page laid over a picture. Do not add a fifth dark, and do not tint a panel.

### Text
| Token | Value | Job |
|---|---|---|
| `--ink` | `#ece8e1` | What you read. Also links, which are always underlined. |
| `--ink-soft` | `#aaa69e` | Labels, notes, dates, placeholder. |
| `--ink-off` | `#858991` | Anything that does not pass the filters that are on. Still readable. |
| `--ink-on-light` | `#0b0f15` | Text on the main action. |

### The first action
| Token | Value | Job |
|---|---|---|
| `--action` | `#ece8e1` | Fill of the one main button on a page (Download). `--action-over` `#ffffff` under the pointer. |

It is the only light-filled thing on a surface, which is why it is found at once. One per page. Other buttons are `--hull-raised` with an `--edge` outline.

### Keyboard focus
`--focus` `#ffffff`, a 2px ring, with `--focus-gap` `#04060a` on both sides of it. The same on every control, so it shows on the hull, on the disc and on a light button.

### Heat: you are here, this is chosen
| Token | Value | Job |
|---|---|---|
| `--chosen` | `#ff8c33` | Lines: the bar beside a chosen row, the ring on the map, the search line while a search is active. |
| `--chosen-fill` | `#ffcc7a` | A chosen name: the pill on the dial, the arc on an orbit, a filter that is on, the chosen name on the map. |
| `--chosen-ink` | `#2a1002` | Text on that fill. |
| `--chosen-surface` | `#2b1709` | A chosen row. Dark on purpose: a whole row must never become a lamp. |
| `--chosen-glow` | `rgba(255,140,51,.7)` | Glow around the chosen pill on the dial. |

Fill only things the size of one name. Anything as large as a row gets `--chosen-surface`, the `--chosen` bar and its name in `--chosen-fill`.

### On the disc of the hole
`--disc-ink` `#fff3e4` names, `--disc-soft` `#f3c9a2` counts, `--disc-off` `#c9a184` filtered out, `--disc-halo` `#140500` the dark edge every name on the disc carries, `--disc-over` a pale veil under the pointer.

### The hole
The shader in `src/scripts/hole.ts` draws with a ramp from dark to white-hot. Its stops are tokens too: `--hole-ember` `#6b1204`, `--hole-flame` `#ff6614`, `--hole-glow` (the same value as `--chosen-fill`), `--hole-white` `#fffaed`. The rim of the dial is `--chosen`. So the interface's two heat colors are literally the light of the hole. Only the shader may use ember, flame and white.

### The map
`--map-ink` `#ffffff` names, `--map-soft` `#c5ccd4` the count under a galaxy, `--map-line` `#b9c6d0` orbits and lines between stars (always drawn faint), `--star-*` the stars, `--night-side` `#070a10` the dark side of planets and moons. Every name on the map is drawn with a `--space` edge and soft shadow.

## Meanings

Color is never the only sign. Each meaning has a second one.

| Meaning | Color | Second sign |
|---|---|---|
| Chosen, on the dial or in the header | `--chosen-fill` pill | heavier type, `aria-current` / `aria-pressed` |
| Chosen row | `--chosen-surface` | `--chosen` bar on the left, inset shape |
| Chosen on the map | `--chosen` ring, thick | bold name |
| Under the pointer on the map | `--map-ink` ring, thin | (heat is not used for hover) |
| Plug-in installed separately | `--addon` `#e9c35b`, gold moon | solid disc; the list says "You install these separately." |
| Plug-in that ships with the program | `--builtin` `#86b8f2`, blue moon | hollow centre; the list says "These come with …" |
| Dormant or discontinued tool | none, `--ink` | a ringed "!" and the words |
| Filtered out | `--ink-off`, `--disc-off` | the line "4 of 10 tools pass the filters"; on the map the star loses its name |
| Active search | `--chosen` search line | the typed text, the result count |

Planets (`--globe-1` … `--globe-5`, each with a `-shade`) are variety only and carry no meaning. They stay muted and away from orange, gold and blue, which are taken.

Gold and blue moons were checked under simulated protanopia, deuteranopia and tritanopia and stay far apart in all three (color difference 60 or more, where 10 is already easy to see).

## Allowed pairs

- `--ink`, `--ink-soft`, `--ink-off` on `--hull`, `--hull-raised`, `--hull-pressed`.
- `--ink`, `--ink-soft` on `--chosen-surface`.
- `--chosen-ink` on `--chosen-fill`. Nothing else goes on that fill.
- `--ink-on-light` on `--action`. Nothing else goes on that fill.
- `--disc-*` text only on the disc, always with the `--disc-halo` edge.
- `--map-*` text only on the map, always with the `--space` edge.
- `--edge`, `--chosen`, `--focus` as lines on any dark surface.

`npm run colors` checks these pairs, the gold and blue moons, and stray color values. It is part of `npm run build`. Text needs a contrast of 4.5, signs need 3.

## Next to the galaxies

The galaxy pictures are finished art and are not recolored. They bring cool grey-blue arms and warm cores. The interface stays almost colorless beside them; its one strong color, heat, appears in the art only in the cores. No colored plates or tints go over a galaxy.

## At the telescope

Many readers have dark-adapted eyes.

- More than 90% of the screen stays under 5% luminance, and the average over the whole screen is 2–4% (measured on screenshots of every view). Only letters, thin lines and the disc give light. A new view should stay within that.
- The largest bright area, the disc, is red-orange, the light that harms night vision least.
- Text is warm white. Blue appears only in small things: blue moons and the halo of stars.
- A chosen row is dark. Light fills are only for things the size of one name.

## Don'ts

1. No light backgrounds. No light theme, no white panel, card, pop-up or tooltip.
2. No color values in code. Use a token; if a new color is really needed, add it to `src/styles/tokens.css` and to this file first.
3. Heat is not for links, hover, warnings or decoration. Only for what is chosen.
4. No new bright hue for each new need. Try a mark, a word or a line weight first.
5. No second light-filled button on a page.
6. Nothing told by color alone.
7. No text fainter than `--ink-off`, and no dimming of text with opacity. A name on the map is either fully drawn or absent.
8. No recoloring of the galaxies.

## Names on a picture

Names on the map and on the disc lie on a picture, so their contrast depends on the dark edge drawn around every letter. With the edge the worst name on the map measured 9.0, without it 2.5. Keep the edge, and keep names off planets, moons and the rim of the dial.

`npm run colors` cannot see this, because it only compares tokens. After a change of the map, the disc or its names, look at screenshots of a galaxy with a bright core, such as Capture, on a laptop and on a phone.
