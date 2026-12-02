import type { FatwaMatch, RawSearchResult, StoryAnalysis } from './types';

interface GeminiCandidate {
  content?: {
    parts?: Array<{ text?: string }>;
  };
}

interface GeminiResponse {
  candidates?: GeminiCandidate[];
}

const DEFAULT_MODEL = 'gemini-2.5-flash';

async function callGeminiJson<T>(
  apiKey: string,
  model: string,
  systemInstruction: string,
  userPrompt: string
): Promise<T> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: systemInstruction }],
      },
      contents: [
        {
          role: 'user',
          parts: [{ text: userPrompt }],
        },
      ],
      generationConfig: {
        temperature: 0.1,
        responseMimeType: 'application/json',
      },
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini API error (${response.status}): ${errText}`);
  }

  const data = (await response.json()) as GeminiResponse;
  const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) {
    throw new Error('Gemini returned an empty response');
  }

  return JSON.parse(rawText) as T;
}

export async function analyzeStory(
  story: string,
  apiKey: string,
  model = DEFAULT_MODEL
): Promise<StoryAnalysis> {
  const systemInstruction = `You are a neutral query-extraction assistant for an Islamic fatwa search engine.
STRICT RULE: You must NEVER issue, suggest, imply, or generate any religious ruling (fatwa) or Islamic legal opinion.
Your first responsibility is to gatekeep the input:
- Check if the user's text is intelligible (NOT gibberish, random letters, nonsense, or too vague to understand).
- Check if the user's text is within the context of Islam (an Islamic question, worship, halal/haram inquiry, family/financial/social situation seeking an Islamic ruling, creed, ethics, etc.).
- If you cannot understand what the user entered, OR if the text is outside the context of Islam (e.g., programming/coding, math homework, cooking recipes, sports, casual chat, unrelated general knowledge), set "isValidIslamicQuery": false, provide a polite "rejectionReason" in the user's language (or Arabic/English if unclear), and return empty arrays for "searchQueries" and "suggestedKeywords".

If valid and within Islamic context, set "isValidIslamicQuery": true, identify its topic neutrally, check whether it involves sensitive personal rulings (e.g., divorce/talaq, inheritance/mirath division, life-threatening medical decisions, apostasy/takfir, or judicial disputes), and generate search queries to find existing fatwas on scholarly websites (IslamWeb, IslamQA, BinBaz, Ibn Uthaymeen).

Return ONLY valid JSON matching this exact schema:
{
  "detectedLanguage": "ISO 639-1 code like en, ar, fr, ur, id, tr",
  "languageName": "Readable language name in English",
  "isRtl": boolean,
  "isValidIslamicQuery": boolean,
  "rejectionReason": "If isValidIslamicQuery is false, a brief polite message explaining the input was unclear or outside Islamic fatwa scope; otherwise null",
  "topicSummary": "1-2 neutral sentences in the user's language summarizing what the user is asking about, WITHOUT any ruling (empty string if invalid)",
  "isSensitivePersonalCase": boolean,
  "sensitivityReason": "If true, a brief note in the user's language advising consultation with a qualified local scholar/mufti; otherwise null",
  "searchQueries": [
    "Arabic fiqh search query (3-7 words, no quotes/operators)",
    "English fiqh search query (3-7 words, no quotes/operators)"
  ],
  "suggestedKeywords": ["3 to 5 helpful search keywords in the user's language or Arabic/English"]
}`;

  const parsed = await callGeminiJson<StoryAnalysis>(
    apiKey,
    model,
    systemInstruction,
    `User story:\n"""\n${story}\n"""`
  );

  const isValidIslamicQuery = parsed.isValidIslamicQuery === true;
  const searchQueries = isValidIslamicQuery && Array.isArray(parsed.searchQueries)
    ? parsed.searchQueries.filter((q) => typeof q === 'string' && q.trim().length > 0).slice(0, 3)
    : [];
  const suggestedKeywords = isValidIslamicQuery && Array.isArray(parsed.suggestedKeywords)
    ? parsed.suggestedKeywords.filter((k) => typeof k === 'string' && k.trim().length > 0).slice(0, 5)
    : [];

  return {
    detectedLanguage: parsed.detectedLanguage || 'en',
    languageName: parsed.languageName || 'English',
    isRtl: Boolean(parsed.isRtl),
    isValidIslamicQuery,
    rejectionReason: parsed.rejectionReason ?? null,
    topicSummary: isValidIslamicQuery ? parsed.topicSummary || '' : '',
    isSensitivePersonalCase: isValidIslamicQuery && Boolean(parsed.isSensitivePersonalCase),
    sensitivityReason: isValidIslamicQuery ? parsed.sensitivityReason ?? null : null,
    searchQueries,
    suggestedKeywords,
  };
}

interface RankedSelection {
  matches: Array<{
    index: number;
    relevanceReason: string;
    literalTranslationTitle: string;
    literalTranslationExcerpt: string;
  }>;
}

export async function rankAndTranslateResults(
  story: string,
  analysis: StoryAnalysis,
  rawResults: RawSearchResult[],
  apiKey: string,
  model = DEFAULT_MODEL
): Promise<FatwaMatch[]> {
  if (rawResults.length === 0) {
    return [];
  }

  const systemInstruction = `You are a strict retrieval-and-translation assistant for an Islamic fatwa search engine.
ABSOLUTE RULES:
1. NEVER generate, invent, extrapolate, or issue any religious ruling (fatwa) of your own.
2. NEVER state what is halal, haram, permissible, or impermissible unless you are literally translating the exact retrieved source snippet word-for-word.
3. Evaluate ONLY the numbered search results provided below. Select up to 6 results that genuinely address the user's question/topic, ordered from most relevant to least relevant.
4. If NONE of the search results are actually relevant to the user's story, return {"matches": []}.
5. For each selected result:
   - "relevanceReason": 1 short neutral sentence in ${analysis.languageName} (${analysis.detectedLanguage}) explaining why this fatwa topic matches the user's story (do NOT state a ruling).
   - "literalTranslationTitle": Faithful, literal translation of the result's title into ${analysis.languageName}. If it is already in ${analysis.languageName}, keep it verbatim.
   - "literalTranslationExcerpt": Faithful, literal translation of the result's snippet into ${analysis.languageName}, without adding any commentary, conclusion, or ruling. If it is already in ${analysis.languageName}, keep it verbatim.

Return ONLY valid JSON:
{
  "matches": [
    {
      "index": 0,
      "relevanceReason": "...",
      "literalTranslationTitle": "...",
      "literalTranslationExcerpt": "..."
    }
  ]
}`;

  const formattedResults = rawResults
    .map(
      (item, idx) =>
        `[${idx}] Source: ${item.sourceName} (${item.sourceDomain})\nTitle: ${item.title}\nSnippet: ${item.snippet || '(No snippet)'}\nURL: ${item.url}`
    )
    .join('\n\n');

  const userPrompt = `User story (${analysis.languageName}):
"""
${story}
"""

Candidate search results from allowlisted fatwa sites:
${formattedResults}`;

  const ranked = await callGeminiJson<RankedSelection>(
    apiKey,
    model,
    systemInstruction,
    userPrompt
  );

  const matches: FatwaMatch[] = [];
  const seenIndices = new Set<number>();

  for (const item of ranked.matches ?? []) {
    if (
      typeof item.index !== 'number' ||
      item.index < 0 ||
      item.index >= rawResults.length ||
      seenIndices.has(item.index)
    ) {
      continue;
    }
    seenIndices.add(item.index);
    const base = rawResults[item.index];
    matches.push({
      ...base,
      relevanceReason: item.relevanceReason?.trim() || '',
      literalTranslationTitle: item.literalTranslationTitle?.trim() || base.title,
      literalTranslationExcerpt: item.literalTranslationExcerpt?.trim() || base.snippet,
    });
  }

  return matches;
}
