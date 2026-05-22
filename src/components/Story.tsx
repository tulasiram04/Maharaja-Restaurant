import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

const lines = [
  "In 1947,",
  "a single copper pot",
  "carried recipes",
  "from the Nizam's kitchens",
  "into a corner of Hyderabad.",
  "Seventy-five winters later,",
  "the flame still hums.",
];

function Line({ progress, index, total, text }: { progress: MotionValue<number>; index: number; total: number; text: string }) {
  const start = index / total;
  const end = (index + 1) / total;
  const opacity = useTransform(progress, [start * 0.9, end], [0.15, 1]);
  const x = useTransform(progress, [start * 0.9, end], [index % 2 === 0 ? -40 : 40, 0]);
  return (
    <motion.div style={{ opacity, x }} className={index === 3 ? "text-gradient-gold italic" : ""}>
      {text}
    </motion.div>
  );
}

export function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  return (
    <section id="story" ref={ref} className="relative py-40">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-xs uppercase tracking-[0.4em] text-primary mb-6">— Our Story</div>
        <div className="space-y-2 font-display text-4xl md:text-6xl leading-tight">
          {lines.map((line, i) => (
            <Line key={i} progress={scrollYProgress} index={i} total={lines.length} text={line} />
          ))}
        </div>
      </div>
    </section>
  );
}
