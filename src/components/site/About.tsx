import { motion } from "framer-motion";
import { MapPin, Clock4, Users, Award } from "lucide-react";

const stats = [
  { icon: Clock4, label: "24/7", sub: "Always Available" },
  { icon: MapPin, label: "Maharashtra", sub: "Service Area" },
  { icon: Users, label: "500+", sub: "Happy Clients" },
  { icon: Award, label: "Years", sub: "Of Experience" },
];

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 bg-surface">
      <div className="mx-auto max-w-7xl px-4 grid lg:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">About Us</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-charcoal leading-tight">
            About <span className="text-gradient">Samir Transport</span>
          </h2>
          <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
            Samir Transport is a trusted supplier of construction and building materials based in Raigad, Maharashtra. We provide high-quality materials for residential, commercial, and infrastructure projects. With years of experience in transportation and logistics, we ensure timely delivery, reliable service, and customer satisfaction.
          </p>
          <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
            We operate 24 hours a day, 7 days a week — helping contractors, builders, developers, and individual customers get the materials they need when they need them.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-5">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-3xl p-6 shadow-soft hover:shadow-glow transition-all hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-2xl bg-[var(--gradient-primary)] grid place-items-center text-primary-foreground shadow-glow">
                <s.icon className="w-5 h-5" />
              </div>
              <div className="mt-4 font-display text-2xl font-extrabold text-charcoal">{s.label}</div>
              <div className="text-sm text-muted-foreground">{s.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
