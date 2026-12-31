# Teera Resto Cafe website

Next.js 16 (App Router), React 19, TypeScript.

    npm install
    npm run dev      # http://localhost:3001
    npm run build && npm start

## What to edit

| To change | File |
| --- | --- |
| Address, phone, WhatsApp, email, timings, social, parking, FSSAI | `src/lib/site.ts` |
| Times offered in the booking form (`bookingTimes`) | `src/lib/site.ts` |
| Dishes and prices (then set `menuIsSample` to `false` in `site.ts`) | `src/lib/menu.ts` |
| Gallery photos and clips | `src/lib/gallery.ts` and `public/media` |
| Logo shapes and colours | `public/brand.svg` and `src/components/Logo.tsx` |
| Colours and layout | `src/app/globals.css` |
| Site address, booking emails | `.env.local` (copy `.env.example`) |

Bookings need the WhatsApp number in `site.ts`, the email settings in `.env.local`, or both.
Until then the form tells guests that online booking is unavailable.

## Menu photos

Dishes show an icon until they have a photo. Put a square image in `public/media`
and add `photo: "/media/name.jpg"` to the dish in `src/lib/menu.ts`.
Specials live in `src/components/Specials.tsx`, events in `src/components/EventShow.tsx`.
# teeracafe-
# teeracafe-
