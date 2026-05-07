import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SectionTitle from "@/components/common/SectionTitle";
import Stats from "@/components/sections/Stats";
import { ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Notre Histoire | AMARA Bags — Maroquinerie Artisanale Africaine",
  description:
    "Découvrez l'histoire d'AMARA Bags, maison de maroquinerie artisanale fondée au Bénin. 8 ans de passion, de savoir-faire africain et de création sur-mesure.",
};

const values = [
  {
    title: "Authenticité",
    desc: "Chaque pièce reflète notre héritage culturel africain, réinterprété avec une sensibilité contemporaine.",
  },
  {
    title: "Excellence",
    desc: "Nous n'acceptons que les matières de premier choix et refusons tout compromis sur la qualité.",
  },
  {
    title: "Responsabilité",
    desc: "Sourcing local, zéro gaspi, conditions de travail dignes pour nos artisans.",
  },
  {
    title: "Innovation",
    desc: "Tradition et modernité se rencontrent dans chaque création, alliant techniques ancestrales et designs actuels.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-32 pb-20 overflow-hidden" aria-label="Notre histoire">
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal to-ebony" />
          <div className="absolute inset-0 grain-overlay opacity-[0.03] pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-gold mb-4">
              Notre Histoire
            </p>
            <h1 className="font-display text-5xl sm:text-7xl text-ivory mb-6 leading-tight">
              L&apos;Artisanat Africain
              <br />
              Réinventé
            </h1>
            <p className="text-warm-gray text-lg max-w-2xl mx-auto leading-relaxed">
              AMARA Bags est née d&apos;une conviction simple : la maroquinerie africaine
              mérite une place de choix sur la scène internationale du luxe.
            </p>
          </div>
        </section>

        {/* Story section */}
        <section className="py-20 md:py-28 bg-ebony" aria-label="Notre fondation">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative aspect-square rounded-lg overflow-hidden">
              <Image
                src="https://picsum.photos/seed/about-atelier/700/700"
                alt="L'atelier AMARA Bags à Cotonou"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ebony/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-charcoal/80 backdrop-blur-sm border border-gold/20 rounded-sm">
                <p className="text-gold text-xs font-semibold tracking-wider uppercase mb-1">Fondé en 2016</p>
                <p className="text-ivory text-sm">Atelier principal — Jéricho, Cotonou</p>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <p className="text-xs font-semibold tracking-[0.25em] uppercase text-gold">
                2016 — Aujourd&apos;hui
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-ivory leading-tight">
                Une Maison Née de la Passion du Cuir
              </h2>
              <div className="flex flex-col gap-4 text-warm-gray leading-relaxed">
                <p>
                  AMARA Bags a vu le jour dans un petit atelier du quartier Jéricho à
                  Cotonou, au Bénin. Fondée par Kofi Amara, maroquinier de 3ème
                  génération, la maison s&apos;est imposée comme l&apos;une des références
                  de la maroquinerie artisanale en Afrique de l&apos;Ouest.
                </p>
                <p>
                  Dès le départ, la vision était claire : créer des pièces qui honorent
                  la richesse culturelle africaine tout en répondant aux standards
                  esthétiques les plus exigeants. Le cuir naturel, le raphia tressé, les
                  tissus wax et kente sont devenus la signature de la maison.
                </p>
                <p>
                  Aujourd&apos;hui, l&apos;atelier emploie 14 artisans qualifiés et expédie ses
                  créations dans toute l&apos;Afrique et à l&apos;international. Chaque sac reste
                  fait à la main, fidèle à la philosophie des origines.
                </p>
              </div>
              <Link
                href="/savoir-faire"
                className="inline-flex items-center gap-2 px-7 py-3 bg-gold text-ebony font-semibold text-sm tracking-wider uppercase hover:bg-gold-light transition-colors rounded-sm self-start mt-2"
                aria-label="Découvrir notre savoir-faire"
              >
                Notre Savoir-Faire
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-charcoal" aria-label="Nos valeurs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle
              label="Ce qui nous guide"
              title="Nos Valeurs"
              subtitle="Chaque décision, chaque couture, chaque choix de matière est guidé par ces principes fondateurs."
              className="mb-12"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((v, i) => (
                <div
                  key={v.title}
                  className="flex flex-col gap-4 p-6 rounded-lg bg-surface border border-gold/10 hover:border-gold/30 transition-colors"
                >
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gold/10 border border-gold/20">
                    <Check className="w-5 h-5 text-gold" />
                  </div>
                  <h3 className="font-display text-lg text-ivory">{v.title}</h3>
                  <p className="text-warm-gray text-sm leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <Stats />

        {/* Team */}
        <section className="py-20 bg-ebony" aria-label="Notre équipe">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle
              label="L'équipe"
              title="Les Mains Qui Créent"
              subtitle="14 artisans passionnés, formés à la tradition maroquinière et ouverts à l'innovation."
              className="mb-12"
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="flex flex-col gap-3 group">
                  <div className="relative aspect-[3/4] rounded-lg overflow-hidden">
                    <Image
                      src={`https://picsum.photos/seed/team${i + 1}/300/400`}
                      alt={`Artisan AMARA ${i + 1}`}
                      fill
                      sizes="(max-width: 640px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ebony/70 to-transparent" />
                  </div>
                  <div>
                    <p className="text-ivory text-sm font-medium">
                      Artisan {i + 1}
                    </p>
                    <p className="text-warm-gray text-xs">Maroquinier Senior</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-charcoal gold-border-t" aria-label="Commander sur-mesure">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center flex flex-col gap-6 items-center">
            <h2 className="font-display text-3xl sm:text-4xl text-ivory">
              Prêt à Commander Votre Pièce Unique ?
            </h2>
            <p className="text-warm-gray leading-relaxed max-w-xl">
              Contactez-nous pour démarrer votre commande sur-mesure ou découvrir
              nos collections disponibles immédiatement.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link
                href="/collections"
                className="inline-flex items-center gap-2 px-7 py-3 bg-gold text-ebony font-semibold text-sm tracking-wider uppercase hover:bg-gold-light transition-colors rounded-sm"
              >
                Voir les Collections
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3 border border-gold text-gold font-semibold text-sm tracking-wider uppercase hover:bg-gold hover:text-ebony transition-all rounded-sm"
              >
                Nous Contacter
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
