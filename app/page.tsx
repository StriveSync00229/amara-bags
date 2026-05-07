import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import MarqueeStrip from "@/components/sections/MarqueeStrip";
import Stats from "@/components/sections/Stats";
import Collections from "@/components/sections/Collections";
import Products from "@/components/sections/Products";
import SavoirFaire from "@/components/sections/SavoirFaire";
import Materials from "@/components/sections/Materials";
import Customization from "@/components/sections/Customization";
import Gallery from "@/components/sections/Gallery";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MarqueeStrip />
        <Stats />
        <Collections />
        <Products />
        <SavoirFaire />
        <Materials />
        <Customization />
        <Gallery />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
