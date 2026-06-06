import { Mail, MapPin } from "lucide-react";
import { InstagramIcon as Instagram } from "./InstagramIcon";

export function Footer() {
  return (
    <footer className="relative bg-charcoal text-white/80 pt-20 pb-8">
      <div className="mx-auto max-w-7xl px-4 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="grid place-items-center w-11 h-11 rounded-xl bg-[var(--gradient-primary)] text-primary-foreground font-bold shadow-glow">ST</span>
            <div>
              <div className="font-display font-bold text-white text-lg">Samir Transport</div>
              <div className="text-xs text-white/60">Building Material Supplier · 24/7</div>
            </div>
          </div>
          <p className="mt-5 text-sm text-white/70 max-w-md leading-relaxed">
            Trusted supplier of construction and building materials across Maharashtra. Operating 24/7 with a commitment to quality, speed, and reliability.
          </p>
        </div>

        <div>
          <h4 className="font-display font-bold text-white mb-4">Services</h4>
          <ul className="space-y-2 text-sm">
            {["Metal Supply", "Sand Supply", "Grit Supply", "Rubble Supply", "Morum Supply", "Red Soil", "Soil Shifting"].map((s) => (
              <li key={s}><a href="#services" className="hover:text-primary transition-colors">{s}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-white mb-4">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2"><Mail className="w-4 h-4 mt-0.5 text-primary shrink-0" /><a href="mailto:samirkadam3132@gmail.com" className="break-all hover:text-primary">samirkadam3132@gmail.com</a></li>
            <li className="flex items-start gap-2"><Instagram className="w-4 h-4 mt-0.5 text-primary shrink-0" /><a href="https://instagram.com/samirkadam17" target="_blank" rel="noreferrer" className="hover:text-primary">@samirkadam17</a></li>
            <li className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0" /><span>AT Sakadi, Tal - Mahad, Dist - Raigad, Maharashtra, India</span></li>
          </ul>
        </div>
      </div>

      <div className="mt-14 border-t border-white/10 pt-6">
        <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Samir Transport. All rights reserved.</p>
          <p>Crafted with care — Raigad, Maharashtra</p>
        </div>
      </div>
    </footer>
  );
}
