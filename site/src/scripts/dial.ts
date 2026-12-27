import { $, addressOf, categories, passes, plugCount, state, toolsOf, type Place, type Thing } from './state';

/** One list on the dial: what it holds, which one is chosen, and what an entry leads to. */
interface Level { list: Thing[]; chosen?: Thing; place: (x: never) => Place; count?: (x: never) => number; off?: (x: never) => boolean }

/** The levels someone has passed become orbits around the hole, the open list lies along the rim. */
function levels(): Level[] {
  const { category, tool, planet, moon } = state.place, out: Level[] = [];
  const level = <T extends Thing>(list: T[], chosen: T | undefined, place: (x: T) => Place, count?: (x: T) => number, off?: (x: T) => boolean) => { out.push({ list, chosen, place, count, off } as Level); };
  const left = (c: (typeof categories)[number]) => toolsOf(c).filter(passes).length;
  level(categories, category, (c) => ({ category: c }), left, (c) => !left(c));
  if (category) level(toolsOf(category), tool, (t) => ({ category, tool: t }), plugCount, (t) => !passes(t));
  if (tool?.planets.length) level(tool.planets, planet, (p) => ({ category, tool, planet: p }), (p) => p.moons.length);
  if (planet?.moons.length) level(planet.moons, moon, (m) => ({ category, tool, planet, moon: m }));
  return out;
}

const narrow = matchMedia('(max-width: 899px)'); // the same width as in site.css
export const phone = () => narrow.matches;
const landscape = matchMedia('(orientation: landscape)');
/** A phone on its side: the map stands beside the dial, not above it. */
export const lying = () => phone() && landscape.matches;
/** Width of the page. `innerWidth` grows on a phone when something sticks out. */
export const wide = () => document.documentElement.clientWidth;
/** On a phone the pages of tools show only a small hole in the corner. It opens the dial. */
export const folded = () => phone() && !!state.place.tool && !document.body.classList.contains('open');

/** Every length on the dial. It takes up to a third of a wide window, and the width of a phone. */
export function sizes() {
  const w = wide(), column = phone() ? w : Math.round(Math.max(380, Math.min(w / 3, 580)));
  const k = phone() ? Math.min(1, (w - 8) / 470, lying() ? (Math.max(400, innerHeight - 108) - 8) / 478 : 1) : Math.max(0.8, Math.min(1.2, (Math.min(column - 68, (innerHeight - 64) * 0.67 - 58) / 412)));
  if (folded()) return { column, k: 0.4, middle: 30, hole: 13, rim: 46, rims: [46, 46, 46, 46], lanes: [0, 0, 0], lane: 0, size: 112 };
  const rims = [262, 330, 372, 412].map((v) => v * k);
  return { column, k, middle: 58 * k, hole: 40 * k, rim: rims[levels().length - 1], rims, lanes: [104, 130, 156].map((v) => v * k), lane: 25 * k, size: Math.round(470 * k + 14) };
}

const TAU = Math.PI * 2, FONT = "'Jost Variable', sans-serif", DIAGONAL = Math.PI / 4;
const orbits = $<SVGSVGElement>('#orbits'), list = $('#list'), home = $<HTMLAnchorElement>('#home');
const pen = document.createElement('canvas').getContext('2d')!;
const widthOf = (text: string, font: string) => { pen.font = font; return pen.measureText(text).width; };
function svg<K extends keyof SVGElementTagNameMap>(tag: K, attributes: Record<string, string | number> = {}, ...inside: (Node | string)[]) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [name, value] of Object.entries(attributes)) e.setAttribute(name, String(value));
  e.append(...inside);
  return e;
}
const arc = (cx: number, cy: number, r: number, a: number, b: number) =>
  `M${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}A${r} ${r} 0 ${b - a > Math.PI ? 1 : 0} 1 ${cx + r * Math.cos(b)} ${cy + r * Math.sin(b)}`;

/** The names of a passed level around the hole. The chosen one lies on the diagonal, its neighbours pass by on both sides. */
interface Orbit { key: string; group: SVGGElement; ring: SVGGElement; glow: SVGPathElement; at: number[]; wide: number[]; links: SVGAElement[] }
const drawn: Orbit[] = [];
function drawOrbit(i: number, level: Level, s: ReturnType<typeof sizes>, cx: number, cy: number) {
  const r = s.lanes[i], font = Math.max(13.5, 15.5 * s.k), thick = Math.max(s.lane - 3, font * 1.15), key = `${level.list.map((x) => x.name).join()} ${s.k} ${document.fonts.status}`;
  if (drawn[i]?.key !== key) {
    drawn[i]?.group.remove();
    const id = `orbit-${i}`, ring = svg('g', { class: 'ring' }), glow = svg('path', { class: 'glow', 'stroke-width': thick });
    const at: number[] = [], wide: number[] = [], links: SVGAElement[] = [];
    let a = 0;
    for (const x of level.list) {
      const w = (widthOf(x.name, `500 ${font}px ${FONT}`) + 26 * s.k) / r;
      at.push(a + w / 2); wide.push(w); a += w;
      const text = svg('text', { transform: `rotate(${(at.at(-1)! * 360) / TAU} ${cx} ${cy})`, 'font-size': font }, svg('textPath', { href: `#${id}`, startOffset: '50%', 'text-anchor': 'middle' }, x.name));
      links.push(svg('a', {}, text)); ring.append(links.at(-1)!);
    }
    ring.style.transformOrigin = `${cx}px ${cy}px`;
    const group = svg('g', {}, svg('path', { id, d: arc(cx, cy, r - font * 0.33, -Math.PI, 0), fill: 'none' }), glow, ring);
    orbits.append(group);
    drawn[i] = { key, group, ring, glow, at, wide, links };
  }
  const o = drawn[i], n = level.list.indexOf(level.chosen!), text = (o.wide[n] * r - 26 * s.k) * 1.04; // the chosen name is a little bolder than it was measured
  const half = (text / 2 + 6 - thick / 2) / r; // the round ends of the glow add half its width
  o.ring.style.transform = `rotate(${45 - (o.at[n] * 360) / TAU}deg)`;
  o.glow.setAttribute('d', arc(cx, cy, r, -DIAGONAL - half, -DIAGONAL + half));
  o.links.forEach((a, j) => {
    const far = Math.abs(o.at[j] - o.at[n]) >= 1.75;
    a.setAttribute('href', addressOf(level.place(level.list[j] as never), ''));
    a.classList.toggle('far', far);
    a.toggleAttribute('aria-current', j === n);
    if (j === n) a.setAttribute('aria-current', 'true');
    a.setAttribute('tabindex', far ? '-1' : '0');
    a.setAttribute('aria-hidden', String(far));
  });
}

let shown = '', entries: { thing: Thing; link: HTMLAnchorElement; count: HTMLElement }[] = [];
/** A list too long for the rim shows a part of itself: which list, its first entry in view, how many fit, and the entry that was chosen last. */
const part = { list: '', from: 0, fit: 0, chosen: undefined as Thing | undefined };
let redraw = () => {};
/** Straight names whose ends follow the rim. */
function drawList(level: Level, depth: number, s: ReturnType<typeof sizes>, cx: number, cy: number, point: (x: Thing | null) => void) {
  const k = s.k, R = s.rim, room = R * 0.87 + s.middle - 22 * k, all = level.list, id = `${depth} ${all.map((x) => x.name).join()}`;
  part.fit = Math.max(5, Math.floor(room / (28 * k)));
  const last = Math.max(0, all.length - part.fit), at = all.indexOf(level.chosen!);
  if (part.list !== id) Object.assign(part, { list: id, from: 0, chosen: undefined });
  if (last && at >= 0 && part.chosen !== level.chosen) part.from = Math.max(at - part.fit + 2, Math.min(part.from, at - 1)); // the chosen one is never behind an edge
  part.chosen = level.chosen;
  part.from = Math.max(0, Math.min(last, part.from));
  const above = part.from && part.from + 1, below = part.from < last ? all.length - part.from - part.fit + 1 : 0; // the first and the last line then tell how many more there are
  const shows = all.slice(part.from + (above ? 1 : 0), part.from + part.fit - (below ? 1 : 0));

  let held = false; // the keyboard is on the dial and moves along to the new list
  const key = `${id} ${part.from} ${s.size} ${k} ${document.fonts.status}`;
  if (key !== shown) {
    const first = !shown;
    shown = key;
    held = list.contains(document.activeElement) || orbits.contains(document.activeElement);
    // The old names fall into the hole, the new ones come out of it.
    for (const li of [...list.children] as HTMLElement[]) {
      if (li.className === 'gone' || first) { li.remove(); continue; }
      li.className = 'gone'; li.ariaHidden = 'true'; li.querySelector<HTMLElement>('a, button')!.tabIndex = -1;
      setTimeout(() => li.remove(), 420);
    }
    const n = Math.min(part.fit, all.length), size = Math.max(14.5, (depth > 2 ? 16 : 17) * k), row = Math.min((depth > 2 ? 35 : 38) * k, room / n);
    const mid = depth > 2 ? Math.max(-R * 0.88 + (n * row) / 2, Math.min(-R * 0.5, -30 * k - (n * row) / 2)) : Math.min(-R * 0.42, s.middle - 10 - (n * row) / 2);
    const place = (li: HTMLElement, j: number) => {
      const y = mid + (j - (n - 1) / 2) * row, end = Math.sqrt(Math.max(0, R * R - (Math.abs(y) + 9 * k) ** 2)) - 8 * k;
      // A name may reach back to the outermost orbit, or to the edge of the window above it.
      const edge = depth ? s.lanes[depth - 1] + s.lane / 2 : s.hole * 1.6, close = Math.max(0, Math.abs(y) - 10), from = close < edge ? Math.sqrt(edge * edge - close * close) : -cx;
      li.style.cssText = `right:calc(100% - ${cx + end}px);top:${cy + y - row / 2}px;height:${row}px;max-width:${end - from + 9}px;font-size:${size}px;--i:${j};--dx:${60 - end}px;--dy:${-y}px`;
      return li;
    };
    entries = shows.map((thing, j) => {
      const link = document.createElement('a'), name = document.createElement('span'), count = document.createElement('i'), li = document.createElement('li');
      name.textContent = thing.name; link.append(name, count); li.append(link);
      place(li, j + (above ? 1 : 0));
      link.addEventListener('pointerenter', () => point(thing));
      link.addEventListener('pointerleave', () => point(null));
      return { thing, link, count };
    });
    const more = (count: number, by: number, j: number) => {
      const b = document.createElement('button'), li = document.createElement('li');
      b.type = 'button'; b.textContent = `${count} more`; b.className = by < 0 ? 'up' : 'down';
      b.addEventListener('click', () => { slide(by); list.querySelector<HTMLElement>(`li:not(.gone) .${b.className}, li:not(.gone) a`)?.focus({ preventScroll: true }); });
      li.append(b);
      return place(li, j);
    };
    list.append(...(above ? [more(above, 2 - part.fit, 0)] : []), ...entries.map((e) => e.link.parentElement!), ...(below ? [more(below, part.fit - 2, n - 1)] : []));
  }
  for (const { thing, link, count } of entries) {
    link.href = addressOf(level.place(thing as never), '');
    link.classList.toggle('off', !!level.off?.(thing as never));
    if (thing === level.chosen) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
    count.textContent = String(level.count?.(thing as never) || '');
  }
  if (held) (entries.find((e) => e.thing === level.chosen) ?? entries[0]).link.focus({ preventScroll: true }); // a link without an address cannot take it
}

/** Moves a long list along the rim. Tells whether it did. */
export function slide(by: number) {
  const from = Math.max(0, Math.min(levels().at(-1)!.list.length - part.fit, part.from + by));
  if (from === part.from) return false;
  part.from = from; redraw();
  return true;
}
/** Whether the open list is longer than the rim. */
export const long = () => levels().at(-1)!.list.length > part.fit;

export function drawDial(point: (x: Thing | null) => void) {
  redraw = () => drawDial(point);
  const s = sizes(), root = document.documentElement.style, all = levels(), depth = all.length - 1;
  root.setProperty('--column', `${s.column}px`);
  root.setProperty('--dial', `${s.size}px`);
  root.setProperty('--strip', `${Math.round(s.middle + s.rims[0] + 16)}px`);
  document.body.classList.toggle('folded', folded());
  if (folded()) return;
  const cx = s.middle, cy = s.size - s.middle, r = s.hole * 1.35;
  Object.assign(home.style, { left: `${cx - r}px`, top: `${cy - r}px`, width: `${2 * r}px`, height: `${2 * r}px` });
  home.href = addressOf({}, '');
  all.slice(0, depth).forEach((level, i) => drawOrbit(i, level, s, cx, cy));
  for (const o of drawn.splice(depth)) o.group.remove();
  drawList(all[depth], depth, s, cx, cy, point);
}

/** The entry `by` steps from the chosen one, on the open list or, before anything is chosen there, on the level around it. */
export function turned(by: number): Place | undefined {
  const all = levels(), level = all.at(-1)!.chosen ? all.at(-1)! : all.at(-2) ?? all[0];
  const free = level.list.filter((x) => !level.off?.(x as never) || x === level.chosen), next = free[free.indexOf(level.chosen!) + by];
  return next && level.place(next as never);
}
/** The first entry of the open list. */
export function inward(): Place | undefined {
  const level = levels().at(-1)!, first = !level.chosen && level.list.find((x) => !level.off?.(x as never));
  return first ? level.place(first as never) : undefined;
}
