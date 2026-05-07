"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

const steps = [
  {
    num: "01",
    emoji: "📐",
    title: "Choisissez la forme",
    desc: "Parmi 8 modèles de base — sac à main, tote, besace, backpack...",
  },
  {
    num: "02",
    emoji: "🎨",
    title: "Matière & Couleur",
    desc: "12 options de cuirs et tissus, des dizaines de teintes disponibles.",
  },
  {
    num: "03",
    emoji: "✍️",
    title: "Personnalisez",
    desc: "Initiales gravées, motif africain, couleur de fil, quincaillerie dorée.",
  },
  {
    num: "04",
    emoji: "📦",
    title: "Livraison sous 21 jours",
    desc: "Livraison soignée partout en Afrique de l'Ouest et à l'international.",
  },
];

const fadeLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" as const },
  },
};

const fadeRight = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" as const },
  },
};

export default function Customization() {
  return (
    <section
      id="customization"
      className="bg-bordeaux py-20 md:py-28 relative overflow-hidden"
      aria-label="Service sur-mesure AMARA Bags"
    >
      {/* Decorative SVG silhouettes */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <svg
          className="absolute right-0 top-0 w-96 h-96 text-ivory"
          viewBox="0 0 200 200"
          fill="none"
          opacity="0.04"
        >
          <path d="M40 180V80c0-20 10-30 30-30h60c20 0 30 10 30 30v100H40z" fill="currentColor" />
          <path d="M60 50V30c0-5 5-10 10-10h60c5 0 10 5 10 10v20" fill="currentColor" />
          <rect x="80" y="20" width="40" height="10" rx="5" fill="currentColor" />
        </svg>
        <svg
          className="absolute left-10 bottom-10 w-64 h-64 text-ivory"
          viewBox="0 0 200 200"
          fill="none"
          opacity="0.03"
        >
          <ellipse cx="100" cy="140" rx="70" ry="50" fill="currentColor" />
          <rect x="60" y="60" width="80" height="80" rx="10" fill="currentColor" />
          <path d="M80 60V40c0-5 5-10 10-10h40c5 0 10 5 10 10v20" fill="currentColor" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: text */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col gap-6"
          >
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-ivory/60">
              Sur-Mesure
            </p>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-ivory leading-tight">
              Votre Sac.
              <br />
              Votre Histoire.
            </h2>

            <p className="text-ivory/75 text-base leading-relaxed max-w-md">
              Chaque client mérite une pièce unique. Notre service sur-mesure vous
              permet de concevoir le sac de vos rêves — de la forme aux finitions,
              en passant par la matière et la personnalisation.
            </p>

            <div className="flex flex-col gap-2 mt-2">
              {[
                "Consultation gratuite par WhatsApp ou en atelier",
                "Visualisation du projet avant fabrication",
                "Suivi en temps réel de la fabrication",
                "Garantie satisfaction ou reprise",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                  <span className="text-ivory/80 text-sm">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gold text-ebony font-semibold text-sm tracking-wider uppercase hover:bg-gold-light transition-colors rounded-sm"
                aria-label="Commencer ma creation sur-mesure"
              >
                Commencer Ma Création
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2.5 border border-gold/30 rounded-sm self-start">
              <span className="text-gold text-xs">✦</span>
              <p className="text-ivory/70 text-xs tracking-wide">
                Chaque pièce est unique et signée par l&apos;artisan
              </p>
            </div>
          </motion.div>

          {/* Right: steps */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col gap-4"
          >
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="flex items-start gap-4 p-5 rounded-lg bg-white/5 border border-white/10 hover:border-gold/30 transition-colors"
              >
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  <span className="text-2xl">{step.emoji}</span>
                  <span className="text-gold text-xs font-bold tracking-wider">
                    {step.num}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-ivory text-sm mb-1">
                    {step.title}
                  </h3>
                  <p className="text-ivory/60 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
