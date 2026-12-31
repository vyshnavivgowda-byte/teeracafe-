"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { requestTable } from "@/app/actions";
import { bookingSchema, nowInIndia, occasions, seatings, todayInIndia, type BookingState, type Field } from "@/lib/booking";
import { site } from "@/lib/site";
import { Icon } from "./Icon";

type Values = Record<Field, string>;
const steps: { name: string; fields: Field[] }[] = [
  { name: "When", fields: ["date", "time", "guests"] },
  { name: "Where", fields: ["seating", "occasion"] },
  { name: "You", fields: ["name", "phone", "requests"] },
];
const seatPhotos = { Lakeside: "/media/deck.jpg", Indoor: "/media/lounge.jpg" };
const day = (iso: string, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-IN", { ...o, timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
const addDays = (iso: string, n: number) => new Date(Date.parse(`${iso}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
const clock = (t: string) => {
  const h = +t.slice(0, 2);
  return `${h % 12 || 12}:${t.slice(3)} ${h < 12 ? "am" : "pm"}`;
};

export function BookingForm() {
  const asked = useSearchParams().get("occasion");
  const [state, send, pending] = useActionState<BookingState, FormData>(requestTable, { status: "idle" });
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<BookingState["errors"]>({});
  const [now, setNow] = useState<{ today: string; time: string } | null>(null);
  const [v, setV] = useState<Values>({ date: "", time: "", guests: "2", seating: "Lakeside", occasion: "", name: "", phone: "", requests: "" });
  const head = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // Dates depend on the visitor's clock, so they are filled in after the page loads.
  useEffect(() => setNow({ today: todayInIndia(), time: nowInIndia() }), []);
  useEffect(() => {
    const match = occasions.find((o) => o === asked);
    if (match) setV((x) => ({ ...x, occasion: match }));
  }, [asked]);
  useEffect(() => {
    if (state.status === "invalid") {
      setErrors(state.errors);
      const at = steps.findIndex((s) => s.fields.some((f) => state.errors?.[f]));
      if (at >= 0) setStep(at);
    }
    if (state.status !== "idle") head.current?.focus();
  }, [state]);
  useEffect(() => {
    if (!moved.current) return;
    head.current?.focus({ preventScroll: true });
    // A long step can leave the next one above the screen, so bring it back into view.
    if (head.current!.getBoundingClientRect().top < 160) head.current!.closest("form")!.scrollIntoView();
  }, [step]);

  const set = (f: Field, value: string) => {
    setV((x) => ({ ...x, [f]: value }));
    setErrors((e) => ({ ...e, [f]: undefined }));
  };
  const go = (n: number) => {
    moved.current = true;
    setStep(n);
  };

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const issues = bookingSchema.safeParse(v).error?.issues ?? [];
    const found: BookingState["errors"] = {};
    for (const i of issues) {
      const f = i.path[0] as Field;
      if (steps[step].fields.includes(f)) found[f] ??= i.message;
    }
    setErrors(found);
    if (Object.keys(found).length) {
      const form = e.currentTarget;
      requestAnimationFrame(() => {
        const box = form.querySelector(".error")?.parentElement;
        box?.scrollIntoView({ block: "center" });
        box?.querySelector<HTMLElement>("input, button")?.focus({ preventScroll: true });
      });
      return;
    }
    if (step < steps.length - 1) return go(step + 1);
    const data = new FormData(e.currentTarget);
    for (const [k, value] of Object.entries(v)) data.set(k, value);
    startTransition(() => send(data));
  }

  const err = (f: Field) => errors?.[f] && <p className="error" id={`${f}-e`} role="alert">{errors[f]}</p>;
  const aria = (f: Field) => ({ "aria-invalid": errors?.[f] ? true : undefined, "aria-describedby": errors?.[f] ? `${f}-e` : undefined });
  const guests = Number(v.guests) || 1;
  const days = now ? Array.from({ length: 7 }, (_, i) => addDays(now.today, i)) : [];
  const done = state.status === "ready";

  return (
    <div className="book">
      <form onSubmit={submit} noValidate>
        {!done && (
          <ol className="steps" aria-label="Booking steps">
            {steps.map((s, i) => (
              <li key={s.name} data-done={i < step || undefined} aria-current={i === step ? "step" : undefined}>
                <button type="button" disabled={i >= step} onClick={() => go(i)}><i>{i + 1}</i>{s.name}</button>
              </li>
            ))}
          </ol>
        )}

        {done ? (
          <div className="book-done">
            <Icon name="check" size={44} />
            <h3 ref={head} tabIndex={-1}>{state.emailed ? "Request sent" : "One last step"}</h3>
            <p>{state.emailed
              ? "We have your request. Your table is booked once we confirm it with you."
              : "Send this request on WhatsApp to complete it. Your table is booked once we confirm it with you."}</p>
            {state.whatsapp && <a className="btn" href={state.whatsapp} target="_blank" rel="noreferrer">Send on WhatsApp</a>}
          </div>
        ) : (
          <div className="book-step" key={step}>
            {state.status === "failed" && (
              <p className="alert" role="alert">Your request was not sent. Online booking is unavailable right now, so please contact the cafe directly.</p>
            )}
            <h3 ref={head} tabIndex={-1}>{["When are you coming?", "Where would you like to sit?", "Who is the table for?"][step]}</h3>

            {step === 0 && (
              <>
                <fieldset {...aria("date")}>
                  <legend>Date</legend>
                  <div className="days">
                    {days.map((d, i) => (
                      <button key={d} type="button" aria-pressed={v.date === d} onClick={() => set("date", d)}>
                        <span>{i === 0 ? "Today" : day(d, { weekday: "short" })}</span><b>{day(d, { day: "numeric" })}</b><span>{day(d, { month: "short" })}</span>
                      </button>
                    ))}
                    <label className="other-day" data-on={(v.date && !days.includes(v.date)) || undefined}>
                      <span>Another date</span>
                      <input id="date" type="date" min={now?.today} value={v.date} onChange={(e) => set("date", e.target.value)} />
                    </label>
                  </div>
                  {err("date")}
                </fieldset>
                <fieldset {...aria("time")}>
                  <legend>Time</legend>
                  {site.bookingTimes.map((g) => (
                    <div className="slots" key={g.name}>
                      <span>{g.name}</span>
                      <div>
                        {g.times.map((t) => (
                          <button key={t} type="button" aria-pressed={v.time === t} disabled={v.date === now?.today && t <= (now?.time ?? "")} onClick={() => set("time", t)}>{clock(t)}</button>
                        ))}
                      </div>
                    </div>
                  ))}
                  {err("time")}
                </fieldset>
                <div className="guests">
                  <label htmlFor="guests">Guests</label>
                  <div>
                    <button type="button" aria-label="One guest fewer" disabled={guests <= 1} onClick={() => set("guests", String(guests - 1))}>−</button>
                    <input id="guests" inputMode="numeric" value={v.guests} onChange={(e) => set("guests", e.target.value.replace(/\D/g, "").slice(0, 3))} {...aria("guests")} />
                    <button type="button" aria-label="One guest more" disabled={guests >= 200} onClick={() => set("guests", String(guests + 1))}>+</button>
                  </div>
                  {err("guests")}
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <div className="seat-cards" role="radiogroup" aria-label="Seating">
                  {seatings.map((s) => (
                    <label key={s}>
                      <input type="radio" name="seating" value={s} checked={v.seating === s} onChange={() => set("seating", s)} />
                      <Image src={seatPhotos[s]} alt="" width={1080} height={1920} sizes="(max-width: 700px) 50vw, 320px" />
                      <span><b>{s}</b>{s === "Lakeside" ? "Open-air deck facing the water" : "Lounge for any weather"}</span>
                    </label>
                  ))}
                </div>
                <fieldset>
                  <legend>Celebrating something?</legend>
                  <div className="picks">
                    {["", ...occasions].map((o) => (
                      <button key={o} type="button" aria-pressed={v.occasion === o} onClick={() => set("occasion", o)}>{o || "Just a visit"}</button>
                    ))}
                  </div>
                </fieldset>
              </>
            )}

            {step === 2 && (
              <div className="you">
                <div><label htmlFor="name">Name</label><input id="name" autoComplete="name" maxLength={80} value={v.name} onChange={(e) => set("name", e.target.value)} {...aria("name")} />{err("name")}</div>
                <div><label htmlFor="phone">Phone number</label><input id="phone" type="tel" autoComplete="tel" value={v.phone} onChange={(e) => set("phone", e.target.value)} {...aria("phone")} />{err("phone")}</div>
                <div><label htmlFor="requests">Special requests (optional)</label><textarea id="requests" rows={3} maxLength={500} value={v.requests} onChange={(e) => set("requests", e.target.value)} />{err("requests")}</div>
                <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              </div>
            )}

            <div className="book-nav">
              {step > 0 && <button className="btn btn-quiet" type="button" onClick={() => go(step - 1)}>Back</button>}
              <button className="btn" disabled={pending}>{step < 2 ? "Continue" : pending ? "Checking…" : "Request a table"}</button>
            </div>
          </div>
        )}
      </form>

      <aside className="ticket" aria-label="Your booking so far">
        <div className="ticket-pic"><Image src={seatPhotos[v.seating as keyof typeof seatPhotos]} alt="" fill sizes="(max-width: 900px) 100vw, 360px" /><p>Your table</p></div>
        <dl>
          <div><dt>Date</dt><dd>{v.date ? day(v.date, { weekday: "short", day: "numeric", month: "long" }) : "Not chosen yet"}</dd></div>
          <div><dt>Time</dt><dd>{v.time ? clock(v.time) : "Not chosen yet"}</dd></div>
          <div><dt>Guests</dt><dd>{v.guests || "Not chosen yet"}</dd></div>
          <div><dt>Seating</dt><dd>{v.seating}</dd></div>
          {v.occasion && <div><dt>Occasion</dt><dd>{v.occasion}</dd></div>}
          {v.name && <div><dt>Name</dt><dd>{v.name}</dd></div>}
        </dl>
        <p className="ticket-note">We confirm every booking before you arrive.</p>
      </aside>
    </div>
  );
}
