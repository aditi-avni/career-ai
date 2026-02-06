import React from "react";

function ResultCard({ title, body, isMock }) {
  return (
    <div className="max-w-full sm:max-w-xl rounded-2xl border border-slate-800 bg-slate-900/80 px-3 sm:px-4 py-3 shadow-lg shadow-slate-950/60">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-xl bg-gradient-to-tr from-brand-500 to-emerald-400 flex items-center justify-center text-[10px] font-bold text-slate-950">
            AI
          </div>
          <p className="text-[11px] font-semibold text-slate-100">{title}</p>
        </div>
        {isMock && (
          <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-[10px] text-amber-300 border border-amber-500/30">
            Mock response · Configure API key
          </span>
        )}
      </div>
      <div className="prose prose-invert prose-xs max-w-none">
        <pre className="whitespace-pre-wrap text-[11px] leading-relaxed text-slate-100 bg-transparent font-normal">
{body}
        </pre>
      </div>
    </div>
  );
}

export default ResultCard;

