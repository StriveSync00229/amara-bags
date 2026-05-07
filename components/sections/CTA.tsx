"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Check } from "lucide-react";

const bagTypes = [
  "Sac à Main",
  "Tote Bag",
  "Sac à Dos",
  "Pochette de Soirée",
  "Besace",
  "Ceinture / Accessoire",
  "Autre / Sur-Mesure",
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (d = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: d, duration: 0.7, ease: "easeOut" as const },
  }),
};

export default function CTA() {
  const [form, setForm] = useState({ name: "", whatsapp: "", type: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.whatsapp || !form.type) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1200);
  };

  return (
    <section
      className="relative py-20 md:py-28 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #c9a84c 0%, #a07838 40%, #8b1a1a 100%)",
      }}
      aria-label="Commander sur-mesure - AMARA Bags"
    >
      {/* Decorative bag silhouettes */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <svg
          className="absolute right-8 top-8 w-64 h-64 text-ebony"
          viewBox="0 0 200 240"
          fill="none"
          opacity="0.05"
        >
          <rect x="20" y="60" width="160" height="160" rx="12" fill="currentColor" />
          <path
            d="M70 60V40c0-15 10-25 30-25s30 10 30 25v20"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
          />
        </svg>
        <svg
          className="absolute left-8 bottom-8 w-48 h-48 text-ebony"
          viewBox="0 0 200 200"
          fill="none"
          opacity="0.04"
        >
          <ellipse cx="100" cy="130" rx="75" ry="60" fill="currentColor" />
          <rect x="40" y="50" width="120" height="80" rx="8" fill="currentColor" />
          <path d="M75 50V35c0-10 5-20 25-20s25 10 25 20v15" stroke="currentColor" strokeWidth="6" fill="none" />
        </svg>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.p
          custom={0}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-xs font-semibold tracking-[0.25em] uppercase text-ebony/60 mb-4"
        >
          Sur-Mesure
        </motion.p>

        <motion.h2
          custom={0.1}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="font-display text-3xl sm:text-5xl lg:text-6xl text-ebony leading-tight mb-5"
        >
          Une Pièce Unique,
          <br />
          Rien que Pour Vous
        </motion.h2>

        <motion.p
          custom={0.2}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-ebony/70 text-base max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Dites-nous votre vision. Nous la façonnons à la main en 21 jours ouvrés.
          Chaque pièce porte la signature de son créateur.
        </motion.p>

        {/* Form */}
        <motion.div
          custom={0.3}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {sent ? (
            <div className="flex flex-col items-center gap-4 py-8">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-ebony text-gold">
                <Check className="w-8 h-8" />
              </div>
              <p className="text-ebony font-semibold text-lg">
                Message envoyé !
              </p>
              <p className="text-ebony/70 text-sm max-w-xs">
                Nous vous recontactons sur WhatsApp dans les 24h pour démarrer
                votre création.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto"
              aria-label="Formulaire de commande sur-mesure"
            >
              <div className="flex-1">
                <label htmlFor="cta-name" className="sr-only">
                  Votre prénom
                </label>
                <input
                  id="cta-name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Votre prénom"
                  required
                  className="w-full px-4 py-3 bg-ebony/15 border border-ebony/20 text-ebony placeholder-ebony/50 rounded-sm text-sm focus:outline-none focus:border-ebony/50 transition-colors"
                />
              </div>

              <div className="flex-1">
                <label htmlFor="cta-whatsapp" className="sr-only">
                  Numéro WhatsApp
                </label>
                <input
                  id="cta-whatsapp"
                  type="tel"
                  name="whatsapp"
                  value={form.whatsapp}
                  onChange={handleChange}
                  placeholder="Numéro WhatsApp"
                  required
                  className="w-full px-4 py-3 bg-ebony/15 border border-ebony/20 text-ebony placeholder-ebony/50 rounded-sm text-sm focus:outline-none focus:border-ebony/50 transition-colors"
                />
              </div>

              <div className="flex-1">
                <label htmlFor="cta-type" className="sr-only">
                  Type de sac souhaité
                </label>
                <select
                  id="cta-type"
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-ebony/15 border border-ebony/20 text-ebony rounded-sm text-sm focus:outline-none focus:border-ebony/50 transition-colors appearance-none"
                >
                  <option value="" disabled className="text-ebony bg-charcoal">
                    Type de sac...
                  </option>
                  {bagTypes.map((t) => (
                    <option key={t} value={t} className="text-ivory bg-charcoal">
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                aria-label="Envoyer ma demande sur-mesure"
                className="flex-shrink-0 inline-flex items-center justify-center gap-2 px-7 py-3 bg-ebony text-gold font-semibold text-sm tracking-wider uppercase hover:bg-charcoal transition-colors rounded-sm disabled:opacity-70"
              >
                {loading ? (
                  <span className="w-4 h-4 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Envoyer
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
