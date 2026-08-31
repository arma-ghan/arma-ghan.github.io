import fs from "node:fs";
import { PNG } from "pngjs";

function removeBlackBg(input, output, threshold = 40) {
  const png = PNG.sync.read(fs.readFileSync(input));

  for (let y = 0; y < png.height; y++) {
    for (let x = 0; x < png.width; x++) {
      const idx = (png.width * y + x) << 2;
      const r = png.data[idx];
      const g = png.data[idx + 1];
      const b = png.data[idx + 2];

      if (r <= threshold && g <= threshold && b <= threshold) {
        png.data[idx + 3] = 0;
      }
    }
  }

  fs.writeFileSync(output, PNG.sync.write(png));
  console.log("wrote", output);
}

function createLightUiFavicon(input, output) {
  const png = PNG.sync.read(fs.readFileSync(input));

  for (let y = 0; y < png.height; y++) {
    for (let x = 0; x < png.width; x++) {
      const idx = (png.width * y + x) << 2;
      const alpha = png.data[idx + 3];

      if (alpha === 0) continue;

      const r = png.data[idx];
      const g = png.data[idx + 1];
      const b = png.data[idx + 2];
      const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
      const isAccent = r > g + 35 && r > b + 35;

      if (isAccent) {
        png.data[idx] = Math.min(255, Math.round(r * 0.85));
        png.data[idx + 1] = Math.round(g * 0.35);
        png.data[idx + 2] = Math.round(b * 0.35);
        continue;
      }

      if (luminance > 96) {
        const shade = Math.round(Math.max(18, 255 - luminance));
        png.data[idx] = shade;
        png.data[idx + 1] = shade;
        png.data[idx + 2] = shade;
      }
    }
  }

  fs.writeFileSync(output, PNG.sync.write(png));
  console.log("wrote", output);
}

function resizePng(input, output, size) {
  const src = PNG.sync.read(fs.readFileSync(input));
  const dst = new PNG({ width: size, height: size });
  const scaleX = src.width / size;
  const scaleY = src.height / size;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const sx = Math.min(src.width - 1, Math.floor(x * scaleX));
      const sy = Math.min(src.height - 1, Math.floor(y * scaleY));
      const sidx = (src.width * sy + sx) << 2;
      const didx = (size * y + x) << 2;

      dst.data[didx] = src.data[sidx];
      dst.data[didx + 1] = src.data[sidx + 1];
      dst.data[didx + 2] = src.data[sidx + 2];
      dst.data[didx + 3] = src.data[sidx + 3];
    }
  }

  fs.writeFileSync(output, PNG.sync.write(dst));
  console.log("wrote", output);
}

removeBlackBg("public/favicon-dark-scheme.png", "public/favicon-dark-ui.png");
createLightUiFavicon("public/favicon-dark-ui.png", "public/favicon-light-ui.png");
resizePng("public/favicon-dark-ui.png", "public/apple-touch-icon.png", 180);
resizePng("public/favicon-dark-ui.png", "public/favicon-32.png", 32);
