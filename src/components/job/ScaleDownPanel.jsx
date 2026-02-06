import React, { useState } from "react";
import { scaleDownJobDescription } from "../../utils/scaleDown";

function ScaleDownPanel({ jobText, setJobText }) {
  const [compressed, setCompressed] = useState("");
  const [compressionRatio, setCompressionRatio] = useState(null);

  const handleScaleDown = () => {
    if (!jobText.trim()) return;
    const result = scaleDownJobDescription(jobText);
    setCompressed(result.text);
    setCompressionRatio(result.ratio);
  };

  return (
    <div className="rounded-3xl border border-slate-900 bg-slate-950/90 shadow-lg shadow-slate-950/60 overflow-hidden flex flex-col">
      <div className="px-3 sm:px-4 py-2.5 border-b border-slate-900 flex items-center justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-slate-100">
            ScaleDown · Job description compressor
          </p>
          <p className="text-[10px] text-slate-500">
            Compress long JDs by ~80% while preserving skills & requirements.
          </p>
        </div>
      </div>

      <div className="flex-1 grid grid-rows-[auto_minmax(0,1fr)] gap-px bg-slate-900/70">
        <div className="bg-slate-950/90 px-3 sm:px-4 py-2 space-y-2">
          <textarea
            className="w-full h-24 resize-none rounded-2xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-[11px] text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-brand-500/70 scrollbar-thin"
            value={jobText}
            onChange={(e) => setJobText(e.target.value)}
            placeholder="Paste or edit the job description used across the assistant."
          />
          <button
            type="button"
            onClick={handleScaleDown}
            className="inline-flex items-center justify-center rounded-full bg-brand-500 px-3 py-1.5 text-[11px] font-semibold text-white shadow-lg shadow-brand-500/40 hover:bg-brand-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!jobText.trim()}
          >
            Run ScaleDown
          </button>
          {compressionRatio !== null && (
            <p className="text-[10px] text-slate-400">
              Compressed to{" "}
              <span className="text-brand-300 font-medium">
                {Math.round(compressionRatio * 100)}%
              </span>{" "}
              of original length (target ≈ 20%).
            </p>
          )}
        </div>

        <div className="bg-slate-950/90 px-3 sm:px-4 py-2 flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-[10px] text-slate-500">
            <span>Before</span>
            <span>After</span>
          </div>
          <div className="grid grid-cols-2 gap-2 min-h-[120px] max-h-40">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 px-2.5 py-2 text-[10px] text-slate-200 overflow-y-auto scrollbar-thin">
              {jobText ? (
                <pre className="whitespace-pre-wrap font-normal">
                  {jobText}
                </pre>
              ) : (
                <p className="text-slate-500">
                  Paste a job description to see a side‑by‑side comparison.
                </p>
              )}
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 px-2.5 py-2 text-[10px] text-slate-200 overflow-y-auto scrollbar-thin">
              {compressed ? (
                <pre className="whitespace-pre-wrap font-normal">
                  {compressed}
                </pre>
              ) : (
                <p className="text-slate-500">
                  Click &quot;Run ScaleDown&quot; to generate a compressed JD
                  focusing on skills, experience, and key requirements.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ScaleDownPanel;

