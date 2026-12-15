import { useEffect } from "react";

import { track } from "@vercel/analytics/react";

const LANDING_KEY = "cc_landing_page";

/** First page of the visit, so enquiries can be attributed to the page that brought the visitor. */
export function getLandingPage(): string {
  try {
    return sessionStorage.getItem(LANDING_KEY) ?? window.location.pathname;
  } catch {
    return window.location.pathname;
  }
}

function rememberLandingPage() {
  try {
    if (!sessionStorage.getItem(LANDING_KEY)) {
      sessionStorage.setItem(LANDING_KEY, window.location.pathname);
    }
  } catch {
    // Storage can be blocked (private mode); attribution falls back to the current page.
  }
}

export function trackEvent(
  name: string,
  props: Record<string, string | number | boolean> = {},
) {
  track(name, {
    page: window.location.pathname,
    landing: getLandingPage(),
    ...props,
  });
}

type LinkEvent = { name: string; props?: Record<string, string> };

function classifyLink(a: HTMLAnchorElement): LinkEvent | null {
  const href = a.getAttribute("href") ?? "";
  if (href.startsWith("mailto:")) return { name: "Email Click" };
  if (href.includes("#contact")) {
    return {
      name: "CTA Click",
      props: { label: (a.textContent ?? "").trim().slice(0, 60) },
    };
  }
  let url: URL;
  try {
    url = new URL(a.href);
  } catch {
    return null;
  }
  if (url.hostname === "github.com") {
    return { name: "Source Click", props: { url: url.href } };
  }
  if (
    url.hostname.endsWith(".cleancraft.dev") ||
    url.pathname.startsWith("/demo/")
  ) {
    return { name: "Demo Click", props: { url: url.href } };
  }
  return null;
}

/** Records CTA, email, demo and source-code clicks site-wide via one delegated listener. */
export function useClickTracking() {
  useEffect(() => {
    rememberLandingPage();

    function onClick(e: MouseEvent) {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const event = classifyLink(a as HTMLAnchorElement);
      if (event) trackEvent(event.name, event.props);
    }

    document.addEventListener("click", onClick, { capture: true });
    return () =>
      document.removeEventListener("click", onClick, { capture: true });
  }, []);
}
