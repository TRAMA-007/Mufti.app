import { useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  ExternalLink,
  Globe,
  Info,
  Languages,
  Loader2,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { FatwaMatch, SearchResponse, SourceId, SourceInfo } from './types';

const SOURCES: SourceInfo[] = [
  {
    id: 'islamweb',
    name: 'IslamWeb',
    arabicName: 'إسلام ويب',
    domain: 'islamweb.net',
    description: 'Fatwa Center at IslamWeb (EN & AR)',
  },
  {
    id: 'islamqa',
    name: 'IslamQA',
    arabicName: 'الإسلام سؤال وجواب',
    domain: 'islamqa.info',
    description: 'Islam Question & Answer',
  },
  {
    id: 'binbaz',
    name: 'Ibn Baz',
    arabicName: 'الشيخ ابن باز',
    domain: 'binbaz.org.sa',
    description: 'Official site of Sheikh Ibn Baz',
  },
  {
    id: 'binothaimeen',
    name: 'Ibn Uthaymeen',
    arabicName: 'الشيخ ابن عثيمين',
    domain: 'binothaimeen.net',
    description: 'Official site of Sheikh Ibn Uthaymeen',
  },
];

const EXAMPLE_STORIES = [
  {
    label: 'Missed fasting due to travel (EN)',
    text: 'I was traveling by plane for 12 hours during Ramadan and felt very exhausted, so I broke my fast before sunset. Do I have to make up one day or pay expiation?',
  },
  {
    label: 'نسيان التشهد الأول في الصلاة (AR)',
    text: 'كنت أصلي الظهر جماعة ونسيت التشهد الأول وقمت للركعة الثالثة مباشرة، ثم تذكرت بعد أن اعتدلت واقفاً. ماذا يجب علي أن أفعل؟',
  },
  {
    label: 'Zakat on gold jewelry (FR)',
    text: 'Je possède des bijoux en or que je porte occasionnellement lors des fêtes familiales. Dois-je payer la Zakat sur cet or chaque année ?',
  },
];

const SOURCE_BADGE_STYLES: Record<SourceId, string> = {
  islamweb: 'bg-emerald-50 text-emerald-900 border-emerald-200',
  islamqa: 'bg-teal-50 text-teal-900 border-teal-200',
  binbaz: 'bg-amber-50 text-amber-900 border-amber-200',
  binothaimeen: 'bg-stone-100 text-stone-800 border-stone-300',
};

function hasRtlCharacters(text: string): boolean {
  return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\u0590-\u05FF]/.test(text);
}

function FatwaCard({
  match,
  userIsRtl,
  userLangName,
}: {
  match: FatwaMatch;
  userIsRtl: boolean;
  userLangName: string;
}) {
  const sourceIsRtl = match.sourceLanguage === 'ar' || hasRtlCharacters(match.title + match.snippet);
  const showLiteralTranslation =
    match.literalTranslationTitle !== match.title ||
    (Boolean(match.literalTranslationExcerpt) &&
      match.literalTranslationExcerpt !== match.snippet);

  return (
    <article className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-xs transition hover:border-emerald-800/30 hover:shadow-md">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
              SOURCE_BADGE_STYLES[match.sourceId]
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            {match.sourceName}
          </span>
          <span className="text-xs font-medium text-stone-500">{match.sourceDomain}</span>
          <span className="rounded-md bg-stone-100 px-2 py-0.5 text-[11px] font-medium uppercase text-stone-600">
            Source: {match.sourceLanguage === 'ar' ? 'Arabic' : match.sourceLanguage === 'en' ? 'English' : 'Other'}
          </span>
        </div>

        <a
          href={match.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-800"
        >
          Read Full Fatwa on Source
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {match.relevanceReason && (
        <div
          dir={userIsRtl ? 'rtl' : 'ltr'}
          className="mb-4 rounded-xl border border-emerald-900/10 bg-emerald-50/60 px-3.5 py-2.5 text-xs leading-relaxed text-emerald-950"
        >
          <span className="font-semibold">Why this matches: </span>
          {match.relevanceReason}
        </div>
      )}

      <div
        dir={sourceIsRtl ? 'rtl' : 'ltr'}
        className={`space-y-2 rounded-xl border border-stone-100 bg-stone-50/70 p-4 ${
          sourceIsRtl ? 'font-arabic text-right' : 'text-left'
        }`}
      >
        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-stone-400">
          <span>Original Source Text</span>
        </div>
        <h3 className={`font-semibold text-stone-900 ${sourceIsRtl ? 'text-xl leading-snug' : 'text-base'}`}>
          {match.title}
        </h3>
        {match.snippet && (
          <p className={`text-stone-700 ${sourceIsRtl ? 'text-lg leading-relaxed' : 'text-sm leading-relaxed'}`}>
            {match.snippet}
          </p>
        )}
      </div>

      {showLiteralTranslation && (
        <div
          dir={userIsRtl ? 'rtl' : 'ltr'}
          className="mt-3 space-y-1.5 rounded-xl border border-amber-200/70 bg-amber-50/40 p-4"
        >
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-900/80">
            <Languages className="h-3.5 w-3.5" />
            <span>Literal Machine Translation ({userLangName}) — Refer to Source Link</span>
          </div>
          <p className="text-sm font-semibold text-stone-900">
            {match.literalTranslationTitle}
          </p>
          {match.literalTranslationExcerpt && (
            <p className="text-sm leading-relaxed text-stone-700">
              {match.literalTranslationExcerpt}
            </p>
          )}
        </div>
      )}
    </article>
  );
}

export default function App() {
  const [story, setStory] = useState('');
  const [selectedSources, setSelectedSources] = useState<SourceId[]>([
    'islamweb',
    'islamqa',
    'binbaz',
    'binothaimeen',
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [response, setResponse] = useState<SearchResponse | null>(null);

  const inputIsRtl = hasRtlCharacters(story);

  const toggleSource = (id: SourceId) => {
    setSelectedSources((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      return [...prev, id];
    });
  };

  const runSearch = async (textToSearch: string) => {
    const trimmed = textToSearch.trim();
    if (trimmed.length < 10) {
      setError('Please describe your situation in at least 10 characters.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          story: trimmed,
          sources: selectedSources,
        }),
      });

      const data = (await res.json()) as SearchResponse & { error?: string };
      if (!res.ok) {
        throw new Error(data.error || `Request failed with status ${res.status}`);
      }

      setResponse(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void runSearch(story);
  };

  const handleKeywordRetry = (keyword: string) => {
    const updated = story.trim() ? `${story.trim()} (${keyword})` : keyword;
    setStory(updated);
    void runSearch(updated);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Persistent Top Disclaimer Banner */}
      <div className="border-b border-amber-300/70 bg-amber-50 px-4 py-2.5 text-amber-950">
        <div className="mx-auto flex max-w-4xl items-start gap-2.5 text-xs sm:items-center sm:text-[13px]">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 sm:mt-0" />
          <p className="leading-snug">
            <strong>Strict Policy:</strong> AI <strong>never</strong> issues fatwas or religious rulings. It only understands your story in any language to search verified scholarly websites and displays results directly from their original sources.
          </p>
        </div>
      </div>

      {/* Header */}
      <header className="border-b border-stone-200/80 bg-white/80 backdrop-blur-xs">
        <div className="mx-auto flex max-w-4xl flex-col gap-2 px-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-900 text-white shadow-xs">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-stone-900 sm:text-2xl">
                  Fatwa Finder
                </h1>
                <p className="text-xs text-stone-500">
                  Multilingual Scholarly Fatwa Search Engine
                </p>
              </div>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 self-start rounded-full border border-emerald-900/15 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-900 sm:self-auto">
            <Globe className="h-3.5 w-3.5" />
            <span>Write in any language</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-7"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="story-input" className="text-sm font-semibold text-stone-800">
              Describe your story or question
            </label>
            <span className="text-xs text-stone-400">
              {story.length} / 4000 characters
            </span>
          </div>

          <textarea
            id="story-input"
            rows={5}
            dir={inputIsRtl ? 'rtl' : 'ltr'}
            value={story}
            onChange={(e) => setStory(e.target.value)}
            maxLength={4000}
            placeholder="Write your full situation in any language (Arabic, English, French, Urdu, Indonesian, Turkish, etc.)..."
            className={`w-full rounded-xl border border-stone-300 bg-stone-50/50 p-4 text-sm text-stone-900 placeholder:text-stone-400 focus:border-emerald-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/15 ${
              inputIsRtl ? 'font-arabic text-base' : ''
            }`}
          />

          {/* Example Stories */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-stone-500">Examples:</span>
            {EXAMPLE_STORIES.map((example) => (
              <button
                key={example.label}
                type="button"
                onClick={() => setStory(example.text)}
                className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-medium text-stone-700 transition hover:border-emerald-800/30 hover:bg-emerald-50 hover:text-emerald-900"
              >
                {example.label}
              </button>
            ))}
          </div>

          {/* Allowlisted Source Filter Chips */}
          <div className="mt-5 border-t border-stone-100 pt-4">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Trusted Fatwa Sources ({selectedSources.length} selected)
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {SOURCES.map((src) => {
                const active = selectedSources.includes(src.id);
                return (
                  <button
                    key={src.id}
                    type="button"
                    onClick={() => toggleSource(src.id)}
                    title={src.description}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'border-emerald-800 bg-emerald-900 text-white shadow-xs'
                        : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:bg-stone-50'
                    }`}
                  >
                    {active && <Check className="h-3.5 w-3.5" />}
                    <span>{src.name}</span>
                    <span className={`font-arabic text-[13px] ${active ? 'text-emerald-100' : 'text-stone-400'}`}>
                      ({src.arabicName})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-6 flex items-center justify-end">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-900 px-6 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Searching Scholarly Sources...
                </>
              ) : (
                <>
                  <Search className="h-4 w-4" />
                  Find Matching Fatwas
                </>
              )}
            </button>
          </div>
        </form>

        {/* Error Alert */}
        {error && (
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
            <div>
              <p className="font-semibold">Unable to complete search</p>
              <p className="mt-0.5 text-red-800">{error}</p>
            </div>
          </div>
        )}

        {/* Search Results Section */}
        {response && (
          <section className="mt-8 space-y-5">
            {/* Case Summary & Queries Used */}
            <div
              dir={response.analysis.isRtl ? 'rtl' : 'ltr'}
              className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-900">
                  <Sparkles className="h-4 w-4" />
                  <span>Case Understood ({response.analysis.languageName})</span>
                </div>
                <span className="text-xs text-stone-400">
                  Searched: {response.searchedDomains.join(', ')}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-stone-700">
                {response.analysis.topicSummary}
              </p>

              {response.analysis.searchQueries.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-1.5" dir="ltr">
                  <span className="text-[11px] font-medium text-stone-400">Queries used:</span>
                  {response.analysis.searchQueries.map((q) => (
                    <span
                      key={q}
                      className="rounded-md bg-stone-100 px-2 py-0.5 text-xs text-stone-600"
                    >
                      {q}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Sensitive Personal Case Notice */}
            {response.analysis.isSensitivePersonalCase && (
              <div
                dir={response.analysis.isRtl ? 'rtl' : 'ltr'}
                className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-amber-950"
              >
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                <div className="space-y-1 text-sm">
                  <p className="font-semibold">
                    Personal / Sensitive Ruling Notice
                  </p>
                  <p className="leading-relaxed">
                    {response.analysis.sensitivityReason ||
                      'This topic appears to involve a personal or sensitive ruling (such as divorce, inheritance, or judicial matters). Reading general fatwas online is not a substitute for consulting a qualified local scholar or mufti who can hear all details of your case.'}
                  </p>
                </div>
              </div>
            )}

            {/* No Match Found */}
            {response.noMatch ? (
              <div className="rounded-2xl border border-stone-200 bg-white p-7 text-center shadow-xs">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-stone-100 text-stone-600">
                  <Info className="h-6 w-6" />
                </div>
                <h2 className="text-lg font-semibold text-stone-900">
                  No matching fatwa found on the selected sources
                </h2>
                <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-stone-600">
                  In accordance with our strict policy, this tool will never generate a ruling on its own. Please consult a qualified local scholar or mufti directly, or try refining your search with one of the keywords below.
                </p>

                {response.analysis.suggestedKeywords.length > 0 && (
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                    {response.analysis.suggestedKeywords.map((kw) => (
                      <button
                        key={kw}
                        type="button"
                        onClick={() => handleKeywordRetry(kw)}
                        className="rounded-full border border-emerald-800/20 bg-emerald-50 px-3.5 py-1.5 text-xs font-medium text-emerald-900 transition hover:bg-emerald-100"
                      >
                        + Try "{kw}"
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold text-stone-900">
                    Retrieved Scholarly Fatwas ({response.results.length})
                  </h2>
                </div>
                {response.results.map((match) => (
                  <FatwaCard
                    key={match.url}
                    match={match}
                    userIsRtl={response.analysis.isRtl}
                    userLangName={response.analysis.languageName}
                  />
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      {/* Footer Disclaimer */}
      <footer className="border-t border-stone-200/80 bg-white px-4 py-6 text-xs text-stone-500">
        <div className="mx-auto max-w-4xl space-y-2 leading-relaxed">
          <p className="font-semibold text-stone-700">Important Religious Disclaimer</p>
          <p>
            This website is a search-and-retrieval interface only. The AI component never issues, infers, or modifies Islamic legal rulings (fatwas). All fatwas displayed belong exclusively to their respective cited sources (IslamWeb, IslamQA, Sheikh Ibn Baz, Sheikh Ibn Uthaymeen). Always verify the full text on the original source page and consult a qualified scholar or local mufti for personal situations.
          </p>
        </div>
      </footer>
    </div>
  );
}
