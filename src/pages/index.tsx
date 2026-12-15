import Head from "next/head";
import { useEffect } from "react";

import { NextSeo } from "next-seo";

import AboutSection from "@/components/home/about-section";
import CapabilitiesSection from "@/components/home/capabilities-section";
import ContactSection from "@/components/home/contact-section";
import FactsSection from "@/components/home/facts-section";
import HeroSection from "@/components/home/hero-section";
import ProcessSection from "@/components/home/process-section";
import ServicesSection from "@/components/home/services-section";
import WorkSection from "@/components/home/work-section";
import { SERVICE_PAGES } from "@/data/service-pages";
import { siteMetadata } from "@/data/siteMetaData.mjs";
import { scrollToSection } from "@/hooks/useActiveSection";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${siteMetadata.siteUrl}/#organization`,
      name: siteMetadata.companyName,
      url: siteMetadata.siteUrl,
      logo: `${siteMetadata.siteUrl}${siteMetadata.siteLogo}`,
      image: `${siteMetadata.siteUrl}${siteMetadata.socialBanner}`,
      description: siteMetadata.description,
      email: siteMetadata.email,
      sameAs: [
        siteMetadata.github,
        siteMetadata.linkedin,
        siteMetadata.twitter,
      ].filter(Boolean),
      knowsAbout: [
        "AI app development",
        "LLM integration",
        "Web application development",
        "Website development",
        "Retrieval-augmented generation",
        "Offline AI",
        "Speech recognition",
        "Machine translation",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: SERVICE_PAGES.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.name,
            url: `${siteMetadata.siteUrl}/services/${s.slug}`,
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteMetadata.siteUrl}/#website`,
      name: siteMetadata.siteName,
      url: siteMetadata.siteUrl,
      inLanguage: siteMetadata.locale,
      publisher: { "@id": `${siteMetadata.siteUrl}/#organization` },
    },
  ],
};

export default function Home() {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      window.setTimeout(() => scrollToSection(hash), 100);
    }
  }, []);

  return (
    <>
      <NextSeo
        title={`${siteMetadata.companyName} | ${siteMetadata.tagline}`}
        description={siteMetadata.description}
        canonical={siteMetadata.siteUrl}
        openGraph={{
          url: siteMetadata.siteUrl,
          title: `${siteMetadata.companyName} — ${siteMetadata.tagline}`,
          description: siteMetadata.description,
          images: [
            {
              url: `${siteMetadata.siteUrl}${siteMetadata.twitterImage}`,
              width: 1024,
              height: 575,
              alt: `${siteMetadata.companyName} — AI & web development studio`,
            },
          ],
          siteName: siteMetadata.siteName,
          type: "website",
        }}
      />
      <Head>
        {siteMetadata.googleSiteVerification && (
          <meta
            name="google-site-verification"
            content={siteMetadata.googleSiteVerification}
          />
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>
      <HeroSection />
      <FactsSection />
      <ServicesSection />
      <WorkSection />
      <ProcessSection />
      <CapabilitiesSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
