"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Shot } from "@/lib/gallery";

/** A still that turns into its silent clip while on screen. */
export function Clip({ shot, sizes, priority }: { shot: Shot; sizes: string; priority?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || !shot.video) return;
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return v.pause();
        if (!v.src) v.src = shot.video!;
        v.play().catch(() => {});
      },
      { threshold: 0.4 },
    );
    seen.observe(v);
    return () => seen.disconnect();
  }, [shot.video]);
  return (
    <span className="clip">
      <Image src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} sizes={sizes} preload={priority} />
      {shot.video && (
        <video ref={ref} muted loop playsInline preload="none" aria-hidden="true"
          onPlaying={(e) => (e.currentTarget.dataset.on = "")} />
      )}
    </span>
  );
}
