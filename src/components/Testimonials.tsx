import { Star } from "lucide-react";

const reviews = [
  { name: "Aarav Kapoor", role: "Food Critic, The Hindu", text: "The dum biryani is an heirloom on a plate. Every grain holds seven decades of memory." },
  { name: "Priya Menon", role: "Travel + Leisure", text: "Maharaja is the rare restaurant that makes you whisper. The lighting, the spice, the silence between courses." },
  { name: "James Whitfield", role: "Michelin Inspector", text: "Plating that belongs on a museum wall. Flavors that belong to your grandmother's kitchen." },
  { name: "Sana Qureshi", role: "Vogue India", text: "Walked in for dinner, left with a religion. The saffron kunafa changed my year." },
  { name: "Ravi Subramaniam", role: "Diner since 1982", text: "Forty years and the chai still tastes the same. That, in itself, is a kind of magic." },
];

export function Testimonials() {
  const row = [...reviews, ...reviews];
  return (
    <section id="reviews" className="relative overflow-hidden py-32">
      <div className="mx-auto max-w-7xl px-6 mb-12">
        <div className="text-xs uppercase tracking-[0.4em] text-primary">— Words from our guests</div>
        <h2 className="mt-4 font-display text-5xl md:text-7xl max-w-3xl">
          Whispered between <span className="italic text-gradient-gold">courses</span>
        </h2>
      </div>

      <div className="relative">
        <div className="absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-background to-transparent" />
        <div className="absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-background to-transparent" />
        <div className="flex animate-marquee gap-6 px-6 [animation-duration:60s]">
          {row.map((r, i) => (
            <div key={i} className="w-[380px] shrink-0 glass rounded-2xl p-7 shadow-elegant">
              <div className="flex gap-1 text-primary">
                {Array.from({ length: 5 }).map((_, j) => <Star key={j} size={14} fill="currentColor" />)}
              </div>
              <p className="mt-5 font-display text-xl leading-snug">"{r.text}"</p>
              <div className="mt-6 text-sm">
                <div className="text-foreground">{r.name}</div>
                <div className="text-muted-foreground text-xs mt-0.5">{r.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
