import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SavoirFaire from "@/components/sections/SavoirFaire";
import Materials from "@/components/sections/Materials";
import SectionTitle from "@/components/common/SectionTitle";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Savoir-Faire | AMARA Bags — L'Art de la Maroquinerie Africaine",
  description:
    "Découvrez les étapes de fabrication artisanale des sacs AMARA : sélection du cuir, découpe, assemblage et finitions. Un savoir-faire 100% fait main au Bénin.",
};

const principles = [
  {
    emoji: "🌿",
    title: "Tannage Végétal",
    desc: "Nos peaux sont tannées avec des écorces et tanins naturels, sans chrome ni produits chimiques agressifs.",
  },
  {
    emoji: "🤝",
    title: "Sourcing Éthique",
    desc: "Nous travaillons directement avec des éleveurs et tanneurs locaux, garantissant traçabilité et équité.",
  },
  {
    emoji: "♻️",
    title: "Zéro Déchet",
    desc: "Toutes les chutes de cuir sont réutilisées en petits accessoires. Zéro gaspi est notre engagement.",
  },
  {
    emoji: "✍️",
    title: "Signature Artisan",
    desc: "Chaque pièce porte la signature gravée de l'artisan qui l'a créée — une garantie d'authenticité.",
  },
];

export default function SavoirFairePage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Page hero */}
        <section
          className="relative pt-32 pb-20 bg-charcoal overflow-hidden"
          aria-label="Savoir-faire AMARA Bags"
        >
          <div className="absolute inset-0 grain-overlay opacity-[0.03] pointer-events-none" aria-hidden="true" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 text-xs text-warm-gray mb-8">
              <Link href="/" className="hover:text-gold transition-colors">
                Accueil
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-gold">Savoir-Faire</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.25em] uppercase text-gold mb-3">
                  L&apos;Art de la Maroquinerie
                </p>
                <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl text-ivory leading-tight">
                  Fait à la Main,
                  <br />
                  Avec Amour
                </h1>
              </div>
              <div className="flex flex-col gap-4">
                <p className="text-warm-gray leading-relaxed">
                  De la sélection méticuleuse des peaux à la signature finale de
                  l&apos;artisan, chaque étape de fabrication est réalisée à la main avec
                  les techniques traditionnelles de la maroquinerie africaine, enrichies
                  de savoir-faire contemporain.
                </p>
                <div className="flex gap-4 text-sm">
                  <div className="text-center p-4 border border-gold/20 rounded-sm flex-1">
                    <p className="font-display text-2xl text-gold">80%</p>
                    <p className="text-warm-gray text-xs mt-1">Travail à la main</p>
                  </div>
                  <div className="text-center p-4 border border-gold/20 rounded-sm flex-1">
                    <p className="font-display text-2xl text-gold">100%</p>
                    <p className="text-warm-gray text-xs mt-1">Matières naturelles</p>
                  </div>
                  <div className="text-center p-4 border border-gold/20 rounded-sm flex-1">
                    <p className="font-display text-2xl text-gold">0</p>
                    <p className="text-warm-gray text-xs mt-1">Compromis qualité</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process steps */}
        <SavoirFaire />

        {/* Principles */}
        <section className="py-20 bg-charcoal" aria-label="Nos principes de fabrication">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle
              label="Nos Engagements"
              title="Des Principes Inviolables"
              subtitle="La qualité, l'éthique et l'authenticité ne sont pas négociables chez AMARA Bags."
              className="mb-12"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {principles.map((p) => (
                <div
                  key={p.title}
                  className="flex flex-col gap-4 p-6 rounded-lg bg-surface border border-gold/10 hover:border-gold/30 transition-colors"
                >
                  <span className="text-3xl" aria-hidden="true">{p.emoji}</span>
                  <h3 className="font-display text-lg text-ivory">{p.title}</h3>
                  <p className="text-warm-gray text-sm leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Materials */}
        <Materials />

        {/* CTA */}
        <section className="py-16 bg-ebony gold-border-t" aria-label="Commander sur-mesure">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center flex flex-col gap-6 items-center">
            <h2 className="font-display text-3xl sm:text-4xl text-ivory">
              Commandez Votre Pièce Sur-Mesure
            </h2>
            <p className="text-warm-gray leading-relaxed max-w-xl">
              Bénéficiez du même savoir-faire artisanal pour créer la pièce unique
              qui vous ressemble. Délai de fabrication : 21 jours ouvrés.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gold text-ebony font-semibold text-sm tracking-wider uppercase hover:bg-gold-light transition-colors rounded-sm"
              aria-label="Commander sur-mesure"
            >
              Commencer Ma Création
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
