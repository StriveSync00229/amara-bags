"use client";

import Link from "next/link";
import { ShoppingBag, ArrowUp, MapPin, Phone, Mail } from "lucide-react";
import { navLinks } from "@/lib/data";

const collections = [
  { label: "Sacs à Main", href: "/collections" },
  { label: "Sacs à Dos", href: "/collections" },
  { label: "Tote Bags", href: "/collections" },
  { label: "Pochettes", href: "/collections" },
  { label: "Accessoires", href: "/collections" },
  { label: "Collection Homme", href: "/collections" },
];

const infos = [
  { label: "Notre Histoire", href: "/about" },
  { label: "Savoir-Faire", href: "/savoir-faire" },
  { label: "Matières & Sourcing", href: "/savoir-faire" },
  { label: "Sur-Mesure", href: "/#customization" },
  { label: "FAQ", href: "/contact" },
  { label: "Livraison & Retours", href: "/contact" },
];

function SocialIcon({ label, children, href }: { label: string; children: React.ReactNode; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-9 h-9 flex items-center justify-center border border-gold/30 text-warm-gray hover:text-gold hover:border-gold transition-colors rounded-sm"
    >
      {children}
    </a>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

function PinterestIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
    </svg>
  );
}

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-[#080808] text-ivory" role="contentinfo">
      {/* Top border */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="flex flex-col gap-5 sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2" aria-label="AMARA Bags">
              <ShoppingBag className="w-6 h-6 text-gold" />
              <span className="font-display text-2xl text-gold tracking-wider">AMARA</span>
            </Link>
            <p className="text-warm-gray text-sm leading-relaxed max-w-xs">
              L&apos;artisanat africain réinventé. Sacs et accessoires haut de gamme,
              100% faits main au Bénin depuis 2016.
            </p>

            {/* Social */}
            <div className="flex items-center gap-2" aria-label="Réseaux sociaux">
              <SocialIcon label="WhatsApp" href="https://wa.me/22900000000">
                <WhatsAppIcon />
              </SocialIcon>
              <SocialIcon label="Instagram" href="https://instagram.com">
                <InstagramIcon />
              </SocialIcon>
              <SocialIcon label="Facebook" href="https://facebook.com">
                <FacebookIcon />
              </SocialIcon>
              <SocialIcon label="TikTok" href="https://tiktok.com">
                <TikTokIcon />
              </SocialIcon>
              <SocialIcon label="Pinterest" href="https://pinterest.com">
                <PinterestIcon />
              </SocialIcon>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-gold mb-5">
              Navigation
            </h3>
            <ul className="flex flex-col gap-2.5" role="list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-warm-gray hover:text-gold text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-gold mb-5">
              Collections
            </h3>
            <ul className="flex flex-col gap-2.5" role="list">
              {collections.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-warm-gray hover:text-gold text-sm transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-gold mb-5">
              Contact
            </h3>
            <ul className="flex flex-col gap-3" role="list">
              <li>
                <a
                  href="https://wa.me/22900000000"
                  className="flex items-center gap-2 text-warm-gray hover:text-gold text-sm transition-colors"
                  aria-label="Contacter par WhatsApp"
                >
                  <Phone className="w-3.5 h-3.5 text-[#25D366]" />
                  +229 00 00 00 00
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact@amarabags.bj"
                  className="flex items-center gap-2 text-warm-gray hover:text-gold text-sm transition-colors"
                  aria-label="Envoyer un email"
                >
                  <Mail className="w-3.5 h-3.5 text-gold" />
                  contact@amarabags.bj
                </a>
              </li>
              <li className="flex items-start gap-2 text-warm-gray text-sm">
                <MapPin className="w-3.5 h-3.5 text-gold flex-shrink-0 mt-0.5" />
                <span>Quartier Jéricho, Cotonou, Bénin</span>
              </li>
              {infos.slice(0, 4).map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-warm-gray hover:text-gold text-sm transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 gold-border-t flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-warm-gray text-xs text-center sm:text-left">
            © {new Date().getFullYear()} AMARA Bags — Tous droits réservés.
            Fait avec ❤️ au Bénin.
          </p>

          <button
            onClick={scrollTop}
            aria-label="Retourner en haut de la page"
            className="w-9 h-9 flex items-center justify-center bg-gold text-ebony hover:bg-gold-light transition-colors rounded-sm flex-shrink-0"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
