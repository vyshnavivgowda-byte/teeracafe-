import type { Metadata } from "next";
import { MenuSection, SpecialsSection } from "@/components/sections";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Menu", description: "Coffee, starters, mains, sandwiches, burgers and desserts at Teera Resto Cafe, with prices." };

export default function MenuPage() {
  return <><PageHero look="feast" title="Menu" text="Coffee to biryani, all by the water." photos={[
        { name: "feast", alt: "A long table covered with pizza, pasta, starters, breads and drinks" },
      ]} /><MenuSection search /><SpecialsSection /></>;
}
