const phrases = ["Saffron", "★", "Cardamom", "★", "Rosewater", "★", "Smoke & Spice", "★", "Tandoor", "★", "Nizami Heritage", "★"];

export function Marquee() {
  return (
    <div className="relative border-y border-border/50 bg-background/40 py-6 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap gap-12 font-display text-3xl md:text-5xl text-gradient-gold italic">
        {[...phrases, ...phrases, ...phrases].map((p, i) => (
          <span key={i} className="opacity-90">{p}</span>
        ))}
      </div>
    </div>
  );
}
