import { useState } from "react";
import Link from "next/link";

import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown, FiExternalLink, FiPlay } from "react-icons/fi";

import { scrollViewport } from "@/animation/scroll-reveal";
import type { PortfolioProject } from "@/data/projects";
import { GithubIcon } from "@/components/icons";
import { classNames } from "@/utility/classNames";

export type ProjectCardProps = PortfolioProject & {
  animationDelay?: number;
  variant?: "featured" | "compact";
};

export default function ProjectCard({
  variant = "compact",
  animationDelay = 0,
  ...project
}: ProjectCardProps) {
  const [open, setOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const isFeatured = variant === "featured";
  const hasCaseStudy = Boolean(project.caseStudy);
  const hasGallery = project.imageUrl.length > 1;
  const caption =
    project.captions?.[activeImage] ??
    `${project.name} screenshot ${activeImage + 1}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={scrollViewport}
      transition={{
        duration: 0.45,
        ease: "easeOut",
        delay: animationDelay,
      }}
      className="flex h-full flex-col overflow-hidden rounded-[14px] border border-border bg-background"
    >
      <div
        className={classNames("bg-muted", isFeatured ? "p-4 pb-0" : "p-3 pb-0")}
      >
        <div
          className={classNames(
            "relative overflow-hidden rounded-t-[10px] border border-b-0 border-border bg-muted/80",
            isFeatured ? "aspect-[16/10]" : "aspect-[16/9]",
          )}
        >
          <div className="flex h-6 items-center gap-1.5 border-b border-border bg-muted px-2.5">
            <span className="h-2 w-2 rounded-full bg-border" />
            <span className="h-2 w-2 rounded-full bg-border" />
            <span className="h-2 w-2 rounded-full bg-border" />
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={project.imageUrl[activeImage]}
            src={project.imageUrl[activeImage]}
            alt={`${project.imageAlt} (${activeImage + 1} of ${
              project.imageUrl.length
            })`}
            className="h-[calc(100%-1.5rem)] w-full object-cover object-top"
            loading="lazy"
          />
        </div>

        {isFeatured && hasGallery && (
          <>
            <div
              className="flex gap-2 bg-muted px-4 py-2.5"
              role="group"
              aria-label={`${project.name} screenshots`}
            >
              {project.imageUrl.slice(0, 4).map((src, index) => (
                <button
                  key={src}
                  type="button"
                  aria-label={
                    project.captions?.[index] ?? `Screenshot ${index + 1}`
                  }
                  aria-current={activeImage === index ? "true" : undefined}
                  onClick={() => setActiveImage(index)}
                  className={classNames(
                    "h-8 w-11 overflow-hidden rounded-[5px] border-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                    activeImage === index
                      ? "border-accent"
                      : "border-transparent opacity-70 hover:opacity-100",
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt=""
                    className="h-full w-full object-cover object-top"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
            <p className="m-0 bg-muted px-4 pb-2.5 text-xs text-muted-foreground">
              {caption}
            </p>
          </>
        )}
      </div>

      <div
        className={classNames(
          "flex flex-1 flex-col gap-3",
          isFeatured ? "p-[22px]" : "p-[18px]",
        )}
      >
        <h3
          className={classNames(
            "font-semibold tracking-tight text-foreground",
            isFeatured ? "text-2xl" : "text-lg",
          )}
        >
          {project.name}
        </h3>

        <p
          className={classNames(
            "m-0 leading-relaxed text-muted-foreground",
            isFeatured ? "text-base" : "text-sm",
          )}
        >
          {project.pitch}
        </p>

        <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
          {project.tags.map((tag) => (
            <li
              key={tag.label}
              className={classNames(
                "rounded-md px-2.5 py-0.5 text-[13px]",
                tag.kind === "badge"
                  ? "bg-accent/10 text-accent"
                  : "border border-border text-muted-foreground",
              )}
            >
              {tag.label}
            </li>
          ))}
        </ul>

        {isFeatured && project.resultHighlight && (
          <p className="m-0 border-l-[3px] border-accent bg-muted px-3.5 py-3 text-sm leading-relaxed text-foreground">
            <span className="font-semibold">Result:</span>{" "}
            {project.resultHighlight}
          </p>
        )}

        {hasCaseStudy && (
          <div>
            <AnimatePresence initial={false}>
              {open && project.caseStudy && (
                <motion.dl
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="mb-3 space-y-3 overflow-hidden rounded-lg border border-border bg-muted/60 p-3 text-sm"
                >
                  <div>
                    <dt className="font-semibold text-accent">Problem</dt>
                    <dd className="mt-1 text-muted-foreground">
                      {project.caseStudy.problem}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-accent">Approach</dt>
                    <dd className="mt-1 text-muted-foreground">
                      {project.caseStudy.approach}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-accent">Result</dt>
                    <dd className="mt-1 text-muted-foreground">
                      {project.caseStudy.result}
                    </dd>
                  </div>
                </motion.dl>
              )}
            </AnimatePresence>
          </div>
        )}

        <div className="mt-auto flex flex-wrap gap-2.5 pt-1.5">
          {project.demoHref &&
            (project.demoHref.startsWith("http") ? (
              <a
                href={project.demoHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-accent bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground transition-[filter] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <FiPlay className="h-4 w-4" aria-hidden />
                {project.demoLabel ?? "Try interactive demo"}
              </a>
            ) : (
              <Link
                href={project.demoHref}
                className="inline-flex items-center gap-1.5 rounded-lg border border-accent bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground transition-[filter] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <FiPlay className="h-4 w-4" aria-hidden />
                {project.demoLabel ?? "Try interactive demo"}
              </Link>
            ))}
          {hasCaseStudy && (
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className={classNames(
                "inline-flex items-center gap-1.5 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                project.demoHref
                  ? "border-border text-foreground hover:border-accent/40 hover:bg-muted"
                  : "border-accent bg-accent text-accent-foreground hover:brightness-110",
              )}
            >
              {open ? "Hide case study" : "Read case study"}
              <FiChevronDown
                className={classNames(
                  "h-4 w-4 transition-transform",
                  open && "rotate-180",
                )}
              />
            </button>
          )}
          <a
            href={project.sourceCodeHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent/40 hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <GithubIcon className="h-4 w-4" />
            Source code
          </a>
          {project.liveWebsiteHref && (
            <a
              href={project.liveWebsiteHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent/40 hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <FiExternalLink className="h-4 w-4" />
              Live
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
