"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, Check, Clock } from "lucide-react";

const bagTypes = [
  "Sac à Main",
  "Tote Bag",
  "Sac à Dos",
  "Pochette de Soirée",
  "Besace",
  "Ceinture / Accessoire",
  "Autre / Question",
];

const faqs = [
  {
    q: "Quel est le délai pour une commande sur-mesure ?",
    a: "21 jours ouvrés en moyenne, selon la complexité de la pièce. Nous vous tenons informé à chaque étape.",
  },
  {
    q: "Livrez-vous à l'international ?",
    a: "Oui, nous livrons partout en Afrique et à l'international via DHL ou Colissimo selon votre localisation.",
  },
  {
    q: "Peut-on visiter l'atelier ?",
    a: "Oui, sur rendez-vous uniquement. Contactez-nous par WhatsApp pour programmer votre visite.",
  },
  {
    q: "Quelles sont les options de paiement ?",
    a: "Mobile Money (MTN, Moov), virement bancaire, PayPal. Acompte de 50% à la commande.",
  },
  {
    q: "Proposez-vous des retouches ou réparations ?",
    a: "Oui, nous réparons et restaurons toutes nos créations. Premier service de réparation offert sous garantie.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (d = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: d, duration: 0.6, ease: "easeOut" as const },
  }),
};

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    whatsapp: "",
    type: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1400);
  };

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section
          className="relative pt-32 pb-16 bg-charcoal overflow-hidden"
          aria-label="Contactez AMARA Bags"
        >
          <div className="absolute inset-0 grain-overlay opacity-[0.03] pointer-events-none" aria-hidden="true" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 text-xs text-warm-gray mb-8">
              <Link href="/" className="hover:text-gold transition-colors">
                Accueil
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-gold">Contact</span>
            </nav>
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-gold mb-3">
              Nous Contacter
            </p>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl text-ivory leading-none">
              Parlons de
              <br />
              Votre Projet
            </h1>
          </div>
        </section>

        {/* Contact content */}
        <section className="py-20 bg-ebony" aria-label="Formulaire et informations de contact">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left: Info */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex flex-col gap-8"
            >
              <div>
                <h2 className="font-display text-2xl text-ivory mb-4">
                  L&apos;Atelier Vous Répond
                </h2>
                <p className="text-warm-gray leading-relaxed">
                  Notre équipe répond à tous les messages dans les 24 heures.
                  Pour un devis sur-mesure, WhatsApp reste notre canal préféré pour
                  discuter de votre projet en détail.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <a
                  href="https://wa.me/22900000000"
                  className="flex items-center gap-4 p-4 bg-surface rounded-lg border border-gold/10 hover:border-gold/30 transition-colors group"
                  aria-label="Contacter par WhatsApp"
                >
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#25D366]/10 border border-[#25D366]/30">
                    <Phone className="w-5 h-5 text-[#25D366]" />
                  </div>
                  <div>
                    <p className="text-xs text-warm-gray uppercase tracking-wider">WhatsApp</p>
                    <p className="text-ivory text-sm font-medium group-hover:text-gold transition-colors">
                      +229 00 00 00 00
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:contact@amarabags.bj"
                  className="flex items-center gap-4 p-4 bg-surface rounded-lg border border-gold/10 hover:border-gold/30 transition-colors group"
                  aria-label="Envoyer un email"
                >
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gold/10 border border-gold/30">
                    <Mail className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-xs text-warm-gray uppercase tracking-wider">Email</p>
                    <p className="text-ivory text-sm font-medium group-hover:text-gold transition-colors">
                      contact@amarabags.bj
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 bg-surface rounded-lg border border-gold/10">
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gold/10 border border-gold/30">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-xs text-warm-gray uppercase tracking-wider">Atelier</p>
                    <p className="text-ivory text-sm">Quartier Jéricho, Cotonou, Bénin</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-surface rounded-lg border border-gold/10">
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gold/10 border border-gold/30">
                    <Clock className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-xs text-warm-gray uppercase tracking-wider">Horaires</p>
                    <p className="text-ivory text-sm">Lun&ndash;Sam : 8h00&ndash;18h00</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: Form */}
            <motion.div
              custom={0.15}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
            >
              {sent ? (
                <div className="flex flex-col items-center justify-center h-full gap-5 py-16 text-center">
                  <div className="w-20 h-20 flex items-center justify-center rounded-full bg-gold/10 border border-gold/30">
                    <Check className="w-10 h-10 text-gold" />
                  </div>
                  <h3 className="font-display text-2xl text-ivory">
                    Message Envoyé !
                  </h3>
                  <p className="text-warm-gray max-w-sm leading-relaxed">
                    Merci pour votre message. Nous vous répondrons dans les 24 heures,
                    sur WhatsApp ou par email selon votre préférence.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false);
                      setForm({ name: "", email: "", whatsapp: "", type: "", message: "" });
                    }}
                    className="text-gold text-sm underline underline-offset-4 hover:text-gold-light transition-colors"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-5"
                  aria-label="Formulaire de contact"
                >
                  <h2 className="font-display text-2xl text-ivory mb-2">
                    Envoyez-nous un Message
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="c-name" className="text-xs text-warm-gray uppercase tracking-wider">
                        Prénom <span className="text-gold">*</span>
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Votre prénom"
                        className="px-4 py-3 bg-surface border border-gold/20 text-ivory placeholder-warm-gray rounded-sm text-sm focus:outline-none focus:border-gold/50 transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="c-email" className="text-xs text-warm-gray uppercase tracking-wider">
                        Email <span className="text-gold">*</span>
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="votre@email.com"
                        className="px-4 py-3 bg-surface border border-gold/20 text-ivory placeholder-warm-gray rounded-sm text-sm focus:outline-none focus:border-gold/50 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="c-wa" className="text-xs text-warm-gray uppercase tracking-wider">
                      WhatsApp
                    </label>
                    <input
                      id="c-wa"
                      type="tel"
                      name="whatsapp"
                      value={form.whatsapp}
                      onChange={handleChange}
                      placeholder="+229 XX XX XX XX"
                      className="px-4 py-3 bg-surface border border-gold/20 text-ivory placeholder-warm-gray rounded-sm text-sm focus:outline-none focus:border-gold/50 transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="c-type" className="text-xs text-warm-gray uppercase tracking-wider">
                      Sujet <span className="text-gold">*</span>
                    </label>
                    <select
                      id="c-type"
                      name="type"
                      value={form.type}
                      onChange={handleChange}
                      required
                      className="px-4 py-3 bg-surface border border-gold/20 text-ivory rounded-sm text-sm focus:outline-none focus:border-gold/50 transition-colors appearance-none"
                    >
                      <option value="" disabled>Sélectionnez...</option>
                      {bagTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="c-msg" className="text-xs text-warm-gray uppercase tracking-wider">
                      Message <span className="text-gold">*</span>
                    </label>
                    <textarea
                      id="c-msg"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Décrivez votre projet ou posez votre question..."
                      className="px-4 py-3 bg-surface border border-gold/20 text-ivory placeholder-warm-gray rounded-sm text-sm focus:outline-none focus:border-gold/50 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    aria-label="Envoyer le message"
                    className="inline-flex items-center justify-center gap-2 py-4 bg-gold text-ebony font-semibold text-sm tracking-wider uppercase hover:bg-gold-light transition-colors rounded-sm disabled:opacity-70 mt-2"
                  >
                    {loading ? (
                      <span className="w-4 h-4 border-2 border-ebony/30 border-t-ebony rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Envoyer le Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-charcoal gold-border-t" aria-label="Questions frequentes">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <p className="text-xs font-semibold tracking-[0.25em] uppercase text-gold mb-3">FAQ</p>
              <h2 className="font-display text-3xl sm:text-4xl text-ivory">Questions Fréquentes</h2>
            </div>

            <div className="flex flex-col gap-3" role="list">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  role="listitem"
                  className="border border-gold/15 rounded-sm overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                    aria-controls={`faq-answer-${i}`}
                    className="w-full flex items-center justify-between px-5 py-4 text-left text-ivory text-sm font-medium hover:text-gold transition-colors"
                  >
                    <span>{faq.q}</span>
                    <span
                      className={`text-gold transition-transform duration-300 flex-shrink-0 ml-4 ${openFaq === i ? "rotate-45" : ""}`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>

                  <div
                    id={`faq-answer-${i}`}
                    role="region"
                    className={`transition-all duration-300 overflow-hidden ${
                      openFaq === i ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="px-5 pb-4 text-warm-gray text-sm leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
