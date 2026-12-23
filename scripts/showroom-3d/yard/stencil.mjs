// stencil.mjs: draws the painted figures 1 to 5 as masks (white = paint) for yard.py. CHROMIUM=<path> uses another browser than Playwright's own.
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const { chromium } = createRequire(import.meta.url)("@playwright/test");
const here = dirname(fileURLToPath(import.meta.url));
const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const page = await browser.newPage({ viewport: { width: 1950, height: 2073 } });
await page.goto(pathToFileURL(join(here, "stencil.html")).href);
for (const n of [1, 2, 3, 4, 5]) {
  await page.evaluate(async (figure) => {
    document.getElementById("n").textContent = figure;
    await document.fonts.ready;
  }, n);
  await page.screenshot({ path: join(here, `${n}.png`) });
}
await browser.close();
