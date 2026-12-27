import { hash, random, REACH } from '../lib/galaxy';
import { calm, categories, passes, plugCount, state, token, tools, toolsOf, type Place, type Planet, type Thing } from './state';

export interface Frame { x: number; y: number; w: number; h: number }
/** A place in the world: middle and size, in world units. Stars live in galaxies, planets around stars, moons around planets. */
interface Spot { x: number; y: number; R: number; orbit: number }

const TAU = Math.PI * 2, clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Size of the overview in world units, for a wide screen and for a phone held upright. */
const WIDE = { w: 18, h: 9.6, size: 1 }, TALL = { w: 9.6, h: 11.6, size: 0.66 };
/** Each orbit is a circle seen from the side. */
const FLAT = 0.62;

const spots = new Map<Thing, Spot>();
let world = WIDE;
function build(tall: boolean) {
  world = tall ? TALL : WIDE;
  spots.clear();
  for (const c of categories) {
    const { x, y, size } = c.galaxy, R = size * 9.6 * world.size;
    const at = tall ? { x: 1 - y, y: x } : { x, y }, g: Spot = { x: at.x * world.w, y: at.y * world.h, R, orbit: 0 };
    spots.set(c, g);
    // Every group has its own side of the galaxy, and its stars spread around the middle of that side.
    const own = toolsOf(c), groups = c.groups.filter((q) => own.some((t) => t.group === q.id));
    groups.forEach((q, k) => {
      const list = own.filter((t) => t.group === q.id), side = -2.5 + (k / groups.length) * TAU, out = groups.length > 1 ? 0.5 : 0, r = random(hash(c.id + q.id)), step = Math.min(0.1725, 0.42 / Math.sqrt(list.length));
      list.forEach((t, j) => {
        const a = side + j * 2.4 + r() * 0.5, d = list.length > 1 ? 0.13 + step * Math.sqrt(j) : 0.1;
        spots.set(t, { x: g.x + (Math.cos(side) * out + Math.cos(a) * d * 1.25) * R, y: g.y + (Math.sin(side) * out * 0.8 + Math.sin(a) * d) * R, R: R * 0.05, orbit: 0 });
      });
    });
  }
  for (const t of tools) {
    const s = spots.get(t)!, turn = random(hash(t.id))();
    t.planets.forEach((p, k) => {
      const a = turn * 0.5 + k * 2.4, orbit = s.R * (0.3 + (0.7 * (k + 1)) / t.planets.length);
      const own: Spot = { x: s.x + Math.cos(a) * orbit, y: s.y + Math.sin(a) * orbit * FLAT, R: s.R * 0.035, orbit };
      spots.set(p, own);
      p.moons.forEach((m, j) => {
        const b = turn + j * 2.4, o = own.R * (0.42 + (0.58 * (j + 1)) / p.moons.length);
        spots.set(m, { x: own.x + Math.cos(b) * o, y: own.y + Math.sin(b) * o * FLAT, R: 0, orbit: o });
      });
    });
  }
}

/** The lines of a constellation: the shortest set of lines that joins its stars. */
function joined(list: Spot[]) {
  const done = list.slice(0, 1), rest = list.slice(1), lines: [Spot, Spot][] = [];
  while (rest.length) {
    let best: [Spot, Spot, number] | undefined;
    for (const a of done) for (const b of rest) { const d = Math.hypot(a.x - b.x, a.y - b.y); if (!best || d < best[2]) best = [a, b, d]; }
    lines.push([best![0], best![1]]);
    done.push(best![1]); rest.splice(rest.indexOf(best![1]), 1);
  }
  return lines;
}

type View = [x: number, y: number, w: number]; // middle and width of what the canvas shows
/** The way of van Wijk and Nuij: out, across and in again, as short as it feels. */
function flight([x0, y0, w0]: View, [x1, y1, w1]: View): { length: number; at(t: number): View } {
  const rho = 1.25, dx = x1 - x0, dy = y1 - y0, d2 = dx * dx + dy * dy;
  if (d2 < 1e-12) { const s = Math.log(w1 / w0) / rho; return { length: Math.abs(s), at: (t) => [x0 + t * dx, y0 + t * dy, w0 * Math.exp(rho * t * s)] }; }
  const d = Math.sqrt(d2), r2 = rho * rho, r4 = r2 * r2;
  const b0 = (w1 * w1 - w0 * w0 + r4 * d2) / (2 * w0 * r2 * d), b1 = (w1 * w1 - w0 * w0 - r4 * d2) / (2 * w1 * r2 * d);
  const a0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0), a1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1), length = (a1 - a0) / rho;
  return { length, at: (t) => {
    const s = t * length, c = Math.cosh(a0), u = (w0 / (r2 * d)) * (c * Math.tanh(rho * s + a0) - Math.sinh(a0));
    return [x0 + u * dx, y0 + u * dy, (w0 * c) / Math.cosh(rho * s + a0)];
  } };
}

/** `frame` is the free part of the canvas, `pick` is called with what someone clicked. */
export function skyMap(canvas: HTMLCanvasElement, { frame, tall, pick }: { frame: () => Frame; tall: () => boolean; pick: (place: Place) => void }) {
  const x = canvas.getContext('2d')!, FONT = "'Jost Variable', sans-serif";
  const sky = token('space'), line = token('map-line'), ink = token('map-ink'), soft = token('map-soft'), lit = token('chosen-fill'), ring = token('chosen');
  const night = token('night-side'), dustColor = token('map-dust'), gold = token('addon'), blue = token('builtin');
  const star = ['star-core', 'star', 'star-halo', 'star-fade'].map(token), globes = [1, 2, 3, 4, 5].map((i) => [token(`globe-${i}`), token(`globe-${i}-shade`)]);
  const r = random(5), dust = Array.from({ length: 520 }, () => ({ x: r(), y: r(), r: r() ** 6 * 1.5 + 0.35, a: 0.15 + r() * 0.55, z: 0.2 + r() * 0.8 }));

  const pictures = new Map<string, HTMLImageElement>();
  const picture = (src: string) => {
    let i = pictures.get(src);
    if (!i) { i = new Image(); i.onload = wake; i.src = src; pictures.set(src, i); }
    return i.complete && i.naturalWidth ? i : undefined;
  };

  let view: View | null = null, path: ReturnType<typeof flight> | null = null, started = 0, time = 1, goal = '', clock = 0, last = 0, raf = 0, seen = true;
  let hot: Thing | null = null, spotsOnScreen: { place: Place; thing: Thing; x: number; y: number; r: number }[] = [];
  const inside = new Map(categories.map((c) => [c, 0])); // 1 for the galaxy someone is in, on the way there in between

  /** Where the camera belongs for the present place. */
  function target(): View {
    const f = frame(), cw = canvas.clientWidth, ch = canvas.clientHeight, { category, tool, planet } = state.place;
    const thing: [Thing, number] | undefined = planet && 'moons' in planet && planet.moons.length ? [planet, 0.8] : tool?.planets.length ? [tool, 0.86] : category ? [category, 1.02] : undefined;
    const fit = (cx: number, cy: number, unit: number): View => [cx - (f.x + f.w / 2 - cw / 2) * unit, cy - (f.y + f.h / 2 - ch / 2) * unit, unit * cw];
    if (!thing) return fit(world.w / 2, world.h / 2, Math.max(world.w / f.w, world.h / f.h));
    const s = spots.get(thing[0])!;
    return fit(s.x, s.y, (s.R * 2) / (Math.min(f.w, f.h * 1.35) * thing[1]));
  }
  function aim() {
    if (!canvas.clientWidth) return;
    if ((world === TALL) !== tall()) { build(tall()); view = null; goal = ''; }
    const to = target(), key = to.map((v) => v.toPrecision(5)).join();
    if (key !== goal) {
      goal = key;
      if (!view || calm.matches) { view = to; path = null; }
      else { path = flight(view, to); time = clamp(path.length * 520, 650, 1900); started = performance.now(); }
    }
    wake();
  }

  function globe(px: number, py: number, R: number, p: Planet, sun: number) {
    const look = globes[Math.abs(hash(p.name)) % globes.length], c = Math.cos(sun) * R, s = Math.sin(sun) * R;
    const g = x.createRadialGradient(px + c * 0.5, py + s * 0.5, 0, px + c * 0.45, py + s * 0.45, R * 1.55);
    g.addColorStop(0, look[0]); g.addColorStop(0.55, look[1]); g.addColorStop(1, night);
    x.fillStyle = g; disc(px, py, R);
  }
  const disc = (px: number, py: number, R: number) => { x.beginPath(); x.arc(px, py, R, 0, TAU); x.fill(); };
  const orbit = (px: number, py: number, a: number, b = a * FLAT, turn = 0) => { x.strokeStyle = line; x.lineWidth = 1; x.beginPath(); x.ellipse(px, py, a, b, turn, 0, TAU); x.stroke(); };
  /** Thick and hot around what is chosen, thin and white around what is under the pointer. Both have a dark edge. */
  function mark(px: number, py: number, R: number, chosen: boolean) {
    x.globalAlpha = 1;
    for (const [color, w] of [[sky, chosen ? 6 : 4.5], [chosen ? ring : ink, chosen ? 2.5 : 1.5]] as const) { x.strokeStyle = color; x.lineWidth = w; x.beginPath(); x.arc(px, py, R, 0, TAU); x.stroke(); }
  }

  /** Draws one picture and tells whether the next one will differ. */
  function draw(now: number) {
    const cw = canvas.clientWidth, ch = canvas.clientHeight, d = Math.min(2, devicePixelRatio || 1);
    if (!cw || !ch || !view) return false;
    if (canvas.width !== Math.round(cw * d) || canvas.height !== Math.round(ch * d)) { canvas.width = Math.round(cw * d); canvas.height = Math.round(ch * d); }
    clock += Math.min(0.05, (now - last) / 1000); last = now;
    if (path) {
      const t = Math.min(1, (now - started) / time);
      view = path.at(t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
      if (t >= 1) path = null;
    }
    const { category: here, tool, planet: group, moon } = state.place;
    let moving = !!path;
    for (const c of categories) {
      const to = c === here ? 1 : 0, was = inside.get(c)!, is = calm.matches || Math.abs(to - was) < 0.02 ? to : was + (to - was) * 0.09;
      inside.set(c, is); moving ||= is !== to;
    }
    const [cx, cy, w] = view, k = cw / w, X = (v: number) => (v - cx) * k + cw / 2, Y = (v: number) => (v - cy) * k + ch / 2;
    x.setTransform(d, 0, 0, d, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    x.fillStyle = sky; x.fillRect(0, 0, cw, ch);
    const depth = Math.log2(18 / w);
    x.fillStyle = dustColor;
    for (const s of dust) {
      const zoom = 1 + depth * s.z * 0.12, wrap = (v: number) => ((v % 1) + 1) % 1;
      x.globalAlpha = s.a; disc(wrap((s.x - cx * s.z * 0.01) * zoom) * cw, wrap((s.y - cy * s.z * 0.01) * zoom) * ch, s.r);
    }

    spotsOnScreen = [];
    const names: { thing: Thing; text: string; x: number; y: number; off: number; size: number; alpha: number; chosen: boolean; sub?: string }[] = [];
    const taken: [x: number, y: number, w: number][] = []; // boxes 20 px high that a name must not touch
    const spot = (place: Place, thing: Thing, px: number, py: number, r: number) => spotsOnScreen.push({ place, thing, x: px, y: py, r });
    const away = 1 - Math.max(...inside.values());

    for (const c of categories) {
      const s = spots.get(c)!, R = s.R * k, gx = X(s.x), gy = Y(s.y), near = inside.get(c)!;
      if (gx + R * 1.4 < 0 || gy + R * 1.4 < 0 || gx - R * 1.4 > cw || gy - R * 1.4 > ch) continue;
      const own = toolsOf(c), left = own.filter(passes).length, side = R / REACH, need = side * d, look = c.galaxy;
      // The largest picture is the quiet one, made to lie behind the stars from close by.
      const wanted = side > 1500 ? c.art.l : need > 460 ? c.art.m : c.art.s, image = picture(wanted) ?? picture(c.art.m) ?? picture(c.art.s);
      if (image) {
        const fade = clamp(1.05 - Math.max(0, Math.log2(R / 320)) * 0.17, 0.16);
        x.globalCompositeOperation = 'lighter';
        x.globalAlpha = (left ? 1 : 0.22) * fade * (side > 1500 && !image.src.endsWith(c.art.l) ? 0.55 : 1) * (hot === c ? 1 : 0.92) * (here && here !== c ? 0.35 : 1);
        x.drawImage(image, gx - side / 2, gy - side / 2, side, side);
        x.globalCompositeOperation = 'source-over';
      }
      if (away > 0.05) {
        const low = Math.max(0.35, look.type === 'elliptical' ? 0.62 : Math.hypot(Math.sin(look.angle), look.tilt * Math.cos(look.angle)) * 0.86);
        spot({ category: c }, c, gx, gy, Math.max(26, R * 0.7));
        names.push({ thing: c, text: c.name, x: gx, y: gy + R * low + 20, off: 0, size: R < 60 ? 16 : 18, alpha: left ? away : 0, chosen: false, sub: `${left} ${left === 1 ? 'tool' : 'tools'}` });
      }
      if (!near) continue;

      const close = clamp((R - 2600) / 2600); // 1 when a single star fills the view
      x.strokeStyle = line; x.lineWidth = 1; x.globalAlpha = near * 0.5 * (1 - close);
      if (close < 1) for (const q of c.groups) {
        x.beginPath();
        for (const [a, b] of joined(own.filter((t) => t.group === q.id).map((t) => spots.get(t)!))) { x.moveTo(X(a.x), Y(a.y)); x.lineTo(X(b.x), Y(b.y)); }
        x.stroke();
      }
      for (const t of own) {
        const p = spots.get(t)!, px = X(p.x), py = Y(p.y), S = p.R * k, mine = t === tool, ok = passes(t);
        if (px + S < -60 || py + S < -60 || px - S > cw + 60 || py - S > ch + 60) continue;
        const a = near * (ok ? 1 : 0.18) * (mine ? 1 : 1 - close), size = (0.8 + t.on.length * 0.12) * (1 + clamp((S - 60) / 260, 0, 1.2));
        if (a > 0.02) {
          const g = x.createRadialGradient(px, py, 0, px, py, 22 * size);
          [0, 0.17, 0.32, 1].forEach((stop, i) => g.addColorStop(stop, star[i]));
          x.globalAlpha = a; x.fillStyle = g; x.fillRect(px - 24 * size, py - 24 * size, 48 * size, 48 * size);
          if (plugCount(t) && S < 70) { x.globalAlpha = a * 0.7; orbit(px, py, 15 * size, 6 * size, -0.4); }
          if ((mine || hot === t) && !(mine && t.planets.length && S > 60)) mark(px, py, 19, mine);
        }
        if (S < 120) {
          if (a > 0.3) taken.push([px - 9, py - 10, 18]);
          if (ok && close < 0.5) spot({ category: c, tool: t }, t, px, py, 20);
          names.push({ thing: t, text: t.name, x: px, y: py, off: 22, size: 14, alpha: a * (1 - close), chosen: mine });
        }
        const open = clamp((S - 60) / 140);
        if (!mine || !open) continue;

        const deep = clamp((S - 3000) / 3000); // 1 when a single planet fills the view
        for (const q of t.planets) {
          const o = spots.get(q)!, qx = X(o.x), qy = Y(o.y), M = o.R * k, chosen = q === group, many = q.moons.length > 0;
          x.globalAlpha = open * 0.42 * (1 - deep);
          if (o.orbit * k < 5000) orbit(px, py, o.orbit * k);
          if (qx < -200 || qy < -200 || qx > cw + 200 || qy > ch + 200) continue;
          const G = clamp(M * 0.17, many ? 9 : 6, 54), a = open * (chosen ? 1 : 1 - deep);
          x.globalAlpha = a; globe(qx, qy, G, q, Math.atan2(p.y - o.y, p.x - o.x));
          if (chosen && G > 24) for (let v = -G; v < G; v += 20) taken.push([qx - G, qy + v, G * 2]);
          else if (deep < 0.5) taken.push([qx - (many ? 17 : G), qy - 10, many ? 34 : G * 2]);
          if (M < 60 && many) {
            // As many moons as the group has plug-ins, up to a dozen.
            moving ||= !calm.matches;
            x.globalAlpha = a * 0.6; orbit(qx, qy, 17, 6, -0.4);
            const show = q.moons.slice(0, 12);
            x.globalAlpha = a;
            show.forEach((m, j) => { const b = (j / show.length) * TAU + clock * 0.25, u = 17 * Math.cos(b), v = 6 * Math.sin(b); x.fillStyle = m.addOn ? gold : blue; disc(qx + u * 0.92 + v * 0.39, qy - u * 0.39 + v * 0.92, 1.8); });
          }
          if (((chosen && !many) || hot === q) && deep < 0.3) mark(qx, qy, G + 14, chosen);
          const at = { category: c, tool: t, planet: q };
          if (deep < 0.5) {
            spot(at, q, qx, qy, 24);
            if (!(chosen && many)) names.push({ thing: q, text: q.name, x: qx, y: qy, off: 24, size: 14, alpha: a * (1 - deep), chosen });
          }
          const near2 = clamp((M - 50) / 60);
          if (!chosen || !near2) continue;
          for (const m of q.moons) {
            const v = spots.get(m)!, mx = X(v.x), my = Y(v.y), on = m === moon, g = x.createRadialGradient(mx - 2, my - 2, 0, mx, my, 8);
            x.globalAlpha = near2 * 0.42; orbit(qx, qy, v.orbit * k);
            g.addColorStop(0, star[0]); g.addColorStop(0.4, m.addOn ? gold : blue); g.addColorStop(1, night);
            x.globalAlpha = near2; x.fillStyle = g; disc(mx, my, 6.5);
            if (!m.addOn) { x.fillStyle = sky; disc(mx, my, 2.6); } // the second sign besides color: a moon that ships with the program is hollow
            if (on || hot === m) mark(mx, my, 15, on);
            taken.push([mx - 7, my - 10, 14]);
            spot({ ...at, moon: m }, m, mx, my, 18);
            names.push({ thing: m, text: m.name, x: mx, y: my, off: 18, size: 14, alpha: near2, chosen: on });
          }
        }
      }
    }

    // Names: what is under the pointer and what is chosen first, then the rest where there is room.
    const f = frame(), first = (n: (typeof names)[number]) => (n.thing === hot ? 2 : 0) + (n.chosen || !n.off ? 1 : 0);
    x.textBaseline = 'middle'; x.lineJoin = 'round'; x.strokeStyle = sky; x.shadowColor = sky; x.lineWidth = 4;
    const write = (text: string, tx: number, ty: number, color: string) => { x.shadowBlur = 7; x.strokeText(text, tx, ty); x.shadowBlur = 0; x.fillStyle = color; x.fillText(text, tx, ty); };
    for (const n of names.sort((a, b) => first(b) - first(a))) {
      x.globalAlpha = clamp((n.alpha - 0.2) / 0.1); // a name can be read or is not there, never a ghost
      if (!x.globalAlpha) continue;
      x.font = `${n.chosen || !n.off ? 600 : 400} ${n.size}px ${FONT}`;
      const tw = x.measureText(n.text).width, mid = n.x - tw / 2;
      const tries = n.off ? [[n.x + n.off, n.y], [n.x - n.off - tw, n.y], [mid, n.y - n.off - 3], [mid, n.y + n.off + 3]] : [[mid, n.y]]; // right, left, above, below
      const fits = (tx: number) => tx >= f.x && tx + tw <= f.x + f.w;
      const at = tries.find(([tx, ty]) => fits(tx) && ty > f.y - 8 && ty < f.y + f.h + 12 && !taken.some((b) => tx < b[0] + b[2] && tx + tw > b[0] && ty - 10 < b[1] + 20 && ty + 10 > b[1]))
        ?? (first(n) ? tries.find(([tx]) => fits(tx)) ?? tries[0] : undefined);
      if (!at) continue;
      taken.push([at[0], at[1] - 10, tw]);
      write(n.text, at[0], at[1], n.chosen ? lit : ink);
      if (n.sub) { x.font = `400 13px ${FONT}`; write(n.sub, n.x - x.measureText(n.sub).width / 2, n.y + 20, soft); }
    }
    x.globalAlpha = 1;
    return moving;
  }
  function loop(now: number) { raf = 0; if (seen && draw(now)) raf = requestAnimationFrame(loop); }
  function wake() { if (!raf && seen) raf = requestAnimationFrame(loop); }

  const under = (e: MouseEvent) => {
    const b = canvas.getBoundingClientRect(), px = e.clientX - b.left, py = e.clientY - b.top, far = (s: { x: number; y: number }) => Math.hypot(s.x - px, s.y - py);
    return spotsOnScreen.filter((s) => far(s) < s.r).sort((a, c) => a.r - c.r || far(a) - far(c))[0];
  };
  const point = (thing: Thing | null) => { if (thing !== hot) { hot = thing; wake(); } };
  canvas.addEventListener('pointermove', (e) => { const s = under(e); point(s?.thing ?? null); canvas.style.cursor = s ? 'pointer' : ''; });
  canvas.addEventListener('pointerleave', () => point(null));
  canvas.addEventListener('click', (e) => { const s = under(e); if (s) pick(s.place); });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }).observe(canvas);
  build(tall());
  return { aim, point, wake };
}
