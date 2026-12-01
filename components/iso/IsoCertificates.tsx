"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, Download, Maximize2, X } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import { ISO_CERTIFICATES, type IsoCertificate } from "@/lib/iso-certification";

/* ---------------------------------------------------------------------------
   Viewer state shared by the copy column (mobile list) and the desktop stage.
   ------------------------------------------------------------------------- */

interface IsoViewerContextValue {
  openCertificate: (index: number) => void;
}

const IsoViewerContext = createContext<IsoViewerContextValue | null>(null);

export function useIsoViewer() {
  const context = useContext(IsoViewerContext);
  if (!context) throw new Error("useIsoViewer must be used inside IsoViewerProvider");
  return context;
}

export function IsoViewerProvider({
  dict,
  children,
}: {
  dict: Dictionary;
  children: React.ReactNode;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const openCertificate = useCallback((next: number) => setIndex(next), []);
  const value = useMemo(() => ({ openCertificate }), [openCertificate]);

  return (
    <IsoViewerContext.Provider value={value}>
      {children}
      <IsoCertificateViewer
        dict={dict}
        index={index}
        onIndex={setIndex}
        onClose={() => setIndex(null)}
      />
    </IsoViewerContext.Provider>
  );
}

/* ---------------------------------------------------------------------------
   Desktop stage: both certificates exposed as paper sheets on the right plane.
   ------------------------------------------------------------------------- */

const stageVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.09, delayChildren: 0.08 },
  },
  exit: { opacity: 0, transition: { duration: 0.24, ease: [0.4, 0, 1, 1] } },
};

const sheetVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

function PdfLink({ cert, label }: { cert: IsoCertificate; label: string }) {
  return (
    <a
      href={cert.pdf}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface-card px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-ink transition-colors duration-200 hover:border-gold hover:text-gold-deep"
    >
      <Download className="h-3.5 w-3.5" strokeWidth={1.9} />
      {label}
    </a>
  );
}

export function IsoCertificateStage({ dict }: { dict: Dictionary }) {
  const { openCertificate } = useIsoViewer();

  return (
    <motion.div
      className="iso-stage absolute inset-0 z-10 flex flex-col"
      variants={stageVariants}
      initial="hidden"
      animate="show"
      exit="exit"
    >
      <motion.div
        variants={sheetVariants}
        className="iso-stage-header flex items-center gap-3 border-b border-line pb-3"
      >
        <span className="h-px w-7 shrink-0 bg-gold" />
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold-text sm:text-[11px]">
          {dict.iso.stageLabel}
        </span>
        <span className="ml-auto text-[10px] font-bold uppercase tracking-[0.12em] text-ink-soft sm:text-[11px]">
          {dict.iso.stageMeta}
        </span>
      </motion.div>

      <div className="iso-stage-sheets min-h-0 flex-1">
        {ISO_CERTIFICATES.map((cert, index) => {
          const copy = dict.iso.certificates[cert.id];
          return (
            <motion.figure key={cert.id} variants={sheetVariants} className="iso-sheet">
              <button
                type="button"
                onClick={() => openCertificate(index)}
                aria-label={`${dict.iso.expand}: ${copy.title} ${copy.number}`}
                className="iso-sheet-paper group relative block w-full overflow-hidden bg-white text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                style={{ aspectRatio: `${cert.width} / ${cert.height}` }}
              >
                <Image
                  src={cert.image}
                  alt={`${copy.title} ${copy.number} · ${cert.issuer}`}
                  fill
                  sizes="(min-width: 1600px) 420px, (min-width: 1024px) 28vw, 1px"
                  className="object-contain"
                />
                <span className="absolute inset-x-0 bottom-0 h-[2px] bg-gold" />
                <span className="iso-sheet-hint pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-strong/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" strokeWidth={2} />
                  {dict.iso.expand}
                </span>
              </button>

              <figcaption className="iso-sheet-caption min-w-0">
                <span className="flex items-center justify-between gap-3">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-deep">
                    {cert.issuer}
                  </span>
                  <PdfLink cert={cert} label={dict.iso.openPdf} />
                </span>
                <span className="mt-1.5 line-clamp-2 text-[14.5px] font-bold leading-tight text-ink">
                  {copy.title}
                </span>
                <span className="mt-1 block truncate text-[12px] font-semibold text-ink-soft">
                  {copy.number} · {copy.language}
                </span>
              </figcaption>
            </motion.figure>
          );
        })}
      </div>
    </motion.div>
  );
}

/* ---------------------------------------------------------------------------
   Compact list used in the copy column when the stage is hidden (< lg).
   ------------------------------------------------------------------------- */

export function IsoCertificateList({ dict }: { dict: Dictionary }) {
  const { openCertificate } = useIsoViewer();

  return (
    <div className="iso-certificate-list grid grid-cols-1 gap-2 sm:grid-cols-2">
      {ISO_CERTIFICATES.map((cert, index) => {
        const copy = dict.iso.certificates[cert.id];
        return (
          <button
            key={cert.id}
            type="button"
            onClick={() => openCertificate(index)}
            className="group flex min-w-0 items-center gap-3 rounded-md border border-line bg-surface-card p-2 text-left transition-colors duration-200 hover:border-gold"
          >
            <span
              className="relative w-12 shrink-0 overflow-hidden rounded-[2px] bg-white shadow-[0_6px_16px_-6px_rgba(0,0,0,0.35)] ring-1 ring-black/5"
              style={{ aspectRatio: `${cert.width} / ${cert.height}` }}
            >
              <Image src={cert.image} alt="" fill sizes="48px" className="object-contain" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[9px] font-bold uppercase tracking-[0.12em] text-gold-deep">
                {cert.issuer} · {copy.language}
              </span>
              <span className="mt-0.5 block truncate text-[13px] font-bold leading-tight text-ink">
                {copy.title}
              </span>
              <span className="block truncate text-[11px] font-semibold text-ink-faint">
                {copy.number}
              </span>
            </span>
            <Maximize2
              className="mr-1 h-4 w-4 shrink-0 text-ink-faint transition-colors group-hover:text-gold-deep"
              strokeWidth={1.8}
            />
          </button>
        );
      })}
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Full-screen viewer. Rendered in a portal so the transformed slide containers
   don't trap `position: fixed`; flagged with data-slide-lock so the home wheel
   and arrow-key navigation stay inactive while it is open.
   ------------------------------------------------------------------------- */

function IsoCertificateViewer({
  dict,
  index,
  onIndex,
  onClose,
}: {
  dict: Dictionary;
  index: number | null;
  onIndex: (index: number) => void;
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const isOpen = index !== null;
  const total = ISO_CERTIFICATES.length;

  useEffect(() => setMounted(true), []);

  const step = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return;
      onIndex((index + dir + total) % total);
    },
    [index, onIndex, total],
  );

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    return () => previousFocus?.focus?.();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    // Capture phase on window runs before the home slide navigation listener,
    // and stopping propagation keeps arrows/Esc scoped to the viewer.
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        event.stopPropagation();
        step(1);
        return;
      }
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        event.stopPropagation();
        step(-1);
        return;
      }
      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [isOpen, onClose, step]);

  if (!mounted) return null;

  const cert = index !== null ? ISO_CERTIFICATES[index] : null;
  const copy = cert ? dict.iso.certificates[cert.id] : null;

  return createPortal(
    <AnimatePresence>
      {cert && copy && (
        <motion.div
          key="iso-viewer"
          ref={dialogRef}
          data-slide-lock
          role="dialog"
          aria-modal="true"
          aria-label={`${copy.title} ${copy.number}`}
          className="iso-viewer fixed inset-0 z-[120] flex flex-col bg-black/85 text-white backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
            <div className="min-w-0">
              <p className="truncate text-[10px] font-bold uppercase tracking-[0.16em] text-gold-bright">
                {cert.issuer} · {copy.language}
              </p>
              <p className="mt-1 truncate text-sm font-bold sm:text-base">
                {copy.title}
                <span className="ml-2 font-semibold text-white/60">{copy.number}</span>
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <a
                href={cert.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-white transition-colors duration-200 hover:border-gold hover:text-gold-bright"
              >
                <Download className="h-4 w-4" strokeWidth={1.9} />
                {dict.iso.openPdf}
              </a>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label={dict.iso.close}
                title={dict.iso.close}
                className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <X className="h-5 w-5" strokeWidth={1.8} />
              </button>
            </div>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-3 pb-3 sm:px-20"
            onClick={(event) => {
              if (event.target === event.currentTarget) onClose();
            }}
          >
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label={dict.iso.previous}
              title={dict.iso.previous}
              className="absolute left-2 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-white/20 sm:left-6 sm:grid"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.8} />
            </button>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={cert.id}
                className="iso-viewer-sheet relative h-full max-h-full w-full"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                onClick={(event) => {
                  if (event.target === event.currentTarget) onClose();
                }}
              >
                <Image
                  src={cert.image}
                  alt={`${copy.title} ${copy.number} · ${cert.issuer}`}
                  fill
                  priority
                  sizes="(min-width: 640px) 75vh, 94vw"
                  className="object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.55)]"
                />
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => step(1)}
              aria-label={dict.iso.next}
              title={dict.iso.next}
              className="absolute right-2 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-white/20 sm:right-6 sm:grid"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.8} />
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 pb-5 pt-1">
            {ISO_CERTIFICATES.map((item, itemIndex) => {
              const itemCopy = dict.iso.certificates[item.id];
              const active = itemIndex === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onIndex(itemIndex)}
                  aria-label={`${itemCopy.title} ${itemCopy.number}`}
                  aria-current={active}
                  className={`rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] transition-colors duration-200 ${
                    active ? "bg-gold text-black" : "bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"
                  }`}
                >
                  {item.issuer}
                </button>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
