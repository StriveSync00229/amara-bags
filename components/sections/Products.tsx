"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "@/components/common/SectionTitle";
import ProductCard from "@/components/common/ProductCard";
import { products } from "@/lib/data";
import type { Product } from "@/types";

type Filter = "all" | Product["category"];

const filters: { key: Filter; label: string }[] = [
  { key: "all", label: "Tous" },
  { key: "main", label: "Sacs à Main" },
  { key: "dos", label: "Sacs à Dos" },
  { key: "tote", label: "Tote Bags" },
  { key: "pochette", label: "Pochettes" },
  { key: "accessoire", label: "Accessoires" },
];

export default function Products() {
  const [active, setActive] = useState<Filter>("all");

  const filtered =
    active === "all" ? products : products.filter((p) => p.category === active);

  return (
    <section
      id="catalogue"
      className="bg-ebony py-20 md:py-28 gold-border-t"
      aria-label="Catalogue des produits AMARA Bags"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Catalogue"
          title="Notre Catalogue"
          subtitle="Chaque pièce est unique, façonnée à la main par nos artisans avec des matières nobles soigneusement sélectionnées."
          className="mb-10"
        />

        {/* Filter tabs */}
        <div
          className="flex flex-wrap justify-center gap-2 mb-12"
          role="tablist"
          aria-label="Filtrer par catégorie"
        >
          {filters.map((f) => (
            <button
              key={f.key}
              role="tab"
              aria-selected={active === f.key}
              onClick={() => setActive(f.key)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium tracking-wider uppercase rounded-full transition-all duration-200 ${
                active === f.key
                  ? "bg-gold text-ebony"
                  : "border border-gold/30 text-warm-gray hover:border-gold hover:text-ivory"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          role="tabpanel"
          aria-label={`Produits – ${filters.find((f) => f.key === active)?.label}`}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-warm-gray py-12">
            Aucun produit dans cette catégorie pour le moment.
          </p>
        )}
      </div>
    </section>
  );
}
