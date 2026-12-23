#!/usr/bin/env node
/**
 * Generates the favicon set and the share image into src/app (Next.js file conventions):
 *   icon.svg, favicon.ico (16, 32, 48), apple-icon.png (180), opengraph-image.jpg (1200×630)
 *
 * The share image uses the rendered hero (public/images/studio) and the site font, so run it again after a new export.
 * It needs a Chromium: `npx playwright install chromium` once, or CHROMIUM_PATH=/path/to/chromium.
 */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const app = path.join(root, "src/app");
const RED = "#D9231E";
const SLATE = "#15191B";
const ON_SLATE = "#EFF1F1";

/** The red square of the logo on slate. */
const mark = (size, square) => {
  const at = (size - square) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" fill="${SLATE}"/><rect x="${at}" y="${at}" width="${square}" height="${square}" fill="${RED}"/></svg>\n`;
};

/** ICO container with embedded PNGs (supported by all current browsers). */
function toIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, data }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size, 0);
    e.writeUInt8(size, 1);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.data)]);
}

async function icons() {
  const svg = mark(64, 32);
  await writeFile(path.join(app, "icon.svg"), svg);
  const pngs = await Promise.all(
    [16, 32, 48].map(async (size) => ({ size, data: await sharp(Buffer.from(svg), { density: 384 }).resize(size, size).png().toBuffer() })),
  );
  await writeFile(path.join(app, "favicon.ico"), toIco(pngs));
  // iOS rounds the corners itself.
  await sharp(Buffer.from(mark(180, 80))).png().toFile(path.join(app, "apple-icon.png"));
}

async function shareImage() {
  const url = (p) => pathToFileURL(path.join(root, p)).href;
  const headline = (await readFile(path.join(root, "src/content/site.ts"), "utf8")).match(/shareHeadline: "([^"]+)"/)?.[1];
  if (!headline) throw new Error("site.shareHeadline not found in src/content/site.ts");
  const html = `<!doctype html><html lang="de-CH"><head><meta charset="utf-8"><style>
    @font-face{font-family:"Castellana Sans";src:url("${url("src/fonts/castellana-sans.woff2")}") format("woff2");font-weight:400 620;font-stretch:100% 125%}
    html,body{margin:0;background:${SLATE}}
    .og{position:relative;width:1200px;height:630px;overflow:hidden}
    .og img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:100% 50%}
    h1{position:absolute;left:64px;top:56px;margin:0;width:480px;color:${ON_SLATE};font:540 62px/1.05 "Castellana Sans";font-stretch:125%;letter-spacing:-.035em;text-wrap:balance}
  </style></head><body><div class="og"><img src="${url("public/images/studio/desk-gruen-nacht-2560.webp")}" alt=""><h1>${headline}</h1></div></body></html>`;

  // Rendered from a file:// page so the local font and picture may load.
  const tmp = path.join(root, ".cache/og.html");
  await mkdir(path.dirname(tmp), { recursive: true });
  await writeFile(tmp, html);
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    await page.goto(pathToFileURL(tmp).href, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    const png = await page.locator(".og").screenshot();
    await sharp(png).jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(app, "opengraph-image.jpg"));
  } finally {
    await browser.close();
    await rm(tmp, { force: true });
  }
}

await icons();
await shareImage();
console.log("Icons and share image written to src/app");
