import { useCallback, useEffect, useRef, useState } from "react";

import {
  TRANSAPP_SAMPLES,
  TRANSAPP_SEED_HISTORY,
  type TransappHistoryItem,
  type TransappSampleFile,
} from "@/data/demos/transapp";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { classNames } from "@/utility/classNames";

type View = "translate" | "result" | "history";
type JobStatus = "idle" | "queued" | "running" | "done" | "cancelled";

const NAV = [
  { id: "translate" as const, label: "Translate" },
  { id: "result" as const, label: "Results" },
  { id: "history" as const, label: "History" },
];

export default function TransappDemo() {
  const reducedMotion = usePrefersReducedMotion();
  const [view, setView] = useState<View>("translate");
  const [selectedId, setSelectedId] = useState(TRANSAPP_SAMPLES[0].id);
  const [status, setStatus] = useState<JobStatus>("idle");
  const [block, setBlock] = useState(0);
  const [history, setHistory] = useState<TransappHistoryItem[]>(
    TRANSAPP_SEED_HISTORY,
  );
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const selected =
    TRANSAPP_SAMPLES.find((f) => f.id === selectedId) ?? TRANSAPP_SAMPLES[0];

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => () => clearTimer(), [clearTimer]);

  const finishJob = useCallback(
    (file: TransappSampleFile, finalStatus: "DONE" | "CANCELLED") => {
      clearTimer();
      setStatus(finalStatus === "DONE" ? "done" : "cancelled");
      if (finalStatus === "DONE") {
        setBlock(file.totalBlocks);
        setView("result");
      }
      setHistory((prev) => [
        {
          id: `run-${Date.now()}`,
          name: file.name,
          status: finalStatus,
          type: file.kind === "audio" ? "Transcribe" : "Translate",
          when: "Just now",
        },
        ...prev,
      ]);
    },
    [clearTimer],
  );

  const startJob = () => {
    clearTimer();
    setBlock(0);
    setStatus("queued");

    if (reducedMotion) {
      setStatus("running");
      finishJob(selected, "DONE");
      return;
    }

    window.setTimeout(() => {
      setStatus("running");
      let current = 0;
      timerRef.current = setInterval(() => {
        current += 1;
        setBlock(current);
        if (current >= selected.totalBlocks) {
          finishJob(selected, "DONE");
        }
      }, 90);
    }, 400);
  };

  const cancelJob = () => {
    if (status !== "running" && status !== "queued") return;
    finishJob(selected, "CANCELLED");
  };

  const progress =
    status === "done"
      ? 100
      : Math.min(100, Math.round((block / selected.totalBlocks) * 100));

  return (
    <div className="grid min-h-[520px] md:grid-cols-[200px_1fr]">
      <aside className="border-b border-border bg-muted/50 p-3 md:border-b-0 md:border-r">
        <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Workspace
        </p>
        <nav
          className="flex gap-1 md:flex-col"
          aria-label="Transapp demo views"
        >
          {NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setView(item.id)}
              className={classNames(
                "rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                view === item.id
                  ? "bg-accent text-accent-foreground"
                  : "text-foreground hover:bg-muted",
              )}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      <div className="flex flex-col p-4 sm:p-5">
        {view === "translate" && (
          <div className="flex flex-1 flex-col gap-4">
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                Start a job
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Pick a sample file. In production this runs on local NLLB /
                Whisper with Celery — here the progress is simulated.
              </p>
            </div>

            <fieldset className="m-0 border-0 p-0">
              <legend className="mb-2 text-sm font-semibold text-foreground">
                Sample files
              </legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {TRANSAPP_SAMPLES.map((file) => {
                  const active = file.id === selectedId;
                  return (
                    <button
                      key={file.id}
                      type="button"
                      disabled={status === "running" || status === "queued"}
                      onClick={() => {
                        setSelectedId(file.id);
                        setStatus("idle");
                        setBlock(0);
                      }}
                      className={classNames(
                        "rounded-xl border px-3 py-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60",
                        active
                          ? "border-accent bg-accent/10"
                          : "border-border hover:border-accent/40 hover:bg-muted/60",
                      )}
                    >
                      <span className="block text-sm font-semibold text-foreground">
                        {file.name}
                      </span>
                      <span className="mt-1 block text-xs text-muted-foreground">
                        {file.kind.toUpperCase()} · {file.sizeLabel}
                      </span>
                      <span className="mt-1 block text-xs text-muted-foreground">
                        {file.sourceLang} → {file.targetLang}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="rounded-xl border border-border bg-muted/40 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="m-0 text-sm font-semibold text-foreground">
                    Active job
                  </p>
                  <p className="m-0 mt-1 text-xs text-muted-foreground">
                    {status === "idle" && "Ready — no job running"}
                    {status === "queued" && "Queued…"}
                    {status === "running" &&
                      `Translating block ${block}/${selected.totalBlocks}`}
                    {status === "done" && "Completed"}
                    {status === "cancelled" &&
                      "Cancelled — no worker restart needed"}
                  </p>
                </div>
                <div className="flex gap-2">
                  {(status === "idle" ||
                    status === "done" ||
                    status === "cancelled") && (
                    <button
                      type="button"
                      onClick={startJob}
                      className="rounded-lg border border-accent bg-accent px-3.5 py-2 text-sm font-semibold text-accent-foreground transition-[filter] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      Start job
                    </button>
                  )}
                  {(status === "running" || status === "queued") && (
                    <button
                      type="button"
                      onClick={cancelJob}
                      className="rounded-lg border border-border bg-background px-3.5 py-2 text-sm font-semibold text-foreground transition-colors hover:border-accent/40 hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>

              <div
                className="mt-3 h-2 overflow-hidden rounded-full bg-border"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
                aria-label="Job progress"
              >
                <div
                  className={classNames(
                    "h-full rounded-full bg-accent",
                    !reducedMotion &&
                      "transition-[width] duration-150 ease-out",
                  )}
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {view === "result" && (
          <div className="flex flex-1 flex-col gap-3">
            <h2 className="text-lg font-semibold text-foreground">Result</h2>
            {status === "done" ? (
              <>
                <p className="m-0 text-sm text-muted-foreground">
                  Editable preview for{" "}
                  <span className="font-medium text-foreground">
                    {selected.name}
                  </span>
                </p>
                <div className="flex-1 whitespace-pre-wrap rounded-xl border border-border bg-muted/30 p-4 text-sm leading-relaxed text-foreground">
                  {selected.resultPreview}
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    className="rounded-lg border border-accent bg-accent px-3.5 py-2 text-sm font-semibold text-accent-foreground"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => setView("history")}
                    className="rounded-lg border border-border px-3.5 py-2 text-sm font-semibold text-foreground hover:bg-muted"
                  >
                    Open history
                  </button>
                </div>
              </>
            ) : (
              <p className="rounded-xl border border-dashed border-border px-4 py-10 text-center text-sm text-muted-foreground">
                Run a job from Translate to see an editable result here.
              </p>
            )}
          </div>
        )}

        {view === "history" && (
          <div className="flex flex-1 flex-col gap-3">
            <h2 className="text-lg font-semibold text-foreground">History</h2>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {history.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-muted/30 px-3.5 py-3"
                >
                  <div>
                    <p className="m-0 text-sm font-semibold text-foreground">
                      {item.name}
                    </p>
                    <p className="m-0 mt-0.5 text-xs text-muted-foreground">
                      {item.type} · {item.when}
                    </p>
                  </div>
                  <span
                    className={classNames(
                      "rounded-md px-2 py-0.5 text-xs font-semibold",
                      item.status === "DONE" && "bg-accent/15 text-accent",
                      item.status === "FAILED" &&
                        "bg-destructive/15 text-destructive",
                      item.status === "CANCELLED" &&
                        "border border-border text-muted-foreground",
                    )}
                  >
                    {item.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
