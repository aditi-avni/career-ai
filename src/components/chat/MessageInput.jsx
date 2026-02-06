import React, { useState } from "react";

const DEFAULT_PLACEHOLDERS = {
  resume: "Ask for ATS-style resume feedback, missing keywords, or suggestions…",
  job: "Ask to extract required skills, seniority, and responsibilities…",
  match:
    "Ask how well your resume matches this role and how to close gaps…",
  cover:
    "Ask for a tailored cover letter based on your resume and this job…",
  interview:
    "Ask for interview questions, answers, and a prep plan for this role…",
  salary:
    "Ask for salary range guidance and negotiation talking points for this role…",
  scaledown: "Ask to work with the compressed job description output…"
};

function MessageInput({ onSubmit, isLoading, activeTool }) {
  const [draft, setDraft] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(draft.trim() || undefined);
    setDraft("");
  };

  const placeholder =
    DEFAULT_PLACEHOLDERS[activeTool] ||
    "Ask anything about your resume, this job, or your search…";

  return (
    <form
      onSubmit={handleSubmit}
      className="px-3 sm:px-4 py-2.5 flex items-end gap-2"
    >
      <textarea
        rows={2}
        className="flex-1 resize-none rounded-2xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-brand-500/70 scrollbar-thin"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder={placeholder}
        disabled={isLoading}
      />
      <button
        type="submit"
        disabled={isLoading}
        className="inline-flex h-9 items-center justify-center rounded-full bg-brand-500 px-4 text-xs font-semibold text-white shadow-lg shadow-brand-500/40 hover:bg-brand-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? "Thinking…" : "Ask assistant"}
      </button>
    </form>
  );
}

export default MessageInput;

