"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, type ReactElement } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { fittingsCatalogPdf, type CatalogLine, type ClientLogo, type Dictionary, type ProductLine, type SlideId } from "@/lib/i18n";
import { useLocale } from "@/components/providers/LocaleProvider";
import { ArrowRight, DownloadIcon, LinkedinIcon } from "@/components/icons";

interface SlidesProps {
  dict: Dictionary;
  active: SlideId;
  onNavigate: (id: SlideId) => void;
}

const whatsappHref =
  "https://wa.me/?text=Ol%C3%A1%2C%20quero%20falar%20com%20a%20engenharia%20da%20Skid%20Power.";

const container: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.055 },
  },
  exit: {
    opacity: 0,
    y: -14,
    transition: { duration: 0.28, ease: [0.4, 0, 1, 1] },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.46, ease: [0.22, 1, 0.36, 1] } },
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <motion.span
      variants={item}
      className="mb-4 inline-flex max-w-xl items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-deep sm:text-[11px]"
    >
      <span className="h-px w-7 shrink-0 bg-gold" />
      <span>{children}</span>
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
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-gold"
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  );
}

function SecondaryCta({
  href,
  children,
  download = false,
}: {
  href: string;
  children: React.ReactNode;
  download?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-2 rounded-full border border-line bg-white/50 px-7 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:border-gold hover:text-gold"
    >
      {children}
      {download ? (
        <DownloadIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
      ) : (
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </a>
  );
}

function ProductTile({
  link,
  onNavigate,
  featured = false,
}: {
  link: ProductLine;
  onNavigate: (id: SlideId) => void;
  featured?: boolean;
}) {
  const tile = (
    <span
      className={`group relative block h-full overflow-hidden rounded-md bg-ink px-3 py-3 text-left text-white transition-all duration-300 hover:-translate-y-0.5 sm:px-4 ${
        featured ? "min-h-[84px] sm:min-h-[234px]" : "min-h-[70px] sm:min-h-[74px]"
      }`}
    >
      <Image
        src={link.image}
        alt=""
        fill
        sizes="280px"
        className="object-cover opacity-100 transition duration-500 group-hover:scale-[1.04]"
      />
      <span className="absolute inset-x-0 bottom-0 h-[78%] bg-gradient-to-t from-black/66 via-black/16 to-transparent" />
      <span className="absolute inset-0 bg-gradient-to-r from-black/14 via-transparent to-transparent" />
      <span className="absolute inset-x-0 bottom-0 h-px bg-gold/55" />

      {link.logo && (
        <span className="absolute right-2 top-2 z-10 rounded-sm bg-white/92 px-1.5 py-0.5">
          <Image
            src={link.logo}
            alt="Inpro/Seal"
            width={72}
            height={18}
            className="h-3 w-auto sm:h-3.5"
          />
        </span>
      )}

      <span className="relative z-10 flex h-full min-h-[46px] flex-col justify-end">
        <span
          className={`block max-w-[82%] font-bold leading-tight text-white ${
            featured ? "text-[15px] sm:text-2xl" : "text-[13px] sm:text-[14px]"
          }`}
        >
          {link.label}
        </span>
        <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.1em] text-gold-bright sm:text-[10px] sm:tracking-[0.12em]">
          {link.meta}
        </span>
      </span>
    </span>
  );

  if (link.href) {
    return <Link href={link.href} className="block h-full">{tile}</Link>;
  }

  return (
    <button type="button" onClick={() => onNavigate(link.target)} className="block h-full w-full">
      {tile}
    </button>
  );
}

function HeroSlide({
  dict,
  onNavigate,
}: {
  dict: Dictionary;
  onNavigate: (id: SlideId) => void;
}) {
  const { locale } = useLocale();
  const [primaryProduct, ...secondaryProducts] = dict.hero.productLinks;

  return (
    <>
      <Eyebrow>{dict.hero.eyebrow}</Eyebrow>
      <Title>
        {dict.hero.titleLead}
        <br />
        <span className="text-gold">{dict.hero.titleAccent}</span>
      </Title>
      <motion.p
        variants={item}
        className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-ink-soft sm:text-lg"
      >
        {dict.hero.subtitle}
      </motion.p>

      <motion.div variants={item} className="mt-6 flex flex-wrap items-center gap-3">
        <PrimaryCta href={whatsappHref}>{dict.hero.quote}</PrimaryCta>
        <SecondaryCta href={fittingsCatalogPdf(locale)} download>
          {dict.hero.datasheet}
        </SecondaryCta>
      </motion.div>

      <motion.div variants={item} className="mt-6 max-w-xl">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-[1.08fr_0.92fr]">
          {primaryProduct && (
            <ProductTile link={primaryProduct} onNavigate={onNavigate} featured />
          )}
          <div className="contents sm:grid sm:grid-cols-1 sm:gap-2">
            {secondaryProducts.map((link) => (
              <ProductTile key={link.label} link={link} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
      </motion.div>
    </>
  );
}

function CatalogRow({ line }: { line: CatalogLine }) {
  const external = line.href.startsWith("http") || line.href.endsWith(".pdf");
  return (
    <a
      href={line.href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group grid grid-cols-[118px_1fr] items-center gap-3 rounded-lg bg-ink px-2 py-2 text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-black sm:grid-cols-[164px_1fr_auto]"
    >
      <span className="relative block h-[60px] overflow-hidden rounded-md bg-white/5 sm:h-[82px]">
        <Image
          src={line.image}
          alt=""
          fill
          sizes="180px"
          className="scale-[1.24] object-cover opacity-95 transition duration-500 group-hover:scale-[1.34] group-hover:opacity-100"
        />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-bold leading-tight text-white">
          {line.name}
        </span>
        <span className="mt-1 block text-xs leading-snug text-white/68">
          {line.description}
        </span>
      </span>
      <span className="hidden whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.12em] text-gold-bright sm:block">
        {line.note}
      </span>
    </a>
  );
}

function FuncaoSlide({ dict }: { dict: Dictionary }) {
  return (
    <>
      <Eyebrow>{dict.funcao.eyebrow}</Eyebrow>
      <Title compact>{dict.funcao.title}</Title>
      <motion.p
        variants={item}
        className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-ink-soft"
      >
        {dict.funcao.body}
      </motion.p>

      <motion.div variants={item} className="mt-6 max-w-xl space-y-2.5">
        {dict.funcao.catalogLines.map((line) => (
          <CatalogRow key={line.name} line={line} />
        ))}
      </motion.div>
    </>
  );
}

function ClientMark({ client }: { client: ClientLogo }) {
  if (client.image) {
    return (
      <span className="flex h-9 w-12 shrink-0 items-center justify-center overflow-hidden sm:h-10 sm:w-16">
        <Image
          src={client.image}
          alt={client.name}
          width={170}
          height={48}
          className="max-h-6 max-w-full object-contain sm:max-h-7"
        />
      </span>
    );
  }

  return (
    <span className="flex h-9 w-[68px] shrink-0 items-center justify-center rounded-md bg-ink px-2 sm:h-10 sm:w-[92px]">
      <span className="text-center text-[8px] font-bold uppercase leading-tight tracking-[0.05em] text-white sm:text-[9px]">
        {client.text ?? client.name}
      </span>
    </span>
  );
}

function ClientRail({ clients }: { clients: ClientLogo[] }) {
  return (
    <div className="max-w-xl overflow-hidden">
      <div className="flex w-full flex-nowrap items-center gap-1.5 sm:gap-2.5">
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
    <>
      <Eyebrow>{dict.linha.eyebrow}</Eyebrow>
      <Title compact>{dict.linha.title}</Title>
      <motion.p
        variants={item}
        className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-ink-soft"
      >
        {dict.linha.body}
      </motion.p>

      <motion.div
        variants={item}
        className="mt-6 max-w-xl divide-y divide-line border-y border-line"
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
                <span className="rounded-full bg-ink px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.06em] text-white">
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
              className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.1em] text-ink transition-all duration-200 hover:border-gold hover:text-gold"
            >
              {dict.linha.mapTitle}
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        ))}
      </motion.div>

      <motion.div variants={item} className="mt-5 max-w-xl">
        <p className="mb-3 max-w-md text-xs font-bold leading-snug text-ink sm:text-sm">
          {dict.linha.clientsTitle}
        </p>
        <ClientRail clients={dict.linha.clients} />
      </motion.div>
    </>
  );
}

function VantagensSlide({ dict }: { dict: Dictionary }) {
  return (
    <>
      <Eyebrow>{dict.vantagens.eyebrow}</Eyebrow>
      <Title compact>{dict.vantagens.title}</Title>
      <motion.p
        variants={item}
        className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-ink-soft"
      >
        {dict.vantagens.body}
      </motion.p>

      <motion.div
        variants={item}
        className="mt-5 max-w-xl"
      >
        <div className="hidden items-center gap-3 border-y border-line py-3 sm:flex">
          {dict.vantagens.solutionRows.map((row) => (
            <span
              key={row.label}
              className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.1em] text-ink"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              {row.label}
            </span>
          ))}
        </div>

        <div className="mt-3">
          <div className="flex items-center justify-between gap-4 border-b border-line pb-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-gold-deep">
              {dict.vantagens.post.meta}
            </p>
            <a
              href={dict.vantagens.post.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:bg-gold"
            >
              {dict.vantagens.linkedinCta}
              <LinkedinIcon className="h-4 w-4 shrink-0" />
            </a>
          </div>

          <div className="mt-3 h-[246px] overflow-hidden bg-white sm:h-[302px] xl:h-[318px]">
            <ElfsightFeed />
          </div>
        </div>
      </motion.div>
    </>
  );
}

function SpecsSlide({ dict }: { dict: Dictionary }) {
  return (
    <>
      <motion.div variants={item} className="mb-4">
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
        className="max-w-xl text-balance text-3xl font-bold leading-[1.04] tracking-normal text-ink sm:text-4xl xl:text-[44px]"
      >
        {dict.specs.title}
      </motion.h1>
      <motion.p
        variants={item}
        className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-ink-soft"
      >
        {dict.specs.body}
      </motion.p>

      <motion.div variants={item} className="mt-5 grid max-w-xl grid-cols-2 gap-2.5">
        {dict.specs.pillars.map((pillar) => (
          <div key={pillar.label} className="rounded-lg bg-white/75 p-3 ring-1 ring-line">
            <p className="text-sm font-bold leading-tight text-ink">{pillar.label}</p>
            <p className="mt-1 text-xs leading-snug text-ink-soft">{pillar.text}</p>
          </div>
        ))}
      </motion.div>

      <motion.dl variants={item} className="mt-3 hidden max-w-xl flex-wrap gap-2 2xl:flex">
        {dict.specs.rows.map((row) => (
          <div key={row.label} className="rounded-full bg-surface px-3 py-1.5 ring-1 ring-line">
            <dt className="text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-faint">
              {row.label}
            </dt>
            <dd className="text-xs font-bold leading-snug text-ink">{row.value}</dd>
          </div>
        ))}
      </motion.dl>

      <motion.div variants={item} className="mt-4 flex flex-wrap items-center gap-3">
        <PrimaryCta href={whatsappHref}>{dict.specs.cta}</PrimaryCta>
        <SecondaryCta href="https://www.inpro-seal.com/en.html">{dict.specs.secondary}</SecondaryCta>
      </motion.div>
    </>
  );
}

const SLIDE_MAP: Record<
  SlideId,
  (p: { dict: Dictionary; onNavigate: (id: SlideId) => void }) => ReactElement
> = {
  hero: HeroSlide,
  funcao: FuncaoSlide,
  linha: LinhaSlide,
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
