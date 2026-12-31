import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { About, ContactBlock, EventsSection, GallerySection, MenuSection, Reserve, SpecialsSection, WhyUs } from "@/components/sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <WhyUs />
      <GallerySection strip />
      <MenuSection />
      <SpecialsSection />
      <EventsSection />
      <Reserve />
      <ContactBlock />
    </>
  );
}
