"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const TITLE = "MADE TO CARRY YOUR STORY";

const letterVariant = {
  hidden: { opacity: 0, y: 60, rotateX: -30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      delay: 0.6 + i * 0.04,
      duration: 0.6,
      ease: "easeOut" as const,
    },
  }),
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.7, ease: "easeOut" as const },
  }),
};

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={containerRef}
      className="relative h-screen min-h-[600px] flex flex-col justify-end pb-16 overflow-hidden"
      aria-label="Section hero - AMARA Bags"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://picsum.photos/seed/hero-amara/1920/1080"
          alt="Sac artisanal AMARA en cuir naturel"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-ebony/65" />
        {/* Gradient bas */}
        <div className="absolute inset-0 bg-gradient-to-t from-ebony via-transparent to-ebony/20" />
        {/* Grain texture */}
        <div className="absolute inset-0 grain-overlay opacity-[0.04] pointer-events-none" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Label */}
        <motion.p
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase text-gold mb-6"
        >
          Collection 2025 &mdash; Artisanat Africain
        </motion.p>

        {/* Giant title - letter by letter */}
        <h1
          className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] xl:text-[8rem] leading-[0.92] tracking-tight text-ivory overflow-hidden"
          aria-label={TITLE}
        >
          {TITLE.split("").map((char, i) => (
            <motion.span
              key={`${char}-${i}`}
              custom={i}
              variants={letterVariant}
              initial="hidden"
              animate="visible"
              className="inline-block"
              style={{ display: char === " " ? "inline" : "inline-block" }}
            >
              {char === " " ? " " : char}
            </motion.span>
          ))}
        </h1>

        {/* Subtitle + CTAs */}
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-10">
          <motion.p
            custom={1.8}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-ivory/70 text-base sm:text-lg max-w-sm leading-relaxed"
          >
            Maroquinerie haut de gamme, 100% faite main au B&eacute;nin. Cuir naturel,
            savoir-faire authentique.
          </motion.p>

          <motion.div
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap gap-3 flex-shrink-0"
          >
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 px-7 py-3 bg-gold text-ebony font-semibold text-sm tracking-wider uppercase hover:bg-gold-light transition-colors rounded-sm"
              aria-label="Voir la collection AMARA"
            >
              Voir la Collection
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/#customization"
              className="inline-flex items-center gap-2 px-7 py-3 border border-gold text-gold font-semibold text-sm tracking-wider uppercase hover:bg-gold hover:text-ebony transition-all rounded-sm"
              aria-label="Commander sur-mesure"
            >
              Commander Sur-Mesure
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 0.8 }}
        className="absolute bottom-8 right-8 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase text-warm-gray rotate-90 origin-center translate-y-6">
          Scroll
        </span>
        <div className="w-px h-16 overflow-hidden">
          <motion.div
            animate={{ y: ["0%", "100%"] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-1/2 bg-gradient-to-b from-gold to-transparent"
          />
        </div>
      </motion.div>

      {/* Gold separator */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
    </section>
  );
}
