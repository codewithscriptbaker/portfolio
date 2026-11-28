import { type MouseEvent } from "react";

import ScrollReveal from "@/animation/scroll-reveal";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import Button from "@/components/ui/button";
import { TEAM } from "@/data/team";
import { scrollToSection } from "@/hooks/useActiveSection";

export default function HomeTeam() {
  const handleContactClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    scrollToSection("#contact");
  };

  return (
    <section
      id="team"
      className="relative isolate z-10 scroll-mt-28 border-t border-border/60 bg-background px-6 py-16 sm:px-14 sm:py-20 md:px-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <h2 className="text-xl font-semibold text-accent sm:text-3xl">
            Team
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-300 sm:text-base">
            The people behind CleanCraft
          </p>
        </ScrollReveal>

        <div className="mt-8 grid gap-5 sm:mt-10 md:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((member) => (
            <ScrollReveal key={member.name}>
              <article className="h-full rounded-xl border border-accent/20 bg-white p-6 dark:bg-zinc-900">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-sm font-bold text-accent">
                  {member.name
                    .split(" ")
                    .map((part) => part[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-accent">
                  {member.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {member.bio}
                </p>
                <div className="mt-4 flex items-center gap-3">
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${member.name} on LinkedIn`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-accent transition-colors hover:bg-accent/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <LinkedinIcon className="h-4 w-4" />
                    </a>
                  )}
                  {member.github && (
                    <a
                      href={member.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${member.name} on GitHub`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-accent transition-colors hover:bg-accent/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <GithubIcon className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-8 sm:mt-10" delay={0.05}>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <p className="w-full text-center text-base text-foreground md:text-lg">
              Looking for a partner on offline AI, RAG, or NLP systems?
            </p>
            <Button
              variant="primary"
              href="/#contact"
              onClick={handleContactClick}
            >
              Start a project
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
