import { motion } from "framer-motion";
import { ArrowRight, Clock, Truck, ShieldCheck } from "lucide-react";
import truck from "@/assets/hero-truck.png";
import metal from "@/assets/material-metal.png";
import sand from "@/assets/material-sand.png";
import soil from "@/assets/material-soil.png";

export function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-hero">
      {/* decorative blobs */}
      <div className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full bg-primary/20 blur-[120px] animate-pulse-glow" />
      <div className="absolute -bottom-40 -left-20 w-[500px] h-[500px] rounded-full bg-secondary/30 blur-[120px] animate-pulse-glow" />

      <div className="relative mx-auto max-w-7xl px-4 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-semibold text-charcoal shadow-soft"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Trusted across Maharashtra · Open 24/7
          </motion.span>

          <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.05] text-charcoal">
            Reliable Building Material <span className="text-gradient">Supply & Transport</span> — Available 24/7
          </h1>

          <p className="mt-6 text-lg text-muted-foreground max-w-xl">
            Supplying quality construction materials and transportation services across Maharashtra with trust, speed, and reliability.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#services"
              className="group inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-[var(--gradient-primary)] text-primary-foreground font-semibold shadow-glow hover:scale-[1.03] transition-transform"
            >
              Explore Services
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl glass text-charcoal font-semibold shadow-soft hover:bg-white transition-colors"
            >
              Contact Us
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
            {[
              { icon: Clock, label: "24/7", sub: "Service" },
              { icon: Truck, label: "Fleet", sub: "Owned" },
              { icon: ShieldCheck, label: "Trusted", sub: "Since Years" },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="glass rounded-2xl p-4 shadow-soft"
              >
                <s.icon className="w-5 h-5 text-primary" />
                <div className="mt-2 font-display font-bold text-charcoal">{s.label}</div>
                <div className="text-xs text-muted-foreground">{s.sub}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right: 3D truck composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative h-[420px] sm:h-[520px] lg:h-[600px]"
        >
          <div className="absolute inset-0 grid place-items-center">
            <div className="absolute w-[80%] h-[80%] rounded-full bg-[var(--gradient-primary)] opacity-25 blur-3xl animate-pulse-glow" />
            <motion.img
              src={truck}
              alt="3D dump truck loaded with construction materials"
              width={1536}
              height={1152}
              className="relative z-10 w-full h-auto animate-float drop-shadow-2xl"
            />
          </div>

          {/* Floating material chips */}
          <motion.div
            className="absolute top-8 left-0 z-20 glass rounded-2xl p-3 shadow-card flex items-center gap-3 animate-float-slow"
          >
            <img src={metal} alt="" className="w-14 h-14 object-contain" />
            <div>
              <div className="text-xs text-muted-foreground">Metal</div>
              <div className="font-display font-bold text-charcoal text-sm">10–40 MM</div>
            </div>
          </motion.div>

          <motion.div
            className="absolute bottom-12 left-6 z-20 glass rounded-2xl p-3 shadow-card flex items-center gap-3 animate-float"
            style={{ animationDelay: "1.5s" }}
          >
            <img src={sand} alt="" className="w-14 h-14 object-contain" />
            <div>
              <div className="text-xs text-muted-foreground">Sand</div>
              <div className="font-display font-bold text-charcoal text-sm">River · Crush · Sea</div>
            </div>
          </motion.div>

          <motion.div
            className="absolute top-1/3 right-0 z-20 glass rounded-2xl p-3 shadow-card flex items-center gap-3 animate-float-slow"
            style={{ animationDelay: "0.8s" }}
          >
            <img src={soil} alt="" className="w-14 h-14 object-contain" />
            <div>
              <div className="text-xs text-muted-foreground">Red Soil</div>
              <div className="font-display font-bold text-charcoal text-sm">Garden Ready</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
