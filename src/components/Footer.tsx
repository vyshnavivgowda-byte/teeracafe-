import Link from "next/link";
import { directions, instagramName, nav, site, telLink, whatsappLink } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  const wa = whatsappLink("Hello Teera Resto Cafe, I have a question.");
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        <Link className="foot-logo" href="/" aria-label="Teera Resto Cafe, home"><Logo /></Link>
        <nav aria-label="Footer">
          <h2>Useful links</h2>
          <ul>{nav.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul>
        </nav>
        <div>
          <h2>Visit</h2>
          <p>{site.address ?? "Address to be added"}</p>
          {site.hours.length ? site.hours.map((h) => <p key={h.days}>{h.days}: {h.time}</p>) : <p>Opening hours to be added</p>}
          <p>{site.parking ?? "Parking details to be added"}</p>
          {directions && <p><a href={directions} target="_blank" rel="noreferrer">Get Directions</a></p>}
        </div>
        <div>
          <h2>Talk to us</h2>
          <p>{telLink ? <a href={telLink}>+{site.phone}</a> : "Phone number to be added"}</p>
          {wa && <p><a href={wa} target="_blank" rel="noreferrer">WhatsApp</a></p>}
          <p>{site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : "Email to be added"}</p>
          {site.instagram && <p><a href={site.instagram} target="_blank" rel="noreferrer">{instagramName}</a></p>}
          {site.facebook && <p><a href={site.facebook} target="_blank" rel="noreferrer">Facebook</a></p>}
          <Link className="btn" href="/#reserve">Reserve a Table</Link>
        </div>
      </div>
      <div className="wrap foot-legal">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <p>FSSAI licence: {site.fssai ?? "number to be added"}</p>
        <p>Developed by <a href="https://rakvih.in" target="_blank" rel="noopener">Rakvih</a></p>
      </div>
    </footer>
  );
}

export function MobileBar() {
  const wa = whatsappLink("Hello Teera Resto Cafe, I have a question.");
  return (
    <nav className="bar" aria-label="Quick actions">
      {telLink ? <a href={telLink}>Call</a> : <Link href="/contact">Call</Link>}
      {wa ? <a href={wa} target="_blank" rel="noreferrer">WhatsApp</a> : <Link href="/contact">WhatsApp</Link>}
      <Link href="/menu">Menu</Link>
    </nav>
  );
}
