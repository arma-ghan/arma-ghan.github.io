/** Lifts Mesüt off his white page so he can stand on any colour. */
import sharp from "sharp";
const src = "public/projects/mesut/01-final-character.jpg";
const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const lum = (i) => Math.min(data[i * 4], data[i * 4 + 1], data[i * 4 + 2]);
const out = new Uint8Array(W * H);
const q = [330 * W + 505]; // inside the ring of the staff
for (let x = 0; x < W; x++) q.push(x, (H - 1) * W + x);
for (let y = 0; y < H; y++) q.push(y * W, y * W + W - 1);
while (q.length) {
  const i = q.pop();
  if (i < 0 || i >= W * H || out[i] || lum(i) < 222) continue;
  out[i] = 1;
  const x = i % W;
  if (x) q.push(i - 1);
  if (x < W - 1) q.push(i + 1);
  q.push(i - W, i + W);
}
for (let i = 0; i < W * H; i++) {
  const x = i % W, y = (i / W) | 0;
  if (out[i] || (x > 670 && y < 220)) { data[i * 4 + 3] = 0; continue; } // plus one stray speck
  const edge = [i - 1, i + 1, i - W, i + W].some((j) => out[j]);
  if (edge) data[i * 4 + 3] = Math.max(0, Math.min(255, (255 - lum(i)) * 3));
}
await sharp(data, { raw: { width: W, height: H, channels: 4 } }).webp({ quality: 90, alphaQuality: 95 }).toFile("public/projects/mesut/mesut-cutout.webp");
