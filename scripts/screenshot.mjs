import { createRequire } from "module";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const require = createRequire(path.join(process.env.TEMP, "pw-core-visa/package.json"));
const { chromium } = require("playwright-core");

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, "..", "screenshots");
fs.mkdirSync(outDir, { recursive: true });

const viewports = [
  { name: "1440x900", width: 1440, height: 900 },
  { name: "375x812", width: 375, height: 812 },
  { name: "320x568", width: 320, height: 640 },
];

const browser = await chromium.launch({
  channel: "chrome",
  args: ["--hide-scrollbars"],
});
const context = await browser.newContext({ deviceScaleFactor: 1 });
const page = await context.newPage();

for (const vp of viewports) {
  await page.setViewportSize({ width: vp.width, height: vp.height });
  await page.goto("http://127.0.0.1:3000", { waitUntil: "load", timeout: 120000 });
  await page.waitForSelector("#visa-services-heading", { timeout: 60000 });
  await page.waitForTimeout(1500);
  const file = path.join(outDir, `${vp.name}.png`);
  await page.screenshot({ path: file, fullPage: true });
  console.log("saved", file);
}

await browser.close();
