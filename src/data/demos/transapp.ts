export type TransappTab = "home" | "translate" | "transcribe" | "history";

export type TransappJobStatus =
  | "idle"
  | "queued"
  | "running"
  | "done"
  | "cancelled"
  | "failed";

export type TransappHistoryItem = {
  id: string;
  title: string;
  task: "translate" | "transcribe";
  status:
    | "done"
    | "failed"
    | "cancelled"
    | "queued"
    | "translating"
    | "transcribing";
  projectName?: string;
  when: string;
  favorite?: boolean;
  sourceLang: string;
  targetLang: string | null;
  preview: string;
};

export const TRANSAPP_TAGLINE =
  "Convert text, files, or speech into another language. Templates appear after translate.";

export const TRANSAPP_TARGETS = [
  { value: "urd_Arab", label: "Urdu" },
  { value: "deu_Latn", label: "German" },
  { value: "arb_Arab", label: "Arabic" },
  { value: "fra_Latn", label: "French" },
] as const;

export const TRANSAPP_SAMPLE_FILE = {
  name: "new-chat.docx",
  sizeLabel: "38.1 KB",
  totalBlocks: 45,
};

export const TRANSAPP_SAMPLE_SOURCE =
  "This agreement remains in force for twelve (12) months unless either party gives written notice. Renewal is automatic unless notice is given thirty days before the term ends.";

export const TRANSAPP_SAMPLE_RESULT: Record<string, string> = {
  urd_Arab:
    "یہ معاہدہ بارہ (12) ماہ کے لیے نافذ العمل رہے گا، جب تک کہ کوئی فریق تحریری نوٹس نہ دے۔ تجدید خودکار طور پر ہوگی جب تک کہ اختتام سے تیس دن پہلے نوٹس نہ دیا جائے۔",
  deu_Latn:
    "Diese Vereinbarung bleibt zwölf (12) Monate in Kraft, sofern keine Partei schriftlich kündigt. Die Verlängerung erfolgt automatisch, sofern nicht dreißig Tage vor Ablauf gekündigt wird.",
  arb_Arab:
    "يظل هذا الاتفاق ساريًا لمدة اثني عشر (12) شهرًا ما لم يقدم أي طرف إشعارًا كتابيًا. يتم التجديد تلقائيًا ما لم يُقدَّم إشعار قبل ثلاثين يومًا من نهاية المدة.",
  fra_Latn:
    "Le présent accord reste en vigueur pendant douze (12) mois sauf résiliation écrite. Le renouvellement est automatique sauf préavis trente jours avant la fin du terme.",
};

export const TRANSAPP_TRANSCRIBE_SAMPLE = {
  name: "field-note.wav",
  sizeLabel: "3.1 MB",
  totalBlocks: 18,
  transcript:
    "[00:00] Site check complete. Power stable.\n[00:12] Backup generator tested — OK.\n[00:28] Recommend deferring firmware until next window.",
};

export const TRANSAPP_SEED_HISTORY: TransappHistoryItem[] = [
  {
    id: "h1",
    title: "Vendor MSA renewal clause",
    task: "translate",
    status: "done",
    projectName: "Legal",
    when: "Yesterday",
    favorite: true,
    sourceLang: "English",
    targetLang: "Urdu",
    preview:
      "یہ معاہدہ بارہ ماہ کے لیے نافذ العمل رہے گا، جب تک کہ کوئی فریق تحریری نوٹس نہ دے۔",
  },
  {
    id: "h2",
    title: "Ops briefing — maintenance window",
    task: "translate",
    status: "done",
    projectName: "Ops",
    when: "2 days ago",
    sourceLang: "English",
    targetLang: "Arabic",
    preview:
      "تظل نافذة الصيانة مجدولة يوم الخميس بين الساعة 02:00 و04:00 بتوقيت UTC.",
  },
  {
    id: "h3",
    title: "Field note recording",
    task: "transcribe",
    status: "done",
    when: "3 days ago",
    sourceLang: "English",
    targetLang: null,
    preview:
      "[00:00] Site check complete. Power stable.\n[00:12] Backup generator tested — OK.",
  },
  {
    id: "h4",
    title: "Legacy scan batch",
    task: "translate",
    status: "failed",
    when: "Last week",
    sourceLang: "English",
    targetLang: "French",
    preview: "Job failed — document unreadable.",
  },
];
