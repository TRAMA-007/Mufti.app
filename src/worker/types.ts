export interface Env {
  ASSETS: Fetcher;
  GEMINI_API_KEY?: string;
  SERPER_API_KEY?: string;
  GEMINI_MODEL?: string;
}

export type SourceId = 'islamweb' | 'islamqa' | 'binbaz' | 'binothaimeen';

export interface FatwaSource {
  id: SourceId;
  name: string;
  arabicName: string;
  domain: string;
  allowedHosts: string[];
  description: string;
}

export interface StoryAnalysis {
  detectedLanguage: string;
  languageName: string;
  isRtl: boolean;
  isValidIslamicQuery: boolean;
  rejectionReason: string | null;
  topicSummary: string;
  isSensitivePersonalCase: boolean;
  sensitivityReason: string | null;
  searchQueries: string[];
  suggestedKeywords: string[];
}

export interface RawSearchResult {
  title: string;
  url: string;
  snippet: string;
  sourceId: SourceId;
  sourceName: string;
  sourceDomain: string;
  sourceLanguage: 'ar' | 'en' | 'other';
}

export interface FatwaMatch extends RawSearchResult {
  relevanceReason: string;
  literalTranslationTitle: string;
  literalTranslationExcerpt: string;
}

export interface SearchResponse {
  analysis: StoryAnalysis;
  results: FatwaMatch[];
  noMatch: boolean;
  outOfScope?: boolean;
  disclaimer: string;
  searchedDomains: string[];
}
