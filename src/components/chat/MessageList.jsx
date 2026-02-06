import React, { useEffect, useRef } from "react";
import ResultCard from "../common/ResultCard";

const TOOL_LABELS = {
  resume: "Resume analyzer",
  job: "Job description analyzer",
  match: "Resume ↔ Job match",
  cover: "Cover letter generator",
  interview: "Interview prep",
  salary: "Salary negotiation tips",
  scaledown: "ScaleDown (JD compression)"
};

function MessageList({ messages, isLoading }) {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  return (
    <div
      ref={scrollRef}
      className="flex-1 min-h-0 overflow-y-auto bg-slate-950/60 px-3 sm:px-4 py-3 space-y-3 scrollbar-thin"
    >
      {messages.length === 0 && (
        <div className="h-full flex flex-col items-center justify-center text-center text-xs text-slate-500 gap-2">
          <p className="text-slate-300 font-medium">
            Start a conversation with your career copilot
          </p>
          <p className="max-w-md">
            Paste your resume and a job description, select a tool above, then
            click &quot;Ask assistant&quot;. Results appear here as cards you
            can scan quickly.
          </p>
        </div>
      )}

      {messages.map((msg) => {
        const isUser = msg.role === "user";
        const toolLabel = TOOL_LABELS[msg.tool] || "Career assistant";

        if (isUser) {
          return (
            <div
              key={msg.id}
              className="flex justify-end text-[11px] text-slate-200"
            >
              <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-brand-500/80 text-white px-3 py-2 shadow-lg shadow-brand-500/30">
                <p className="text-[10px] uppercase tracking-wide text-brand-100/90 mb-0.5">
                  You · {toolLabel}
                </p>
                <p className="whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          );
        }

        return (
          <div key={msg.id} className="flex justify-start text-xs">
            <ResultCard
              title={`Career AI · ${toolLabel}`}
              body={msg.content}
              isMock={msg.isMock}
            />
          </div>
        );
      })}

      {isLoading && (
        <div className="flex items-center gap-2 text-[11px] text-slate-400">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 border border-slate-700">
            <span className="h-2 w-2 rounded-full bg-brand-400 animate-pulse" />
          </span>
          <span>Thinking with your latest inputs…</span>
        </div>
      )}
    </div>
  );
}

export default MessageList;

