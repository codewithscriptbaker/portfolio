import Link from "next/link";

import { SERVICE_PAGES } from "@/data/service-pages";

export default function ServicesSection() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">
            <span className="idx">01</span> Services
          </p>
          <h2 id="services-title">
            What we design, build and <span className="serif">ship.</span>
          </h2>
          <p>
            AI apps, AI model integration, web apps and websites, delivered by
            one team from first idea to production.
          </p>
        </header>

        <ol className="services-list" role="list">
          {SERVICE_PAGES.map((s, i) => (
            <li className="service reveal" key={s.slug}>
              <span className="service-no">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="service-title">
                <h3>
                  <Link href={`/services/${s.slug}`}>{s.name}</Link>
                </h3>
                <p>{s.summary}</p>
                <Link
                  className="link service-link"
                  href={`/services/${s.slug}`}
                >
                  Explore {s.name} <span aria-hidden="true">→</span>
                </Link>
              </div>
              <div className="service-deliver">
                <h4>Typical deliverables</h4>
                <ul role="list">
                  {s.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
