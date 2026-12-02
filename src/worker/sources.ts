import type { FatwaSource, SourceId } from './types';

export const FATWA_SOURCES: FatwaSource[] = [
  {
    id: 'islamweb',
    name: 'IslamWeb',
    arabicName: 'إسلام ويب',
    domain: 'islamweb.net',
    allowedHosts: ['islamweb.net', 'www.islamweb.net'],
    description: 'Fatwa Center at IslamWeb (English & Arabic)',
  },
  {
    id: 'islamqa',
    name: 'IslamQA',
    arabicName: 'الإسلام سؤال وجواب',
    domain: 'islamqa.info',
    allowedHosts: ['islamqa.info', 'www.islamqa.info'],
    description: 'Islam Question & Answer (Multilingual)',
  },
  {
    id: 'binbaz',
    name: 'Ibn Baz',
    arabicName: 'موقع الشيخ ابن باز',
    domain: 'binbaz.org.sa',
    allowedHosts: ['binbaz.org.sa', 'www.binbaz.org.sa'],
    description: 'Official site of Sheikh Abdulaziz ibn Baz',
  },
  {
    id: 'binothaimeen',
    name: 'Ibn Uthaymeen',
    arabicName: 'موقع الشيخ ابن عثيمين',
    domain: 'binothaimeen.net',
    allowedHosts: ['binothaimeen.net', 'www.binothaimeen.net'],
    description: 'Official site of Sheikh Muhammad ibn Uthaymeen',
  },
];

const SOURCE_MAP = new Map<SourceId, FatwaSource>(
  FATWA_SOURCES.map((source) => [source.id, source])
);

export function resolveSelectedSources(requestedIds?: string[]): FatwaSource[] {
  if (!requestedIds || requestedIds.length === 0) {
    return FATWA_SOURCES;
  }
  const matched = requestedIds
    .map((id) => SOURCE_MAP.get(id as SourceId))
    .filter((item): item is FatwaSource => Boolean(item));

  return matched.length > 0 ? matched : FATWA_SOURCES;
}

export function matchAllowlistedSource(
  rawUrl: string,
  allowedSources: FatwaSource[] = FATWA_SOURCES
): FatwaSource | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    const hostname = parsed.hostname.toLowerCase();
    for (const source of allowedSources) {
      if (
        source.allowedHosts.some(
          (host) => hostname === host || hostname.endsWith(`.${host}`)
        )
      ) {
        return source;
      }
    }
    return null;
  } catch {
    return null;
  }
}

export function detectSourceLanguage(text: string, url: string): 'ar' | 'en' | 'other' {
  if (/[\u0600-\u06FF]/.test(text) || url.includes('/ar/')) {
    return 'ar';
  }
  if (url.includes('/en/') || /^[a-zA-Z0-9\s.,?!'"():;\-]+$/.test(text.slice(0, 60))) {
    return 'en';
  }
  return 'other';
}
