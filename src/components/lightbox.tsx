"use client";

import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

export type LightboxImage = { url: string; caption: string };

/**
 * Full-screen image viewer. `index` is the open image, or null when closed.
 * Arrow keys step through the images and Escape closes it.
 */
export function Lightbox({ images, index, onChange }: { images: LightboxImage[]; index: number | null; onChange: (index: number | null) => void }) {
  const step = useCallback(
    (by: number) => {
      if (index !== null) onChange((index + by + images.length) % images.length);
    },
    [index, images.length, onChange],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [index, step, onChange]);

  // Rendered into <body> so a transformed ancestor (for example a card that
  // lifts on hover) cannot trap the fixed overlay inside itself.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const current = index === null ? null : images[index];
  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-black/90 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onChange(null)}
        >
          <button type="button" aria-label="Close" className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white">
            <X size={18} />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element -- admin-managed image */}
          <img
            src={current.url}
            alt={current.caption || "Photo"}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[80vh] max-w-full rounded-xl object-contain"
          />
          <p className="mt-4 max-w-2xl text-center text-sm text-white/80">
            {current.caption} <span className="ml-2 font-mono text-xs text-white/50">{index! + 1} / {images.length}</span>
          </p>
          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={(e) => (e.stopPropagation(), step(-1))}
                className="absolute left-3 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={(e) => (e.stopPropagation(), step(1))}
                className="absolute right-3 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
