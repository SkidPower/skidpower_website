"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import Slides from "@/components/Slides";
import VideoStage from "@/components/VideoStage";
import { IsoCertificateStage, IsoViewerProvider } from "@/components/iso/IsoCertificates";
import { useLocale } from "@/components/providers/LocaleProvider";
import type { SlideId } from "@/lib/i18n";

const ORDER: SlideId[] = ["hero", "funcao", "linha", "iso", "vantagens", "specs"];
const HASH_BY_SLIDE: Record<SlideId, string> = {
  hero: "home",
  funcao: "products",
  linha: "company",
  iso: "iso9001",
  vantagens: "solutions",
  specs: "inpro",
};

/** An open overlay (e.g. the certificate viewer) owns wheel and arrow keys. */
const slideNavigationLocked = () => Boolean(document.querySelector("[data-slide-lock]"));
const SLIDE_BY_HASH = Object.fromEntries(
  Object.entries(HASH_BY_SLIDE).map(([slide, hash]) => [hash, slide]),
) as Record<string, SlideId>;

/**
 * The film only exists on the desktop plate (the stage is `hidden` below lg).
 * Mounting it there alone keeps phones from downloading and decoding a video
 * nobody sees.
 */
function useDesktopStage() {
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const sync = () => setDesktop(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return desktop;
}

export default function Page() {
  const { locale, setLocale, homeDictionary: dict } = useLocale();
  const [active, setActive] = useState<SlideId>("hero");
  const desktopStage = useDesktopStage();

  const navigate = useCallback((slide: SlideId) => {
    setActive(slide);
    window.history.replaceState(null, "", `/#${HASH_BY_SLIDE[slide]}`);
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.slice(1);
      if (SLIDE_BY_HASH[hash]) setActive(SLIDE_BY_HASH[hash]);
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const go = useCallback((dir: 1 | -1) => {
    setActive((cur) => {
      const i = ORDER.indexOf(cur);
      const next = Math.min(Math.max(i + dir, 0), ORDER.length - 1);
      const nextSlide = ORDER[next];
      window.history.replaceState(null, "", `/#${HASH_BY_SLIDE[nextSlide]}`);
      return nextSlide;
    });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (slideNavigationLocked()) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") go(1);
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const lock = useRef(false);

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      if (slideNavigationLocked()) {
        e.preventDefault();
        return;
      }
      const internalScroll = target?.closest<HTMLElement>("[data-internal-scroll]");
      if (
        internalScroll &&
        internalScroll.scrollHeight > internalScroll.clientHeight
      ) {
        return;
      }

      e.preventDefault();
      if (lock.current) return;
      if (Math.abs(e.deltaY) < 12) return;

      lock.current = true;
      go(e.deltaY > 0 ? 1 : -1);
      window.setTimeout(() => {
        lock.current = false;
      }, 850);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [go]);

  return (
    <IsoViewerProvider dict={dict}>
      <main className="flex h-screen w-screen items-center justify-center overflow-hidden bg-page p-0 sm:p-3 lg:p-4">
        <div
          className="home-plate relative flex h-full w-full flex-col overflow-hidden bg-surface-card shadow-2xl shadow-black/40 sm:rounded-[28px]"
          data-slide={active}
        >
          <Header
            dict={dict}
            locale={locale}
            active={active}
            onNavigate={navigate}
            onLocale={setLocale}
          />

          <div className="home-stage-grid relative grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <section className="home-copy-stage relative z-20 flex min-h-0 items-start px-6 pb-16 pt-4 sm:px-10 sm:pt-7 lg:px-12 lg:pt-8 xl:px-16">
              <Image
                src="/marcadagua.png"
                alt=""
                aria-hidden
                width={520}
                height={360}
                priority
                className="pointer-events-none absolute bottom-0 left-0 w-[50%] max-w-[360px] select-none opacity-[0.12]"
              />
              <div className="relative z-10 h-full w-full">
                <Slides dict={dict} active={active} onNavigate={navigate} />
              </div>
            </section>

            <section className="home-video-stage relative hidden min-h-0 lg:block">
              {desktopStage && <VideoStage />}
              <AnimatePresence>
                {desktopStage && active === "iso" && (
                <IsoCertificateStage key="iso-stage" dict={dict} />
              )}
              </AnimatePresence>
            </section>
          </div>

          <div
            className={`pointer-events-none absolute bottom-6 left-6 z-20 items-center gap-2 sm:left-10 lg:left-12 xl:left-16 ${
              active === "vantagens" ? "hidden" : "flex"
            }`}
          >
            {ORDER.map((id) => {
              const isActive = id === active;
              return (
                <button
                  key={id}
                  onClick={() => navigate(id)}
                  aria-label={`Ir para ${id}`}
                  className="pointer-events-auto h-1.5 rounded-full transition-[width,background-color] duration-300 ease-out"
                  style={{
                    width: isActive ? 26 : 8,
                    background: isActive ? "var(--color-gold)" : "var(--color-line)",
                  }}
                />
              );
            })}
          </div>

          <div className="pointer-events-none absolute bottom-4 right-6 z-20 flex items-center">
            <button
              type="button"
              onClick={() => navigate("iso")}
              aria-label={dict.iso.badgeLabel}
              title={dict.iso.badgeLabel}
              className="iso-badge-link pointer-events-auto block cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <Image
                src="/assets/iso9001.png"
                alt="ISO 9001"
                width={112}
                height={68}
                className="iso-theme-mark h-11 w-auto object-contain sm:h-14 lg:h-16"
              />
            </button>
          </div>
        </div>
      </main>
    </IsoViewerProvider>
  );
}
