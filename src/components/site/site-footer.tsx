import Link from "next/link";

import { PROJECTS_CARD } from "@/data/projects";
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
              An AI engineering studio building production AI for offline
              translation, speech, document intelligence, and secure
              deployments.
            </p>
          </div>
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
              <li>
                <a
                  href={siteMetadata.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={siteMetadata.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  X / Twitter
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <p className="footer-word" aria-hidden="true">
          CleanCraft
        </p>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} CleanCraft · Production AI systems</p>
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
