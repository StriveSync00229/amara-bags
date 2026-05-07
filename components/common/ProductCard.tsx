"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ArrowRight } from "lucide-react";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
}

const badgeColors: Record<string, string> = {
  Bestseller: "bg-gold text-ebony",
  Nouveau: "bg-bordeaux text-ivory",
  Signature: "bg-charcoal text-gold border border-gold/40",
  Soirée: "bg-charcoal text-gold border border-gold/40",
  Iconique: "bg-gold text-ebony",
  Éco: "bg-[#2d5016] text-ivory",
  Premium: "bg-gold text-ebony",
  "Sur-Mesure": "bg-charcoal text-gold border border-gold/40",
  Été: "bg-[#c97d12] text-ebony",
  "Édition Limitée": "bg-bordeaux text-ivory",
  Bientôt: "bg-charcoal text-warm-gray border border-warm-gray/30",
};

export default function ProductCard({ product }: ProductCardProps) {
  const [liked, setLiked] = useState(false);

  return (
    <motion.article
      whileHover={{ boxShadow: "0 0 40px rgba(201,168,76,0.15)", y: -4 }}
      transition={{ duration: 0.3 }}
      className="group relative flex flex-col bg-surface rounded-lg overflow-hidden border border-gold/10 hover:border-gold/30 transition-colors"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/5]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ebony/60 via-transparent to-transparent" />

        {/* Badge */}
        {product.badge && (
          <span
            className={cn(
              "absolute top-3 left-3 text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full",
              badgeColors[product.badge] ??
                "bg-charcoal text-ivory border border-gold/20",
            )}
          >
            {product.badge}
          </span>
        )}

        {/* Favourite */}
        <button
          onClick={() => setLiked((p) => !p)}
          aria-label={liked ? "Retirer des favoris" : "Ajouter aux favoris"}
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-ebony/60 backdrop-blur-sm border border-gold/20 hover:border-gold/60 transition-colors"
        >
          <Heart
            className={cn(
              "w-4 h-4 transition-colors",
              liked ? "fill-gold text-gold" : "text-ivory/70",
            )}
          />
        </button>

        {/* Unavailable overlay */}
        {!product.available && (
          <div className="absolute inset-0 bg-ebony/70 flex items-center justify-center">
            <span className="text-warm-gray text-sm tracking-wider uppercase">
              Bientôt disponible
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col gap-3 p-4 flex-1">
        <div>
          <h3 className="font-display text-lg leading-snug text-ivory group-hover:text-gold transition-colors">
            {product.name}
          </h3>
          <p className="text-warm-gray text-xs mt-0.5">{product.material}</p>
        </div>

        {/* Color dots */}
        <div className="flex items-center gap-1.5" aria-label="Couleurs disponibles">
          {product.colors.map((color, i) => (
            <span
              key={i}
              className="w-3.5 h-3.5 rounded-full border border-white/10 flex-shrink-0"
              style={{ backgroundColor: color }}
              aria-label={`Couleur ${i + 1}`}
            />
          ))}
        </div>

        <div className="flex items-center justify-between mt-auto pt-2 gold-border-t">
          <span className="text-gold font-semibold text-sm">{product.price}</span>

          <Link
            href={`/collections#product-${product.id}`}
            aria-label={`Voir le produit ${product.name}`}
            className="inline-flex items-center gap-1 text-xs text-warm-gray hover:text-gold transition-colors group/btn"
          >
            Voir
            <ArrowRight className="w-3 h-3 transition-transform group-hover/btn:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
