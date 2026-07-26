import { copyFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const root = process.cwd();
const baseUrl = process.env.CATALOG_BASE_URL ?? "http://localhost:3000";
const outputDir = path.join(root, "output", "pdf");
const publicDir = path.join(root, "public", "assets", "catalogs");
const catalogs = ["pipe-fittings", "s400", "s99", "s6800", "s710"];
const locales = ["pt", "en", "es"];
const filenames = {
  "pipe-fittings": {
    pt: "Skid Power Conexoes Roscadas.pdf",
    en: "Skid Power Pipe Fittings.pdf",
    es: "Skid Power Conexiones Roscadas.pdf",
  },
  s400: {
    pt: "Skid Power Valvulas de Retencao S400.pdf",
    en: "Skid Power S400 Check Valves.pdf",
    es: "Skid Power Valvulas de Retencion S400.pdf",
  },
  s99: {
    pt: "Skid Power Valvulas Agulha S99.pdf",
    en: "Skid Power S99 Needle Valves.pdf",
    es: "Skid Power Valvulas Aguja S99.pdf",
  },
  s6800: {
    pt: "Skid Power Valvulas Esfera S6800.pdf",
    en: "Skid Power S6800 Ball Valves.pdf",
    es: "Skid Power Valvulas de Bola S6800.pdf",
  },
  s710: {
    pt: "Skid Power Valvulas Esfera S710.pdf",
    en: "Skid Power S710 Ball Valves.pdf",
    es: "Skid Power Valvulas de Bola S710.pdf",
  },
};

const requestedCatalog = process.argv[2];
const requestedLocale = process.argv[3];
if (requestedCatalog && !catalogs.includes(requestedCatalog)) {
  throw new Error(`Unsupported catalog ${requestedCatalog}`);
}
if (requestedLocale && !locales.includes(requestedLocale)) {
  throw new Error(`Unsupported locale ${requestedLocale}`);
}

const catalogQueue = requestedCatalog ? [requestedCatalog] : catalogs;
const localeQueue = requestedLocale ? [requestedLocale] : locales;

await mkdir(outputDir, { recursive: true });
await mkdir(publicDir, { recursive: true });

for (const catalog of catalogQueue) {
  for (const locale of localeQueue) {
    const browser = await chromium.launch({ headless: true });
    let generated;
    try {
      const page = await browser.newPage({
        viewport: { width: 1280, height: 900 },
        deviceScaleFactor: 1,
      });
      const response = await page.goto(
        `${baseUrl}/catalog/technical/${catalog}?lang=${locale}`,
        { waitUntil: "networkidle" },
      );
      if (!response?.ok()) {
        throw new Error(
          `${catalog}/${locale} failed: HTTP ${response?.status() ?? "unknown"}`,
        );
      }
      await page.waitForSelector("[data-catalog-page]");
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          Array.from(document.images).map((image) =>
            image.complete
              ? Promise.resolve()
              : new Promise((resolve) => {
                  image.addEventListener("load", resolve, { once: true });
                  image.addEventListener("error", resolve, { once: true });
                }),
          ),
        );
      });

      const pageCount = await page.locator("[data-catalog-page]").count();
      if (pageCount < 8) {
        throw new Error(
          `${catalog}/${locale} rendered only ${pageCount} catalog pages`,
        );
      }

      await page.emulateMedia({ media: "print" });
      const filename = filenames[catalog][locale];
      const outputPath = path.join(outputDir, filename);
      await page.pdf({
        path: outputPath,
        format: "A4",
        printBackground: true,
        preferCSSPageSize: true,
        displayHeaderFooter: false,
        margin: { top: 0, right: 0, bottom: 0, left: 0 },
      });
      generated = { filename, outputPath, pageCount };
    } finally {
      await browser.close();
    }

    await copyFile(
      generated.outputPath,
      path.join(publicDir, generated.filename),
    );

    if (locale === "pt" && catalog === "pipe-fittings") {
      await copyFile(
        generated.outputPath,
        path.join(
          root,
          "public",
          "assets",
          "pipe-fittings",
          "catalogo-conexoes-roscadas.pdf",
        ),
      );
    }
    if (locale === "pt" && (catalog === "s6800" || catalog === "s710")) {
      await copyFile(
        generated.outputPath,
        path.join(
          root,
          "public",
          "assets",
          "valves",
          "catalogs",
          `Skid-Power-Valvulas-Esfera-${catalog.toUpperCase()}.pdf`,
        ),
      );
    }

    process.stdout.write(
      `Generated ${generated.filename} (${generated.pageCount} pages)\n`,
    );
  }
}
