"use client";

import { useEffect, useRef } from "react";

export default function VideoStage() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;

    v.muted = true;
    const tryPlay = () => v.play().catch(() => undefined);

    if (v.readyState >= 2) tryPlay();
    else v.addEventListener("canplay", tryPlay, { once: true });

    return () => v.removeEventListener("canplay", tryPlay);
  }, []);

  return (
    <div className="pointer-events-none relative h-full w-full">
      <video
        ref={ref}
        className="absolute right-[-6%] top-1/2 h-auto w-[140%] max-w-none -translate-y-1/2 sm:w-[132%] lg:right-[-11%] lg:w-[138%] xl:right-[-9%] xl:w-[131%]"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/valve-poster.jpg"
        disablePictureInPicture
        controls={false}
      >
        <source src="/valve-loop.webm" type="video/webm" />
        <source src="/valve-loop.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
