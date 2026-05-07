"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import SectionTitle from "@/components/common/SectionTitle";

const galleryImages = [
  { id: "1", src: "https://picsum.photos/seed/look1/600/800", look: "Look #1 — Élégance Urbaine", span: "row-span-2" },
  { id: "2", src: "https://picsum.photos/seed/look2/600/400", look: "Look #2 — Soirée Dorée", span: "" },
  { id: "3", src: "https://picsum.photos/seed/look3/600/400", look: "Look #3 — Wax & Cuir", span: "" },
  { id: "4", src: "https://picsum.photos/seed/look4/600/800", look: "Look #4 — Editorial Mode", span: "row-span-2" },
  { id: "5", src: "https://picsum.photos/seed/look5/600/400", look: "Look #5 — Raphia Summer", span: "" },
  { id: "6", src: "https://picsum.photos/seed/look6/600/400", look: "Look #6 — Minimalisme", span: "" },
  { id: "7", src: "https://picsum.photos/seed/look7/600/400", look: "Look #7 — Street Luxe", span: "" },
  { id: "8", src: "https://picsum.photos/seed/look8/600/800", look: "Look #8 — Executive", span: "row-span-2" },
  { id: "9", src: "https://picsum.photos/seed/look9/600/400", look: "Look #9 — Pochette Soirée", span: "" },
  { id: "10", src: "https://picsum.photos/seed/look10/600/400", look: "Look #10 — Kente Collection", span: "" },
];

function GalleryItem({
  item,
}: {
  item: (typeof galleryImages)[number];
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className={`relative overflow-hidden rounded-lg group cursor-pointer ${item.span}`}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.35 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      aria-label={item.look}
    >
      <div className="w-full h-full min-h-[200px]">
        <Image
          src={item.src}
          alt={item.look}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <AnimatePresence>
        {hovered && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 bg-bordeaux/70 flex items-end p-4"
          >
            <p className="text-ivory font-display text-sm leading-tight">{item.look}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Gallery() {
  return (
    <section
      className="bg-ebony py-20 md:py-28 gold-border-t"
      aria-label="Lookbook éditorial 2025"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Lookbook"
          title="LOOKBOOK 2025"
          subtitle="Une sélection éditoriale de nos créations. L'artisanat africain mis en scène avec élégance."
          className="mb-10"
        />

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 grid-rows-[auto] gap-3 auto-rows-[200px]">
          {galleryImages.map((img) => (
            <GalleryItem key={img.id} item={img} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 text-center"
        >
          <button
            className="inline-flex items-center gap-2 px-8 py-3.5 border border-gold/40 text-gold font-medium text-sm tracking-wider uppercase hover:border-gold hover:bg-gold/5 transition-all duration-200 rounded-sm"
            aria-label="Voir tout le Lookbook"
          >
            Voir tout le Lookbook
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
