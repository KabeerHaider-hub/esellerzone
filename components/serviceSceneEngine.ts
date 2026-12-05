import * as THREE from "three";

// Animated particle banners for the service pages. Every scene is made only of glowing
// orange/white points (the same family as the home page planet), animated on the CPU.
// Loaded lazily by ServiceScene, so three.js never blocks the page's first paint.

export type SceneKind =
  | "marketplace" | "ecommerce" | "website" | "mobile" | "software" | "ai"
  | "seo" | "ppc" | "social" | "branding" | "ebook";

type Out = { x: number; y: number; z: number; h: number; s: number; a: number };
type Group = { n: number; f: (i: number, t: number, o: Out) => void };
type V = [number, number, number];

const TAU = Math.PI * 2;
const frac = (x: number) => x - Math.floor(x);
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (x: number) => { x = clamp(x); return x * x * (3 - 2 * x); };
const hash = (i: number) => frac(Math.sin(i * 12.9898 + 78.233) * 43758.5453);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

/* ---------- shape helpers (static point lists) ---------- */
type P = { x: number; y: number; z: number; h: number; s: number; a: number };
class Shape {
  pts: P[] = [];
  add(x: number, y: number, z = 0, h = 0.2, s = 1.6, a = 0.8) { this.pts.push({ x, y, z, h, s, a }); return this; }
  seg(ax: number, ay: number, bx: number, by: number, step: number, z = 0, h = 0.2, s = 1.6, a = 0.8) {
    const n = Math.max(2, Math.round(Math.hypot(bx - ax, by - ay) / step));
    for (let i = 0; i <= n; i++) this.add(lerp(ax, bx, i / n), lerp(ay, by, i / n), z, h, s, a);
    return this;
  }
  rect(cx: number, cy: number, w: number, hh: number, step: number, z = 0, h = 0.2, s = 1.6, a = 0.8) {
    const x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy - hh / 2, y1 = cy + hh / 2;
    this.seg(x0, y0, x1, y0, step, z, h, s, a).seg(x1, y0, x1, y1, step, z, h, s, a).seg(x1, y1, x0, y1, step, z, h, s, a).seg(x0, y1, x0, y0, step, z, h, s, a);
    return this;
  }
  rrect(cx: number, cy: number, w: number, hh: number, r: number, step: number, z = 0, h = 0.2, s = 1.6, a = 0.8) {
    const hw = w / 2 - r, hh2 = hh / 2 - r;
    this.seg(cx - hw, cy - hh / 2, cx + hw, cy - hh / 2, step, z, h, s, a).seg(cx - hw, cy + hh / 2, cx + hw, cy + hh / 2, step, z, h, s, a);
    this.seg(cx - w / 2, cy - hh2, cx - w / 2, cy + hh2, step, z, h, s, a).seg(cx + w / 2, cy - hh2, cx + w / 2, cy + hh2, step, z, h, s, a);
    const corners: [number, number, number][] = [[cx + hw, cy + hh2, 0], [cx - hw, cy + hh2, 0.25], [cx - hw, cy - hh2, 0.5], [cx + hw, cy - hh2, 0.75]];
    const n = Math.max(3, Math.round((r * Math.PI) / 2 / step));
    for (const [qx, qy, q] of corners) for (let i = 1; i < n; i++) { const an = (q + (i / n) * 0.25) * TAU; this.add(qx + Math.cos(an) * r, qy + Math.sin(an) * r, z, h, s, a); }
    return this;
  }
  circle(cx: number, cy: number, r: number, step: number, z = 0, h = 0.2, s = 1.6, a = 0.8) {
    const n = Math.max(6, Math.round((TAU * r) / step));
    for (let i = 0; i < n; i++) this.add(cx + Math.cos((i / n) * TAU) * r, cy + Math.sin((i / n) * TAU) * r, z, h, s, a);
    return this;
  }
  fill(cx: number, cy: number, w: number, hh: number, step: number, z = 0, h = 0.2, s = 1.3, a = 0.5) {
    for (let x = cx - w / 2; x <= cx + w / 2 + 1e-6; x += step) for (let y = cy - hh / 2; y <= cy + hh / 2 + 1e-6; y += step) this.add(x, y, z, h, s, a);
    return this;
  }
}
const staticGroup = (sh: Shape, anim?: (p: P, i: number, t: number, o: Out) => void): Group => ({
  n: sh.pts.length,
  f: (i, t, o) => { const p = sh.pts[i]; o.x = p.x; o.y = p.y; o.z = p.z; o.h = p.h; o.s = p.s; o.a = p.a; anim?.(p, i, t, o); },
});
const rotY = (o: { x: number; z: number }, an: number) => { const c = Math.cos(an), s = Math.sin(an); const x = o.x * c + o.z * s; o.z = -o.x * s + o.z * c; o.x = x; };
const rotX = (o: { y: number; z: number }, an: number) => { const c = Math.cos(an), s = Math.sin(an); const y = o.y * c - o.z * s; o.z = o.y * s + o.z * c; o.y = y; };
const fib = (n: number, r: number): V[] => Array.from({ length: n }, (_, i) => {
  const y = 1 - (i / (n - 1)) * 2, rr = Math.sqrt(1 - y * y), th = i * 2.399963;
  return [Math.cos(th) * rr * r, y * r, Math.sin(th) * rr * r];
});
// Sparkles drifting upward, used by several scenes.
const sparkles = (n: number, w: number, y0: number, hgt: number, z = 0.5): Group => ({
  n, f: (i, t, o) => { const u = frac(t * (0.06 + hash(i) * 0.08) + hash(i + 9)); o.x = (hash(i + 3) - 0.5) * w + Math.sin(t + i) * 0.08; o.y = y0 + u * hgt; o.z = (hash(i + 5) - 0.5) * z; o.h = hash(i + 7) > 0.6 ? 1 : 0.2; o.s = 1.2 + hash(i) * 1.6; o.a = Math.sin(u * Math.PI) * 0.7; },
});

/* ---------- the 11 scenes ---------- */
function scene(kind: SceneKind, d: number): Group[] {
  const N = (k: number) => Math.max(8, Math.round(k * d));
  const st = 0.045 / Math.sqrt(d); // line sampling step: sparser on phones

  switch (kind) {
    case "marketplace": {
      // Globe with order routes flying between marketplace hubs.
      const R = 1.7, base = fib(N(1300), R);
      const spin = (o: Out, t: number) => { rotY(o, t * 0.14); rotX(o, 0.35); };
      const hubs: V[] = [[-0.55, 0.62, 0.56], [0.7, 0.35, 0.62], [0.2, -0.45, 0.87], [-0.85, -0.2, 0.48], [0.45, 0.85, -0.28]].map((v) => { const l = Math.hypot(...v); return [v[0] / l * R, v[1] / l * R, v[2] / l * R] as V; });
      const routes: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [4, 1], [3, 4]];
      const arcPt = (a: V, b: V, u: number, o: Out) => {
        let x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u), z = lerp(a[2], b[2], u);
        const l = Math.hypot(x, y, z) || 1, k = (R * (1 + 0.32 * Math.sin(Math.PI * u))) / l;
        o.x = x * k; o.y = y * k; o.z = z * k;
      };
      const depth = (o: Out) => 0.25 + 0.75 * ((o.z / R + 1) / 2);
      const TR = 26;
      return [
        { n: base.length, f: (i, t, o) => { [o.x, o.y, o.z] = base[i]; spin(o, t); o.h = 0.12 + 0.3 * hash(i); o.s = 1.4; o.a = depth(o) * 0.55; } },
        { n: routes.length * 50, f: (i, t, o) => { const r = routes[Math.floor(i / 50)]; arcPt(hubs[r[0]], hubs[r[1]], (i % 50) / 49, o); spin(o, t); o.h = 0.7; o.s = 1.1; o.a = depth(o) * 0.22; } },
        { n: routes.length * TR, f: (i, t, o) => { const k = Math.floor(i / TR), j = i % TR, r = routes[k]; const u = frac(t * 0.2 + k * 0.23) - j * 0.011; if (u < 0) { o.a = 0; o.x = o.y = o.z = 0; o.h = o.s = 0; return; } arcPt(hubs[r[0]], hubs[r[1]], u, o); spin(o, t); o.h = 1; o.s = 3 - j * 0.08; o.a = (1 - j / TR) * depth(o); } },
        { n: hubs.length * 20, f: (i, t, o) => { const k = Math.floor(i / 20), j = i % 20; [o.x, o.y, o.z] = hubs[k]; spin(o, t); const ph = frac(t * 0.6 + k * 0.2), an = (j / 20) * TAU; if (j === 0) { o.s = 6; o.a = depth(o); } else { o.x += Math.cos(an) * (0.05 + ph * 0.28); o.y += Math.sin(an) * (0.05 + ph * 0.28); o.s = 1.6; o.a = (1 - ph) * depth(o); } o.h = 1; } },
      ];
    }

    case "ecommerce": {
      // Product boxes streaming into a glowing cart.
      const cart = new Shape();
      for (const z of [-0.22, 0.22]) {
        cart.seg(-1.75, 1.0, -1.3, 1.0, st, z, 0.3).seg(-1.3, 1.0, -1.05, 0.55, st, z, 0.3);
        cart.seg(-1.15, 0.55, 1.35, 0.55, st, z, 0.35).seg(1.35, 0.55, 1.05, -0.45, st, z, 0.35).seg(1.05, -0.45, -0.85, -0.45, st, z, 0.35).seg(-0.85, -0.45, -1.15, 0.55, st, z, 0.35);
        cart.seg(-0.85, -0.45, -0.95, -0.7, st, z, 0.3).seg(-0.95, -0.7, 1.0, -0.7, st, z, 0.3);
        cart.circle(-0.6, -0.92, 0.17, st, z, 0.9, 1.8).circle(0.8, -0.92, 0.17, st, z, 0.9, 1.8);
        for (const y of [0.22, -0.12]) cart.seg(-1.04 + (0.55 - y) * 0.0, y, 1.2 - (0.55 - y) * 0.3, y, st * 1.6, z, 0.12, 1.2, 0.4);
      }
      for (let x = -0.55; x <= 1.0; x += 0.5) cart.seg(x, 0.55, x - 0.05, -0.45, st * 1.6, 0, 0.12, 1.2, 0.35);
      const B = 6, per = N(56);
      const cube: V[] = [];
      for (let e = 0; e < 12; e++) {
        const ax = e < 4 ? 0 : e < 8 ? 1 : 2, a = e % 4;
        const s1 = a & 1 ? 1 : -1, s2 = a & 2 ? 1 : -1;
        for (let j = 0; j < per / 12; j++) { const u = (j / (per / 12)) * 2 - 1; cube.push(ax === 0 ? [u, s1, s2] : ax === 1 ? [s1, u, s2] : [s1, s2, u]); }
      }
      return [
        staticGroup(cart, (_p, i, t, o) => { rotY(o, Math.sin(t * 0.3) * 0.35 - 0.2); o.y -= 0.25; o.a *= 0.75 + 0.25 * Math.sin(t * 2 + i * 0.05); }),
        { n: B * cube.length, f: (i, t, o) => {
          const k = Math.floor(i / cube.length), c = cube[i % cube.length], u = frac(t * 0.16 + k / B);
          const sz = 0.17, an = t * 1.3 + k;
          let x = c[0] * sz, y = c[1] * sz, z = c[2] * sz;
          const cx = x * Math.cos(an) + z * Math.sin(an); z = -x * Math.sin(an) + z * Math.cos(an); x = cx;
          let px: number, py: number, a = 1;
          if (u < 0.72) { const v = ease(u / 0.72); px = lerp(-3.4, 0.15 + (k % 3 - 1) * 0.35, v); py = 1.9 + Math.sin(v * Math.PI) * 0.6 - v * 0.5; }
          else { const v = (u - 0.72) / 0.28; px = 0.15 + (k % 3 - 1) * 0.35; py = 1.4 - v * 1.35; a = 1 - ease((v - 0.6) / 0.4); }
          o.x = px + x; o.y = py + y - 0.25; o.z = z; rotY(o, Math.sin(t * 0.3) * 0.35 - 0.2);
          o.h = 1; o.s = 2; o.a = a * clamp(u * 8);
        } },
        sparkles(N(110), 2.4, -0.5, 2.6),
      ];
    }

    case "website": {
      // Browser windows assembling from particles, with a scan line.
      const wins: { sh: Shape; z: number; dx: number; dy: number }[] = [];
      const make = (full: boolean) => {
        const sh = new Shape();
        sh.rrect(0, 0, 3.0, 2.0, 0.08, st, 0, 0.35, 1.6, 0.85);
        sh.seg(-1.5, 0.72, 1.5, 0.72, st, 0, 0.25, 1.3, 0.6);
        for (let k = 0; k < 3; k++) sh.circle(-1.32 + k * 0.14, 0.86, 0.035, 0.02, 0, 1, 1.6, 1);
        sh.rrect(0.35, 0.86, 1.6, 0.14, 0.06, st, 0, 0.2, 1.2, 0.5);
        if (full) {
          sh.fill(-0.65, 0.25, 1.3, 0.6, st * 1.7, 0, 0.85, 1.4, 0.55);
          for (let r = 0; r < 4; r++) sh.seg(0.25, 0.48 - r * 0.15, 1.3 - (r % 2) * 0.35, 0.48 - r * 0.15, st * 1.2, 0, 0.1, 1.2, 0.6);
          for (let c = 0; c < 3; c++) sh.rect(-0.95 + c * 0.95, -0.5, 0.8, 0.55, st, 0, 0.3, 1.3, 0.7);
          sh.rrect(-0.95, -0.5, 0.4, 0.14, 0.06, st, 0, 1, 1.5, 0.9);
        }
        return sh;
      };
      wins.push({ sh: make(false), z: -0.9, dx: -0.55, dy: 0.45 }, { sh: make(false), z: -0.45, dx: -0.28, dy: 0.22 }, { sh: make(true), z: 0, dx: 0, dy: 0 });
      const groups: Group[] = wins.map((w, wi) => ({
        n: w.sh.pts.length,
        f: (i, t, o) => {
          const p = w.sh.pts[i], cyc = frac((t + 2.2) / 11) * 11;
          const k = ease((cyc - wi * 0.5 - hash(i + wi * 999) * 1.2) / 1.6) * (1 - ease((cyc - 9.4 - hash(i) * 0.6) / 1.2));
          const r = 3.5 + hash(i + 1) * 2, th = hash(i + 2) * TAU, ph = hash(i + 4) * Math.PI;
          const sx = Math.cos(th) * Math.sin(ph) * r, sy = Math.cos(ph) * r * 0.6, sz = Math.sin(th) * Math.sin(ph) * r;
          o.x = lerp(sx, p.x + w.dx, k); o.y = lerp(sy, p.y + w.dy + Math.sin(t * 0.6 + wi) * 0.05, k); o.z = lerp(sz, p.z + w.z, k);
          rotY(o, -0.32 + Math.sin(t * 0.25) * 0.08);
          o.h = p.h; o.s = p.s; o.a = p.a * (0.25 + 0.75 * k) * (wi === 2 ? 1 : 0.55);
        },
      }));
      groups.push({ n: N(70), f: (i, t, o) => { const cyc = frac((t + 2.2) / 11) * 11; const vis = clamp((cyc - 3) * 2) * (1 - clamp((cyc - 9.2) * 2)); o.x = -1.45 + (i / N(70)) * 2.9; o.y = 0.65 - frac(t * 0.35) * 1.55; o.z = 0.01; rotY(o, -0.32 + Math.sin(t * 0.25) * 0.08); o.h = 1; o.s = 1.8; o.a = vis * 0.9; } });
      return groups;
    }

    case "mobile": {
      // A phone with app icons on screen and more icons orbiting around it.
      const ph = new Shape();
      ph.rrect(0, 0, 1.45, 2.85, 0.22, st, 0, 0.4, 1.7, 0.9).rrect(0, 0, 1.28, 2.62, 0.14, st * 1.4, 0, 0.15, 1.2, 0.45);
      ph.rrect(0, 1.18, 0.4, 0.09, 0.04, 0.02, 0, 0.6, 1.4, 0.8);
      const icons: Shape[] = [];
      for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const s = new Shape(); s.rrect(-0.38 + c * 0.38, 0.75 - r * 0.42, 0.26, 0.26, 0.06, st * 0.9, 0.02, 0.3, 1.4, 0.8); icons.push(s); }
      const flat = icons.flatMap((s, k) => s.pts.map((p) => ({ ...p, k })));
      const orb = new Shape(); orb.rrect(0, 0, 0.3, 0.3, 0.08, 0.03, 0, 1, 1.6, 0.9).fill(0, 0, 0.12, 0.12, 0.06, 0, 1, 1.6, 0.9);
      const K = 7, tilt = (o: Out, t: number) => { rotY(o, Math.sin(t * 0.4) * 0.4); rotX(o, -0.12); };
      return [
        staticGroup(ph, (_p, _i, t, o) => tilt(o, t)),
        { n: flat.length, f: (i, t, o) => { const p = flat[i]; o.x = p.x; o.y = p.y; o.z = p.z; tilt(o, t); const pulse = Math.max(0, Math.sin(t * 1.4 - p.k * 0.9)); o.h = 0.2 + 0.8 * pulse; o.s = p.s; o.a = 0.35 + 0.6 * pulse; } },
        { n: K * orb.pts.length, f: (i, t, o) => { const k = Math.floor(i / orb.pts.length), p = orb.pts[i % orb.pts.length], an = t * 0.32 + (k / K) * TAU; o.x = Math.cos(an) * 2.1 + p.x; o.y = Math.sin(an) * 0.5 + 0.15 + p.y; o.z = Math.sin(an) * 1.3; rotX(o, -0.12); o.h = 1; o.s = p.s; o.a = 0.3 + 0.7 * ((o.z / 1.3 + 1) / 2); } },
        sparkles(N(80), 4.4, -1.6, 3.4, 1.5),
      ];
    }

    case "software": {
      // A live dashboard: panels, bar chart, line chart and a progress ring.
      const frame = new Shape();
      frame.rrect(0, 0, 4.2, 2.7, 0.1, st, 0, 0.35, 1.6, 0.85).seg(-2.1, 1.0, 2.1, 1.0, st, 0, 0.2, 1.2, 0.5);
      frame.seg(-1.15, 1.0, -1.15, -1.35, st, 0, 0.15, 1.2, 0.4);
      for (let r = 0; r < 4; r++) frame.rrect(-1.65, 0.65 - r * 0.5, 0.75, 0.3, 0.05, st, 0, r === 1 ? 1 : 0.25, 1.3, 0.7);
      frame.rect(0.0, 0.4, 1.9, 1.0, st, 0, 0.2, 1.2, 0.5).rect(1.55, 0.4, 0.8, 1.0, st, 0, 0.2, 1.2, 0.5).rect(0.45, -0.75, 2.8, 0.95, st, 0, 0.2, 1.2, 0.5);
      for (let k = 0; k < 3; k++) frame.circle(-1.9 + k * 0.14, 1.17, 0.035, 0.02, 0, 1, 1.5, 1);
      const bars = 9, perBar = N(34);
      const tilt = (o: Out, t: number) => { rotY(o, -0.35 + Math.sin(t * 0.2) * 0.1); rotX(o, -0.12); };
      return [
        staticGroup(frame, (_p, _i, t, o) => tilt(o, t)),
        { n: bars * perBar, f: (i, t, o) => { const b = Math.floor(i / perBar), j = i % perBar, hgt = 0.2 + 0.65 * (0.5 + 0.5 * Math.sin(t * 1.1 + b * 0.8)); const col = j % 3, row = Math.floor(j / 3), rows = Math.ceil(perBar / 3); o.x = -0.82 + b * 0.2 + col * 0.04; o.y = -0.05 + (row / rows) * hgt; o.z = 0; tilt(o, t); o.h = row / rows > 0.75 ? 1 : 0.55; o.s = 1.5; o.a = 0.8; } },
        { n: N(160), f: (i, t, o) => { const u = i / N(160); o.x = -0.9 + u * 2.7; o.y = -0.78 + Math.sin(u * 7 + t * 1.2) * 0.18 + Math.sin(u * 15 - t) * 0.06 + u * 0.2; o.z = 0; tilt(o, t); const head = frac(t * 0.25); o.h = Math.abs(u - head) < 0.04 ? 1 : 0.75; o.s = Math.abs(u - head) < 0.02 ? 3.5 : 1.6; o.a = 0.9; } },
        { n: N(90), f: (i, t, o) => { const u = i / N(90), an = u * TAU + Math.PI / 2; o.x = 1.55 + Math.cos(an) * 0.3; o.y = 0.35 + Math.sin(an) * 0.3; o.z = 0; tilt(o, t); const fill = 0.35 + 0.5 * (0.5 + 0.5 * Math.sin(t * 0.7)); o.h = u < fill ? 1 : 0.1; o.s = u < fill ? 2.2 : 1.3; o.a = u < fill ? 1 : 0.4; } },
        sparkles(N(90), 4.4, -1.5, 3.2, 1),
      ];
    }

    case "ai": {
      // A neural network with pulses travelling through its layers.
      const layers = [4, 6, 6, 3], xs = [-1.9, -0.65, 0.65, 1.9];
      const nodes: V[][] = layers.map((n, l) => Array.from({ length: n }, (_, k) => [xs[l], ((k - (n - 1) / 2) * 0.55), (hash(l * 10 + k) - 0.5) * 0.6] as V));
      const edges: [V, V][] = [];
      for (let l = 0; l < 3; l++) for (const a of nodes[l]) for (const b of nodes[l + 1]) edges.push([a, b]);
      const all = nodes.flat(), ES = N(14), P = 36, TR = 7;
      const spin = (o: Out, t: number) => { rotY(o, Math.sin(t * 0.22) * 0.45); };
      const pathOf = (k: number, cyc: number) => nodes.map((ly, l) => ly[Math.floor(hash(k * 7.1 + l * 3.3 + cyc * 1.7) * ly.length)]);
      return [
        { n: edges.length * ES, f: (i, t, o) => { const [a, b] = edges[Math.floor(i / ES)], u = (i % ES) / (ES - 1); o.x = lerp(a[0], b[0], u); o.y = lerp(a[1], b[1], u); o.z = lerp(a[2], b[2], u); spin(o, t); o.h = 0.25; o.s = 1.1; o.a = 0.2; } },
        { n: all.length * 16, f: (i, t, o) => { const k = Math.floor(i / 16), j = i % 16, n = all[k]; const glow = Math.max(0, Math.sin(t * 1.6 + k * 1.3)); if (j === 0) { o.x = n[0]; o.y = n[1]; o.z = n[2]; o.s = 5 + glow * 3; } else { const an = (j / 15) * TAU; o.x = n[0] + Math.cos(an) * 0.12; o.y = n[1] + Math.sin(an) * 0.12; o.z = n[2]; o.s = 1.4; } spin(o, t); o.h = 0.3 + 0.7 * glow; o.a = 0.6 + 0.4 * glow; } },
        { n: P * TR, f: (i, t, o) => { const k = Math.floor(i / TR), j = i % TR; const v = t * 0.35 + k / P, cyc = Math.floor(v); let u = frac(v) * 3 - j * 0.03; if (u < 0) { o.a = 0; o.x = o.y = o.z = o.h = o.s = 0; return; } const path = pathOf(k, cyc), s = Math.min(2, Math.floor(u)), w = u - s, a = path[s], b = path[s + 1]; o.x = lerp(a[0], b[0], w); o.y = lerp(a[1], b[1], w); o.z = lerp(a[2], b[2], w); spin(o, t); o.h = 1; o.s = 3.2 - j * 0.3; o.a = 1 - j / TR; } },
        sparkles(N(70), 5, -1.8, 3.6, 1.2),
      ];
    }

    case "seo": {
      // A search bar being typed into, with ranking bars climbing to number one.
      const bar = new Shape();
      bar.rrect(0, 1.45, 3.7, 0.56, 0.28, st, 0, 0.45, 1.7, 0.95).circle(-1.5, 1.47, 0.12, 0.025, 0, 1, 1.6, 1).seg(-1.42, 1.39, -1.32, 1.29, 0.02, 0, 1, 1.6, 1);
      bar.seg(-2.0, -1.45, 2.0, -1.45, st, 0, 0.25, 1.3, 0.6);
      const B = 7, per = N(42);
      return [
        staticGroup(bar, (_p, _i, t, o) => rotY(o, Math.sin(t * 0.25) * 0.25)),
        { n: N(70), f: (i, t, o) => { const u = i / N(70), prog = clamp(frac(t / 6) * 1.6); o.x = -1.2 + u * 2.3; o.y = 1.45 + (hash(i) - 0.5) * 0.09; o.z = 0; rotY(o, Math.sin(t * 0.25) * 0.25); o.h = 0.2; o.s = 1.5; o.a = u < prog ? 0.9 : 0; } },
        { n: 6, f: (i, t, o) => { const prog = clamp(frac(t / 6) * 1.6); o.x = -1.2 + prog * 2.3 + 0.05; o.y = 1.36 + i * 0.035; o.z = 0; rotY(o, Math.sin(t * 0.25) * 0.25); o.h = 1; o.s = 1.6; o.a = Math.sin(t * 8) > 0 ? 1 : 0; } },
        { n: B * per, f: (i, t, o) => { const b = Math.floor(i / per), j = i % per, cols = 3, rows = Math.ceil(per / cols), col = j % cols, row = Math.floor(j / cols); const grow = ease(frac(t / 6) * 1.4), hgt = (0.35 + 0.33 * b) * (0.25 + 0.75 * grow); o.x = -1.65 + b * 0.55 + col * 0.09; o.y = -1.4 + (row / rows) * hgt; o.z = 0; rotY(o, Math.sin(t * 0.25) * 0.25); const top = row / rows > 0.82; o.h = b === B - 1 ? 1 : top ? 0.8 : 0.25; o.s = top ? 1.9 : 1.4; o.a = 0.85; } },
        { n: N(26), f: (i, t, o) => { const grow = ease(frac(t / 6) * 1.4), an = (i / N(26)) * TAU, r = 0.08 + frac(t * 0.8) * 0.3; o.x = -1.65 + 6 * 0.55 + 0.09 + Math.cos(an) * r; o.y = -1.4 + (0.35 + 0.33 * 6) * (0.25 + 0.75 * grow) + 0.12 + Math.sin(an) * r; o.z = 0; rotY(o, Math.sin(t * 0.25) * 0.25); o.h = 1; o.s = 1.6; o.a = (1 - frac(t * 0.8)) * grow; } },
        { n: N(110), f: (i, t, o) => { const u = i / N(110); o.x = -1.9 + u * 3.6; o.y = -1.15 + Math.pow(u, 1.6) * 2.0 + Math.sin(u * 9 + t) * 0.05; o.z = 0.3; rotY(o, Math.sin(t * 0.25) * 0.25); const head = frac(t * 0.2); o.h = 1; o.s = Math.abs(u - head) < 0.03 ? 3 : 1.2; o.a = 0.35 + (Math.abs(u - head) < 0.05 ? 0.6 : 0); } },
      ];
    }

    case "ppc": {
      // Target rings with ad clicks flying in to the bullseye.
      const rings = [0.35, 0.8, 1.25, 1.7], K = 26, TR = 8;
      const tilt = (o: Out, t: number) => { rotY(o, Math.sin(t * 0.3) * 0.3); rotX(o, Math.sin(t * 0.21) * 0.15); };
      return [
        { n: rings.length * N(120), f: (i, t, o) => { const r = Math.floor(i / N(120)), u = (i % N(120)) / N(120), an = u * TAU + t * (r % 2 ? -0.25 : 0.2); const dash = Math.sin(u * TAU * (6 + r * 4)) > -0.2; o.x = Math.cos(an) * rings[r]; o.y = Math.sin(an) * rings[r]; o.z = 0; tilt(o, t); o.h = r === 0 ? 1 : 0.35; o.s = 1.6; o.a = dash ? 0.85 : 0.12; } },
        { n: N(80), f: (i, t, o) => { const u = i / N(80), v = i < N(40); o.x = v ? (u * 2 - 0.5) * 4.2 : 0; o.y = v ? 0 : (u * 2 - 1.5) * 4.2; o.z = 0; tilt(o, t); o.h = 0.2; o.s = 1.1; o.a = Math.abs(o.x) + Math.abs(o.y) < 0.4 ? 0 : 0.3; } },
        { n: K * TR, f: (i, t, o) => { const k = Math.floor(i / TR), j = i % TR; const u = clamp(frac(t * 0.3 + k / K) - j * 0.012), th = hash(k) * TAU, R0 = 4 + hash(k + 1) * 1.5, e = u * u; o.x = Math.cos(th) * R0 * (1 - e); o.y = Math.sin(th) * R0 * (1 - e) * 0.8; o.z = (hash(k + 2) - 0.3) * 2 * (1 - e); tilt(o, t); o.h = 1; o.s = 2.6 - j * 0.2; o.a = (1 - j / TR) * (u > 0.97 ? 0 : 1) * clamp(u * 6); } },
        { n: N(48), f: (i, t, o) => { const an = (i / N(48)) * TAU, ph = frac(t * 1.2), r = 0.1 + ph * 0.55; o.x = Math.cos(an) * r; o.y = Math.sin(an) * r; o.z = 0; tilt(o, t); o.h = 1; o.s = 1.8; o.a = 1 - ph; } },
        { n: 1, f: (_i, t, o) => { o.x = 0; o.y = 0; o.z = 0; tilt(o, t); o.h = 1; o.s = 9 + Math.sin(t * 4) * 2; o.a = 1; } },
      ];
    }

    case "social": {
      // A network of profiles, messages moving between them and likes bubbling up.
      const nodes = fib(14, 1.75), links: [number, number][] = [];
      nodes.forEach((a, i) => nodes.map((b, j) => [j, Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])] as const).filter(([j]) => j > i).sort((x, y) => x[1] - y[1]).slice(0, 2).forEach(([j]) => links.push([i, j])));
      const LS = N(22), heart: [number, number][] = [];
      for (let k = 0; k < N(34); k++) { const a = (k / N(34)) * TAU; heart.push([16 * Math.sin(a) ** 3 * 0.012, (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 0.012]); }
      const H = 9, spin = (o: Out, t: number) => { rotY(o, t * 0.12); rotX(o, 0.2); };
      const depth = (o: Out) => 0.3 + 0.7 * ((o.z / 1.75 + 1) / 2);
      return [
        { n: links.length * LS, f: (i, t, o) => { const [a, b] = links[Math.floor(i / LS)], u = (i % LS) / (LS - 1), A = nodes[a], Bn = nodes[b]; o.x = lerp(A[0], Bn[0], u); o.y = lerp(A[1], Bn[1], u); o.z = lerp(A[2], Bn[2], u); spin(o, t); o.h = 0.25; o.s = 1.1; o.a = 0.22 * depth(o); } },
        { n: links.length, f: (i, t, o) => { const [a, b] = links[i], u = frac(t * 0.35 + hash(i) * 3), A = nodes[a], Bn = nodes[b]; o.x = lerp(A[0], Bn[0], u); o.y = lerp(A[1], Bn[1], u); o.z = lerp(A[2], Bn[2], u); spin(o, t); o.h = 1; o.s = 3.2; o.a = depth(o); } },
        { n: nodes.length * 20, f: (i, t, o) => { const k = Math.floor(i / 20), j = i % 20, n = nodes[k]; o.x = n[0]; o.y = n[1]; o.z = n[2]; spin(o, t); if (j < 14) { const an = (j / 14) * TAU; o.x += Math.cos(an) * 0.16; o.y += Math.sin(an) * 0.16; o.s = 1.4; } else if (j < 19) { const an = ((j - 14) / 4) * Math.PI; o.x += Math.cos(an) * 0.06; o.y += 0.03 + Math.sin(an) * 0.05 - 0.02; o.s = 1.3; } else { o.y += 0.06; o.s = 2.4; } o.h = k % 3 === 0 ? 1 : 0.35; o.a = depth(o); } },
        { n: H * heart.length, f: (i, t, o) => { const k = Math.floor(i / heart.length), p = heart[i % heart.length], u = frac(t * 0.22 + k / H), n = nodes[(k * 5) % nodes.length]; const base = { x: n[0], y: n[1], z: n[2] } as Out; spin(base, t); const sc = 0.6 + u * 0.8; o.x = base.x + p[0] * sc + Math.sin(u * 6 + k) * 0.08; o.y = base.y + 0.2 + u * 1.3 + p[1] * sc; o.z = base.z + 0.3; o.h = 1; o.s = 1.7; o.a = Math.sin(u * Math.PI) * 0.95; } },
      ];
    }

    case "branding": {
      // Particles morphing between brand shapes.
      const M = N(1500);
      const shapes: V[][] = [
        fib(M, 1.45),
        Array.from({ length: M }, (_, i) => { const u = hash(i) * TAU, v = hash(i + 1) * TAU; return [(1.25 + 0.42 * Math.cos(v)) * Math.cos(u), 0.42 * Math.sin(v), (1.25 + 0.42 * Math.cos(v)) * Math.sin(u)] as V; }),
        Array.from({ length: M }, (_, i) => { const f = Math.floor(hash(i) * 6), a = hash(i + 1) * 2 - 1, b = hash(i + 2) * 2 - 1, s = 1.05; const p: V = f < 2 ? [f ? s : -s, a * s, b * s] : f < 4 ? [a * s, f === 3 ? s : -s, b * s] : [a * s, b * s, f === 5 ? s : -s]; return p; }),
        Array.from({ length: M }, (_, i) => { const u = (i / M) * TAU * 3, r = 1.0 + 0.4 * Math.cos(1.5 * u); return [r * Math.cos(u), 0.4 * Math.sin(1.5 * u) + (hash(i) - 0.5) * 0.08, r * Math.sin(u)] as V; }),
      ];
      return [
        { n: M, f: (i, t, o) => { const per = 4, c = t / per, s = Math.floor(c) % shapes.length, nx = (s + 1) % shapes.length, k = ease((frac(c) - 0.65) / 0.35); const a = shapes[s][i], b = shapes[nx][i]; o.x = lerp(a[0], b[0], k); o.y = lerp(a[1], b[1], k); o.z = lerp(a[2], b[2], k); rotY(o, t * 0.3); rotX(o, 0.35 + Math.sin(t * 0.2) * 0.15); o.h = 0.5 + 0.5 * Math.sin(o.y * 2.5 + t * 1.5 + hash(i)); o.s = 1.4 + hash(i + 3) * 1.4; o.a = 0.35 + 0.6 * ((o.z / 1.5 + 1) / 2); } },
        { n: N(140), f: (i, t, o) => { const an = (i / N(140)) * TAU + t * 0.15; o.x = Math.cos(an) * 2.15; o.y = Math.sin(an) * 0.35; o.z = Math.sin(an) * 0.9; rotX(o, 0.35); o.h = i % 7 === 0 ? 1 : 0.3; o.s = i % 7 === 0 ? 2.6 : 1.2; o.a = 0.5; } },
      ];
    }

    case "ebook": {
      // An open book of light with a page turning.
      const W = 1.85, Hh = 1.25;
      const page = (side: number) => { const sh = new Shape(); const curve = (x: number) => 0.28 * Math.sin((Math.abs(x) / W) * Math.PI * 0.9);
        const addP = (x: number, y: number, h: number, s: number, a: number) => sh.add(x, y, curve(x), h, s, a);
        for (let x = 0; x <= W + 1e-6; x += st) { addP(side * x, Hh, 0.4, 1.6, 0.9); addP(side * x, -Hh, 0.4, 1.6, 0.9); }
        for (let y = -Hh; y <= Hh + 1e-6; y += st) addP(side * W, y, 0.4, 1.6, 0.9);
        for (let r = 0; r < 9; r++) { const y = Hh - 0.28 - r * 0.24, len = r % 4 === 3 ? 0.9 : 1.45; for (let x = 0.2; x <= 0.2 + len; x += st * 1.1) addP(side * x, y, 0.1, 1.2, 0.55); }
        return sh; };
      const L = page(-1), R = page(1), tilt = (o: Out, t: number) => { rotX(o, -0.75); rotY(o, Math.sin(t * 0.25) * 0.25); o.y -= 0.2; };
      const flipN = N(320);
      return [
        staticGroup(L, (_p, _i, t, o) => tilt(o, t)),
        staticGroup(R, (_p, _i, t, o) => tilt(o, t)),
        { n: N(60), f: (i, t, o) => { o.x = 0; o.y = -Hh + (i / N(60)) * 2 * Hh; o.z = 0; tilt(o, t); o.h = 1; o.s = 1.8; o.a = 0.9; } },
        { n: flipN, f: (i, t, o) => { const ph = ease(frac(t / 4.5) * 1.25), an = ph * Math.PI; const u = hash(i) * W, y = (hash(i + 1) * 2 - 1) * Hh; const edge = i % 4 === 0; const uu = edge ? W : u; const lift = Math.sin(an) * 0.35 * (uu / W); o.x = Math.cos(an) * uu; o.z = Math.sin(an) * uu + lift; o.y = edge ? (i / flipN) * 2 * Hh - Hh : y; tilt(o, t); o.h = edge ? 1 : 0.35; o.s = edge ? 1.8 : 1.2; o.a = (edge ? 0.95 : 0.35) * (ph < 0.999 ? 1 : 0); } },
        sparkles(N(120), 3.6, -0.6, 2.8, 1),
      ];
    }
  }
}

/* ---------- renderer ---------- */
const vert = /* glsl */ `
attribute float aHeat; attribute float aSize; attribute float aAlpha;
uniform float uPixel; uniform float uFade;
varying float vHeat; varying float vAlpha;
void main(){
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aSize * 2.4 * uPixel * (7.0 / -mv.z);
  vHeat = aHeat; vAlpha = aAlpha * uFade;
}`;
const frag = /* glsl */ `
varying float vHeat; varying float vAlpha;
void main(){
  float d = length(gl_PointCoord - 0.5);
  if(d > 0.5) discard;
  float glow = smoothstep(0.5, 0.0, d);
  vec3 col = mix(vec3(1.0, 0.93, 0.86) * 0.8, vec3(1.0, 0.35, 0.05), vHeat);
  float core = smoothstep(0.18, 0.0, d);
  gl_FragColor = vec4(col + core * 0.35, (glow * 0.85 + core * 0.6) * vAlpha);
}`;

/** Renders the scene for `kind` into `el`. Returns a cleanup function. */
/** True when WebGL runs on the CPU (SwiftShader, llvmpipe, Microsoft Basic Render): too slow for this scene. */
function isSoftwareGL(r: THREE.WebGLRenderer): boolean {
  try {
    const gl = r.getContext();
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const name = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
  } catch {
    return false;
  }
}

export function startServiceScene(el: HTMLDivElement, kind: SceneKind): () => void {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = window.matchMedia("(max-width: 767px)").matches;
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance", failIfMajorPerformanceCaveat: true });
  } catch {
    return () => {}; // no fast WebGL (software rendering): keep the static banner
  }
  if (isSoftwareGL(renderer)) {
    renderer.dispose();
    return () => {};
  }
  const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
  renderer.setPixelRatio(dpr);
  el.appendChild(renderer.domElement);
  renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%";

  const sc = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
  camera.position.set(0, 0, 7);

  const groups = scene(kind, small ? 0.55 : 1);
  const total = groups.reduce((s, g) => s + g.n, 0);
  const pos = new Float32Array(total * 3), heat = new Float32Array(total), size = new Float32Array(total), alpha = new Float32Array(total);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute("aHeat", new THREE.BufferAttribute(heat, 1).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute("aSize", new THREE.BufferAttribute(size, 1).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute("aAlpha", new THREE.BufferAttribute(alpha, 1).setUsage(THREE.DynamicDrawUsage));
  const mat = new THREE.ShaderMaterial({
    vertexShader: vert, fragmentShader: frag, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uPixel: { value: dpr }, uFade: { value: 0 } },
  });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  const holder = new THREE.Group();
  holder.add(pts);
  sc.add(holder);

  const o: Out = { x: 0, y: 0, z: 0, h: 0, s: 0, a: 0 };
  const write = (t: number) => {
    let idx = 0;
    for (const g of groups) for (let i = 0; i < g.n; i++, idx++) {
      g.f(i, t, o);
      pos[idx * 3] = o.x; pos[idx * 3 + 1] = o.y; pos[idx * 3 + 2] = o.z;
      heat[idx] = o.h; size[idx] = o.s; alpha[idx] = o.a;
    }
    for (const k of ["position", "aHeat", "aSize", "aAlpha"]) (geo.getAttribute(k) as THREE.BufferAttribute).needsUpdate = true;
  };

  const resize = () => {
    const w = el.clientWidth, h = el.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    // Desktop: sit to the right of the headline. Phones: centred, smaller and dimmer behind the text.
    if (w >= 1024) { holder.position.set(Math.min(3.0, camera.aspect * 1.2), -0.3, 0); holder.scale.setScalar(0.84); }
    else if (w >= 768) { holder.position.set(camera.aspect * 1.1, 0, 0); holder.scale.setScalar(0.85); }
    else { holder.position.set(0, 0.2, 0); holder.scale.setScalar(Math.min(1, camera.aspect * 1.4)); }
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(el);

  const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  const onMove = (e: PointerEvent) => { mouse.x = e.clientX / window.innerWidth - 0.5; mouse.y = e.clientY / window.innerHeight - 0.5; };
  window.addEventListener("pointermove", onMove, { passive: true });

  const maxA = small ? 0.8 : 1;
  if (reduce) {
    mat.uniforms.uFade.value = maxA;
    write(2.5);
    renderer.render(sc, camera);
    return () => { ro.disconnect(); window.removeEventListener("pointermove", onMove); geo.dispose(); mat.dispose(); renderer.dispose(); renderer.domElement.remove(); };
  }

  let visible = true, raf = 0, last = performance.now(), t = 0;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }, { threshold: 0 });
  io.observe(el);
  function loop(now: number) {
    if (!visible || document.hidden) { raf = 0; return; }
    raf = requestAnimationFrame(loop);
    const dt = clamp((now - last) / 1000, 0, 0.05); last = now; t += dt;
    mouse.sx += (mouse.x - mouse.sx) * 0.04; mouse.sy += (mouse.y - mouse.sy) * 0.04;
    holder.rotation.y = mouse.sx * 0.35; holder.rotation.x = mouse.sy * 0.2;
    // Fade in on load and out as the banner scrolls away.
    const r = el.getBoundingClientRect(), out = clamp(-r.top / Math.max(1, r.height));
    mat.uniforms.uFade.value = Math.min(1, t / 1.2) * (1 - out * 0.9) * maxA;
    write(t);
    renderer.render(sc, camera);
  }
  const onVis = () => { if (!document.hidden && visible && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  document.addEventListener("visibilitychange", onVis);
  raf = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
    window.removeEventListener("pointermove", onMove); document.removeEventListener("visibilitychange", onVis);
    geo.dispose(); mat.dispose(); renderer.dispose(); renderer.domElement.remove();
  };
}
