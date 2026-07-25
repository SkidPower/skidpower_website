"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { MoveHorizontal } from "lucide-react";

interface ComparisonSliderProps {
  productLabel: string;
  technicalLabel: string;
  ariaLabel: string;
  productImage?: string;
  technicalImage?: string;
  scale?: number;
}

export default function ComparisonSlider({
  productLabel,
  technicalLabel,
  ariaLabel,
  productImage = "/assets/fittings/products/s68/product.png",
  technicalImage = "/assets/fittings/products/s68/drawing.png",
  scale = 1.3,
}: ComparisonSliderProps) {
  const [position, setPosition] = useState(56);
  const frame = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const bounds = frame.current?.getBoundingClientRect();
    if (!bounds) return;
    const next = ((clientX - bounds.left) / bounds.width) * 100;
    setPosition(Math.min(100, Math.max(0, next)));
  };

  return (
    <div
      ref={frame}
      data-wheel-lock
      data-comparison-stage
      className="group relative h-full min-h-[280px] w-full touch-none select-none overflow-hidden"
      style={{ "--comparison-scale": scale } as CSSProperties}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        updateFromClientX(event.clientX);
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) updateFromClientX(event.clientX);
      }}
    >
      <Image
        src={technicalImage}
        alt={technicalLabel}
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 52vw"
        className="s68-comparison-image pointer-events-none object-contain"
      />
      <div
        className="absolute inset-0 overflow-hidden bg-surface-card"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={productImage}
          alt={productLabel}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 52vw"
          className="s68-comparison-image pointer-events-none object-contain"
        />
      </div>

      <div
        className="pointer-events-none absolute inset-y-[8%] w-px bg-gold shadow-[0_0_0_1px_rgba(255,255,255,0.72)]"
        style={{ left: `${position}%` }}
      >
        <button
          type="button"
          role="slider"
          aria-label={ariaLabel}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          tabIndex={0}
          className="pointer-events-auto absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-strong text-white outline-none ring-4 ring-white/92 transition-transform duration-200 hover:scale-105 focus-visible:ring-gold"
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") setPosition((value) => Math.max(0, value - 2));
            if (event.key === "ArrowRight") setPosition((value) => Math.min(100, value + 2));
            if (event.key === "Home") setPosition(0);
            if (event.key === "End") setPosition(100);
          }}
        >
          <MoveHorizontal className="h-4 w-4" />
        </button>
      </div>

      <span className="pointer-events-none absolute bottom-[5%] left-[8%] text-[9px] font-bold uppercase tracking-[0.12em] text-ink-faint opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
        {productLabel}
      </span>
      <span className="pointer-events-none absolute bottom-[5%] right-[8%] text-[9px] font-bold uppercase tracking-[0.12em] text-ink-faint opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
        {technicalLabel}
      </span>
    </div>
  );
}
