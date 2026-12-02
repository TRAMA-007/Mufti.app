export type SourceId = 'islamweb' | 'islamqa' | 'binbaz' | 'binothaimeen';

export interface SourceInfo {
  id: SourceId;
  name: string;
  arabicName: string;
  domain: string;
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

export interface FatwaMatch {
  title: string;
  url: string;
  snippet: string;
  sourceId: SourceId;
  sourceName: string;
  sourceDomain: string;
  sourceLanguage: 'ar' | 'en' | 'other';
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
