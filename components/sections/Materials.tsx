"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionTitle from "@/components/common/SectionTitle";
import { materials } from "@/lib/data";

const badgeColors: Record<string, string> = {
  Premium: "bg-gold/20 text-gold border border-gold/30",
  Tendance: "bg-bordeaux/20 text-[#e07070] border border-bordeaux/30",
  Soirée: "bg-surface text-ivory border border-white/10",
  Signature: "bg-gold/10 text-gold border border-gold/20",
  Culturel: "bg-[#c97d12]/20 text-[#e8a94a] border border-[#c97d12]/30",
  Éco: "bg-[#2d5016]/40 text-[#6abf3c] border border-[#2d5016]/50",
};

export default function Materials() {
  return (
    <section
      className="bg-charcoal py-20 md:py-28"
      aria-label="Les matières premières AMARA Bags"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Matières"
          title="Des Matières Sélectionnées avec Soin"
          subtitle="Du cuir pleine fleur au raphia naturel, nous choisissons chaque matière pour sa durabilité, son esthétique et son ancrage culturel."
          className="mb-12"
        />

        {/* Horizontal scroll on mobile, grid on desktop */}
        <div className="flex gap-5 overflow-x-auto pb-4 lg:grid lg:grid-cols-3 lg:gap-6 lg:pb-0 scrollbar-hide snap-x snap-mandatory">
          {materials.map((mat, i) => (
            <motion.article
              key={mat.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="flex-shrink-0 w-72 sm:w-80 lg:w-auto snap-start flex flex-col gap-4 p-6 rounded-lg bg-surface border border-gold/10 hover:border-gold/30 transition-colors"
              aria-label={mat.name}
            >
              <div className="flex items-center gap-4">
                {/* Round texture image */}
                <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border-2 border-gold/20">
                  <Image
                    src={mat.image}
                    alt={`Texture ${mat.name}`}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <h3 className="font-display text-base text-ivory leading-tight">
                    {mat.name}
                  </h3>
                  <span
                    className={`self-start text-[10px] font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded-full ${badgeColors[mat.badge] ?? "bg-surface text-warm-gray border border-warm-gray/20"}`}
                  >
                    {mat.badge}
                  </span>
                </div>
              </div>

              <p className="text-warm-gray text-sm leading-relaxed">{mat.description}</p>

              {/* Color accent strip */}
              <div
                className="w-12 h-0.5 rounded-full"
                style={{ backgroundColor: mat.color }}
                aria-hidden="true"
              />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
