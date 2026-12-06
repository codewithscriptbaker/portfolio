import { useMemo, useState } from "react";

import ScrollReveal from "@/animation/scroll-reveal";
import ProjectCard from "@/components/projects/project-card";
import {
  PROJECT_FILTERS,
  PROJECTS_CARD,
  type ProjectFilterId,
} from "@/data/projects";
import { siteMetadata } from "@/data/siteMetaData.mjs";
import { classNames } from "@/utility/classNames";

export default function HomeProjects() {
  const [filter, setFilter] = useState<ProjectFilterId>("all");

  const { featured, more } = useMemo(() => {
    const matches = PROJECTS_CARD.filter(
      (project) => filter === "all" || project.categories.includes(filter),
    );
    return {
      featured: matches.filter((project) => project.featured),
      more: matches.filter((project) => !project.featured),
    };
  }, [filter]);

  const isEmpty = featured.length === 0 && more.length === 0;

  return (
    <section
      id="work"
      className="relative isolate z-10 scroll-mt-28 border-t border-border/60 bg-background px-6 py-16 sm:px-14 sm:py-20 md:px-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl xl:max-w-[1120px]">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-5">
          <ScrollReveal>
            <h2 className="text-[clamp(1.75rem,4vw,2.5rem)] font-semibold tracking-tight text-foreground">
              Work
            </h2>
            <p className="mt-2.5 max-w-[56ch] text-base leading-relaxed text-muted-foreground">
              AI products built for teams that can&apos;t send data to the
              cloud, plus the platforms around them.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.04}>
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter projects"
            >
              {PROJECT_FILTERS.map((chip) => {
                const pressed = filter === chip.id;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    aria-pressed={pressed}
                    onClick={() => setFilter(chip.id)}
                    className={classNames(
                      "rounded-full border px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                      pressed
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-border bg-transparent text-foreground hover:border-accent/40 hover:bg-muted",
                    )}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>
        </div>

        {isEmpty ? (
          <p className="rounded-[14px] border border-dashed border-border px-5 py-10 text-center text-sm text-muted-foreground">
            No projects in this category yet.
          </p>
        ) : (
          <>
            {featured.length > 0 && (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {featured.map((card, index) => (
                  <ProjectCard
                    key={card.name}
                    {...card}
                    variant="featured"
                    animationDelay={index * 0.05}
                  />
                ))}
              </div>
            )}

            {more.length > 0 && (
              <div
                className={classNames(
                  "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3",
                  featured.length > 0 && "mt-5",
                )}
              >
                {more.map((card, index) => (
                  <ProjectCard
                    key={card.name}
                    {...card}
                    variant="compact"
                    animationDelay={0.08 + index * 0.04}
                  />
                ))}
              </div>
            )}
          </>
        )}

        <ScrollReveal className="mt-7" delay={0.05}>
          <p className="text-[15px] text-muted-foreground">
            More engineering work on{" "}
            <a
              href={`${siteMetadata.github}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-accent hover:text-accent/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              GitHub
            </a>
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
