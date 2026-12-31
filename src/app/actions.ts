"use server";

import { bookingMessage, bookingSchema, type BookingState, type Field } from "@/lib/booking";
import { whatsappLink } from "@/lib/site";

async function sendEmail(text: string) {
  const { RESEND_API_KEY: key, BOOKING_EMAIL_TO: to, BOOKING_EMAIL_FROM: from } = process.env;
  if (!key || !to || !from) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to, subject: "New table request", text }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("Booking email rejected with status", res.status);
    return res.ok;
  } catch (error) {
    console.error("Booking email failed", error);
    return false;
  }
}

export async function requestTable(_: BookingState, form: FormData): Promise<BookingState> {
  const values = Object.fromEntries(
    [...form.entries()].filter((e): e is [string, string] => typeof e[1] === "string" && !e[0].startsWith("$")),
  ) as Partial<Record<Field | "website", string>>;

  // Hidden field that people never see; only bots fill it in.
  if (values.website) return { status: "failed" };

  const parsed = bookingSchema.safeParse(values);
  if (!parsed.success) {
    const errors: BookingState["errors"] = {};
    for (const issue of parsed.error.issues) errors[issue.path[0] as Field] ??= issue.message;
    return { status: "invalid", errors, values };
  }

  const summary = bookingMessage(parsed.data);
  const emailed = await sendEmail(summary);
  const whatsapp = whatsappLink(summary);
  // Never tell a guest their request is on its way when nothing can carry it.
  if (!emailed && !whatsapp) return { status: "failed", values, summary };
  return { status: "ready", summary, whatsapp, emailed };
}
