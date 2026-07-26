import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CatalogToolbar from "@/components/catalog/CatalogToolbar";
import TechnicalPrintCatalog from "@/components/catalog/TechnicalPrintCatalog";
import {
  TECHNICAL_CATALOG_FILES,
  TECHNICAL_CATALOG_IDS,
  isTechnicalCatalogId,
  technicalCatalogPdf,
} from "@/lib/catalog-publications";
import type { Locale } from "@/lib/i18n";
import styles from "../../fittings/catalog.module.css";

export const metadata: Metadata = {
  title: "Catálogos técnicos | Skid Power",
  robots: { index: false, follow: false },
};

export function generateStaticParams() {
  return TECHNICAL_CATALOG_IDS.map((catalog) => ({ catalog }));
}

const isLocale = (value: string | undefined): value is Locale =>
  value === "pt" || value === "en" || value === "es";

export default async function TechnicalCatalogPage({
  params,
  searchParams,
}: {
  params: Promise<{ catalog: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  const { catalog } = await params;
  const query = await searchParams;
  if (!isTechnicalCatalogId(catalog)) notFound();
  const locale: Locale = isLocale(query.lang) ? query.lang : "pt";
  const pdfHref = technicalCatalogPdf(catalog, locale);

  return (
    <main
      className={styles.catalogDocument}
      data-print-catalog
      data-locale={locale}
      data-catalog-id={catalog}
      data-pdf-filename={TECHNICAL_CATALOG_FILES[catalog][locale]}
    >
      <CatalogToolbar
        locale={locale}
        pdfHref={pdfHref}
        localeBasePath={`/catalog/technical/${catalog}`}
      />
      <TechnicalPrintCatalog catalog={catalog} locale={locale} styles={styles} />
    </main>
  );
}
