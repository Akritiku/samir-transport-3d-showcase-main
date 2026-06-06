import { motion } from "framer-motion";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import { InstagramIcon as Instagram } from "./InstagramIcon";

export function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      {/* decorative blobs */}
      <div className="pointer-events-none absolute -top-32 -left-20 w-[480px] h-[480px] rounded-full bg-primary/15 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-20 w-[520px] h-[520px] rounded-full bg-secondary/20 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">Get in Touch</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-charcoal">
            Let's get your <span className="text-gradient">materials moving</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Reach out anytime — we operate 24/7 across Maharashtra.
          </p>
        </motion.div>

        <div className="mt-16 grid lg:grid-cols-3 gap-6">
          <ContactCard
            href="mailto:samirkadam3132@gmail.com"
            label="Email"
            value="samirkadam3132@gmail.com"
            sub="Replies within hours"
            delay={0}
            gradient="from-[#fbbf24] via-[#f59e0b] to-[#ea580c]"
            icon={<Mail className="w-7 h-7" />}
          />
          <ContactCard
            href="https://instagram.com/samirkadam17"
            external
            label="Instagram"
            value="@samirkadam17"
            sub="Follow our daily work"
            delay={0.1}
            gradient="from-[#feda75] via-[#fa7e1e] via-[#d62976] to-[#962fbf]"
            icon={<Instagram className="w-7 h-7" />}
          />
          <ContactCard
            label="Address"
            value="AT Sakadi, Tal - Mahad"
            sub="Dist - Raigad, Maharashtra"
            delay={0.2}
            gradient="from-[#34d399] via-[#0ea5e9] to-[#6366f1]"
            icon={<MapPin className="w-7 h-7" />}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 rounded-3xl overflow-hidden shadow-card border border-border h-80"
        >
          <iframe
            title="Samir Transport Location"
            src="https://www.google.com/maps?q=Sakadi+Mahad+Raigad+Maharashtra&output=embed"
            width="100%"
            height="100%"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            style={{ border: 0 }}
          />
        </motion.div>
      </div>
    </section>
  );
}

type CardProps = {
  href?: string;
  external?: boolean;
  label: string;
  value: string;
  sub?: string;
  delay?: number;
  gradient: string;
  icon: React.ReactNode;
};

function ContactCard({ href, external, label, value, sub, delay = 0, gradient, icon }: CardProps) {
  const Tag: any = href ? "a" : "div";
  const linkProps = external ? { target: "_blank", rel: "noreferrer" } : {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      whileHover={{ y: -6 }}
      className="group relative"
    >
      {/* gradient glow shadow */}
      <div
        className={`absolute -inset-0.5 rounded-3xl bg-gradient-to-br ${gradient} opacity-30 blur-xl group-hover:opacity-60 transition-opacity duration-500`}
        aria-hidden
      />
      <Tag
        href={href}
        {...linkProps}
        className="relative block rounded-3xl bg-card/90 backdrop-blur-xl p-7 border border-white/60 shadow-card overflow-hidden h-full"
      >
        {/* subtle inner gradient wash */}
        <div className={`pointer-events-none absolute -top-20 -right-20 w-52 h-52 rounded-full bg-gradient-to-br ${gradient} opacity-20 blur-3xl group-hover:opacity-40 transition-opacity`} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/40 to-transparent" />

        {/* icon "logo" tile */}
        <div className="relative">
          <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${gradient} text-white grid place-items-center shadow-[0_12px_30px_-8px_rgba(0,0,0,0.35)] group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
            <div className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            {icon}
          </div>
          {href && (
            <span className="absolute top-1 right-1 w-9 h-9 rounded-full bg-white/80 border border-border grid place-items-center text-charcoal/70 group-hover:bg-[var(--gradient-primary)] group-hover:text-primary-foreground group-hover:rotate-45 transition-all">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          )}
        </div>

        <div className="relative mt-6">
          <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-[0.18em]">{label}</div>
          <div className="mt-1.5 font-display font-extrabold text-charcoal text-lg break-all leading-snug">
            {value}
          </div>
          {sub && <div className="mt-1 text-sm text-muted-foreground">{sub}</div>}
        </div>

        {/* bottom accent bar */}
        <div className={`absolute left-0 right-0 bottom-0 h-1 bg-gradient-to-r ${gradient} opacity-70`} />
      </Tag>
    </motion.div>
  );
}
