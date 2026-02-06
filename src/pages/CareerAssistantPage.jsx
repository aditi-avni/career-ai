import React, { useState } from "react";
import ChatLayout from "../components/chat/ChatLayout";
import ApplicationTracker from "../components/tracker/ApplicationTracker";
import ScaleDownPanel from "../components/job/ScaleDownPanel";

const TOOLS = [
  { id: "resume", label: "Resume analyzer" },
  { id: "job", label: "Job description analyzer" },
  { id: "match", label: "Resume ↔ Job match" },
  { id: "cover", label: "Cover letter generator" },
  { id: "interview", label: "Interview prep" },
  { id: "salary", label: "Salary negotiation tips" },
  { id: "scaledown", label: "ScaleDown (JD compression)" }
];

function CareerAssistantPage({ onBackToLanding }) {
  const [activeTool, setActiveTool] = useState("resume");
  const [resumeText, setResumeText] = useState("");
  const [jobText, setJobText] = useState("");

  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      <header className="border-b border-slate-900/80 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-3">
          <button
            onClick={onBackToLanding}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900/60 px-3 py-1.5 text-xs text-slate-300 hover:border-slate-600 hover:bg-slate-900 transition-colors"
          >
            <span className="text-lg leading-none">←</span>
            <span>Overview</span>
          </button>
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex flex-col text-right">
              <span className="text-xs font-medium text-slate-200">
                Career AI Assistant
              </span>
              <span className="text-[10px] text-slate-500">
                Frontend-only · Connect your API key
              </span>
            </div>
            <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-brand-500 to-emerald-400 flex items-center justify-center text-xs font-bold">
              CA
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto max-w-6xl w-full px-4 py-4 pb-6 flex flex-col lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,1.1fr)] gap-4">
        <section className="flex flex-col min-h-[60vh] rounded-3xl border border-slate-900 bg-slate-950/80 shadow-xl shadow-slate-950/60 overflow-hidden">
          <div className="border-b border-slate-900 bg-slate-950/70 px-3 sm:px-4 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-slate-100">
                Chat workspace
              </p>
              <p className="text-[11px] text-slate-500">
                Select a tool, paste your resume and/or a job description, then
                ask the assistant.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 justify-start sm:justify-end">
              {TOOLS.map((tool) => (
                <button
                  key={tool.id}
                  onClick={() => setActiveTool(tool.id)}
                  className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] transition-colors ${
                    activeTool === tool.id
                      ? "border-brand-400 bg-brand-500/20 text-brand-100"
                      : "border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-600"
                  }`}
                >
                  {tool.label}
                </button>
              ))}
            </div>
          </div>

          <ChatLayout
            activeTool={activeTool}
            resumeText={resumeText}
            jobText={jobText}
            setResumeText={setResumeText}
            setJobText={setJobText}
          />
        </section>

        <aside className="flex flex-col gap-4">
          <ScaleDownPanel jobText={jobText} setJobText={setJobText} />
          <ApplicationTracker />
        </aside>
      </main>
    </div>
  );
}

export default CareerAssistantPage;

