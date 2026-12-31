"use client";

import Image from "next/image";
import { useDeferredValue, useState } from "react";
import { menu, rupees } from "@/lib/menu";
import { Icon, type IconName } from "./Icon";

const photos: Record<string, { src: string; alt: string; name: string }> = {
  all: { src: "/media/table-spread.jpg", alt: "A table covered with pizza, pasta, starters and drinks", name: "Something for everyone" },
  beverages: { src: "/media/drinks.jpg", alt: "Colourful iced drinks on the counter", name: "Cool drinks, warm cups" },
  starters: { src: "/media/starters.jpg", alt: "Crisp starters with salad", name: "Start with a crunch" },
  mains: { src: "/media/pizza.jpg", alt: "Pizza on a wooden board", name: "Plates worth staying for" },
  sandwiches: { src: "/media/table-spread.jpg", alt: "A table covered with food", name: "Easy to share" },
  desserts: { src: "/media/sundae.jpg", alt: "Banana split with sprinkles", name: "End on something sweet" },
};

export function MenuBoard({ search = false }: { search?: boolean }) {
  const [tab, setTab] = useState("all");
  const photo = photos[tab];
  const [query, setQuery] = useState("");
  const [hideNonVeg, setHide] = useState(false);
  const q = useDeferredValue(query.trim().toLowerCase());
  const dishes = menu
    .filter((c) => tab === "all" || c.id === tab)
    .flatMap((c) => c.dishes.map((d) => ({ ...d, cat: c })))
    .filter((d) => (!hideNonVeg || d.diet !== "nonveg") && (!q || `${d.name} ${d.cat.name}`.toLowerCase().includes(q)));

  return (
    <>
      <div className="tabs" role="group" aria-label="Menu categories">
        {[{ id: "all", name: "All" }, ...menu].map((c) => (
          <button key={c.id} type="button" aria-pressed={tab === c.id} onClick={() => setTab(c.id)}>{c.name}</button>
        ))}
      </div>
      {search && (
        <div className="menu-find">
          <label className="sr" htmlFor="dish">Search dishes</label>
          <input id="dish" type="search" placeholder="Search dishes" value={query} onChange={(e) => setQuery(e.target.value)} />
          <label className="switch"><input type="checkbox" checked={hideNonVeg} onChange={(e) => setHide(e.target.checked)} /> Hide non-veg</label>
        </div>
      )}
      <div className="menu-split">
      <figure className="menu-photo" key={photo.src + tab}>
        <Image src={photo.src} alt={photo.alt} width={1200} height={1800} sizes="(max-width: 900px) 100vw, 34vw" />
        <figcaption>{photo.name}</figcaption>
      </figure>
      <ul className="board">
        {dishes.map((d) => (
          <li key={d.name}>
            <span className="thumb">
              {d.photo ? <Image src={d.photo} alt="" width={140} height={140} sizes="70px" /> : <Icon name={d.cat.id as IconName} size={30} />}
            </span>
            <div>
              <p className="line">
                <b>{d.name}{d.diet && <i className="mark" data-diet={d.diet} role="img" aria-label={d.diet === "veg" ? "Vegetarian" : "Non-vegetarian"} />}</b>
                <span className="price">{rupees(d.price)}</span>
              </p>
              <p className="cat">{d.cat.name}</p>
            </div>
          </li>
        ))}
      </ul>
      </div>
      <p role="status" className={dishes.length ? "sr" : "empty"}>
        {dishes.length ? `${dishes.length} dishes shown` : "No dishes match. Try a different word or show non-veg dishes."}
      </p>
    </>
  );
}
