import { motion } from "framer-motion";
import { Clock, Zap, ShieldCheck, Gem, Wallet, Users, Truck, Smile } from "lucide-react";
import whyImg from "@/assets/why-fleet.jpg";

const features = [
  { icon: Clock, title: "24/7 Availability", desc: "Always open — day, night, weekends and holidays." },
  { icon: Zap, title: "Fast Delivery", desc: "Quick dispatch with reliable on-time arrival." },
  { icon: ShieldCheck, title: "Trusted Service", desc: "Years of trust earned across Maharashtra." },
  { icon: Gem, title: "Quality Materials", desc: "Premium grade materials, every single load." },
  { icon: Wallet, title: "Affordable Pricing", desc: "Honest, transparent and competitive rates." },
  { icon: Users, title: "Experienced Team", desc: "Skilled drivers and dedicated coordinators." },
  { icon: Truck, title: "Reliable Transport", desc: "Owned fleet ensures consistent service." },
  { icon: Smile, title: "Customer Satisfaction", desc: "Your project's success is our priority." },
];

export function WhyUs() {
  return (
    <section id="why" className="relative py-24 md:py-32 bg-surface">
      <div className="mx-auto max-w-7xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">Why Choose Us</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-charcoal">
            Built on <span className="text-gradient">Trust & Reliability</span>
          </h2>
        </motion.div>

        <div className="mt-16 grid lg:grid-cols-12 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-card border border-border">
              <img
                src={whyImg}
                alt="Samir Transport fleet of dump trucks at sunrise"
                loading="lazy"
                width={1024}
                height={1280}
                className="w-full h-[480px] lg:h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="text-xs font-semibold uppercase tracking-widest text-secondary">Our Fleet</div>
                <div className="mt-2 font-display text-2xl font-extrabold">Owned trucks · Statewide reach</div>
                <div className="mt-1 text-sm text-white/80">Dispatched 24/7 across Maharashtra</div>
              </div>
            </div>
            <div className="hidden lg:block absolute -bottom-6 -right-6 w-32 h-32 rounded-3xl bg-[var(--gradient-primary)] opacity-30 blur-3xl" />
          </motion.div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
                whileHover={{ y: -6 }}
                className="glass rounded-3xl p-6 shadow-soft hover:shadow-glow transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-[var(--gradient-primary)] grid place-items-center text-primary-foreground shadow-glow">
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="mt-4 font-display font-bold text-charcoal">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
