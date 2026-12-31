export function Title({ label, children, as: H = "h2" }: { label: string; children: string; as?: "h1" | "h2" }) {
  return (
    <div className="title">
      <p>{label}</p>
      <H>{children}</H>
    </div>
  );
}
