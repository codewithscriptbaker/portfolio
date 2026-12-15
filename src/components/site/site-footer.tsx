import Link from "next/link";

import { PROJECTS_CARD } from "@/data/projects";
import { SERVICE_PAGES } from "@/data/service-pages";
import { siteMetadata } from "@/data/siteMetaData.mjs";
import { projectSlug } from "@/utility/project-slug";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link className="brand" href="/#top">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/favicon.svg" alt="" width={28} height={28} />
              <span>{siteMetadata.companyName}</span>
            </Link>
            <p>
              An AI and web development studio building AI apps, AI model
              integrations, custom web apps and websites.
            </p>
          </div>
          <nav className="footer-col" aria-labelledby="f-services">
            <h2 id="f-services">Services</h2>
            <ul role="list">
              {SERVICE_PAGES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav className="footer-col" aria-labelledby="f-explore">
            <h2 id="f-explore">Explore</h2>
            <ul role="list">
              <li>
                <Link href="/#services">Services</Link>
              </li>
              <li>
                <Link href="/#work">Work</Link>
              </li>
              <li>
                <Link href="/#process">Process</Link>
              </li>
              <li>
                <Link href="/#capabilities">Capabilities</Link>
              </li>
              <li>
                <Link href="/#about">About</Link>
              </li>
              <li>
                <Link href="/pricing">Pricing</Link>
              </li>
              <li>
                <Link href="/blog">Blog</Link>
              </li>
            </ul>
          </nav>
          <nav className="footer-col" aria-labelledby="f-work">
            <h2 id="f-work">Case studies</h2>
            <ul role="list">
              {PROJECTS_CARD.map((p) => (
                <li key={p.name}>
                  <Link href={`/work/${projectSlug(p.name)}`}>{p.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav className="footer-col" aria-labelledby="f-connect">
            <h2 id="f-connect">Connect</h2>
            <ul role="list">
              <li>
                <a href={`mailto:${siteMetadata.email}`}>Email</a>
              </li>
              <li>
                <a
                  href={siteMetadata.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </li>
              {siteMetadata.linkedin && (
                <li>
                  <a
                    href={siteMetadata.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                </li>
              )}
              {siteMetadata.twitter && (
                <li>
                  <a
                    href={siteMetadata.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    X / Twitter
                  </a>
                </li>
              )}
            </ul>
          </nav>
        </div>
        <p className="footer-word" aria-hidden="true">
          CleanCraft
        </p>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} CleanCraft · AI &amp; web development
            studio · <Link href="/privacy">Privacy</Link>
          </p>
          <a className="to-top" href="#top">
            Back to top{" "}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
