import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import biryani from "@/assets/dish-biryani.jpg";
import tandoori from "@/assets/dish-tandoori.jpg";

const items = [
  { src: g1, span: "row-span-2", alt: "Interior" },
  { src: g2, span: "", alt: "Spices" },
  { src: biryani, span: "", alt: "Biryani" },
  { src: g3, span: "row-span-2", alt: "Tandoor flames" },
  { src: g4, span: "", alt: "Thali" },
  { src: tandoori, span: "", alt: "Paneer tikka" },
];

export function Gallery() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="gallery" ref={ref} className="relative py-32">
      <motion.div style={{ y }} className="mx-auto max-w-7xl px-6">
        <div className="text-xs uppercase tracking-[0.4em] text-primary">— Gallery</div>
        <h2 className="mt-4 font-display text-5xl md:text-7xl max-w-3xl">
          A feast for <span className="italic text-gradient-gold">the eyes</span>
        </h2>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 auto-rows-[200px] gap-4">
          {items.map((it, i) => (
            <motion.button
              key={i}
              onClick={() => setOpen(it.src)}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative overflow-hidden rounded-2xl ${it.span} cursor-pointer`}
            >
              <img src={it.src} alt={it.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
              <div className="absolute inset-0 ring-1 ring-inset ring-primary/0 transition group-hover:ring-primary/40" />
            </motion.button>
          ))}
        </div>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[80] grid place-items-center glass-strong p-6"
          >
            <motion.img
              key={open}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={open}
              alt=""
              className="max-h-[85vh] max-w-[90vw] rounded-2xl shadow-elegant"
            />
            <button className="absolute right-6 top-6 text-foreground" aria-label="Close">
              <X size={28} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
