import { useMemo } from "react";
import { motion } from "framer-motion";

interface Props { count?: number; className?: string }

export function SpiceParticles({ count = 30, className = "" }: Props) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        size: 2 + Math.random() * 5,
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 6,
        duration: 8 + Math.random() * 10,
        hue: 30 + Math.random() * 40,
      })),
    [count],
  );
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            background: `oklch(0.8 0.18 ${p.hue})`,
            boxShadow: `0 0 ${p.size * 4}px oklch(0.78 0.18 ${p.hue} / 0.8)`,
          }}
          animate={{
            y: [0, -80, 0],
            x: [0, 30, 0],
            opacity: [0, 1, 0],
            scale: [0.5, 1.2, 0.5],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
