import Link from "next/link";

export default function NotFound() {
  return (
    <section className="inner lost">
      <div className="wrap">
        <h1>This page has drifted off</h1>
        <p className="it">The link may be old or mistyped.</p>
        <Link className="btn" href="/">Back to the shore</Link>
      </div>
    </section>
  );
}
