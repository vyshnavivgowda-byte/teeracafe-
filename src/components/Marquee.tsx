import { Logo } from "./Logo";

const words = ["Lakeside tables", "Filter coffee", "Loaded pizza", "Lantern evenings", "Birthdays", "Biryani", "Slow mornings", "Board games"];

/** Decorative moving band. It rests on hover and for reduced motion. */
export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      {[0, 1].map((n) => (
        <div key={n}>{words.map((w) => <span key={w}>{w}<Logo kind="mark" /></span>)}</div>
      ))}
    </div>
  );
}
