import Head from "next/head";
import Link from "next/link";

import { NextSeo } from "next-seo";

import { SERVICE_PAGES } from "@/data/service-pages";
import { siteMetadata } from "@/data/siteMetaData.mjs";
import { ogImage } from "@/utility/og-image";

const ENGAGEMENTS = [
  {
    title: "Project-based",
    bestFor: "A clearly defined product, feature or website.",
    description:
      "We agree the scope, milestones and deliverables up front, then build in short milestones you can review. Ideal for MVPs, websites, and adding a specific AI feature to an existing app.",
  },
  {
    title: "Ongoing development",
    bestFor: "Products that keep evolving after launch.",
    description:
      "Dedicated development capacity each month for new features, improvements and experiments, prioritised with you every sprint. Ideal for SaaS products and AI features that need continuous tuning.",
  },
  {
    title: "Support & maintenance",
    bestFor: "Systems that are live and need to stay healthy.",
    description:
      "Monitoring, bug fixes, dependency and security updates, model and prompt updates, and small improvements. Available for systems we build and, after a review, for existing ones.",
  },
];

const COST_FACTORS = [
  "Scope: the number of features, user roles and screens",
  "AI approach: hosted APIs (OpenAI, Claude, Gemini) or self-hosted open-source models",
  "Integrations with existing systems, payment providers and third-party APIs",
  "Data readiness: how clean and accessible your documents and databases are",
  "Design: using an existing design system or creating a custom UI",
  "Security and compliance needs, including on-premise or air-gapped deployment",
  "Timeline: a faster schedule may need more people working in parallel",
];

const TIMELINES = [
  { label: "Landing page", value: "1–2 weeks" },
  { label: "Business website", value: "3–6 weeks" },
  { label: "AI MVP or prototype", value: "3–6 weeks" },
  { label: "AI feature in an existing app", value: "A few weeks" },
  { label: "Production AI app or web app", value: "2–4 months" },
];

const STEPS = [
  "Intro call",
  "Scope & estimate",
  "Build in milestones",
  "Launch & support",
];

const FAQS = [
  {
    question: "How much does it cost to build an AI app?",
    answer:
      "It depends mainly on scope, the AI approach and integrations. A focused MVP that uses a hosted model and one data source costs far less than a production system with self-hosted models, many integrations and strict security requirements. After a short call we send a fixed-scope estimate with milestones, so you know the cost before work starts.",
  },
  {
    question: "How much does a custom web app or website cost?",
    answer:
      "A landing page or business website is a much smaller project than a multi-tenant SaaS platform or a complex dashboard. The biggest cost drivers are the number of features and user roles, integrations, and whether a custom design is needed. We scope it with you and provide a clear estimate.",
  },
  {
    question: "Do you offer fixed-price projects?",
    answer:
      "Yes. For well-defined projects we agree the scope and price up front, broken into milestones. For products that will keep evolving, an ongoing development arrangement usually works better.",
  },
  {
    question: "What ongoing costs should I expect after launch?",
    answer:
      "Typically hosting, any third-party services, and AI usage. Hosted AI APIs charge per request or token, while self-hosted models need server or GPU capacity instead. We estimate these running costs during scoping and design to keep them predictable.",
  },
  {
    question: "Can you work within a fixed budget?",
    answer:
      "Often, yes. Tell us your budget and goals, and we'll suggest what can realistically be delivered: for example, a smaller first version that proves value before investing further.",
  },
  {
    question: "How do we get started?",
    answer:
      "Send a short brief through the contact form: what you want to build, who it's for and your timeline. We'll set up an introductory call, and there's no obligation to proceed.",
  },
];

function pricingJsonLd() {
  const url = `${siteMetadata.siteUrl}/pricing`;
  return {
    "@context": "https://schema.org",
    "@graph": [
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
            name: "Pricing & how we work",
            item: url,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };
}

export default function PricingPage() {
  const url = `${siteMetadata.siteUrl}/pricing`;
  const title = "AI & Web Development Pricing: How We Work | CleanCraft";
  const description =
    "How CleanCraft prices AI app, web app and website projects: engagement options, what affects cost, typical timelines and how to get a quote.";

  return (
    <>
      <NextSeo
        title={title}
        description={description}
        canonical={url}
        openGraph={{
          url,
          title,
          description,
          images: [ogImage("Pricing & how we work", "AI & web development")],
          siteName: siteMetadata.siteName,
          type: "website",
        }}
      />
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingJsonLd()) }}
        />
      </Head>

      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span aria-current="page">Pricing &amp; how we work</span>
            </li>
          </ol>
        </nav>
      </div>

      <header className="cs-hero">
        <div className="grid-12 container">
          <p className="eyebrow" style={{ gridColumn: "1 / -1" }}>
            Pricing &amp; how we work
          </p>
          <h1>How we price AI and web development projects</h1>
          <p className="cs-lead">
            Every project is different, so we quote based on your scope rather
            than a fixed price list. Here&apos;s how we work, what affects cost,
            and how long things usually take.
          </p>
          <div className="cs-actions">
            <Link className="btn btn-primary" href="/#contact">
              Get a quote{" "}
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </header>

      <div className="cs-body">
        <div className="grid-12 container">
          <aside className="cs-aside" aria-label="Services">
            <dl>
              <div>
                <dt>Services</dt>
                <dd style={{ display: "grid", gap: ".35rem" }}>
                  {SERVICE_PAGES.map((s) => (
                    <Link
                      key={s.slug}
                      className="link"
                      href={`/services/${s.slug}`}
                    >
                      {s.name}
                    </Link>
                  ))}
                </dd>
              </div>
            </dl>
            <nav className="cs-toc" aria-label="On this page">
              <ol>
                <li>
                  <a href="#engagements">Ways to work together</a>
                </li>
                <li>
                  <a href="#cost">What affects cost</a>
                </li>
                <li>
                  <a href="#timelines">Typical timelines</a>
                </li>
                <li>
                  <a href="#process">How a quote works</a>
                </li>
                <li>
                  <a href="#faq">FAQ</a>
                </li>
              </ol>
            </nav>
          </aside>

          <div className="cs-main">
            <section
              className="cs-block"
              id="engagements"
              aria-labelledby="h-engagements"
            >
              <h2 id="h-engagements">
                <span className="n">01</span>Ways to work together
              </h2>
              <div className="features">
                {ENGAGEMENTS.map((e, i) => (
                  <article key={e.title} className="feature text-only reveal">
                    <div className="feature-text">
                      <span className="k">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3>{e.title}</h3>
                      <p>
                        <strong>Best for:</strong> {e.bestFor}
                      </p>
                      <p>{e.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section
              className="cs-block reveal"
              id="cost"
              aria-labelledby="h-cost"
            >
              <h2 id="h-cost">
                <span className="n">02</span>What affects cost
              </h2>
              <p>
                These are the main factors we look at when estimating a project.
                Understanding them up front helps you decide what to build
                first.
              </p>
              <div className="service-deliver svc-uses">
                <ul role="list">
                  {COST_FACTORS.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            </section>

            <section
              className="cs-block reveal"
              id="timelines"
              aria-labelledby="h-timelines"
            >
              <h2 id="h-timelines">
                <span className="n">03</span>Typical timelines
              </h2>
              <p>
                Rough guides for a focused scope. We confirm the timeline for
                your project in the estimate.
              </p>
              <dl className="timeline-list">
                {TIMELINES.map((t) => (
                  <div key={t.label}>
                    <dt>{t.label}</dt>
                    <dd>{t.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section
              className="cs-block reveal"
              id="process"
              aria-labelledby="h-process"
            >
              <h2 id="h-process">
                <span className="n">04</span>How a quote works
              </h2>
              <p>
                Tell us what you want to build. After a short introductory call,
                we send a written estimate with scope, milestones and timeline,
                with no obligation to proceed.
              </p>
              <ol className="flow" role="list" aria-label="Quote process">
                {STEPS.flatMap((step, i) => {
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

            <section className="cs-block" id="faq" aria-labelledby="h-faq">
              <h2 id="h-faq">
                <span className="n">05</span>Frequently asked questions
              </h2>
              <div className="svc-faq">
                {FAQS.map((f) => (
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
            Get a clear estimate for <strong>your project</strong>.
          </h2>
          <Link className="btn btn-primary" href="/#contact">
            Get a quote{" "}
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
