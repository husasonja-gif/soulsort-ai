"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/** Portrait with a slow scroll-linked scale — material and light, not noise. */
export function PortraitFrame({
  src,
  alt,
  caption,
  quote,
  graded = false,
  sizes = "(min-width: 768px) 360px, 80vw",
  priority = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  quote?: string;
  graded?: boolean;
  sizes?: string;
  priority?: boolean;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const img = imgRef.current;
    if (!frame || !img) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = frame.getBoundingClientRect();
        const view = window.innerHeight || 1;
        const progress = 1 - Math.min(Math.max((rect.top + rect.height * 0.5) / view, 0), 1);
        const scale = 1 + progress * 0.06;
        img.style.transform = `scale(${scale})`;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <figure className="mx-auto w-full max-w-sm md:mx-0">
      <div ref={frameRef} className="relative aspect-[3/4] overflow-hidden bg-ink/5">
        <div ref={imgRef} className="absolute inset-0 origin-center will-change-transform">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            className={`object-cover object-[center_18%] ${graded ? "portrait-grade" : ""}`}
            sizes={sizes}
          />
        </div>
      </div>
      {caption || quote ? (
        <figcaption className="mt-5 space-y-2">
          {caption ? (
            <p className="font-display text-xl tracking-tight text-ink">{caption}</p>
          ) : null}
          {quote ? (
            <p className="font-display text-base italic leading-snug text-ink/70">{quote}</p>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
