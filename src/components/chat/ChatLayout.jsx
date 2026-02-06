import React, { useState } from "react";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import { callLLM } from "../../services/llmService";
import {
  buildResumeAnalysisPrompt,
  buildJobAnalysisPrompt,
  buildMatchAnalysisPrompt,
  buildCoverLetterPrompt,
  buildInterviewPrepPrompt,
  buildSalaryTipsPrompt
} from "../../prompts/templates";

function ChatLayout({
  activeTool,
  resumeText,
  jobText,
  setResumeText,
  setJobText
}) {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (userMessageOverride) => {
    setError(null);

    if (!resumeText && (activeTool === "resume" || activeTool === "match" || activeTool === "cover" || activeTool === "interview")) {
      setError("Please paste your resume text first.");
      return;
    }
    if (!jobText && (activeTool === "job" || activeTool === "match" || activeTool === "cover" || activeTool === "interview" || activeTool === "salary")) {
      setError("Please paste a job description first.");
      return;
    }

    let userPrompt;
    let systemPrompt;

    switch (activeTool) {
      case "resume": {
        ({ systemPrompt, userPrompt } = buildResumeAnalysisPrompt(resumeText));
        break;
      }
      case "job": {
        ({ systemPrompt, userPrompt } = buildJobAnalysisPrompt(jobText));
        break;
      }
      case "match": {
        ({ systemPrompt, userPrompt } = buildMatchAnalysisPrompt(resumeText, jobText));
        break;
      }
      case "cover": {
        ({ systemPrompt, userPrompt } = buildCoverLetterPrompt(resumeText, jobText));
        break;
      }
      case "interview": {
        ({ systemPrompt, userPrompt } = buildInterviewPrepPrompt(resumeText, jobText));
        break;
      }
      case "salary": {
        ({ systemPrompt, userPrompt } = buildSalaryTipsPrompt(jobText));
        break;
      }
      default: {
        systemPrompt =
          "You are a helpful career assistant focused on resumes, job descriptions, and interviews.";
        userPrompt =
          userMessageOverride ||
          "Provide general career guidance based on my resume and job description.";
      }
    }

    const userMessage = {
      id: Date.now().toString() + "-user",
      role: "user",
      tool: activeTool,
      content:
        userMessageOverride ||
        `Run ${activeTool} analysis based on the current resume and job description.`,
      createdAt: new Date().toISOString()
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await callLLM({
        systemPrompt,
        userPrompt
      });

      const assistantMessage = {
        id: Date.now().toString() + "-assistant",
        role: "assistant",
        tool: activeTool,
        content: response.content,
        createdAt: new Date().toISOString(),
        isMock: response.isMock || false
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      console.error(err);
      setError(
        err?.message ||
          "Something went wrong while talking to the language model."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <div className="grid grid-rows-[auto_minmax(0,1fr)] sm:grid-rows-1 sm:grid-cols-2 gap-px bg-slate-900/80 border-b border-slate-900">
        <div className="bg-slate-950/80 px-3 sm:px-4 py-2.5 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-medium text-slate-200">
              Resume (paste raw text)
            </p>
            <span className="text-[10px] text-slate-500">
              Private · stays in browser
            </span>
          </div>
          <textarea
            className="h-32 sm:h-40 resize-none rounded-2xl border border-slate-800 bg-slate-900/80 px-3 py-2.5 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-brand-500/70 scrollbar-thin"
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            placeholder="Paste your resume here. Plain text works best — copy from PDF or DOC."
          />
        </div>

        <div className="bg-slate-950/80 px-3 sm:px-4 py-2.5 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-medium text-slate-200">
              Job description
            </p>
            <span className="text-[10px] text-slate-500">
              Used for JD, match, cover, interview, salary
            </span>
          </div>
          <textarea
            className="h-32 sm:h-40 resize-none rounded-2xl border border-slate-800 bg-slate-900/80 px-3 py-2.5 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-brand-500/70 scrollbar-thin"
            value={jobText}
            onChange={(e) => setJobText(e.target.value)}
            placeholder="Paste a job description here. Long postings are okay — ScaleDown can compress them."
          />
        </div>
      </div>

      <div className="flex-1 flex flex-col min-h-0">
        <MessageList messages={messages} isLoading={isLoading} />
        <div className="border-t border-slate-900 bg-slate-950/80">
          {error && (
            <div className="px-3 sm:px-4 pt-2 text-[11px] text-amber-300">
              {error}
            </div>
          )}
          <MessageInput
            onSubmit={handleSubmit}
            isLoading={isLoading}
            activeTool={activeTool}
          />
        </div>
      </div>
    </div>
  );
}

export default ChatLayout;

