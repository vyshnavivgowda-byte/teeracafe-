"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

const events = [
  { name: "Birthdays", occasion: "Birthday", src: "/media/lanterns.jpg", lead: "A decorated corner for the cake, the candles and everyone around them.", points: ["Courtyard or indoor seating", "Decorated corner for small groups", "Plates made for sharing"] },
  { name: "Anniversaries", occasion: "Anniversary", src: "/media/deck.jpg", lead: "A table by the water, or under the lanterns after dark.", points: ["Lakeside tables on the deck", "Lantern-lit evenings", "Tell us your special requests when you book"] },
  { name: "Team lunches", occasion: "Team lunch", src: "/media/lounge-lake.jpg", lead: "Long tables and plates to share, with room to talk.", points: ["Long table with a lake view", "Coffee, starters and full meals", "Indoor lounge for any weather"] },
  { name: "Private bookings", occasion: "Private booking", src: "/media/counter.jpg", lead: "Tell us the date, the size of your group and what you have in mind.", points: ["Indoor, courtyard and deck areas", "Menu discussed with you", "Confirmed before you arrive"] },
];

/** Stays in place while the page scrolls through every event, one after another. */
export function EventShow() {
  const [on, setOn] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const e = events[on];

  // How far the track can scroll while the stage inside it stays put.
  const room = () => track.current!.offsetHeight - track.current!.firstElementChild!.clientHeight;
  const start = () => track.current!.getBoundingClientRect().top - parseFloat(getComputedStyle(track.current!.firstElementChild!).top || "0");

  useEffect(() => {
    const follow = () => {
      if (!track.current || room() < 100) return;
      const at = Math.floor((-start() / room()) * events.length);
      setOn(Math.max(0, Math.min(events.length - 1, at)));
    };
    follow();
    addEventListener("scroll", follow, { passive: true });
    addEventListener("resize", follow);
    return () => {
      removeEventListener("scroll", follow);
      removeEventListener("resize", follow);
    };
  }, []);

  function choose(i: number) {
    if (room() < 100) return setOn(i);
    scrollTo({ top: scrollY + start() + (room() * (i + 0.5)) / events.length });
  }

  return (
    <div className="show-track" ref={track}>
    <div className="show">
      {events.map((x, i) => (
        <Image key={x.src} className="show-bg" data-on={i === on || undefined} src={x.src} alt="" fill sizes="100vw" />
      ))}
      <div className="wrap show-in">
        <div>
          <div className="title"><p>Events</p><h2>Celebrate by the lake</h2></div>
          <div className="show-names" role="group" aria-label="Choose an event">
            {events.map((x, i) => (
              <button key={x.name} type="button" aria-pressed={i === on} onClick={() => choose(i)}>{x.name}</button>
            ))}
          </div>
        </div>
        <div className="show-card" key={e.name} aria-live="polite">
          <h3>{e.name}</h3>
          <p>{e.lead}</p>
          <ul>{e.points.map((p) => <li key={p}><Icon name="check" /> {p}</li>)}</ul>
          <a className="btn" href={`?occasion=${encodeURIComponent(e.occasion)}#reserve`}>Enquire now</a>
        </div>
      </div>
    </div>
    </div>
  );
}
