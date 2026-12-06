export type TransappSampleFile = {
  id: string;
  name: string;
  kind: "docx" | "pdf" | "audio";
  sizeLabel: string;
  sourceLang: string;
  targetLang: string;
  totalBlocks: number;
  resultPreview: string;
};

export type TransappHistoryItem = {
  id: string;
  name: string;
  status: "DONE" | "FAILED" | "CANCELLED";
  type: "Translate" | "Transcribe";
  when: string;
};

export const TRANSAPP_SAMPLES: TransappSampleFile[] = [
  {
    id: "contract",
    name: "vendor-contract.docx",
    kind: "docx",
    sizeLabel: "84 KB",
    sourceLang: "English",
    targetLang: "Urdu",
    totalBlocks: 35,
    resultPreview:
      "یہ معاہدہ بارہ (12) ماہ کے لیے نافذ العمل رہے گا، جب تک کہ کوئی فریق تحریری نوٹس کے ذریعے ختم نہ کرے۔ تجدید خودکار طور پر ہوگی جب تک کہ اختتام سے تیس دن پہلے نوٹس نہ دیا جائے۔",
  },
  {
    id: "briefing",
    name: "ops-briefing.pdf",
    kind: "pdf",
    sizeLabel: "220 KB",
    sourceLang: "English",
    targetLang: "Arabic",
    totalBlocks: 28,
    resultPreview:
      "تظل نافذة الصيانة مجدولة يوم الخميس بين الساعة 02:00 و04:00 بتوقيت UTC. يجب على الفرق تأكيد جاهزية النسخ الاحتياطي قبل البدء.",
  },
  {
    id: "audio",
    name: "field-note.wav",
    kind: "audio",
    sizeLabel: "3.1 MB",
    sourceLang: "English",
    targetLang: "English",
    totalBlocks: 18,
    resultPreview:
      "[00:00] Site check complete. Power stable.\n[00:12] Backup generator tested — OK.\n[00:28] Recommend deferring firmware until next window.",
  },
];

export const TRANSAPP_SEED_HISTORY: TransappHistoryItem[] = [
  {
    id: "h1",
    name: "safety-manual.pdf",
    status: "DONE",
    type: "Translate",
    when: "Yesterday",
  },
  {
    id: "h2",
    name: "standup-recap.m4a",
    status: "DONE",
    type: "Transcribe",
    when: "2 days ago",
  },
  {
    id: "h3",
    name: "legacy-scan.pdf",
    status: "FAILED",
    type: "Translate",
    when: "Last week",
  },
];
