import { mkdir, copyFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const root = process.cwd();
const baseUrl = process.env.CATALOG_BASE_URL ?? "http://localhost:3000";
const outputDir = path.join(root, "output", "pdf");
const publicDir = path.join(root, "public", "assets", "catalogs");
const supportedLocales = ["pt", "en", "es"];
const filenames = {
  pt: "Skid Power Dupla Anilha.pdf",
  en: "Skid Power Double Ferrule.pdf",
  es: "Skid Power Doble Ferula.pdf",
};
const requestedLocale = process.argv[2];
if (requestedLocale && !supportedLocales.includes(requestedLocale)) {
  throw new Error(`Unsupported locale ${requestedLocale}. Use pt, en or es.`);
}
const locales = requestedLocale ? [requestedLocale] : supportedLocales;

await mkdir(outputDir, { recursive: true });
await mkdir(publicDir, { recursive: true });

for (const locale of locales) {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 });
    const response = await page.goto(`${baseUrl}/catalog/fittings?lang=${locale}`, { waitUntil: "networkidle" });
    if (!response?.ok()) throw new Error(`Catalog route failed for ${locale}: HTTP ${response?.status() ?? "unknown"}`);
    await page.waitForSelector("[data-catalog-page]");
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(Array.from(document.images).map((image) => image.complete
        ? Promise.resolve()
        : new Promise((resolve) => {
          image.addEventListener("load", resolve, { once: true });
          image.addEventListener("error", resolve, { once: true });
        })));
    });

    const pageCount = await page.locator("[data-catalog-page]").count();
    if (pageCount !== 34) throw new Error(`Expected 34 catalog pages for ${locale}, received ${pageCount}`);

    await page.emulateMedia({ media: "print" });
    const filename = filenames[locale];
    const outputPath = path.join(outputDir, filename);
    await page.pdf({
      path: outputPath,
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: false,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
    });
    await copyFile(outputPath, path.join(publicDir, filename));
    if (locale === "pt") await copyFile(outputPath, path.join(root, "public", "assets", "catalogo_dupla_anilha.pdf"));
    await page.close();
    process.stdout.write(`Generated ${filename} (${pageCount} pages)\n`);
  } finally {
    await browser.close();
  }
}
