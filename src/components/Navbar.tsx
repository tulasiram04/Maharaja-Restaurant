import { motion, useScroll, useTransform } from "framer-motion";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#menu", label: "Menu" },
  { href: "#chef", label: "Chef" },
  { href: "#gallery", label: "Gallery" },
  { href: "#story", label: "Story" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const bg = useTransform(scrollY, [0, 200], ["oklch(0.16 0.02 40 / 0)", "oklch(0.14 0.02 40 / 0.7)"]);
  const padding = useTransform(scrollY, [0, 200], ["1.25rem", "0.75rem"]);
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.header
        style={{ background: bg, paddingTop: padding, paddingBottom: padding }}
        className="fixed inset-x-0 top-0 z-50 backdrop-blur-xl border-b border-border/50"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <a href="#top" className="group flex items-center gap-2">
            <span className="font-display text-2xl text-gradient-gold tracking-wide">Maharaja</span>
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative text-sm tracking-wide text-foreground/80 transition hover:text-primary"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-500 group-hover:w-full" />
              </a>
            ))}
          </nav>
          <a
            href="#book"
            className="hidden md:inline-flex relative overflow-hidden rounded-full border border-primary/40 px-5 py-2 text-sm uppercase tracking-widest text-primary hover:text-primary-foreground transition group"
          >
            <span className="relative z-10">Reserve</span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-saffron transition-transform duration-500 group-hover:translate-x-0" />
          </a>
          <button onClick={() => setOpen(true)} className="md:hidden text-foreground" aria-label="Open menu">
            <Menu size={26} />
          </button>
        </div>
      </motion.header>

      {/* mobile */}
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] glass-strong flex flex-col items-center justify-center gap-8"
        >
          <button onClick={() => setOpen(false)} className="absolute right-6 top-6 text-foreground" aria-label="Close menu">
            <X size={28} />
          </button>
          {links.map((l, i) => (
            <motion.a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="font-display text-4xl text-gradient-gold"
            >
              {l.label}
            </motion.a>
          ))}
        </motion.div>
      )}
    </>
  );
}
