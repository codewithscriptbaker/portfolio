# CleanCraft

Marketing site for [CleanCraft](https://cleancraft.dev), an AI and web development studio. The site presents services, case studies, pricing, and a contact form, and is built with Next.js.

Live site: [https://cleancraft.dev](https://cleancraft.dev)

## Stack

- [Next.js](https://nextjs.org/) 13 (Pages Router)
- [React](https://react.dev/) 18
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) plus custom CSS in `src/styles/site.css`
- [Framer Motion](https://www.framer.com/motion/) for page transitions
- [Resend](https://resend.com/) for contact-form email
- [Vercel Analytics](https://vercel.com/analytics)

## Site map

| Route              | What it is                                                                |
| ------------------ | ------------------------------------------------------------------------- |
| `/`                | Home: hero, services, selected work, process, about, contact              |
| `/services/[slug]` | Service pages (AI apps, integration, web apps, websites, RAG, offline AI) |
| `/work/[slug]`     | Case studies                                                              |
| `/pricing`         | Engagement models                                                         |
| `/blog`            | Articles from `content/blog`                                              |
| `/privacy`         | Privacy policy                                                            |
| `/sitemap.xml`     | Generated sitemap                                                         |
| `/api/sendmail`    | Contact form API (rate limited)                                           |
| `/api/og`          | Open Graph image helper                                                   |

Demo routes such as `/demo/helix` redirect to the hosted product demos.

## Project layout

```
content/blog/          Markdown articles
public/                Static assets, robots.txt
src/pages/             Next.js routes
src/components/home/   Homepage sections
src/data/              Site metadata, projects, service pages
src/styles/            Global, theme, and site CSS
src/utility/           Mail, analytics, sitemap helpers
```

Edit brand copy, URLs, and contact details in `src/data/siteMetaData.mjs`. Case studies live in `src/data/projects.ts`. Service page copy lives in `src/data/service-pages.ts`.

## Local development

Requires Node.js 18+.

```bash
npm install
copy .env.example .env
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

On macOS or Linux, use `cp .env.example .env` instead of `copy`.

### Scripts

| Command                | Purpose                    |
| ---------------------- | -------------------------- |
| `npm run dev`          | Development server         |
| `npm run build`        | Production build           |
| `npm start`            | Serve the production build |
| `npm run lint`         | ESLint                     |
| `npm run format:check` | Prettier check             |
| `npm run format:fix`   | Prettier write             |

## Environment variables

Copy `.env.example` to `.env` and set:

| Variable            | Purpose                                                     |
| ------------------- | ----------------------------------------------------------- |
| `RESEND_API_KEY`    | Resend API key for the contact form                         |
| `CONTACT_EMAIL`     | Inbox that receives form messages                           |
| `RESEND_FROM_EMAIL` | Verified sender, e.g. `CleanCraft <contact@cleancraft.dev>` |

The sending domain must be verified in Resend. Do not commit `.env`.

On Vercel, add the same variables under Project Settings → Environment Variables.

## SEO

- Metadata and verification live in `src/data/siteMetaData.mjs`.
- `/sitemap.xml` is generated at request time from services, case studies, and blog posts.
- `public/robots.txt` points crawlers at the sitemap and blocks `/api/` except `/api/og`.

Update `googleSiteVerification` in site metadata if you rotate the Search Console property.

## Contact form

The homepage and contact UI post to `/api/sendmail`. That route validates the payload, rate-limits by client identity, and sends mail through Resend. If `RESEND_API_KEY` is missing, the API returns an error and the form will not deliver mail.
