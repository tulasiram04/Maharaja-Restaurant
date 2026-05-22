import { motion } from "framer-motion";
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from "lucide-react";
import { SpiceParticles } from "./SpiceParticles";

const socials = [
  { Icon: Instagram, href: "#", label: "Instagram" },
  { Icon: Facebook, href: "#", label: "Facebook" },
  { Icon: Twitter, href: "#", label: "Twitter" },
];

export function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-border/50 bg-card/40">
      <SpiceParticles count={15} />
      <div className="relative mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2"
          >
            <div className="font-display text-4xl text-gradient-gold">Maharaja</div>
            <p className="mt-4 max-w-sm text-muted-foreground">
              A royal Indian fine-dining house — heritage recipes, slow fire, and saffron from the Pampore valley.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="group grid h-11 w-11 place-items-center rounded-full border border-border transition hover:border-primary hover:bg-primary/10"
                >
                  <Icon size={16} className="text-muted-foreground transition group-hover:text-primary group-hover:scale-110" />
                </a>
              ))}
            </div>
          </motion.div>

          <div>
            <div className="text-xs uppercase tracking-widest text-primary">Visit</div>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-2"><MapPin size={14} className="mt-1 shrink-0 text-primary" />12 Banjara Hills, Hyderabad 500034</li>
              <li className="flex gap-2"><Phone size={14} className="mt-1 shrink-0 text-primary" />+91 98480 12345</li>
              <li className="flex gap-2"><Mail size={14} className="mt-1 shrink-0 text-primary" />reserve@maharaja.in</li>
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-widest text-primary">Hours</div>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>Tue–Sun · 12:00 — 15:00</li>
              <li>Tue–Sun · 19:00 — 23:30</li>
              <li>Mondays · Closed</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-8 text-xs text-muted-foreground md:flex-row">
          <div>© {new Date().getFullYear()} Maharaja Fine Dining. Crafted in Hyderabad.</div>
          <div className="flex gap-6"><a href="#" className="hover:text-primary">Privacy</a><a href="#" className="hover:text-primary">Terms</a></div>
        </div>
      </div>
    </footer>
  );
}
