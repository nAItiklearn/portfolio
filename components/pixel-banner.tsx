"use client";

import { useEffect, useRef } from "react";

/* ─────────────────────────────────────────────────────────────
   Procedural pixel-art landscape. Rendered at low resolution and
   scaled up with `image-rendering: pixelated`. Day scene in light
   mode, night scene in dark mode. Gently animated (clouds, birds,
   waterfall, ripples, stars, fireflies); static if the user prefers
   reduced motion. Change SEED for a different landscape.
   ───────────────────────────────────────────────────────────── */

const SEED = 1729;
const H = 96; // art height in pixels
const FPS = 9;

type RGB = [number, number, number];
type Palette = {
  sky: RGB[];
  far: RGB;
  farHi: RGB;
  mid: RGB;
  midHi: RGB;
  hill: RGB;
  hillHi: RGB;
  hillTree: RGB;
  rock: RGB;
  lake: RGB;
  ripple: RGB;
  fall: RGB;
  fallHi: RGB;
  treeLight: RGB;
  treeDark: RGB;
  ground: RGB;
  orb: RGB;
  orbGlow: RGB;
  orbMark: RGB;
  cloud: RGB;
  cloudShade: RGB;
  star: RGB;
  critter: RGB;
};

const hex = (s: string): RGB => [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)];
const mix = (a: RGB, b: RGB, t: number): RGB => [
  Math.round(a[0] + (b[0] - a[0]) * t),
  Math.round(a[1] + (b[1] - a[1]) * t),
  Math.round(a[2] + (b[2] - a[2]) * t),
];
const css = (c: RGB) => `rgb(${c[0]},${c[1]},${c[2]})`;

const DAY: Palette = {
  sky: ["#4f9fe0", "#74b8ec", "#9fd0f1", "#cbe7f3", "#f3ecd2"].map(hex),
  far: hex("#a5c3d8"),
  farHi: hex("#c8dcea"),
  mid: hex("#7b9db4"),
  midHi: hex("#98b8cb"),
  hill: hex("#5a8a73"),
  hillHi: hex("#6f9d84"),
  hillTree: hex("#41705b"),
  rock: hex("#5d7486"),
  lake: hex("#5fa3c6"),
  ripple: hex("#e4f5fb"),
  fall: hex("#cde8f3"),
  fallHi: hex("#ffffff"),
  treeLight: hex("#3b7a51"),
  treeDark: hex("#24543a"),
  ground: hex("#1d432f"),
  orb: hex("#fff5c4"),
  orbGlow: hex("#fbe7a1"),
  orbMark: hex("#fff5c4"),
  cloud: hex("#ffffff"),
  cloudShade: hex("#d9e9f3"),
  star: hex("#ffffff"),
  critter: hex("#33414f"),
};

const NIGHT: Palette = {
  sky: ["#060a1b", "#0c132e", "#151d45", "#222a5a", "#36376a"].map(hex),
  far: hex("#252e5b"),
  farHi: hex("#343e78"),
  mid: hex("#1a2248"),
  midHi: hex("#262f61"),
  hill: hex("#131b37"),
  hillHi: hex("#1a2446"),
  hillTree: hex("#0e152e"),
  rock: hex("#11183a"),
  lake: hex("#121a3c"),
  ripple: hex("#7883c6"),
  fall: hex("#6875bb"),
  fallHi: hex("#c9d1ff"),
  treeLight: hex("#15213d"),
  treeDark: hex("#0b1427"),
  ground: hex("#070d1c"),
  orb: hex("#f3efd8"),
  orbGlow: hex("#3d4482"),
  orbMark: hex("#d8d3b8"),
  cloud: hex("#2c3466"),
  cloudShade: hex("#222956"),
  star: hex("#ffffff"),
  critter: hex("#ffe27a"),
};

const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function noise1d(seed: number) {
  const r = rng(seed);
  const v = Array.from({ length: 256 }, r);
  const n = (x: number) => {
    const i = Math.floor(x);
    const f = x - i;
    const s = f * f * (3 - 2 * f);
    const a = v[i & 255];
    const b = v[(i + 1) & 255];
    return a + (b - a) * s;
  };
  return (x: number) => n(x) * 0.6 + n(x * 2.1 + 17) * 0.28 + n(x * 4.3 + 51) * 0.12;
}

/** Stable pseudo-random in [0,1) from two integers. */
function hash(a: number, b: number) {
  let h = Math.imul(a, 374761393) + Math.imul(b, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

class Layer {
  data: ImageData;
  constructor(
    public w: number,
    public h: number,
  ) {
    this.data = new ImageData(w, h);
  }
  set(x: number, y: number, c: RGB) {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const i = (y * this.w + x) * 4;
    const d = this.data.data;
    d[i] = c[0];
    d[i + 1] = c[1];
    d[i + 2] = c[2];
    d[i + 3] = 255;
  }
  get(x: number, y: number): RGB | null {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return null;
    const i = (y * this.w + x) * 4;
    const d = this.data.data;
    return d[i + 3] ? [d[i], d[i + 1], d[i + 2]] : null;
  }
  toCanvas() {
    const c = document.createElement("canvas");
    c.width = this.w;
    c.height = this.h;
    c.getContext("2d")!.putImageData(this.data, 0, 0);
    return c;
  }
}

function pine(L: Layer, cx: number, by: number, h: number, light: RGB, dark: RGB) {
  const tier = Math.max(3, Math.floor(h / 3));
  for (let r = 0; r < h - 1; r++) {
    const t = Math.min(2, Math.floor(r / tier));
    const local = r - t * tier;
    const hw = Math.floor(local * 0.6) + t;
    for (let dx = -hw; dx <= hw; dx++) L.set(cx + dx, by - h + r, dx < 0 ? light : dark);
  }
  L.set(cx, by - 1, dark);
  L.set(cx, by, dark);
}

type Scene = {
  w: number;
  back: HTMLCanvasElement;
  mid: HTMLCanvasElement;
  fg: HTMLCanvasElement;
  clouds: { img: HTMLCanvasElement; x: number; y: number; speed: number }[];
  stars: { x: number; y: number }[];
  fireflies: { x: number; y: number; phase: number }[];
  fall: { cx: number; top: number; ledge: number; left: number[]; right: number[] };
  lakeY: number;
  pal: Palette;
  dark: boolean;
};

function cloudSprite(pal: Palette, r: () => number) {
  const w = 20 + Math.floor(r() * 16);
  const h = 12;
  const base = h - 2;
  const L = new Layer(w, h);
  const count = 3 + Math.floor(r() * 2);
  const puffs = Array.from({ length: count }, (_, i) => {
    const edge = Math.abs((i + 0.5) / count - 0.5) * 2; // 0 centre → 1 edge
    return { cx: Math.round(((i + 0.5) / count) * w), r: (1 - edge * 0.45) * (4 + r() * 3) };
  });
  for (let y = 0; y <= base; y++)
    for (let x = 0; x < w; x++) {
      const inside = puffs.some((p) => (x - p.cx) ** 2 + ((y - base) * 1.15) ** 2 < p.r * p.r);
      if (!inside) continue;
      const shade = y >= base - 1 || puffs.every((p) => (x + 1 - p.cx) ** 2 + ((y + 1 - base) * 1.15) ** 2 >= p.r * p.r);
      L.set(x, y, shade ? pal.cloudShade : pal.cloud);
    }
  return L.toCanvas();
}

function buildScene(w: number, dark: boolean): Scene {
  const pal = dark ? NIGHT : DAY;
  const r = rng(SEED);
  const nFar = noise1d(SEED + 1);
  const nMid = noise1d(SEED + 2);
  const nHill = noise1d(SEED + 3);
  const nBank = noise1d(SEED + 4);
  const lakeY = H - 17;

  const back = new Layer(w, H);
  const mid = new Layer(w, H);
  const fg = new Layer(w, H);

  // Sky with ordered dithering between palette bands
  const bands = pal.sky.length - 1;
  for (let y = 0; y < lakeY; y++) {
    const pos = (y / (lakeY - 1)) * bands;
    const i = Math.min(bands - 1, Math.floor(pos));
    const f = pos - i;
    for (let x = 0; x < w; x++) back.set(x, y, BAYER[y & 3][x & 3] / 16 < f ? pal.sky[i + 1] : pal.sky[i]);
  }

  const farRidge = (x: number) => Math.floor(H * 0.3 + nFar((x / H) * 3.2) * H * 0.26);
  const midRidge = (x: number) => Math.floor(H * 0.47 + nMid((x / H) * 4.6 + 9) * H * 0.2);
  const hillRidge = (x: number) => Math.floor(H * 0.67 + nHill((x / H) * 7 + 3) * H * 0.09);

  // Stars (night)
  const stars: Scene["stars"] = [];
  if (dark) {
    for (let k = 0; k < w * 0.35; k++) {
      const x = Math.floor(r() * w);
      const y = Math.floor(r() * H * 0.55);
      if (y >= farRidge(x) - 1) continue;
      stars.push({ x, y });
      back.set(x, y, mix(pal.star, pal.sky[1], 0.45));
    }
  }

  // Sun / moon with dithered glow
  const ox = Math.floor(w * 0.8);
  const oy = Math.floor(H * 0.2);
  const or = dark ? 6 : 7;
  for (let dy = -or - 4; dy <= or + 4; dy++)
    for (let dx = -or - 4; dx <= or + 4; dx++) {
      const d = Math.sqrt(dx * dx + dy * dy);
      const bx = (((ox + dx) % 4) + 4) % 4;
      const by = (((oy + dy) % 4) + 4) % 4;
      if (d <= or) back.set(ox + dx, oy + dy, pal.orb);
      else if (d <= or + 4 && BAYER[by][bx] < (or + 4 - d) * 3.2) back.set(ox + dx, oy + dy, pal.orbGlow);
    }
  if (dark)
    [
      [-2, -1],
      [1, 2],
      [2, -2],
      [-1, 3],
      [3, 1],
    ].forEach(([dx, dy]) => back.set(ox + dx, oy + dy, pal.orbMark));

  // Far mountains (lit from the left)
  for (let x = 0; x < w; x++) {
    const top = farRidge(x);
    const rising = top < farRidge(x - 1);
    for (let y = top; y < lakeY; y++) mid.set(x, y, y === top || (rising && y < top + 3) ? pal.farHi : pal.far);
  }
  // Mid mountains
  for (let x = 0; x < w; x++) {
    const top = midRidge(x);
    const rising = top < midRidge(x - 1);
    for (let y = top; y < lakeY; y++) {
      const hi = y === top || (rising && y < top + 4);
      const dither = y > top + 8 && BAYER[y & 3][x & 3] < y - top - 8;
      mid.set(x, y, hi ? pal.midHi : dither ? pal.hill : pal.mid);
    }
  }

  // Waterfall position: falls from a rocky crag into the lake
  const cx = Math.floor(w * 0.57);
  const ftop = lakeY - 30;
  const ledge = ftop + Math.floor((lakeY - ftop) * 0.5);

  // Rolling hills with distant trees
  for (let x = 0; x < w; x++) {
    const top = hillRidge(x);
    for (let y = top; y < lakeY; y++) mid.set(x, y, y < top + 2 ? pal.hillHi : pal.hill);
  }
  for (let x = 2; x < w - 2; x += 2 + Math.floor(r() * 3)) {
    if (Math.abs(x - cx) < 20 || r() > 0.55) continue;
    pine(mid, x, hillRidge(x) + 1, 4 + Math.floor(r() * 4), pal.hillTree, pal.hillTree);
  }

  // Rock crag: jagged peak that widens toward the lake, lit from the left
  const rockHi = mix(pal.rock, pal.farHi, 0.4);
  const rockDark = mix(pal.rock, pal.ground, 0.45);
  const crag = (y: number) => 6 + Math.floor((y - ftop) * 0.5);
  for (let x = cx - 22; x <= cx + 22; x++) {
    const colTop = ftop - 3 + Math.floor(hash(x, 11) * 3) + Math.floor(Math.abs(x - cx) * 0.7);
    for (let y = colTop; y < lakeY; y++) {
      const rw = crag(y);
      const dx = x - cx;
      if (Math.abs(dx) > rw) continue;
      // Outer edge dithers into the hills so the crag sits in the landscape
      const fromEdge = rw - Math.abs(dx);
      if (fromEdge < 3 && y > hillRidge(x) && BAYER[y & 3][x & 3] > fromEdge * 5) continue;
      let c = pal.rock;
      if (y === colTop) c = hash(x, 12) > 0.45 ? pal.hillHi : rockHi; // mossy rim
      else if (dx === -rw || (dx < 0 && hash(x * 7, y) > 0.8)) c = rockHi;
      else if (dx === rw || dx > rw - 2 || hash(x * 3, y * 5) > 0.86) c = rockDark;
      mid.set(x, y, c);
    }
  }

  // Cascade: narrow upper tier, ledge, wider lower tier. Edges wobble.
  const left: number[] = [];
  const right: number[] = [];
  for (let y = ftop; y < lakeY; y++) {
    const lower = y > ledge;
    const centre = lower ? cx + 1 : cx;
    const hw = lower ? 2 + (y - ledge) * 0.11 : 1.4 + (y - ftop) * 0.05;
    left[y] = Math.round(centre - hw) - (hash(y >> 1, 5) > 0.72 ? 1 : 0);
    right[y] = Math.round(centre + hw) + (hash(y >> 1, 6) > 0.72 ? 1 : 0);
  }
  const fallMid = mix(pal.fall, pal.rock, 0.35);
  for (let y = ftop; y < lakeY; y++)
    for (let x = left[y]; x <= right[y]; x++) {
      const edge = x === left[y] || x === right[y];
      const streak = hash(x, 9) > 0.72;
      mid.set(x, y, edge ? fallMid : streak ? mix(pal.fall, pal.rock, 0.15) : pal.fall);
    }
  // Crest curling over the lip
  for (let x = left[ftop] - 1; x <= right[ftop] + 1; x++) mid.set(x, ftop - 1, pal.fallHi);
  // Ledge rock poking out either side, with foam where the water hits it
  for (let x = left[ledge + 1] - 4; x <= right[ledge + 1] + 4; x++) {
    if (x >= left[ledge + 1] && x <= right[ledge + 1]) continue;
    mid.set(x, ledge + 1, rockHi);
    mid.set(x, ledge + 2, rockDark);
  }
  for (let x = left[ledge + 1] - 1; x <= right[ledge + 1] + 1; x++) {
    mid.set(x, ledge, mix(pal.fallHi, pal.fall, 0.2));
    if (hash(x, 31) > 0.4) mid.set(x, ledge - 1, mix(pal.fallHi, pal.fall, 0.35));
  }
  // Lake: compressed, tinted reflection of everything above
  for (let y = lakeY; y < H; y++) {
    const sy = lakeY - 1 - (y - lakeY) * 2;
    for (let x = 0; x < w; x++) {
      const src = mid.get(x, sy) ?? back.get(x, sy) ?? pal.lake;
      mid.set(x, y, mix(src, pal.lake, 0.55 + (y - lakeY) * 0.015));
    }
  }
  for (let x = 0; x < w; x++) mid.set(x, lakeY, mix(mid.get(x, lakeY) ?? pal.lake, pal.ripple, hash(x >> 2, 7) > 0.5 ? 0.35 : 0.18));
  // Foam where it hits the lake
  const base = Math.floor((left[lakeY - 1] + right[lakeY - 1]) / 2);
  for (let i = -8; i <= 8; i++)
    for (let dy = -2; dy <= 1; dy++)
      if (hash(i + 20, dy + 40) > 0.3 + Math.abs(i) * 0.07 + Math.abs(dy + 0.5) * 0.1)
        mid.set(base + i, lakeY + dy, mix(pal.fallHi, pal.fall, 0.3));

  // Foreground banks + pines framing both sides
  const leftEnd = Math.floor(w * 0.27);
  const rightStart = Math.floor(w * 0.75);
  const bankTop = (x: number) => {
    const edge = x < leftEnd ? 1 - x / leftEnd : (x - rightStart) / (w - rightStart);
    return Math.floor(H - 3 - nBank(x / 9) * 3 - Math.max(0, Math.min(1, edge)) * 7);
  };
  for (let x = 0; x < w; x++) {
    if (x > leftEnd && x < rightStart) continue;
    for (let y = bankTop(x); y < H; y++) fg.set(x, y, pal.ground);
  }
  const plant = (from: number, to: number, edgeAt: number) => {
    for (let x = from; x < to; x += 2 + Math.floor(r() * 3)) {
      const closeness = 1 - Math.abs(x - edgeAt) / Math.abs(to - from);
      const h = Math.floor(12 + closeness * 22 + r() * 8);
      pine(fg, x, bankTop(Math.max(0, Math.min(w - 1, x))), h, pal.treeLight, pal.treeDark);
    }
  };
  plant(-2, leftEnd + 2, 0);
  plant(rightStart - 2, w + 2, w);

  // Clouds
  const cloudCount = Math.max(3, Math.round(w / 70));
  const clouds: Scene["clouds"] = Array.from({ length: cloudCount }, (_, i) => ({
    img: cloudSprite(pal, r),
    x: (i / cloudCount) * (w + 40) + r() * 20,
    y: 1 + Math.floor(r() * H * 0.14),
    speed: 0.12 + r() * 0.12,
  }));

  // Fireflies (night)
  const fireflies = dark
    ? Array.from({ length: 16 }, () => {
        const left = r() < 0.5;
        return {
          x: left ? r() * leftEnd * 1.2 : rightStart - leftEnd * 0.2 + r() * (w - rightStart + leftEnd * 0.2),
          y: H * 0.55 + r() * H * 0.38,
          phase: Math.floor(r() * 1000),
        };
      })
    : [];

  return {
    w,
    back: back.toCanvas(),
    mid: mid.toCanvas(),
    fg: fg.toCanvas(),
    clouds,
    stars,
    fireflies,
    fall: { cx, top: ftop, ledge, left, right },
    lakeY,
    pal,
    dark,
  };
}

function draw(ctx: CanvasRenderingContext2D, s: Scene, t: number) {
  const { pal } = s;
  const px = (x: number, y: number, c: RGB) => {
    ctx.fillStyle = css(c);
    ctx.fillRect(Math.round(x), Math.round(y), 1, 1);
  };

  ctx.drawImage(s.back, 0, 0);

  // Twinkling stars
  if (s.dark)
    s.stars.forEach((st, i) => {
      if (hash(i, Math.floor(t / 4)) < 0.12) {
        px(st.x, st.y, pal.star);
        if (hash(i, 99) < 0.3) {
          px(st.x - 1, st.y, mix(pal.star, pal.sky[1], 0.6));
          px(st.x + 1, st.y, mix(pal.star, pal.sky[1], 0.6));
        }
      }
    });

  // Drifting clouds
  const span = s.w + 60;
  ctx.globalAlpha = s.dark ? 0.7 : 1;
  s.clouds.forEach((c) => {
    const x = ((((c.x + t * c.speed) % span) + span) % span) - 40;
    ctx.drawImage(c.img, Math.round(x), c.y);
  });
  ctx.globalAlpha = 1;

  // Birds (day)
  if (!s.dark)
    [0, 1, 2].forEach((i) => {
      const bx = ((t * (0.35 + i * 0.07) + i * 37) % (s.w + 30)) - 15;
      const by = H * 0.16 + i * 4 + Math.sin(t / 6 + i) * 1.5;
      const up = Math.floor(t / 3 + i) % 2 === 0;
      px(bx, by, pal.critter);
      px(bx - 1, by - (up ? 1 : 0), pal.critter);
      px(bx + 1, by - (up ? 1 : 0), pal.critter);
    });

  ctx.drawImage(s.mid, 0, 0);

  // Falling water: columns fall at slightly different speeds, faster below the ledge
  const { cx, top, ledge, left, right } = s.fall;
  const foamMid = mix(pal.fallHi, pal.fall, 0.5);
  for (let y = top; y < s.lakeY; y++)
    for (let x = left[y]; x <= right[y]; x++) {
      const speed = (1.4 + hash(x, 13) * 1.1) * (y > ledge ? 1.35 : 1);
      const p = (((y - t * speed + hash(x, 17) * 20) % 7) + 7) % 7;
      if (p < 1.4) px(x, y, pal.fallHi);
      else if (p < 2.4) px(x, y, foamMid);
    }
  // Shimmer along the crest
  for (let x = left[top] - 1; x <= right[top] + 1; x++) if (hash(x, t) > 0.6) px(x, top, pal.fallHi);

  // Spray bouncing off the ledge
  for (let k = 0; k < 7; k++) {
    const age = (t + k * 5) % 10;
    const dir = hash(k, 1) - 0.5;
    const sx = cx + 0.5 + dir * 2 * (2.5 + age * 0.5);
    const sy = ledge - Math.sin((age / 10) * Math.PI) * (1.5 + hash(k, 2) * 2);
    px(sx, sy, mix(pal.fallHi, pal.fall, age / 12));
  }

  // Mist rising where it meets the lake
  const base = (left[s.lakeY - 1] + right[s.lakeY - 1]) / 2;
  for (let k = 0; k < 22; k++) {
    const life = 12 + Math.floor(hash(k, 4) * 6);
    const age = (t + k * 7) % life;
    const dir = hash(k, 2) - 0.5;
    const mx = base + dir * 2 * (3 + age * 0.65);
    const my = s.lakeY - 1 - Math.sin((age / life) * Math.PI) * (2 + hash(k, 3) * 5);
    px(mx, my, mix(pal.fallHi, pal.lake, (age / life) * 0.6));
  }

  // Ripple rings spreading from the splash
  for (let k = 0; k < 3; k++) {
    const rr = (t * 0.5 + k * 5) % 15;
    const ry = s.lakeY + 2 + Math.floor(rr * 0.25);
    const off = 6 + rr * 1.3;
    ctx.fillStyle = css(mix(pal.ripple, pal.lake, 0.3 + rr / 22));
    ctx.fillRect(Math.round(base - off - 1), ry, 2, 1);
    ctx.fillRect(Math.round(base + off), ry, 2, 1);
  }

  // Lake ripples
  ctx.fillStyle = css(mix(pal.ripple, pal.lake, 0.45));
  const seed = Math.floor(t / 6);
  for (let k = 0; k < Math.round(s.w / 28); k++) {
    const rx = Math.floor(hash(k, seed) * s.w);
    const ry = s.lakeY + 3 + Math.floor(hash(k, seed + 50) * (H - s.lakeY - 4));
    const len = 2 + Math.floor(hash(k, seed + 9) * 3);
    ctx.fillRect(rx, ry, len, 1);
  }

  ctx.drawImage(s.fg, 0, 0);

  // Fireflies (night)
  s.fireflies.forEach((f, i) => {
    if (Math.sin((t + f.phase) / 5) <= 0.35) return;
    const fxp = f.x + Math.sin((t + f.phase) / 11) * 3;
    const fyp = f.y + Math.cos((t + f.phase) / 13) * 2;
    px(fxp, fyp, pal.critter);
    if (hash(i, Math.floor(t / 3)) > 0.6) px(fxp + 1, fyp, mix(pal.critter, pal.treeDark, 0.5));
  });
}

export function PixelBanner({ className }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let scene: Scene | null = null;
    let frame = 0;
    let raf = 0;
    let last = 0;
    let visible = true;

    const rebuild = () => {
      const { width, height } = wrap.getBoundingClientRect();
      if (!width || !height) return;
      const w = Math.max(120, Math.round((H * width) / height));
      const dark = document.documentElement.classList.contains("dark");
      if (scene && scene.w === w && scene.dark === dark) return;
      canvas.width = w;
      canvas.height = H;
      ctx.imageSmoothingEnabled = false;
      scene = buildScene(w, dark);
      draw(ctx, scene, frame);
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!scene || !visible || document.hidden || reduce.matches) return;
      if (now - last < 1000 / FPS) return;
      last = now;
      frame++;
      draw(ctx, scene, frame);
    };

    rebuild();
    raf = requestAnimationFrame(loop);

    const ro = new ResizeObserver(rebuild);
    ro.observe(wrap);
    const mo = new MutationObserver(rebuild);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(wrap);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <div ref={wrapRef} className={className}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Pixel-art landscape with mountains, a waterfall and a pine forest"
        className="block size-full"
        style={{ imageRendering: "pixelated" }}
      />
    </div>
  );
}
