import Link from "next/link";

import { NextSeo } from "next-seo";

import { siteMetadata } from "@/data/siteMetaData.mjs";

const LAST_UPDATED = "December 15, 2026";

export default function PrivacyPage() {
  const email = siteMetadata.email;

  return (
    <>
      <NextSeo
        title={`Privacy Policy | ${siteMetadata.companyName}`}
        description="How CleanCraft collects, uses and protects the information you share through this website and its contact form."
        canonical={`${siteMetadata.siteUrl}/privacy`}
      />

      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span aria-current="page">Privacy policy</span>
            </li>
          </ol>
        </nav>

        <article className="post">
          <header className="post-head">
            <p className="post-meta">Last updated: {LAST_UPDATED}</p>
            <h1>Privacy policy</h1>
            <p className="post-lead">
              This policy explains what information {siteMetadata.companyName}{" "}
              collects through cleancraft.dev, why, and how you can contact us
              about it.
            </p>
          </header>

          <div className="post-body">
            <h2>Who we are</h2>
            <p>
              {siteMetadata.companyName} is an AI and web development studio.
              For any privacy question or request, email us at{" "}
              <a href={`mailto:${email}`}>{email}</a>.
            </p>

            <h2>Information you give us</h2>
            <p>
              When you send a message through the contact form, we receive your{" "}
              <strong>name</strong>, <strong>email address</strong>,{" "}
              <strong>subject</strong>, the optional{" "}
              <strong>project area</strong> you select, and your{" "}
              <strong>message</strong>. We use this only to reply to your
              enquiry and, if you choose to work with us, to discuss your
              project.
            </p>
            <p>
              The form does not save your message in a database on this website.
              It is delivered to our inbox by our email provider, Resend, and
              kept there as normal business correspondence.
            </p>

            <h2>Information collected automatically</h2>
            <ul>
              <li>
                <strong>Analytics.</strong> We use Vercel Web Analytics to
                understand which pages are visited and which links and forms are
                used (for example, how many people click “Start a project” or
                send the contact form). It reports aggregated statistics and
                does not use cookies to track you across other websites.
              </li>
              <li>
                <strong>Spam and abuse protection.</strong> To limit how often
                the contact form can be submitted, our server briefly keeps your
                IP address and browser information in memory for up to one hour.
                If those aren’t available, a cookie with a random identifier is
                used for the same purpose.
              </li>
              <li>
                <strong>Hosting logs.</strong> Our hosting provider, Vercel, may
                process technical data such as IP addresses and request logs to
                deliver and secure the website.
              </li>
              <li>
                <strong>Preferences.</strong> Your browser stores your light or
                dark theme choice, and the first page you visited during your
                current session (used to understand which pages lead to
                enquiries). This stays on your device.
              </li>
            </ul>

            <h2>What we don’t do</h2>
            <ul>
              <li>We don’t sell or rent your personal information.</li>
              <li>We don’t use advertising or cross-site tracking cookies.</li>
              <li>We don’t add you to a mailing list unless you ask us to.</li>
            </ul>

            <h2>Service providers</h2>
            <p>
              We rely on a small number of providers to run this website:{" "}
              <strong>Vercel</strong> (hosting and analytics) and{" "}
              <strong>Resend</strong> (email delivery). They process data on our
              behalf and only as needed to provide their services. Their servers
              may be located in other countries.
            </p>

            <h2>How long we keep information</h2>
            <p>
              We keep enquiry emails for as long as needed to respond and to
              maintain a record of our business conversations. Rate-limiting
              data expires automatically within one hour. You can ask us to
              delete your messages at any time.
            </p>

            <h2>Your choices and rights</h2>
            <p>
              You can ask us to access, correct or delete the personal
              information you’ve sent us, or object to how we use it. Email{" "}
              <a href={`mailto:${email}`}>{email}</a> and we’ll respond within
              30 days.
            </p>

            <h2>Changes to this policy</h2>
            <p>
              If we change this policy, we’ll update it on this page and change
              the “last updated” date above.
            </p>
          </div>
        </article>
      </div>
    </>
  );
}
