import type { Metadata } from "next";
import Image from "next/image";
import { EventsSection, Reserve } from "@/components/sections";
import { Title } from "@/components/Title";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Events", description: "Birthdays, anniversaries, team lunches and private bookings by the lake." };

const spaces = [
  { src: "/media/games.jpg", alt: "Tables on the open deck above the trees", name: "The deck", text: "Open air, facing the water" },
  { src: "/media/lounge-lake.jpg", alt: "Long table with tan chairs facing the lake", name: "The long table", text: "One table, one big group" },
  { src: "/media/lanterns.jpg", alt: "Courtyard tables under lanterns", name: "The courtyard", text: "Green walls and lantern light" },
  { src: "/media/lounge.jpg", alt: "Lounge with chandeliers", name: "The lounge", text: "Chandeliers, in any weather" },
];
const how = [
  { name: "Tell us the plan", text: "Pick a date, the number of guests and the occasion in the form below." },
  { name: "We talk it through", text: "Seating, food and any special requests, agreed with you." },
  { name: "Come and celebrate", text: "We confirm your booking before you arrive, so all you bring is the people." },
];

export default function Events() {
  return (
    <>
      <PageHero look="evening" title="Events" text="Birthdays, anniversaries, team lunches and private bookings, with the lake beside you." photos={[{ name: "evening", alt: "Red booth under glowing lanterns, with the evening sky through tall windows" }]}><a className="btn" href="#reserve">Plan your event</a></PageHero>
      <EventsSection />
      <section>
        <div className="wrap">
          <Title label="Spaces">Pick your corner</Title>
          <ul className="spaces">
            {spaces.map((s) => (
              <li key={s.name}>
                <Image src={s.src} alt={s.alt} width={1080} height={1920} sizes="(max-width: 700px) 50vw, 25vw" />
                <div><h3>{s.name}</h3><p>{s.text}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="dark">
        <div className="wrap">
          <Title label="How it works">Three steps to your day</Title>
          <ol className="how">{how.map((h) => <li key={h.name}><h3>{h.name}</h3><p>{h.text}</p></li>)}</ol>
        </div>
      </section>
      <Reserve />
    </>
  );
}
