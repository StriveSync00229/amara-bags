"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Scissors, Ruler, Wrench, Sparkles, Clock } from "lucide-react";
import SectionTitle from "@/components/common/SectionTitle";
import { savoirFaireSteps } from "@/lib/data";

const iconMap: Record<string, React.ReactNode> = {
  Scissors: <Scissors className="w-6 h-6 text-gold" />,
  Ruler: <Ruler className="w-6 h-6 text-gold" />,
  Wrench: <Wrench className="w-6 h-6 text-gold" />,
  Sparkles: <Sparkles className="w-6 h-6 text-gold" />,
};

export default function SavoirFaire() {
  return (
    <section
      id="savoir-faire"
      className="bg-surface py-20 md:py-28"
      aria-label="Le savoir-faire artisanal AMARA"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Savoir-Faire"
          title="L'Art de la Maroquinerie"
          subtitle="De la sélection des peaux à la signature de l'artisan, chaque étape est réalisée avec soin et précision."
          className="mb-16"
        />

        <div className="flex flex-col gap-20 md:gap-28">
          {savoirFaireSteps.map((step, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: isEven ? -80 : 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className={`grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-center ${
                  !isEven ? "md:[direction:rtl]" : ""
                }`}
              >
                {/* Image */}
                <div
                  className="relative aspect-[4/3] rounded-lg overflow-hidden"
                  style={{ direction: "ltr" }}
                >
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ebony/40 to-transparent" />
                </div>

                {/* Text */}
                <div className="relative flex flex-col gap-5" style={{ direction: "ltr" }}>
                  {/* Giant step number */}
                  <span
                    className="absolute -top-8 right-0 font-display text-[8rem] leading-none text-gold select-none pointer-events-none"
                    style={{ opacity: 0.04 }}
                    aria-hidden="true"
                  >
                    {String(step.step).padStart(2, "0")}
                  </span>

                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 flex items-center justify-center rounded-full bg-gold/10 border border-gold/30 flex-shrink-0">
                      {iconMap[step.icon]}
                    </div>
                    <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">
                      Étape {step.step}
                    </p>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl text-ivory">
                    {step.title}
                  </h3>

                  <p className="text-warm-gray leading-relaxed">{step.description}</p>

                  <div className="flex items-center gap-2 text-xs text-warm-gray mt-2">
                    <Clock className="w-3.5 h-3.5 text-gold" />
                    <span>Durée : <strong className="text-ivory">{step.duration}</strong></span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
