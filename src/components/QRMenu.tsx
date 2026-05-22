import { motion } from "framer-motion";
import { Smartphone, QrCode } from "lucide-react";

export function QRMenu() {
  return (
    <section className="relative py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 md:grid-cols-2">
        <div>
          <div className="text-xs uppercase tracking-[0.4em] text-primary">— Tableside Ordering</div>
          <h2 className="mt-4 font-display text-5xl md:text-6xl">
            Scan. Savor. <span className="italic text-gradient-gold">Repeat.</span>
          </h2>
          <p className="mt-6 max-w-md text-muted-foreground">
            Each table carries a hand-engraved brass QR. Browse the full menu, order tasting flights,
            and call our sommelier — all without lifting a finger.
          </p>
        </div>

        <div className="relative grid place-items-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 m-auto h-[460px] w-[460px] rounded-full border border-dashed border-primary/30"
          />
          <div className="absolute inset-0 m-auto h-[360px] w-[360px] rounded-full bg-gradient-saffron opacity-20 blur-3xl animate-pulse-glow" />

          <motion.div
            whileHover={{ scale: 1.05, rotate: 2 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="relative glass-strong rounded-3xl p-8 shadow-glow"
          >
            <div className="relative grid h-56 w-56 place-items-center rounded-2xl bg-foreground p-4">
              <QrCode size={180} className="text-background" strokeWidth={1.2} />
            </div>
            <div className="mt-5 flex items-center gap-2 text-xs uppercase tracking-widest text-primary">
              <Smartphone size={14} /> Order from your seat
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
