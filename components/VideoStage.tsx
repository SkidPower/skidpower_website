"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme, type Theme } from "@/components/providers/ThemeProvider";

const playbackRateFor = (_videoTheme: Theme) => 0.8;

export default function VideoStage() {
  const { theme } = useTheme();
  const lightRef = useRef<HTMLVideoElement>(null);
  const darkRef = useRef<HTMLVideoElement>(null);
  const [visibleTheme, setVisibleTheme] = useState<Theme>(theme);

  useEffect(() => {
    const videos = [lightRef.current, darkRef.current].filter(
      (video): video is HTMLVideoElement => Boolean(video),
    );
    const applyRate = (video: HTMLVideoElement) => {
      const expectedRate =
        video === lightRef.current ? playbackRateFor("light") : playbackRateFor("dark");
      if (video.defaultPlaybackRate !== expectedRate) video.defaultPlaybackRate = expectedRate;
      if (video.playbackRate !== expectedRate) video.playbackRate = expectedRate;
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
  }, []);

  useEffect(() => {
    const target = theme === "dark" ? darkRef.current : lightRef.current;
    const previous = theme === "dark" ? lightRef.current : darkRef.current;
    if (!target) return;

    let pauseTimer: number | undefined;
    let rateGuard: number | undefined;
    const reveal = () => {
      const expectedRate = playbackRateFor(theme);
      target.defaultPlaybackRate = expectedRate;
      target.playbackRate = expectedRate;
      target
        .play()
        .then(() => {
          target.defaultPlaybackRate = expectedRate;
          target.playbackRate = expectedRate;
          rateGuard = window.setInterval(() => {
            target.defaultPlaybackRate = expectedRate;
            target.playbackRate = expectedRate;
          }, 250);
          setVisibleTheme(theme);
          pauseTimer = window.setTimeout(() => previous?.pause(), 520);
        })
        .catch(() => setVisibleTheme(theme));
    };

    if (target.readyState >= 2) {
      reveal();
    } else {
      target.addEventListener("canplay", reveal, { once: true });
      target.load();
    }

    return () => {
      target.removeEventListener("canplay", reveal);
      if (pauseTimer) window.clearTimeout(pauseTimer);
      if (rateGuard) window.clearInterval(rateGuard);
    };
  }, [theme]);

  return (
    <div className="home-video-frame pointer-events-none overflow-hidden bg-surface-card">
      {(["light", "dark"] as const).map((videoTheme) => (
        <video
          key={videoTheme}
          ref={videoTheme === "light" ? lightRef : darkRef}
          className={`home-background-video absolute inset-0 h-full w-full select-none object-contain transition-opacity duration-500 ${
            visibleTheme === videoTheme ? "opacity-100" : "opacity-0"
          }`}
          autoPlay={theme === videoTheme}
          loop
          muted
          playsInline
          preload={theme === videoTheme ? "auto" : "metadata"}
          disablePictureInPicture
          controls={false}
          controlsList="nodownload noplaybackrate noremoteplayback"
          tabIndex={-1}
          aria-hidden="true"
        >
          <source
            src={
              videoTheme === "dark"
                ? "/assets/background_black.mp4"
                : "/assets/background.mp4"
            }
            type="video/mp4"
          />
        </video>
      ))}
    </div>
  );
}
