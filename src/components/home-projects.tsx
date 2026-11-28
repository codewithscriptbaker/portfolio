import ScrollReveal from "@/animation/scroll-reveal";
import ProjectCard from "@/components/projects/project-card";
import { PROJECTS_CARD } from "@/data/projects";
import { siteMetadata } from "@/data/siteMetaData.mjs";

export default function HomeProjects() {
  return (
    <section
      id="work"
      className="relative isolate z-10 scroll-mt-28 border-t border-border/60 bg-background px-6 py-16 sm:px-14 sm:py-20 md:px-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <h2 className="text-xl font-semibold text-accent sm:text-3xl">
            Work
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
            Selected case studies — Transapp, Helix, and MediaPort for download,
            preview, and in-browser trim workflows
          </p>
        </ScrollReveal>

        <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:mt-10 sm:gap-y-8 md:gap-y-10 lg:grid-cols-2">
          {PROJECTS_CARD.map((card, index) => (
            <ProjectCard
              key={card.name}
              {...card}
              animationDelay={index * 0.05}
            />
          ))}
        </div>

        <ScrollReveal className="mt-8 sm:mt-10" delay={0.05}>
          <p className="text-center text-base text-foreground md:text-lg">
            More engineering work on{" "}
            <a
              href={`${siteMetadata.github}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-accent underline underline-offset-2 hover:text-accent/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              GitHub
            </a>
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
