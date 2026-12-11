#!/usr/bin/env node
/**
 * Renders the hero car stills (LCP poster + no-WebGL fallback) from the real 3D scene, so poster and
 * canvas match pixel for pixel. Needs a running dev server.
 *
 *   npm run dev   # in another terminal
 *   node scripts/render-car-posters.mjs            # BASE_URL=http://localhost:3000
 *
 * Output: public/images/hero/car-{split,stage,mobile}.webp (transparent).
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public/images/hero");
const base = process.env.BASE_URL ?? "http://localhost:3000";

/** Viewport, hero variant and output size per poster. Output sizes must match `carPosters` in CarStage.tsx. */
const jobs = [
  { name: "split", hero: "a", viewport: { width: 1440, height: 900 }, out: [1600, 900] },
  { name: "stage", hero: "b", viewport: { width: 1440, height: 900 }, out: [2600, 1000] },
  { name: "mobile", hero: "a", viewport: { width: 1000, height: 900 }, out: [1200, 750] },
];

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch().catch(() => chromium.launch({ executablePath: "/opt/pw-browsers/chromium" }));
try {
  for (const job of jobs) {
    const page = await browser.newPage({ viewport: job.viewport, deviceScaleFactor: 1 });
    await page.goto(`${base}/?poster=1&intro=0&hero=${job.hero}`, { waitUntil: "networkidle" });
    const handle = await page.waitForFunction(
      () => {
        for (const c of document.querySelectorAll("canvas.car-canvas")) {
          const snap = c.__snapshot?.();
          if (snap) return snap;
        }
        return null;
      },
      null,
      { timeout: 30000, polling: 250 },
    );
    const dataUrl = await handle.jsonValue();
    const png = Buffer.from(dataUrl.split(",")[1], "base64");
    const file = path.join(outDir, `car-${job.name}.webp`);
    await sharp(png).resize(job.out[0], job.out[1], { fit: "fill" }).webp({ quality: 86, alphaQuality: 90, effort: 6 }).toFile(file);
    console.log(`  ✓ ${path.relative(root, file)}`);
    await page.close();
  }
} finally {
  await browser.close();
}
