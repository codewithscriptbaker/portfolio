import { siteMetadata } from "@/data/siteMetaData.mjs";

export function ogImage(title: string, label: string) {
  const params = new URLSearchParams({ title, label });
  return {
    url: `${siteMetadata.siteUrl}/api/og?${params.toString()}`,
    width: 1200,
    height: 630,
    alt: title,
  };
}
