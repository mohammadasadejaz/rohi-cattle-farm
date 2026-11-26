import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Phone, MessageCircle } from "lucide-react";

import { getPublicSiteData } from "@/lib/public-data-browser";
import { SITE_URL, telHref, whatsappHref, type SiteSettings } from "@/lib/site";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Animals } from "@/components/site/Animals";
import { AvailabilityNotice } from "@/components/site/AvailabilityNotice";
import { Services } from "@/components/site/Services";
import { EmbryoTransfer } from "@/components/site/EmbryoTransfer";
import { Agriculture } from "@/components/site/Agriculture";
import { Gallery } from "@/components/site/Gallery";
import { BookingForm } from "@/components/site/BookingForm";
import { ContactLocation } from "@/components/site/ContactLocation";
import { SiteFooter } from "@/components/site/SiteFooter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Iqbal Cattle Farm (Rohi) | Cholistani Cattle, Qurbani Animals in Bahawalpur",
      },
      {
        name: "description",
        content:
          "Iqbal Cattle Farm (Rohi), Yazman, Bahawalpur — premium Cholistani bulls, Brahman & Gir cattle, Kajla and Bungi sheep, Makhi Cheeni, Rajanpuri and Kamori goats for Qurbani, meat and breeding.",
      },
      {
        name: "keywords",
        content:
          "Iqbal Cattle Farm, Iqbal Cattle Farm Rohi, Cholistani cattle Bahawalpur, Cholistani bulls, Qurbani animals Bahawalpur, Qurbani cattle Bahawalpur, Kajla sheep, Bungi sheep, Makhi Cheeni goats, Rajanpuri goats, Kamori goats, cattle farm Yazman, livestock farm Bahawalpur",
      },
      {
        property: "og:title",
        content: "Iqbal Cattle Farm (Rohi) — The Spirit of Cholistan, Delivered.",
      },
      {
        property: "og:description",
        content:
          "Premium livestock from the heart of Cholistan — Qurbani, meat and breeding animals from Yazman, Bahawalpur.",
      },
      {
        name: "twitter:title",
        content: "Iqbal Cattle Farm (Rohi) — The Spirit of Cholistan, Delivered.",
      },
      {
        name: "twitter:description",
        content:
          "Premium Cholistani cattle, sheep and goats for Qurbani, meat and breeding in Bahawalpur.",
      },
      { property: "og:url", content: `${SITE_URL}/` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
  }),
  component: Index,
  errorComponent: () => (
    <div className="grid min-h-screen place-items-center p-6 text-center">
      <p className="text-muted-foreground">
        The website content could not be loaded. Please refresh the page.
      </p>
    </div>
  ),
});

function Index() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["site-data"],
    queryFn: getPublicSiteData,
    staleTime: 30_000,
  });

  if (isLoading) {
    return <div className="grid min-h-screen place-items-center text-muted-foreground">Loading...</div>;
  }

  if (error || !data) {
    return (
      <div className="grid min-h-screen place-items-center p-6 text-center">
        <p className="max-w-lg text-muted-foreground">
          {error instanceof Error ? error.message : "The website content could not be loaded. Please refresh the page."}
        </p>
      </div>
    );
  }

  const settings = data.settings as SiteSettings | null;

  if (!settings) {
    return (
      <div className="grid min-h-screen place-items-center p-6 text-center text-muted-foreground">
        Website content is being set up.
      </div>
    );
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: settings.farm_name,
    description: settings.hero_description,
    telephone: `+${settings.phone.replace(/^0/, "92")}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address,
      addressLocality: "Yazman",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
  };

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          // Escape "<" so an admin-entered value cannot break out of this script tag.
          __html: JSON.stringify(structuredData)
            .split("<")
            .join(String.fromCharCode(92) + "u003c"),
        }}
      />
      <SiteHeader settings={settings} />
      <main>
        <Hero settings={settings} />
        <section className="relative z-10 -mt-8 px-6 md:-mt-12">
          <div className="mx-auto grid max-w-6xl gap-6 border border-border/80 bg-card/90 p-6 shadow-[var(--shadow-lift)] backdrop-blur-xl md:grid-cols-[0.8fr_1.7fr_0.8fr] md:items-center md:p-10">
            <p className="eyebrow">The farm, reimagined</p>
            <p className="font-display text-2xl leading-tight md:text-4xl">
              Livestock with a sense of place, selected with patience and raised with purpose.
            </p>
            <a href="#animals" className="text-sm font-semibold uppercase tracking-[0.16em] text-primary hover:underline">
              Explore the collection ↗
            </a>
          </div>
        </section>
        <About settings={settings} />
        <Animals
          settings={settings}
          breeds={data.breeds}
          animals={data.animals}
          cards={data.animalCards}
        />
        <AvailabilityNotice />
        <Agriculture settings={settings} />
        <Services settings={settings} services={data.services} />
        <EmbryoTransfer settings={settings} />
        <Gallery images={data.gallery} />
        <BookingForm settings={settings} breeds={data.breeds} />
        <ContactLocation settings={settings} />
      </main>
      <SiteFooter settings={settings} />

      {/* Mobile quick actions */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-px border-t border-border bg-border sm:hidden">
        <a
          href={telHref(settings.phone)}
          className="flex items-center justify-center gap-2 bg-card py-3 text-sm font-medium"
        >
          <Phone className="h-4 w-4" /> Call Now
        </a>
        <a
          href={whatsappHref(settings.whatsapp)}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2 bg-primary py-3 text-sm font-medium text-primary-foreground"
        >
          <MessageCircle className="h-4 w-4" /> WhatsApp
        </a>
      </div>
      <div className="h-12 sm:hidden" />
    </div>
  );
}
