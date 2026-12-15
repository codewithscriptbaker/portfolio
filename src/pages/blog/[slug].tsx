import { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";

import { NextSeo } from "next-seo";

import { SERVICE_PAGES } from "@/data/service-pages";
import { siteMetadata } from "@/data/siteMetaData.mjs";
import { getAllPosts, getPost, type BlogPost } from "@/utility/blog";
import { formatDate } from "@/utility/format-date";
import { ogImage } from "@/utility/og-image";

type Props = {
  post: BlogPost;
  services: { name: string; slug: string; summary: string }[];
};

function postJsonLd(post: BlogPost) {
  const url = `${siteMetadata.siteUrl}/blog/${post.slug}`;
  const org = {
    "@type": "Organization",
    "@id": `${siteMetadata.siteUrl}/#organization`,
    name: siteMetadata.companyName,
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.description,
        url,
        mainEntityOfPage: url,
        datePublished: post.date,
        dateModified: post.updated ?? post.date,
        keywords: post.tags.join(", "),
        image: ogImage(post.title, "Blog").url,
        author: org,
        publisher: {
          ...org,
          logo: `${siteMetadata.siteUrl}${siteMetadata.siteLogo}`,
        },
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
            name: "Blog",
            item: `${siteMetadata.siteUrl}/blog`,
          },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };
}

export default function BlogPostPage({ post, services }: Props) {
  const url = `${siteMetadata.siteUrl}/blog/${post.slug}`;

  return (
    <>
      <NextSeo
        title={post.title}
        description={post.description}
        canonical={url}
        openGraph={{
          url,
          title: post.title,
          description: post.description,
          images: [ogImage(post.title, "Blog")],
          siteName: siteMetadata.siteName,
          type: "article",
          article: {
            publishedTime: post.date,
            modifiedTime: post.updated ?? post.date,
            tags: post.tags,
          },
        }}
      />
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(postJsonLd(post)),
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
              <Link href="/blog">Blog</Link>
            </li>
            <li>
              <span aria-current="page">{post.title}</span>
            </li>
          </ol>
        </nav>
      </div>

      <div className="container">
        <article className="post">
          <header className="post-head">
            <p className="post-meta">
              <time dateTime={post.date}>{formatDate(post.date)}</time> ·{" "}
              {post.readingMinutes} min read
            </p>
            <h1>{post.title}</h1>
            <p className="post-lead">{post.description}</p>
          </header>
          <div
            className="post-body"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />
        </article>

        {services.length > 0 && (
          <aside className="post-services" aria-label="Related services">
            <h2>Related services</h2>
            <ul className="svc-related" role="list">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`}>
                    <strong>{s.name}</strong>
                    <span>{s.summary}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>

      <section className="cta-band">
        <div className="container">
          <h2>Have a project in mind?</h2>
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
  paths: getAllPosts().map((p) => ({ params: { slug: p.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async (ctx) => {
  const post = getPost(String(ctx.params?.slug ?? ""));
  if (!post) return { notFound: true };

  const services = post.services
    .map((slug) => SERVICE_PAGES.find((s) => s.slug === slug))
    .filter((s): s is (typeof SERVICE_PAGES)[number] => Boolean(s))
    .map((s) => ({ name: s.name, slug: s.slug, summary: s.summary }));

  return { props: { post, services } };
};
