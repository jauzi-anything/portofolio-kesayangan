"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { Check, Link2 } from "lucide-react";
import { useState } from "react";
import type { Project } from "@/lib/types";
import { Lightbox } from "../lightbox";

/** Thin tosca bar at the top of the page that fills as you read. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  return <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[55] h-1 origin-left bg-brand" />;
}

export function ShareButton() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-line px-4 py-3 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand-strong"
    >
      {copied ? <Check size={15} /> : <Link2 size={15} />}
      {copied ? "Link copied" : "Copy link"}
    </button>
  );
}

/** Screenshot grid; clicking an image opens it full screen with arrow-key navigation. */
export function Gallery({ images }: { images: Project["gallery"] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <div className="grid items-start gap-4 sm:grid-cols-2">
        {images.map((image, i) => (
          <figure key={image.url + i} className={i === 0 && images.length % 2 === 1 ? "sm:col-span-2" : ""}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Open image ${i + 1}`}
              className="group block w-full overflow-hidden rounded-2xl border border-line bg-surface-2"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- admin-managed image */}
              <img
                src={image.url}
                alt={image.caption || `Screenshot ${i + 1}`}
                loading="lazy"
                className="block h-auto max-h-[36rem] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
              />
            </button>
            {image.caption && <figcaption className="mt-2 text-xs text-muted">{image.caption}</figcaption>}
          </figure>
        ))}
      </div>
      <Lightbox images={images} index={open} onChange={setOpen} />
    </>
  );
}
