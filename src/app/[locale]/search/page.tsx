import { Suspense } from 'react';

import {
  ArrowLeft,
  ArrowUpRight,
  Info,
  MapPin,
  Search,
  Tags,
  Utensils,
  Wallet,
} from 'lucide-react';

import { getTranslations } from 'next-intl/server';

import { Link } from '@/i18n/navigation';

import FoodSearch from '@/features/search/FoodSearch';

import { parseNaturalLanguageQuery } from '@/features/search/search-utils';

import { SEARCH_ITEMS, type SearchItem, type SearchItemType } from '@/features/search/search-data';

import LanguageSwitcher from '@/components/layout/LanguageSwitcher';

type SearchPageProps = {
  params: Promise<{
    locale: string;
  }>;

  searchParams: Promise<{
    q?: string | string[];
    selected?: string | string[];
  }>;
};

type SearchResultGroup = {
  type: SearchItemType;
  title: string;
  items: SearchItem[];
};

/**
 * Popular fallback searches shown when no results are found.
 * These IDs refer to existing food records in SEARCH_ITEMS.
 */
const FALLBACK_SEARCH_IDS = ['kacchi-biryani', 'fuchka', 'burger', 'kala-bhuna'] as const;

const FALLBACK_SEARCH_ITEMS: SearchItem[] = FALLBACK_SEARCH_IDS.map(id =>
  SEARCH_ITEMS.find(item => item.id === id),
).filter((item): item is SearchItem => item !== undefined);

function SearchPageFallback() {
  return (
    <main className="min-h-screen bg-[#f7f8f5] px-4 py-12">
      <div className="mx-auto max-w-5xl animate-pulse">
        <div className="h-64 rounded-3xl bg-[#153c32]/10" />

        <div className="mt-10 h-8 w-64 rounded-lg bg-[#e5e9e2]" />

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="h-36 rounded-2xl bg-white" />
          ))}
        </div>
      </div>
    </main>
  );
}

function getResultIcon(type: SearchItemType) {
  if (type === 'location') {
    return <MapPin size={22} />;
  }

  if (type === 'category') {
    return <Tags size={22} />;
  }

  return <Utensils size={22} />;
}

async function SearchResults({ params, searchParams }: SearchPageProps) {
  const { locale } = await params;
  const queryParams = await searchParams;

  const t = await getTranslations({
    locale,
    namespace: 'Search',
  });

  const query = typeof queryParams.q === 'string' ? queryParams.q.trim() : '';

  const selectedId = typeof queryParams.selected === 'string' ? queryParams.selected : '';

  const parsedQuery = query ? parseNaturalLanguageQuery(query) : null;

  const interpretation = parsedQuery ?? {
    foods: [],
    categories: [],
    locations: [],
  };

  function getLocalizedName(item: SearchItem) {
    return locale === 'bn' ? item.nameBn : item.nameEn;
  }

  function getLocalizedSubtitle(item: SearchItem) {
    return locale === 'bn' ? item.subtitleBn : item.subtitleEn;
  }

  function getTypeLabel(type: SearchItemType) {
    if (type === 'food') {
      return t('foodType');
    }

    if (type === 'category') {
      return t('categoryType');
    }

    return t('locationType');
  }

  function renderDetectedItems(items: SearchItem[]) {
    return items.map(item => (
      <span
        key={item.id}
        className="inline-flex items-center rounded-full border border-[#dce5d9] bg-white px-3 py-2 text-xs font-semibold text-[#315b43]"
      >
        {getLocalizedName(item)}
      </span>
    ));
  }

  const baseResultGroups: SearchResultGroup[] = [
    {
      type: 'food',
      title: t('foodType'),
      items: interpretation.foods,
    },
    {
      type: 'category',
      title: t('categoryType'),
      items: interpretation.categories,
    },
    {
      type: 'location',
      title: t('locationType'),
      items: interpretation.locations,
    },
  ];

  const resultGroups: SearchResultGroup[] = baseResultGroups.map(group => ({
    ...group,
    items: [...group.items].sort((first, second) => {
      if (first.id === selectedId) return -1;
      if (second.id === selectedId) return 1;

      return 0;
    }),
  }));

  const totalResults = resultGroups.reduce((total, group) => total + group.items.length, 0);

  const formattedBudget = parsedQuery?.budget
    ? new Intl.NumberFormat(locale === 'bn' ? 'bn-BD' : 'en-BD', {
        maximumFractionDigits: 0,
      }).format(parsedQuery.budget.maxAmount)
    : null;

  return (
    <main className="min-h-screen bg-[#f7f8f5] pb-16">
      {/* SEARCH HEADER */}
      <section className="px-4 pb-8 pt-5 sm:px-6 sm:pt-8">
        <div className="hero-surface hero-decoration relative mx-auto max-w-[1200px] overflow-hidden rounded-[28px] px-5 py-9 text-white sm:rounded-[36px] sm:px-10 sm:py-12">
          <div className="relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/"
                className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-white/85 transition hover:text-[#e7b86d]"
              >
                <ArrowLeft size={18} />
                {t('backHome')}
              </Link>

              <div className="flex items-center gap-2">
                <LanguageSwitcher />

                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#e7b86d]">
                  Abar Khabo
                </span>
              </div>
            </div>

            <div className="mx-auto mt-9 max-w-3xl text-center">
              <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-white/10 text-[#e7b86d]">
                <Search size={24} />
              </div>

              <h1 className="mt-5 text-3xl font-bold sm:text-4xl">{t('title')}</h1>

              <p className="mt-3 text-sm leading-7 text-white/75">{t('description')}</p>

              <FoodSearch />
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH CONTENT */}
      <section className="section-container py-7">
        {/* QUERY HEADING */}
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#a27a3e]">
              {t('resultsHeading')}
            </p>

            <h2 className="mt-2 break-words text-2xl font-bold text-[#19352e] sm:text-3xl">
              {query ? t('queryResults', { query }) : t('emptyTitle')}
            </h2>

            {query && (
              <p className="mt-2 text-sm text-[#78877d]">
                {t('matchingResults', {
                  count: totalResults,
                })}
              </p>
            )}
          </div>

          {query && (
            <Link
              href="/search"
              className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#315b43] transition hover:text-[#a27a3e]"
            >
              <Search size={16} />
              {t('clearSearch')}
            </Link>
          )}
        </div>

        {/* SMART QUERY INTERPRETATION */}
        {parsedQuery && (
          <section className="mb-9 overflow-hidden rounded-3xl border border-[#dfe7dc] bg-[#eff2ec]">
            <div className="border-b border-[#dfe7dc] px-5 py-4 sm:px-6">
              <div className="flex items-center gap-2">
                <Search size={18} className="text-[#a27a3e]" />

                <h3 className="font-bold text-[#19352e]">{t('queryUnderstanding')}</h3>
              </div>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              {/* DETECTED FOODS */}
              {parsedQuery.foods.length > 0 && (
                <div>
                  <p className="mb-2 text-xs font-bold text-[#68776e]">{t('detectedFoods')}</p>

                  <div className="flex flex-wrap gap-2">
                    {renderDetectedItems(parsedQuery.foods)}
                  </div>
                </div>
              )}

              {/* DETECTED CATEGORIES */}
              {parsedQuery.categories.length > 0 && (
                <div>
                  <p className="mb-2 text-xs font-bold text-[#68776e]">{t('detectedCategories')}</p>

                  <div className="flex flex-wrap gap-2">
                    {renderDetectedItems(parsedQuery.categories)}
                  </div>
                </div>
              )}

              {/* DETECTED LOCATIONS */}
              {parsedQuery.locations.length > 0 && (
                <div>
                  <p className="mb-2 text-xs font-bold text-[#68776e']">{t('detectedLocations')}</p>

                  <div className="flex flex-wrap gap-2">
                    {renderDetectedItems(parsedQuery.locations)}
                  </div>
                </div>
              )}

              {/* DETECTED BUDGET */}
              {parsedQuery.budget && formattedBudget && (
                <div
                  data-budget-summary="true"
                  data-budget-amount={parsedQuery.budget.maxAmount}
                  data-budget-currency={parsedQuery.budget.currency}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e5d5b7] bg-[#fffaf0] p-4"
                >
                  <div className="flex items-center gap-2">
                    <span className="grid size-10 place-items-center rounded-xl bg-[#f5ead6] text-[#926b32]">
                      <Wallet size={19} />
                    </span>

                    <div>
                      <p className="text-xs font-semibold text-[#806b4d]">{t('budgetLabel')}</p>

                      <p className="mt-0.5 text-xs text-[#a18a67]">{parsedQuery.budget.currency}</p>
                    </div>
                  </div>

                  <p className="text-2xl font-bold tabular-nums text-[#8a6026]">
                    {`৳${formattedBudget}`}
                  </p>
                </div>
              )}

              {/* UNRECOGNIZED TERMS */}
              {parsedQuery.unrecognizedTerms.length > 0 && (
                <div className="rounded-2xl border border-[#eadfca] bg-white/80 p-4">
                  <p className="text-xs font-bold text-[#926b32]">{t('unrecognizedTerms')}</p>

                  <p className="mt-2 text-xs leading-6 text-[#78877d]">
                    {t('unrecognizedTermsNotice')}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {parsedQuery.unrecognizedTerms.map(term => (
                      <span
                        key={term}
                        className="rounded-lg bg-[#f5ead6] px-3 py-1.5 text-xs font-medium text-[#806b4d]"
                      >
                        {term}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* PARSER DISCLAIMER */}
              <div className="flex items-start gap-2 border-t border-[#dfe7dc] pt-4 text-xs leading-6 text-[#738078]">
                <Info size={16} className="mt-0.5 shrink-0 text-[#a27a3e]" />

                <p>{parsedQuery.budget ? t('budgetDisclaimer') : t('parserNotice')}</p>
              </div>
            </div>
          </section>
        )}

        {/* GROUPED SEARCH RESULTS */}
        {totalResults > 0 ? (
          <div className="space-y-10">
            {resultGroups
              .filter(group => group.items.length > 0)
              .map(group => (
                <section key={group.type} aria-labelledby={`search-group-${group.type}`}>
                  <div className="mb-5 flex items-center gap-3">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#e8eee5] text-[#315b43]">
                      {getResultIcon(group.type)}
                    </span>

                    <div>
                      <h3 id={`search-group-${group.type}`} className="font-bold text-[#19352e]">
                        {group.title}
                      </h3>

                      <p className="mt-0.5 text-xs text-[#89948c]">
                        {group.items.length} {t('resultCount')}
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {group.items.map(item => {
                      const isSelected = item.id === selectedId;

                      return (
                        <article
                          key={item.id}
                          className={`rounded-2xl border bg-white p-4 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#19352e]/5 ${
                            isSelected
                              ? 'border-[#d8b16e] shadow-md shadow-[#19352e]/5'
                              : 'border-[#e5e9e2]'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#edf1e9] text-[#315b43]">
                              {getResultIcon(item.type)}
                            </span>

                            <div className="min-w-0 flex-1">
                              <span className="inline-flex rounded-full bg-[#f5ead6] px-2.5 py-1 text-[10px] font-semibold text-[#926b32]">
                                {getTypeLabel(item.type)}
                              </span>

                              <h4 className="mt-3 break-words font-bold text-[#19352e]">
                                {getLocalizedName(item)}
                              </h4>

                              <p className="mt-1 text-sm text-[#78877d]">
                                {getLocalizedSubtitle(item)}
                              </p>
                            </div>
                          </div>

                          <Link
                            href={`/${item.href}`}
                            className="mt-5 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#eff2ec] text-sm font-semibold text-[#315b43] transition hover:bg-[#e5ebdf]"
                          >
                            {t('exploreSection')}
                            <ArrowUpRight size={16} />
                          </Link>
                        </article>
                      );
                    })}
                  </div>
                </section>
              ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-[#d9ded3] bg-white px-5 py-14 text-center">
            <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-[#eff2ec] text-[#64816e]">
              <Search size={28} />
            </span>

            <h3 className="mt-5 text-xl font-bold text-[#19352e]">
              {query ? t('noResults') : t('emptyTitle')}
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#78877d]">
              {query ? t('tryAgain') : t('emptyDescription')}
            </p>

            {/* POPULAR SEARCH SHORTCUTS */}
            <div className="mx-auto mt-8 max-w-xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-[#a27a3e]">
                {t('popular')}
              </p>

              <div className="flex flex-wrap justify-center gap-2">
                {FALLBACK_SEARCH_ITEMS.map(item => {
                  const searchTerm = getLocalizedName(item);

                  return (
                    <Link
                      key={item.id}
                      href={`/search?q=${encodeURIComponent(searchTerm)}`}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#e5d5b7] bg-[#fffaf0] px-4 py-2 text-sm font-semibold text-[#806b4d] transition hover:border-[#d8b16e] hover:bg-[#f8efdF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a27a3e]"
                    >
                      {searchTerm}
                      <ArrowUpRight size={14} />
                    </Link>
                  );
                })}
              </div>
            </div>

            <Link
              href="/"
              className="mt-8 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#153c32] px-6 text-sm font-semibold text-white transition hover:bg-[#245344]"
            >
              <ArrowLeft size={16} />
              {t('backHome')}
            </Link>
          </div>
        )}
      </section>

      {/* DATA NOTICE */}
      <section className="section-container mt-5">
        <div className="flex items-start gap-3 rounded-2xl bg-[#edf1e9] p-4">
          <Search size={19} className="mt-0.5 shrink-0 text-[#315b43]" />

          <p className="text-xs leading-6 text-[#64766a]">{t('dictionaryNotice')}</p>
        </div>
      </section>
    </main>
  );
}

export default function SearchPage({ params, searchParams }: SearchPageProps) {
  return (
    <Suspense fallback={<SearchPageFallback />}>
      <SearchResults params={params} searchParams={searchParams} />
    </Suspense>
  );
}
