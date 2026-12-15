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
import { siteMetadata } from "@/data/siteMetaData.mjs";
import { scrollToSection } from "@/hooks/useActiveSection";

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
              alt: `${siteMetadata.companyName} — production AI systems`,
            },
          ],
          siteName: siteMetadata.siteName,
          type: "website",
        }}
        twitter={{
          cardType: "summary_large_image",
        }}
        additionalMetaTags={[
          {
            property: "keywords",
            content:
              "CleanCraft, AI Engineering, Machine Learning, NLP, RAG, Document Intelligence, Whisper, NLLB, FastAPI, Django, Python, Next.js, Air-gapped AI",
          },
        ]}
      />
      <Head>
        {siteMetadata.googleSiteVerification && (
          <meta
            name="google-site-verification"
            content={siteMetadata.googleSiteVerification}
          />
        )}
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
