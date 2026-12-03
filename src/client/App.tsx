import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  ExternalLink,
  Info,
  Languages,
  Loader2,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { pickRandomSuggestions, type FatwaSuggestion } from './fatwaSuggestions';
import type { FatwaMatch, SearchResponse, SourceId, SourceInfo } from './types';

type UiLang = 'ar' | 'en';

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

const COPY = {
  ar: {
    brandTitle: 'باحث',
    brandAccent: 'الفتاوى',
    brandSub: 'بحث موثوق في الفتاوى بأي لغة',
    navSearch: 'البحث',
    navSources: 'المصادر',
    switchLabel: 'English',
    heroBadge: 'بحث فقط — دون إصدار أي فتوى',
    heroTitleGold: 'ابحث عن الفتاوى الموثوقة',
    heroTitleGreen: 'من مصادر أهل العلم',
    heroDesc:
      'اكتب قصتك أو سؤالك بأي لغة، وسيبحث المساعد الذكي عن أقرب الفتاوى المطابقة في المواقع الشرعية المعتمدة مع عرض رابط المصدر الأصلي.',
    sourcesHeading: 'المصادر المعتمدة',
    sourcesSelected: (n: number) => `${n} محددة`,
    storyLabel: 'اشرح قصتك أو سؤالك',
    storyPlaceholder:
      'اكتب تفاصيل سؤالك أو قصتك بأي لغة (العربية، الإنجليزية، الفرنسية، الأردية، الإندونيسية...)...',
    examplesLabel: 'أمثلة:',
    submitBtn: 'ابحث عن الفتاوى المطابقة',
    searchingBtn: 'جاري البحث في المصادر...',
    errorTitle: 'تعذر إكمال البحث',
    minCharsError: 'يرجى كتابة سؤالك أو قصتك في 10 أحرف على الأقل.',
    caseUnderstood: (lang: string) => `ملخص المسألة (${lang})`,
    searchedLabel: 'المصادر:',
    queriesUsed: 'عبارات البحث:',
    sensitiveTitle: 'تنبيه لمسألة شخصية أو حساسة',
    sensitiveFallback:
      'يبدو أن هذه المسألة تتعلق بحكم شخصي أو دقيق (مثل الطلاق أو الميراث أو النزاعات). لا تغني الفتاوى العامة عن مراجعة عالم أو مفتٍ مؤهل يسمع جميع تفاصيل حالتك.',
    noMatchTitle: 'لم يتم العثور على فتوى مطابقة في المصادر المحددة',
    noMatchDesc:
      'التزاماً بسياستنا الصارمة، لا يُنشئ هذا الموقع أي فتوى من تلقاء نفسه. يرجى استشارة عالم أو مفتٍ مؤهل، أو تجربة إحدى الكلمات المفتاحية المقترحة أدناه.',
    outOfScopeTitle: 'لم يتم إجراء البحث',
    outOfScopeDesc:
      'يبدو أن النص المدخل غير واضح أو خارج نطاق الأسئلة الشرعية والفتاوى الإسلامية. يرجى كتابة سؤال أو مسألة شرعية واضحة للبحث عنها.',
    tryKeyword: (kw: string) => `+ جرب "${kw}"`,
    resultsHeading: (n: number) => `الفتاوى المسترجعة (${n})`,
    readFull: 'اقرأ الفتوى كاملة في المصدر',
    whyMatches: 'سبب المطابقة: ',
    originalText: 'النص الأصلي من المصدر',
    literalTrans: (lang: string) => `ترجمة حرفية آلية (${lang}) — راجع المصدر الأصلي`,
    sourceLangAr: 'عربي',
    sourceLangEn: 'إنجليزي',
    sourceLangOther: 'أخرى',
    littleDisclaimerTitle: 'تنبيه شرعي:',
    littleDisclaimerText:
      'هذا الموقع أداة بحث واسترجاع فقط؛ الذكاء الاصطناعي لا يُصدر أي فتوى أو حكم شرعي. جميع الفتاوى منسوبة لمصادرها الأصلية، ويُرجى دائماً قراءة الفتوى كاملة من رابطها الأصلي واستشارة أهل العلم في المسائل الخاصة.',
  },
  en: {
    brandTitle: 'Fatwa',
    brandAccent: 'Finder',
    brandSub: 'Multilingual Scholarly Search',
    navSearch: 'Search',
    navSources: 'Sources',
    switchLabel: 'العربية',
    heroBadge: 'Verified Fatwa Retrieval Only',
    heroTitleGold: 'Find Verified Fatwas',
    heroTitleGreen: 'From Trusted Scholars',
    heroDesc:
      'Share your situation in any language. Our search assistant locates matching fatwas from established scholarly websites with direct source links.',
    sourcesHeading: 'Trusted Sources',
    sourcesSelected: (n: number) => `${n} selected`,
    storyLabel: 'Describe your story or question',
    storyPlaceholder:
      'Write your full situation in any language (Arabic, English, French, Urdu, Indonesian, Turkish, etc.)...',
    examplesLabel: 'Examples:',
    submitBtn: 'Find Matching Fatwas',
    searchingBtn: 'Searching Scholarly Sources...',
    errorTitle: 'Unable to complete search',
    minCharsError: 'Please describe your situation in at least 10 characters.',
    caseUnderstood: (lang: string) => `Case Understood (${lang})`,
    searchedLabel: 'Searched:',
    queriesUsed: 'Queries used:',
    sensitiveTitle: 'Personal / Sensitive Ruling Notice',
    sensitiveFallback:
      'This topic appears to involve a personal or sensitive ruling (such as divorce, inheritance, or judicial matters). Reading general fatwas online is not a substitute for consulting a qualified local scholar or mufti.',
    noMatchTitle: 'No matching fatwa found on the selected sources',
    noMatchDesc:
      'In accordance with our strict policy, this tool never generates a ruling on its own. Please consult a qualified local scholar or mufti directly, or try refining your search with one of the keywords below.',
    outOfScopeTitle: 'Search not performed',
    outOfScopeDesc:
      'The entered text could not be understood or appears to be outside the context of Islamic questions and fatwas. Please enter a clear Islamic question or situation.',
    tryKeyword: (kw: string) => `+ Try "${kw}"`,
    resultsHeading: (n: number) => `Retrieved Scholarly Fatwas (${n})`,
    readFull: 'Read Full Fatwa on Source',
    whyMatches: 'Why this matches: ',
    originalText: 'Original Source Text',
    literalTrans: (lang: string) => `Literal Machine Translation (${lang}) — Refer to Source Link`,
    sourceLangAr: 'Arabic',
    sourceLangEn: 'English',
    sourceLangOther: 'Other',
    littleDisclaimerTitle: 'Note:',
    littleDisclaimerText:
      'This tool is for search and retrieval only—AI never issues fatwas. Always verify the full text on the original source page and consult a qualified scholar for personal cases.',
  },
} as const;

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
      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full text-[#EDE3CD]/60 sm:h-32"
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
  uiLang,
  userIsRtl,
  userLangName,
}: {
  match: FatwaMatch;
  index: number;
  uiLang: UiLang;
  userIsRtl: boolean;
  userLangName: string;
}) {
  const t = COPY[uiLang];
  const sourceIsRtl =
    match.sourceLanguage === 'ar' || hasRtlCharacters(match.title + match.snippet);
  const showLiteralTranslation =
    match.literalTranslationTitle !== match.title ||
    (Boolean(match.literalTranslationExcerpt) &&
      match.literalTranslationExcerpt !== match.snippet);

  return (
    <article className="rounded-2xl border border-[#EDE3CE] bg-white p-4 shadow-warm transition duration-200 hover:border-[#289652]/35 sm:p-6">
      <div className="mb-3.5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#289652] text-xs font-bold text-white">
            {index + 1}
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${SOURCE_BADGE_STYLES[match.sourceId]
              }`}
          >
            <BookOpen className="h-3 w-3" />
            {match.sourceName}
          </span>
          <span className="text-[11px] font-medium text-[#6B7A72]">{match.sourceDomain}</span>
          <span className="rounded-md bg-[#FAF4E6] px-2 py-0.5 text-[10px] font-semibold text-[#7A6B4F]">
            {match.sourceLanguage === 'ar'
              ? t.sourceLangAr
              : match.sourceLanguage === 'en'
                ? t.sourceLangEn
                : t.sourceLangOther}
          </span>
        </div>

        <a
          href={match.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#289652] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#217D44] sm:w-auto"
        >
          {t.readFull}
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {match.relevanceReason && (
        <div
          dir={userIsRtl ? 'rtl' : 'ltr'}
          className="mb-3.5 rounded-xl border border-[#289652]/15 bg-[#289652]/[0.06] px-3.5 py-2.5 text-xs leading-relaxed text-[#185730]"
        >
          <span className="font-semibold">{t.whyMatches}</span>
          {match.relevanceReason}
        </div>
      )}

      <div
        dir={sourceIsRtl ? 'rtl' : 'ltr'}
        className={`space-y-2 rounded-xl border border-[#EFE6D2] bg-[#FBF6EA] p-3.5 sm:p-4 ${sourceIsRtl ? 'font-arabic text-right' : 'text-left'
          }`}
      >
        <div className="text-[11px] font-semibold text-[#8C7B5B]">
          {t.originalText}
        </div>
        <h3
          className={`font-semibold text-[#1F2D27] ${sourceIsRtl ? 'text-lg leading-snug sm:text-xl' : 'text-sm sm:text-base'
            }`}
        >
          {match.title}
        </h3>
        {match.snippet && (
          <p
            className={`text-[#405148] ${sourceIsRtl ? 'text-base leading-relaxed sm:text-lg' : 'text-xs leading-relaxed sm:text-sm'
              }`}
          >
            {match.snippet}
          </p>
        )}
      </div>

      {showLiteralTranslation && (
        <div
          dir={userIsRtl ? 'rtl' : 'ltr'}
          className="mt-3 space-y-1.5 rounded-xl border border-[#F2B830]/35 bg-[#FFF9EB] p-3.5 sm:p-4"
        >
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#9A6D08]">
            <Languages className="h-3.5 w-3.5 shrink-0" />
            <span>{t.literalTrans(userLangName)}</span>
          </div>
          <p className="text-xs font-semibold text-[#1F2D27] sm:text-sm">
            {match.literalTranslationTitle}
          </p>
          {match.literalTranslationExcerpt && (
            <p className="text-xs leading-relaxed text-[#405148] sm:text-sm">
              {match.literalTranslationExcerpt}
            </p>
          )}
        </div>
      )}
    </article>
  );
}

export default function App() {
  const [uiLang, setUiLang] = useState<UiLang>('ar');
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
  const [suggestions, setSuggestions] = useState<FatwaSuggestion[]>(() =>
    pickRandomSuggestions(3)
  );

  const t = COPY[uiLang];
  const isUiRtl = uiLang === 'ar';
  const inputIsRtl = story.trim() ? hasRtlCharacters(story) : isUiRtl;

  useEffect(() => {
    document.documentElement.lang = uiLang;
    document.documentElement.dir = isUiRtl ? 'rtl' : 'ltr';
  }, [uiLang, isUiRtl]);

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
      setError(t.minCharsError);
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
    <div dir={isUiRtl ? 'rtl' : 'ltr'} className="flex min-h-screen flex-col bg-[#FDF8EE] text-[#1F2D27]">
      {/* Clean Navigation Bar */}
      <header className="sticky top-0 z-20 border-b border-[#EFE6D2] bg-[#FBF6EA]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3.5 py-3 sm:px-6 sm:py-3.5">
          {/* Brand Logo */}
          <a href="#top" className="flex items-center gap-2 sm:gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#289652] text-white shadow-xs sm:h-10 sm:w-10">
              <BookOpen className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <div className="leading-tight">
              <span className="block text-base font-bold tracking-tight text-[#1F2D27] sm:text-xl">
                {t.brandTitle} <span className="text-[#289652]">{t.brandAccent}</span>
              </span>
              <span className="hidden text-[11px] font-medium text-[#6B7A72] sm:block">
                {t.brandSub}
              </span>
            </div>
          </a>

          {/* Navigation Pills (Desktop) */}
          <nav aria-label="Primary" className="hidden items-center gap-2 md:flex">
            <a
              href="#search-section"
              className="rounded-lg bg-[#F2B830] px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#E0A722]"
            >
              {t.navSearch}
            </a>
            <a
              href="#sources-section"
              className="rounded-lg px-3.5 py-1.5 text-xs font-semibold text-[#4B5B53] transition hover:bg-[#EFE6D2]/60 hover:text-[#1F2D27]"
            >
              {t.navSources}
            </a>
          </nav>

          {/* Language Switch Button */}
          <button
            type="button"
            onClick={() => setUiLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#289652] px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#217D44] sm:px-3.5 sm:py-2"
          >
            <Languages className="h-3.5 w-3.5" />
            <span>{t.switchLabel}</span>
          </button>
        </div>
      </header>

      {/* Hero Section with Subtle Islamic Silhouette */}
      <section
        id="top"
        className="relative overflow-hidden border-b border-[#EFE6D2] bg-[#FBF6EA] px-4 pb-9 pt-7 sm:px-6 sm:pb-12 sm:pt-10"
      >
        <MosqueSilhouette />
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#F2B830]/40 bg-white/85 px-3 py-1 text-[11px] font-semibold text-[#9A6D08] shadow-2xs sm:text-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#F2B830]" />
            <span>{t.heroBadge}</span>
          </div>
          <h1 className="text-2xl font-bold leading-snug tracking-tight sm:text-4xl">
            <span className="text-[#E0A41C]">{t.heroTitleGold}</span>{' '}
            <span className="text-[#289652]">{t.heroTitleGreen}</span>
          </h1>
          <p className="mx-auto mt-2.5 max-w-xl text-xs leading-relaxed text-[#5C6B63] sm:text-base">
            {t.heroDesc}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-3.5 py-5 sm:px-6 sm:py-8">
        {/* Compact Source Selection Tabs */}
        <section id="sources-section" className="mb-4 sm:mb-6">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-xs font-bold text-[#6B7A72]">
              {t.sourcesHeading} ({t.sourcesSelected(selectedSources.length)})
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-2.5">
            {SOURCES.map((src) => {
              const active = selectedSources.includes(src.id);
              return (
                <button
                  key={src.id}
                  type="button"
                  onClick={() => toggleSource(src.id)}
                  title={src.description}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition duration-150 sm:px-3.5 sm:py-2 ${active
                      ? 'border-[#289652] bg-[#289652] text-white shadow-xs'
                      : 'border-[#EDE3CE] bg-white text-[#1F2D27] hover:border-[#289652]/40 hover:bg-[#FFFDF8]'
                    }`}
                >
                  {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                  <span>{uiLang === 'ar' ? src.arabicName : src.name}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Search Story Form Card */}
        <section id="search-section">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[#EDE3CE] bg-white p-4 shadow-warm sm:rounded-3xl sm:p-7"
          >
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <label
                htmlFor="story-input"
                className="text-sm font-bold text-[#1F2D27] sm:text-base"
              >
                {t.storyLabel}
              </label>
              <span className="rounded-full bg-[#FAF4E6] px-2.5 py-0.5 text-[11px] font-medium text-[#7A6B4F]">
                {story.length} / 4000
              </span>
            </div>

            <textarea
              id="story-input"
              rows={4}
              dir={inputIsRtl ? 'rtl' : 'ltr'}
              value={story}
              onChange={(e) => setStory(e.target.value)}
              maxLength={4000}
              placeholder={t.storyPlaceholder}
              className={`w-full rounded-xl border border-[#E6DBC3] bg-[#FDFBF6] p-3.5 text-sm text-[#1F2D27] placeholder:text-[#96A29B] transition focus:border-[#289652] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#289652]/10 sm:rounded-2xl sm:p-4 ${inputIsRtl ? 'font-arabic text-base sm:text-lg' : ''
                }`}
            />

            {/* Example Stories (3 random from 50 popular fatwas) */}
            <div className="mt-3 flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="text-xs font-semibold text-[#6B7A72]">{t.examplesLabel}</span>
              {suggestions.map((example) => (
                <button
                  key={example.labelEn}
                  type="button"
                  onClick={() =>
                    setStory(uiLang === 'ar' ? example.textAr : example.textEn)
                  }
                  className="rounded-full border border-[#E8DEC7] bg-[#FAF4E6]/70 px-3 py-1 text-[11px] font-medium text-[#405148] transition hover:border-[#289652]/40 hover:bg-[#289652]/10 hover:text-[#1F7A42] sm:text-xs"
                >
                  {uiLang === 'ar' ? example.labelAr : example.labelEn}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setSuggestions(pickRandomSuggestions(3))}
                title={uiLang === 'ar' ? 'تغيير الأمثلة' : 'Shuffle examples'}
                aria-label={uiLang === 'ar' ? 'تغيير الأمثلة' : 'Shuffle examples'}
                className="inline-flex items-center justify-center rounded-full border border-[#E8DEC7] bg-white p-1.5 text-[#6B7A72] transition hover:border-[#289652]/40 hover:text-[#289652]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Submit Row */}
            <div className="mt-4 flex justify-end border-t border-[#F3EBDA] pt-4 sm:mt-5 sm:pt-5">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#289652] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#217D44] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {t.searchingBtn}
                  </>
                ) : (
                  <>
                    <Search className="h-4 w-4" />
                    {t.submitBtn}
                  </>
                )}
              </button>
            </div>
          </form>
        </section>

        {/* Error Alert */}
        {error && (
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50/90 p-4 text-xs text-red-900 shadow-2xs sm:text-sm">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
            <div>
              <p className="font-semibold">{t.errorTitle}</p>
              <p className="mt-0.5 text-red-800">{error}</p>
            </div>
          </div>
        )}

        {/* Search Results Section */}
        {response && (
          <section className="mt-6 space-y-4 sm:mt-8 sm:space-y-5">
            {response.outOfScope ? (
              <div
                dir={response.analysis.isRtl ? 'rtl' : 'ltr'}
                className="rounded-2xl border border-[#F2B830]/45 bg-[#FFF9EB] p-6 text-center shadow-warm sm:rounded-3xl sm:p-8"
              >
                <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F2B830]/15 text-[#9A6D08]">
                  <Info className="h-5 w-5" />
                </div>
                <h2 className="text-base font-bold text-[#1F2D27] sm:text-lg">
                  {t.outOfScopeTitle}
                </h2>
                <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-[#5C6B63] sm:text-sm">
                  {response.analysis.rejectionReason || t.outOfScopeDesc}
                </p>
              </div>
            ) : (
              <>
                {/* Case Summary & Queries Used */}
                <div
                  dir={response.analysis.isRtl ? 'rtl' : 'ltr'}
                  className="rounded-2xl border border-[#EDE3CE] bg-white p-4 shadow-warm sm:p-5"
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#289652]">
                      <Sparkles className="h-4 w-4 text-[#F2B830]" />
                      <span>{t.caseUnderstood(response.analysis.languageName)}</span>
                    </div>
                    <span className="text-[11px] font-medium text-[#7D8C84]">
                      {t.searchedLabel} {response.searchedDomains.join(', ')}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#3B4C43] sm:text-sm">
                    {response.analysis.topicSummary}
                  </p>

                  {response.analysis.searchQueries.length > 0 && (
                    <div className="mt-3 flex flex-wrap items-center gap-1.5" dir="ltr">
                      <span className="text-[11px] font-semibold text-[#7D8C84]">
                        {t.queriesUsed}
                      </span>
                      {response.analysis.searchQueries.map((q) => (
                        <span
                          key={q}
                          className="rounded-lg bg-[#FAF4E6] px-2 py-0.5 text-[11px] font-medium text-[#5A4F38]"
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
                    className="flex items-start gap-3 rounded-2xl border border-[#F2B830]/50 bg-[#FFF8E6] p-4 text-[#7A5605] shadow-2xs sm:p-5"
                  >
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#D49714]" />
                    <div className="space-y-1 text-xs sm:text-sm">
                      <p className="font-bold">{t.sensitiveTitle}</p>
                      <p className="leading-relaxed">
                        {response.analysis.sensitivityReason || t.sensitiveFallback}
                      </p>
                    </div>
                  </div>
                )}

                {/* No Match Found */}
                {response.noMatch ? (
                  <div className="rounded-2xl border border-[#EDE3CE] bg-white p-6 text-center shadow-warm sm:rounded-3xl sm:p-8">
                    <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FAF4E6] text-[#9A6D08]">
                      <Info className="h-5 w-5" />
                    </div>
                    <h2 className="text-base font-bold text-[#1F2D27] sm:text-lg">
                      {t.noMatchTitle}
                    </h2>
                    <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-[#5C6B63] sm:text-sm">
                      {t.noMatchDesc}
                    </p>

                    {response.analysis.suggestedKeywords.length > 0 && (
                      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                        {response.analysis.suggestedKeywords.map((kw) => (
                          <button
                            key={kw}
                            type="button"
                            onClick={() => handleKeywordRetry(kw)}
                            className="rounded-full border border-[#289652]/25 bg-[#289652]/10 px-3.5 py-1.5 text-xs font-semibold text-[#1F7A42] transition hover:bg-[#289652] hover:text-white"
                          >
                            {t.tryKeyword(kw)}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-4">
                    <h2 className="text-sm font-bold text-[#1F2D27] sm:text-base">
                      {t.resultsHeading(response.results.length)}
                    </h2>
                    {response.results.map((match, idx) => (
                      <FatwaCard
                        key={match.url}
                        match={match}
                        index={idx}
                        uiLang={uiLang}
                        userIsRtl={response.analysis.isRtl}
                        userLangName={response.analysis.languageName}
                      />
                    ))}

                    {/* Little Disclaimer Message After Fatwa Results */}
                    <div className="flex items-start gap-2.5 rounded-xl border border-[#F2B830]/35 bg-[#FFF9EB] px-4 py-3 text-xs leading-relaxed text-[#7A5605]">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#D49714]" />
                      <p>
                        <strong className="font-semibold">{t.littleDisclaimerTitle}</strong>{' '}
                        {t.littleDisclaimerText}
                      </p>
                    </div>
                  </div>
                )}
              </>
            )}
          </section>
        )}
      </main>

      {/* Compact Footer Note */}
      <footer className="border-t border-[#EFE6D2] bg-[#FBF6EA] px-4 py-4 text-center text-[11px] text-[#6B7A72] sm:px-6">
        <p className="mx-auto max-w-4xl leading-relaxed">
          <strong className="text-[#1F2D27]">{t.littleDisclaimerTitle}</strong>{' '}
          {t.littleDisclaimerText}
        </p>
      </footer>
    </div>
  );
}
