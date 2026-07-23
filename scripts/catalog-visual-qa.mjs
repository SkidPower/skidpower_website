import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const outputDir = "tmp/catalog-qa";
const inspectedPages = [1, 2, 3, 4, 5, 6, 7, 8, 9, 26, 33, 34];

await mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const report = {};

try {
  for (const locale of ["pt", "en", "es"]) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 });
    await page.goto(`http://localhost:3000/catalog/fittings?lang=${locale}`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.emulateMedia({ media: "print" });

    const pages = page.locator("[data-catalog-page]");
    const count = await pages.count();
    const metrics = await pages.evaluateAll((elements) =>
      elements.map((element, index) => ({
        page: index + 1,
        overflowX: element.scrollWidth > element.clientWidth + 1,
        overflowY: element.scrollHeight > element.clientHeight + 1,
        client: [element.clientWidth, element.clientHeight],
        scroll: [element.scrollWidth, element.scrollHeight],
        text: element.textContent?.trim().slice(0, 64),
      })),
    );
    const broken = await page.locator("img").evaluateAll((images) =>
      images
        .filter((image) => !image.complete || image.naturalWidth === 0)
        .map((image) => image.getAttribute("src")),
    );

    report[locale] = {
      count,
      broken,
      overflow: metrics.filter((metric) => metric.overflowX || metric.overflowY),
    };

    if (locale === "pt") {
      for (const pageNumber of inspectedPages) {
        await pages.nth(pageNumber - 1).screenshot({
          path: `${outputDir}/page-${String(pageNumber).padStart(2, "0")}.png`,
        });
      }
    }
    await page.close();
  }

  console.log(JSON.stringify(report, null, 2));
} finally {
  await browser.close();
}
