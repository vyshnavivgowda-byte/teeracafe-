import type { Metadata } from "next";
import Image from "next/image";
import { About, WhyUs } from "@/components/sections";
import { PageHero } from "@/components/PageHero";
import { Title } from "@/components/Title";

export const metadata: Metadata = { title: "Our Cafe", description: "Lakeside deck, indoor lounge and a lantern-lit courtyard at Teera Resto Cafe." };

const rooms = [
  { src: "/media/lounge-lake.jpg", alt: "Long table with tan chairs facing the lake", title: "A long table with a long view", text: "Room for the whole family, with the lake at the end of it." },
  { src: "/media/games.jpg", alt: "Deck tables with board games set out", title: "Stay for a game", text: "Board games sit on the tables, ready while your order is on its way." },
  { src: "/media/counter.jpg", alt: "Drinks counter and tables beneath the high roof", title: "Under the high roof", text: "Tables around the drinks counter, with stairs up to the lounge." },
];

export default function OurCafe() {
  return (
    <>
      <PageHero look="half" title="Our Cafe" text="A shore, a kitchen and a table for you." photos={[
        { name: "deck", alt: "High table on the open deck, looking out to the lake", live: true },
      ]} />
      <About />
      <WhyUs />
      <section className="alt">
        <div className="wrap">
          <Title label="Spaces">Find your corner</Title>
          <ul className="rooms">
            {rooms.map((r) => (
              <li key={r.src} className="rise">
                <Image src={r.src} alt={r.alt} width={1080} height={1920} sizes="(max-width: 700px) 100vw, 33vw" />
                <h3>{r.title}</h3><p>{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
