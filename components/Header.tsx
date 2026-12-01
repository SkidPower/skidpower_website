"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import {
  LOCALES,
  type CatalogLine,
  type Dictionary,
  type Locale,
  type SlideId,
} from "@/lib/i18n";
import { LinkedinIcon, WhatsappIcon, YoutubeIcon } from "@/components/icons";
import ThemeToggle from "@/components/ThemeToggle";
import { useTheme } from "@/components/providers/ThemeProvider";

interface HeaderProps {
  dict: Dictionary;
  locale: Locale;
  active: SlideId;
  onNavigate: (id: SlideId) => void;
  onLocale: (l: Locale) => void;
}

const NAV: { id: SlideId; key: keyof Dictionary["nav"] }[] = [
  { id: "hero", key: "valvula" },
  { id: "funcao", key: "funcao" },
  { id: "linha", key: "linha" },
  { id: "iso", key: "iso" },
  { id: "vantagens", key: "vantagens" },
  { id: "specs", key: "specs" },
];

const SOCIALS = [
  {
    Icon: YoutubeIcon,
    href: "https://www.youtube.com/@skidpower",
    key: "youtube" as const,
  },
  {
    Icon: LinkedinIcon,
    href: "https://br.linkedin.com/company/skid-power",
    key: "linkedin" as const,
  },
  {
    Icon: WhatsappIcon,
    href: "https://wa.me/551145222237?text=Ol%C3%A1%2C%20quero%20solicitar%20um%20or%C3%A7amento%20com%20a%20Skid%20Power.",
    key: "whatsapp" as const,
  },
];

function ProductMenuItem({
  product,
  onNavigate,
  onClose,
  compact = false,
}: {
  product: CatalogLine;
  onNavigate: (id: SlideId) => void;
  onClose: () => void;
  compact?: boolean;
}) {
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
        <span className="block text-[13px] font-bold leading-tight text-ink">
          {product.name}
        </span>
        <span className="mt-1 block truncate text-[10px] font-semibold text-gold-deep">
          {product.note}
        </span>
      </span>
    </span>
  );

  if (product.target) {
    return (
      <button
        type="button"
        onClick={() => {
          onNavigate(product.target!);
          onClose();
        }}
        className="w-full rounded-md p-2 transition-colors hover:bg-gold-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        {content}
      </button>
    );
  }

  if (!product.href) return null;
  const external = product.href.startsWith("http") || product.href.endsWith(".pdf");

  if (external) {
    return (
      <a
        href={product.href}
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
      href={product.href}
      onClick={onClose}
      className="block rounded-md p-2 transition-colors hover:bg-gold-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      {content}
    </Link>
  );
}

export default function Header({
  dict,
  locale,
  active,
  onNavigate,
  onLocale,
}: HeaderProps) {
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const productsRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const closeOnOutside = (event: PointerEvent) => {
      if (!productsRef.current?.contains(event.target as Node)) setProductsOpen(false);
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

  const navigate = (id: SlideId) => {
    onNavigate(id);
    if (id !== "funcao") setProductsOpen(false);
    setMobileOpen(false);
  };

  return (
    <header className="home-header relative z-40 flex items-center justify-between px-5 py-5 sm:px-10 lg:px-12 xl:px-16">
      <button
        type="button"
        onClick={() => navigate("hero")}
        className="group flex items-center"
        aria-label="Skid Power - início"
      >
        <Image
          src={theme === "dark" ? "/assets/logo_branco.png" : "/logo_preto.png"}
          alt="Skid Power"
          width={180}
          height={71}
          priority
          className="home-header-logo h-10 w-auto select-none transition-transform duration-300 group-hover:scale-[1.03] sm:h-14"
        />
      </button>

      <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-4 lg:flex xl:gap-5 min-[1400px]:gap-7">
        {NAV.map(({ id, key }) => {
          const isActive = active === id;

          if (id === "funcao") {
            return (
              <div
                key={id}
                ref={productsRef}
                className="relative"
                onMouseEnter={() => setProductsOpen(true)}
                onMouseLeave={() => setProductsOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => {
                    onNavigate("funcao");
                    setProductsOpen(false);
                  }}
                  aria-haspopup="menu"
                  aria-expanded={productsOpen}
                  className={`relative flex h-9 items-center gap-1.5 py-1 text-[13px] font-medium min-[1400px]:text-sm transition-colors duration-200 ${
                    isActive ? "text-ink" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {dict.nav[key]}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      productsOpen ? "rotate-180" : ""
                    }`}
                    strokeWidth={1.8}
                  />
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full bg-gold"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                </button>

                {productsOpen && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-1/2 top-full w-[540px] -translate-x-1/2 pt-3"
                  >
                    <div className="rounded-lg border border-line bg-surface-card p-3 shadow-[0_24px_70px_rgba(0,0,0,0.28)]">
                      <div className="grid grid-cols-2 gap-1">
                        {dict.funcao.catalogLines.map((product) => (
                          <ProductMenuItem
                            key={product.name}
                            product={product}
                            onNavigate={onNavigate}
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
            <button
              key={id}
              type="button"
              onClick={() => navigate(id)}
              className={`relative flex h-9 items-center py-1 text-[13px] font-medium min-[1400px]:text-sm transition-colors duration-200 ${
                isActive ? "text-ink" : "text-ink-soft hover:text-ink"
              }`}
            >
              {dict.nav[key]}
              {isActive && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full bg-gold"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
            </button>
          );
        })}
      </nav>

      <div className="flex items-center gap-2 sm:gap-5">
        <ThemeToggle locale={locale} />

        <div className="flex items-center rounded-full border border-line bg-surface-card/60 p-0.5 backdrop-blur">
          {LOCALES.map(({ code, label }) => {
            const isActive = locale === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => onLocale(code)}
                className={`relative rounded-full px-2.5 py-1 text-xs font-semibold transition-colors duration-200 ${
                  isActive ? "text-white" : "text-ink-faint hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="lang-pill"
                    className="absolute inset-0 rounded-full bg-strong"
                    transition={{ type: "spring", stiffness: 480, damping: 36 }}
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>

        <div className="hidden items-center gap-1 sm:flex sm:gap-1.5 lg:hidden xl:flex">
          {SOCIALS.map(({ Icon, href, key }) => (
            <a
              key={key}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.social[key]}
              className="flex h-7 w-7 items-center justify-center rounded-lg text-ink transition-all duration-200 hover:bg-gold/10 hover:text-gold-deep sm:h-8 sm:w-8"
            >
              <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={mobileOpen}
          className="flex h-9 w-9 items-center justify-center rounded-md border border-line text-ink lg:hidden"
        >
          {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
        </button>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute inset-x-4 top-[calc(100%-6px)] max-h-[calc(100vh-92px)] overflow-y-auto rounded-lg border border-line bg-surface-card p-3 shadow-[0_24px_70px_rgba(0,0,0,0.32)] sm:inset-x-8"
        >
          <div className="flex flex-col">
            {NAV.map(({ id, key }) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  if (id === "funcao") {
                    onNavigate("funcao");
                    setProductsOpen((open) => !open);
                    return;
                  }
                  navigate(id);
                }}
                className="flex min-h-11 items-center justify-between border-b border-line px-2 text-left text-sm font-bold text-ink"
              >
                {dict.nav[key]}
                {id === "funcao" && (
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${productsOpen ? "rotate-180" : ""}`}
                  />
                )}
              </button>
            ))}
          </div>

          {productsOpen && (
            <div className="mt-2 grid grid-cols-2 gap-1 border-b border-line pb-3">
              {dict.funcao.catalogLines.map((product) => (
                <ProductMenuItem
                  key={product.name}
                  product={product}
                  onNavigate={onNavigate}
                  onClose={() => {
                    setProductsOpen(false);
                    setMobileOpen(false);
                  }}
                  compact
                />
              ))}
            </div>
          )}

          <div className="mt-3 flex items-center justify-center gap-3">
            {SOCIALS.map(({ Icon, href, key }) => (
              <a
                key={key}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={dict.social[key]}
                className="flex h-9 w-9 items-center justify-center rounded-md bg-surface text-ink"
              >
                <Icon className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </header>
  );
}
