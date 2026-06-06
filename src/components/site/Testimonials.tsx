import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const items = [
  {
    name: "Rajesh Patil",
    role: "Civil Contractor, Mahad",
    text: "Samir Transport has been our go-to supplier for over 3 years. Their 24/7 service has saved us during critical project deadlines. Highly reliable!",
  },
  {
    name: "Anil Deshmukh",
    role: "Builder, Pune",
    text: "Quality of metal and sand is always consistent. Delivery is never late and the team is very professional. Best in Raigad region.",
  },
  {
    name: "Sandeep Joshi",
    role: "Developer, Mumbai",
    text: "We've sourced thousands of brass of materials from them. Honest pricing, premium quality, and excellent coordination from the team.",
  },
  {
    name: "Vikas More",
    role: "Site Engineer",
    text: "The soil shifting service is exceptional. They handle complex site logistics with ease. Truly a one-stop building materials partner.",
  },
  {
    name: "Mahesh Kulkarni",
    role: "Architect, Alibaug",
    text: "From red soil for landscaping to crushed metal — every order has been perfect. Strongly recommend Samir Transport.",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-24 md:py-32 bg-surface overflow-hidden">
      <div className="mx-auto max-w-7xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">Testimonials</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-charcoal">
            Loved by <span className="text-gradient">Builders & Contractors</span>
          </h2>
        </motion.div>

        <div className="mt-16 columns-1 md:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
          {items.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="break-inside-avoid mb-6 glass rounded-3xl p-6 shadow-soft hover:shadow-glow transition-all"
            >
              <Quote className="w-8 h-8 text-primary/40" />
              <p className="mt-3 text-charcoal/90 leading-relaxed">{t.text}</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-[var(--gradient-primary)] grid place-items-center text-primary-foreground font-bold shadow-glow">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="font-display font-bold text-charcoal text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 fill-secondary text-secondary" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
