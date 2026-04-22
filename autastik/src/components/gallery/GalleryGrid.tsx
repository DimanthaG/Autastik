"use client";

import Image from "next/image";
import { useEffect, useId, useMemo, useState } from "react";
import type { GalleryImage } from "@/lib/gallery";

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const titleId = useId();
  const open = typeof openIdx === "number" ? images[openIdx] : null;

  const nextIdx = useMemo(() => {
    if (openIdx === null) return null;
    return (openIdx + 1) % images.length;
  }, [openIdx, images.length]);

  const prevIdx = useMemo(() => {
    if (openIdx === null) return null;
    return (openIdx - 1 + images.length) % images.length;
  }, [openIdx, images.length]);

  useEffect(() => {
    if (openIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIdx(null);
      if (e.key === "ArrowRight" && nextIdx !== null) setOpenIdx(nextIdx);
      if (e.key === "ArrowLeft" && prevIdx !== null) setOpenIdx(prevIdx);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openIdx, nextIdx, prevIdx]);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((img, idx) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setOpenIdx(idx)}
            className="group relative overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]"
          >
            <div className="relative aspect-[4/3] w-full bg-gradient-to-br from-indigo-50 to-cyan-50">
              <Image src={img.src} alt={img.alt} fill className="object-cover" />
            </div>
            <div className="flex items-center justify-between gap-3 p-4 text-left">
              <div>
                <div className="text-sm font-medium text-slate-900">
                  {img.caption ?? "View image"}
                </div>
                <div className="mt-1 line-clamp-1 text-xs text-slate-600">{img.alt}</div>
              </div>
              <span className="text-xs text-indigo-700">Open</span>
            </div>
          </button>
        ))}
      </div>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setOpenIdx(null);
          }}
        >
          <div className="w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-xl">
            <div className="flex items-center justify-between gap-3 border-b border-black/5 px-4 py-3">
              <div className="min-w-0">
                <div id={titleId} className="truncate text-sm font-medium text-slate-900">
                  {open.caption ?? "Image"}
                </div>
                <div className="truncate text-xs text-slate-600">{open.alt}</div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="rounded-full border border-black/10 bg-white px-3 py-2 text-sm hover:bg-black/[.02] focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]"
                  onClick={() => prevIdx !== null && setOpenIdx(prevIdx)}
                  aria-label="Previous image"
                >
                  ←
                </button>
                <button
                  type="button"
                  className="rounded-full border border-black/10 bg-white px-3 py-2 text-sm hover:bg-black/[.02] focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]"
                  onClick={() => nextIdx !== null && setOpenIdx(nextIdx)}
                  aria-label="Next image"
                >
                  →
                </button>
                <button
                  type="button"
                  className="rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-3 py-2 text-sm font-medium text-white hover:opacity-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]"
                  onClick={() => setOpenIdx(null)}
                  aria-label="Close dialog"
                >
                  Close
                </button>
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full bg-gradient-to-br from-indigo-50 to-cyan-50">
              <Image src={open.src} alt={open.alt} fill className="object-contain" />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

