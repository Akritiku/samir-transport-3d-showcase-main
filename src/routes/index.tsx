
import { About } from "@/components/site/About";
import { BackToTop } from "@/components/site/BackToTop";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { Navbar } from "@/components/site/Navbar";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { Services } from "@/components/site/Services";
import { WhyUs } from "@/components/site/WhyUs";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Samir Transport — Building Material Supplier & Transport Services 24/7 in Maharashtra" },
      {
        name: "description",
        content:
          "Samir Transport supplies premium building materials — metal, sand, grit, rubble, morum, red soil — with reliable 24/7 transportation across Maharashtra.",
      },
      { property: "og:title", content: "Samir Transport — Building Materials & Transport 24/7" },
      {
        property: "og:description",
        content:
          "Trusted supplier of construction materials and transport services in Raigad, Maharashtra. Available 24/7.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [
  { rel: "canonical", href: "/" },

  // ✅ Google Fonts (fixed)
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },

  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700;800&family=Inter:wght@400;500;600;700&display=swap",
  },

  // ✅ Add favicon HERE
  { rel: "icon", href: "/favicon.ico" },
],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Samir Transport",
          email: "samirkadam3132@gmail.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "AT Sakadi",
            addressLocality: "Mahad",
            addressRegion: "Maharashtra",
            addressCountry: "IN",
          },
          areaServed: "Maharashtra",
          openingHours: "Mo-Su 00:00-23:59",
          description:
            "Building material supplier and transport service operating 24/7 across Maharashtra.",
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyUs />
      <Contact />
      <Footer />
      <BackToTop />
    </main>
  );
}
