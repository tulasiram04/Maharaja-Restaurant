import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useState, type MouseEvent } from "react";
import { Plus } from "lucide-react";
import biryani from "@/assets/dish-biryani.jpg";
import dosa from "@/assets/dish-dosa.jpg";
import butter from "@/assets/dish-butter-chicken.jpg";
import dessert from "@/assets/dish-dessert.jpg";
import chai from "@/assets/dish-chai.jpg";
import tandoori from "@/assets/dish-tandoori.jpg";

type Category = "All" | "South Indian" | "North Indian" | "Biryani" | "Desserts" | "Drinks";

const dishes = [
  { name: "Hyderabadi Dum Biryani", price: "₹ 720", category: "Biryani" as const, img: biryani, desc: "Aged basmati, saffron, slow-cooked overnight" },
  { name: "Mysore Masala Dosa", price: "₹ 380", category: "South Indian" as const, img: dosa, desc: "Crisp fermented crepe, coconut chutney" },
  { name: "Murgh Makhani", price: "₹ 640", category: "North Indian" as const, img: butter, desc: "Smoked tomato, fenugreek, fresh cream" },
  { name: "Tandoori Paneer Tikka", price: "₹ 540", category: "North Indian" as const, img: tandoori, desc: "Clay-oven char, mint chutney" },
  { name: "Gulab Jamun & Gold", price: "₹ 320", category: "Desserts" as const, img: dessert, desc: "Cardamom syrup, edible gold leaf" },
  { name: "Royal Masala Chai", price: "₹ 180", category: "Drinks" as const, img: chai, desc: "Hand-pulled, nine spices, copper cup" },
];

const cats: Category[] = ["All", "South Indian", "North Indian", "Biryani", "Desserts", "Drinks"];

function TiltCard({ children }: { children: React.ReactNode }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-50, 50], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(x, [-50, 50], [-8, 8]), { stiffness: 200, damping: 20 });
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left - r.width / 2);
    y.set(e.clientY - r.top - r.height / 2);
  };
  const onLeave = () => { x.set(0); y.set(0); };
  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      className="will-change-transform"
    >
      {children}
    </motion.div>
  );
}

export function Menu() {
  const [active, setActive] = useState<Category>("All");
  const filtered = active === "All" ? dishes : dishes.filter((d) => d.category === active);

  return (
    <section id="menu" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-xs uppercase tracking-[0.4em] text-primary">— The Menu</div>
          <h2 className="mt-4 font-display text-5xl md:text-7xl max-w-3xl">
            Plates of <span className="italic text-gradient-gold">Heritage</span>
          </h2>
        </motion.div>

        {/* filter */}
        <div className="mt-12 flex flex-wrap gap-3">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`relative rounded-full border px-5 py-2 text-xs uppercase tracking-widest transition ${
                active === c
                  ? "border-primary bg-gradient-saffron text-primary-foreground"
                  : "border-border text-muted-foreground hover:text-foreground hover:border-primary/50"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((d, i) => (
            <motion.div
              key={d.name}
              layout
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard>
                <div className="group relative overflow-hidden rounded-2xl glass shadow-elegant">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={d.img}
                      alt={d.name}
                      loading="lazy"
                      width={800}
                      height={1000}
                      className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <div className="text-[10px] uppercase tracking-widest text-primary/80">{d.category}</div>
                        <h3 className="mt-1 font-display text-2xl leading-tight">{d.name}</h3>
                        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{d.desc}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-gradient-gold font-display text-xl">{d.price}</div>
                      </div>
                    </div>
                    <button
                      aria-label={`Add ${d.name}`}
                      className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-primary text-primary-foreground opacity-0 transition-all duration-500 group-hover:opacity-100 hover:scale-110 shadow-glow"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                  <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-primary/0 transition group-hover:ring-primary/30" />
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
