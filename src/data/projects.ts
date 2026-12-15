import { siteMetadata } from "@/data/siteMetaData.mjs";

export type ProjectCategory = "offline" | "rag" | "saas";

export type ProjectCaseStudy = {
  problem: string;
  approach: string;
  result: string;
};

export type ProjectFeature = {
  title: string;
  description: string;
  /** Screenshot index in imageUrl to jump to when selected */
  imageIndex?: number;
  /** Text-only feature block (no screenshot), matching mockup */
  textOnly?: boolean;
};

export type ProjectTag = {
  label: string;
  /** Accent pill vs outlined stack tag */
  kind?: "badge" | "stack";
};

export type PortfolioProject = {
  name: string;
  /** <title> for the case study page, aim for under 60 characters */
  seoTitle: string;
  /** "Built for" list on the case study page */
  audience: string[];
  favicon: string;
  imageUrl: string[];
  imageAlt: string;
  /** Short card pitch (redesign-style) */
  pitch: string;
  /** Longer description kept for case-study context */
  description: string;
  categories: ProjectCategory[];
  featured?: boolean;
  tags: ProjectTag[];
  /** One-line result callout shown on featured cards */
  resultHighlight?: string;
  /** Captions for each screenshot (featured thumbs) */
  captions?: string[];
  features?: ProjectFeature[];
  sourceCodeHref: string;
  liveWebsiteHref?: string;
  /** Frontend-only interactive demo route */
  demoHref?: string;
  demoLabel?: string;
  caseStudy?: ProjectCaseStudy;
  /** Aside “Deployment” on case study pages */
  deployment?: string;
  /** Workflow chips for case study ol.flow (arrows inserted between) */
  workflowSteps?: string[];
  /** Thumbnail on homepage project-index rows */
  rowThumb?: string;
  /** Hover image for featured cards (defaults to imageUrl[1]) */
  featuredHover?: string;
};

export const PROJECT_FILTERS = [
  { id: "all", label: "All" },
  { id: "offline", label: "Offline AI" },
  { id: "rag", label: "RAG" },
  { id: "saas", label: "SaaS" },
] as const;

export type ProjectFilterId = (typeof PROJECT_FILTERS)[number]["id"];

export const PROJECTS_CARD: PortfolioProject[] = [
  {
    name: "Transapp",
    seoTitle: "Transapp: Offline Translation & Transcription App",
    audience: [
      "Government and defence teams on air-gapped networks",
      "Legal and compliance teams handling sensitive documents",
      "Organisations translating English and Urdu content at volume",
    ],
    favicon: "/favicon.svg",
    featured: true,
    categories: ["offline"],
    imageUrl: [
      "/images/projects/transapp/02-translate-progress.webp",
      "/images/projects/transapp/03-translate-result.webp",
      "/images/projects/transapp/04-transcribe.webp",
      "/images/projects/transapp/05-history.webp",
      "/images/projects/transapp/01-home.webp",
    ],
    imageAlt:
      "Transapp product screens: live translate progress, results, transcription, history, and home",
    pitch:
      "Translate documents and transcribe audio with no internet connection.",
    description:
      "Offline-first translation, transcription, and briefing platform for air-gapped teams — with live job control and full history.",
    tags: [
      { label: "Air-gapped", kind: "badge" },
      { label: "Whisper", kind: "stack" },
      { label: "NLLB", kind: "stack" },
      { label: "Celery", kind: "stack" },
    ],
    resultHighlight:
      "Teams in locked-down networks translate DOCX/PDF and review every job in one history.",
    captions: [
      "Live job progress with cancel, no worker restart needed.",
      "Editable results with approve / review workflow.",
      "Timestamped transcripts with playback and notes.",
      "Searchable history with status, favorites, and retry.",
      "Home overview of translate and transcribe workflows.",
    ],
    features: [
      {
        title: "Translate",
        description:
          "Translate text and documents (DOCX, PDF, and more) with auto language detection, editable results, and approve / review workflow.",
        imageIndex: 1,
      },
      {
        title: "Realtime progress monitor",
        description:
          "Watch background jobs live — queued → running with block-level progress (e.g. translating block 22/35) without blocking the UI.",
        imageIndex: 0,
      },
      {
        title: "Cancel on runtime",
        description:
          "Stop a running Celery job mid-process from the Active job panel — no worker restart required. Same control for translate and transcribe.",
        textOnly: true,
      },
      {
        title: "Transcription",
        description:
          "Upload or record audio/video, get timestamped transcripts with playback, notes, summary, and optional translate-after-transcribe.",
        imageIndex: 2,
      },
      {
        title: "History management",
        description:
          "Searchable job history with project filters, DONE / FAILED status, favorites, download, retry, and review tracking in one place.",
        imageIndex: 3,
      },
    ],
    sourceCodeHref: siteMetadata.github,
    demoHref: "https://transapp.cleancraft.dev",
    demoLabel: "Try interactive demo",
    deployment: "Air-gapped / on-prem",
    featuredHover: "/images/projects/transapp/05-history.webp",
    workflowSteps: [
      "DOCX / PDF / audio",
      "FastAPI",
      "Celery job",
      "Local NLLB · Whisper",
      "Review & approve",
      "Encrypted history",
    ],
    caseStudy: {
      problem:
        "Teams needed secure multilingual document and media workflows without cloud APIs — plus visibility and control over long-running jobs.",
      approach:
        "Next.js + FastAPI with local NLLB / Whisper. Long work runs on Celery with live status, progress messages, and cancel-on-runtime. The same job model powers translation and transcription, with encrypted searchable history.",
      result:
        "Operators translate documents, transcribe media, monitor progress, cancel mid-run, approve outputs, and manage past jobs from one workspace — fit for air-gapped and on-prem use.",
    },
  },
  {
    name: "Helix",
    seoTitle: "Helix: Self-Hosted RAG Workspace for Documents",
    audience: [
      "Teams that want ChatGPT-style chat over internal documents",
      "Organisations that must keep data on their own servers",
      "Researchers and analysts working across many files",
    ],
    favicon: "/favicon.svg",
    featured: true,
    categories: ["offline", "rag"],
    imageUrl: [
      "/images/projects/helix/02-chat-generation.webp",
      "/images/projects/helix/03-project-rag.webp",
      "/images/projects/helix/04-notes.webp",
      "/images/projects/helix/06-settings.webp",
      "/images/projects/helix/01-home.webp",
      "/images/projects/helix/05-mcp-tools.webp",
    ],
    imageAlt:
      "Helix intelligence workspace: chat, project RAG, notes, settings, home, and MCP tools",
    pitch:
      "A private workspace to chat with your documents and cite the source.",
    description:
      "Self-hosted intelligence workspace for AI chat, document RAG, projects, notes, and MCP document skills — with local or remote model routing.",
    tags: [
      { label: "Self-hosted", kind: "badge" },
      { label: "RAG", kind: "stack" },
      { label: "Ollama", kind: "stack" },
      { label: "MCP", kind: "stack" },
    ],
    resultHighlight:
      "Run fully offline on local models, or switch to a cloud provider without changing the UI.",
    captions: [
      "Every answer links back to the excerpt it came from.",
      "Project-scoped documents and shared instructions.",
      "Save briefs from chat into searchable Notes.",
      "Local Ollama or remote OpenAI-compatible models.",
      "Home workspace with prompt starters and sessions.",
      "MCP document skills for Word and more.",
    ],
    features: [
      {
        title: "AI chat workspace",
        description:
          "Session-based chat with prompt starters, Auto model routing, attachments, and # knowledge for grounded conversations.",
        imageIndex: 4,
      },
      {
        title: "Document RAG + citations",
        description:
          "Attach or project-scope documents, ask questions, and inspect SOURCES / retrieved excerpts so answers stay grounded in your files.",
        imageIndex: 1,
      },
      {
        title: "Projects",
        description:
          "Create a project with shared instructions and uploaded files — every chat in that project inherits the same context automatically.",
        imageIndex: 1,
      },
      {
        title: "Notes",
        description:
          "Save briefs and drafts from chat into Notes, then search, organize, and bring them back into conversations.",
        imageIndex: 2,
      },
      {
        title: "MCP document skills",
        description:
          "Enable MCP tool servers in chat for document generation skills (e.g. Word) — extensible to PDF, PPT, and other generators.",
        imageIndex: 5,
      },
      {
        title: "Local / remote models",
        description:
          "Rich settings to run offline via Ollama or connect OpenAI-compatible / cloud providers — switch without changing the product UX.",
        imageIndex: 3,
      },
    ],
    sourceCodeHref: siteMetadata.github,
    demoHref: "https://helix.cleancraft.dev",
    demoLabel: "Try interactive demo",
    deployment: "Self-hosted · local or remote models",
    featuredHover: "/images/projects/helix/03-project-rag.webp",
    workflowSteps: [
      "Project documents",
      "Ingest & index",
      "Retrieval",
      "Ollama or remote model",
      "Cited answer",
      "Notes · MCP documents",
    ],
    caseStudy: {
      problem:
        "Teams needed a private intelligence workspace — chat, document Q&A, project context, and document generation — without depending only on public cloud AI apps.",
      approach:
        "Built Helix as a self-hosted workspace: chat + project-scoped RAG, Notes, Studio, and MCP tool servers. Connections support Ollama (local) and OpenAI-compatible endpoints (remote), with Documents and RAG settings for ingest and retrieval.",
      result:
        "Operators chat with files, keep project instructions and knowledge together, save notes for reuse, generate documents via MCP skills, and choose local or remote models from one product.",
    },
  },
  {
    name: "SheetMind",
    seoTitle: "SheetMind: AI Spreadsheet Q&A with SQL Evidence",
    audience: [
      "Finance and operations teams working in Excel",
      "Analysts who need answers they can verify",
      "Businesses without a dedicated data team",
    ],
    favicon: "/favicon.svg",
    categories: ["rag"],
    imageUrl: [
      "/images/projects/sheetmind/01-home.webp",
      "/images/projects/sheetmind/02-chat-qa.webp",
      "/images/projects/sheetmind/03-evidence-answer.webp",
      "/images/projects/sheetmind/04-file-preview.webp",
      "/images/projects/sheetmind/05-api-settings.webp",
    ],
    imageAlt:
      "SheetMind screens: home capabilities, spreadsheet Q&A chat, SQL evidence answers, Excel file preview, and API settings",
    pitch:
      "Ask questions about spreadsheets and see the SQL behind each answer.",
    description:
      "Ask plain-language questions over CSV, TSV, and Excel — SQL-powered answers with evidence, multi-file sessions, preview, and chat export.",
    tags: [
      { label: "CSV / Excel", kind: "stack" },
      { label: "SQL", kind: "stack" },
    ],
    features: [
      {
        title: "CSV & Excel Q&A",
        description:
          "Upload CSV, TSV, and Excel workbooks, then ask filters, totals, trends, and schema questions in plain language.",
        imageIndex: 1,
      },
      {
        title: "SQL-powered evidence",
        description:
          "Every answer can show how it was computed — inspect the SQL and result rows behind the response.",
        imageIndex: 2,
      },
      {
        title: "Multi-file sessions",
        description:
          "Create named sessions, attach several spreadsheets, add more later, and keep conversation context together.",
        imageIndex: 0,
      },
      {
        title: "Table preview",
        description:
          "Open uploaded Excel/CSV files in a paginated column-aware preview before or while you chat.",
        imageIndex: 3,
      },
      {
        title: "Export chat",
        description:
          "Download any session conversation as PDF or Word when you need to share results.",
        textOnly: true,
      },
      {
        title: "BYO LLM settings",
        description:
          "Point chat and embeddings at an OpenAI-compatible host — set base URL, model, key, and embedding model from the UI.",
        imageIndex: 4,
      },
    ],
    sourceCodeHref: siteMetadata.github,
    demoHref: "https://sheetmind.cleancraft.dev",
    demoLabel: "Try interactive demo",
    rowThumb: "/images/projects/sheetmind/03-evidence-answer.webp",
    workflowSteps: [
      "CSV / TSV / Excel",
      "Session",
      "Plain-language question",
      "SQL analysis",
      "Answer + evidence rows",
      "Export PDF / Word",
    ],
    caseStudy: {
      problem:
        "Teams need answers from spreadsheets without writing SQL or formulas — and they need to trust how those answers were produced.",
      approach:
        "Built SheetMind as Next.js + FastAPI: session-based CSV/TSV/Excel uploads, natural-language Q&A over SQL analysis, inspectable evidence, table preview, chat export, and OpenAI-compatible LLM settings.",
      result:
        "Operators upload Excel or CSV, ask in plain language, verify answers via SQL evidence, preview tables, and export the chat — with model routing controlled from settings.",
    },
  },
  {
    name: "Management Platform",
    seoTitle: "Multi-Tenant SaaS for Schools & Clinics | Case Study",
    audience: [
      "Schools managing fees, exams and attendance",
      "Clinics and small businesses needing one admin system",
      "Founders building a modular, multi-tenant SaaS",
    ],
    favicon: "/favicon.svg",
    categories: ["saas"],
    imageUrl: [
      "/images/projects/mngment/01-platform-orgs.webp",
      "/images/projects/mngment/02-module-catalog.webp",
      "/images/projects/mngment/03-org-modules.webp",
      "/images/projects/mngment/04-school-dashboard.webp",
      "/images/projects/mngment/05-fees.webp",
      "/images/projects/mngment/06-exams.webp",
    ],
    imageAlt:
      "Management Platform screens: tenant organisations, module catalog, per-org module switches, school dashboard, fees, and exams",
    pitch:
      "One SaaS for schools, clinics and shops. Switch modules on per organisation.",
    description:
      "Multi-industry operations SaaS — provision tenants from industry templates, switch modules per organisation, and run people, billing, academics, and more from one product.",
    tags: [
      { label: "Multi-tenant", kind: "stack" },
      { label: "78 templates", kind: "stack" },
    ],
    features: [
      {
        title: "Platform console",
        description:
          "Superadmin view of all tenants — provision organisations, search by name/city/template, and track active orgs against 78 industry templates.",
        imageIndex: 0,
      },
      {
        title: "Module catalog",
        description:
          "24 shared product modules (people, billing, stock, dining, memberships, appointments, portal, …) mapped to the industry templates that include them.",
        imageIndex: 1,
      },
      {
        title: "Per-tenant module switches",
        description:
          "Toggle product areas On/Off for each organisation, manage members/roles, deactivate tenants, and save a config as a reusable package.",
        imageIndex: 2,
      },
      {
        title: "Industry ops dashboard",
        description:
          "Tenant UI adapts to the template — school dashboard shows students, attendance, fees due, collections, accounts, and quick actions with role-based nav.",
        imageIndex: 3,
      },
      {
        title: "Fees & collections",
        description:
          "Generate fee vouchers, track paid / partial / unpaid, collect payments, and surface defaulters — labels adapt per industry (fees, bills, invoices).",
        imageIndex: 4,
      },
      {
        title: "Academics & results",
        description:
          "Create exams with papers, enter marks, publish results, and print report cards — one of the vertical modules powered by the same shared engine.",
        imageIndex: 5,
      },
    ],
    sourceCodeHref: siteMetadata.github,
    demoHref: "https://mngment.cleancraft.dev",
    demoLabel: "Try interactive demo",
    rowThumb: "/images/projects/mngment/04-school-dashboard.webp",
    workflowSteps: [
      "Industry template",
      "Provision tenant",
      "Switch modules on",
      "Tenant UI",
      "Day-to-day operations",
    ],
    caseStudy: {
      problem:
        "Every vertical wants its own management software — schools, clinics, cafés, gyms — but building separate apps for each industry does not scale.",
      approach:
        "Built one multi-tenant platform: Django + Django Ninja shared modules, JSON industry templates, Next.js tenant UI, and a Superadmin console for provisioning, packages, and per-org module switches.",
      result:
        "Operators provision a school or café from a template, enable only the modules that tenant needs, and run day-to-day workflows — people, fees, exams, stock, dining — with roles, portal access, and notifications from a single product.",
    },
  },
  {
    name: "MediaPort",
    seoTitle: "MediaPort: Browser App to Download & Trim Media",
    audience: [
      "Content creators and social media teams",
      "Teams that repurpose video clips quickly",
      "Anyone who needs a browser-based trim tool",
    ],
    favicon: "/favicon.svg",
    categories: ["saas"],
    imageUrl: [
      "/images/projects/mediaport/02-download-progress.webp",
      "/images/projects/mediaport/01-preview-quality.webp",
      "/images/projects/mediaport/03-download-ready.webp",
      "/images/projects/mediaport/04-edit-trim.webp",
      "/images/projects/mediaport/05-trim-result.webp",
    ],
    imageAlt:
      "MediaPort screens: download progress, preview and quality select, ready download, video trim editor, and trim result",
    pitch:
      "Preview a link, pick the quality, then download or trim in the browser.",
    description:
      "Multi-platform media downloader for YouTube, TikTok, Instagram, and Facebook — preview first, choose quality, then download or trim in-browser.",
    tags: [
      { label: "Celery", kind: "stack" },
      { label: "Video trim", kind: "stack" },
    ],
    features: [
      {
        title: "Link preview + quality select",
        description:
          "Paste a link, auto-detect the platform, preview title/thumbnail, then pick resolution or audio-only before downloading.",
        imageIndex: 1,
      },
      {
        title: "Live progress + cancel",
        description:
          "Background Celery jobs show live download progress with cancel-on-runtime — no blocked UI while media is fetching.",
        imageIndex: 0,
      },
      {
        title: "Download + recent history",
        description:
          "Get a signed temporary MP4 link, refresh when needed, and keep finished jobs in Recent / SAVED for quick reuse.",
        imageIndex: 2,
      },
      {
        title: "In-browser video trim",
        description:
          "Open Edit video to drag waveform handles, preview the keep range, and apply trim without leaving the app.",
        imageIndex: 3,
      },
      {
        title: "Undo / restore original",
        description:
          "Download trimmed or original, undo the last edit, or restore the full file — edits are non-destructive by default.",
        imageIndex: 4,
      },
    ],
    sourceCodeHref: siteMetadata.github,
    rowThumb: "/images/projects/mediaport/04-edit-trim.webp",
    workflowSteps: [
      "Paste link",
      "Preview & choose quality",
      "Celery + yt-dlp",
      "Signed temp file",
      "ffmpeg trim · undo",
    ],
    caseStudy: {
      problem:
        "Users needed a clean way to save social media from multiple platforms with clear quality control — plus light editing — without opaque desktop tools.",
      approach:
        "Built MediaPort with Next.js + FastAPI + Celery/Redis + yt-dlp: preview before download, quality/audio selection, live job status with cancel, signed temp files, and ffmpeg-backed trim/undo in the browser.",
      result:
        "Operators paste a link, preview, choose quality, download with progress visibility, then trim and keep both trimmed and original exports with expiry-safe links.",
    },
  },
];
