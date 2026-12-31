import type { Metadata } from "next";
import { GallerySection } from "@/components/sections";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Gallery", description: "Photos and short clips of the lake, the deck, the kitchen and the food at Teera Resto Cafe." };

export default function GalleryPage() {
  return <><PageHero look="wall" title="Gallery" text="From first light to lantern light." photos={[
        { name: "deck", alt: "White table on the deck facing the lake" },
        { name: "pizza", alt: "Pizza with olives on a wooden board" },
        { name: "lounge", alt: "Lounge with chandeliers" },
        { name: "drinks", alt: "Iced drinks at the counter" },
        { name: "lanterns", alt: "Courtyard tables under lanterns" },
        { name: "penne", alt: "Pesto penne" },
        { name: "games", alt: "Tables on the open deck above the trees" },
        { name: "flame", alt: "Flames rising from a pan" },
        { name: "starters", alt: "Crisp fried starters" },
      ]} /><GallerySection /></>;
}
