import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import {
  AudioLines,
  Camera,
  FileText,
  History,
  Home,
  Languages,
  Mic,
  Search,
  Upload,
  ArrowLeftRight,
} from "lucide-react";

import {
  TRANSAPP_SAMPLE_FILE,
  TRANSAPP_SAMPLE_RESULT,
  TRANSAPP_SAMPLE_SOURCE,
  TRANSAPP_SEED_HISTORY,
  TRANSAPP_TAGLINE,
  TRANSAPP_TARGETS,
  TRANSAPP_TRANSCRIBE_SAMPLE,
  type TransappHistoryItem,
  type TransappJobStatus,
  type TransappTab,
} from "@/data/demos/transapp";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { classNames } from "@/utility/classNames";

const TABS: {
  id: TransappTab;
  label: string;
  icon: typeof Home;
}[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "translate", label: "Translate", icon: Languages },
  { id: "transcribe", label: "Transcribe", icon: AudioLines },
  { id: "history", label: "History", icon: History },
];

function TransappMark({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden
    >
      <rect width="32" height="32" rx="8" className="fill-accent" />
      <path
        d="M8.5 11.5c0-1.1.9-2 2-2h4.8c1.1 0 2 .9 2 2v1.2c0 1.1-.9 2-2 2h-2.1l-1.2 1.8h5.3"
        className="stroke-accent-foreground"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M23.5 20.5c0 1.1-.9 2-2 2h-4.8c-1.1 0-2-.9-2-2v-1.2c0-1.1.9-2 2-2h2.1l1.2-1.8h-5.3"
        className="stroke-accent-foreground"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M13.2 16h5.6M16 13.2v5.6"
        className="stroke-accent-foreground"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export default function TransappDemo() {
  const reducedMotion = usePrefersReducedMotion();
  const [tab, setTab] = useState<TransappTab>("home");
  const [targetLang, setTargetLang] = useState<string>("deu_Latn");
  const [hasFile, setHasFile] = useState(true);
  const [text, setText] = useState("");
  const [status, setStatus] = useState<TransappJobStatus>("idle");
  const [block, setBlock] = useState(0);
  const [result, setResult] = useState<string | null>(null);
  const [history, setHistory] = useState<TransappHistoryItem[]>(
    TRANSAPP_SEED_HISTORY,
  );
  const [historyQuery, setHistoryQuery] = useState("");
  const [transcribeReady, setTranscribeReady] = useState(true);
  const [transcribeStatus, setTranscribeStatus] =
    useState<TransappJobStatus>("idle");
  const [transcribeBlock, setTranscribeBlock] = useState(0);
  const [transcript, setTranscript] = useState<string | null>(null);
  const translateTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const transcribeTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTranslateTimer = useCallback(() => {
    if (translateTimer.current) {
      clearInterval(translateTimer.current);
      translateTimer.current = null;
    }
  }, []);

  const clearTranscribeTimer = useCallback(() => {
    if (transcribeTimer.current) {
      clearInterval(transcribeTimer.current);
      transcribeTimer.current = null;
    }
  }, []);

  useEffect(
    () => () => {
      clearTranslateTimer();
      clearTranscribeTimer();
    },
    [clearTranslateTimer, clearTranscribeTimer],
  );

  const readyCount = history.filter((h) => h.status === "done").length;
  const inProgressCount = history.filter(
    (h) =>
      h.status === "queued" ||
      h.status === "translating" ||
      h.status === "transcribing",
  ).length;

  const filteredHistory = useMemo(() => {
    const q = historyQuery.trim().toLowerCase();
    if (!q) return history;
    return history.filter((item) =>
      [item.title, item.preview, item.projectName, item.task]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [history, historyQuery]);

  const targetLabel =
    TRANSAPP_TARGETS.find((t) => t.value === targetLang)?.label ?? "German";

  const translateProgress =
    status === "done"
      ? 100
      : Math.min(
          99,
          Math.round((block / TRANSAPP_SAMPLE_FILE.totalBlocks) * 100),
        );

  const finishTranslate = useCallback(
    (final: "done" | "cancelled") => {
      clearTranslateTimer();
      setStatus(final);
      if (final === "done") {
        setBlock(TRANSAPP_SAMPLE_FILE.totalBlocks);
        const preview =
          TRANSAPP_SAMPLE_RESULT[targetLang] ?? TRANSAPP_SAMPLE_RESULT.deu_Latn;
        setResult(preview);
        setHistory((prev) => [
          {
            id: `run-${Date.now()}`,
            title: TRANSAPP_SAMPLE_FILE.name,
            task: "translate",
            status: "done",
            when: "Just now",
            sourceLang: "English",
            targetLang: targetLabel,
            preview,
          },
          ...prev,
        ]);
      } else {
        setHistory((prev) => [
          {
            id: `run-${Date.now()}`,
            title: TRANSAPP_SAMPLE_FILE.name,
            task: "translate",
            status: "cancelled",
            when: "Just now",
            sourceLang: "English",
            targetLang: targetLabel,
            preview: "Cancelled by user.",
          },
          ...prev,
        ]);
      }
    },
    [clearTranslateTimer, targetLabel, targetLang],
  );

  const startTranslate = () => {
    if (!hasFile && !text.trim()) return;
    clearTranslateTimer();
    setResult(null);
    setBlock(0);
    setStatus("queued");

    if (reducedMotion) {
      setStatus("running");
      finishTranslate("done");
      return;
    }

    window.setTimeout(() => {
      setStatus("running");
      let current = 0;
      translateTimer.current = setInterval(() => {
        current += 1;
        setBlock(current);
        if (current >= TRANSAPP_SAMPLE_FILE.totalBlocks) {
          finishTranslate("done");
        }
      }, 70);
    }, 350);
  };

  const cancelTranslate = () => {
    if (status !== "running" && status !== "queued") return;
    finishTranslate("cancelled");
  };

  const finishTranscribe = useCallback(
    (final: "done" | "cancelled") => {
      clearTranscribeTimer();
      setTranscribeStatus(final);
      if (final === "done") {
        setTranscribeBlock(TRANSAPP_TRANSCRIBE_SAMPLE.totalBlocks);
        setTranscript(TRANSAPP_TRANSCRIBE_SAMPLE.transcript);
        setHistory((prev) => [
          {
            id: `tr-${Date.now()}`,
            title: TRANSAPP_TRANSCRIBE_SAMPLE.name,
            task: "transcribe",
            status: "done",
            when: "Just now",
            sourceLang: "English",
            targetLang: null,
            preview: TRANSAPP_TRANSCRIBE_SAMPLE.transcript,
          },
          ...prev,
        ]);
      } else {
        setHistory((prev) => [
          {
            id: `tr-${Date.now()}`,
            title: TRANSAPP_TRANSCRIBE_SAMPLE.name,
            task: "transcribe",
            status: "cancelled",
            when: "Just now",
            sourceLang: "English",
            targetLang: null,
            preview: "Cancelled by user.",
          },
          ...prev,
        ]);
      }
    },
    [clearTranscribeTimer],
  );

  const startTranscribe = () => {
    if (!transcribeReady) return;
    clearTranscribeTimer();
    setTranscript(null);
    setTranscribeBlock(0);
    setTranscribeStatus("queued");

    if (reducedMotion) {
      setTranscribeStatus("running");
      finishTranscribe("done");
      return;
    }

    window.setTimeout(() => {
      setTranscribeStatus("running");
      let current = 0;
      transcribeTimer.current = setInterval(() => {
        current += 1;
        setTranscribeBlock(current);
        if (current >= TRANSAPP_TRANSCRIBE_SAMPLE.totalBlocks) {
          finishTranscribe("done");
        }
      }, 90);
    }, 350);
  };

  const cancelTranscribe = () => {
    if (transcribeStatus !== "running" && transcribeStatus !== "queued") return;
    finishTranscribe("cancelled");
  };

  const openHistoryItem = (item: TransappHistoryItem) => {
    if (item.task === "transcribe") {
      setTranscript(item.preview);
      setTranscribeStatus(
        item.status === "done"
          ? "done"
          : item.status === "cancelled"
          ? "cancelled"
          : "idle",
      );
      setTab("transcribe");
      return;
    }
    setResult(item.preview);
    setStatus(
      item.status === "done"
        ? "done"
        : item.status === "cancelled"
        ? "cancelled"
        : "idle",
    );
    setTab("translate");
  };

  const canTranslate =
    (hasFile || Boolean(text.trim())) &&
    status !== "running" &&
    status !== "queued";

  const transcribePct =
    transcribeStatus === "done"
      ? 100
      : Math.min(
          99,
          Math.round(
            (transcribeBlock / TRANSAPP_TRANSCRIBE_SAMPLE.totalBlocks) * 100,
          ),
        );

  return (
    <div className="flex min-h-[640px] flex-col bg-background text-foreground">
      {/* App header — mirrors MainTabsShell */}
      <div className="shrink-0 border-b border-border bg-background/95">
        <div className="grid grid-cols-1 items-center gap-3 px-4 py-3 sm:grid-cols-[auto_1fr_auto] sm:gap-4 sm:px-5">
          <div className="flex items-start gap-2.5">
            <TransappMark className="mt-0.5 h-7 w-7 shrink-0" />
            <div className="min-w-0">
              <p className="m-0 text-lg font-medium leading-tight tracking-tight">
                Transapp
              </p>
              <p className="m-0 mt-0.5 max-w-[18rem] text-[11px] leading-snug text-muted-foreground">
                {TRANSAPP_TAGLINE}
              </p>
            </div>
          </div>

          <nav
            className="justify-self-center overflow-x-auto rounded-full border border-border bg-muted/40 p-1"
            aria-label="Transapp demo navigation"
          >
            <div className="flex items-center gap-1">
              {TABS.map(({ id, label, icon: Icon }) => {
                const active = tab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setTab(id)}
                    className={classNames(
                      "inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                      active
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden />
                    {label}
                  </button>
                );
              })}
            </div>
          </nav>

          <p className="m-0 hidden justify-self-end text-xs text-muted-foreground sm:block">
            Demo session
          </p>
        </div>
      </div>

      <div className="mx-auto flex min-h-0 w-full flex-1 flex-col overflow-hidden px-4 py-4 sm:px-5">
        {tab === "home" && (
          <section className="flex min-h-0 flex-1 flex-col overflow-y-auto pb-4">
            <h2 className="m-0 text-3xl font-semibold tracking-tight">
              Briefs
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Translate or transcribe first, then shape a brief from the result.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <StatCard label="Ready" value={String(readyCount)} />
              <StatCard label="Needs review" value="0" />
              <StatCard label="In progress" value={String(inProgressCount)} />
            </div>

            <p className="mb-2 mt-6 font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
              Start
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              <QuickAction
                icon={Languages}
                label="Translate"
                detail="Translate text or a document first"
                onClick={() => setTab("translate")}
              />
              <QuickAction
                icon={AudioLines}
                label="Transcribe voice"
                detail="Upload or record audio/video to text"
                onClick={() => setTab("transcribe")}
              />
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => setTab("history")}
                className="rounded-lg border border-border px-3 py-1.5 text-sm font-medium hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Open history
              </button>
            </div>
          </section>
        )}

        {tab === "translate" && (
          <section className="flex min-h-0 flex-1 flex-col overflow-y-auto pb-4">
            <div className="mb-4 flex flex-wrap gap-2">
              <Pill active label="Single" />
              <Pill label="Batch" disabled />
              <Pill label="URL" disabled />
              <span className="ml-auto self-center text-xs text-muted-foreground">
                Demo: Single mode only
              </span>
            </div>

            <div className="rounded-xl border border-border bg-muted/20 p-4 sm:p-5">
              <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium">From</span>
                  <span className="flex h-10 items-center rounded-lg border border-border bg-background px-3 text-sm">
                    Detect language
                  </span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    Automatic detection
                  </span>
                </label>
                <div className="flex justify-center pb-6">
                  <ArrowLeftRight
                    className="h-4 w-4 text-muted-foreground"
                    aria-hidden
                  />
                </div>
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium">To</span>
                  <select
                    value={targetLang}
                    onChange={(e) => setTargetLang(e.target.value)}
                    disabled={status === "running" || status === "queued"}
                    className="flex h-10 w-full rounded-lg border border-border bg-background px-3 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {TRANSAPP_TARGETS.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="mt-4 block text-sm">
                <span className="mb-1.5 block font-medium">Project</span>
                <select
                  disabled
                  className="flex h-10 w-full max-w-xs rounded-lg border border-border bg-background px-3 text-sm text-muted-foreground"
                  defaultValue=""
                >
                  <option value="">No project</option>
                </select>
                <span className="mt-1 block text-xs text-muted-foreground">
                  Optional — pick an existing project or create a new one.
                </span>
              </label>

              <div className="mt-4">
                {hasFile ? (
                  <div className="rounded-xl border border-dashed border-border bg-background px-4 py-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-accent" aria-hidden />
                        <div>
                          <p className="m-0 text-sm font-semibold">
                            {TRANSAPP_SAMPLE_FILE.name}
                          </p>
                          <p className="m-0 text-xs text-muted-foreground">
                            {TRANSAPP_SAMPLE_FILE.sizeLabel}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={status === "running" || status === "queued"}
                        onClick={() => {
                          setHasFile(false);
                          setText(TRANSAPP_SAMPLE_SOURCE);
                          setResult(null);
                          setStatus("idle");
                        }}
                        className="text-sm font-medium text-muted-foreground underline-offset-2 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                    <p className="mt-3 text-xs text-muted-foreground">
                      File ready to translate. Remove it to type or paste text
                      instead.
                    </p>
                  </div>
                ) : (
                  <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    disabled={status === "running" || status === "queued"}
                    rows={5}
                    placeholder="Type or paste text to translate…"
                    className="w-full rounded-xl border border-border bg-background px-3 py-3 text-sm leading-relaxed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  />
                )}

                <div className="mt-3 flex flex-wrap gap-2">
                  <GhostIconButton
                    icon={Upload}
                    label="Upload"
                    disabled={status === "running" || status === "queued"}
                    onClick={() => {
                      setHasFile(true);
                      setText("");
                      setResult(null);
                      setStatus("idle");
                    }}
                  />
                  <GhostIconButton icon={Camera} label="Camera" disabled />
                  <GhostIconButton icon={Mic} label="Record" disabled />
                </div>
              </div>

              {(status === "queued" ||
                status === "running" ||
                status === "cancelled") && (
                <div className="mt-3 rounded-lg border border-border bg-background/60 px-3 py-2">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="m-0 text-sm font-medium">Active job</p>
                      <p className="m-0 truncate text-xs text-muted-foreground">
                        {TRANSAPP_SAMPLE_FILE.name} ·{" "}
                        {status === "queued"
                          ? "Queued"
                          : status === "running"
                          ? "Running"
                          : "Cancelled"}{" "}
                        · background
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={classNames(
                          "rounded-md px-2 py-0.5 text-[11px] font-semibold uppercase",
                          status === "running" &&
                            "bg-amber-500/15 text-amber-700 dark:text-amber-400",
                          status === "queued" &&
                            "bg-muted text-muted-foreground",
                          status === "cancelled" &&
                            "border border-border text-muted-foreground",
                        )}
                      >
                        {status === "running"
                          ? "Running"
                          : status === "queued"
                          ? "Queued"
                          : "Cancelled"}
                      </span>
                      {(status === "running" || status === "queued") && (
                        <button
                          type="button"
                          onClick={cancelTranslate}
                          className="rounded-lg bg-destructive px-2.5 py-1 text-xs font-semibold text-destructive-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                  {(status === "running" || status === "queued") && (
                    <div className="mt-2">
                      <div className="mb-1 flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
                        <span className="truncate">
                          {status === "queued"
                            ? "Queued…"
                            : `Translating block ${block}/${TRANSAPP_SAMPLE_FILE.totalBlocks}`}
                        </span>
                        <span className="shrink-0 font-mono">
                          {translateProgress}%
                        </span>
                      </div>
                      <div
                        className="h-2.5 overflow-hidden rounded-full bg-muted"
                        role="progressbar"
                        aria-valuenow={translateProgress}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <div
                          className={classNames(
                            "h-full rounded-full bg-accent",
                            !reducedMotion &&
                              "transition-[width] duration-300 ease-out",
                          )}
                          style={{
                            width: `${Math.max(1, translateProgress)}%`,
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={startTranslate}
                  disabled={!canTranslate}
                  className="inline-flex min-w-[150px] items-center justify-center gap-2 rounded-lg border border-accent bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-[filter] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Languages className="h-4 w-4" aria-hidden />
                  Translate
                </button>
              </div>
            </div>

            {status === "done" && result && (
              <div className="mt-4 rounded-xl border border-border bg-muted/20 p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="m-0 text-base font-semibold">Translation</h3>
                  <button
                    type="button"
                    onClick={() => setTab("history")}
                    className="text-sm font-medium text-accent underline-offset-2 hover:underline"
                  >
                    Open in history
                  </button>
                </div>
                <p className="m-0 whitespace-pre-wrap text-sm leading-relaxed">
                  {result}
                </p>
              </div>
            )}
          </section>
        )}

        {tab === "transcribe" && (
          <section className="flex min-h-0 flex-1 flex-col overflow-y-auto pb-4">
            <h2 className="m-0 text-2xl font-semibold tracking-tight">
              Transcribe
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Turn speech into text from audio uploads or recordings.
            </p>

            <div className="mt-4 rounded-xl border border-border bg-muted/20 p-4 sm:p-5">
              {transcribeReady ? (
                <div className="rounded-xl border border-dashed border-border bg-background px-4 py-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <AudioLines className="h-5 w-5 text-accent" aria-hidden />
                      <div>
                        <p className="m-0 text-sm font-semibold">
                          {TRANSAPP_TRANSCRIBE_SAMPLE.name}
                        </p>
                        <p className="m-0 text-xs text-muted-foreground">
                          {TRANSAPP_TRANSCRIBE_SAMPLE.sizeLabel}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={
                        transcribeStatus === "running" ||
                        transcribeStatus === "queued"
                      }
                      onClick={() => {
                        setTranscribeReady(false);
                        setTranscript(null);
                        setTranscribeStatus("idle");
                      }}
                      className="text-sm font-medium text-muted-foreground underline-offset-2 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ) : (
                <p className="rounded-xl border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground">
                  Load the sample audio to run a simulated transcription.
                </p>
              )}

              <div className="mt-3 flex flex-wrap gap-2">
                <GhostIconButton
                  icon={Upload}
                  label="Upload sample"
                  disabled={
                    transcribeStatus === "running" ||
                    transcribeStatus === "queued"
                  }
                  onClick={() => {
                    setTranscribeReady(true);
                    setTranscript(null);
                    setTranscribeStatus("idle");
                  }}
                />
                <GhostIconButton icon={Mic} label="Record" disabled />
              </div>

              {(transcribeStatus === "queued" ||
                transcribeStatus === "running" ||
                transcribeStatus === "cancelled") && (
                <div className="mt-3 rounded-lg border border-border bg-background/60 px-3 py-2">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="m-0 text-sm font-medium">Active job</p>
                      <p className="m-0 text-xs text-muted-foreground">
                        {TRANSAPP_TRANSCRIBE_SAMPLE.name} ·{" "}
                        {transcribeStatus === "running"
                          ? "Running"
                          : transcribeStatus === "queued"
                          ? "Queued"
                          : "Cancelled"}
                      </p>
                    </div>
                    {(transcribeStatus === "running" ||
                      transcribeStatus === "queued") && (
                      <button
                        type="button"
                        onClick={cancelTranscribe}
                        className="rounded-lg bg-destructive px-2.5 py-1 text-xs font-semibold text-destructive-foreground"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                  {(transcribeStatus === "running" ||
                    transcribeStatus === "queued") && (
                    <div className="mt-2">
                      <div className="mb-1 flex justify-between text-[11px] text-muted-foreground">
                        <span>
                          {transcribeStatus === "queued"
                            ? "Queued…"
                            : `Transcribing block ${transcribeBlock}/${TRANSAPP_TRANSCRIBE_SAMPLE.totalBlocks}`}
                        </span>
                        <span className="font-mono">{transcribePct}%</span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-accent transition-[width] duration-300 ease-out motion-reduce:transition-none"
                          style={{ width: `${Math.max(1, transcribePct)}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={startTranscribe}
                  disabled={
                    !transcribeReady ||
                    transcribeStatus === "running" ||
                    transcribeStatus === "queued"
                  }
                  className="inline-flex min-w-[150px] items-center justify-center gap-2 rounded-lg border border-accent bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50"
                >
                  <AudioLines className="h-4 w-4" aria-hidden />
                  Transcribe
                </button>
              </div>
            </div>

            {transcribeStatus === "done" && transcript && (
              <div className="mt-4 rounded-xl border border-border bg-muted/20 p-4">
                <h3 className="m-0 mb-2 text-base font-semibold">Transcript</h3>
                <p className="m-0 whitespace-pre-wrap text-sm leading-relaxed">
                  {transcript}
                </p>
              </div>
            )}
          </section>
        )}

        {tab === "history" && (
          <section className="flex min-h-0 flex-1 flex-col overflow-hidden">
            <h2 className="m-0 text-2xl font-semibold tracking-tight">
              History
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Projects, reviews, and past briefs in one place.
            </p>

            <div className="relative mt-4 max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={historyQuery}
                onChange={(e) => setHistoryQuery(e.target.value)}
                placeholder="Search history..."
                className="h-10 w-full rounded-lg border border-border bg-background pl-10 pr-3 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              />
            </div>

            <ul className="m-0 mt-4 flex list-none flex-col gap-2 overflow-y-auto p-0 pb-4">
              {filteredHistory.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => openHistoryItem(item)}
                    className="flex w-full flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-muted/20 px-4 py-3 text-left transition-colors hover:border-accent/40 hover:bg-muted/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <div className="min-w-0">
                      <p className="m-0 truncate text-sm font-semibold">
                        {item.title}
                        {item.favorite ? " · ★" : ""}
                      </p>
                      <p className="m-0 mt-0.5 text-xs text-muted-foreground">
                        {item.task} · {item.sourceLang}
                        {item.targetLang ? ` → ${item.targetLang}` : ""}
                        {item.projectName
                          ? ` · ${item.projectName}`
                          : ""} · {item.when}
                      </p>
                    </div>
                    <StatusChip status={item.status} />
                  </button>
                </li>
              ))}
              {!filteredHistory.length && (
                <li className="rounded-xl border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground">
                  No history matches.
                </li>
              )}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-muted/30 px-4 py-3">
      <p className="m-0 font-mono text-2xl text-foreground">{value}</p>
      <p className="m-0 mt-1 font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
    </div>
  );
}

function QuickAction({
  icon: Icon,
  label,
  detail,
  onClick,
}: {
  icon: typeof Languages;
  label: string;
  detail: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-xl border border-border bg-muted/20 px-4 py-3 text-left transition-colors hover:border-foreground/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <Icon className="h-4 w-4 text-foreground" aria-hidden />
      <p className="m-0 mt-2 text-sm font-medium">{label}</p>
      <p className="m-0 mt-0.5 text-xs text-muted-foreground">{detail}</p>
    </button>
  );
}

function Pill({
  label,
  active,
  disabled,
}: {
  label: string;
  active?: boolean;
  disabled?: boolean;
}) {
  return (
    <span
      className={classNames(
        "inline-flex h-8 items-center rounded-full border px-3 text-sm font-medium",
        active
          ? "border-foreground bg-foreground text-background"
          : "border-border text-muted-foreground",
        disabled && "opacity-50",
      )}
    >
      {label}
    </span>
  );
}

function GhostIconButton({
  icon: Icon,
  label,
  onClick,
  disabled,
}: {
  icon: typeof Upload;
  label: string;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50"
    >
      <Icon className="h-3.5 w-3.5" aria-hidden />
      {label}
    </button>
  );
}

function StatusChip({ status }: { status: TransappHistoryItem["status"] }) {
  return (
    <span
      className={classNames(
        "rounded-md px-2 py-0.5 text-[11px] font-semibold uppercase",
        status === "done" && "bg-accent/15 text-accent",
        status === "failed" && "bg-destructive/15 text-destructive",
        (status === "cancelled" ||
          status === "queued" ||
          status === "translating" ||
          status === "transcribing") &&
          "border border-border text-muted-foreground",
      )}
    >
      {status}
    </span>
  );
}
