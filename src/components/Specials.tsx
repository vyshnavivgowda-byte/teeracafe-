"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const dishes = [
  { name: "Loaded pizza", text: "Olives, peppers and plenty of melted cheese, sliced on the board.", img: "slice", clip: "slice" },
  { name: "Pesto penne", text: "Green, glossy and tossed to order, with garlic bread on the side.", img: "penne", clip: "penne" },
  { name: "Crisp starters", text: "Golden, crunchy plates made for the middle of the table.", img: "starters" },
  { name: "Creamy pasta", text: "Fresh from the pan. A slow lunch by the water.", img: "pasta-clip", clip: "pasta-clip" },
  { name: "Iced coolers", text: "Mint, lime and a lot of ice for warm afternoons.", img: "cooler", clip: "cooler" },
  { name: "Banana split", text: "Cream, sauce and sprinkles. Big enough for two spoons.", img: "sundae-clip", clip: "sundae-clip" },
];

/** Photo panels: the open one widens and comes to life. */
export function Specials() {
  const [on, setOn] = useState(0);
  const root = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const el = root.current!;
    el.querySelectorAll("video").forEach((v) => v.pause());
    const v = el.children[on].querySelector("video");
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return v.pause();
      if (!v.src) v.src = v.dataset.src!;
      v.play().catch(() => {});
    });
    seen.observe(v);
    return () => seen.disconnect();
  }, [on]);
  return (
    <ul className="panels" ref={root}>
      {dishes.map((d, i) => (
        <li key={d.name} data-on={i === on || undefined}>
          <button type="button" aria-expanded={i === on} onClick={() => setOn(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)}>
            <Image src={`/media/${d.img}.jpg`} alt="" width={1080} height={1920} sizes="(max-width: 900px) 100vw, 50vw" />
            {d.clip && <video data-src={`/media/${d.clip}.mp4`} muted loop playsInline preload="none" aria-hidden="true" onPlaying={(e) => (e.currentTarget.dataset.live = "")} />}
            <span className="panel-text"><strong>{d.name}</strong><span>{d.text}</span></span>
          </button>
        </li>
      ))}
    </ul>
  );
}
