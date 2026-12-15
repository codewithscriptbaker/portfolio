import { FormEvent, useEffect, useRef, useState } from "react";

import {
  HELIX_DOCUMENTS,
  HELIX_PROMPTS,
  type HelixModelMode,
  type HelixPrompt,
} from "@/data/demos/helix";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { classNames } from "@/utility/classNames";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  source?: string;
  streaming?: boolean;
};

const matchPrompt = (text: string): HelixPrompt => {
  const normalized = text.trim().toLowerCase();
  const hit = HELIX_PROMPTS.find(
    (p) =>
      normalized === p.question.toLowerCase() ||
      normalized.includes(p.label.toLowerCase()) ||
      p.question.toLowerCase().includes(normalized.slice(0, 24)),
  );
  return hit ?? HELIX_PROMPTS[0];
};

export default function HelixDemo() {
  const reducedMotion = usePrefersReducedMotion();
  const [modelMode, setModelMode] = useState<HelixModelMode>("local");
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Ask about the attached project documents. Answers cite the source excerpt — simulated RAG, no model call.",
    },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const streamRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "nearest",
    });
  }, [messages, reducedMotion]);

  useEffect(
    () => () => {
      if (streamRef.current) clearInterval(streamRef.current);
    },
    [],
  );

  const pushAnswer = (prompt: HelixPrompt) => {
    const id = `a-${Date.now()}`;
    if (reducedMotion) {
      setMessages((prev) => [
        ...prev,
        {
          id,
          role: "assistant",
          content: prompt.answer,
          source: prompt.source,
        },
      ]);
      setBusy(false);
      return;
    }

    setMessages((prev) => [
      ...prev,
      {
        id,
        role: "assistant",
        content: "",
        source: prompt.source,
        streaming: true,
      },
    ]);

    let i = 0;
    const text = prompt.answer;
    streamRef.current = setInterval(() => {
      i += 2;
      const next = text.slice(0, i);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === id
            ? {
                ...m,
                content: next,
                streaming: i < text.length,
              }
            : m,
        ),
      );
      if (i >= text.length) {
        if (streamRef.current) clearInterval(streamRef.current);
        streamRef.current = null;
        setBusy(false);
      }
    }, 18);
  };

  const ask = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed || busy) return;
    setBusy(true);
    setInput("");
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", content: trimmed },
    ]);
    const prompt = matchPrompt(trimmed);
    window.setTimeout(() => pushAnswer(prompt), reducedMotion ? 0 : 350);
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    ask(input);
  };

  return (
    <div className="grid min-h-[560px] lg:grid-cols-[220px_1fr]">
      <aside className="border-b border-border bg-muted/50 p-3 lg:border-b-0 lg:border-r">
        <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Project files
        </p>
        <ul className="m-0 mb-4 flex list-none flex-col gap-1.5 p-0">
          {HELIX_DOCUMENTS.map((doc) => (
            <li
              key={doc.id}
              className="rounded-lg border border-border bg-background px-3 py-2"
            >
              <p className="m-0 text-sm font-semibold text-foreground">
                {doc.name}
              </p>
              <p className="m-0 mt-0.5 text-xs text-muted-foreground">
                {doc.pages} pages · indexed
              </p>
            </li>
          ))}
        </ul>

        <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Model routing
        </p>
        <div
          className="flex gap-1 rounded-lg border border-border bg-background p-1"
          role="group"
          aria-label="Model mode"
        >
          {(
            [
              { id: "local", label: "Ollama" },
              { id: "cloud", label: "Cloud" },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              aria-pressed={modelMode === mode.id}
              onClick={() => setModelMode(mode.id)}
              className={classNames(
                "flex-1 rounded-md px-2 py-1.5 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                modelMode === mode.id
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {mode.label}
            </button>
          ))}
        </div>
        <p className="mt-2 px-1 text-xs leading-relaxed text-muted-foreground">
          {modelMode === "local"
            ? "Local models — UI unchanged when you switch providers."
            : "OpenAI-compatible endpoint — same chat UX."}
        </p>
      </aside>

      <div className="flex min-h-[420px] flex-col">
        <div className="flex flex-wrap gap-2 border-b border-border px-4 py-3">
          {HELIX_PROMPTS.map((prompt) => (
            <button
              key={prompt.id}
              type="button"
              disabled={busy}
              onClick={() => ask(prompt.question)}
              className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent/40 hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50"
            >
              {prompt.label}
            </button>
          ))}
        </div>

        <div
          className="flex flex-1 flex-col gap-3 overflow-y-auto px-4 py-4"
          aria-live="polite"
        >
          {messages.map((message) => (
            <div
              key={message.id}
              className={classNames(
                "max-w-[90%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed sm:max-w-[78%]",
                message.role === "user"
                  ? "ml-auto bg-accent text-accent-foreground"
                  : "border border-border bg-muted/40 text-foreground",
              )}
            >
              <p className="m-0 whitespace-pre-wrap">
                {message.content}
                {message.streaming && (
                  <span className="ml-0.5 inline-block h-3 w-1 animate-pulse bg-accent align-middle motion-reduce:animate-none" />
                )}
              </p>
              {message.source && !message.streaming && (
                <p className="m-0 mt-2 text-[11px] font-medium text-accent">
                  Sources: {message.source}
                </p>
              )}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={onSubmit}
          className="flex gap-2 border-t border-border p-3 sm:p-4"
        >
          <label htmlFor="helix-demo-input" className="sr-only">
            Ask a question
          </label>
          <input
            id="helix-demo-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about renewal, liability, or air-gapped rules…"
            disabled={busy}
            className="min-w-0 flex-1 rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            className="shrink-0 rounded-lg border border-accent bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground transition-[filter] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
