import type { GetServerSideProps } from "next";

import { PROJECTS_CARD } from "@/data/projects";
import { SERVICE_PAGES } from "@/data/service-pages";
import { siteMetadata } from "@/data/siteMetaData.mjs";
import { getAllPosts } from "@/utility/blog";
import { projectSlug } from "@/utility/project-slug";

function buildSitemap() {
  const urls = [
    { loc: siteMetadata.siteUrl, priority: "1.0" },
    ...SERVICE_PAGES.map((s) => ({
      loc: `${siteMetadata.siteUrl}/services/${s.slug}`,
      priority: "0.9",
    })),
    { loc: `${siteMetadata.siteUrl}/pricing`, priority: "0.8" },
    { loc: `${siteMetadata.siteUrl}/blog`, priority: "0.7" },
    ...getAllPosts().map((p) => ({
      loc: `${siteMetadata.siteUrl}/blog/${p.slug}`,
      priority: "0.7",
    })),
    ...PROJECTS_CARD.map((p) => ({
      loc: `${siteMetadata.siteUrl}/work/${projectSlug(p.name)}`,
      priority: "0.8",
    })),
    { loc: `${siteMetadata.siteUrl}/privacy`, priority: "0.3" },
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`;
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader(
    "Cache-Control",
    "public, s-maxage=86400, stale-while-revalidate=604800",
  );
  res.write(buildSitemap());
  res.end();
  return { props: {} };
};

export default function Sitemap() {
  return null;
}
