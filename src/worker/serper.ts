import { detectSourceLanguage, matchAllowlistedSource } from './sources';
import type { FatwaSource, RawSearchResult } from './types';

interface SerperOrganicItem {
  title?: string;
  link?: string;
  snippet?: string;
}

interface SerperResponse {
  organic?: SerperOrganicItem[];
}

function buildSiteFilter(sources: FatwaSource[]): string {
  const parts = sources.map((s) => `site:${s.domain}`);
  return parts.length === 1 ? parts[0] : `(${parts.join(' OR ')})`;
}

async function runSingleSerperQuery(
  query: string,
  sources: FatwaSource[],
  apiKey: string
): Promise<RawSearchResult[]> {
  const siteFilter = buildSiteFilter(sources);
  const fullQuery = `${siteFilter} ${query}`.trim();

  const response = await fetch('https://google.serper.dev/search', {
    method: 'POST',
    headers: {
      'X-API-KEY': apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      q: fullQuery,
      num: 8,
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Serper API error (${response.status}): ${errText}`);
  }

  const data = (await response.json()) as SerperResponse;
  const organic = data.organic ?? [];
  const results: RawSearchResult[] = [];

  for (const item of organic) {
    if (!item.link || !item.title) continue;
    const matchedSource = matchAllowlistedSource(item.link, sources);
    if (!matchedSource) continue;

    const snippet = (item.snippet ?? '').trim();
    results.push({
      title: item.title.trim(),
      url: item.link,
      snippet,
      sourceId: matchedSource.id,
      sourceName: matchedSource.name,
      sourceDomain: matchedSource.domain,
      sourceLanguage: detectSourceLanguage(`${item.title} ${snippet}`, item.link),
    });
  }

  return results;
}

export async function searchAllowlistedFatwas(
  queries: string[],
  sources: FatwaSource[],
  apiKey: string
): Promise<RawSearchResult[]> {
  const uniqueQueries = Array.from(
    new Set(queries.map((q) => q.trim()).filter(Boolean))
  ).slice(0, 3);

  if (uniqueQueries.length === 0) {
    return [];
  }

  const batches = await Promise.all(
    uniqueQueries.map((query) => runSingleSerperQuery(query, sources, apiKey))
  );

  const seenUrls = new Set<string>();
  const merged: RawSearchResult[] = [];

  for (const batch of batches) {
    for (const item of batch) {
      const normalized = item.url.replace(/\/+$/, '').toLowerCase();
      if (seenUrls.has(normalized)) continue;
      seenUrls.add(normalized);
      merged.push(item);
    }
  }

  return merged.slice(0, 12);
}
