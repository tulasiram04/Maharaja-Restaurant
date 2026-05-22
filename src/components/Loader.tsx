import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Mandala } from "./Mandala";
import { SpiceParticles } from "./SpiceParticles";

export function Loader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 2200);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
          exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
        >
          <SpiceParticles count={40} />
          <div className="absolute inset-0 bg-radial-glow opacity-60" />
          <Mandala className="absolute opacity-40" size={700} />
          <div className="relative text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="text-xs uppercase tracking-[0.5em] text-primary/70"
            >
              Est. Royal Heritage
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, letterSpacing: "0.4em" }}
              animate={{ opacity: 1, letterSpacing: "0.05em" }}
              transition={{ duration: 1.6, ease: "easeOut", delay: 0.2 }}
              className="font-display mt-4 text-6xl md:text-8xl text-gradient-gold"
            >
              Maharaja
            </motion.h1>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.8, ease: [0.76, 0, 0.24, 1], delay: 0.6 }}
              className="mx-auto mt-6 h-px w-48 origin-left bg-gradient-to-r from-transparent via-primary to-transparent"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="mt-6 text-sm tracking-widest text-muted-foreground"
            >
              Curating an experience…
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
