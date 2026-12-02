import { Hono } from 'hono';
import { analyzeStory, rankAndTranslateResults } from './gemini';
import { searchAllowlistedFatwas } from './serper';
import { FATWA_SOURCES, resolveSelectedSources } from './sources';
import type { Env, SearchResponse } from './types';

const DISCLAIMER_TEXT =
  'Disclaimer: This tool is an AI-assisted search index only. It does NOT issue fatwas or religious rulings. Every result is retrieved directly from established scholarly websites (IslamWeb, IslamQA, Ibn Baz, Ibn Uthaymeen). Any translation shown is a literal machine translation of the source excerpt—always open and read the original source link and consult a qualified local scholar/mufti for personal cases.';

const app = new Hono<{ Bindings: Env }>();

app.get('/api/health', (c) => {
  return c.json({
    ok: true,
    configured: Boolean(c.env.GEMINI_API_KEY && c.env.SERPER_API_KEY),
  });
});

app.get('/api/sources', (c) => {
  return c.json({
    sources: FATWA_SOURCES.map(({ id, name, arabicName, domain, description }) => ({
      id,
      name,
      arabicName,
      domain,
      description,
    })),
  });
});

app.post('/api/search', async (c) => {
  const geminiKey = c.env.GEMINI_API_KEY;
  const serperKey = c.env.SERPER_API_KEY;

  if (!geminiKey || !serperKey) {
    return c.json(
      {
        error:
          'Server is missing required API keys (GEMINI_API_KEY and/or SERPER_API_KEY). Configure them in .dev.vars locally or via `wrangler secret put` in production.',
      },
      503
    );
  }

  let body: { story?: unknown; sources?: unknown };
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: 'Invalid JSON request body.' }, 400);
  }

  const story = typeof body.story === 'string' ? body.story.trim() : '';
  if (story.length < 10) {
    return c.json(
      { error: 'Please describe your situation or question in at least 10 characters.' },
      400
    );
  }

  if (story.length > 4000) {
    return c.json(
      { error: 'Your story is too long (maximum 4000 characters).' },
      400
    );
  }

  const requestedSources = Array.isArray(body.sources)
    ? body.sources.filter((s): s is string => typeof s === 'string')
    : undefined;
  const selectedSources = resolveSelectedSources(requestedSources);
  const model = c.env.GEMINI_MODEL || 'gemini-2.5-flash';

  try {
    const analysis = await analyzeStory(story, geminiKey, model);

    if (!analysis.isValidIslamicQuery || analysis.searchQueries.length === 0) {
      const rejectedPayload: SearchResponse = {
        analysis,
        results: [],
        noMatch: true,
        outOfScope: true,
        disclaimer: DISCLAIMER_TEXT,
        searchedDomains: [],
      };
      return c.json(rejectedPayload);
    }

    const rawResults = await searchAllowlistedFatwas(
      analysis.searchQueries,
      selectedSources,
      serperKey
    );

    const results = await rankAndTranslateResults(
      story,
      analysis,
      rawResults,
      geminiKey,
      model
    );

    const payload: SearchResponse = {
      analysis,
      results,
      noMatch: results.length === 0,
      disclaimer: DISCLAIMER_TEXT,
      searchedDomains: selectedSources.map((s) => s.domain),
    };

    return c.json(payload);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected search error';
    return c.json({ error: message }, 500);
  }
});

app.all('*', (c) => {
  return c.env.ASSETS.fetch(c.req.raw);
});

export default app;
