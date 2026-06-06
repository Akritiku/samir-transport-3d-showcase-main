import { motion } from "framer-motion";
import { Boxes, Mountain, Layers, Hammer, Leaf, TreePine, MoveRight, Truck } from "lucide-react";
import imgMetal from "@/assets/svc-metal.jpg";
import imgGrit from "@/assets/svc-grit.jpg";
import imgSand from "@/assets/svc-sand.jpg";
import imgRubble from "@/assets/svc-rubble.jpg";
import imgMorum from "@/assets/svc-morum.jpg";
import imgRedSoil from "@/assets/svc-redsoil.jpg";
import imgShifting from "@/assets/svc-shifting.jpg";
import imgTransport from "@/assets/svc-transport.jpg";

const services = [
  { icon: Boxes, image: imgMetal, title: "Metal Supply", desc: "Premium grade crushed metal aggregates for all construction needs.", tags: ["10 MM", "20 MM", "30 MM", "40 MM"] },
  { icon: Mountain, image: imgGrit, title: "Grit Supply", desc: "High quality grit for concrete, plaster and surface finishing.", tags: ["Fine grade", "Coarse grade"] },
  { icon: Layers, image: imgSand, title: "Sand Supply", desc: "Multiple sand varieties for every construction application.", tags: ["Crush Sand", "River Sand", "Sea Sand"] },
  { icon: Hammer, image: imgRubble, title: "Rubble Supply", desc: "Strong foundation rubble for filling, leveling and base work.", tags: ["Foundation", "Filling"] },
  { icon: TreePine, image: imgMorum, title: "Morum Supply", desc: "Quality morum for road work, leveling and ground preparation.", tags: ["Road work", "Leveling"] },
  { icon: Leaf, image: imgRedSoil, title: "Red Soil", desc: "Premium red soil ideal for gardens, lawns and landscaping.", tags: ["Gardens", "Landscaping"] },
  { icon: MoveRight, image: imgShifting, title: "Soil Shifting", desc: "Efficient soil transport from one construction site to another.", tags: ["Site to site", "Safe transit"] },
  { icon: Truck, image: imgTransport, title: "Logistics & Transport", desc: "Owned fleet, on-demand delivery anywhere across Maharashtra.", tags: ["24/7", "Statewide"] },
];

export function Services() {
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">What We Offer</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-charcoal">
            Complete <span className="text-gradient">Building Material</span> Solutions
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            From foundations to finishing — every material your project needs, delivered on time.
          </p>
        </motion.div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              whileHover={{ y: -8 }}
              className="group relative rounded-3xl bg-card shadow-soft hover:shadow-glow transition-all border border-border overflow-hidden flex flex-col"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={s.image}
                  alt={s.title}
                  loading="lazy"
                  width={768}
                  height={576}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent" />
                <div className="absolute top-3 left-3 w-11 h-11 rounded-2xl bg-[var(--gradient-primary)] grid place-items-center text-primary-foreground shadow-glow">
                  <s.icon className="w-5 h-5" />
                </div>
                <h3 className="absolute bottom-3 left-3 right-3 font-display text-xl font-bold text-white drop-shadow">
                  {s.title}
                </h3>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-accent text-charcoal/80 border border-border">
                      {t}
                    </span>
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
