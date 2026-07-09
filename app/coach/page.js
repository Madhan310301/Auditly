"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  Bot,
  Brain,
  Coins,
  LoaderCircle,
  Send,
  Sparkles,
  TrendingUp,
  Wallet,
} from "lucide-react";

const InputBar = dynamic(() => import("../../components/chat/InputBar"), { ssr: false });
const ConversationList = dynamic(() => import("../../components/chat/ConversationList"), { ssr: false });
import MetricCard from "../../components/chat/MetricCard";
import PromptChip from "../../components/chat/PromptChip";

const STORAGE_KEY = "finpilot-chat-history-v2";

const starterMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "I’m FinPilot AI. Ask me about spending, savings, debt, or investing and I’ll keep it practical, concise, and risk-aware.",
  source: "FinPilot AI",
};

const quickPrompts = [
  "How can I reduce expenses?",
  "Can I invest ₹5000 monthly?",
  "Help me build an emergency fund",
  "How should I pay off debt faster?",
];

const metrics = [
  { label: "Savings", value: "₹24.5K", note: "Healthy monthly surplus", icon: Wallet, accent: "from-emerald-500 to-teal-500" },
  { label: "Investment Growth", value: "+14.2%", note: "Balanced growth signal", icon: TrendingUp, accent: "from-cyan-500 to-blue-500" },
  { label: "Emergency Fund", value: "6.4 mo", note: "Comfortable runway", icon: Coins, accent: "from-violet-500 to-fuchsia-500" },
];

function createId() {
  return typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function TypingDots() {
  return (
    <div role="status" aria-live="polite" className="flex items-center gap-3 rounded-[24px] border border-white/10 bg-white/6 px-4 py-3 text-sm text-slate-300">
      <LoaderCircle className="h-4 w-4 animate-spin text-cyan-300" />
      <span>FinPilot AI is analyzing your request</span>
    </div>
  );
}

export default function AICoach() {
  const [messages, setMessages] = useState([starterMessage]);
  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");
  const scrollRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) setMessages(parsed);
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {}
  }, [messages]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isSending]);

  const sendMessage = async (text) => {
    const content = text.trim();
    if (!content || isSending) return;

    const userId = createId();
    const assistantId = createId();

    const nextMessages = [
      ...messages,
      { id: userId, role: "user", content },
      { id: assistantId, role: "assistant", content: "", tokens: [], streaming: true, source: "FinPilot AI" },
    ];

    setMessages(nextMessages);
    setDraft("");
    setError("");
    setIsSending(true);

    try {
      // create conversation
      const createRes = await fetch("/api/chat/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages.map(({ role, content: c }) => ({ role, content: c })) }),
      });

      if (!createRes.ok) throw new Error("Failed to start conversation");
      const { id } = await createRes.json();

      // SSE with reconnection and resume
      let retries = 0;
      let lastIndex = 0;
      const maxRetries = 5;

      const open = () =>
        new Promise((resolve, reject) => {
          const es = new EventSource(`/api/chat/stream?id=${encodeURIComponent(id)}&since=${lastIndex}`);

          es.addEventListener("token", (e) => {
            try {
              const obj = JSON.parse(e.data);
              // update lastIndex
              if (typeof obj.index === "number") lastIndex = Math.max(lastIndex, obj.index + 1);

              setMessages((cur) =>
                cur.map((m) => {
                  if (m.id !== assistantId) return m;
                  const tokens = Array.isArray(m.tokens) ? [...m.tokens, { index: obj.index, token: obj.token, role: obj.role, confidence: obj.confidence, partialMarkdown: obj.partialMarkdown }] : [{ index: obj.index, token: obj.token, role: obj.role, confidence: obj.confidence, partialMarkdown: obj.partialMarkdown }];
                  return { ...m, tokens, content: tokens.map((t) => t.token).join(""), streaming: true };
                })
              );
            } catch (err) {
              // ignore
            }
          });

          es.addEventListener("done", () => {
            setMessages((cur) => cur.map((m) => (m.id === assistantId ? { ...m, streaming: false } : m)));
            es.close();
            resolve();
          });

          es.addEventListener("error", () => {
            es.close();
            if (retries < maxRetries) {
              retries += 1;
              const backoff = Math.min(30000, 500 * 2 ** retries);
              setTimeout(() => open().then(resolve).catch(reject), backoff);
            } else {
              reject(new Error("EventSource failed"));
            }
          });

          // safety timeout
          setTimeout(() => {
            try {
              es.close();
            } catch {}
            resolve();
          }, 120000);
        });

      await open();
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      setMessages((cur) => cur.filter((m) => m.id !== assistantId));
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    void sendMessage(draft);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(draft);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-2rem)] overflow-hidden rounded-[34px] border border-white/10 bg-slate-950/90 text-white shadow-[0_30px_90px_rgba(2,6,23,0.55)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_32%),radial-gradient(circle_at_top_right,_rgba(59,130,246,0.14),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.12),_transparent_26%)]" />
      <div className="relative flex min-h-[calc(100vh-2rem)] flex-col gap-6 p-4 sm:p-5 lg:p-7 xl:p-8">
        <header className="grid gap-5 xl:grid-cols-[1.3fr_0.9fr]">
          <div className="rounded-[32px] border border-white/10 bg-white/6 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-xl sm:p-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">
              <Sparkles className="h-3.5 w-3.5" />
              FinPilot AI Coach
            </div>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl space-y-4">
                <div className="space-y-3">
                  <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                    Premium financial guidance, in a chat experience that feels built for modern SaaS.
                  </h1>
                  <p className="max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                    Ask about budgeting, investing, debt, or emergency funds. FinPilot keeps context, responds with markdown, and stays focused on clear, practical money advice.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 xl:grid-cols-1">
            {metrics.map((metric) => (
              <MetricCard key={metric.label} {...metric} />
            ))}
          </div>
        </header>

        <main className="grid flex-1 gap-6 xl:grid-cols-[minmax(0,1.55fr)_320px]">
          <section className="flex min-h-0 flex-col rounded-[32px] border border-white/10 bg-white/6 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Conversation</p>
                <h2 className="mt-1 text-lg font-semibold text-white">FinPilot chat</h2>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-2 text-xs text-slate-300">
                <Brain className="h-4 w-4 text-cyan-300" />
                Gemini 1.5 Flash
              </div>
            </div>

            <div className="flex-1 px-4 py-5 sm:px-6">
              <ConversationList messages={messages} isSending={isSending} />
              <div className="mx-auto w-full max-w-4xl">
                {isSending ? <div className="mt-3"><TypingDots /></div> : null}
                <div ref={scrollRef} />
              </div>
            </div>

            <div className="sticky bottom-0 border-t border-white/10 bg-slate-950/70 px-4 py-4 backdrop-blur-xl sm:px-6">
              <div className="mx-auto w-full max-w-4xl">
                <div className="mb-4 flex flex-wrap gap-2">
                  {quickPrompts.map((prompt) => (
                    <PromptChip key={prompt} onClick={() => void sendMessage(prompt)} disabled={isSending}>
                      {prompt}
                    </PromptChip>
                  ))}
                </div>

                {error ? (
                  <div className="mb-4 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
                    {error}
                  </div>
                ) : null}

                <InputBar draft={draft} setDraft={setDraft} onSend={() => sendMessage(draft)} isSending={isSending} textareaRef={textareaRef} />
              </div>
            </div>
          </section>

          <aside className="flex flex-col gap-4 xl:sticky xl:top-6 xl:self-start">
            <div className="rounded-[32px] border border-white/10 bg-white/6 p-5 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 p-3 shadow-lg shadow-cyan-950/20">
                  <Bot className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Assistant profile</p>
                  <p className="text-sm text-slate-400">Professional, concise, risk-aware</p>
                </div>
              </div>

              <div className="space-y-3 rounded-[24px] border border-white/10 bg-slate-950/50 p-4 text-sm leading-6 text-slate-300">
                <p>
                  FinPilot runs only through <span className="text-cyan-300">/api/chat</span> so your API key stays server-side.
                </p>
                <p>
                  The chat keeps multi-turn context, renders markdown, and is tuned for a premium fintech assistant feel.
                </p>
              </div>
            </div>

            <div className="rounded-[32px] border border-white/10 bg-white/6 p-5 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-2xl bg-emerald-500/15 p-3 text-emerald-300">
                  <Coins className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">What it covers</p>
                  <p className="text-sm text-slate-400">Practical money guidance</p>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  "Budgeting and expense reduction ideas.",
                  "Investment guidance with risk reminders.",
                  "Debt payoff strategy and prioritization.",
                  "Emergency fund planning and habit building.",
                ].map((item) => (
                  <div key={item} className="rounded-[22px] border border-white/10 bg-slate-950/50 px-4 py-3 text-sm leading-6 text-slate-300">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
}
