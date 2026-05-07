"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionTitle from "@/components/common/SectionTitle";
import { collections } from "@/lib/data";
import type { Collection } from "@/types";

function CollectionCard({
  collection,
  className = "",
}: {
  collection: Collection;
  className?: string;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.35 }}
      className={`group relative overflow-hidden rounded-lg cursor-pointer ${className}`}
    >
      <Link
        href="/collections"
        className="block w-full h-full"
        aria-label={`Voir la collection ${collection.name} (${collection.count} pièces)`}
      >
        {/* Image with zoom on group hover */}
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={collection.image}
            alt={collection.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-ebony/90 via-ebony/20 to-transparent group-hover:from-ebony/70 transition-all duration-300" />

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <p className="text-gold text-xs tracking-[0.2em] uppercase font-medium mb-1">
            {collection.count} pièces
          </p>
          <h3 className="font-display text-xl sm:text-2xl text-ivory leading-tight">
            {collection.name}
          </h3>
        </div>

        {/* Arrow icon */}
        <div className="absolute bottom-5 right-5">
          <div className="w-8 h-8 flex items-center justify-center border border-gold/40 text-gold group-hover:bg-gold group-hover:text-ebony group-hover:border-gold transition-all duration-300 rounded-sm">
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function Collections() {
  const large = collections[0];
  const mediums = collections.slice(1, 3);
  const smalls = collections.slice(3);

  return (
    <section
      className="bg-ebony py-20 md:py-28"
      aria-label="Nos collections de sacs artisanaux"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Découvrir"
          title="NOS COLLECTIONS"
          subtitle="Du sac à main de luxe au tote bag signature, chaque collection raconte une histoire d'artisanat et d'élégance africaine."
          className="mb-12"
        />

        {/* Asymmetric grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-4">
          {/* Large card – left 60% */}
          {large && (
            <CollectionCard
              collection={large}
              className="lg:col-span-3 h-80 sm:h-[480px] lg:h-[560px]"
            />
          )}

          {/* Two stacked cards – right 40% */}
          <div className="lg:col-span-2 grid grid-rows-2 gap-4">
            {mediums.map((col) => (
              <CollectionCard
                key={col.id}
                collection={col}
                className="h-48 sm:h-56 lg:h-auto"
              />
            ))}
          </div>
        </div>

        {/* Three equal cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {smalls.map((col) => (
            <CollectionCard
              key={col.id}
              collection={col}
              className="h-52 sm:h-64"
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 text-center"
        >
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 px-8 py-3.5 border border-gold text-gold font-medium text-sm tracking-wider uppercase hover:bg-gold hover:text-ebony transition-all duration-200 rounded-sm"
            aria-label="Voir toutes les collections"
          >
            Toutes les Collections
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
