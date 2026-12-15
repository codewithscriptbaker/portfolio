import fs from "fs";
import path from "path";

import matter from "gray-matter";
import { marked } from "marked";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export type BlogPostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  tags: string[];
  /** Slugs from SERVICE_PAGES */
  services: string[];
  readingMinutes: number;
};

export type BlogPost = BlogPostMeta & { html: string };

function readPost(file: string): { meta: BlogPostMeta; content: string } {
  const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
  const { data, content } = matter(raw);
  const words = content.split(/\s+/).filter(Boolean).length;
  return {
    meta: {
      slug: file.replace(/\.md$/, ""),
      title: String(data.title),
      description: String(data.description),
      date: String(data.date),
      ...(data.updated ? { updated: String(data.updated) } : {}),
      tags: (data.tags as string[]) ?? [],
      services: (data.services as string[]) ?? [],
      readingMinutes: Math.max(1, Math.round(words / 220)),
    },
    content,
  };
}

export function getAllPosts(): BlogPostMeta[] {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => readPost(f).meta)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string): BlogPost | null {
  const file = `${slug}.md`;
  if (!fs.existsSync(path.join(BLOG_DIR, file))) return null;
  const { meta, content } = readPost(file);
  return { ...meta, html: marked.parse(content, { async: false }) as string };
}
