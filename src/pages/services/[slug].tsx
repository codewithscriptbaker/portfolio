import { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";

import { NextSeo } from "next-seo";

import { PROJECTS_CARD } from "@/data/projects";
import {
  SERVICE_PAGES,
  findServiceBySlug,
  type ServicePage,
} from "@/data/service-pages";
import { siteMetadata } from "@/data/siteMetaData.mjs";
import { ogImage } from "@/utility/og-image";
import { projectSlug } from "@/utility/project-slug";

type RelatedProject = { name: string; slug: string; pitch: string };

type Props = {
  service: ServicePage;
  related: RelatedProject[];
  others: { name: string; slug: string }[];
};

const PROCESS = ["Discover", "Prototype", "Build", "Launch", "Support"];

function serviceJsonLd(service: ServicePage) {
  const url = `${siteMetadata.siteUrl}/services/${service.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.name,
        serviceType: service.name,
        description: service.metaDescription,
        url,
        areaServed: "Worldwide",
        provider: { "@id": `${siteMetadata.siteUrl}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteMetadata.siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${siteMetadata.siteUrl}/#services`,
          },
          { "@type": "ListItem", position: 3, name: service.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };
}

export default function ServicePageView({ service, related, others }: Props) {
  const url = `${siteMetadata.siteUrl}/services/${service.slug}`;

  return (
    <>
      <NextSeo
        title={service.metaTitle}
        description={service.metaDescription}
        canonical={url}
        openGraph={{
          url,
          title: service.metaTitle,
          description: service.metaDescription,
          images: [ogImage(service.heading, "Service")],
          siteName: siteMetadata.siteName,
          type: "website",
        }}
      />
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(serviceJsonLd(service)),
          }}
        />
      </Head>

      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/#services">Services</Link>
            </li>
            <li>
              <span aria-current="page">{service.name}</span>
            </li>
          </ol>
        </nav>
      </div>

      <header className="cs-hero">
        <div className="grid-12 container">
          <p className="eyebrow" style={{ gridColumn: "1 / -1" }}>
            Service
          </p>
          <h1>{service.heading}</h1>
          <p className="cs-lead">{service.lead}</p>
          <div className="cs-actions">
            <Link className="btn btn-primary" href="/#contact">
              Start a project{" "}
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
            {related.length > 0 && (
              <a className="btn" href="#work">
                See related work
              </a>
            )}
          </div>
        </div>
      </header>

      <div className="cs-body">
        <div className="grid-12 container">
          <aside className="cs-aside" aria-label="Service facts">
            <dl>
              <div>
                <dt>Typical stack</dt>
                <dd>
                  <ul className="tag-list" role="list">
                    {service.stack.map((t) => (
                      <li key={t} className="tag">
                        {t}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div>
                <dt>Pricing</dt>
                <dd>
                  <Link className="link" href="/pricing">
                    How we price projects
                  </Link>
                </dd>
              </div>
              <div>
                <dt>Other services</dt>
                <dd style={{ display: "grid", gap: ".35rem" }}>
                  {others.map((o) => (
                    <Link
                      key={o.slug}
                      className="link"
                      href={`/services/${o.slug}`}
                    >
                      {o.name}
                    </Link>
                  ))}
                </dd>
              </div>
            </dl>
            <nav className="cs-toc" aria-label="On this page">
              <ol>
                <li>
                  <a href="#overview">Overview</a>
                </li>
                <li>
                  <a href="#offerings">What we build</a>
                </li>
                <li>
                  <a href="#use-cases">Use cases</a>
                </li>
                {related.length > 0 && (
                  <li>
                    <a href="#work">Related work</a>
                  </li>
                )}
                <li>
                  <a href="#faq">FAQ</a>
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
              <p>{service.intro}</p>
              <ol className="flow" role="list" aria-label="How we work">
                {PROCESS.flatMap((step, i) => {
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

            <section
              className="cs-block"
              id="offerings"
              aria-labelledby="h-offerings"
            >
              <h2 id="h-offerings">
                <span className="n">02</span>What we build
              </h2>
              <div className="features">
                {service.offerings.map((o, i) => (
                  <article key={o.title} className="feature text-only reveal">
                    <div className="feature-text">
                      <span className="k">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3>{o.title}</h3>
                      <p>{o.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section
              className="cs-block reveal"
              id="use-cases"
              aria-labelledby="h-use-cases"
            >
              <h2 id="h-use-cases">
                <span className="n">03</span>Use cases
              </h2>
              <div className="service-deliver svc-uses">
                <ul role="list">
                  {service.useCases.map((u) => (
                    <li key={u}>{u}</li>
                  ))}
                </ul>
              </div>
            </section>

            {related.length > 0 && (
              <section
                className="cs-block reveal"
                id="work"
                aria-labelledby="h-work"
              >
                <h2 id="h-work">
                  <span className="n">04</span>Related work
                </h2>
                <ul className="svc-related" role="list">
                  {related.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/work/${p.slug}`}>
                        <strong>{p.name}</strong>
                        <span>{p.pitch}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className="cs-block" id="faq" aria-labelledby="h-faq">
              <h2 id="h-faq">
                <span className="n">{related.length > 0 ? "05" : "04"}</span>
                Frequently asked questions
              </h2>
              <div className="svc-faq">
                {service.faqs.map((f) => (
                  <details key={f.question}>
                    <summary>
                      <h3>{f.question}</h3>
                    </summary>
                    <p>{f.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      <section className="cta-band">
        <div className="container">
          <h2>
            Ready to talk about your <strong>{service.name}</strong> project?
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
  paths: SERVICE_PAGES.map((s) => ({ params: { slug: s.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async (ctx) => {
  const service = findServiceBySlug(String(ctx.params?.slug ?? ""));
  if (!service) return { notFound: true };

  const related = service.relatedProjects
    .map((name) => PROJECTS_CARD.find((p) => p.name === name))
    .filter((p): p is (typeof PROJECTS_CARD)[number] => Boolean(p))
    .map((p) => ({ name: p.name, slug: projectSlug(p.name), pitch: p.pitch }));

  const others = SERVICE_PAGES.filter((s) => s.slug !== service.slug).map(
    (s) => ({ name: s.name, slug: s.slug }),
  );

  return { props: { service, related, others } };
};
