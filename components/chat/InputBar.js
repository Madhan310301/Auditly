import React from "react";
import { LoaderCircle, Send } from "lucide-react";

export default function InputBar({ draft, setDraft, onSend, isSending, textareaRef }) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSend(); }} className="rounded-[28px] border border-white/10 bg-white/6 p-3 shadow-inner shadow-slate-950/20">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <textarea
          ref={textareaRef}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Ask FinPilot AI about budgeting, debt, investments, or spending..."
          rows={3}
          className="min-h-[84px] flex-1 resize-none rounded-[22px] border border-white/10 bg-slate-950/60 px-4 py-3 text-[15px] leading-7 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/20"
          disabled={isSending}
          aria-label="FinPilot message input"
        />

        <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
          <p className="hidden max-w-[180px] text-right text-xs leading-5 text-slate-400 sm:block">Press Enter to send. Shift + Enter for a new line.</p>
          <button
            type="submit"
            disabled={isSending || !draft.trim()}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-5 text-sm font-semibold text-white shadow-lg shadow-cyan-950/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
            aria-label="Send message"
          >
            {isSending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Send
          </button>
        </div>
      </div>
    </form>
  );
}
