import { ReactNode, useState } from "react";
import Link from "next/link";
import Head from "next/head";

import { FiArrowLeft, FiInfo } from "react-icons/fi";

import ContactFormModal from "@/components/contact-form/contact-form-modal";
import { siteMetadata } from "@/data/siteMetaData.mjs";
import { classNames } from "@/utility/classNames";

export type DemoShellProps = {
  productName: string;
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
};

export default function DemoShell({
  productName,
  title,
  description,
  children,
  className,
}: DemoShellProps) {
  const [showContact, setShowContact] = useState(false);

  return (
    <>
      <Head>
        <title>{`${productName} demo | ${siteMetadata.companyName}`}</title>
        <meta name="description" content={description} />
      </Head>

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 md:px-8">
        <div
          className="mb-4 flex flex-col gap-3 rounded-xl border border-accent/25 bg-accent/10 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
          role="status"
        >
          <p className="m-0 flex items-start gap-2 text-sm leading-relaxed text-foreground sm:items-center">
            <FiInfo
              className="mt-0.5 h-4 w-4 shrink-0 text-accent sm:mt-0"
              aria-hidden
            />
            <span>
              <span className="font-semibold text-accent">Demo mode.</span>{" "}
              Simulated offline — no data leaves your browser. No models or
              backends are running.
            </span>
          </p>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/#work"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:border-accent/40 hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <FiArrowLeft className="h-4 w-4" aria-hidden />
              Back to Work
            </Link>
            <button
              type="button"
              onClick={() => setShowContact(true)}
              className="inline-flex items-center rounded-lg border border-accent bg-accent px-3 py-2 text-sm font-semibold text-accent-foreground transition-[filter] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Request a live walkthrough
            </button>
          </div>
        </div>

        <header className="mb-5">
          <p className="m-0 text-sm font-medium text-accent">{productName}</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>
        </header>

        <div
          className={classNames(
            "overflow-hidden rounded-[14px] border border-border bg-background shadow-sm",
            className,
          )}
        >
          {children}
        </div>

        <p className="mt-4 text-center text-xs text-muted-foreground sm:text-sm">
          Want the real air-gapped deployment?{" "}
          <button
            type="button"
            onClick={() => setShowContact(true)}
            className="font-semibold text-accent underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Request a live walkthrough
          </button>
        </p>
      </div>

      <ContactFormModal
        showModal={showContact}
        setShowModal={setShowContact}
        initialSubject={`Live walkthrough: ${productName}`}
        initialMessage={`Hi CleanCraft — I'd like a live walkthrough of ${productName} for an on-prem / air-gapped evaluation.`}
      />
    </>
  );
}
