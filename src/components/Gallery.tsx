"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { galleryCategories, homeShots, shots, type GalleryCategory } from "@/lib/gallery";
import { Clip } from "./Clip";

export function Gallery({ strip = false }: { strip?: boolean }) {
  const [filter, setFilter] = useState<GalleryCategory | "All">("All");
  const [open, setOpen] = useState<number | null>(null);
  const box = useRef<HTMLDialogElement>(null);
  const list = strip ? homeShots : shots.filter((s) => filter === "All" || s.category === filter);
  const shot = open === null ? null : list[open];

  const show = (i: number) => {
    setOpen(i);
    if (!box.current?.open) box.current?.showModal();
  };
  const step = (d: number) => setOpen((i) => (i === null ? i : (i + d + list.length) % list.length));

  return (
    <>
      {!strip && (
        <div className="tabs" role="group" aria-label="Filter photos">
          {(["All", ...galleryCategories] as const).map((c) => (
            <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>
          ))}
        </div>
      )}
      <ul className="mosaic" data-bento={strip || undefined}>
        {list.map((s, i) => (
          <li key={s.src}>
            <button type="button" onClick={() => show(i)} aria-label={`Open full screen: ${s.alt}`}>
              <Clip shot={s} sizes={"(max-width: 700px) 100vw, 50vw"} />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={box}
        className="light"
        aria-label="Photo viewer"
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && box.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {shot && (
          <figure>
            {shot.video ? (
              <video key={shot.src} src={shot.video} poster={shot.src} controls muted loop playsInline autoPlay aria-label={shot.alt} />
            ) : (
              <Image key={shot.src} src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} sizes="100vw" quality={85} />
            )}
            <figcaption aria-live="polite">{shot.alt}</figcaption>
          </figure>
        )}
        <div className="light-nav">
          <button type="button" onClick={() => step(-1)}>Previous</button>
          <button type="button" onClick={() => step(1)}>Next</button>
          <button type="button" onClick={() => box.current?.close()}>Close</button>
        </div>
      </dialog>
    </>
  );
}
