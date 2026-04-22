"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

type CarouselItem = {
  src: string;
  alt: string;
  caption?: string;
};

export function ImageCarousel({
  items,
  className,
  autoPlayMs = 0,
}: {
  items: CarouselItem[];
  className?: string;
  autoPlayMs?: number;
}) {
  const [index, setIndex] = useState(0);
  const count = items.length;
  const safeIndex = ((index % count) + count) % count;
  const current = items[safeIndex];

  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef(0);

  const canNavigate = count > 1;
  const next = () => canNavigate && setIndex((i) => i + 1);
  const prev = () => canNavigate && setIndex((i) => i - 1);

  useEffect(() => {
    if (!autoPlayMs || autoPlayMs < 2000 || !canNavigate) return;
    const id = window.setInterval(() => setIndex((i) => i + 1), autoPlayMs);
    return () => window.clearInterval(id);
  }, [autoPlayMs, canNavigate]);

  const a11yLabel = useMemo(
    () => `Slide ${safeIndex + 1} of ${count}`,
    [safeIndex, count],
  );

  if (!count) return null;

  return (
    <section
      className={[
        "relative overflow-hidden rounded-3xl border border-black/5 bg-white shadow-sm",
        className,
      ].join(" ")}
      aria-roledescription="carousel"
      aria-label="Image carousel"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
        touchDeltaX.current = 0;
      }}
      onTouchMove={(e) => {
        if (touchStartX.current === null) return;
        touchDeltaX.current = (e.touches[0]?.clientX ?? 0) - touchStartX.current;
      }}
      onTouchEnd={() => {
        const dx = touchDeltaX.current;
        touchStartX.current = null;
        touchDeltaX.current = 0;
        if (Math.abs(dx) < 40) return;
        if (dx < 0) next();
        else prev();
      }}
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-600 to-cyan-500 opacity-70" />

      <div className="relative aspect-[16/10] w-full bg-gradient-to-br from-indigo-50 to-cyan-50">
        <Image
          key={current.src}
          src={current.src}
          alt={current.alt}
          fill
          className="object-cover"
          priority
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent p-4">
          <div className="flex items-end justify-between gap-4">
            <div className="text-sm text-white/95">
              <div className="text-xs text-white/80">{a11yLabel}</div>
              {current.caption ? <div className="font-medium">{current.caption}</div> : null}
            </div>
            {canNavigate ? (
              <div className="hidden items-center gap-2 sm:flex">
                {items.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className={[
                      "pointer-events-auto h-2 w-2 rounded-full transition",
                      i === safeIndex ? "bg-white" : "bg-white/40 hover:bg-white/70",
                    ].join(" ")}
                  />
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {canNavigate ? (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 px-3 py-2 text-sm font-medium text-slate-900 shadow-sm hover:bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]"
          >
            ←
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 px-3 py-2 text-sm font-medium text-slate-900 shadow-sm hover:bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]"
          >
            →
          </button>
        </>
      ) : null}
    </section>
  );
}

