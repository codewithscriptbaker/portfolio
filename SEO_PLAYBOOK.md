# CleanCraft SEO Playbook

The website code is SEO-ready (metadata, structured data, sitemap, service pages, blog, fast fonts and images). Rankings now depend on three things the code can't do on its own: **Google knowing about the site**, **other sites linking to it**, and **publishing useful content regularly**. This playbook covers all three.

---

## 1. Launch checklist (do once, right after deploying)

- [ ] **Deploy** the latest code to Vercel.
- [ ] **Fix `www`**: Vercel → Project → Settings → Domains → add `www.cleancraft.dev` → set it to redirect to `cleancraft.dev`.
- [ ] **Google Search Console** (https://search.google.com/search-console). The site is already verified.
  - Sitemaps → submit `https://cleancraft.dev/sitemap.xml`.
  - URL Inspection → paste each URL below → **Request indexing**:
    - `https://cleancraft.dev/`
    - the 6 `/services/...` pages
    - `https://cleancraft.dev/blog` and the 4 blog posts
- [ ] **Bing Webmaster Tools** (https://www.bing.com/webmasters): sign in, choose "Import from Google Search Console". This also covers DuckDuckGo, Yahoo and ChatGPT search, which use Bing's index.
- [ ] **Check structured data**: run the home page, one service page and one blog post through https://search.google.com/test/rich-results.
- [ ] **Check share previews**: paste a service page URL into https://www.linkedin.com/post-inspector/ and https://www.opengraph.xyz/.
- [ ] **Run Lighthouse**: Chrome DevTools → Lighthouse → Mobile → aim for 90+ in Performance and SEO.

---

## 2. Backlinks: get other sites to link to you

Links from relevant, trustworthy sites are the strongest ranking signal you control. Work through these in order. Always link to `https://cleancraft.dev` (or a specific service page) and use the **same company name, email and description everywhere**.

### Week 1: profiles you own (easy, do them all)

| Where                       | What to do                                                                                                                                                                                |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **LinkedIn company page**   | Create a "CleanCraft" page with the website, a services list and the logo. Then add its URL to `linkedin` in `src/data/siteMetaData.mjs` so the site links to it.                         |
| **GitHub**                  | Add `https://cleancraft.dev` to your profile and to the "Website" field of every project repo (Transapp, Helix, SheetMind, etc.). Add a "Built by CleanCraft" link in each README.        |
| **X / Twitter (optional)**  | Create a brand account (for example `@cleancraftdev`) with the website in the bio. Add its URL to `twitter` and its handle to `twitterHandle` in `src/data/siteMetaData.mjs`.             |
| **Google Business Profile** | https://business.google.com. Create it as a service-area business (you can hide your address). This helps you appear for "AI development company near me" style searches in your country. |

### Weeks 2–3: agency and software directories

These rank well themselves and send qualified clients:

- **Clutch** (clutch.co): the most important one for agencies. Ask 2–3 past clients for reviews.
- **GoodFirms** (goodfirms.co)
- **DesignRush** (designrush.com)
- **TechBehemoths** (techbehemoths.com)
- **Sortlist** (sortlist.com)
- **The Manifest** (themanifest.com), which shares Clutch's review data
- **Upwork / Fiverr agency profiles**: link the website in your agency description.

### Weeks 3–6: product and community launches

Your projects are your best link magnets:

- **Product Hunt**: launch Helix or Transapp, linking to the case study page.
- **Hacker News "Show HN"**: post an open-source project with a clear technical write-up.
- **Reddit**: share genuinely useful content in r/LocalLLaMA (offline LLM work), r/selfhosted (Helix), r/MachineLearning, r/webdev. Don't spam: give value first and link second.
- **AI tool directories**: There's An AI For That, Futurepedia, AI Tools Directory, Toolify. List your demo apps there.
- **Awesome lists on GitHub**: open PRs adding your open-source projects to relevant lists (awesome-selfhosted, awesome-rag, awesome-llm-apps, etc.).

### Ongoing: content-driven links

- **Cross-post blog articles** to dev.to, Medium and Hashnode. Set the **canonical URL** to the original `cleancraft.dev/blog/...` post so Google credits your site.
- **Guest posts and podcasts**: pitch AI and web development publications and local tech communities.
- **Answer questions** on Stack Overflow, Quora and Reddit where your blog posts genuinely help, linking to the post.
- **Client sites**: ask clients for a small "Built by CleanCraft" footer credit or a mention on their partners page.

> Avoid buying links, link farms and "1,000 backlinks for $10" offers. They can get the site penalised.

---

## 3. Content plan: keep publishing

Aim for **2 blog posts per month**. Each post should answer one question a potential client would search for, and link to 1–2 service pages.

To add a post, create a Markdown file in `content/blog/` with this header, then deploy:

```md
---
title: "Your Post Title (under 60 characters ideally)"
description: "One-sentence summary, 140–160 characters, including the main keyword."
date: "2027-01-15"
tags: ["AI", "Web apps"]
services: ["ai-app-development"] # slugs from src/data/service-pages.ts
---

Your article in Markdown…
```

It automatically gets its own page, share image, structured data and sitemap entry.

### Next 12 post ideas

1. How much does it cost to build an AI chatbot for your business?
2. OpenAI vs Claude vs open-source LLMs: which should you build on?
3. What is an AI agent, and does your business need one?
4. How to build a customer support chatbot that uses your help centre
5. Whisper vs cloud speech-to-text: accuracy, cost and privacy
6. Next.js vs WordPress for a business website in 2027
7. How to choose an AI development company: 10 questions to ask
8. AI document processing: extracting data from invoices and forms
9. Multi-tenant SaaS architecture explained for founders
10. How to keep your data private when using ChatGPT-style AI at work
11. MVP development: how to launch your web app in 6 weeks
12. A case study deep-dive (for example, "How we built Helix, a self-hosted RAG workspace")

---

## 4. Monthly routine (about 1 hour)

In **Google Search Console → Performance**, filter to the last 28 days:

1. **Queries with high impressions but low clicks** → improve that page's title and description so it's more compelling.
2. **Queries ranking in positions 8–20** → strengthen the matching page: add a section answering that query, add an FAQ, and link to it from a blog post.
3. **Queries with no matching page** → write a blog post or service section for them.
4. **Pages → "Why pages aren't indexed"** → fix any errors and request indexing again.
5. **Core Web Vitals report** → fix anything flagged "Poor".

Also each month:

- Publish 2 posts and cross-post them with canonical links.
- Add 2–3 new backlinks from the lists above.
- Ask one happy client for a Clutch or Google review.

---

## 5. What to expect

- **Weeks 1–4**: pages get indexed, and branded searches ("CleanCraft") show the new site.
- **Months 2–4**: long-tail searches start appearing (for example "offline translation software", "self-hosted RAG").
- **Months 4–12**: broader terms ("AI app development company", "LLM integration services") become possible as backlinks and content accumulate.

SEO compounds: consistency matters more than any single action.
