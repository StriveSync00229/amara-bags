"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import SectionTitle from "@/components/common/SectionTitle";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((p) => (p + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [next]);

  const t = testimonials[current];

  return (
    <section
      className="bg-charcoal py-20 md:py-28 gold-border-t gold-border-b"
      aria-label="Temoignages clients AMARA Bags"
      aria-live="polite"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Temoignages"
          title="Ils Nous Font Confiance"
          className="mb-14"
        />

        <div className="relative max-w-3xl mx-auto">
          {/* Decorative quotes */}
          <span
            className="absolute -top-6 -left-4 font-display text-[10rem] leading-none text-gold select-none pointer-events-none"
            style={{ opacity: 0.06 }}
            aria-hidden="true"
          >
            &ldquo;
          </span>

          {/* Carousel */}
          <div className="overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                initial={{ opacity: 0, x: direction * 80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -80 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="flex flex-col items-center text-center gap-6"
              >
                {/* Avatar */}
                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-gold/40">
                  <Image
                    src={t.avatar}
                    alt={`Avatar de ${t.name}`}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>

                {/* Stars */}
                <div className="flex gap-1" aria-label={`Note : ${t.rating}/5`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4"
                      fill={i < t.rating ? "#c9a84c" : "transparent"}
                      stroke={i < t.rating ? "#c9a84c" : "#6b6460"}
                    />
                  ))}
                </div>

                {/* Text */}
                <blockquote className="text-ivory/85 text-base sm:text-lg leading-relaxed max-w-2xl">
                  &ldquo;{t.text}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex flex-col items-center gap-1">
                  <p className="font-semibold text-ivory text-sm">{t.name}</p>
                  <p className="text-warm-gray text-xs">{t.city}</p>
                  <span className="text-[10px] font-semibold tracking-wider uppercase px-3 py-1 bg-gold/10 text-gold border border-gold/20 rounded-full mt-1">
                    {t.product}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-10">
            <button
              onClick={prev}
              aria-label="Temoignage precedent"
              className="w-10 h-10 flex items-center justify-center border border-gold/30 text-warm-gray hover:text-gold hover:border-gold transition-colors rounded-sm"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2" role="tablist" aria-label="Selectionner un temoignage">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={i === current}
                  aria-label={`Temoignage ${i + 1}`}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className={`transition-all duration-300 rounded-full ${
                    i === current
                      ? "w-6 h-2 bg-gold"
                      : "w-2 h-2 bg-warm-gray/40 hover:bg-warm-gray"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Temoignage suivant"
              className="w-10 h-10 flex items-center justify-center border border-gold/30 text-warm-gray hover:text-gold hover:border-gold transition-colors rounded-sm"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
