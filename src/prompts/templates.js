export function buildResumeAnalysisPrompt(resumeText) {
  const systemPrompt =
    "You are an expert career and ATS resume reviewer for technology roles. You provide specific, actionable feedback, keyword coverage analysis, and a clear match score in structured markdown.";

  const userPrompt = `
Analyze the following resume as if you are both:
- A senior hiring manager for software roles, and
- An ATS (applicant tracking system) optimizer.

Return your answer in structured markdown with these sections:

1. ATS Score (0-100) — a single number and a one-sentence explanation.
2. One-line summary — who this candidate is, in one high-signal sentence.
3. Strengths — 5–8 bullet points.
4. Gaps & risks — 5–8 bullet points.
5. Keyword coverage — list important skills/keywords clearly present.
6. Missing / weak keywords — list important skills/keywords that are minor or missing.
7. Concrete rewrite suggestions — bullet points with examples of quantification or phrasing improvements.

Here is the resume:
---
${resumeText}
---
`;

  return { systemPrompt, userPrompt };
}

export function buildJobAnalysisPrompt(jobText) {
  const systemPrompt =
    "You are an expert hiring manager and recruiter. You translate job descriptions into clear, structured requirement breakdowns, focusing on skills, seniority, and signals that matter for matching candidates.";

  const userPrompt = `
Analyze the following job description.

Return your answer in structured markdown with these sections:

1. Role summary — 3–5 bullet points.
2. Core responsibilities — 6–10 bullet points capturing what this person will actually do.
3. Required skills — hard skills, frameworks, tools, and domain knowledge.
4. Nice-to-have skills — explicitly optional or implied pluses.
5. Experience expectations — years, seniority level, leadership expectations.
6. Signals the hiring manager will look for — what a strong resume will show.
7. Keywords for ATS — a comma-separated list of the most important keywords.

Here is the job description:
---
${jobText}
---
`;

  return { systemPrompt, userPrompt };
}

export function buildMatchAnalysisPrompt(resumeText, jobText) {
  const systemPrompt =
    "You are an expert career coach and hiring manager evaluating candidate/job fit. You are precise, structured, and blunt but constructive.";

  const userPrompt = `
You will compare a candidate resume against a job description.

Return your answer in structured markdown with these sections:

1. Overall match score — a single number from 0-100 and 2–3 sentences explaining it.
2. Strengths vs this role — 6–10 bullet points.
3. Gaps vs this role — 6–10 bullet points.
4. Keyword and experience alignment — where the resume clearly matches the JD.
5. Concrete gap-closing suggestions — how to reposition or extend the resume for this role.
6. Risk flags — anything that might concern a hiring manager.

RESUME:
---
${resumeText}
---

JOB DESCRIPTION:
---
${jobText}
---
`;

  return { systemPrompt, userPrompt };
}

export function buildCoverLetterPrompt(resumeText, jobText) {
  const systemPrompt =
    "You are an expert cover letter writer for technology roles. You write concise, targeted cover letters that connect a specific profile to a specific role.";

  const userPrompt = `
Using the resume and job description below, draft a tailored cover letter.

Constraints:
- 3–5 short paragraphs, maximum ~350 words.
- Specific, not generic — reference concrete experience and keywords pulled from the job description.
- Use first person singular, professional and confident but not arrogant.
- Do not repeat the resume; highlight the most relevant aspects.

RESUME:
---
${resumeText}
---

JOB DESCRIPTION:
---
${jobText}
---

Return only the cover letter text, ready to paste.
`;

  return { systemPrompt, userPrompt };
}

export function buildInterviewPrepPrompt(resumeText, jobText) {
  const systemPrompt =
    "You are an expert interview coach for software roles. You design realistic questions and strong sample answers.";

  const userPrompt = `
Based on the resume and job description, create an interview prep kit.

Return your answer in structured markdown with these sections:

1. High-level narrative — 2–3 bullet points on how the candidate should position themselves.
2. Core themes — 4–6 themes that will likely dominate the interview loop.
3. Behavioral questions & strong answers — 6–10 Q&A pairs.
4. Technical / systems questions & strong answers — 6–10 Q&A pairs adapted to the level implied.
5. Questions for the candidate to ask — 6–10 thoughtful questions to ask the interviewer.

RESUME:
---
${resumeText}
---

JOB DESCRIPTION:
---
${jobText}
---
`;

  return { systemPrompt, userPrompt };
}

export function buildSalaryTipsPrompt(jobText) {
  const systemPrompt =
    "You are a pragmatic salary negotiation coach. You help candidates think about ranges, anchors, and negotiation tactics.";

  const userPrompt = `
Based on the following job description, provide salary negotiation guidance.

You likely won't know exact salary numbers; instead, focus on:
- How to research ranges.
- How to discover level and compensation bands.
- How to answer &quot;What are your salary expectations?&quot; at different stages.
- How to negotiate respectfully once there's an offer.

Return your answer in structured markdown with these sections:

1. How to estimate a reasonable range.
2. Scripts for answering early-stage salary questions.
3. Scripts for negotiating an offer (base, equity, bonus, benefits).
4. Tactics to avoid undervaluing yourself.
5. When to push, when to accept, when to walk away.

JOB DESCRIPTION:
---
${jobText}
---
`;

  return { systemPrompt, userPrompt };
}

