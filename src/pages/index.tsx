import Head from "next/head";
import { useEffect } from "react";

import { NextSeo } from "next-seo";

import LandingHero from "@/components/landing-hero";
import HomeAbout from "@/components/home-about";
import HomeServices from "@/components/home-services";
import SkillsShowcase from "@/components/skills/skills-showcase";
import HomeProjects from "@/components/home-projects";
import HomeTestimonials from "@/components/home-testimonials";
import HomeTeam from "@/components/home-team";
import { SKILLS_DATA } from "@/data/skills";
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
      <LandingHero />
      <HomeAbout />
      <HomeServices />
      <SkillsShowcase skills={SKILLS_DATA} />
      <HomeProjects />
      <HomeTestimonials />
      <HomeTeam />
    </>
  );
}
