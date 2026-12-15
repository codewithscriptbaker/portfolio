export type ServiceOffering = {
  title: string;
  description: string;
};

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type ServicePage = {
  slug: string;
  /** Short label for lists and navigation */
  name: string;
  /** H1 on the service page */
  heading: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  /** One-liner for the home services list */
  summary: string;
  /** Three deliverables for the home services list */
  deliverables: string[];
  intro: string;
  offerings: ServiceOffering[];
  useCases: string[];
  stack: string[];
  /** Names from PROJECTS_CARD */
  relatedProjects: string[];
  faqs: ServiceFaq[];
};

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "ai-app-development",
    name: "AI app development",
    heading: "AI app development, from idea to production",
    metaTitle: "AI App Development Services | CleanCraft",
    metaDescription:
      "Custom AI app development: chatbots, AI assistants, copilots and automation tools built end to end, from model selection to a polished, production-ready app.",
    lead: "We design and build AI-powered apps your users actually rely on: assistants, copilots, chatbots and automation tools, shipped as real products, not demos.",
    summary:
      "AI assistants, chatbots, copilots and automation tools, built end to end as real products.",
    deliverables: [
      "AI chatbots & assistants",
      "Copilots & automation tools",
      "MVPs to production apps",
    ],
    intro:
      "An AI app is more than a model behind an API. It needs a clear workflow, a fast interface, reliable backends, guardrails, and a way to measure whether the answers are good. We build the whole thing: product design, model selection, prompt and retrieval engineering, backend, frontend and deployment, so you get one team accountable for the result.",
    offerings: [
      {
        title: "AI chatbots and assistants",
        description:
          "Customer-facing or internal assistants grounded in your data, with conversation memory, citations, handoff to humans and analytics.",
      },
      {
        title: "Copilots inside your product",
        description:
          "AI features embedded where your users already work: drafting, summarising, classifying, searching and suggesting next actions.",
      },
      {
        title: "Workflow automation with AI",
        description:
          "Agents and pipelines that read documents, emails or forms, extract structured data and push it into your existing systems.",
      },
      {
        title: "AI MVPs and prototypes",
        description:
          "A working, testable version of your AI idea in weeks, built on a foundation that can grow into the production app.",
      },
    ],
    useCases: [
      "Support assistant that answers from your help centre and tickets",
      "Sales or proposal copilot that drafts from past documents",
      "Invoice, contract or form data extraction",
      "Meeting and call transcription with summaries and action items",
      "Internal knowledge assistant for policies and SOPs",
    ],
    stack: [
      "OpenAI",
      "Claude",
      "Llama",
      "LangChain",
      "Python",
      "FastAPI",
      "Next.js",
      "PostgreSQL",
    ],
    relatedProjects: ["Helix", "SheetMind", "Transapp"],
    faqs: [
      {
        question: "How long does it take to build an AI app?",
        answer:
          "A focused MVP usually takes 3 to 6 weeks. A production app with integrations, user management and monitoring typically takes 2 to 4 months, depending on scope. We agree on milestones up front so you see working software early.",
      },
      {
        question: "Which AI models do you use?",
        answer:
          "Whatever fits the job and your constraints: OpenAI GPT models, Anthropic Claude, Google Gemini, or open-source models like Llama, Mistral and Qwen that can run on your own servers. We often benchmark a few on your real data before choosing.",
      },
      {
        question: "Can the AI app use our own data?",
        answer:
          "Yes. Most of the apps we build are grounded in company data through retrieval-augmented generation (RAG), so answers come from your documents and databases and can cite their sources.",
      },
      {
        question: "Do you also handle the design and frontend?",
        answer:
          "Yes. We deliver the complete product: UX, web or mobile-friendly frontend, backend APIs, deployment and ongoing support.",
      },
    ],
  },
  {
    slug: "ai-integration",
    name: "AI model integration",
    heading: "AI and LLM integration for your existing product",
    metaTitle: "AI & LLM Integration Services | CleanCraft",
    metaDescription:
      "Integrate OpenAI, Claude, Gemini or open-source LLMs into your existing app or business systems, securely, cost-efficiently and with measurable quality.",
    lead: "Already have a product or internal system? We add AI to it: connecting the right models to your data, APIs and workflows, without rebuilding what already works.",
    summary:
      "Connect OpenAI, Claude, Gemini or open-source models to your existing app and data.",
    deliverables: [
      "LLM & API integration",
      "AI features in existing apps",
      "Cost & quality monitoring",
    ],
    intro:
      "Adding AI to an existing product raises practical questions: which model, how to keep data private, how to control cost and latency, and how to know the output is good enough. We handle the integration end to end, from choosing and benchmarking models to wiring them into your backend with caching, fallbacks, evaluation and monitoring.",
    offerings: [
      {
        title: "LLM API integration",
        description:
          "Production-grade integration of OpenAI, Anthropic Claude, Google Gemini or Azure OpenAI, with streaming, retries, rate limiting and fallbacks.",
      },
      {
        title: "Open-source and self-hosted models",
        description:
          "Deploy Llama, Mistral, Qwen, Whisper and other open models on your own infrastructure when data can't leave your network.",
      },
      {
        title: "Custom model fine-tuning",
        description:
          "Fine-tune or adapt models on your domain data when prompting alone isn't accurate enough, with evaluation sets to prove the gain.",
      },
      {
        title: "Evaluation, cost and monitoring",
        description:
          "Automated quality checks, token and cost tracking, latency dashboards and alerts, so AI features stay reliable after launch.",
      },
    ],
    useCases: [
      "Add AI search or Q&A to an existing SaaS product",
      "Summarise or classify records inside your CRM or ERP",
      "Speech-to-text and translation inside your app",
      "Replace a slow manual review step with AI-assisted triage",
      "Move from a paid API to a self-hosted model to cut costs",
    ],
    stack: [
      "OpenAI API",
      "Claude API",
      "Gemini",
      "Hugging Face",
      "Ollama",
      "vLLM",
      "Python",
      "Node.js",
    ],
    relatedProjects: ["Helix", "Transapp", "SheetMind"],
    faqs: [
      {
        question: "Can you integrate AI into an app you didn't build?",
        answer:
          "Yes. We regularly work inside existing codebases in Python, Node.js, Django, FastAPI, Next.js and React. We start with a short technical review, then propose the least disruptive integration.",
      },
      {
        question: "Is our data safe when using AI APIs?",
        answer:
          "We use providers' business tiers that don't train on your data, minimise what's sent, and redact sensitive fields. If data must never leave your servers, we deploy open-source models on your own infrastructure instead.",
      },
      {
        question: "How do you keep AI costs under control?",
        answer:
          "Model routing (cheaper models for simple tasks), caching, prompt optimisation and usage monitoring. For high volumes, a self-hosted open-source model is often much cheaper than a paid API.",
      },
      {
        question: "Which programming languages and frameworks do you support?",
        answer:
          "Mainly Python (FastAPI, Django) and TypeScript (Node.js, Next.js, React), and we can expose AI features as REST or GraphQL APIs for any other stack.",
      },
    ],
  },
  {
    slug: "web-app-development",
    name: "Web app development",
    heading: "Custom web app development",
    metaTitle: "Custom Web App Development Services | CleanCraft",
    metaDescription:
      "Custom web app development with Next.js, React, Python and Node.js: SaaS platforms, dashboards, portals and internal tools that are fast and scalable.",
    lead: "We build custom web applications, from SaaS platforms and dashboards to client portals and internal tools, engineered to be fast, secure and easy to grow.",
    summary:
      "SaaS platforms, dashboards, portals and internal tools built with modern, scalable stacks.",
    deliverables: [
      "SaaS & multi-tenant platforms",
      "Dashboards & admin panels",
      "APIs & integrations",
    ],
    intro:
      "Off-the-shelf software rarely fits how your business actually works. We build web apps around your workflow: clean architecture, role-based access, solid APIs, and interfaces your team enjoys using. Every app we ship is production-ready from day one, with authentication, testing, CI/CD and monitoring included, and AI features ready to plug in when you need them.",
    offerings: [
      {
        title: "SaaS platform development",
        description:
          "Multi-tenant SaaS products with subscriptions, organisations, roles, billing and modular features you can enable per customer.",
      },
      {
        title: "Dashboards and internal tools",
        description:
          "Admin panels, reporting dashboards and back-office tools that replace spreadsheets and manual processes.",
      },
      {
        title: "Client and partner portals",
        description:
          "Secure portals where customers or partners log in to see data, upload files, track progress and communicate.",
      },
      {
        title: "APIs and system integrations",
        description:
          "REST and GraphQL APIs, payment gateways, third-party services and data syncs that connect your tools together.",
      },
    ],
    useCases: [
      "School, clinic or shop management system",
      "Booking, ordering or inventory platform",
      "Customer portal with file sharing and status tracking",
      "Analytics dashboard over your business data",
      "Replacing a legacy system with a modern web app",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Django",
      "FastAPI",
      "PostgreSQL",
      "Docker",
    ],
    relatedProjects: ["Management Platform", "MediaPort", "Helix"],
    faqs: [
      {
        question: "How much does a custom web app cost?",
        answer:
          "It depends on features and integrations. A focused MVP is far smaller than a full SaaS platform. After a short discovery call we give a fixed-scope estimate with clear milestones, so there are no surprises.",
      },
      {
        question: "What technologies do you use for web apps?",
        answer:
          "Typically Next.js and React with TypeScript on the frontend, and Python (Django or FastAPI) or Node.js on the backend, with PostgreSQL, Redis and Docker. We choose what best fits your team and long-term maintenance.",
      },
      {
        question: "Can you add AI features to the web app later?",
        answer:
          "Yes, and we design for it. Because AI is our core strength, we structure the data and APIs so features like smart search, assistants or document processing can be added without a rewrite.",
      },
      {
        question: "Do you provide maintenance after launch?",
        answer:
          "Yes. We offer ongoing support for bug fixes, updates, monitoring and new features, or a clean handover with documentation if your own team will take over.",
      },
    ],
  },
  {
    slug: "website-development",
    name: "Website development",
    heading: "Fast, SEO-ready website development",
    metaTitle: "Website Development Services | Fast, SEO-Ready Sites",
    metaDescription:
      "Website development for businesses and startups: fast, mobile-friendly, SEO-optimised websites built with Next.js that turn visitors into customers.",
    lead: "We build modern business websites and landing pages that load fast, rank well on Google and turn visitors into enquiries.",
    summary:
      "Fast, mobile-friendly, SEO-optimised business websites and landing pages.",
    deliverables: [
      "Business & startup websites",
      "Landing pages",
      "Technical SEO & performance",
    ],
    intro:
      "Your website is often the first impression a customer gets. We build sites that look sharp on every device, score well on Core Web Vitals, and are structured for search engines from the start: clean HTML, metadata, structured data, sitemaps and fast hosting. You get an easy way to update content, and the option to add AI features like smart search or a support assistant.",
    offerings: [
      {
        title: "Business and startup websites",
        description:
          "Multi-page company websites that clearly explain what you do, build trust and make it easy to get in touch.",
      },
      {
        title: "Landing pages",
        description:
          "Focused, high-converting pages for product launches, campaigns and lead generation.",
      },
      {
        title: "Technical SEO and performance",
        description:
          "Metadata, structured data, sitemaps, Core Web Vitals and accessibility, so your site is easy for Google and visitors.",
      },
      {
        title: "Redesigns and migrations",
        description:
          "Move an outdated or slow site (WordPress, Wix or custom) to a modern, fast stack without losing your search rankings.",
      },
    ],
    useCases: [
      "Company website for a new business or agency",
      "Portfolio or personal brand site",
      "Product landing page with waitlist or demo booking",
      "Redesign of a slow or outdated website",
      "Website with an AI chat assistant for visitors",
    ],
    stack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "TypeScript",
      "Headless CMS",
      "Vercel",
    ],
    relatedProjects: ["MediaPort", "Management Platform"],
    faqs: [
      {
        question: "How long does it take to build a website?",
        answer:
          "A landing page usually takes 1 to 2 weeks, and a complete business website 3 to 6 weeks, depending on the number of pages and how ready the content is.",
      },
      {
        question: "Will my website be SEO-friendly?",
        answer:
          "Yes. Every site includes on-page and technical SEO: fast loading, mobile-friendly layouts, clean headings, meta tags, structured data, a sitemap and Google Search Console setup.",
      },
      {
        question: "Can I update the website content myself?",
        answer:
          "Yes. We can connect a headless CMS so you can edit pages, blog posts and images without touching code.",
      },
      {
        question: "Do you redesign existing websites?",
        answer:
          "Yes. We redesign and migrate existing sites, including WordPress and Wix, while keeping your URLs and redirects in place so you don't lose search traffic.",
      },
    ],
  },
  {
    slug: "rag-development",
    name: "RAG & document AI",
    heading: "RAG development and document AI",
    metaTitle: "RAG Development & Document AI Services | CleanCraft",
    metaDescription:
      "RAG development services: chat with your documents, PDFs and spreadsheets, with cited answers, OCR ingestion and private, self-hosted deployment.",
    lead: "Let your team ask questions over documents, PDFs and spreadsheets and get accurate answers with the source cited, on your cloud or fully on-premise.",
    summary:
      "Chat with your documents and data, with cited, auditable answers and private deployment.",
    deliverables: [
      "Cited document Q&A",
      "OCR + hybrid search",
      "Self-hosted LLM stacks",
    ],
    intro:
      "Generic chatbots guess. A well-built RAG system retrieves the right passages from your own documents and answers from them, with citations your team can verify. We build the full pipeline: ingestion and OCR, chunking, hybrid vector and keyword search, re-ranking, answer generation, and evaluation, deployed with the privacy level your data requires.",
    offerings: [
      {
        title: "Chat with your documents",
        description:
          "Private Q&A over PDFs, Word files, wikis and knowledge bases, with every answer linked to its source passage.",
      },
      {
        title: "Spreadsheet and database Q&A",
        description:
          "Ask questions in plain language over CSV, Excel and SQL data, with the generated query shown as evidence.",
      },
      {
        title: "OCR and document ingestion",
        description:
          "Turn scanned documents, images and mixed-language files into clean, searchable text and structured data.",
      },
      {
        title: "Hybrid search and evaluation",
        description:
          "Vector plus keyword retrieval with re-ranking, and test sets that measure answer accuracy before and after every change.",
      },
    ],
    useCases: [
      "Legal or compliance teams searching contracts and policies",
      "Internal knowledge base assistant for staff",
      "Research teams querying reports and papers",
      "Finance teams asking questions over spreadsheets",
      "Support teams answering from manuals and past tickets",
    ],
    stack: [
      "LangChain",
      "LlamaIndex",
      "pgvector",
      "Qdrant",
      "Elasticsearch",
      "Tesseract OCR",
      "Ollama",
      "FastAPI",
    ],
    relatedProjects: ["Helix", "SheetMind"],
    faqs: [
      {
        question: "What is RAG (retrieval-augmented generation)?",
        answer:
          "RAG is a technique where the AI first searches your documents for relevant passages and then writes an answer based only on them. It reduces made-up answers and lets every response cite its source.",
      },
      {
        question: "Can a RAG system run without sending data to the cloud?",
        answer:
          "Yes. We deploy RAG stacks with open-source LLMs and local vector databases on your own servers, including fully air-gapped environments.",
      },
      {
        question: "What file types can it handle?",
        answer:
          "PDF, DOCX, TXT, HTML, Markdown, CSV, Excel and scanned images through OCR, plus content from databases and tools like Confluence, Notion or SharePoint.",
      },
      {
        question: "How accurate are the answers?",
        answer:
          "Accuracy depends on data quality and retrieval design, so we measure it. We build an evaluation set from your real questions and tune retrieval and prompts until the results meet an agreed target.",
      },
    ],
  },
  {
    slug: "offline-ai",
    name: "Offline & on-premise AI",
    heading: "Offline, on-premise and air-gapped AI",
    metaTitle: "Offline & On-Premise AI Development | Air-Gapped AI",
    metaDescription:
      "On-premise and air-gapped AI development: offline translation, speech-to-text, document AI and private LLMs running entirely on your own servers.",
    lead: "AI for teams that can't send data to the cloud: translation, transcription, document intelligence and private LLMs that run entirely inside your network.",
    summary:
      "Translation, speech-to-text and private LLMs that run entirely inside your network.",
    deliverables: [
      "Air-gapped deployments",
      "Offline translation & speech-to-text",
      "Local model serving",
    ],
    intro:
      "Government, defence, legal, healthcare and finance teams often can't use public AI APIs. We build complete AI systems that run on your own hardware, with no internet connection required: open-source models for translation, speech recognition and language understanding, packaged with job queues, user interfaces and audit history so they work as real products.",
    offerings: [
      {
        title: "Offline translation",
        description:
          "Document and text translation across many languages, including English and Urdu, using models such as NLLB running locally.",
      },
      {
        title: "Offline speech-to-text",
        description:
          "Accurate transcription with Whisper, timestamps, speaker-aware analysis and summaries, without any audio leaving your servers.",
      },
      {
        title: "Private LLMs on your hardware",
        description:
          "Self-hosted language models for chat, summarisation and document Q&A, sized to the GPUs or CPUs you have.",
      },
      {
        title: "Secure deployment and operations",
        description:
          "Air-gapped installation, Docker packaging, job queues, access control and logging that fit your security requirements.",
      },
    ],
    useCases: [
      "Translating sensitive documents inside a secure network",
      "Transcribing interviews, hearings or calls on-premise",
      "Private document Q&A for classified or regulated data",
      "Replacing cloud AI APIs to meet data-residency rules",
      "Edge deployments with no reliable internet",
    ],
    stack: [
      "Whisper",
      "NLLB",
      "Ollama",
      "Llama",
      "Celery",
      "RabbitMQ",
      "Django",
      "Docker",
    ],
    relatedProjects: ["Transapp", "Helix"],
    faqs: [
      {
        question: "What does air-gapped AI mean?",
        answer:
          "An air-gapped system runs on a network that is physically isolated from the internet. All models, code and data stay inside it, so nothing is ever sent to an outside service.",
      },
      {
        question: "What hardware do we need to run AI on-premise?",
        answer:
          "It depends on the models and volume. Many speech and translation workloads run well on a single GPU server, and smaller models can run on CPU. We size the hardware with you before starting.",
      },
      {
        question: "Is offline AI as good as cloud AI?",
        answer:
          "For focused tasks like transcription, translation and document Q&A, modern open-source models are very capable. We benchmark them on your real data so you know the quality before committing.",
      },
      {
        question: "Which languages do you support?",
        answer:
          "Whisper and NLLB cover around 100 or more languages. We have production experience with English and Urdu and can evaluate quality for the languages you need.",
      },
    ],
  },
];

export function findServiceBySlug(slug: string): ServicePage | undefined {
  return SERVICE_PAGES.find((s) => s.slug === slug);
}
