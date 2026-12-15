import { GetStaticProps } from "next";
import Link from "next/link";

import { NextSeo } from "next-seo";

import { siteMetadata } from "@/data/siteMetaData.mjs";
import { getAllPosts, type BlogPostMeta } from "@/utility/blog";
import { formatDate } from "@/utility/format-date";
import { ogImage } from "@/utility/og-image";

type Props = { posts: BlogPostMeta[] };

export default function BlogIndex({ posts }: Props) {
  const title = "Blog: AI Development & Web App Insights | CleanCraft";
  const description =
    "Practical guides on AI app development, LLM integration, RAG, offline AI and custom web app development from the CleanCraft team.";

  return (
    <>
      <NextSeo
        title={title}
        description={description}
        canonical={`${siteMetadata.siteUrl}/blog`}
        openGraph={{
          url: `${siteMetadata.siteUrl}/blog`,
          title,
          description,
          images: [ogImage("Insights on AI apps and web development", "Blog")],
          siteName: siteMetadata.siteName,
          type: "website",
        }}
      />

      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <header className="section-head">
            <p className="eyebrow">Blog</p>
            <h1 id="blog-title">
              Notes on building{" "}
              <span className="serif">AI &amp; web apps.</span>
            </h1>
            <p>
              Practical guides on AI app development, LLM integration, RAG,
              offline AI and custom web apps.
            </p>
          </header>

          <ul className="post-list" role="list">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`}>
                  <span className="post-meta">
                    <time dateTime={p.date}>{formatDate(p.date)}</time> ·{" "}
                    {p.readingMinutes} min read
                  </span>
                  <h2>{p.title}</h2>
                  <p>{p.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export const getStaticProps: GetStaticProps<Props> = async () => ({
  props: { posts: getAllPosts() },
});
