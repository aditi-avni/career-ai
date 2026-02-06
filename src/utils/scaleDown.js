const KEYWORDS = [
  "responsibil",
  "responsibilities",
  "requirement",
  "requirements",
  "qualification",
  "qualifications",
  "experience",
  "skills",
  "must have",
  "nice to have",
  "preferred",
  "key",
  "about the role",
  "what you will do",
  "what you'll do"
];

const TECH_HINTS = [
  "javascript",
  "typescript",
  "react",
  "node",
  "python",
  "java",
  "aws",
  "gcp",
  "azure",
  "kubernetes",
  "docker",
  "sql",
  "graphql"
];

function scoreSentence(sentence) {
  const lower = sentence.toLowerCase();
  let score = 0;

  for (const kw of KEYWORDS) {
    if (lower.includes(kw)) {
      score += 3;
    }
  }

  for (const tech of TECH_HINTS) {
    if (lower.includes(tech)) {
      score += 2;
    }
  }

  if (/[•\-–]/.test(sentence.trim().charAt(0))) {
    score += 2;
  }

  if (/[A-Z]{2,}/.test(sentence)) {
    score += 1;
  }

  if (sentence.length > 300) {
    score -= 1;
  }

  return score;
}

export function scaleDownJobDescription(text) {
  const cleaned = text.replace(/\s+\n/g, "\n").trim();
  if (!cleaned) {
    return { text: "", ratio: 0 };
  }

  const originalLength = cleaned.length;
  const targetLength = Math.max(Math.round(originalLength * 0.2), 400);

  const rawSentences = cleaned
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const sentencesWithScores = rawSentences.map((s, index) => ({
    sentence: s,
    score: scoreSentence(s),
    index
  }));

  sentencesWithScores.sort((a, b) => {
    if (b.score === a.score) {
      return a.index - b.index;
    }
    return b.score - a.score;
  });

  const selected = [];
  const usedIndexes = new Set();
  let totalLength = 0;

  for (const item of sentencesWithScores) {
    if (totalLength >= targetLength) break;
    if (item.score <= 0 && selected.length > 0) continue;

    selected.push(item);
    usedIndexes.add(item.index);
    totalLength += item.sentence.length;

    const nextIndex = item.index + 1;
    if (
      nextIndex < rawSentences.length &&
      !usedIndexes.has(nextIndex) &&
      totalLength < targetLength
    ) {
      const nextSentence = rawSentences[nextIndex];
      selected.push({
        sentence: nextSentence,
        score: scoreSentence(nextSentence) - 1,
        index: nextIndex
      });
      usedIndexes.add(nextIndex);
      totalLength += nextSentence.length;
    }
  }

  selected.sort((a, b) => a.index - b.index);

  const compressedText = selected
    .map((item) => item.sentence.replace(/\s+/g, " ").trim())
    .join("\n\n");

  const finalText = compressedText || cleaned.slice(0, targetLength);

  return {
    text: finalText,
    ratio: finalText.length / originalLength
  };
}

