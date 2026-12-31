/**
 * The one file to edit with the cafe's real details.
 * Anything left as null shows as "to be added" and its button stays out of the way.
 */
type Site = {
  name: string;
  tagline: string;
  address: string | null;
  /** Short form for the home banner */
  area: string | null;
  /** The cafe's own Google Maps listing number, so the map pins the right place */
  mapId: string | null;
  /** With country code, digits only, for example "919876543210" */
  phone: string | null;
  whatsapp: string | null;
  email: string | null;
  hours: { days: string; time: string }[];
  weeklyHoliday: string | null;
  /** Times guests can pick in the booking form, 24-hour clock */
  bookingTimes: { name: string; times: string[] }[];
  instagram: string | null;
  facebook: string | null;
  parking: string | null;
  fssai: string | null;
  /** Set to false once dishes and prices are final */
  menuIsSample: boolean;
};

export const site: Site = {
  name: "Teera Resto Cafe",
  tagline: "Lakeside Heaven",
  address: "4th Floor, MTS Lake View Building, 15th A Cross Rd, Sector A, Ambedkar Colony, Yelahanka New Town, Bengaluru, Karnataka 560064",
  area: "Yelahanka New Town, Bengaluru",
  mapId: "4706942566534829128",
  phone: null,
  whatsapp: null,
  email: null,
  hours: [],
  weeklyHoliday: null,
  bookingTimes: [
    { name: "Morning", times: ["09:00", "10:00", "11:00"] },
    { name: "Lunch", times: ["12:00", "13:00", "14:00", "15:00"] },
    { name: "Evening", times: ["16:00", "17:00", "18:00"] },
    { name: "Dinner", times: ["19:00", "20:00", "21:00"] },
  ],
  instagram: "https://www.instagram.com/teera_resto_cafe/",
  facebook: null,
  parking: null,
  fssai: null,
  menuIsSample: true,
};

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const nav = [
  { href: "/", label: "Home" },
  { href: "/our-cafe", label: "Our Cafe" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
] as const;

export const telLink = site.phone ? `tel:+${site.phone}` : null;

export function whatsappLink(text: string) {
  return site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` : null;
}

export const mapEmbed = site.mapId
  ? `https://maps.google.com/maps?cid=${site.mapId}&output=embed`
  : site.address
    ? `https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`
    : null;

export const directions = site.address
  ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.address)}`
  : null;

/** "@teera_resto_cafe" from the full Instagram link */
export const instagramName = site.instagram && `@${new URL(site.instagram).pathname.split("/")[1]}`;
