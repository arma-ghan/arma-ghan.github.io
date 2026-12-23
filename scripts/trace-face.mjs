/**
 * Turns the hand-drawn self-portrait (public/favicon-light-ui.png) into real
 * vector strokes, so the site can draw it line by line and look through its glasses.
 * Run with: npm run generate:face
 */
import { readFileSync, writeFileSync } from "node:fs";
import { PNG } from "pngjs";

const { width: W, height: H, data } = PNG.sync.read(
  readFileSync("public/favicon-light-ui.png"),
);
const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? -1 : y * W + x);
const ink = new Uint8Array(W * H);
const red = new Uint8Array(W * H);
for (let i = 0; i < W * H; i++) {
  if (data[i * 4 + 3] < 110) continue;
  if (data[i * 4] > 62) red[i] = 1;
  else ink[i] = 1;
}

/* ---- Zhang–Suen thinning: marker line down to a one-pixel centreline ---- */
const N8 = [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]];
const sk = Uint8Array.from(ink);
for (let changed = true; changed; ) {
  changed = false;
  for (const pass of [0, 1]) {
    const kill = [];
    for (let y = 1; y < H - 1; y++)
      for (let x = 1; x < W - 1; x++) {
        if (!sk[at(x, y)]) continue;
        const p = N8.map(([dx, dy]) => sk[at(x + dx, y + dy)]);
        const n = p.reduce((a, b) => a + b, 0);
        if (n < 2 || n > 6) continue;
        let t = 0;
        for (let k = 0; k < 8; k++) if (!p[k] && p[(k + 1) % 8]) t++;
        if (t !== 1) continue;
        const [a, b, c, d] = [p[0], p[2], p[4], p[6]];
        if (pass === 0 ? a * b * c || b * c * d : a * b * d || a * c * d) continue;
        kill.push(at(x, y));
      }
    if (kill.length) changed = true;
    kill.forEach((i) => (sk[i] = 0));
  }
}

/* ---- Walk the centreline, going as straight as possible at crossings ---- */
const left = Uint8Array.from(sk);
const nbrs = (i, src) => {
  const x = i % W, y = (i / W) | 0;
  return N8.map(([dx, dy]) => at(x + dx, y + dy)).filter((j) => j >= 0 && src[j]);
};
function walk(start) {
  const path = [start];
  left[start] = 0;
  for (;;) {
    const cur = path.at(-1);
    let options = nbrs(cur, left);
    if (!options.length) {
      // hop a consumed crossing pixel, keeping direction
      const back = path[Math.max(0, path.length - 8)];
      const vx = (cur % W) - (back % W), vy = ((cur / W) | 0) - ((back / W) | 0);
      const L = Math.hypot(vx, vy) || 1;
      let best = -1, score = 0.8;
      for (let dy = -3; dy <= 3; dy++)
        for (let dx = -3; dx <= 3; dx++) {
          const j = at((cur % W) + dx, ((cur / W) | 0) + dy);
          if (j < 0 || !left[j]) continue;
          const s = (dx * vx + dy * vy) / (L * Math.hypot(dx, dy));
          if (s > score) (score = s), (best = j);
        }
      if (best < 0) break;
      options = [best];
    }
    const back = path[Math.max(0, path.length - 7)];
    const vx = (cur % W) - (back % W), vy = ((cur / W) | 0) - ((back / W) | 0);
    options.sort((a, b) => {
      const s = (j) => {
        const dx = (j % W) - (cur % W), dy = ((j / W) | 0) - ((cur / W) | 0);
        return (dx * vx + dy * vy) / Math.hypot(dx, dy);
      };
      return s(b) - s(a);
    });
    left[options[0]] = 0;
    path.push(options[0]);
  }
  return path;
}
const lines = [];
const ends = [];
for (let i = 0; i < W * H; i++) if (sk[i] && nbrs(i, sk).length === 1) ends.push(i);
for (const e of ends) if (left[e]) lines.push(walk(e));
for (let i = 0; i < W * H; i++) if (left[i]) lines.push(walk(i));

/* ---- Simplify + smooth ---- */
const pt = (i) => [i % W, (i / W) | 0];
function rdp(p, eps) {
  if (p.length < 3) return p;
  const [a, b] = [p[0], p.at(-1)];
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
  let m = 0, k = 0;
  for (let i = 1; i < p.length - 1; i++) {
    const d = L
      ? Math.abs(dy * (p[i][0] - a[0]) - dx * (p[i][1] - a[1])) / L
      : Math.hypot(p[i][0] - a[0], p[i][1] - a[1]);
    if (d > m) (m = d), (k = i);
  }
  return m > eps ? [...rdp(p.slice(0, k + 1), eps).slice(0, -1), ...rdp(p.slice(k), eps)] : [a, b];
}
const soften = (p) =>
  p.map((q, i) => {
    if (i < 2 || i > p.length - 3) return q;
    const w = p.slice(i - 2, i + 3);
    return [0, 1].map((c) => w.reduce((s, v) => s + v[c], 0) / 5);
  });
const f = (n) => +n.toFixed(1);
/** Catmull–Rom to bezier, keeping real corners sharp. */
function curve(p, closed = false) {
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  const n = p.length;
  const get = (i) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  const corner = (i) => {
    const [a, b, c] = [get(i - 1), get(i), get(i + 1)];
    const u = [b[0] - a[0], b[1] - a[1]], v = [c[0] - b[0], c[1] - b[1]];
    const m = Math.hypot(...u) * Math.hypot(...v);
    return m > 0 && (u[0] * v[0] + u[1] * v[1]) / m < 0.35;
  };
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [p0, p1, p2, p3] = [get(i - 1), get(i), get(i + 1), get(i + 2)];
    const L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const tan = (a, b, on) => {
      if (on) return [0, 0];
      const t = [b[0] - a[0], b[1] - a[1]], m = Math.hypot(...t) || 1;
      return [(t[0] / m) * L * 0.33, (t[1] / m) * L * 0.33];
    };
    const t1 = tan(p0, p2, corner(i)), t2 = tan(p1, p3, corner(i + 1));
    d += `C${f(p1[0] + t1[0])} ${f(p1[1] + t1[1])} ${f(p2[0] - t2[0])} ${f(p2[1] - t2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return closed ? d + "Z" : d;
}

/* ---- Filled regions (the flower, the two lenses): boundary trace ---- */
function fill(src, sx, sy, blocked) {
  const out = new Uint8Array(W * H), q = [at(sx, sy)];
  out[q[0]] = 1;
  while (q.length) {
    const i = q.pop(), x = i % W, y = (i / W) | 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const j = at(x + dx, y + dy);
      if (j >= 0 && !out[j] && !blocked(j)) (out[j] = 1), q.push(j);
    }
  }
  return out;
}
function outline(mask, eps) {
  let s = mask.indexOf(1);
  const path = [s];
  let cur = s, dir = 2;
  for (let guard = 0; guard < 20000; guard++) {
    let moved = false;
    for (let k = 0; k < 8; k++) {
      const nd = (dir + 5 + k) % 8;
      const j = at((cur % W) + N8[nd][0], ((cur / W) | 0) + N8[nd][1]);
      if (j >= 0 && mask[j]) { cur = j; dir = nd; moved = true; break; }
    }
    if (!moved || cur === s) break;
    path.push(cur);
  }
  const p = path.map(pt), h = p.length >> 1;
  return curve([...rdp(p.slice(0, h), eps).slice(0, -1), ...rdp(p.slice(h), eps)], true);
}
const lens = (x, y) => {
  // the glints are open strokes inside each lens: grow over them by dilating
  const m = fill(ink, x, y, (j) => ink[j]);
  for (let r = 0; r < 3; r++) {
    const c = Uint8Array.from(m);
    for (let i = 0; i < W * H; i++) if (c[i]) nbrs(i, new Uint8Array(W * H).fill(1)).forEach((j) => (m[j] = 1));
  }
  return outline(m, 0.8);
};

// The hair crosses the flower, so take red plus any ink sitting on top of it.
const petals = Uint8Array.from(red);
for (let y = 60; y < 150; y++)
  for (let x = 300; x < 420; x++) {
    if (!ink[at(x, y)]) continue;
    let around = 0;
    for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) around += red[at(x + dx, y + dy)];
    if (around > 28) petals[at(x, y)] = 1;
  }

/** Keep only the largest connected blob (drops stray specks). */
function largest(mask) {
  let best = null, size = 0;
  const seen = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) {
    if (!mask[i] || seen[i]) continue;
    const blob = fill(mask, i % W, (i / W) | 0, (j) => !mask[j]);
    let n = 0;
    for (let j = 0; j < W * H; j++) if (blob[j]) (seen[j] = 1), n++;
    if (n > size) (size = n), (best = blob);
  }
  return best;
}

// Thinning leaves short parallel ghosts beside long lines: keep the long one.
const kept = [];
for (const l of lines.filter((l) => l.length > 9).sort((a, b) => b.length - a.length)) {
  const near = l.filter((i) => {
    const [x, y] = pt(i);
    return kept.some((k) => k.some((j) => Math.abs((j % W) - x) <= 2 && Math.abs(((j / W) | 0) - y) <= 2));
  }).length;
  if (near / l.length < 0.7) kept.push(l);
}

const strokes = kept
  .map((l) => {
    const p = soften(l.map(pt));
    let len = 0;
    for (let i = 1; i < p.length; i++) len += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
    return { d: curve(rdp(p, 0.7)), len: Math.round(len), at: p[0].map(Math.round) };
  });

const face = {
  strokes,
  flower: outline(largest(petals), 0.9),
  lensLeft: lens(110, 238),
  lensRight: lens(215, 245),
};
writeFileSync(
  "src/generated/face.ts",
  `// Generated by scripts/trace-face.mjs from public/favicon-light-ui.png\nexport const face = ${JSON.stringify(face, null, 1)} as const;\n`,
);
console.log(strokes.length, "strokes", strokes.map((s) => s.at + ":" + s.len).join("  "));
