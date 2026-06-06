import { motion } from "framer-motion";
import { PhoneCall, ClipboardList, FileText, Truck } from "lucide-react";

const steps = [
  { icon: PhoneCall, title: "Contact Us", desc: "Reach out via call, email, or our inquiry form." },
  { icon: ClipboardList, title: "Share Requirements", desc: "Tell us the material, quantity, and site address." },
  { icon: FileText, title: "Receive Quotation", desc: "Get a transparent, competitive quote — fast." },
  { icon: Truck, title: "Quick Delivery", desc: "We dispatch and deliver to your site on time." },
];

export function Process() {
  return (
    <section id="process" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">How It Works</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-charcoal">
            A simple, <span className="text-gradient">four-step</span> process
          </h2>
        </motion.div>

        <div className="mt-20 relative">
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-1 bg-gradient-to-r from-primary/30 via-secondary/40 to-primary/30 rounded-full" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative text-center"
              >
                <div className="relative mx-auto w-24 h-24 rounded-3xl bg-card shadow-card grid place-items-center border border-border z-10">
                  <s.icon className="w-9 h-9 text-primary" />
                  <span className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-[var(--gradient-primary)] text-primary-foreground font-bold grid place-items-center shadow-glow text-sm">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-lg font-bold text-charcoal">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground max-w-[220px] mx-auto">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
