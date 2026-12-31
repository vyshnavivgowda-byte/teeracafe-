import type { Metadata } from "next";
import { ContactBlock, Reserve } from "@/components/sections";
import { directions } from "@/lib/site";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Contact", description: "Address, timings, phone and directions for Teera Resto Cafe." };

export default function Contact() {
  return (
    <>
      <PageHero look="glow" title="Contact" text="By the lake in Yelahanka New Town, Bengaluru. Look for the glowing sign." photos={[
        { name: "sign", alt: "The lit Teera Resto Cafe sign at night" },
      ]}>{directions && <a className="btn" href={directions} target="_blank" rel="noreferrer">Get Directions</a>}</PageHero>
      <ContactBlock />
      <Reserve />
    </>
  );
}
