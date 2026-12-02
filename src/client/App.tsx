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
  islamweb: 'bg-[#289652]/10 text-[#1F7A42] border-[#289652]/25',
  islamqa: 'bg-[#289652]/10 text-[#1F7A42] border-[#289652]/25',
  binbaz: 'bg-[#F2B830]/15 text-[#9A6D08] border-[#F2B830]/35',
  binothaimeen: 'bg-[#F2B830]/15 text-[#9A6D08] border-[#F2B830]/35',
};

function hasRtlCharacters(text: string): boolean {
  return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\u0590-\u05FF]/.test(text);
}

function MosqueSilhouette() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 180"
      fill="none"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full text-[#EDE3CD]/60 sm:h-36"
    >
      <path
        fill="currentColor"
        d="M0 180V145h75v-35c0-18 16-30 25-38 9 8 25 20 25 38v35h40v-50l10-35 10 35v50h65v-25c0-25 24-44 45-55 21 11 45 30 45 55v25h55v-42l9-32 9 32v42h82v-34c0-32 36-58 75-74 39 16 75 42 75 74v34h78v-55l11-40 11 40v55h62v-28c0-22 20-38 38-48 18 10 38 26 38 48v28h58v-42l9-30 9 30v42h70v-30c0-18 15-30 26-38 11 8 26 20 26 38v30h77v35H0Z"
      />
    </svg>
  );
}

function FatwaCard({
  match,
  index,
  userIsRtl,
  userLangName,
}: {
  match: FatwaMatch;
  index: number;
  userIsRtl: boolean;
  userLangName: string;
}) {
  const sourceIsRtl =
    match.sourceLanguage === 'ar' || hasRtlCharacters(match.title + match.snippet);
  const showLiteralTranslation =
    match.literalTranslationTitle !== match.title ||
    (Boolean(match.literalTranslationExcerpt) &&
      match.literalTranslationExcerpt !== match.snippet);

  return (
    <article className="rounded-2xl border border-[#EDE3CE] bg-white p-5 shadow-warm transition duration-200 hover:border-[#289652]/35 sm:p-7">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#289652] text-xs font-bold text-white">
            {index + 1}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
              SOURCE_BADGE_STYLES[match.sourceId]
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            {match.sourceName}
          </span>
          <span className="text-xs font-medium text-[#6B7A72]">{match.sourceDomain}</span>
          <span className="rounded-lg bg-[#FAF4E6] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[#7A6B4F]">
            {match.sourceLanguage === 'ar'
              ? 'Arabic'
              : match.sourceLanguage === 'en'
              ? 'English'
              : 'Other'}
          </span>
        </div>

        <a
          href={match.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#289652] px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#217D44]"
        >
          Read Full Fatwa on Source
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {match.relevanceReason && (
        <div
          dir={userIsRtl ? 'rtl' : 'ltr'}
          className="mb-4 rounded-xl border border-[#289652]/15 bg-[#289652]/[0.06] px-4 py-3 text-xs leading-relaxed text-[#185730]"
        >
          <span className="font-semibold">Why this matches: </span>
          {match.relevanceReason}
        </div>
      )}

      <div
        dir={sourceIsRtl ? 'rtl' : 'ltr'}
        className={`space-y-2.5 rounded-xl border border-[#EFE6D2] bg-[#FBF6EA] p-4 sm:p-5 ${
          sourceIsRtl ? 'font-arabic text-right' : 'text-left'
        }`}
      >
        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#8C7B5B]">
          <span>Original Source Text</span>
        </div>
        <h3
          className={`font-semibold text-[#1F2D27] ${
            sourceIsRtl ? 'text-xl leading-snug sm:text-2xl' : 'text-base sm:text-lg'
          }`}
        >
          {match.title}
        </h3>
        {match.snippet && (
          <p
            className={`text-[#405148] ${
              sourceIsRtl ? 'text-lg leading-relaxed' : 'text-sm leading-relaxed'
            }`}
          >
            {match.snippet}
          </p>
        )}
      </div>

      {showLiteralTranslation && (
        <div
          dir={userIsRtl ? 'rtl' : 'ltr'}
          className="mt-3.5 space-y-1.5 rounded-xl border border-[#F2B830]/35 bg-[#FFF9EB] p-4 sm:p-5"
        >
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#9A6D08]">
            <Languages className="h-3.5 w-3.5" />
            <span>Literal Machine Translation ({userLangName}) — Refer to Source Link</span>
          </div>
          <p className="text-sm font-semibold text-[#1F2D27]">
            {match.literalTranslationTitle}
          </p>
          {match.literalTranslationExcerpt && (
            <p className="text-sm leading-relaxed text-[#405148]">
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
    <div className="flex min-h-screen flex-col bg-[#FDF8EE] text-[#1F2D27]">
      {/* Persistent Top Policy Banner */}
      <div className="border-b border-[#F2B830]/30 bg-[#FFF7E2] px-4 py-2.5 text-[#7A5605]">
        <div className="mx-auto flex max-w-5xl items-start gap-2.5 text-xs sm:items-center sm:text-[13px]">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#D49714] sm:mt-0" />
          <p className="leading-snug">
            <strong>Strict Policy:</strong> AI <strong>never</strong> issues fatwas or religious rulings. It only understands your story in any language to search verified scholarly websites and displays results directly from their original sources.
          </p>
        </div>
      </div>

      {/* Clean Navigation Bar */}
      <header className="sticky top-0 z-20 border-b border-[#EFE6D2] bg-[#FBF6EA]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          {/* Brand Logo */}
          <a href="#top" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#289652] text-white shadow-xs">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-lg font-bold tracking-tight text-[#1F2D27] sm:text-xl">
                Fatwa <span className="text-[#289652]">Finder</span>
              </span>
              <span className="block text-[11px] font-medium text-[#6B7A72]">
                Multilingual Scholarly Search
              </span>
            </div>
          </a>

          {/* Navigation Pills */}
          <nav aria-label="Primary" className="hidden items-center gap-2 md:flex">
            <a
              href="#search-section"
              className="rounded-lg bg-[#F2B830] px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#E0A722]"
            >
              Search
            </a>
            <a
              href="#sources-section"
              className="rounded-lg px-3.5 py-1.5 text-xs font-semibold text-[#4B5B53] transition hover:bg-[#EFE6D2]/60 hover:text-[#1F2D27]"
            >
              Sources
            </a>
            <a
              href="#disclaimer-section"
              className="rounded-lg px-3.5 py-1.5 text-xs font-semibold text-[#4B5B53] transition hover:bg-[#EFE6D2]/60 hover:text-[#1F2D27]"
            >
              Disclaimer
            </a>
          </nav>

          {/* Right Language Indicator */}
          <div className="inline-flex items-center gap-1.5 rounded-xl bg-[#289652] px-3.5 py-2 text-xs font-semibold text-white shadow-xs">
            <Globe className="h-3.5 w-3.5" />
            <span>Any Language</span>
          </div>
        </div>
      </header>

      {/* Hero Section with Subtle Islamic Silhouette */}
      <section
        id="top"
        className="relative overflow-hidden border-b border-[#EFE6D2] bg-[#FBF6EA] px-4 pb-12 pt-10 sm:px-6 sm:pb-14 sm:pt-12"
      >
        <MosqueSilhouette />
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#F2B830]/40 bg-white/80 px-3.5 py-1 text-xs font-semibold text-[#9A6D08] shadow-2xs">
            <Sparkles className="h-3.5 w-3.5 text-[#F2B830]" />
            <span>Verified Fatwa Retrieval Only</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            <span className="text-[#E0A41C]">Find Verified Fatwas</span>{' '}
            <span className="text-[#289652]">From Trusted Scholars</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#5C6B63] sm:text-base">
            Share your situation in any language. Our search assistant locates matching fatwas from established scholarly websites with direct source links.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        {/* Source Selection Cards */}
        <section id="sources-section" className="mb-7">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#6B7A72]">
              Trusted Fatwa Sources ({selectedSources.length} selected)
            </h2>
            <span className="text-xs text-[#7D8C84]">
              Click to include or exclude sources
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {SOURCES.map((src) => {
              const active = selectedSources.includes(src.id);
              return (
                <button
                  key={src.id}
                  type="button"
                  onClick={() => toggleSource(src.id)}
                  title={src.description}
                  className={`group relative flex flex-col items-center justify-center rounded-2xl border px-3 py-4 text-center transition duration-150 ${
                    active
                      ? 'border-[#289652] bg-[#289652] text-white shadow-warm'
                      : 'border-[#EDE3CE] bg-white text-[#1F2D27] shadow-2xs hover:border-[#289652]/40 hover:bg-[#FFFDF8]'
                  }`}
                >
                  <span
                    className={`absolute right-2.5 top-2.5 flex h-5 w-5 items-center justify-center rounded-full text-[11px] transition ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-[#FAF4E6] text-transparent group-hover:text-[#9AA8A0]'
                    }`}
                  >
                    <Check className="h-3 w-3" />
                  </span>
                  <span className="text-sm font-bold tracking-tight sm:text-base">
                    {src.name}
                  </span>
                  <span
                    className={`font-arabic mt-1 text-sm ${
                      active ? 'text-white/90' : 'text-[#6B7A72]'
                    }`}
                  >
                    {src.arabicName}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Search Story Form Card */}
        <section id="search-section">
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-[#EDE3CE] bg-white p-5 shadow-warm sm:p-8"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="story-input"
                className="text-sm font-bold text-[#1F2D27] sm:text-base"
              >
                Describe your story or question
              </label>
              <span className="rounded-full bg-[#FAF4E6] px-2.5 py-0.5 text-xs font-medium text-[#7A6B4F]">
                {story.length} / 4000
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
              className={`w-full rounded-2xl border border-[#E6DBC3] bg-[#FDFBF6] p-4 text-sm text-[#1F2D27] placeholder:text-[#96A29B] transition focus:border-[#289652] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#289652]/10 ${
                inputIsRtl ? 'font-arabic text-base sm:text-lg' : ''
              }`}
            />

            {/* Example Stories */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-[#6B7A72]">Examples:</span>
              {EXAMPLE_STORIES.map((example) => (
                <button
                  key={example.label}
                  type="button"
                  onClick={() => setStory(example.text)}
                  className="rounded-full border border-[#E8DEC7] bg-[#FAF4E6]/70 px-3.5 py-1.5 text-xs font-medium text-[#405148] transition hover:border-[#289652]/40 hover:bg-[#289652]/10 hover:text-[#1F7A42]"
                >
                  {example.label}
                </button>
              ))}
            </div>

            {/* Submit Row */}
            <div className="mt-6 flex flex-col items-stretch justify-end gap-3 border-t border-[#F3EBDA] pt-5 sm:flex-row sm:items-center">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#289652] px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#217D44] disabled:cursor-not-allowed disabled:opacity-60"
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
        </section>

        {/* Error Alert */}
        {error && (
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50/90 p-4 text-sm text-red-900 shadow-2xs">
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
              className="rounded-2xl border border-[#EDE3CE] bg-white p-5 shadow-warm sm:p-6"
            >
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#289652]">
                  <Sparkles className="h-4 w-4 text-[#F2B830]" />
                  <span>Case Understood ({response.analysis.languageName})</span>
                </div>
                <span className="text-xs font-medium text-[#7D8C84]">
                  Searched: {response.searchedDomains.join(', ')}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#3B4C43]">
                {response.analysis.topicSummary}
              </p>

              {response.analysis.searchQueries.length > 0 && (
                <div className="mt-3.5 flex flex-wrap items-center gap-1.5" dir="ltr">
                  <span className="text-[11px] font-semibold text-[#7D8C84]">
                    Queries used:
                  </span>
                  {response.analysis.searchQueries.map((q) => (
                    <span
                      key={q}
                      className="rounded-lg bg-[#FAF4E6] px-2.5 py-1 text-xs font-medium text-[#5A4F38]"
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
                className="flex items-start gap-3.5 rounded-2xl border border-[#F2B830]/50 bg-[#FFF8E6] p-5 text-[#7A5605] shadow-2xs"
              >
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#D49714]" />
                <div className="space-y-1 text-sm">
                  <p className="font-bold">Personal / Sensitive Ruling Notice</p>
                  <p className="leading-relaxed">
                    {response.analysis.sensitivityReason ||
                      'This topic appears to involve a personal or sensitive ruling (such as divorce, inheritance, or judicial matters). Reading general fatwas online is not a substitute for consulting a qualified local scholar or mufti who can hear all details of your case.'}
                  </p>
                </div>
              </div>
            )}

            {/* No Match Found */}
            {response.noMatch ? (
              <div className="rounded-3xl border border-[#EDE3CE] bg-white p-8 text-center shadow-warm">
                <div className="mx-auto mb-3.5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FAF4E6] text-[#9A6D08]">
                  <Info className="h-6 w-6" />
                </div>
                <h2 className="text-lg font-bold text-[#1F2D27]">
                  No matching fatwa found on the selected sources
                </h2>
                <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#5C6B63]">
                  In accordance with our strict policy, this tool will never generate a ruling on its own. Please consult a qualified local scholar or mufti directly, or try refining your search with one of the keywords below.
                </p>

                {response.analysis.suggestedKeywords.length > 0 && (
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                    {response.analysis.suggestedKeywords.map((kw) => (
                      <button
                        key={kw}
                        type="button"
                        onClick={() => handleKeywordRetry(kw)}
                        className="rounded-full border border-[#289652]/25 bg-[#289652]/10 px-4 py-1.5 text-xs font-semibold text-[#1F7A42] transition hover:bg-[#289652] hover:text-white"
                      >
                        + Try &ldquo;{kw}&rdquo;
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-[#1F2D27]">
                    Retrieved Scholarly Fatwas ({response.results.length})
                  </h2>
                </div>
                {response.results.map((match, idx) => (
                  <FatwaCard
                    key={match.url}
                    match={match}
                    index={idx}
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
      <footer
        id="disclaimer-section"
        className="border-t border-[#EFE6D2] bg-[#FBF6EA] px-4 py-7 text-xs text-[#5C6B63] sm:px-6"
      >
        <div className="mx-auto max-w-5xl space-y-2 leading-relaxed">
          <p className="font-bold text-[#1F2D27]">Important Religious Disclaimer</p>
          <p>
            This website is a search-and-retrieval interface only. The AI component never issues, infers, or modifies Islamic legal rulings (fatwas). All fatwas displayed belong exclusively to their respective cited sources (IslamWeb, IslamQA, Sheikh Ibn Baz, Sheikh Ibn Uthaymeen). Always verify the full text on the original source page and consult a qualified scholar or local mufti for personal situations.
          </p>
        </div>
      </footer>
    </div>
  );
}
