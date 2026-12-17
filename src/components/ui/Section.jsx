// A full-width band with its own tone: "light" (white), "gray" (#f5f5f7) or
// "dark" (black). Children read their colours from the tone's CSS variables.
export default function Section({ tone = "light", id, className = "", children }) {
  return (
    <section id={id} className={`tone-${tone} bg-bg text-ink ${className}`}>
      {children}
    </section>
  );
}
