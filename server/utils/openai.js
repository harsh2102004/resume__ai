import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const inferredBaseUrl = process.env.OPENAI_API_KEY?.startsWith("sk-or-")
  ? "https://openrouter.ai/api/v1"
  : undefined;
const baseURL = process.env.OPENAI_BASE_URL || inferredBaseUrl;

const clientOptions = {
  apiKey: process.env.OPENAI_API_KEY,
};

if (baseURL) {
  clientOptions.baseURL = baseURL;
}

const openai = new OpenAI(clientOptions);

const DEFAULT_OPENROUTER_MODEL = "nex-agi/nex-n2-pro:free";
const configuredModel = process.env.OPENAI_MODEL;

const reviewModel =
  configuredModel && configuredModel !== "openrouter/free"
    ? configuredModel
    : baseURL
    ? DEFAULT_OPENROUTER_MODEL
    : "gpt-4o-mini";

const emptyScore = {
  overall: 0,
  skills: 0,
  experience: 0,
  projects: 0,
  impact: 0,
};

const fallbackFeedback = (summary, error = true) => ({
  resumeType: "Unknown",
  score: emptyScore,
  summary,
  pros: [],
  cons: [],
  suggestions: [],
  formattingTips: [],
  keywordsToAdd: [],
  wordsToRemove: [],
  error,
});

const parseJsonResponse = (content) => {
  const cleaned = content
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/, "")
    .replace(/```$/, "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("No JSON object found in AI response");
    return JSON.parse(match[0]);
  }
};

const normalizeFeedback = (feedback) => ({
  resumeType: feedback.resumeType || "Unknown",
  score:
    feedback.score && typeof feedback.score === "object"
      ? { ...emptyScore, ...feedback.score }
      : emptyScore,
  summary: feedback.summary || "No summary was returned.",
  pros: Array.isArray(feedback.pros) ? feedback.pros : [],
  cons: Array.isArray(feedback.cons) ? feedback.cons : [],
  suggestions: Array.isArray(feedback.suggestions) ? feedback.suggestions : [],
  formattingTips: Array.isArray(feedback.formattingTips)
    ? feedback.formattingTips
    : [],
  keywordsToAdd: Array.isArray(feedback.keywordsToAdd)
    ? feedback.keywordsToAdd
    : [],
  wordsToRemove: Array.isArray(feedback.wordsToRemove)
    ? feedback.wordsToRemove
    : [],
  error: false,
});

export const getAIReview = async (resumeText) => {
  if (!process.env.OPENAI_API_KEY) {
    return fallbackFeedback(
      "AI review is not configured. Add OPENAI_API_KEY to server/.env and restart the server."
    );
  }

  const prompt = `
Review this resume and return only valid JSON. Do not include markdown fences,
comments, explanations, or extra text.

Use this exact JSON shape:
{
  "resumeType": "Tech or Non-Tech",
  "score": {
    "overall": 0,
    "skills": 0,
    "experience": 0,
    "projects": 0,
    "impact": 0
  },
  "summary": "Short, honest summary",
  "pros": ["What works well"],
  "cons": ["What needs work"],
  "suggestions": ["Specific improvement suggestions"],
  "formattingTips": ["Formatting improvements"],
  "keywordsToAdd": ["Relevant missing keywords"],
  "wordsToRemove": ["Vague or weak words to remove"]
}

Scoring rules:
- Be strict. A 7+ means the resume is competitive.
- Focus on measurable impact, clarity, ATS friendliness, and role fit.
- Include practical rewrite suggestions where useful.

Resume:
"""${resumeText.slice(0, 15000)}"""
`;

  try {
    const response = await openai.chat.completions.create({
      model: reviewModel,
      messages: [
        {
          role: "system",
          content:
            "You are a senior resume reviewer. Return only valid JSON that matches the requested schema.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.2,
      max_tokens: 1200,
      response_format: baseURL ? undefined : { type: "json_object" },
    });

    const result = response.choices[0]?.message?.content?.trim();
    if (!result) throw new Error("AI returned an empty response");

    return normalizeFeedback(parseJsonResponse(result));
  } catch (error) {
    console.error("AI review failed:", {
      message: error.message,
      status: error.status,
      model: reviewModel,
      baseURL,
    });
    return fallbackFeedback(
      "AI review failed. Check your API key, model, and OPENAI_BASE_URL settings, then try again."
    );
  }
};

export const getAIResponse = async (prompt) => {
  const response = await openai.chat.completions.create({
    model: reviewModel,
    messages: [{ role: "user", content: prompt }],
    temperature: 0.7,
    max_tokens: 2000,
  });

  return response.choices[0].message.content.trim();
};

export const getOpenAIResponse = getAIResponse;

