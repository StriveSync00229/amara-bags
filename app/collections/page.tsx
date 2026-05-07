import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Products from "@/components/sections/Products";
import Collections from "@/components/sections/Collections";
import Customization from "@/components/sections/Customization";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Collections | AMARA Bags — Sacs Artisanaux Africains",
  description:
    "Explorez toutes nos collections de sacs artisanaux : sacs à main, tote bags, backpacks, pochettes et accessoires en cuir naturel faits main au Bénin.",
};

export default function CollectionsPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Page hero */}
        <section
          className="relative pt-32 pb-16 bg-charcoal overflow-hidden"
          aria-label="Collections AMARA Bags"
        >
          <div className="absolute inset-0 grain-overlay opacity-[0.03] pointer-events-none" aria-hidden="true" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 text-xs text-warm-gray mb-8">
              <Link href="/" className="hover:text-gold transition-colors">
                Accueil
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-gold">Collections</span>
            </nav>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.25em] uppercase text-gold mb-3">
                  Catalogue Complet
                </p>
                <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl text-ivory leading-none">
                  Nos Collections
                </h1>
              </div>
              <p className="text-warm-gray text-sm max-w-sm leading-relaxed sm:text-right">
                Chaque pièce est façonnée à la main par nos artisans avec des
                matières nobles soigneusement sourcées.
              </p>
            </div>

            {/* Gold separator */}
            <div className="h-px bg-gradient-to-r from-gold/40 via-gold/10 to-transparent mt-10" />
          </div>
        </section>

        {/* Collections grid */}
        <Collections />

        {/* Full product catalogue */}
        <Products />

        {/* Customization CTA */}
        <Customization />

        {/* Information band */}
        <section className="py-16 bg-charcoal gold-border-t" aria-label="Informations commandes">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
              {[
                {
                  icon: "🚚",
                  title: "Livraison Soignée",
                  desc: "Emballage premium, livraison sécurisée partout en Afrique et à l'international.",
                },
                {
                  icon: "✍️",
                  title: "Sur-Mesure",
                  desc: "Personnalisez n'importe quelle pièce — initiales, couleur, matière.",
                },
                {
                  icon: "🔒",
                  title: "Satisfaction Garantie",
                  desc: "Reprise ou remplacement si votre pièce ne correspond pas à vos attentes.",
                },
              ].map((item) => (
                <div key={item.title} className="flex flex-col items-center gap-3">
                  <span className="text-3xl" aria-hidden="true">{item.icon}</span>
                  <h3 className="font-semibold text-ivory text-sm tracking-wide">{item.title}</h3>
                  <p className="text-warm-gray text-xs leading-relaxed max-w-xs">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="text-center mt-10">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 border border-gold text-gold font-medium text-sm tracking-wider uppercase hover:bg-gold hover:text-ebony transition-all duration-200 rounded-sm"
                aria-label="Contacter l'atelier AMARA"
              >
                Contacter l&apos;Atelier
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
