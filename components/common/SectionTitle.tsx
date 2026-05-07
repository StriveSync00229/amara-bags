"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionTitleProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  className?: string;
  titleClassName?: string;
  light?: boolean;
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function SectionTitle({
  label,
  title,
  subtitle,
  align = "center",
  className,
  titleClassName,
  light = false,
}: SectionTitleProps) {
  const alignClass =
    align === "center"
      ? "text-center items-center"
      : align === "right"
        ? "text-right items-end"
        : "text-left items-start";

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className={cn("flex flex-col gap-3", alignClass, className)}
    >
      {label && (
        <motion.p
          variants={fadeUp}
          className="text-xs font-semibold tracking-[0.25em] uppercase text-gold"
        >
          {label}
        </motion.p>
      )}

      <motion.h2
        variants={fadeUp}
        className={cn(
          "font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-none tracking-tight",
          light ? "text-ivory" : "text-ivory",
          titleClassName,
        )}
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          variants={fadeUp}
          className={cn(
            "text-base max-w-xl leading-relaxed",
            light ? "text-ivory/70" : "text-warm-gray",
            align === "center" && "mx-auto",
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
