import { drawDial, inward, long, lying, phone, sizes, slide, turned, wide } from './dial';
import { blackHole } from './hole';
import { skyMap } from './map';
import { $, above, addressOf, byId, calm, pathOf, passes, placeAt, readQuery, rows, search, state, type Hit, type Place, type Thing } from './state';

const root = document.documentElement, body = document.body, panel = $('#panel'), input = $<HTMLInputElement>('#q'), stage = $('#stage'), says = $('#status');
const openButton = $('#open'), foot = $('#panel > footer');
const buttons = [...document.querySelectorAll<HTMLButtonElement>('#keys button')], known = buttons.map((b) => `${b.dataset.key}:${b.dataset.value}`);

// ---- The pages. Each is a file of its own: the panel takes over its text, everything else stays and moves on.

interface Page { title: string; view: string; nodes: Node[] }
const pages = new Map<string, Promise<Page>>();
const cut = (doc: Document): Page => ({ title: doc.title, view: doc.body.dataset.view!, nodes: [...$('#panel', doc).childNodes].filter((n) => (n as Element).tagName !== 'FOOTER') });
function load(path: string) {
  let page = pages.get(path);
  if (!page) {
    page = fetch(path).then(async (r) => {
      if (!r.ok) throw new Error(`${path}: ${r.status}`);
      return cut(new DOMParser().parseFromString(await r.text(), 'text/html'));
    });
    page.catch(() => pages.delete(path));
    pages.set(path, page);
  }
  return page;
}
let page = cut(document), path = location.pathname; // the page that is in the panel, or waits behind the search results
pages.set(path, Promise.resolve(page));

const spell = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
function ago(date: string) {
  const now = new Date(), days = (Date.parse(date) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5;
  return days > -45 ? spell.format(Math.min(0, days), 'day') : days > -550 ? spell.format(Math.round(days / 30.4), 'month') : spell.format(Math.round(days / 365), 'year');
}
function fill(nodes: Node[], view: string) {
  panel.replaceChildren(...nodes, foot);
  body.dataset.view = view;
  for (const t of panel.querySelectorAll<HTMLTimeElement>('time[data-ago]')) { t.title ||= t.textContent!; t.textContent = ago(t.dateTime); }
}
/** Marks the plug-in that the address names, and what the filters leave out. */
function dress(scroll: boolean, smooth = true) {
  const { tool, planet, moon } = state.place, key = moon?.key ?? (planet?.moons.length ? '' : planet?.key);
  for (const li of panel.querySelectorAll('.set > li')) {
    const on = !!tool && li.id === key;
    li.classList.toggle('on', on);
    if (on && scroll) li.scrollIntoView({ block: 'nearest', behavior: smooth && !calm.matches ? 'smooth' : 'auto' });
  }
  const lines = [...panel.querySelectorAll<HTMLElement>('tr[data-tool]')], count = panel.querySelector<HTMLElement>('.count');
  for (const tr of lines) tr.classList.toggle('off', !passes(byId.get(tr.dataset.tool!)!));
  if (count) { count.hidden = !state.on.size; count.textContent = `${lines.filter((tr) => !tr.classList.contains('off')).length} of ${lines.length} tools pass the filters`; }
}

// ---- Search results take the place of the page until the search is cleared

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, props: Partial<HTMLElementTagNameMap[K]> = {}, ...inside: (Node | string)[]) => { const e = Object.assign(document.createElement(tag), props); e.append(...inside); return e; };
interface Pagefind { search(q: string): Promise<{ results: { data(): Promise<{ meta: Record<string, string> }> }[] }> }
let pagefind: Promise<Pagefind | null> | undefined, asked = 0;
/** Results show for a search, and on the start page for filters alone. */
const searching = () => !!state.q.trim() || (!state.place.category && state.on.size > 0);

function results() {
  const hits = search(), only = !state.q.trim(), run = ++asked;
  const line = (h: Hit) => el('li', {}, el('a', { href: addressOf(h.place, '') }, el('b', { textContent: h.name }), el('span', { textContent: h.about }), el('small', { textContent: h.where })));
  const title = el('h1', { tabIndex: -1 }), box = el('ul', { className: 'found' }), empty = el('p', { className: 'lead', textContent: 'Try a shorter word, or turn a filter off.' });
  const LIMIT = 60;
  const show = () => {
    title.textContent = !hits.length ? 'Nothing matches' : only ? `${hits.length} ${hits.length === 1 ? 'tool' : 'tools'}` : `${hits.length} ${hits.length === 1 ? 'match' : 'matches'}`;
    empty.hidden = hits.length > 0;
    box.replaceChildren(...hits.slice(0, LIMIT).map(line));
    if (hits.length > LIMIT) box.append(el('li', {}, el('button', { type: 'button', textContent: `Show ${hits.length - LIMIT} more`, onclick: () => box.replaceChildren(...hits.map(line)) })));
    says.textContent = title.textContent;
  };
  show();
  fill([title, empty, box], 'results');
  if (only) return;
  // The full text of the tool pages answers a moment later and adds tools that only mention the words.
  const file = '/pagefind/pagefind.js';
  pagefind ??= import(/* @vite-ignore */ file).catch(() => null);
  void pagefind.then((p) => p?.search(state.q)).then(async (found) => {
    const ids = await Promise.all((found?.results ?? []).slice(0, 20).map(async (r) => (await r.data()).meta.id));
    if (run !== asked) return;
    const extra = ids.flatMap((id) => { const tool = byId.get(id); return tool && passes(tool) && !hits.some((h) => h.tool === tool) ? [tool] : []; });
    if (!extra.length) return;
    hits.push(...extra.map((tool) => ({ name: tool.name, about: tool.about, where: 'In the text of its page', tool, rank: 4, place: placeAt(new URL(`/${tool.id}/`, location.origin))! })));
    show();
  });
}

// ---- The map and the dial

/** Free part of the canvas for the map. */
function frame() {
  const s = sizes(), w = stage.clientWidth, h = phone() ? stage.clientHeight : innerHeight, top = phone() ? 8 : 80;
  if (lying()) { const x = s.middle + s.rim * 0.85; return { x, y: top, w: w - x - 14, h: h - top - 14 }; }
  if (phone()) return { x: 14, y: top, w: w - 28, h: h - top - s.middle - s.rim - (state.place.category ? 14 : 30) };
  if (state.place.category || searching() || body.dataset.view === 'lost') return { x: 26, y: top, w: s.column - 52, h: h - top - s.middle - s.rim - 20 };
  const x = s.middle + s.rims[0] * 0.55;
  return { x, y: top, w: wide() - x - 24, h: innerHeight - top - panel.offsetHeight - 12 };
}
const map = skyMap($<HTMLCanvasElement>('#map'), { frame, tall: () => phone() && !lying(), pick: (place) => void go(place) });
const hole = blackHole($<HTMLCanvasElement>('#hole'), () => { const s = sizes(); return { size: s.size, x: s.middle, y: s.middle, rim: s.rim, hole: s.hole }; });

function draw(scroll = false) {
  buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(state.on.has(known[i]))));
  if (searching()) results(); else { asked++; if (panel.firstChild !== page.nodes[0]) fill(page.nodes, page.view); dress(scroll); }
  drawDial(map.point); map.aim(); hole();
}

// ---- Moving about

let trip = 0;
const spotNow = () => (phone() ? scrollY : panel.scrollTop);
const scrollToSpot = (y: number) => { if (phone()) scrollTo(0, y); else panel.scrollTop = y; };
const keep = () => history.replaceState({ ...history.state, y: spotNow() }, '');

async function arrive(place: Place, y: number, held: boolean) {
  const run = ++trip, to = pathOf(place).split('#')[0], other = to !== path;
  state.place = place;
  unfold(false);
  if (other) {
    // The map leaves at once, the text follows as soon as it is here.
    drawDial(map.point); map.aim(); hole();
    let next: Page;
    try { next = await load(to); } catch { location.assign(addressOf(place)); return; }
    if (run !== trip) return;
    page = next; path = to;
    fill(page.nodes, page.view);
    document.title = page.title;
    if (!searching()) says.textContent = page.title.split(' · ')[0];
    scrollToSpot(y);
    if (!held) panel.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });
  } else if (searching() || body.dataset.view === 'results') { document.title = page.title; if (!searching()) scrollToSpot(y); }
  draw(!y);
}
/** `held` keeps the keyboard on the dial instead of moving it to the new text. A step ends the search, unless the link asks for one. */
function go(place: Place, held = false, q = '') {
  state.q = input.value = q;
  const to = addressOf(place);
  if (to === location.pathname + location.search + location.hash) { unfold(false); draw(); return; }
  keep();
  history.pushState({ y: 0 }, '', to);
  return arrive(place, 0, held);
}
history.scrollRestoration = 'manual';
addEventListener('popstate', (e) => {
  const url = new URL(location.href), place = placeAt(url);
  if (!place) { location.reload(); return; }
  readQuery(url, known); input.value = state.q;
  void arrive(place, e.state?.y ?? 0, true);
});

/** The place a link leads to, if it leads into the atlas. */
function linked(e: Event) {
  const a = (e.target as Element).closest?.('a[href]'), href = a?.getAttribute('href');
  if (!a || !href || a.classList.contains('skip')) return;
  const url = new URL(href, location.href);
  const place = url.origin === location.origin ? placeAt(url) : undefined;
  return place && { a, url, place };
}
document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // the link opens where the person asks
  const to = linked(e), row = (e.target as Element).closest<HTMLElement>('tr[data-tool]');
  if (to) {
    e.preventDefault();
    void go(to.place, !panel.contains(to.a), to.url.searchParams.get('q') ?? '');
  } else if (row && !getSelection()?.toString()) void go(placeAt(new URL(row.querySelector('a')!.href))!);
});
// The next page is on its way before the click, and the map shows what is meant.
const meant = (e: Event) => {
  const to = linked(e);
  if (to && !to.url.search) void load(pathOf(to.place).split('#')[0]).catch(() => {});
  if (!panel.contains(e.target as Node)) return;
  const row = (e.target as Element).closest<HTMLElement>('[data-tool]'), key = (e.target as Element).closest('.set > li')?.id;
  const thing: Thing | null | undefined = row ? byId.get(row.dataset.tool!) : key ? state.place.planet?.moons.find((m) => m.key === key) ?? state.place.tool?.planets.find((p) => p.key === key) : null;
  map.point(thing ?? null);
};
document.addEventListener('pointerover', meant);
document.addEventListener('focusin', meant);

// ---- Search and filters

let typing = 0;
input.addEventListener('input', () => {
  const was = searching();
  state.q = input.value;
  if (was !== searching()) scrollToSpot(0);
  draw();
  clearTimeout(typing);
  typing = window.setTimeout(() => history.replaceState(history.state, '', addressOf(state.place)), 200);
});
input.form!.addEventListener('submit', (e) => {
  e.preventDefault();
  if (phone()) input.blur();
  panel.querySelector<HTMLElement>('.found a')?.focus();
});
buttons.forEach((b, i) => b.addEventListener('click', () => {
  if (!state.on.delete(known[i])) state.on.add(known[i]);
  const { category, tool } = state.place;
  // A filter is about lists, so on the page of a tool it leads back to the list.
  if (tool && !state.q.trim()) { void go({ category }, true); return; }
  history.replaceState(history.state, '', addressOf(state.place));
  draw();
}));

// ---- The dial on a phone, the wheel and the keys

function unfold(open: boolean) {
  if (open === body.classList.contains('open')) return;
  body.classList.toggle('open', open);
  openButton.setAttribute('aria-expanded', String(open));
  drawDial(map.point); map.aim(); hole();
  if (open) $('#close').focus({ preventScroll: true });
}
openButton.addEventListener('click', () => unfold(true));
$('#close').addEventListener('click', () => { unfold(false); openButton.focus({ preventScroll: true }); });

let wheeled = 0;
stage.addEventListener('wheel', (e) => {
  const s = sizes(), over = Math.hypot(e.clientX - s.middle, innerHeight - s.middle - e.clientY) < s.rim;
  if (phone() || e.ctrlKey || !over) return;
  e.preventDefault();
  if (Math.abs(e.deltaY) < 8 || e.timeStamp - wheeled < (long() ? 60 : 190)) return;
  wheeled = e.timeStamp;
  if (long()) { slide(Math.sign(e.deltaY)); return; }
  const next = turned(Math.sign(e.deltaY));
  if (next) void go(next, true);
}, { passive: false });
addEventListener('keydown', (e) => {
  if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'Escape') {
    if (body.classList.contains('open')) { unfold(false); openButton.focus({ preventScroll: true }); return; }
    if (state.q) { state.q = input.value = ''; history.replaceState(history.state, '', addressOf(state.place)); draw(); return; }
    const out = above(state.place);
    if (out) { e.preventDefault(); void go(out, $('#dial').contains(document.activeElement)); }
    return;
  }
  // Arrows turn the dial while the keyboard is on it, or on the start page, where nothing else needs them.
  if (!$('#dial').contains(document.activeElement) && !(document.activeElement === body && !state.place.category && !searching())) return;
  const next = { ArrowDown: () => turned(1), ArrowUp: () => turned(-1), ArrowRight: inward, ArrowLeft: () => above(state.place) }[e.key];
  if (!next) return;
  e.preventDefault();
  const place = next();
  if (place) void go(place, true);
});

// ---- Start

const url = new URL(location.href);
state.place = placeAt(url) ?? {};
readQuery(url, known.concat(rows.flat())); input.value = state.q;
fill(page.nodes, page.view);
root.classList.add('ready');
draw();
if (!searching()) dress(true, false);
let was = phone();
addEventListener('resize', () => { if (was !== phone()) { was = phone(); unfold(false); } drawDial(map.point); map.aim(); hole(); });
void document.fonts.load("500 16px 'Jost Variable'").then(() => { drawDial(map.point); map.aim(); map.wake(); });
