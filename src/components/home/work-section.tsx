import Link from "next/link";

import {
  PROJECT_FILTERS,
  PROJECTS_CARD,
  type PortfolioProject,
} from "@/data/projects";
import { siteMetadata } from "@/data/siteMetaData.mjs";
import { projectSlug } from "@/utility/project-slug";

function demoHost(url?: string) {
  if (!url) return "cleancraft.dev";
  try {
    return new URL(url).host;
  } catch {
    return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  }
}

function categoryLabel(p: PortfolioProject) {
  const map = { offline: "Offline AI", rag: "RAG", saas: "SaaS" } as const;
  return p.categories.map((c) => map[c]).join(" · ");
}

function FeaturedProject({
  project,
  index,
  flip,
}: {
  project: PortfolioProject;
  index: number;
  flip?: boolean;
}) {
  const slug = projectSlug(project.name);
  const href = `/work/${slug}`;
  const primary = project.imageUrl[0];
  const alt =
    project.featuredHover ?? project.imageUrl[1] ?? project.imageUrl[0];

  return (
    <article
      className={`project project-feature reveal${flip ? " flip" : ""}`}
      data-cat={project.categories.join(" ")}
      aria-labelledby={`p-${slug}`}
    >
      <Link
        className="shot has-chrome"
        href={href}
        aria-label={`${project.name} case study`}
      >
        <span className="shot-chrome" aria-hidden="true">
          <i />
          <i />
          <i />
          <span>{demoHost(project.demoHref ?? project.liveWebsiteHref)}</span>
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={primary}
          alt={project.imageAlt}
          width={1024}
          height={575}
          loading="lazy"
          decoding="async"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="alt-img"
          src={alt}
          alt=""
          width={1024}
          height={575}
          loading="lazy"
          decoding="async"
        />
        <span className="shot-hint" aria-hidden="true">
          Read case study ↗
        </span>
      </Link>
      <div className="project-body">
        <p className="project-meta">
          <span className="no">{String(index).padStart(2, "0")}</span>
          <span>
            {categoryLabel(project)}
            {project.featured ? " · Featured" : ""}
          </span>
        </p>
        <h3 id={`p-${slug}`}>
          <Link href={href}>{project.name}</Link>
        </h3>
        <p className="project-pitch">{project.pitch}</p>
        <p className="project-desc">{project.description}</p>
        <ul className="tag-list" role="list">
          {project.tags.map((t) => (
            <li
              key={t.label}
              className={t.kind === "badge" ? "tag tag-strong" : "tag"}
            >
              {t.label}
            </li>
          ))}
        </ul>
        {project.resultHighlight && (
          <p className="result">
            <b>Result</b>
            <span>{project.resultHighlight}</span>
          </p>
        )}
        <div className="project-links">
          <Link className="btn btn-sm" href={href}>
            Case study{" "}
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </Link>
          {project.demoHref && (
            <a
              className="link"
              href={project.demoHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live demo <span aria-hidden="true">↗</span>
              <span className="visually-hidden">(opens in new tab)</span>
            </a>
          )}
          <a
            className="link"
            href={project.sourceCodeHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            Source <span aria-hidden="true">↗</span>
            <span className="visually-hidden">(opens in new tab)</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export default function WorkSection() {
  const featured = PROJECTS_CARD.filter((p) => p.featured);
  const rest = PROJECTS_CARD.filter((p) => !p.featured);
  const counts = {
    all: PROJECTS_CARD.length,
    offline: PROJECTS_CARD.filter((p) => p.categories.includes("offline"))
      .length,
    rag: PROJECTS_CARD.filter((p) => p.categories.includes("rag")).length,
    saas: PROJECTS_CARD.filter((p) => p.categories.includes("saas")).length,
  };

  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">
            <span className="idx">02</span> Selected work
          </p>
          <h2 id="work-title">
            AI products and web platforms,{" "}
            <span className="serif">built for production.</span>
          </h2>
          <p>
            From private AI tools to multi-tenant SaaS. Every project below has
            a live demo or public source.
          </p>
        </header>

        <fieldset className="filters">
          <legend>Filter</legend>
          {PROJECT_FILTERS.map((f, i) => (
            <span key={f.id}>
              <input
                type="radio"
                name="filter"
                id={`f-${f.id}`}
                defaultChecked={i === 0}
              />
              <label htmlFor={`f-${f.id}`}>
                {f.label}{" "}
                <span className="count">
                  {counts[f.id as keyof typeof counts]}
                </span>
              </label>
            </span>
          ))}
        </fieldset>

        <div className="projects">
          {featured.map((p, i) => (
            <FeaturedProject
              key={p.name}
              project={p}
              index={i + 1}
              flip={i % 2 === 1}
            />
          ))}

          <ol className="project-index" role="list">
            {rest.map((p, i) => {
              const slug = projectSlug(p.name);
              const n = featured.length + i + 1;
              return (
                <li
                  key={p.name}
                  className="project project-row reveal"
                  data-cat={p.categories.join(" ")}
                >
                  <span className="no">{String(n).padStart(2, "0")}</span>
                  <h3>
                    <Link href={`/work/${slug}`}>{p.name}</Link>
                  </h3>
                  <p>{p.pitch}</p>
                  <ul className="tag-list row-tags" role="list">
                    {p.tags.slice(0, 2).map((t) => (
                      <li key={t.label} className="tag">
                        {t.label}
                      </li>
                    ))}
                  </ul>
                  <div className="thumb">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.rowThumb ?? p.imageUrl[0]}
                      alt=""
                      width={1024}
                      height={575}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="work-foot">
          <p>More engineering work is public on GitHub.</p>
          <a
            className="link"
            href={`${siteMetadata.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Browse repositories <span aria-hidden="true">↗</span>
            <span className="visually-hidden">(opens in new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
