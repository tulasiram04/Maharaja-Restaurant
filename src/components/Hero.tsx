import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ChevronDown } from "lucide-react";
import heroDish from "@/assets/hero-dish.jpg";
import { SpiceParticles } from "./SpiceParticles";
import { Mandala } from "./Mandala";

const word = "A Royal Feast Awaits";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} id="top" className="relative min-h-screen overflow-hidden">
      <motion.div style={{ scale, y }} className="absolute inset-0">
        <img
          src={heroDish}
          alt="Saffron biryani with rose petals"
          className="h-full w-full object-cover"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/40 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background/60" />
      </motion.div>

      <SpiceParticles count={50} />
      <Mandala className="absolute -right-40 top-1/4 opacity-20" size={800} />

      <motion.div style={{ opacity }} className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-start justify-center px-6 pt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4, duration: 0.8 }}
          className="flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-primary"
        >
          <span className="h-px w-12 bg-primary" />
          Since 1947 · Hyderabad
        </motion.div>

        <h1 className="mt-8 font-display text-[3.5rem] leading-[0.95] sm:text-7xl md:text-[8rem] max-w-5xl">
          {word.split(" ").map((w, i) => (
            <span key={i} className="mr-4 inline-block overflow-hidden align-top">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.2, delay: 2.5 + i * 0.12, ease: [0.76, 0, 0.24, 1] }}
                className={`inline-block ${i === 1 ? "text-gradient-gold italic font-light" : ""}`}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.4, duration: 1 }}
          className="mt-8 max-w-xl text-lg text-muted-foreground"
        >
          Seventy-five years of recipes carried from the kitchens of Nizami palaces — reimagined for the modern table.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.6, duration: 0.8 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <a
            href="#book"
            className="group relative overflow-hidden rounded-full bg-gradient-saffron px-8 py-4 text-sm uppercase tracking-widest text-primary-foreground shadow-glow transition hover:scale-[1.02]"
          >
            <span className="relative z-10">Reserve a Table</span>
          </a>
          <a
            href="#menu"
            className="group relative rounded-full border border-border px-8 py-4 text-sm uppercase tracking-widest text-foreground transition hover:border-primary hover:text-primary"
          >
            Explore the Menu
          </a>
        </motion.div>
      </motion.div>

      {/* scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground"
      >
        Scroll
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <ChevronDown size={18} className="text-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
}
