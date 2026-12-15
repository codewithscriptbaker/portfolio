import Link from "next/link";
import { useRouter } from "next/router";

import ThemeToggle from "@/components/site/theme-toggle";
import { routes } from "@/data/navigationRoutes";
import { siteMetadata } from "@/data/siteMetaData.mjs";

export default function SiteHeader() {
  const router = useRouter();
  const onHome = router.pathname === "/";

  function navHref(href: string) {
    if (href.startsWith("#")) return onHome ? href : `/${href}`;
    return href;
  }

  function closeMobileNav() {
    const input = document.getElementById(
      "nav-toggle",
    ) as HTMLInputElement | null;
    if (input) input.checked = false;
  }

  return (
    <>
      <input
        className="nav-input"
        type="checkbox"
        id="nav-toggle"
        aria-label="Open menu"
        aria-controls="mobile-nav"
      />

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="container">
          <Link className="brand" href="/#top" aria-label="CleanCraft — home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/favicon.svg" alt="" width={28} height={28} />
            <span>{siteMetadata.companyName}</span>
          </Link>

          <nav className="nav" aria-label="Primary">
            <ul role="list">
              {routes.map((r) => {
                const onWork =
                  r.href === "#work" && router.pathname.startsWith("/work");
                return (
                  <li key={r.href}>
                    <a
                      href={navHref(r.href)}
                      aria-current={onWork ? "page" : undefined}
                    >
                      {r.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="header-actions">
            <ThemeToggle />
            <a className="btn btn-primary btn-sm" href={navHref("#contact")}>
              Start a project{" "}
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </a>
            <label className="icon-btn menu-btn" htmlFor="nav-toggle">
              <span className="visually-hidden">Menu</span>
              <svg
                className="i-menu"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 8h16M4 16h16" />
              </svg>
              <svg
                className="i-close"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </label>
          </div>
        </div>
      </header>

      <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile">
        <ol role="list">
          {routes.map((r) => (
            <li key={r.href}>
              <a href={navHref(r.href)} onClick={closeMobileNav}>
                {r.title}
              </a>
            </li>
          ))}
          <li>
            <a href={navHref("#contact")} onClick={closeMobileNav}>
              Contact
            </a>
          </li>
        </ol>
        <a
          className="btn btn-primary"
          href={navHref("#contact")}
          onClick={closeMobileNav}
        >
          Start a project{" "}
          <span className="arrow" aria-hidden="true">
            →
          </span>
        </a>
        <a className="link" href={`mailto:${siteMetadata.email}`}>
          {siteMetadata.email}
        </a>
      </nav>
    </>
  );
}
