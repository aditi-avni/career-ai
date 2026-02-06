/**
 * Single abstraction point for calling the underlying LLM.
 * This implementation is fully offline and returns realistic mock content.
 * The function signature and return shape are unchanged so the UI continues
 * to work exactly as before, just with local responses.
 */
export async function callLLM({
  systemPrompt,
  userPrompt,
  temperature = 0.4, // kept for compatibility
  maxTokens = 900 // kept for compatibility
}) {
  const delayMs = 500 + Math.random() * 500;
  await new Promise((resolve) => setTimeout(resolve, delayMs));

  const kind = classifyScenario(systemPrompt, userPrompt);
  const content = buildMockContent(kind, systemPrompt, userPrompt);

  return {
    content,
    isMock: true
  };
}

function classifyScenario(systemPrompt = "", userPrompt = "") {
  const text = `${systemPrompt} ${userPrompt}`.toLowerCase();

  if (text.includes("ats resume reviewer") || text.includes("resume analyzer")) {
    return "resume";
  }
  if (text.includes("job description") || text.includes("hiring manager and recruiter")) {
    return "job";
  }
  if (text.includes("compare a candidate resume") || text.includes("match score")) {
    return "match";
  }
  if (text.includes("cover letter writer") || text.includes("cover letter")) {
    return "cover";
  }
  if (text.includes("interview coach") || text.includes("interview prep")) {
    return "interview";
  }
  if (text.includes("salary negotiation coach") || text.includes("salary")) {
    return "salary";
  }

  return "generic";
}

function buildMockContent(kind, systemPrompt, userPrompt) {
  const trimmedUser = (userPrompt || "").slice(0, 280);

  const resumeOptions = [
    `## ATS Score: 82 / 100

**One‑line summary**: Strong engineer with solid impact, ready for senior IC roles.

### Strengths
- Clear ownership of end‑to‑end features and launches
- Quantified impact (latency, revenue, user growth)
- Modern stack experience (React, TypeScript, cloud)
- Experience mentoring or unblocking teammates

### Gaps & risks
- Seniority could be emphasized more explicitly (scope, ambiguity)
- Impact is strong but can lean even harder on metrics
- Some bullets could be more concise and outcome‑focused

### Suggestions
- Start bullets with verbs and end with measurable outcomes
- Add a short "Profile" section that positions you for your target level
- Group older experience more aggressively to keep resume to ~2 pages`,
    `## ATS Score: 74 / 100

**One‑line summary**: Solid generalist profile with good breadth; needs sharper focus for top‑tier roles.

### Strengths
- Broad coverage across frontend, backend, and DevOps
- Demonstrated history of shipping to production environments
- Comfortable collaborating with product/design

### Gaps & risks
- Keywords for your target stack (frameworks, cloud) are only lightly represented
- Many bullets describe responsibilities, not outcomes
- Senior ownership signals (roadmapping, technical vision) are limited

### Concrete rewrites
- Turn "Responsible for building dashboards" into "Built analytics dashboards used by 120+ users, improving decision speed by 30%"
- Where possible, add scale: users, revenue, latency, SLAs, cost savings
- Add a short "Selected impact" section with 3–5 of your best achievements`,
    `## ATS Score: 89 / 100

**One‑line summary**: Excellent alignment for senior frontend roles with leadership exposure.

### Strengths
- Deep React ecosystem experience (hooks, performance, testing)
- Evidence of leading projects across teams and disciplines
- Strong product thinking and user‑centric decision making

### Gaps & risks
- Minimal mention of experimentation / A/B testing
- Limited explicit mention of observability and reliability practices

### Keyword coverage
- Present: React, TypeScript, design systems, accessibility, CI/CD
- Weak / missing: feature flags, experimentation, SLOs, incident response

### Next steps
- Add 1–2 bullets about how you’ve measured impact (conversion, retention, activation)
- Surface cross‑functional leadership examples near the top of the resume
- Tighten early‑career roles into a brief "Earlier experience" section`
  ];

  const jobOptions = [
    `## Role summary
- Senior frontend engineer focused on complex product surfaces
- Owns critical user journeys end‑to‑end in a modern web stack
- Collaborates tightly with product, design, and backend teams

### Core responsibilities
- Design and ship high‑quality React features from spec to production
- Improve performance, accessibility, and reliability of core flows
- Partner with PM/Design to shape roadmap and trade‑offs
- Mentor other engineers and raise the bar on code quality

### Required skills
- Expert React, TypeScript/JavaScript, and modern CSS
- Experience with design systems and component libraries
- Familiarity with testing (unit, integration, e2e)
- Strong communication and async collaboration skills

### Experience expectations
- 5–8+ years of professional frontend development
- Prior experience owning major product areas or projects`,
    `## Role summary
- Product‑minded engineer building user‑facing features end‑to‑end
- Heavy emphasis on experimentation, data‑driven decisions, and iteration

### Requirements
- Strong React + state management experience
- Comfort working with APIs, caching, and performance optimization
- Ability to collaborate with non‑technical stakeholders

### Nice‑to‑haves
- Experience with analytics tools (Amplitude, Mixpanel, GA)
- Exposure to growth, onboarding, or monetization problems

### Hiring manager signals
- Clear narrative of impact on business metrics
- History of working in ambiguous or 0→1 environments
- Examples of mentoring or leading small initiatives`
  ];

  const matchOptions = [
    `## Overall match: 86 / 100

You’re a strong fit for this role. Your experience with modern frontend stacks, cross‑functional collaboration, and owning product outcomes maps closely to the expectations.

### Strengths vs this role
- Direct experience with React, TypeScript, and component libraries
- Proven track record of shipping features that move key metrics
- Demonstrated collaboration with design and product partners

### Gaps vs this role
- Limited explicit mention of experimentation (A/B tests, feature flags)
- Observability / monitoring experience could be made more visible

### How to close the gap
- Add bullets that highlight experiments you’ve run and measured
- Call out your involvement with dashboards, alerts, and incident response
- Tailor your summary to explicitly mention the role’s focus areas`,
    `## Overall match: 71 / 100

You’re a plausible candidate, but the resume needs tailoring to make the alignment obvious.

### Strengths
- Solid engineering fundamentals and history of shipping
- Exposure to similar problem spaces (B2B SaaS, internal tools, or platforms)

### Gaps
- Keywords from the JD (specific frameworks, domains, or industries) are under‑represented
- The resume reads as generalist; this role wants clearer specialization

### Recommended edits
- Mirror the job title and a few of the most important keywords in your headline
- Add 3–5 bullets under each role that directly reflect the responsibilities listed in the JD
- Consider a short "Relevant experience for this role" section at the top`
  ];

  const coverOptions = [
    `Dear Hiring Manager,

I’m excited to apply for this role and believe my experience building user‑centric products, leading cross‑functional initiatives, and shipping high‑impact features would translate well to your team.

Over the last few years, I’ve owned complex frontend surfaces end‑to‑end — from collaborating with design and product on early discovery, through implementation, testing, and post‑launch iteration. I’ve led efforts to improve performance and reliability, invested in design system components, and used data to guide iterations that improved activation, retention, and user satisfaction.

What attracts me most to this opportunity is the chance to work on meaningful problems with a team that values craft and pragmatism. I’m particularly excited about the emphasis on experimentation, close collaboration with stakeholders, and a bias toward shipping.

Thank you for your time and consideration. I’d welcome the chance to share more about how I can contribute.

Best regards,
[Your Name]`,
    `Hello [Hiring Manager],

I’m writing to express my interest in this position. The role’s focus on building thoughtful, high‑quality product experiences resonates strongly with my background and what I enjoy most as an engineer.

In my current work, I partner closely with designers, PMs, and other engineers to deliver features that balance technical quality with user impact. I’ve helped shape product strategy, introduced improvements to our frontend architecture, and mentored teammates on topics like accessibility, testing, and performance.

The challenges outlined in your job description — especially around scaling a modern frontend stack and improving core user journeys — are areas where I can contribute immediately. I’m particularly excited by the opportunity to bring my experience with React, design systems, and data‑informed iteration to your team.

Thank you for considering my application.

Best,
[Your Name]`
  ];

  const interviewOptions = [
    `## Narrative
- Position yourself as a product‑minded senior engineer who loves turning ambiguous problems into shipped solutions.
- Emphasize collaboration with design, product, and other engineers.

### Behavioral questions & strong answers
1. **Tell me about a time you led a complex project.**
   - Walk through a specific initiative: your role, constraints, trade‑offs, and measurable outcomes.
2. **Describe a time you disagreed with a product decision.**
   - Focus on how you raised concerns, presented data, and aligned with the team.

### Technical themes to prep
- System design for a core user flow (e.g., search, onboarding, dashboards)
- Frontend performance optimization and observability
- Testing strategy (unit, integration, end‑to‑end)

### Questions to ask them
- "What are the top 2–3 product bets for the next 6–12 months?"
- "What does success look like for someone in this role after 6 months?"`,
    `## Interview prep outline

### 1. Your story
- 2–3 minute overview: who you are, your focus areas, and what you’re looking for next.
- Anchor on 3 signature projects that show scale, ambiguity, and impact.

### 2. Likely question areas
- Ownership: "Tell me about something you owned end‑to‑end."
- Collaboration: "How do you work with design and product when there’s ambiguity?"
- Learning: "Describe a time you changed your mind based on feedback or data."

### 3. Practice prompts
- Explain a recent project as if to a non‑technical stakeholder.
- Walk through how you debug a production issue under time pressure.

### 4. Your questions
- "How does this team define and measure success for new features?"
- "What makes someone thrive vs. struggle in this environment?"`
  ];

  const salaryOptions = [
    `## Estimating a range
- Use sites like Levels.fyi, Glassdoor, and Blind to triangulate for your location and level.
- Anchor on a range, not a single number (e.g., "I’m targeting total comp in the 180–210k range").

## Early‑stage scripts
- "I’m still learning about the scope and expectations of the role. For now, I’m comfortable in the typical range for senior engineers in this market."
- "Compensation is important, but I’d love to first confirm mutual fit and impact."

## Negotiation once you have an offer
- Start with gratitude and enthusiasm: "I’m excited about the role and team."
- Then share a data‑backed counter: "Based on market data and my experience, I was expecting closer to X."

## When to push vs. accept
- Push when you have strong signals of mutual fit and some leverage (other processes, scarce skills).
- Accept when the offer is within your researched range and the role/learning are strong.
- Walk away if the gap is large and there’s no flexibility.`,
    `## Research
- Collect data from at least 3 sources (Levels.fyi, peers, public bands where available).
- Adjust for location, level, and company stage.

## Handling "What are your expectations?"
- "I’m looking for a fair offer in line with market for senior roles here; I’d be happy to react to a range you have in mind."
- If pressed: share a range with a floor you’d actually accept.

## Negotiation approach
- Focus on total compensation (base, bonus, equity) and any meaningful benefits.
- Tie your ask to impact: "Given the scope — owning X and Y — I believe a package around Z is appropriate."

## Red flags
- Pressure to decide extremely quickly with no room for questions.
- Refusal to discuss how offers are calibrated or how levels are determined.`
  ];

  const genericOptions = [
    `Here’s a structured way to think about your next career move:

1. Clarify your target
   - Role level (mid, senior, staff)
   - Type of work (product, platform, data, infra)
   - Company stage (early, growth, large)

2. Tune your narrative
   - 3–5 signature projects with clear outcomes
   - A one‑line "who you are" statement

3. Tighten your materials
   - A focused resume aligned to your target roles
   - A reusable, adaptable cover letter outline

4. Run a weekly loop
   - Apply, network, interview, reflect, adjust
   - Keep a lightweight tracker so nothing falls through the cracks.`,
    `Let’s create a simple plan for the next 2–3 weeks of your search:

- **Week 1** — Clarify direction and tune your resume
  - Pick 1–2 role archetypes you’re targeting
  - Rewrite your summary and top bullets to mirror those roles

- **Week 2** — Applications and outreach
  - Aim for a small, high‑quality batch of applications (5–10)
  - Reach out to former colleagues or peers for referrals and feedback

- **Week 3** — Interview prep and iteration
  - Practice your story and 6–8 core behavioral questions
  - Refine your resume based on any early signals from recruiters or screeners.`
  ];

  switch (kind) {
    case "resume":
      return randomChoice(resumeOptions);
    case "job":
      return randomChoice(jobOptions);
    case "match":
      return randomChoice(matchOptions);
    case "cover":
      return randomChoice(coverOptions);
    case "interview":
      return randomChoice(interviewOptions);
    case "salary":
      return randomChoice(salaryOptions);
    default: {
      const base = randomChoice(genericOptions);
      return trimmedUser
        ? `${base}

---

Context you provided (truncated):
${trimmedUser}`
        : base;
    }
  }
}

function randomChoice(list) {
  if (!Array.isArray(list) || list.length === 0) return "";
  const idx = Math.floor(Math.random() * list.length);
  return list[idx];
}
