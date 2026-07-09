import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Bot, User } from "lucide-react";

const markdownComponents = {
  p: ({ children }) => <p className="mb-3 whitespace-pre-wrap text-[15px] leading-7 text-slate-100 last:mb-0">{children}</p>,
  ul: ({ children }) => <ul className="mb-3 list-disc space-y-2 pl-5 text-slate-100 last:mb-0">{children}</ul>,
  ol: ({ children }) => <ol className="mb-3 list-decimal space-y-2 pl-5 text-slate-100 last:mb-0">{children}</ol>,
  li: ({ children }) => <li className="pl-1">{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="mb-3 border-l-2 border-cyan-400/60 pl-4 text-slate-300 last:mb-0">{children}</blockquote>
  ),
  strong: ({ children }) => <strong className="font-semibold text-white">{children}</strong>,
  a: ({ children, href }) => (
    <a href={href} target="_blank" rel="noreferrer" className="text-cyan-300 underline decoration-cyan-300/50 underline-offset-4">
      {children}
    </a>
  ),
  code: ({ inline, children }) =>
    inline ? (
      <code className="rounded-md bg-white/10 px-1.5 py-0.5 text-[0.85em] text-cyan-200">{children}</code>
    ) : (
      <code className="rounded-md bg-white/10 px-1.5 py-0.5 text-[0.9em] text-cyan-100">{children}</code>
    ),
  pre: ({ children }) => (
    <pre className="mb-3 overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/80 p-4 text-sm text-slate-100 last:mb-0">{children}</pre>
  ),
};

export default function MessageBubble({ message }) {
  const isUser = message.role === "user";
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} px-2`}>
      <div className="flex items-start gap-3 max-w-[92%] md:max-w-[78%]">
        {!isUser && (
          <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-full bg-cyan-500/20 text-cyan-200">
            <Bot className="h-4 w-4" />
          </div>
        )}

        <div
          className={`rounded-[20px] border px-4 py-3 shadow-md transition ${
            isUser
              ? 'ml-auto rounded-br-[6px] border-cyan-400/20 bg-gradient-to-br from-cyan-500 to-blue-600 text-white'
              : 'rounded-bl-[6px] border-white/8 bg-white/6 text-slate-100 backdrop-blur'
          }`}
        >
          <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-slate-300/80">
            <span>{isUser ? 'You' : message.source || 'FinPilot AI'}</span>
          </div>

          {isUser ? (
            <p className="whitespace-pre-wrap text-[15px] leading-7">{message.content}</p>
          ) : (
            <div className="message-item">
              {Array.isArray(message.tokens) && message.tokens.length > 0 ? (
                // While streaming, render tokens inline and highlight last token
                <div className="whitespace-pre-wrap text-[15px] leading-7">
                  {message.tokens.map((t, i) => {
                    const isLast = i === message.tokens.length - 1;
                    return (
                      <span key={i} className={isLast && message.streaming ? 'token-highlight' : ''}>
                        {t.token}
                      </span>
                    );
                  })}
                  {message.streaming ? <span className="typing-cursor" aria-hidden="true" /> : null}
                </div>
              ) : (
                <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                  {message.content}
                </ReactMarkdown>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
