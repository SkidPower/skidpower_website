"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactElement } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ExternalLink, Mail, MessageCircle } from "lucide-react";
import { type CatalogLine, type ClientLogo, type Dictionary, type SlideId } from "@/lib/i18n";
import { ISO_VERIFY_URL } from "@/lib/iso-certification";
import { IsoCertificateList, useIsoViewer } from "@/components/iso/IsoCertificates";
import {
  ArrowRight,
  FlowIcon,
  LinkedinIcon,
  SealIcon,
  ShieldIcon,
  ValveIcon,
} from "@/components/icons";
import { useTheme } from "@/components/providers/ThemeProvider";

interface SlidesProps {
  dict: Dictionary;
  active: SlideId;
  onNavigate: (id: SlideId) => void;
}

const whatsappHref =
  "https://wa.me/551145222237?text=Ol%C3%A1%2C%20quero%20falar%20com%20a%20engenharia%20da%20Skid%20Power.";

// Panel swap: ~0.16 s out, ~0.5 s in (was ~0.28 s out, ~1.1 s in). Only
// opacity/transform animate, so the compositor handles it off the main thread.
const container: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.03 },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.16, ease: [0.4, 0, 1, 1] },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] } },
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <motion.span
      variants={item}
      className="mb-4 inline-flex max-w-xl items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-gold-deep sm:text-[11px]"
    >
      <span className="h-px w-7 shrink-0 bg-gold" />
      <span className="text-gold-text">{children}</span>
    </motion.span>
  );
}

function Title({
  children,
  compact = false,
}: {
  children: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <motion.h1
      variants={item}
      className={`max-w-xl text-balance font-bold leading-[1.04] tracking-normal text-ink ${
        compact ? "text-3xl sm:text-4xl xl:text-5xl" : "text-4xl sm:text-5xl xl:text-6xl"
      }`}
    >
      {children}
    </motion.h1>
  );
}

function PrimaryCta({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-2 rounded-full bg-strong px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-gold ${className}`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
    </a>
  );
}

function HeroSlide({
  dict,
  onNavigate,
}: {
  dict: Dictionary;
  onNavigate: (id: SlideId) => void;
}) {
  return (
    <div className="home-hero-content">
      <Eyebrow>{dict.hero.eyebrow}</Eyebrow>
      <Title>
        <span className="home-hero-title-line">{dict.hero.titleLead}</span>
        <br />
        <span className="home-hero-title-line">
          {dict.hero.titleBridge}{" "}
          <span className="text-gold-gradient">{dict.hero.titleAccent}</span>
        </span>
      </Title>
      <motion.p
        variants={item}
        className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-ink-soft sm:text-lg"
      >
        {dict.hero.subtitle}
      </motion.p>

      <motion.div variants={item} className="home-hero-actions mt-6 flex flex-wrap items-center gap-3">
        <PrimaryCta href={whatsappHref} className="hero-primary-cta">
          {dict.hero.quote}
        </PrimaryCta>
        <button
          type="button"
          onClick={() => onNavigate("funcao")}
          className="hero-products-link group inline-flex items-center gap-2 rounded-full border border-ink/20 bg-surface-card px-7 py-3.5 text-sm font-semibold text-ink transition-colors duration-200 hover:border-gold hover:text-gold-deep"
        >
          {dict.hero.datasheet}
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </motion.div>

      <motion.div
        variants={item}
        className="home-client-proof mt-8 max-w-xl border-t border-line pt-5"
      >
        <p className="company-clients-title mb-3 max-w-lg text-balance font-bold leading-snug text-ink">
          {dict.linha.clientsTitle}
        </p>
        <ClientRail clients={dict.linha.clients} />
      </motion.div>
    </div>
  );
}

function ProductFamilyCard({
  line,
  onNavigate,
}: {
  line: CatalogLine;
  onNavigate: (id: SlideId) => void;
}) {
  const content = (
    <span className="home-product-card group relative block aspect-[1.55/1] overflow-hidden rounded-md bg-strong text-left text-white sm:aspect-square">
      <span className="absolute inset-0">
        <Image
          src={line.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 190px, 42vw"
          className="object-cover transition duration-500 group-hover:scale-[1.045]"
        />
      </span>
      <span className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-black/90 via-black/42 to-transparent" />
      <span className="absolute inset-x-0 bottom-0 h-px bg-gold/80" />
      <span className="absolute inset-x-0 bottom-0 z-10 p-3.5">
        <span className="block text-[15px] font-bold leading-[1.12] text-white sm:text-base">
          {line.name}
        </span>
        <span className="mt-1.5 block text-[9px] font-semibold uppercase tracking-[0.12em] text-gold-bright">
          {line.note}
        </span>
      </span>
    </span>
  );

  if (line.target) {
    return (
      <button type="button" onClick={() => onNavigate(line.target!)} className="block w-full">
        {content}
      </button>
    );
  }

  if (!line.href) return content;

  const external = line.href.startsWith("http") || line.href.endsWith(".pdf");
  if (external) {
    return (
      <a href={line.href} target="_blank" rel="noopener noreferrer" className="block">
        {content}
      </a>
    );
  }

  return <Link href={line.href} className="block">{content}</Link>;
}

function FuncaoSlide({
  dict,
  onNavigate,
}: {
  dict: Dictionary;
  onNavigate: (id: SlideId) => void;
}) {
  return (
    <div className="home-products-content">
      <Eyebrow>{dict.funcao.eyebrow}</Eyebrow>
      <Title compact>{dict.funcao.title}</Title>
      <motion.p
        variants={item}
        className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-ink-soft sm:text-base"
      >
        {dict.funcao.body}
      </motion.p>

      <motion.div variants={item} className="home-product-grid mt-5 grid max-w-[650px] grid-cols-2 gap-2.5 sm:grid-cols-4">
        {dict.funcao.catalogLines.map((line) => (
          <ProductFamilyCard key={line.name} line={line} onNavigate={onNavigate} />
        ))}
      </motion.div>
    </div>
  );
}

function ClientMark({ client }: { client: ClientLogo }) {
  const { theme } = useTheme();

  if (client.image) {
    const isPetrobras = client.name.toLowerCase() === "petrobras";
    const source =
      theme === "dark" && isPetrobras ? "/marcas/petrobras_white.png" : client.image;

    return (
      <span className="company-client-mark flex shrink-0 items-center justify-center overflow-hidden">
        <Image
          src={source}
          alt={client.name}
          width={170}
          height={48}
          className={`company-client-image max-w-full object-contain ${
            isPetrobras ? "client-petrobras-logo" : ""
          }`}
        />
      </span>
    );
  }

  const [count, ...label] = (client.text ?? client.name).split(" ");

  return (
    <span className="company-client-more flex shrink-0 items-center gap-2 border-l border-line pl-3">
      <strong className="text-gold-text text-lg font-bold leading-none">{count}</strong>
      <span className="text-left text-[8px] font-bold uppercase leading-tight tracking-[0.04em] text-ink-soft">
        {label.join(" ")}
      </span>
    </span>
  );
}

function ClientRail({ clients }: { clients: ClientLogo[] }) {
  return (
    <div className="company-client-rail max-w-xl overflow-hidden">
      <div className="flex w-full flex-nowrap items-center justify-between gap-2">
        {clients.map((client) => (
          <span key={client.name}>
            <ClientMark client={client} />
          </span>
        ))}
      </div>
    </div>
  );
}

function ElfsightFeed() {
  useEffect(() => {
    const src = "https://elfsightcdn.com/platform.js";
    document
      .querySelectorAll<HTMLScriptElement>(`script[src="${src}"]`)
      .forEach((script) => script.remove());

    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div
      className="elfsight-app-4256be33-2d83-4918-b5c6-58d0b1566736"
      data-elfsight-app-lazy
    />
  );
}

function LinhaSlide({ dict }: { dict: Dictionary }) {
  return (
    <div className="home-company-content">
      <Eyebrow>{dict.linha.eyebrow}</Eyebrow>
      <Title compact>
        <span className="whitespace-nowrap">
          {dict.linha.titleLead}{" "}
          <span className="text-gold-gradient">{dict.linha.titleAccent}</span>
        </span>
      </Title>
      <motion.p
        variants={item}
        className="company-intro mt-3 max-w-2xl text-pretty text-sm leading-relaxed text-ink-soft sm:text-base"
      >
        {dict.linha.body}
      </motion.p>

      <motion.figure
        variants={item}
        className="company-facade-stage relative mt-3 max-w-2xl overflow-hidden rounded-md bg-strong"
      >
        <Image
          src="/assets/fachada_skid.png"
          alt={dict.linha.facilityLabel}
          fill
          sizes="(min-width: 1024px) 700px, 90vw"
          className="company-facade-image object-cover"
        />
        <span className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/72 via-black/16 to-transparent" />
        <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-4 py-3 text-white">
          <span className="text-sm font-bold">{dict.linha.facilityLabel}</span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-white/80">
            {dict.linha.facilityMeta}
          </span>
        </figcaption>
      </motion.figure>

      <motion.div
        variants={item}
        className="company-address-list mt-3 max-w-2xl divide-y divide-line border-y border-line"
      >
        {dict.linha.locations.map((location) => (
          <div
            key={`${location.address}-${location.role}`}
            className="grid gap-3 py-3.5 sm:grid-cols-[1fr_auto] sm:items-center"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-gold-deep">
                  {location.region}
                </p>
                <span className="rounded-full bg-strong px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.06em] text-white">
                  {location.role}
                </span>
              </div>
              <p className="mt-2 text-[13px] font-semibold leading-snug text-ink sm:text-[14px]">
                {location.address}
              </p>
            </div>
            <a
              href={location.map.replace("&output=embed", "")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-surface-card px-4 py-2 text-[10px] font-bold uppercase tracking-[0.1em] text-ink transition-colors duration-200 hover:border-gold hover:text-gold-deep"
            >
              {dict.linha.mapTitle}
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        ))}
      </motion.div>

      <motion.div
        variants={item}
        className="company-contact-strip mt-2 grid max-w-2xl grid-cols-1 border-b border-line sm:grid-cols-2 sm:divide-x sm:divide-line"
      >
        <a
          href="mailto:vendas@skidpower.com"
          className="group flex min-w-0 items-center gap-3 py-3 sm:pr-6"
        >
          <Mail className="h-4 w-4 shrink-0 text-gold-deep" strokeWidth={1.8} />
          <span className="min-w-0">
            <span className="block text-[9px] font-bold uppercase tracking-[0.1em] text-ink-faint">
              {dict.linha.salesLabel}
            </span>
            <span className="mt-0.5 block truncate text-[13px] font-bold text-ink transition-colors group-hover:text-gold-deep">
              vendas@skidpower.com
            </span>
          </span>
        </a>
        <a
          href="https://wa.me/551145222237"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-w-0 items-center gap-3 border-t border-line py-3 sm:border-t-0 sm:pl-6"
        >
          <MessageCircle className="h-4 w-4 shrink-0 text-gold-deep" strokeWidth={1.8} />
          <span className="min-w-0">
            <span className="block text-[9px] font-bold uppercase tracking-[0.1em] text-ink-faint">
              {dict.linha.phoneLabel}
            </span>
            <span className="mt-0.5 block text-[13px] font-bold text-ink transition-colors group-hover:text-gold-deep">
              +55 (11) 4522-2237
            </span>
          </span>
        </a>
      </motion.div>
    </div>
  );
}

function IsoSlide({ dict }: { dict: Dictionary }) {
  const { openCertificate } = useIsoViewer();

  return (
    <div className="home-iso-content" data-internal-scroll>
      <Eyebrow>{dict.iso.eyebrow}</Eyebrow>
      <Title compact>
        {dict.iso.titleLead} <span className="text-gold-gradient">{dict.iso.titleAccent}</span>
      </Title>
      <motion.p
        variants={item}
        className="iso-intro mt-3 max-w-2xl text-pretty text-sm leading-relaxed text-ink-soft sm:text-base"
      >
        {dict.iso.body}
      </motion.p>

      <motion.div variants={item} className="iso-facts-frame mt-5 max-w-2xl">
        <dl className="iso-facts grid border-y border-line">
          {dict.iso.facts.map((fact) => (
            <div key={fact.label} className="iso-fact min-w-0 py-3">
              <dt className="truncate text-[9px] font-bold uppercase tracking-[0.1em] text-ink-faint">
                {fact.label}
              </dt>
              <dd className="mt-1 truncate text-[14px] font-bold leading-tight text-ink sm:text-[15px]">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </motion.div>

      <motion.div variants={item} className="iso-mobile-certificates mt-4 max-w-2xl lg:hidden">
        <IsoCertificateList dict={dict} />
      </motion.div>

      <motion.dl variants={item} className="iso-details mt-3 max-w-2xl divide-y divide-line border-b border-line">
        {dict.iso.details.map((row) => (
          <div
            key={row.label}
            className="iso-detail grid gap-1 py-2.5"
          >
            <dt className="text-[10px] font-bold uppercase tracking-[0.1em] text-gold-deep sm:pt-px">
              {row.label}
            </dt>
            <dd className="text-[13px] font-semibold leading-snug text-ink">{row.value}</dd>
          </div>
        ))}
      </motion.dl>

      <motion.div variants={item} className="iso-actions mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => openCertificate(0)}
          className="group inline-flex items-center gap-2 rounded-full bg-strong px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-gold"
        >
          {dict.iso.viewCta}
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
        <a
          href={ISO_VERIFY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface-card px-6 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-gold hover:text-gold-deep"
        >
          {dict.iso.verifyCta}
          <ExternalLink className="h-4 w-4" strokeWidth={1.8} />
        </a>
      </motion.div>
    </div>
  );
}

const solutionIcons = [FlowIcon, ValveIcon, ShieldIcon, SealIcon];

function VantagensSlide({
  dict,
  onNavigate,
}: {
  dict: Dictionary;
  onNavigate: (id: SlideId) => void;
}) {
  const [view, setView] = useState<"capabilities" | "updates">("capabilities");

  return (
    <div className="home-solutions-content">
      <Eyebrow>{dict.vantagens.eyebrow}</Eyebrow>
      <Title compact>
        {dict.vantagens.titleLead}{" "}
        <span className="text-gold-gradient">{dict.vantagens.titleAccent}</span>
      </Title>
      <motion.p
        variants={item}
        className="solutions-intro mt-3 max-w-2xl text-pretty text-sm leading-relaxed text-ink-soft sm:text-base"
      >
        {dict.vantagens.body}
      </motion.p>

      <motion.div
        variants={item}
        className="solutions-actions mt-5 flex flex-wrap items-center justify-start gap-3"
      >
        <PrimaryCta href={whatsappHref}>{dict.vantagens.cta}</PrimaryCta>
        <button
          type="button"
          onClick={() => onNavigate("specs")}
          className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface-card px-6 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-gold hover:text-gold-deep"
        >
          {dict.vantagens.inproCta}
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </motion.div>

      <motion.div
        variants={item}
        className="solutions-view-switch mt-4 inline-flex border-b border-line"
        role="tablist"
        aria-label={dict.vantagens.eyebrow}
      >
        <button
          type="button"
          role="tab"
          aria-selected={view === "capabilities"}
          onClick={() => setView("capabilities")}
          className={view === "capabilities" ? "is-active" : ""}
        >
          {dict.vantagens.capabilitiesTab}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={view === "updates"}
          onClick={() => setView("updates")}
          className={view === "updates" ? "is-active" : ""}
        >
          {dict.vantagens.updatesTab}
        </button>
      </motion.div>

      <AnimatePresence mode="wait" initial={false}>
        {view === "capabilities" ? (
          <motion.div
            key="capabilities"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="solutions-capabilities mt-2 max-w-2xl border-y border-line"
          >
            {dict.vantagens.solutionRows.map((row, index) => {
              const Icon = solutionIcons[index % solutionIcons.length];
              return (
                <div
                  key={row.label}
                  className="solution-capability-row grid grid-cols-[36px_minmax(0,1fr)] items-start gap-3 border-b border-line py-3 last:border-b-0"
                >
                  <Icon className="mt-0.5 h-6 w-6 text-gold-deep" />
                  <div className="min-w-0 sm:grid sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-5">
                    <h2 className="text-sm font-bold leading-snug text-ink">{row.label}</h2>
                    <p className="mt-1 text-xs leading-relaxed text-ink-soft sm:mt-0">
                      {row.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        ) : (
          <motion.div
            key="updates"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="linkedin-feed-shell mt-3 max-w-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-line pb-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-gold-deep">
                {dict.vantagens.post.meta}
              </p>
              <a
                href={dict.vantagens.post.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-strong px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:bg-gold"
              >
                {dict.vantagens.linkedinCta}
                <LinkedinIcon className="h-4 w-4 shrink-0" />
              </a>
            </div>
            <div
              className="linkedin-feed-stage soft-scroll mt-2 overflow-x-hidden overflow-y-auto bg-surface-card"
              data-internal-scroll
            >
              <ElfsightFeed />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SpecsSlide({ dict }: { dict: Dictionary }) {
  return (
    <div className="home-inpro-content">
      <motion.div variants={item} className="inpro-brand-mark mb-5">
        <Image
          src="/assets/inpro_png.png"
          alt="Inpro/Seal"
          width={190}
          height={44}
          className="h-8 w-auto"
        />
      </motion.div>
      <motion.h1
        variants={item}
        className="max-w-2xl text-balance text-3xl font-bold leading-[1.02] tracking-normal text-ink sm:text-4xl xl:text-[46px]"
      >
        {dict.specs.titleLead}
        <br />
        <span className="text-gold-gradient">{dict.specs.titleAccent}</span>
      </motion.h1>
      <motion.p
        variants={item}
        className="mt-4 max-w-2xl text-pretty text-sm leading-relaxed text-ink-soft sm:text-base"
      >
        {dict.specs.body}
      </motion.p>

      <motion.div variants={item} className="inpro-action mt-5 flex flex-wrap items-center gap-3">
        <PrimaryCta href={whatsappHref}>{dict.specs.cta}</PrimaryCta>
      </motion.div>

      <motion.div
        variants={item}
        className="inpro-pillars mt-5 grid max-w-2xl border-y border-line sm:grid-cols-2 sm:divide-x sm:divide-line"
      >
        {dict.specs.pillars.map((pillar) => (
          <div key={pillar.label} className="inpro-pillar py-4 sm:px-5 sm:first:pl-0">
            <p className="text-base font-bold leading-tight text-ink">{pillar.label}</p>
            <p className="mt-2 text-xs leading-relaxed text-ink-soft">{pillar.text}</p>
          </div>
        ))}
      </motion.div>

      <motion.dl variants={item} className="inpro-facts mt-4 max-w-2xl divide-y divide-line">
        {dict.specs.rows.map((row) => (
          <div key={row.label} className="grid gap-1 py-2.5 sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-4">
            <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-gold-deep">
              {row.label}
            </dt>
            <dd className="text-[13px] font-semibold leading-snug text-ink">{row.value}</dd>
          </div>
        ))}
      </motion.dl>

    </div>
  );
}

const SLIDE_MAP: Record<
  SlideId,
  (p: { dict: Dictionary; onNavigate: (id: SlideId) => void }) => ReactElement
> = {
  hero: HeroSlide,
  funcao: FuncaoSlide,
  linha: LinhaSlide,
  iso: IsoSlide,
  vantagens: VantagensSlide,
  specs: SpecsSlide,
};

export default function Slides({ dict, active, onNavigate }: SlidesProps) {
  const Current = SLIDE_MAP[active];

  return (
    <div className="relative flex h-full w-full items-start">
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          variants={container}
          initial="hidden"
          animate="show"
          exit="exit"
          className="flex w-full flex-col"
        >
          <Current dict={dict} onNavigate={onNavigate} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
