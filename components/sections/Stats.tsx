"use client";

import { motion } from "framer-motion";
import { ShoppingBag, Award, Layers, Hand } from "lucide-react";
import AnimatedCounter from "@/components/common/AnimatedCounter";
import { stats } from "@/lib/data";

const iconMap: Record<string, React.ReactNode> = {
  ShoppingBag: <ShoppingBag className="w-6 h-6 text-gold" />,
  Award: <Award className="w-6 h-6 text-gold" />,
  Layers: <Layers className="w-6 h-6 text-gold" />,
  Hand: <Hand className="w-6 h-6 text-gold" />,
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: "easeOut" as const },
  }),
};

export default function Stats() {
  return (
    <section
      className="bg-charcoal py-12 md:py-16"
      aria-label="Chiffres cles AMARA Bags"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.id}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              className="flex flex-col items-center gap-3 py-8 px-4 relative"
              aria-label={`${stat.value}${stat.suffix} ${stat.label}`}
            >
              {/* Vertical separator (not on last item) */}
              {i < stats.length - 1 && (
                <div className="absolute right-0 top-1/4 bottom-1/4 w-px bg-gold/20 hidden lg:block" />
              )}

              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gold/10 border border-gold/20">
                {iconMap[stat.icon]}
              </div>

              <div className="text-center">
                <p className="font-display text-3xl sm:text-4xl lg:text-5xl text-gold leading-none">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-warm-gray text-xs sm:text-sm mt-1.5 tracking-wide">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
