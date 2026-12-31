export type Diet = "veg" | "nonveg";
export type Dish = { name: string; price: number; diet?: Diet; /** Square photo in public/media; an icon shows without one */ photo?: string };
export type Category = { id: string; name: string; dishes: Dish[] };

const veg = (name: string, price: number): Dish => ({ name, price, diet: "veg" });
const non = (name: string, price: number): Dish => ({ name, price, diet: "nonveg" });
/** Drinks and desserts carry no veg mark in the source menu, so none is claimed here. */
const plain = (name: string, price: number): Dish => ({ name, price });

export const menu: Category[] = [
  {
    id: "beverages",
    name: "Coffee and beverages",
    dishes: [
      plain("Filter coffee", 90),
      plain("Cappuccino", 160),
      plain("Cold coffee", 190),
      plain("Masala chai", 70),
      plain("Fresh lime soda", 110),
      plain("Mango smoothie", 200),
    ],
  },
  {
    id: "starters",
    name: "Starters",
    dishes: [
      veg("Peri peri fries", 180),
      veg("Paneer tikka", 290),
      veg("Crispy corn", 220),
      non("Chicken 65", 310),
      non("Fish fingers", 360),
    ],
  },
  {
    id: "mains",
    name: "Main course",
    dishes: [
      { ...veg("Margherita pizza", 320), photo: "/media/pizza.jpg" },
      { ...veg("Alfredo pasta", 310), photo: "/media/pasta.jpg" },
      veg("Veg biryani", 270),
      non("Chicken biryani", 340),
      non("Butter chicken with naan", 420),
      non("Grilled fish", 460),
    ],
  },
  {
    id: "sandwiches",
    name: "Sandwiches and burgers",
    dishes: [
      veg("Grilled veg sandwich", 180),
      non("Chicken club sandwich", 260),
      veg("Veg burger", 200),
      non("Chicken burger", 250),
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    dishes: [plain("Sizzling brownie", 260), plain("Cheesecake", 240), plain("Gulab jamun with ice cream", 170)],
  },
];

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
