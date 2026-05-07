import type { Metadata } from "next";
import { Bodoni_Moda, Jost } from "next/font/google";
import "./globals.css";

const bodoniModa = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "AMARA Bags — Maroquinerie Artisanale Africaine | Sacs Cuir Sur-Mesure",
  description:
    "Créateur de sacs artisanaux haut de gamme au Bénin. Sacs à main, tote bags, pochettes et accessoires en cuir naturel. Service sur-mesure disponible.",
  keywords: [
    "sac artisanal Bénin",
    "maroquinerie africaine",
    "sac cuir sur-mesure",
    "sac à main luxe",
    "artisanat africain",
    "Cotonou",
    "sac wax kente",
  ],
  openGraph: {
    title: "AMARA Bags — L'Artisanat Africain Réinventé",
    description: "Maroquinerie haut de gamme, 100% fait main au Bénin",
    type: "website",
    locale: "fr_BJ",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${bodoniModa.variable} ${jost.variable} scroll-smooth`}
    >
      <body className="bg-ebony text-ivory min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
