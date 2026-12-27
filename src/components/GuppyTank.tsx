import { useEffect, useRef } from "react";

/* ------------------------------------------------------------------ *
 * GuppyTank — a procedural, canvas-drawn aquarium scene.
 *
 * Each guppy has a spine of K points. A travelling sine wave runs down
 * the spine (amplitude grows toward the tail, as in real fish locomotion),
 * the body outline is built from the spine with a fish-shaped width
 * profile, and the fins are rayed fans anchored to the body. The tail
 * beats with a phase lag behind the body. Fish steer with smooth wander,
 * avoid each other, avoid the walls and scatter from the cursor.
 * ------------------------------------------------------------------ */

interface Palette {
  body: string;
  belly: string;
  tail: [string, string, string];
  spots: boolean;
}

const PALETTES: Palette[] = [
  { body: "#6fa8dc", belly: "#e8f1f8", tail: ["#ff7a1a", "#e2347a", "#3b7dff"], spots: true },
  { body: "#e8a33d", belly: "#fff1c9", tail: ["#ffd84d", "#ff8a2b", "#e0392e"], spots: false },
  { body: "#c83a4e", belly: "#ffd6cc", tail: ["#ff3d5a", "#ff9b3d", "#7a2cff"], spots: true },
  { body: "#2b4a43", belly: "#8fd6b8", tail: ["#1ec8a0", "#1b6bff", "#0b2f5a"], spots: true },
  { body: "#efece2", belly: "#ffffff", tail: ["#ffffff", "#9bd3ff", "#4a6dff"], spots: true },
  { body: "#22252b", belly: "#737a88", tail: ["#ffb020", "#ff4f1f", "#2a2a2a"], spots: false },
];

type Pt = { x: number; y: number };

const TAU = Math.PI * 2;
const K = 18; // spine points

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const wrapAngle = (a: number) => {
  let r = a;
  while (r > Math.PI) r -= TAU;
  while (r < -Math.PI) r += TAU;
  return r;
};
const angleLerp = (a: number, b: number, k: number) => a + wrapAngle(b - a) * k;

function rgba(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

function mixHex(a: string, b: string, t: number) {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const ch = (s: number) =>
    Math.round(((pa >> s) & 255) * (1 - t) + ((pb >> s) & 255) * t);
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
}

/** Half-width of the body at normalised position s (0 = snout, 1 = tail root). */
function bodyHalfWidth(s: number, L: number) {
  const u = clamp(Math.pow(s, 0.85), 0, 1);
  let f = Math.pow(Math.sin(Math.PI * u), 0.6);
  f *= 1 - 0.55 * smooth(0.66, 0.97, s); // slim caudal peduncle
  return L * 0.165 * Math.max(f, 0.06);
}

function smoothClosedPath(ctx: CanvasRenderingContext2D, pts: Pt[]) {
  const n = pts.length;
  const mid = (a: Pt, b: Pt) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
  const m0 = mid(pts[n - 1], pts[0]);
  ctx.beginPath();
  ctx.moveTo(m0.x, m0.y);
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const m = mid(p, pts[(i + 1) % n]);
    ctx.quadraticCurveTo(p.x, p.y, m.x, m.y);
  }
  ctx.closePath();
}

/** Rayed fan fin: origin, central direction, spread, length, ray count. */
function rayFin(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  angle: number,
  spread: number,
  R: number,
  n: number,
  sway: (f: number) => number,
  fill: string | CanvasGradient,
  rayAlpha: number,
  lineW: number
) {
  const ends: Pt[] = [];
  for (let j = 0; j < n; j++) {
    const f = n > 1 ? j / (n - 1) : 0.5;
    const a = angle + (f - 0.5) * spread + sway(f);
    const rr = R * (0.7 + 0.3 * Math.sin(Math.PI * f));
    ends.push({ x: ox + Math.cos(a) * rr, y: oy + Math.sin(a) * rr });
  }
  ctx.beginPath();
  ctx.moveTo(ox, oy);
  for (const e of ends) ctx.lineTo(e.x, e.y);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();

  ctx.strokeStyle = `rgba(255,255,255,${rayAlpha})`;
  ctx.lineWidth = lineW;
  ctx.beginPath();
  for (const e of ends) {
    ctx.moveTo(ox, oy);
    ctx.lineTo(e.x, e.y);
  }
  ctx.stroke();
}

class Guppy {
  x: number;
  y: number;
  heading: number;
  speed: number;
  cruise: number;
  phase: number;
  readonly seed: number;
  readonly L: number;
  readonly depth: number;
  readonly pal: Palette;
  readonly halfW: number[];
  readonly spine: Pt[] = Array.from({ length: K }, () => ({ x: 0, y: 0 }));
  readonly normals: Pt[] = Array.from({ length: K }, () => ({ x: 0, y: 0 }));

  constructor(pal: Palette, L: number, depth: number, seed: number, w: number, h: number) {
    this.pal = pal;
    this.L = L;
    this.depth = depth;
    this.seed = seed;
    this.x = Math.random() * w;
    this.y = Math.random() * h;
    this.heading = Math.random() * TAU;
    this.cruise = L * (0.9 + 0.4 * Math.random());
    this.speed = this.cruise;
    this.phase = Math.random() * TAU;
    this.halfW = Array.from({ length: K }, (_, i) => bodyHalfWidth(i / (K - 1), L));
    this.computeSpine();
  }

  update(dt: number, t: number, w: number, h: number, pointer: Pt | null, others: Guppy[]) {
    const L = this.L;

    // Smooth wander — two slow sines give curved, natural paths
    this.heading +=
      (0.7 * Math.sin(t * 0.29 + this.seed) + 0.45 * Math.sin(t * 0.67 + this.seed * 1.7)) * 0.85 * dt;

    // Soft walls
    const m = L * 2.2;
    if (this.x < m) this.heading = angleLerp(this.heading, 0, clamp(1 - this.x / m, 0, 1) * 2.2 * dt);
    if (this.x > w - m) this.heading = angleLerp(this.heading, Math.PI, clamp(1 - (w - this.x) / m, 0, 1) * 2.2 * dt);
    if (this.y < m) this.heading = angleLerp(this.heading, Math.PI / 2, clamp(1 - this.y / m, 0, 1) * 2.2 * dt);
    if (this.y > h - m) this.heading = angleLerp(this.heading, -Math.PI / 2, clamp(1 - (h - this.y) / m, 0, 1) * 2.2 * dt);

    // Scatter from the cursor
    let fleeing = 0;
    if (pointer) {
      const dx = this.x - pointer.x;
      const dy = this.y - pointer.y;
      const d = Math.hypot(dx, dy);
      const R = 70 + L * 3;
      if (d < R) {
        const k = 1 - d / R;
        this.heading = angleLerp(this.heading, Math.atan2(dy, dx), clamp(k * 5 * dt, 0, 1));
        fleeing = k;
      }
    }

    // Keep a little distance from other fish
    for (const o of others) {
      if (o === this) continue;
      const dx = this.x - o.x;
      const dy = this.y - o.y;
      const d = Math.hypot(dx, dy);
      const R = (this.L + o.L) * 1.6;
      if (d < R && d > 0.001) {
        this.heading = angleLerp(this.heading, Math.atan2(dy, dx), clamp((1 - d / R) * 1.5 * dt, 0, 1));
      }
    }

    // Speed: relaxes toward a cruise speed that varies slowly, bursts when startled
    const target = this.cruise * (1 + 0.2 * Math.sin(t * 0.4 + this.seed)) * (1 + 1.6 * fleeing);
    this.speed += (target - this.speed) * clamp(dt * 2.5, 0, 1);

    // Tail-beat frequency rises with speed
    this.phase += TAU * (1.7 + (this.speed / L) * 1.1) * dt;

    this.x += Math.cos(this.heading) * this.speed * dt;
    this.y += Math.sin(this.heading) * this.speed * dt;
    this.x = clamp(this.x, -L, w + L);
    this.y = clamp(this.y, -L, h + L);

    this.computeSpine();
  }

  computeSpine() {
    const { L, phase, heading } = this;
    const cos = Math.cos(heading);
    const sin = Math.sin(heading);
    for (let i = 0; i < K; i++) {
      const s = i / (K - 1);
      // Amplitude grows toward the tail; the wave travels head to tail
      const amp = L * (0.02 + 0.2 * Math.pow(s, 2.0));
      const lat = amp * Math.sin(phase - s * 2.6);
      const lx = -s * L; // body extends backwards from the head
      this.spine[i].x = this.x + lx * cos - lat * sin;
      this.spine[i].y = this.y + lx * sin + lat * cos;
    }
    for (let i = 0; i < K; i++) {
      const a = this.spine[Math.max(0, i - 1)];
      const b = this.spine[Math.min(K - 1, i + 1)];
      const tx = b.x - a.x;
      const ty = b.y - a.y;
      const len = Math.hypot(tx, ty) || 1;
      this.normals[i].x = -ty / len;
      this.normals[i].y = tx / len;
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    const { L, pal, spine, normals, halfW, phase, seed, heading } = this;
    const sway = (offset: number, amp: number) => (f: number) => amp * Math.sin(phase - offset - f * 2.4);

    ctx.save();
    ctx.globalAlpha = 0.6 + 0.4 * this.depth;

    // ---- Caudal (tail) fan — drawn first so it sits behind the body
    const tailAng = Math.atan2(spine[K - 1].y - spine[K - 3].y, spine[K - 1].x - spine[K - 3].x);
    const tox = spine[K - 2].x;
    const toy = spine[K - 2].y;
    const tailR = L * 0.74;
    const tailGrad = ctx.createRadialGradient(tox, toy, tailR * 0.08, tox, toy, tailR);
    tailGrad.addColorStop(0, rgba(pal.tail[0], 0.92));
    tailGrad.addColorStop(0.55, rgba(pal.tail[1], 0.72));
    tailGrad.addColorStop(1, rgba(pal.tail[2], 0.32));
    const tailSway = sway(1.2, 0.3);
    rayFin(ctx, tox, toy, tailAng, 1.95, tailR, 17, tailSway, tailGrad, 0.2, 0.7);

    if (pal.spots) {
      ctx.fillStyle = "rgba(12,12,24,0.38)";
      for (let k = 0; k < 9; k++) {
        const f = clamp(0.12 + ((k * 0.37 + seed * 0.11) % 0.76), 0.1, 0.9);
        const rr = tailR * (0.38 + 0.45 * ((k * 0.61 + seed) % 1));
        const a = tailAng + (f - 0.5) * 1.95 + tailSway(f);
        ctx.beginPath();
        ctx.arc(tox + Math.cos(a) * rr, toy + Math.sin(a) * rr, L * 0.02, 0, TAU);
        ctx.fill();
      }
    }

    // ---- Edge fins: dorsal (top), anal (underside)
    const edgeFin = (side: number, i0: number, i1: number, height: number, fill: string, rayA: number) => {
      const bases: Pt[] = [];
      const tops: Pt[] = [];
      for (let i = i0; i <= i1; i++) {
        const u = (i - i0) / (i1 - i0);
        const hgt =
          height * Math.sin(Math.PI * (0.15 + 0.85 * u)) * (0.92 + 0.08 * Math.sin(phase * 1.3 + i * 0.6));
        const bx = spine[i].x + normals[i].x * side * halfW[i] * 0.9;
        const by = spine[i].y + normals[i].y * side * halfW[i] * 0.9;
        bases.push({ x: bx, y: by });
        tops.push({ x: bx + normals[i].x * side * hgt, y: by + normals[i].y * side * hgt });
      }
      ctx.beginPath();
      ctx.moveTo(bases[0].x, bases[0].y);
      for (const b of bases) ctx.lineTo(b.x, b.y);
      for (let k = tops.length - 1; k >= 0; k--) ctx.lineTo(tops[k].x, tops[k].y);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = `rgba(255,255,255,${rayA})`;
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      for (let k = 0; k < bases.length; k += 2) {
        ctx.moveTo(bases[k].x, bases[k].y);
        ctx.lineTo(tops[k].x, tops[k].y);
      }
      ctx.stroke();
    };
    edgeFin(1, 5, 12, L * 0.17, rgba(pal.tail[0], 0.38), 0.16);
    edgeFin(-1, 11, 15, L * 0.1, rgba(pal.belly, 0.3), 0.12);

    // ---- Pelvic fin (underside, tucked)
    {
      const ox = spine[7].x - normals[7].x * halfW[7] * 0.6;
      const oy = spine[7].y - normals[7].y * halfW[7] * 0.6;
      rayFin(ctx, ox, oy, heading + Math.PI - 0.8, 0.9, L * 0.16, 5,
        (f) => 0.18 * Math.sin(phase * 2 + seed + f), rgba(pal.belly, 0.32), 0.25, 0.5);
    }

    // ---- Body
    const up: Pt[] = [];
    const low: Pt[] = [];
    for (let i = 0; i < K; i++) {
      up.push({ x: spine[i].x + normals[i].x * halfW[i], y: spine[i].y + normals[i].y * halfW[i] });
      low.push({ x: spine[i].x - normals[i].x * halfW[i], y: spine[i].y - normals[i].y * halfW[i] });
    }
    smoothClosedPath(ctx, [...up, ...low.slice().reverse()]);
    const midTop = { x: spine[8].x + normals[8].x * halfW[8], y: spine[8].y + normals[8].y * halfW[8] };
    const midBot = { x: spine[8].x - normals[8].x * halfW[8], y: spine[8].y - normals[8].y * halfW[8] };
    const bodyGrad = ctx.createLinearGradient(midTop.x, midTop.y, midBot.x, midBot.y);
    bodyGrad.addColorStop(0, pal.body);
    bodyGrad.addColorStop(0.55, mixHex(pal.body, pal.belly, 0.4));
    bodyGrad.addColorStop(1, pal.belly);
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    // Scale glints
    ctx.strokeStyle = "rgba(255,255,255,0.09)";
    ctx.lineWidth = 0.8;
    for (let k = 0; k < 13; k++) {
      const i = Math.round((0.2 + k * 0.05) * (K - 1));
      const cx = spine[i].x + normals[i].x * halfW[i] * 0.35;
      const cy = spine[i].y + normals[i].y * halfW[i] * 0.35;
      ctx.beginPath();
      ctx.arc(cx, cy, L * 0.035, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
    }

    // Specular highlight along the back
    ctx.strokeStyle = "rgba(255,255,255,0.32)";
    ctx.lineWidth = L * 0.03;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(up[1].x, up[1].y);
    for (let i = 2; i < K - 4; i++) ctx.lineTo(up[i].x - normals[i].x * halfW[i] * 0.25, up[i].y - normals[i].y * halfW[i] * 0.25);
    ctx.stroke();

    // Gill line
    ctx.strokeStyle = "rgba(0,0,0,0.25)";
    ctx.lineWidth = L * 0.018;
    ctx.beginPath();
    ctx.moveTo(spine[3].x + normals[3].x * halfW[3] * 0.85, spine[3].y + normals[3].y * halfW[3] * 0.85);
    ctx.quadraticCurveTo(
      spine[3].x - 0.05 * L * Math.cos(heading) + normals[3].x * 0.05 * L,
      spine[3].y - 0.05 * L * Math.sin(heading) + normals[3].y * 0.05 * L,
      spine[3].x - normals[3].x * halfW[3] * 0.6,
      spine[3].y - normals[3].y * halfW[3] * 0.6
    );
    ctx.stroke();

    // ---- Pectoral fin (near side, paddles)
    {
      const ox = spine[3].x + normals[3].x * halfW[3] * 0.55;
      const oy = spine[3].y + normals[3].y * halfW[3] * 0.55;
      rayFin(ctx, ox, oy, heading + Math.PI + 0.7, 0.9, L * 0.26, 6,
        (f) => 0.28 * Math.sin(phase * 2 + f * 1.2 + seed), rgba(pal.belly, 0.32), 0.3, 0.5);
    }

    // ---- Eye
    {
      const ex = spine[1].x + normals[1].x * halfW[1] * 0.3;
      const ey = spine[1].y + normals[1].y * halfW[1] * 0.3;
      const r = L * 0.05;
      ctx.fillStyle = "rgba(245,245,240,0.95)";
      ctx.beginPath();
      ctx.arc(ex, ey, r * 1.12, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,0.45)";
      ctx.lineWidth = r * 0.25;
      ctx.stroke();
      ctx.fillStyle = "#0a0a0a";
      ctx.beginPath();
      ctx.arc(ex + Math.cos(heading) * r * 0.2, ey + Math.sin(heading) * r * 0.2, r * 0.6, 0, TAU);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.9)";
      ctx.beginPath();
      ctx.arc(ex - r * 0.2, ey - r * 0.25, r * 0.2, 0, TAU);
      ctx.fill();
    }

    ctx.restore();
  }
}

interface Mote { x: number; y: number; r: number; s: number; tw: number }
interface Bubble { x: number; y: number; r: number; s: number; wob: number }

export default function GuppyTank({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let fish: Guppy[] = [];
    let motes: Mote[] = [];
    let bubbles: Bubble[] = [];
    let pointer: Pt | null = null;
    let t = 0;
    let last = performance.now();
    let raf = 0;
    let running = false;

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = clamp(Math.round((w * h) / 120000), 4, 8);
      const baseL = clamp(Math.min(w, h) * 0.135, 44, 110);
      fish = Array.from({ length: count }, (_, i) => {
        const depth = Math.random();
        const L = baseL * (0.6 + 0.55 * depth);
        return new Guppy(PALETTES[i % PALETTES.length], L, depth, i * 1.3 + Math.random(), w, h);
      }).sort((a, b) => a.depth - b.depth);

      motes = Array.from({ length: 70 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.4 + Math.random() * 1.4,
        s: 4 + Math.random() * 10,
        tw: Math.random() * TAU,
      }));
      bubbles = Array.from({ length: 12 }, () => ({
        x: Math.random() * w,
        y: h + Math.random() * h,
        r: 1.5 + Math.random() * 3,
        s: 26 + Math.random() * 40,
        wob: Math.random() * TAU,
      }));
    };

    const drawBackground = () => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#0f2a24");
      g.addColorStop(0.55, "#071510");
      g.addColorStop(1, "#020605");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      ctx.globalCompositeOperation = "lighter";
      // Light shafts from the surface
      for (let b = 0; b < 5; b++) {
        const x0 = w * (0.12 + 0.19 * b) + Math.sin(t * 0.15 + b) * 40;
        const bw = w * 0.05 + 12;
        const bg = ctx.createLinearGradient(x0, 0, x0, h);
        bg.addColorStop(0, "rgba(140,255,220,0.08)");
        bg.addColorStop(1, "rgba(140,255,220,0)");
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.moveTo(x0 - 6, 0);
        ctx.lineTo(x0 + 6, 0);
        ctx.lineTo(x0 + bw, h);
        ctx.lineTo(x0 - bw, h);
        ctx.closePath();
        ctx.fill();
      }
      // Drifting caustic light
      for (let c = 0; c < 12; c++) {
        const cx = w * ((c * 0.137 + t * 0.01 + Math.sin(t * 0.2 + c) * 0.05) % 1);
        const cy = h * (0.2 + 0.6 * Math.abs(Math.sin(c * 1.7 + t * 0.13)));
        const rr = 70 + 40 * Math.sin(t * 0.5 + c);
        const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, rr);
        cg.addColorStop(0, "rgba(120,255,210,0.05)");
        cg.addColorStop(1, "rgba(120,255,210,0)");
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.arc(cx, cy, rr, 0, TAU);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";

      // Floating motes
      for (const m of motes) {
        const a = 0.25 + 0.25 * Math.sin(t * 1.3 + m.tw);
        ctx.fillStyle = `rgba(220,255,240,${a})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, TAU);
        ctx.fill();
      }
    };

    const drawBubbles = () => {
      for (const b of bubbles) {
        const x = b.x + Math.sin(t * 1.4 + b.wob) * 4;
        ctx.strokeStyle = "rgba(200,255,240,0.35)";
        ctx.lineWidth = 0.8;
        ctx.fillStyle = "rgba(255,255,255,0.05)";
        ctx.beginPath();
        ctx.arc(x, b.y, b.r, 0, TAU);
        ctx.fill();
        ctx.stroke();
      }
    };

    const drawVignette = () => {
      const v = ctx.createRadialGradient(w / 2, h * 0.45, Math.min(w, h) * 0.3, w / 2, h / 2, Math.max(w, h) * 0.75);
      v.addColorStop(0, "rgba(0,0,0,0)");
      v.addColorStop(1, "rgba(0,0,0,0.6)");
      ctx.fillStyle = v;
      ctx.fillRect(0, 0, w, h);
    };

    const step = (dt: number) => {
      t += dt;
      for (const m of motes) {
        m.y -= m.s * dt;
        m.x += Math.sin(t * 0.5 + m.tw) * 0.12;
        if (m.y < -4) {
          m.y = h + 4;
          m.x = Math.random() * w;
        }
      }
      for (const b of bubbles) {
        b.y -= b.s * dt;
        if (b.y < -10) {
          b.y = h + 10;
          b.x = Math.random() * w;
        }
      }
      for (const f of fish) f.update(dt, t, w, h, pointer, fish);
    };

    const render = () => {
      drawBackground();
      drawBubbles();
      for (const f of fish) f.draw(ctx);
      drawVignette();
    };

    const frame = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      step(dt);
      render();
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (running || reduce) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    build();
    if (reduce) {
      // Still, but full: a few seconds of motion, then hold the frame
      for (let i = 0; i < 180; i++) step(1 / 60);
      render();
    }

    const ro = new ResizeObserver(() => {
      const wasRunning = running;
      stop();
      build();
      if (reduce) {
        for (let i = 0; i < 180; i++) step(1 / 60);
        render();
      } else if (wasRunning) start();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { threshold: 0.01 }
    );
    io.observe(canvas);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      pointer = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height ? { x, y } : null;
    };
    const onLeave = () => {
      pointer = null;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className={`block h-full w-full ${className}`} aria-hidden="true" />;
}
