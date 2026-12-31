"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/lib/site";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

export function Header() {
  const path = usePathname();
  const sheet = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(scrollY > 60);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  useEffect(() => sheet.current?.close(), [path]);

  const links = nav.map((n) => (
    <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined} onClick={() => sheet.current?.close()}>
      {n.label}
    </Link>
  ));

  return (
    <>
      <header className="top" data-solid={scrolled || path !== "/" || undefined}>
        <div className="wrap top-main">
          <Link className="brand" href="/" aria-label="Teera Resto Cafe, home">
            <Logo kind="mark" className="brand-mark" />
            <Logo kind="words" className="brand-words" />
          </Link>
          <nav className="top-nav" aria-label="Main">{links}</nav>
          <Link className="btn top-book" href="/#reserve">Book a Table</Link>
          <button className="top-open" type="button" aria-haspopup="dialog" onClick={() => sheet.current?.showModal()}>
            <span className="sr">Open pages</span>
            <svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
          </button>
        </div>
      </header>
      <dialog ref={sheet} className="sheet" aria-label="Site pages">
        <button type="button" onClick={() => sheet.current?.close()}>Close</button>
        <nav aria-label="Pages">{links}</nav>
      </dialog>
      <div className="progress" aria-hidden="true" />
      <a className="to-top" href="#main" data-on={scrolled || undefined} aria-label="Back to top" tabIndex={scrolled ? 0 : -1}><Icon name="up" /></a>
    </>
  );
}
