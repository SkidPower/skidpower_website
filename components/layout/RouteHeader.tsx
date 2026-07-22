"use client";

import Image from "next/image";
import Link from "next/link";
import { FileText } from "lucide-react";
import { motion } from "framer-motion";
import { LinkedinIcon, WhatsappIcon, YoutubeIcon } from "@/components/icons";
import { useLocale } from "@/components/providers/LocaleProvider";
import { useQuote } from "@/components/providers/QuoteProvider";
import { LOCALES } from "@/lib/i18n";

const navByLocale = {
  pt: [
    ["Início", "/#home"],
    ["Catálogos", "/#catalogs"],
    ["Empresa", "/#company"],
    ["Soluções", "/#solutions"],
    ["Inpro/Seal", "/#inpro"],
  ],
  en: [
    ["Home", "/#home"],
    ["Catalogs", "/#catalogs"],
    ["Company", "/#company"],
    ["Solutions", "/#solutions"],
    ["Inpro/Seal", "/#inpro"],
  ],
  es: [
    ["Inicio", "/#home"],
    ["Catálogos", "/#catalogs"],
    ["Empresa", "/#company"],
    ["Soluciones", "/#solutions"],
    ["Inpro/Seal", "/#inpro"],
  ],
} as const;

const quoteLabel = {
  pt: "Lista de cotação",
  en: "Quote list",
  es: "Lista de cotización",
};

export default function RouteHeader() {
  const { locale, setLocale, homeDictionary } = useLocale();
  const { itemCount } = useQuote();

  return (
    <header className="relative z-40 flex h-[68px] shrink-0 items-center justify-between border-b border-line/75 px-5 sm:h-[84px] sm:px-9 lg:px-12">
      <Link href="/#home" className="flex shrink-0 items-center" aria-label="Skid Power - início">
        <Image
          src="/logo_preto.png"
          alt="Skid Power"
          width={180}
          height={71}
          priority
          className="h-9 w-auto select-none sm:h-12"
        />
      </Link>

      <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-5 lg:flex xl:gap-7">
        {navByLocale[locale].map(([label, href]) => (
          <Link
            key={href}
            href={href}
            className="text-sm font-medium text-ink-soft transition-colors hover:text-ink"
          >
            {label}
          </Link>
        ))}
      </nav>

      <div className="flex min-w-0 items-center gap-2 sm:gap-4">
        <div className="hidden items-center gap-0.5 xl:flex">
          <a
            href="https://www.youtube.com/results?search_query=Skid+Power"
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
            href="https://wa.me/?text=Ol%C3%A1%2C%20quero%20solicitar%20um%20or%C3%A7amento%20com%20a%20Skid%20Power."
            target="_blank"
            rel="noreferrer"
            aria-label={homeDictionary.social.whatsapp}
            className="grid h-8 w-8 place-items-center rounded-md text-ink hover:bg-surface"
          >
            <WhatsappIcon className="h-4 w-4" />
          </a>
        </div>

        <div className="flex items-center rounded-full border border-line bg-white p-0.5">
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
                    className="absolute inset-0 rounded-full bg-ink"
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
          className="relative grid h-9 w-9 shrink-0 place-items-center rounded-md bg-ink text-white transition-colors hover:bg-gold sm:h-10 sm:w-10"
        >
          <FileText className="h-[18px] w-[18px]" strokeWidth={1.8} />
          {itemCount > 0 && (
            <span className="absolute -right-1.5 -top-1.5 grid min-h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[10px] font-bold text-white">
              {itemCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
