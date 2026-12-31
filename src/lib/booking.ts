import { z } from "zod";

export const seatings = ["Lakeside", "Indoor"] as const;
export const occasions = ["Birthday", "Anniversary", "Team lunch", "Private booking"] as const;

/** Today's date in India as YYYY-MM-DD, whatever time zone the server runs in. */
export const todayInIndia = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());

export const nowInIndia = () =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" }).format(new Date());

const isRealDate = (s: string) => {
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
};

export const bookingSchema = z
  .object({
    name: z.string().trim().min(2, "Enter your name.").max(80, "Use 80 characters or fewer."),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[\d\s-]+$/, "Enter a phone number using digits.")
      .refine((v) => {
        const n = v.replace(/\D/g, "").length;
        return n >= 10 && n <= 13;
      }, "Enter a 10-digit phone number."),
    date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date.")
      .refine(isRealDate, "Choose a date that exists.")
      .refine((d) => d >= todayInIndia(), "Choose today or a later date."),
    time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Choose a time."),
    guests: z.coerce
      .number({ error: "Enter the number of guests." })
      .int("Enter a whole number.")
      .min(1, "Enter at least 1 guest.")
      .max(200, "For more than 200 guests, please contact us."),
    seating: z.enum(seatings, { error: "Choose lakeside or indoor." }),
    occasion: z.enum(occasions).optional().catch(undefined),
    requests: z.string().trim().max(500, "Use 500 characters or fewer.").default(""),
  })
  .refine((b) => b.date !== todayInIndia() || b.time > nowInIndia(), {
    path: ["time"],
    message: "That time has passed. Choose a later one.",
  });

export type Booking = z.infer<typeof bookingSchema>;
export type Field = keyof Booking;

export type BookingState = {
  status: "idle" | "invalid" | "ready" | "failed";
  errors?: Partial<Record<Field, string>>;
  values?: Partial<Record<Field, string>>;
  summary?: string;
  whatsapp?: string | null;
  emailed?: boolean;
};

export function bookingMessage(b: Booking) {
  const date = new Intl.DateTimeFormat("en-IN", { dateStyle: "full", timeZone: "UTC" }).format(
    new Date(`${b.date}T00:00:00Z`),
  );
  return [
    `Table request for Teera Resto Cafe`,
    `Name: ${b.name}`,
    `Phone: ${b.phone}`,
    `Date: ${date}`,
    `Time: ${b.time}`,
    `Guests: ${b.guests}`,
    `Seating: ${b.seating}`,
    b.occasion && `Occasion: ${b.occasion}`,
    b.requests && `Requests: ${b.requests}`,
  ]
    .filter(Boolean)
    .join("\n");
}
