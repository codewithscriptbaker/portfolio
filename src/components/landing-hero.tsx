import { useState, type MouseEvent } from "react";

import FadeUp from "@/animation/fade-up";
import ContactFormModal from "@/components/contact-form/contact-form-modal";
import Button from "@/components/ui/button";
import { scrollToSection } from "@/hooks/useActiveSection";

export default function LandingHero() {
  const [isOpenModal, setIsOpenModal] = useState(false);

  const handleSectionLink = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    scrollToSection(href);
  };

  return (
    <>
      <section
        id="home"
        className="relative isolate z-10 bg-background px-6 pb-16 pt-10 sm:px-14 sm:pb-20 sm:pt-14 md:px-20 md:pb-24 md:pt-16"
      >
        <div className="mx-auto flex max-w-7xl items-center">
          <div className="w-full">
            <FadeUp duration={0.55}>
              <div className="mb-8 inline-flex items-center gap-2 rounded-md border border-accent/30 bg-accent/10 px-3.5 py-2 text-sm font-medium text-accent">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Accepting new projects · AI product engineering
              </div>
            </FadeUp>
            <FadeUp duration={0.55} delay={0.05}>
              <h1 className="bg-accent bg-clip-text py-1 text-4xl font-bold tracking-[-0.04em] text-transparent xs:text-5xl sm:py-2 sm:text-6xl md:text-7xl xl:text-8xl">
                CleanCraft
              </h1>
              <span className="mt-2 block text-lg font-semibold tracking-[-0.02em] text-zinc-900 dark:text-zinc-100 sm:mt-3 sm:text-xl md:text-3xl">
                Production AI systems for the real world
              </span>
            </FadeUp>
            <FadeUp duration={0.55} delay={0.15}>
              <p className="mt-7 max-w-3xl text-base font-medium leading-relaxed text-zinc-800 dark:text-zinc-200 sm:mt-9 sm:text-lg md:text-xl">
                We design and ship production AI for multilingual translation,
                speech transcription, document intelligence, and structured
                reporting — including air-gapped deployments. Stack includes{" "}
                <span className="font-semibold text-accent">Python</span>,{" "}
                <span className="font-semibold text-accent">
                  Django / FastAPI
                </span>
                , <span className="font-semibold text-accent">Whisper</span>,{" "}
                <span className="font-semibold text-accent">NLLB</span>,{" "}
                <span className="font-semibold text-accent">RAG</span>, and{" "}
                <span className="font-semibold text-accent">Next.js</span>.
              </p>
            </FadeUp>
            <FadeUp duration={0.55} delay={0.25}>
              <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-12 sm:gap-4">
                <Button variant="primary" onClick={() => setIsOpenModal(true)}>
                  Get a quote
                </Button>
                <Button
                  variant="secondary"
                  href="#work"
                  onClick={(event) => handleSectionLink(event, "#work")}
                >
                  View our work
                </Button>
                <Button
                  variant="tertiary"
                  href="#services"
                  onClick={(event) => handleSectionLink(event, "#services")}
                >
                  Our services
                </Button>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
      <ContactFormModal showModal={isOpenModal} setShowModal={setIsOpenModal} />
    </>
  );
}
