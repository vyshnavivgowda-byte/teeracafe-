"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { directions, instagramName, site } from "@/lib/site";
import { Icon } from "./Icon";

const panels = ["hero-lake", "hero-kitchen", "hero-evening"];

/** Three tall films side by side; phones get one that fills the screen. */
export function Hero() {
  const root = useRef<HTMLDivElement>(null);
  const held = useRef(false);
  const [playing, setPlaying] = useState(false);

  const shown = () => [...root.current!.querySelectorAll("video")].filter((v) => v.offsetWidth > 0);
  const play = () => {
    for (const v of shown()) {
      if (!v.src) v.src = v.dataset.src!;
      v.play().catch(() => {});
    }
  };
  const pause = () => root.current!.querySelectorAll("video").forEach((v) => v.pause());

  useEffect(() => {
    const el = root.current!;
    const net = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    // Slow connections and reduced motion keep the still photos.
    if (net?.saveData || /2g|3g/.test(net?.effectiveType ?? "") || matchMedia("(prefers-reduced-motion: reduce)").matches) held.current = true;
    let visible = false;
    const update = () => {
      pause();
      if (visible && !held.current) play();
    };
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      update();
    });
    seen.observe(el);
    // Turning a phone or resizing swaps between one film and three.
    const phone = matchMedia("(max-width: 900px)");
    phone.addEventListener("change", update);
    return () => {
      seen.disconnect();
      phone.removeEventListener("change", update);
    };
  }, []);

  function toggle() {
    held.current = playing;
    if (playing) pause();
    else play();
  }

  return (
    <section className="hero">
      <div className="hero-films" ref={root} aria-hidden="true" onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}>
        {[...panels, "hero-phone"].map((n) => (
          <div key={n} className={n === "hero-phone" ? "film-phone" : "film-panel"}>
            <Image src={`/media/${n}.jpg`} alt="" fill sizes={n === "hero-phone" ? "(max-width: 900px) 100vw, 1px" : "(max-width: 900px) 1px, 34vw"} loading="eager" />
            <video data-src={`/media/${n}.mp4`} muted loop playsInline preload="none" onPlaying={(e) => (e.currentTarget.dataset.live = "")} />
          </div>
        ))}
      </div>
      <div className="wrap hero-in">
        <div>
          <h1>
            <span className="w">Welcome to</span> <span className="w gold">Teera Resto Cafe</span>
          </h1>
          <p>Lakeside Heaven. Coffee, good food and a table facing the water.</p>
          <div className="actions">
            <Link className="btn" href="/menu">View Menu</Link>
            <Link className="btn" href="/#reserve">Reserve a Table</Link>
          </div>
        </div>
      </div>
      <div className="wrap hero-foot"><ul className="hero-strip">
        {directions && <li><a href={directions} target="_blank" rel="noreferrer"><Icon name="pin" /><span><b>Find us</b>{site.area}</span></a></li>}
        <li><Link href="/events"><Icon name="check" /><span><b>Celebrate</b>Birthdays and gatherings</span></Link></li>
        {site.instagram && <li><a href={site.instagram} target="_blank" rel="noreferrer"><Icon name="share" /><span><b>Follow us</b>{instagramName}</span></a></li>}
      </ul></div>
      <button className="hero-toggle" type="button" onClick={toggle} aria-label={playing ? "Pause background videos" : "Play background videos"}>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          {playing ? <path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z" /> : <path d="M8 5v14l11-7z" />}
        </svg>
      </button>
    </section>
  );
}
