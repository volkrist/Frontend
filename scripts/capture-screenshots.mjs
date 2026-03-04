/**
 * Скрипт для снятия скриншотов: Desktop, Mobile 375, Mobile 320.
 * Перед запуском: в одном терминале выполни npm run dev.
 * Затем: node scripts/capture-screenshots.mjs
 * Скриншоты сохраняются в папку screenshots/
 */

import { chromium } from "playwright";
import { mkdir } from "fs/promises";
import { join } from "path";

const BASE_URL = "http://localhost:3000";
const SCREENSHOTS_DIR = join(process.cwd(), "screenshots");

const VIEWPORTS = [
  { name: "Desktop", file: "desktop.png", width: 1280, height: 720 },
  { name: "Mobile 375", file: "mobile-375.png", width: 375, height: 812 },
  { name: "Mobile 320", file: "mobile-320.png", width: 320, height: 568 },
];

async function main() {
  await mkdir(SCREENSHOTS_DIR, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ ignoreHTTPSErrors: true });

  try {
    for (const vp of VIEWPORTS) {
      await context.setViewportSize({ width: vp.width, height: vp.height });
      const page = await context.newPage();
      await page.goto(BASE_URL, { waitUntil: "networkidle", timeout: 15000 });
      await page.waitForTimeout(800);
      const path = join(SCREENSHOTS_DIR, vp.file);
      await page.screenshot({ path, fullPage: true });
      await page.close();
      console.log(`Сохранено: ${vp.name} → screenshots/${vp.file}`);
    }
  } finally {
    await context.close();
    await browser.close();
  }

  console.log("\nГотово. Скриншоты в папке screenshots/");
}

main().catch((err) => {
  console.error("Ошибка:", err.message);
  if (err.message.includes("Target closed") || err.message.includes("net::ERR_CONNECTION_REFUSED")) {
    console.error("\nЗапусти сначала в другом терминале: npm run dev");
  }
  process.exit(1);
});
