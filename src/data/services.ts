export type Service = {
  title: string;
  description: string;
  outcomes: string[];
};

export const SERVICES: Service[] = [
  {
    title: "Offline & air-gapped AI",
    description:
      "Self-hosted translation, transcription, and intelligence pipelines that run without public cloud APIs.",
    outcomes: [
      "Air-gapped deployments",
      "Local model serving",
      "Secure media processing",
    ],
  },
  {
    title: "Document intelligence & RAG",
    description:
      "Private RAG systems with hybrid retrieval, OCR ingestion, citations, and auditable answers.",
    outcomes: [
      "Cited document Q&A",
      "OCR + hybrid search",
      "Self-hosted LLM stacks",
    ],
  },
  {
    title: "Speech & multilingual NLP",
    description:
      "Production speech-to-text, translation, and structured reporting across English, Urdu, and more.",
    outcomes: [
      "Whisper / NLLB pipelines",
      "Speaker-aware analysis",
      "Briefing & export workflows",
    ],
  },
  {
    title: "Custom ML product engineering",
    description:
      "End-to-end AI products — from model fine-tuning to FastAPI/Django backends and Next.js interfaces.",
    outcomes: [
      "LLM fine-tuning",
      "Scalable Python APIs",
      "Production monitoring",
    ],
  },
];
