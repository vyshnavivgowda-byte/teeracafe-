export const galleryCategories = ["Lake view", "Ambience", "Food and drinks", "Moments"] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

export type Shot = {
  src: string;
  alt: string;
  category: GalleryCategory;
  w: number;
  h: number;
  /** Set for short clips; src is then the still frame */
  video?: string;
};

const P = { w: 1080, h: 1920 };
const V = { w: 1080, h: 1350 };
const F = { w: 1200, h: 1800 };
const L = { w: 1800, h: 1200 };
const m = (n: string) => `/media/${n}`;

export const shots: Shot[] = [
  { src: m("lake.jpg"), video: m("lake.mp4"), alt: "The lake beyond a line of palms, seen from the cafe", category: "Lake view", ...V },
  { src: m("table-spread.jpg"), alt: "A table covered with pizza, pasta, starters and drinks", category: "Food and drinks", ...L },
  { src: m("deck.jpg"), video: m("deck.mp4"), alt: "High table on the open deck, looking out to the lake", category: "Ambience", ...P },
  { src: m("pizza.jpg"), alt: "Pizza with olives on a wooden board", category: "Food and drinks", ...F },
  { src: m("lanterns.jpg"), video: m("lanterns.mp4"), alt: "Lanterns over the courtyard at dusk", category: "Ambience", ...P },
  { src: m("flame.jpg"), video: m("flame.mp4"), alt: "Flames rising from a pan in the kitchen", category: "Moments", ...P },
  { src: m("starters.jpg"), alt: "Crisp fried starters with salad and garlic bread", category: "Food and drinks", ...F },
  { src: m("lake-rail.jpg"), alt: "The lake over the deck railing", category: "Lake view", ...V },
  { src: m("booth.jpg"), alt: "Red booth beneath tall windows in the evening", category: "Ambience", ...P },
  { src: m("pasta.jpg"), alt: "Creamy pasta with garlic bread and a red drink", category: "Food and drinks", ...F },
  { src: m("drinks.jpg"), video: m("drinks.mp4"), alt: "Colourful iced drinks lined up on the counter", category: "Food and drinks", ...P },
  { src: m("lounge.jpg"), alt: "Indoor lounge with chandeliers and patterned floor tiles", category: "Ambience", ...P },
  { src: m("lounge-lake.jpg"), alt: "Long table with tan chairs facing the lake", category: "Lake view", ...P },
  { src: m("penne.jpg"), video: m("penne.mp4"), alt: "Green pesto penne being plated", category: "Moments", ...P },
  { src: m("sundae.jpg"), alt: "Banana split topped with sprinkles", category: "Food and drinks", ...F },
  { src: m("slice.jpg"), video: m("slice.mp4"), alt: "A pizza being sliced on its board", category: "Moments", ...P },
];

/** The eight tiles on Home, in order. The first is large and the sixth is wide. */
export const homeShots = ["table-spread", "deck", "pizza", "lanterns", "flame", "lounge-lake", "drinks", "booth"].map(
  (name) => shots.find((s) => s.src === m(`${name}.jpg`))!,
);
