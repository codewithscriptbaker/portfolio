import Link from "next/link";
import { FormEvent, useState } from "react";

import { siteMetadata } from "@/data/siteMetaData.mjs";
import { trackEvent } from "@/utility/analytics";

type Status = "idle" | "loading" | "ok" | "err";

export default function ContactSection() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot
    if ((data.get("website") as string)?.trim()) return;

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const area = String(data.get("area") ?? "").trim();
    const messageRaw = String(data.get("message") ?? "").trim();
    const message = area ? `[${area}]\n\n${messageRaw}` : messageRaw;

    setStatus("loading");
    setErrorMsg("");
    try {
      const response = await fetch("/api/sendmail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const payload = (await response.json().catch(() => null)) as {
        message?: string | string[];
      } | null;
      const serverMessage = Array.isArray(payload?.message)
        ? payload?.message[0]
        : payload?.message;

      if (response.ok) {
        trackEvent("Contact Form Submitted", { area: area || "not set" });
        setStatus("ok");
        form.reset();
        return;
      }
      setStatus("err");
      setErrorMsg(
        response.status === 429
          ? "Too many messages — try again in an hour, or email us directly."
          : serverMessage || "Couldn't send. Try again or email us directly.",
      );
    } catch {
      setStatus("err");
      setErrorMsg("Couldn't send. Try again or email us directly.");
    }
  }

  return (
    <section
      className="section contact"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="grid-12 container">
        <div className="contact-intro reveal">
          <p className="eyebrow">
            <span className="idx">06</span> Contact
          </p>
          <h2 id="contact-title">
            Tell us what you&apos;re <span className="serif">building.</span>
          </h2>
          <p>
            Tell us about your AI app, web app, website or AI integration —
            CleanCraft is ready to help.
          </p>
          <a className="contact-email" href={`mailto:${siteMetadata.email}`}>
            {siteMetadata.email} <span aria-hidden="true">↗</span>
          </a>

          <div className="contact-list">
            <h3>Helpful to include</h3>
            <ul role="list">
              <li>What you want to build and who it&apos;s for</li>
              <li>Existing systems, data or designs we should know about</li>
              <li>Timeline, budget range and what success looks like</li>
            </ul>
          </div>

          <div className="socials">
            <a
              className="icon-btn"
              href={siteMetadata.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub (opens in new tab)"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
              </svg>
            </a>
            {siteMetadata.linkedin && (
              <a
                className="icon-btn"
                href={siteMetadata.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (opens in new tab)"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.83v1.5h.05c.53-1 1.84-2.05 3.79-2.05 4.05 0 4.8 2.67 4.8 6.14v5.41h-4v-4.8c0-1.14-.02-2.62-1.6-2.62-1.6 0-1.84 1.25-1.84 2.54v4.88h-4v-11Z" />
                </svg>
              </a>
            )}
            {siteMetadata.twitter && (
              <a
                className="icon-btn"
                href={siteMetadata.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X / Twitter (opens in new tab)"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.2h1.7L7.42 4.7H5.6l11.07 14.5Z" />
                </svg>
              </a>
            )}
          </div>
        </div>

        <div className="form-card reveal">
          <h3>Send a project brief</h3>
          <p className="form-sub">
            All fields required unless marked optional.
          </p>

          <form className="form" onSubmit={onSubmit} noValidate={false}>
            <div className="field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                minLength={2}
                maxLength={80}
                placeholder="Jane Doe"
              />
              <span className="error">Please enter your name.</span>
            </div>
            <div className="field">
              <label htmlFor="email">Work email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="jane@company.com"
              />
              <span className="error">
                Enter a valid email so we can reply.
              </span>
            </div>
            <div className="field field-full">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                minLength={3}
                maxLength={120}
                placeholder="AI assistant for our customer support"
              />
              <span className="error">Add a short subject.</span>
            </div>
            <fieldset className="chips field-full">
              <legend>
                Area{" "}
                <span
                  className="opt"
                  style={{ color: "var(--text-subtle)", fontWeight: 400 }}
                >
                  (optional)
                </span>
              </legend>
              <input type="radio" name="area" id="a1" value="AI app" />
              <label htmlFor="a1">AI app</label>
              <input type="radio" name="area" id="a2" value="AI integration" />
              <label htmlFor="a2">AI integration</label>
              <input type="radio" name="area" id="a3" value="Web app" />
              <label htmlFor="a3">Web app</label>
              <input type="radio" name="area" id="a4" value="Website" />
              <label htmlFor="a4">Website</label>
              <input
                type="radio"
                name="area"
                id="a5"
                value="RAG / Offline AI"
              />
              <label htmlFor="a5">RAG / Offline AI</label>
            </fieldset>
            <div className="field field-full">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                required
                minLength={20}
                maxLength={4000}
                placeholder="What are you building, and what constraints should we know about?"
                aria-describedby="message-hint"
              />
              <span className="hint" id="message-hint">
                At least 20 characters.
              </span>
              <span className="error">
                Tell us a little more (at least 20 characters).
              </span>
            </div>
            <div className="hp" aria-hidden="true">
              <label htmlFor="website">Leave this field empty</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>
            <div className="form-foot">
              <small>
                Your details are only used to reply to this enquiry. See our{" "}
                <Link href="/privacy" className="link">
                  privacy policy
                </Link>
                .
              </small>
              <button
                className="btn btn-primary"
                type="submit"
                disabled={status === "loading"}
              >
                {status === "loading" ? "Sending…" : "Send message"}{" "}
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </button>
            </div>

            {status === "ok" && (
              <div
                className="state ok"
                role="status"
                style={{ marginTop: "1rem" }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m5 12 5 5 9-10" />
                </svg>
                <span>
                  <b>Message sent</b>
                  We&apos;ll reply to your email.
                </span>
              </div>
            )}
            {status === "err" && (
              <div
                className="state err"
                role="alert"
                style={{ marginTop: "1rem" }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 8v5M12 16h.01" />
                </svg>
                <span>
                  <b>Couldn&apos;t send</b>
                  {errorMsg}
                </span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
