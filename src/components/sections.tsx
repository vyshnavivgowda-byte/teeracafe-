import Image from "next/image";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { directions, instagramName, mapEmbed, site, telLink, whatsappLink } from "@/lib/site";
import { BookingForm } from "./BookingForm";
import { EventShow } from "./EventShow";
import { Gallery } from "./Gallery";
import { Icon, type IconName } from "./Icon";
import { Logo } from "./Logo";
import { MenuBoard } from "./MenuBoard";
import { Specials } from "./Specials";
import { Title } from "./Title";

type Head = { as?: "h1" | "h2" };

export function About({ as: H = "h2" }: Head) {
  return (
    <section className="about">
      <div className="wrap about-grid">
        <div className="collage">
          <Image src="/media/deck.jpg" alt="Table on the deck facing the lake" width={1080} height={1920} sizes="(max-width: 900px) 60vw, 30vw" />
          <Image src="/media/lanterns.jpg" alt="Lanterns over the courtyard at dusk" width={1080} height={1920} sizes="(max-width: 900px) 45vw, 22vw" />
          <Image src="/media/pasta.jpg" alt="Creamy pasta with garlic bread" width={1200} height={1800} sizes="(max-width: 900px) 45vw, 22vw" />
          <div className="seal" aria-hidden="true">
            <svg viewBox="0 0 200 200"><path id="ring" d="M100 100m-76 0a76 76 0 1 1 152 0a76 76 0 1 1-152 0" fill="none" /><text><textPath href="#ring" textLength="466">Lakeside Heaven • Teera Resto Cafe • </textPath></text></svg>
            <Logo kind="mark" />
          </div>
        </div>
        <div>
          <H>Where the lake meets your table</H>
          <p className="it">
            Teera Resto Cafe is a lakeside spot to slow down, share good food and watch the water. Come for morning
            coffee, a family lunch or dinner under the lights.
          </p>
          <ul className="ticks">
            <li><Icon name="check" /> Open-air deck facing the lake</li>
            <li><Icon name="check" /> Indoor lounge and a lantern-lit courtyard</li>
            <li><Icon name="check" /> Board games on the tables while you wait</li>
          </ul>
          <p className="shore"><span lang="kn">ತೀರ</span> The name on our sign, Teera, means shore.</p>
        </div>
      </div>
    </section>
  );
}

const reasons = [
  { title: "Lakeside seating", text: "Open-air tables facing the water.", src: "/media/games.jpg", alt: "Tables on the open deck above the trees" },
  { title: "Indoor lounge", text: "A comfortable space for any weather.", src: "/media/lounge.jpg", alt: "Lounge with chandeliers and patterned floor tiles" },
  { title: "Celebrations", text: "Decorated corners for birthdays and small gatherings.", src: "/media/booth.jpg", alt: "Red booth beneath tall windows in the evening" },
];
export function WhyUs() {
  return (
    <section>
      <div className="wrap">
        <Title label="Why us">Why choose Teera</Title>
        <ol className="cards">
          {reasons.map((r, i) => (
            <li key={r.title}>
              <Image src={r.src} alt={r.alt} width={1080} height={1920} sizes="(max-width: 700px) 100vw, 33vw" />
              <div><span aria-hidden="true">0{i + 1}</span><h3>{r.title}</h3><p>{r.text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function MenuSection({ as, search }: Head & { search?: boolean }) {
  return (
    <section className="alt">
      <div className="wrap">
        <Title label="Menu" as={as}>Check our tasty menu</Title>
        <MenuBoard search={search} />
        {site.menuIsSample && <p className="note">Sample menu. Dishes and prices are being finalised.</p>}
      </div>
    </section>
  );
}

export const SpecialsSection = () => (
  <section className="dark specials-band"><div className="wrap"><Title label="Specials">From our kitchen</Title><Specials /></div></section>
);

export const EventsSection = () => <section className="dark events"><EventShow /></section>;

export function Reserve() {
  return (
    <section id="reserve" className="alt">
      <div className="wrap">
        <Title label="Book a table">Reserve a table</Title>
        <Suspense fallback={<p>Loading the booking form…</p>}><BookingForm /></Suspense>
      </div>
    </section>
  );
}

export function GallerySection({ as, strip }: Head & { strip?: boolean }) {
  return (
    <section className="gallery">
      <div className="wrap"><Title label="Gallery" as={as}>Moments from Teera</Title></div>
      <Gallery strip={strip} />
      {strip && <p className="more"><Link className="btn" href="/gallery">See the full gallery</Link></p>}
    </section>
  );
}

export function ContactBlock({ as }: Head) {
  const wa = whatsappLink("Hello Teera Resto Cafe, I have a question.");
  const rows: { icon: IconName; name: string; body: ReactNode }[] = [
    { icon: "pin", name: "Location", body: site.address ?? "Address to be added" },
    { icon: "clock", name: "Open hours", body: site.hours.length
      ? <>{site.hours.map((h) => <span className="row" key={h.days}>{h.days}: {h.time}</span>)}{site.weeklyHoliday && <span className="row">Closed on {site.weeklyHoliday}</span>}</>
      : "Opening hours to be added" },
    { icon: "phone", name: "Call us", body: telLink ? <a href={telLink}>+{site.phone}</a> : "Phone number to be added" },
    { icon: "chat", name: "WhatsApp", body: wa ? <a href={wa} target="_blank" rel="noreferrer">Message us</a> : "WhatsApp number to be added" },
    { icon: "mail", name: "Email us", body: site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : "Email to be added" },
    { icon: "share", name: "Follow us", body: site.instagram || site.facebook
      ? <>{site.instagram && <a href={site.instagram} target="_blank" rel="noreferrer">{instagramName}</a>} {site.facebook && <a href={site.facebook} target="_blank" rel="noreferrer">Facebook</a>}</>
      : "Social links to be added" },
  ];
  return (
    <section className="contact">
      <div className="wrap contact-grid">
        <div className="map">
          {mapEmbed ? (
            <iframe src={mapEmbed} title="Map to Teera Resto Cafe" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          ) : (
            <figure>
              <Image src="/media/sign.jpg" alt="The lit Teera Resto Cafe sign at night" fill sizes="(max-width: 900px) 100vw, 55vw" />
              <figcaption>Look for this sign. The map appears here once the address is added.</figcaption>
            </figure>
          )}
        </div>
        <div className="contact-card">
          <Title label="Contact" as={as}>Find us by the lake</Title>
          <dl className="facts">
            {rows.map((r) => <div key={r.name}><span className="chip"><Icon name={r.icon} /></span><dt>{r.name}</dt><dd>{r.body}</dd></div>)}
          </dl>
          <div className="actions">
            {directions && <a className="btn" href={directions} target="_blank" rel="noreferrer">Get Directions</a>}
            <Link className="btn" href="/#reserve">Book a Table</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
