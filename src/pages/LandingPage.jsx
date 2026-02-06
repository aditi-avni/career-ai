import React from "react";

function LandingPage({ onGetStarted }) {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <header className="border-b border-slate-800/60">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-brand-500 to-emerald-400 flex items-center justify-center text-xs font-bold">
              CA
            </div>
            <div>
              <p className="text-sm font-semibold tracking-tight">
                Career AI Assistant
              </p>
              <p className="text-xs text-slate-400">
                Your personal career copilot
              </p>
            </div>
          </div>

          <button
            onClick={onGetStarted}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 hover:bg-brand-400 transition-colors"
          >
            Get started
          </button>
        </div>
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-12 lg:py-20 grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-center">
          <section>
            <p className="inline-flex items-center rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-200 mb-4">
              Built for modern job seekers
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-slate-50 mb-4">
              Land your next role with an{" "}
              <span className="bg-gradient-to-r from-brand-400 to-emerald-300 bg-clip-text text-transparent">
                AI career copilot
              </span>
              .
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl mb-6">
              Analyze your resume, decode job descriptions, generate tailored
              cover letters, prep for interviews, and track every application —
              all in a single conversational workspace.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <button
                onClick={onGetStarted}
                className="inline-flex items-center justify-center rounded-full bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/40 hover:bg-brand-400 transition-colors"
              >
                Launch assistant
              </button>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-300 text-xs border border-emerald-500/30">
                  ✓
                </span>
                <span>No signup. Runs locally. Connect your own API key.</span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 px-3 py-3">
                <p className="font-semibold text-slate-100 mb-1">
                  Resume insights
                </p>
                <p className="text-slate-400">
                  Get ATS-style feedback and keyword coverage in seconds.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 px-3 py-3">
                <p className="font-semibold text-slate-100 mb-1">
                  Matching engine
                </p>
                <p className="text-slate-400">
                  See how well your profile aligns with each role.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 px-3 py-3">
                <p className="font-semibold text-slate-100 mb-1">
                  Interview prep
                </p>
                <p className="text-slate-400">
                  Targeted questions, suggested answers, and negotiation tips.
                </p>
              </div>
            </div>
          </section>

          <aside className="relative">
            <div className="absolute -inset-6 rounded-3xl bg-gradient-to-tr from-brand-500/20 via-emerald-400/10 to-sky-500/10 blur-3xl opacity-70" />
            <div className="relative rounded-3xl border border-slate-800/80 bg-slate-950/80 p-4 shadow-2xl backdrop-blur">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-brand-500 to-sky-400 flex items-center justify-center text-xs font-bold">
                    AI
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-50">
                      Career Copilot
                    </p>
                    <p className="text-[10px] text-slate-400">
                      Specialized for tech roles
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-medium text-emerald-300 border border-emerald-500/30">
                  Live preview
                </span>
              </div>

              <div className="space-y-3 text-[11px]">
                <div className="rounded-2xl bg-slate-900/80 border border-slate-800 px-3 py-2.5">
                  <p className="text-[10px] uppercase tracking-wide text-slate-500 mb-1">
                    Resume analyzer
                  </p>
                  <p className="text-slate-100 mb-1">
                    Your profile is a{" "}
                    <span className="font-semibold text-emerald-300">
                      strong match
                    </span>{" "}
                    for senior frontend roles.
                  </p>
                  <p className="text-slate-400">
                    Increase impact by quantifying outcomes and surfacing key
                    React + leadership achievements.
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-900/60 border border-slate-800 px-3 py-2.5">
                  <p className="text-[10px] uppercase tracking-wide text-slate-500 mb-1">
                    Job match score
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="text-slate-100">
                      Staff Frontend Engineer — Platform
                    </p>
                    <span className="text-xs font-semibold text-emerald-300">
                      87 / 100
                    </span>
                  </div>
                  <p className="text-slate-400 mt-1">
                    Excellent alignment on React, systems design, and
                    cross-functional leadership. Fill gaps in observability and
                    experimentation.
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-900/40 border border-slate-800 px-3 py-2.5">
                  <p className="text-[10px] uppercase tracking-wide text-slate-500 mb-1">
                    ScaleDown utility
                  </p>
                  <p className="text-slate-100">
                    Long job posts are compressed by{" "}
                    <span className="font-semibold text-brand-300">
                      ~80%
                    </span>{" "}
                    while preserving skills, experience levels, and core
                    keywords.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <footer className="border-t border-slate-900/80">
        <div className="mx-auto max-w-6xl px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
          <p>Career AI Assistant · Frontend-only prototype</p>
          <p>Bring your own LLM API key · Data stays in your browser</p>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;

