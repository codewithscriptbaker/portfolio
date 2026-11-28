import ScrollReveal from "@/animation/scroll-reveal";
import ContactButton from "@/components/contact-form/contact-button";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/icons";
import { siteMetadata } from "@/data/siteMetaData.mjs";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative isolate z-10 flex w-full scroll-mt-28 flex-col items-center gap-8 border-t border-border/60 bg-background px-6 py-14 sm:gap-10 sm:px-14 sm:py-16 md:px-20 md:py-20"
    >
      <ScrollReveal className="w-full max-w-7xl">
        <div className="mx-auto flex w-full flex-col items-center gap-5 rounded-2xl bg-accent p-6 text-background sm:gap-6 sm:p-8 md:gap-8 md:p-10 lg:p-12">
          <div className="text-center">
            <span className="inline-block rounded-full bg-background px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent md:text-sm">
              Contact
            </span>
            <p className="mx-auto mt-4 max-w-xl text-sm text-background sm:text-base">
              Tell us about your AI product, offline deployment, or NLP
              challenge — CleanCraft is ready to help.
            </p>
          </div>
          <p className="text-center text-lg font-semibold sm:text-2xl lg:text-3xl">
            {siteMetadata.email}
          </p>
          <ContactButton />
        </div>
      </ScrollReveal>

      <div className="flex w-full flex-col items-center justify-between gap-8 text-center md:flex-row md:justify-between lg:mx-auto lg:max-w-7xl">
        <span className="text-foreground">
          ©2026 {siteMetadata.companyName} · Production AI systems
        </span>
        <div className="flex gap-8">
          <a
            href={siteMetadata.github}
            target="_blank"
            rel="noreferrer"
            className="h-6 w-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-label="GitHub"
          >
            <GithubIcon className="text-accent transition-colors duration-150 hover:text-accent/80" />
          </a>
          <a
            href={siteMetadata.twitter}
            target="_blank"
            rel="noreferrer"
            className="h-6 w-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-label="Twitter"
          >
            <TwitterIcon className="text-accent transition-colors duration-150 hover:text-accent/80" />
          </a>
          <a
            href={siteMetadata.linkedin}
            target="_blank"
            rel="noreferrer"
            className="h-6 w-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="text-accent transition-colors duration-150 hover:text-accent/80" />
          </a>
        </div>
      </div>
    </footer>
  );
}
