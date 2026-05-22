import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import chef from "@/assets/chef-special.jpg";
import { SpiceParticles } from "./SpiceParticles";

export function ChefSpecial() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-3, 3]);
  const textY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section id="chef" ref={ref} className="relative overflow-hidden py-32">
      <div className="absolute inset-0 bg-radial-glow opacity-50" />
      <SpiceParticles count={20} />
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 md:grid-cols-2">
        <motion.div style={{ y, rotate }} className="relative">
          <div className="absolute -inset-8 rounded-3xl bg-gradient-saffron opacity-30 blur-3xl" />
          <div className="relative overflow-hidden rounded-3xl border border-border shadow-elegant">
            <img src={chef} alt="Chef plating dish" loading="lazy" width={1080} height={1600} className="h-[640px] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 glass rounded-2xl p-5">
              <div className="text-[10px] uppercase tracking-widest text-primary">Chef's Signature</div>
              <div className="font-display text-2xl mt-1">Saffron Kunafa Reimagined</div>
            </div>
          </div>
        </motion.div>

        <motion.div style={{ y: textY }}>
          <div className="text-xs uppercase tracking-[0.4em] text-primary">— Behind the Pass</div>
          <h2 className="mt-4 font-display text-5xl md:text-6xl leading-[1]">
            Where every <span className="italic text-gradient-gold">flame</span> tells a story
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Chef Arjun Iyer leads our pass with three decades of devotion — sourcing rare Kashmiri saffron,
            stone-grinding masalas at sunrise, and resting biryanis for twelve quiet hours before service.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {[
              { k: "75", v: "Years" },
              { k: "18", v: "Chefs" },
              { k: "47", v: "Spices" },
            ].map((s) => (
              <motion.div
                key={s.v}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="glass rounded-2xl p-5 text-center"
              >
                <div className="font-display text-4xl text-gradient-gold">{s.k}</div>
                <div className="mt-1 text-[10px] uppercase tracking-widest text-muted-foreground">{s.v}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
