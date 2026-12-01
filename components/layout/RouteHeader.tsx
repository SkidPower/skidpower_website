"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, FileText, Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { LinkedinIcon, WhatsappIcon, YoutubeIcon } from "@/components/icons";
import { useLocale } from "@/components/providers/LocaleProvider";
import { useQuote } from "@/components/providers/QuoteProvider";
import { LOCALES, type CatalogLine, type SlideId } from "@/lib/i18n";
import ThemeToggle from "@/components/ThemeToggle";
import { useTheme } from "@/components/providers/ThemeProvider";

const HOME_HREF: Record<SlideId, string> = {
  hero: "/#home",
  funcao: "/#products",
  linha: "/#company",
  iso: "/#iso9001",
  vantagens: "/#solutions",
  specs: "/#inpro",
};

const NAV_ITEMS: {
  key: "valvula" | "funcao" | "linha" | "iso" | "vantagens" | "specs";
  href: string;
}[] = [
  { key: "valvula", href: HOME_HREF.hero },
  { key: "funcao", href: HOME_HREF.funcao },
  { key: "linha", href: HOME_HREF.linha },
  { key: "iso", href: HOME_HREF.iso },
  { key: "vantagens", href: HOME_HREF.vantagens },
  { key: "specs", href: HOME_HREF.specs },
];

const quoteLabel = {
  pt: "Lista de cotação",
  en: "Quote list",
  es: "Lista de cotización",
};

function productHref(product: CatalogLine) {
  if (product.href) return product.href;
  if (product.target) return HOME_HREF[product.target];
  return HOME_HREF.funcao;
}

function RouteProductItem({
  product,
  compact = false,
  onClose,
}: {
  product: CatalogLine;
  compact?: boolean;
  onClose: () => void;
}) {
  const href = productHref(product);
  const external = href.startsWith("http") || href.endsWith(".pdf");
  const content = (
    <span className="group flex min-w-0 items-center gap-3 text-left">
      <span
        className={`relative shrink-0 overflow-hidden rounded-sm bg-strong ${
          compact ? "h-11 w-11" : "h-12 w-14"
        }`}
      >
        <Image
          src={product.image}
          alt=""
          fill
          sizes="56px"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </span>
      <span className="min-w-0">
        <span className="block text-[13px] font-bold leading-tight text-ink">{product.name}</span>
        <span className="mt-1 block truncate text-[10px] font-semibold text-gold-deep">
          {product.note}
        </span>
      </span>
    </span>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClose}
        className="block rounded-md p-2 transition-colors hover:bg-gold-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      onClick={onClose}
      className="block rounded-md p-2 transition-colors hover:bg-gold-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      {content}
    </Link>
  );
}

export default function RouteHeader() {
  const { locale, setLocale, homeDictionary } = useLocale();
  const { itemCount } = useQuote();
  const { theme } = useTheme();
  const pathname = usePathname();
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const productRouteActive =
    pathname.startsWith("/fittings") ||
    pathname.startsWith("/pipe-fittings") ||
    pathname.startsWith("/panels") ||
    pathname.startsWith("/skid-services") ||
    pathname.startsWith("/tubings") ||
    pathname.startsWith("/flanges") ||
    pathname.startsWith("/manifolds") ||
    pathname.startsWith("/valves");

  useEffect(() => {
    const closeOnOutside = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setProductsOpen(false);
        setMobileOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setProductsOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="relative z-40 flex h-[68px] shrink-0 items-center justify-between border-b border-line/75 px-5 sm:h-[84px] sm:px-9 lg:px-12"
    >
      <Link href="/#home" className="flex shrink-0 items-center" aria-label="Skid Power - início">
        <Image
          src={theme === "dark" ? "/assets/logo_branco.png" : "/logo_preto.png"}
          alt="Skid Power"
          width={180}
          height={71}
          priority
          className="h-9 w-auto select-none sm:h-12"
        />
      </Link>

      <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-4 lg:flex xl:gap-5 min-[1400px]:gap-7">
        {NAV_ITEMS.map(({ key, href }) => {
          if (key === "funcao") {
            return (
              <div
                key={key}
                className="relative"
                onMouseEnter={() => setProductsOpen(true)}
                onMouseLeave={() => setProductsOpen(false)}
              >
                <Link
                  href={href}
                  onClick={() => setProductsOpen(false)}
                  aria-haspopup="menu"
                  aria-expanded={productsOpen}
                  className={`relative flex h-9 items-center gap-1.5 py-1 text-[13px] font-medium min-[1400px]:text-sm transition-colors duration-200 ${
                    productRouteActive ? "text-ink" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {homeDictionary.nav[key]}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      productsOpen ? "rotate-180" : ""
                    }`}
                    strokeWidth={1.8}
                  />
                  {productRouteActive && (
                    <span className="absolute -bottom-0.5 inset-x-0 h-[2px] rounded-full bg-gold" />
                  )}
                </Link>

                {productsOpen && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-1/2 top-full w-[540px] -translate-x-1/2 pt-3"
                  >
                    <div className="rounded-lg border border-line bg-surface-card p-3 shadow-[0_24px_70px_rgba(0,0,0,0.28)]">
                      <div className="grid grid-cols-2 gap-1">
                        {homeDictionary.funcao.catalogLines.map((product) => (
                          <RouteProductItem
                            key={product.name}
                            product={product}
                            onClose={() => setProductsOpen(false)}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            );
          }

          return (
            <Link
              key={key}
              href={href}
              className="relative flex h-9 items-center py-1 text-[13px] font-medium min-[1400px]:text-sm text-ink-soft transition-colors duration-200 hover:text-ink"
            >
              {homeDictionary.nav[key]}
            </Link>
          );
        })}
      </nav>

      <div className="flex min-w-0 items-center gap-2 sm:gap-4">
        <div className="hidden items-center gap-0.5 xl:flex">
          <a
            href="https://www.youtube.com/@skidpower"
            target="_blank"
            rel="noreferrer"
            aria-label={homeDictionary.social.youtube}
            className="grid h-8 w-8 place-items-center rounded-md text-ink hover:bg-surface"
          >
            <YoutubeIcon className="h-4 w-4" />
          </a>
          <a
            href="https://br.linkedin.com/company/skid-power"
            target="_blank"
            rel="noreferrer"
            aria-label={homeDictionary.social.linkedin}
            className="grid h-8 w-8 place-items-center rounded-md text-ink hover:bg-surface"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <a
            href="https://wa.me/551145222237?text=Ol%C3%A1%2C%20quero%20solicitar%20um%20or%C3%A7amento%20com%20a%20Skid%20Power."
            target="_blank"
            rel="noreferrer"
            aria-label={homeDictionary.social.whatsapp}
            className="grid h-8 w-8 place-items-center rounded-md text-ink hover:bg-surface"
          >
            <WhatsappIcon className="h-4 w-4" />
          </a>
        </div>

        <ThemeToggle locale={locale} compact />

        <div className="flex items-center rounded-full border border-line bg-surface-card p-0.5">
          {LOCALES.map(({ code, label }) => {
            const active = locale === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => setLocale(code)}
                className={`relative rounded-full px-2 py-1 text-[10px] font-bold sm:px-2.5 sm:text-xs ${
                  active ? "text-white" : "text-ink-faint hover:text-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="route-lang-pill"
                    className="absolute inset-0 rounded-full bg-strong"
                    transition={{ type: "spring", stiffness: 480, damping: 36 }}
                  />
                )}
                <span className="relative">{label}</span>
              </button>
            );
          })}
        </div>

        <Link
          href="/quote"
          title={quoteLabel[locale]}
          aria-label={`${quoteLabel[locale]}: ${itemCount}`}
          className="relative grid h-9 w-9 shrink-0 place-items-center rounded-md bg-strong text-white transition-colors hover:bg-gold sm:h-10 sm:w-10"
        >
          <FileText className="h-[18px] w-[18px]" strokeWidth={1.8} />
          {itemCount > 0 && (
            <span className="absolute -right-1.5 -top-1.5 grid min-h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[10px] font-bold text-white">
              {itemCount}
            </span>
          )}
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={mobileOpen}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-line text-ink lg:hidden"
        >
          {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
        </button>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute inset-x-4 top-[calc(100%-5px)] max-h-[calc(100vh-92px)] overflow-y-auto rounded-lg border border-line bg-surface-card p-3 shadow-[0_24px_70px_rgba(0,0,0,0.32)] sm:inset-x-8"
        >
          <div className="flex flex-col">
            {NAV_ITEMS.map(({ key, href }) =>
              key === "funcao" ? (
                <button
                  key={key}
                  type="button"
                  onClick={() => setProductsOpen((open) => !open)}
                  className="flex min-h-11 items-center justify-between border-b border-line px-2 text-left text-sm font-bold text-ink"
                >
                  {homeDictionary.nav[key]}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${productsOpen ? "rotate-180" : ""}`}
                  />
                </button>
              ) : (
                <Link
                  key={key}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-11 items-center border-b border-line px-2 text-sm font-bold text-ink"
                >
                  {homeDictionary.nav[key]}
                </Link>
              ),
            )}
          </div>

          {productsOpen && (
            <div className="mt-2 grid grid-cols-2 gap-1 border-b border-line pb-3">
              {homeDictionary.funcao.catalogLines.map((product) => (
                <RouteProductItem
                  key={product.name}
                  product={product}
                  compact
                  onClose={() => {
                    setProductsOpen(false);
                    setMobileOpen(false);
                  }}
                />
              ))}
            </div>
          )}
        </motion.div>
      )}
    </header>
  );
}
