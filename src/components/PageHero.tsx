import Link from "next/link";
import type { Shot } from "@/lib/gallery";
import { Clip } from "./Clip";

/**
 * Page banner. Each page has its own look:
 * feast = one wide photo, half = one film with a curved edge, evening = one full photo with the title along the bottom, wall = moving columns, glow = photo fading into the dark.
 */
type Look = "feast" | "half" | "evening" | "wall" | "glow";
type Photo = { name: string; alt: string; live?: boolean };

const sizes: Record<Look, string> = {
  feast: "100vw",
  half: "(max-width: 900px) 100vw, 55vw",
  evening: "(max-width: 900px) 130vw, 100vw",
  wall: "(max-width: 900px) 33vw, 18vw",
  glow: "(max-width: 900px) 100vw, 50vw",
};

export function PageHero({ look, title, text, photos, children }: { look: Look; title: string; text: string; photos: Photo[]; children?: React.ReactNode }) {
  const pic = (p: Photo, i: number) => {
    const wide = look === "feast";
    const shot = { src: `/media/${p.name}.jpg`, alt: p.alt, w: wide ? 2000 : 1080, h: wide ? 1060 : 1920, ...(p.live && { video: `/media/${p.name}.mp4` }) } as Shot;
    return <Clip key={p.name} shot={shot} sizes={sizes[look]} priority={i === 0} />;
  };
  return (
    <section className={`page-hero dark look-${look}`}>
      <div className="page-hero-pics">
        {look === "wall"
          ? [0, 1, 2].map((c) => {
              const column = photos.filter((_, i) => i % 3 === c);
              // The second set only keeps the movement seamless.
              return <div key={c}><div>{column.map(pic)}</div><div aria-hidden="true">{column.map((p) => pic({ ...p, alt: "" }, 1))}</div></div>;
            })
          : photos.map(pic)}
      </div>
      <div className="wrap">
        <div className="page-hero-text">
          <nav aria-label="Breadcrumb"><Link href="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">{title}</span></nav>
          <h1>{title}</h1>
          <p>{text}</p>
          <div className="actions">{children ?? <Link className="btn" href="/#reserve">Book a Table</Link>}</div>
        </div>
      </div>
    </section>
  );
}
