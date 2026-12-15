export type HelixDocument = {
  id: string;
  name: string;
  pages: number;
  summary: string;
};

export type HelixPrompt = {
  id: string;
  label: string;
  question: string;
  answer: string;
  source: string;
};

export type HelixModelMode = "local" | "cloud";

export const HELIX_DOCUMENTS: HelixDocument[] = [
  {
    id: "contract",
    name: "vendor-msa.pdf",
    pages: 12,
    summary: "Master services agreement with renewal and liability clauses.",
  },
  {
    id: "policy",
    name: "security-policy.docx",
    pages: 8,
    summary: "Internal security controls for air-gapped deployments.",
  },
  {
    id: "runbook",
    name: "ops-runbook.md",
    pages: 4,
    summary: "On-call steps for offline model failover.",
  },
];

export const HELIX_PROMPTS: HelixPrompt[] = [
  {
    id: "renewal",
    label: "Renewal terms",
    question: "What does the contract say about renewal?",
    answer:
      "Renewal is automatic after 12 months unless either party gives written notice at least 30 days before the term ends.",
    source: "vendor-msa.pdf · p.4",
  },
  {
    id: "liability",
    label: "Liability cap",
    question: "Is there a liability cap in the MSA?",
    answer:
      "Yes. Aggregate liability is capped at fees paid in the prior twelve months, excluding breaches of confidentiality or IP infringement.",
    source: "vendor-msa.pdf · p.9",
  },
  {
    id: "airgap",
    label: "Air-gapped rules",
    question: "What does the security policy require for air-gapped installs?",
    answer:
      "Models and embeddings must run on local hardware. No telemetry egress. Document ingest stays on the private network, with signed package mirrors only.",
    source: "security-policy.docx · §3.2",
  },
];
