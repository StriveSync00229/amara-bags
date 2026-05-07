"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-charcoal/95 backdrop-blur-md gold-border-b"
            : "bg-transparent",
        )}
      >
        <nav
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 lg:h-20"
          aria-label="Navigation principale"
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group"
            aria-label="AMARA Bags – Accueil"
          >
            <ShoppingBag className="w-6 h-6 text-gold" />
            <span className="font-display text-xl tracking-wider text-gold">
              AMARA
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-8" role="list">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href) && link.href !== "/";
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "relative text-sm tracking-wider uppercase font-medium transition-colors pb-0.5",
                      isActive
                        ? "text-gold"
                        : "text-ivory/70 hover:text-ivory",
                    )}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-0.5 left-0 right-0 h-px bg-gold"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-4">
            <Link
              href="/collections"
              className="hidden sm:inline-flex items-center px-5 py-2 text-sm font-medium tracking-wider uppercase border border-gold text-gold hover:bg-gold hover:text-ebony transition-all duration-200 rounded-sm"
              aria-label="Accéder à la boutique"
            >
              Boutique
            </Link>

            <button
              onClick={() => setOpen((p) => !p)}
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={open}
              className="lg:hidden w-9 h-9 flex items-center justify-center text-ivory hover:text-gold transition-colors"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-ebony/80 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-charcoal flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between p-5 gold-border-b">
                <span className="font-display text-lg text-gold">AMARA</span>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Fermer le menu"
                  className="text-ivory/70 hover:text-gold transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col p-5 gap-1" aria-label="Menu mobile">
                {navLinks.map((link) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href) && link.href !== "/";
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "py-3 px-4 text-sm tracking-wider uppercase font-medium rounded-sm transition-colors",
                        isActive
                          ? "text-gold bg-gold/10"
                          : "text-ivory/70 hover:text-ivory hover:bg-white/5",
                      )}
                    >
                      {link.label}
                    </Link>
                  );
                })}

                <Link
                  href="/collections"
                  className="mt-4 py-3 text-center text-sm font-medium tracking-wider uppercase bg-gold text-ebony hover:bg-gold-light transition-colors rounded-sm"
                >
                  Boutique
                </Link>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
