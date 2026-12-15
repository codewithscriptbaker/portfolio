import { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";

import { NextSeo } from "next-seo";

import { PROJECTS_CARD, type PortfolioProject } from "@/data/projects";
import { siteMetadata } from "@/data/siteMetaData.mjs";
import { findProjectBySlug, projectSlug } from "@/utility/project-slug";

type Props = {
  project: PortfolioProject;
  index: number;
  next: { name: string; slug: string } | null;
};

const CAT_LABEL: Record<string, string> = {
  offline: "Offline AI",
  rag: "RAG",
  saas: "SaaS",
};

function demoHost(url?: string) {
  if (!url) return "cleancraft.dev";
  try {
    return new URL(url).host;
  } catch {
    return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  }
}

export default function CaseStudyPage({ project, index, next }: Props) {
  const slug = projectSlug(project.name);
  const catLabel = project.categories.map((c) => CAT_LABEL[c] ?? c).join(" · ");
  const cover = project.imageUrl[0];
  const coverCaption = project.captions?.[0];

  return (
    <>
      <NextSeo
        title={`${project.name} case study — ${siteMetadata.companyName}`}
        description={project.description}
        canonical={`${siteMetadata.siteUrl}/work/${slug}`}
        openGraph={{
          url: `${siteMetadata.siteUrl}/work/${slug}`,
          title: `${project.name} — ${siteMetadata.companyName}`,
          description: project.pitch,
          images: [
            {
              url: `${siteMetadata.siteUrl}${cover}`,
              alt: project.imageAlt,
            },
          ],
          siteName: siteMetadata.siteName,
          type: "article",
        }}
      />
      <Head>
        <meta name="theme-color" content="#0e0d0c" />
      </Head>

      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/#work">Work</Link>
            </li>
            <li>
              <span aria-current="page">{project.name}</span>
            </li>
          </ol>
        </nav>
      </div>

      <header className="cs-hero">
        <div className="grid-12 container">
          <p className="eyebrow" style={{ gridColumn: "1 / -1" }}>
            <span className="idx">{String(index + 1).padStart(2, "0")}</span>{" "}
            Case study · {catLabel}
          </p>
          <h1>{project.name}</h1>
          <p className="cs-lead">{project.pitch}</p>
          <div className="cs-actions">
            {project.demoHref && (
              <a
                className="btn btn-primary"
                href={project.demoHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                Try live demo <span aria-hidden="true">↗</span>
                <span className="visually-hidden">(opens in new tab)</span>
              </a>
            )}
            <a
              className="btn"
              href={project.sourceCodeHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Source code <span aria-hidden="true">↗</span>
              <span className="visually-hidden">(opens in new tab)</span>
            </a>
          </div>
        </div>
      </header>

      <div className="container">
        <div className="shot has-chrome cs-cover">
          <span className="shot-chrome" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>{demoHost(project.demoHref ?? project.liveWebsiteHref)}</span>
          </span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cover}
            alt={coverCaption ?? project.imageAlt}
            width={1024}
            height={575}
            decoding="async"
          />
        </div>
      </div>

      <div className="cs-body">
        <div className="grid-12 container">
          <aside className="cs-aside" aria-label="Project facts">
            <dl>
              <div>
                <dt>Category</dt>
                <dd>{catLabel}</dd>
              </div>
              {project.deployment && (
                <div>
                  <dt>Deployment</dt>
                  <dd>{project.deployment}</dd>
                </div>
              )}
              <div>
                <dt>Stack</dt>
                <dd>
                  <ul className="tag-list" role="list">
                    {project.tags.map((t) => (
                      <li key={t.label} className="tag">
                        {t.label}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div>
                <dt>Links</dt>
                <dd style={{ display: "grid", gap: ".35rem" }}>
                  {project.demoHref && (
                    <a
                      className="link"
                      href={project.demoHref}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live demo <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  <a
                    className="link"
                    href={project.sourceCodeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub <span aria-hidden="true">↗</span>
                  </a>
                </dd>
              </div>
            </dl>
            <nav className="cs-toc" aria-label="On this page">
              <ol>
                <li>
                  <a href="#overview">Overview</a>
                </li>
                {project.workflowSteps && project.workflowSteps.length > 0 && (
                  <li>
                    <a href="#workflow">System workflow</a>
                  </li>
                )}
                {project.features && project.features.length > 0 && (
                  <li>
                    <a href="#features">Key features</a>
                  </li>
                )}
                <li>
                  <a href="#screens">All screens</a>
                </li>
              </ol>
            </nav>
          </aside>

          <div className="cs-main">
            <section
              className="cs-block reveal"
              id="overview"
              aria-labelledby="h-overview"
            >
              <h2 id="h-overview">
                <span className="n">01</span>Overview
              </h2>
              <p>{project.description}</p>
              {project.caseStudy && (
                <div className="psr" style={{ marginTop: "var(--sp-6)" }}>
                  <div>
                    <h3>Problem</h3>
                    <p>{project.caseStudy.problem}</p>
                  </div>
                  <div>
                    <h3>Approach</h3>
                    <p>{project.caseStudy.approach}</p>
                  </div>
                  <div>
                    <h3>Result</h3>
                    <p>{project.caseStudy.result}</p>
                  </div>
                </div>
              )}
            </section>

            {project.workflowSteps && project.workflowSteps.length > 0 && (
              <section
                className="cs-block reveal"
                id="workflow"
                aria-labelledby="h-workflow"
              >
                <h2 id="h-workflow">
                  <span className="n">02</span>System workflow
                </h2>
                <ol className="flow" role="list" aria-label="Workflow steps">
                  {project.workflowSteps.flatMap((step, i) => {
                    const chip = <li key={step}>{step}</li>;
                    if (i === 0) return [chip];
                    return [
                      <li
                        key={`${step}-arrow`}
                        className="arrow"
                        aria-hidden="true"
                      >
                        →
                      </li>,
                      chip,
                    ];
                  })}
                </ol>
              </section>
            )}

            {project.features && project.features.length > 0 && (
              <section
                className="cs-block"
                id="features"
                aria-labelledby="h-features"
              >
                <h2 id="h-features">
                  <span className="n">
                    {project.workflowSteps?.length ? "03" : "02"}
                  </span>
                  Key features
                </h2>
                <div className="features">
                  {project.features.map((f, i) => {
                    const textOnly = Boolean(f.textOnly);
                    const imgIdx = f.imageIndex ?? i;
                    const img = textOnly ? undefined : project.imageUrl[imgIdx];
                    const caption = textOnly
                      ? undefined
                      : project.captions?.[imgIdx];
                    return (
                      <article
                        key={f.title}
                        className={`feature reveal${img ? "" : " text-only"}`}
                      >
                        <div className="feature-text">
                          <span className="k">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <h3>{f.title}</h3>
                          <p>{f.description}</p>
                        </div>
                        {img && (
                          <figure>
                            <div className="shot">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={img}
                                alt={`${project.name}: ${f.title}`}
                                width={1024}
                                height={575}
                                loading="lazy"
                                decoding="async"
                              />
                            </div>
                            {caption && <figcaption>{caption}</figcaption>}
                          </figure>
                        )}
                      </article>
                    );
                  })}
                </div>
              </section>
            )}

            <section
              className="cs-block"
              id="screens"
              aria-labelledby="h-screens"
            >
              <h2 id="h-screens">
                <span className="n">
                  {project.workflowSteps?.length
                    ? project.features?.length
                      ? "04"
                      : "03"
                    : project.features?.length
                    ? "03"
                    : "02"}
                </span>
                All screens
              </h2>
              <div className="gallery">
                {project.imageUrl.map((src, i) => (
                  <figure key={src}>
                    <div className="shot">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={src}
                        alt={
                          project.captions?.[i] ??
                          `${project.name} screenshot ${i + 1}`
                        }
                        width={1024}
                        height={575}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    {project.captions?.[i] && (
                      <figcaption>{project.captions[i]}</figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      {next && (
        <nav className="cs-next" aria-label="Next case study">
          <div className="container">
            <Link href={`/work/${next.slug}`}>
              <span className="eyebrow">Next case study</span>
              <strong>{next.name}</strong>
              <svg
                viewBox="0 0 48 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2 12h42M34 3l10 9-10 9" />
              </svg>
            </Link>
          </div>
        </nav>
      )}

      <section className="cta-band">
        <div className="container">
          <h2>
            Need something like <strong>{project.name}</strong> for your team?
          </h2>
          <Link className="btn btn-primary" href="/#contact">
            Start a project{" "}
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: PROJECTS_CARD.map((p) => ({
    params: { slug: projectSlug(p.name) },
  })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async (ctx) => {
  const slug = String(ctx.params?.slug ?? "");
  const index = PROJECTS_CARD.findIndex((p) => projectSlug(p.name) === slug);
  const project = findProjectBySlug(PROJECTS_CARD, slug);
  if (!project || index < 0) return { notFound: true };

  const nextProject = PROJECTS_CARD[(index + 1) % PROJECTS_CARD.length];
  return {
    props: {
      project,
      index,
      next:
        nextProject.name === project.name
          ? null
          : { name: nextProject.name, slug: projectSlug(nextProject.name) },
    },
  };
};
