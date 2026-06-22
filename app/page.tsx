import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import { Marquee } from "@/components/site/marquee";
import { Concept } from "@/components/site/concept";
import { MenuSection } from "@/components/site/menu-section";
import { Location } from "@/components/site/location";
import { Footer } from "@/components/site/footer";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: site.name,
  servesCuisine: ["Brunch", "Café", "Pequeno-almoço"],
  priceRange: "€€",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    postalCode: site.address.postal,
    addressLocality: "Lisboa",
    addressRegion: "Telheiras",
    addressCountry: "PT",
  },
  url: "https://woodcoffeebrunch.pt",
  telephone: site.phoneDisplay,
  sameAs: [site.links.instagram, site.links.theFork],
  acceptsReservations: site.links.theFork,
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Concept />
        <MenuSection />
        <Location />
      </main>
      <Footer />
    </>
  );
}
