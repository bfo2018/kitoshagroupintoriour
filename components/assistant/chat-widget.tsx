"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Loader2, MessageCircle, Send, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { RecommendationCards } from "@/components/assistant/recommendation-cards";
import { Button } from "@/components/ui/button";
import type { CatalogueEntry } from "@/lib/ai/catalogue-context";
import {
  parseAssistantContent,
  resolveCatalogueEntries,
} from "@/lib/ai/parse-designs";
import { cn } from "@/lib/utils";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const SUGGESTIONS = [
  "I need 40 hotel rooms, modern style",
  "School furniture for 4 classrooms",
  "Office package under ₹15,00,000",
];

export function ChatWidget() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [catalogue, setCatalogue] = useState<CatalogueEntry[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hi — I'm Kitosha's design assistant. Tell me your space type, quantity, budget, and style, and I'll recommend packages with real catalogue prices (ex-GST).",
    },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    void fetch("/api/catalogue")
      .then((res) => res.json())
      .then((data: { designs?: CatalogueEntry[] }) => {
        setCatalogue(data.designs ?? []);
      })
      .catch(() => {
        /* mock catalogue will still be available server-side on send */
      });
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }, [messages, open, reduce]);

  const canSend = input.trim().length > 0 && !busy;

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || busy) return;

    setError(null);
    setInput("");
    const userMessage: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };
    const apiMessages = [...messages, userMessage].map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setMessages((prev) => [...prev, userMessage]);
    setBusy(true);

    const assistantId = `a-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      { id: assistantId, role: "assistant", content: "" },
    ]);

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages }),
        signal: controller.signal,
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(payload?.error || "Assistant unavailable");
      }

      if (!response.body) {
        throw new Error("No response stream");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });
        setMessages((prev) =>
          prev.map((message) =>
            message.id === assistantId
              ? { ...message, content: accumulated }
              : message,
          ),
        );
      }
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      const message =
        err instanceof Error ? err.message : "Something went wrong";
      setError(message);
      setMessages((prev) =>
        prev.map((item) =>
          item.id === assistantId
            ? {
                ...item,
                content:
                  item.content ||
                  "I couldn't reach the assistant just now. Please try again, or use Talk to Team.",
              }
            : item,
        ),
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <div className="fixed bottom-5 right-5 z-[70] md:bottom-8 md:right-8">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="mb-3 flex h-[min(70vh,36rem)] w-[min(100vw-2rem,24rem)] flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface/95 shadow-2xl backdrop-blur-xl"
              role="dialog"
              aria-label="Kitosha design assistant"
            >
              <header className="flex items-center justify-between border-b border-white/8 px-4 py-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-accent">
                    Assistant
                  </p>
                  <p className="font-display text-lg text-foreground">
                    Design your package
                  </p>
                </div>
                <button
                  type="button"
                  className="rounded-full p-2 text-muted hover:bg-white/5 hover:text-foreground"
                  aria-label="Close assistant"
                  onClick={() => setOpen(false)}
                >
                  <X size={16} />
                </button>
              </header>

              <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3">
                {messages.map((message) => (
                  <MessageBubble
                    key={message.id}
                    message={message}
                    catalogue={catalogue}
                  />
                ))}
                {error && (
                  <p className="text-xs text-copper" role="alert">
                    {error}
                  </p>
                )}
                <div ref={bottomRef} />
              </div>

              {!messages.some((m) => m.role === "user") && (
                <div className="flex flex-wrap gap-2 border-t border-white/5 px-4 py-2">
                  {SUGGESTIONS.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-muted hover:border-accent/40 hover:text-foreground"
                      onClick={() => void send(suggestion)}
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}

              <form
                className="flex items-end gap-2 border-t border-white/8 p-3"
                onSubmit={(event) => {
                  event.preventDefault();
                  void send(input);
                }}
              >
                <label className="sr-only" htmlFor="assistant-input">
                  Message
                </label>
                <textarea
                  id="assistant-input"
                  rows={1}
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Space type, qty, budget, style…"
                  className="max-h-28 flex-1 resize-none rounded-xl border border-white/10 bg-background/50 px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted/60 focus:border-accent/40"
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && !event.shiftKey) {
                      event.preventDefault();
                      void send(input);
                    }
                  }}
                />
                <Button
                  type="submit"
                  size="icon"
                  disabled={!canSend}
                  aria-label="Send message"
                >
                  {busy ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <Send size={16} />
                  )}
                </Button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className={cn(
            "inline-flex h-14 items-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-background shadow-lg transition hover:bg-accent/90",
            open && "bg-surface text-foreground border border-white/15",
          )}
          data-cursor="magnetic"
          aria-expanded={open}
        >
          {open ? <X size={18} /> : <MessageCircle size={18} />}
          <span className="hidden sm:inline">
            {open ? "Close" : "Ask Kitosha"}
          </span>
        </button>
      </div>
    </>
  );
}

function MessageBubble({
  message,
  catalogue,
}: {
  message: ChatMessage;
  catalogue: CatalogueEntry[];
}) {
  const parsed = useMemo(
    () => parseAssistantContent(message.content),
    [message.content],
  );
  const cards = useMemo(
    () => resolveCatalogueEntries(parsed.refs, catalogue),
    [parsed.refs, catalogue],
  );

  const isUser = message.role === "user";

  return (
    <div className={cn("flex", isUser ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[92%] rounded-2xl px-3 py-2 text-sm leading-relaxed",
          isUser
            ? "bg-accent text-background"
            : "border border-white/8 bg-background/50 text-foreground",
        )}
      >
        {parsed.text ? (
          <p className="whitespace-pre-wrap">{parsed.text}</p>
        ) : (
          !isUser && (
            <span className="inline-flex items-center gap-2 text-muted">
              <Loader2 size={14} className="animate-spin" /> Thinking…
            </span>
          )
        )}
        {!isUser && <RecommendationCards designs={cards} />}
      </div>
    </div>
  );
}
