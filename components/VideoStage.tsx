"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme, type Theme } from "@/components/providers/ThemeProvider";

const PLAYBACK_RATE = 0.8;

/** Film per theme plus its first frame, used as placeholder and lite stage. */
const FILM: Record<Theme, { video: string; still: string }> = {
  light: { video: "/assets/background.mp4", still: "/assets/background-still.webp" },
  dark: { video: "/assets/background_black.mp4", still: "/assets/background_black-still.webp" },
};

type StageMode = "film" | "still";

const STAGE_MODE_KEY = "skidpower-stage-mode";

/* Watchdog: after the film starts, frames are sampled for a few seconds. If a
   noticeable share of them misses the deadline, the stage keeps the still and
   the rest of the page (hovers, panel motion) gets the whole frame budget. */
const WATCH_DELAY_MS = 1200;
const WATCH_WINDOW_MS = 3000;
const SLOW_FRAME_MS = 40;
const SLOW_FRAME_SHARE = 0.1;
const MIN_FRAMES = 60;

function readStoredMode(): StageMode | null {
  try {
    const value = window.sessionStorage.getItem(STAGE_MODE_KEY);
    return value === "film" || value === "still" ? value : null;
  } catch {
    return null;
  }
}

function storeMode(mode: StageMode) {
  try {
    window.sessionStorage.setItem(STAGE_MODE_KEY, mode);
  } catch {
    // Private mode or storage disabled: the watchdog simply runs again.
  }
}

/**
 * Everyone gets the film, including browsers without GPU acceleration: since
 * the fades are painted overlays instead of CSS masks, it plays at 60 fps even
 * with software compositing. Only an explicit wish for less motion or data,
 * or the watchdog measuring real stutter, keeps the still instead.
 */
function initialMode(): StageMode {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "still";
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) return "still";
  return readStoredMode() ?? "film";
}

// Mounted on the client only (desktop stage), so browser APIs are safe in the
// state initialisers below.
export default function VideoStage() {
  const { theme } = useTheme();
  const lightRef = useRef<HTMLVideoElement>(null);
  const darkRef = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<StageMode>(initialMode);
  const [filmMounted, setFilmMounted] = useState(() => mode === "film");
  // Theme whose film is currently on screen; null while the still shows.
  const [visibleTheme, setVisibleTheme] = useState<Theme | null>(null);

  useEffect(() => {
    if (!filmMounted) return;
    const videos = [lightRef.current, darkRef.current].filter(
      (video): video is HTMLVideoElement => Boolean(video),
    );
    const applyRate = (video: HTMLVideoElement) => {
      if (video.defaultPlaybackRate !== PLAYBACK_RATE) video.defaultPlaybackRate = PLAYBACK_RATE;
      if (video.playbackRate !== PLAYBACK_RATE) video.playbackRate = PLAYBACK_RATE;
    };
    const enforceRate = (event: Event) => applyRate(event.currentTarget as HTMLVideoElement);
    const rateEvents = ["canplay", "loadedmetadata", "play", "ratechange"] as const;

    videos.forEach((video) => {
      video.muted = true;
      applyRate(video);
      rateEvents.forEach((eventName) => video.addEventListener(eventName, enforceRate));
    });

    return () =>
      videos.forEach((video) =>
        rateEvents.forEach((eventName) => video.removeEventListener(eventName, enforceRate)),
      );
  }, [filmMounted]);

  useEffect(() => {
    if (mode !== "film" || !filmMounted) return;
    const target = theme === "dark" ? darkRef.current : lightRef.current;
    const previous = theme === "dark" ? lightRef.current : darkRef.current;
    if (!target) return;

    let pauseTimer: number | undefined;
    const reveal = () => {
      target.defaultPlaybackRate = PLAYBACK_RATE;
      target.playbackRate = PLAYBACK_RATE;
      target
        .play()
        .then(() => {
          setVisibleTheme(theme);
          pauseTimer = window.setTimeout(() => previous?.pause(), 520);
        })
        .catch(() => {
          // Autoplay refused: the still stays on stage.
        });
    };

    if (target.readyState >= 2) {
      reveal();
    } else {
      target.addEventListener("canplay", reveal, { once: true });
      target.load();
    }

    // Stop decoding while the tab is in the background.
    const onVisibility = () => {
      if (document.hidden) target.pause();
      else target.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      target.removeEventListener("canplay", reveal);
      document.removeEventListener("visibilitychange", onVisibility);
      if (pauseTimer) window.clearTimeout(pauseTimer);
    };
  }, [theme, mode, filmMounted]);

  const filmPlaying = mode === "film" && visibleTheme !== null;

  useEffect(() => {
    if (!filmPlaying || readStoredMode()) return;

    let raf = 0;
    let last = 0;
    let start = 0;
    let frames = 0;
    let slow = 0;

    const tick = (now: number) => {
      if (!last || now - last > 500) {
        // First sample, or the tab was hidden: (re)start the window.
        start = now;
        frames = 0;
        slow = 0;
      } else {
        frames += 1;
        if (now - last > SLOW_FRAME_MS) slow += 1;
      }
      last = now;

      if (now - start >= WATCH_WINDOW_MS) {
        const struggling = frames < MIN_FRAMES || slow / frames > SLOW_FRAME_SHARE;
        storeMode(struggling ? "still" : "film");
        if (struggling) setMode("still");
        return;
      }
      raf = window.requestAnimationFrame(tick);
    };

    const begin = window.setTimeout(() => {
      raf = window.requestAnimationFrame(tick);
    }, WATCH_DELAY_MS);

    return () => {
      window.clearTimeout(begin);
      window.cancelAnimationFrame(raf);
    };
  }, [filmPlaying]);

  // Switching to the still: fade the film out, then drop the <video> layers.
  useEffect(() => {
    if (mode !== "still" || !filmMounted) return;
    lightRef.current?.pause();
    darkRef.current?.pause();
    setVisibleTheme(null);
    const retire = window.setTimeout(() => setFilmMounted(false), 600);
    return () => window.clearTimeout(retire);
  }, [mode, filmMounted]);

  return (
    <div className="home-video-frame pointer-events-none overflow-hidden bg-surface-card">
      {/* Plain <img>: a single static background; the optimiser adds nothing. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={FILM[theme].still}
        alt=""
        aria-hidden="true"
        decoding="async"
        draggable={false}
        className={`home-stage-media absolute inset-0 h-full w-full select-none object-contain ${
          visibleTheme ? "invisible" : ""
        }`}
      />

      {filmMounted &&
        (["light", "dark"] as const).map((videoTheme) => {
          const active = mode === "film" && theme === videoTheme;
          return (
            <video
              key={videoTheme}
              ref={videoTheme === "light" ? lightRef : darkRef}
              className={`home-background-video home-stage-media absolute inset-0 h-full w-full select-none object-contain ${
                visibleTheme === videoTheme ? "opacity-100" : "opacity-0"
              }`}
              autoPlay={active}
              loop
              muted
              playsInline
              preload={active ? "auto" : "none"}
              disablePictureInPicture
              controls={false}
              controlsList="nodownload noplaybackrate noremoteplayback"
              tabIndex={-1}
              aria-hidden="true"
            >
              <source src={FILM[videoTheme].video} type="video/mp4" />
            </video>
          );
        })}
    </div>
  );
}
