'use client';

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';

import { useLocale, useTranslations } from 'next-intl';

import {
  ArrowRight,
  ArrowUpRight,
  CornerDownLeft,
  MapPin,
  Search,
  Tags,
  Utensils,
  X,
} from 'lucide-react';

import { useRouter } from '@/i18n/navigation';

import type { SearchItem } from './search-data';
import { getSearchSuggestions } from './search-utils';

function SearchTypeIcon({ type }: { type: SearchItem['type'] }) {
  if (type === 'location') {
    return <MapPin size={18} />;
  }

  if (type === 'category') {
    return <Tags size={18} />;
  }

  return <Utensils size={18} />;
}

export default function FoodSearch() {
  const router = useRouter();
  const t = useTranslations('Search');
  const locale = useLocale();

  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const suggestions = query.trim() ? getSearchSuggestions(query, 8) : [];

  const quickSearches =
    locale === 'bn'
      ? ['কাচ্চি', 'ফুচকা', 'বিরিয়ানি', 'কালাভুনা']
      : ['Kacchi', 'Fuchka', 'Biryani', 'Kala Bhuna'];

  function navigateToResults(searchQuery: string, selectedItem?: SearchItem) {
    const queryParams: Record<string, string> = {
      q: searchQuery.trim(),
    };

    if (selectedItem) {
      queryParams.selected = selectedItem.id;
    }

    setIsOpen(false);
    setActiveIndex(-1);

    router.push({
      pathname: '/search',
      query: queryParams,
    });
  }

  useEffect(() => {
    function handleOutsideClick(event: PointerEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    }

    document.addEventListener('pointerdown', handleOutsideClick);

    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick);
    };
  }, []);

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!query.trim()) {
      inputRef.current?.focus();
      return;
    }

    const selectedItem = suggestions[activeIndex] ?? suggestions[0];

    navigateToResults(query, selectedItem);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();

      if (suggestions.length === 0) return;

      setIsOpen(true);

      setActiveIndex(current => (current >= suggestions.length - 1 ? 0 : current + 1));
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();

      if (suggestions.length === 0) return;

      setIsOpen(true);

      setActiveIndex(current => (current <= 0 ? suggestions.length - 1 : current - 1));
    }

    if (event.key === 'Enter') {
      if (suggestions.length > 0 && isOpen) {
        event.preventDefault();

        const selectedItem = suggestions[activeIndex] ?? suggestions[0];

        navigateToResults(query, selectedItem);
      }
    }

    if (event.key === 'Escape') {
      setIsOpen(false);
      setActiveIndex(-1);
    }
  }

  function handleQuickSearch(value: string) {
    setQuery(value);
    setIsOpen(true);
    setActiveIndex(-1);

    inputRef.current?.focus();
  }

  function handleClear() {
    setQuery('');
    setActiveIndex(-1);
    setIsOpen(true);

    inputRef.current?.focus();
  }

  function getItemName(item: SearchItem) {
    return locale === 'bn' ? item.nameBn : item.nameEn;
  }

  function getItemSubtitle(item: SearchItem) {
    return locale === 'bn' ? item.subtitleBn : item.subtitleEn;
  }

  function getTypeLabel(type: SearchItem['type']) {
    if (type === 'food') {
      return t('foodType');
    }

    if (type === 'category') {
      return t('categoryType');
    }

    return t('locationType');
  }

  return (
    <div ref={containerRef} className="relative mx-auto mt-9 w-full max-w-2xl">
      <form
        role="search"
        onSubmit={handleSearchSubmit}
        className="flex flex-col gap-2 rounded-2xl bg-white p-2 shadow-2xl shadow-black/10 sm:flex-row sm:items-center"
      >
        <div className="flex min-h-12 min-w-0 flex-1 items-center gap-3 px-3">
          <Search size={22} className="shrink-0 text-[#a27a3e]" />

          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={event => {
              setQuery(event.target.value);
              setActiveIndex(-1);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder={t('placeholder')}
            autoComplete="off"
            spellCheck={false}
            role="combobox"
            aria-label={t('placeholder')}
            aria-autocomplete="list"
            aria-expanded={isOpen && query.trim().length > 0}
            aria-controls="abar-khabo-search-results"
            aria-activedescendant={
              activeIndex >= 0 ? `abar-khabo-suggestion-${activeIndex}` : undefined
            }
            className="h-12 w-full min-w-0 bg-transparent text-sm text-[#19352e] outline-none placeholder:text-[#84918a]"
          />

          {query.length > 0 && (
            <button
              type="button"
              onClick={handleClear}
              aria-label={t('clear')}
              className="grid size-9 shrink-0 place-items-center rounded-full text-[#78877d] transition hover:bg-[#f0f2eb]"
            >
              <X size={17} />
            </button>
          )}
        </div>

        <button
          type="submit"
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#e7b86d] px-7 text-sm font-bold text-[#17392f] transition hover:bg-[#f1cb8e]"
        >
          {t('button')}
          <ArrowRight size={17} />
        </button>
      </form>

      {/* Search Suggestions */}
      {isOpen && query.trim().length > 0 && (
        <div
          id="abar-khabo-search-results"
          role="listbox"
          aria-label={t('suggestions')}
          className="absolute left-0 right-0 top-[calc(100%+10px)] z-[60] max-h-[min(430px,65vh)] overflow-y-auto rounded-2xl border border-[#e5e9e2] bg-white p-2 text-left shadow-2xl shadow-black/15"
        >
          {suggestions.length > 0 ? (
            <>
              <div className="flex items-center justify-between px-3 py-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#a27a3e]">
                  {t('suggestions')}
                </span>

                <span className="text-[11px] text-[#89948c]">
                  {suggestions.length} {t('resultCount')}
                </span>
              </div>

              {suggestions.map((item, index) => (
                <button
                  key={item.id}
                  id={`abar-khabo-suggestion-${index}`}
                  type="button"
                  role="option"
                  aria-selected={activeIndex === index}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => navigateToResults(query, item)}
                  className={`flex min-h-[68px] w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                    activeIndex === index ? 'bg-[#f0f3eb]' : 'hover:bg-[#f8f7f2]'
                  }`}
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#edf1e9] text-[#315b43]">
                    <SearchTypeIcon type={item.type} />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold text-[#19352e]">
                      {getItemName(item)}
                    </span>

                    <span className="mt-0.5 block truncate text-xs text-[#738078]">
                      {getItemSubtitle(item)}
                    </span>

                    <span className="mt-1 block text-[10px] text-[#a27a3e]">
                      {getTypeLabel(item.type)}
                    </span>
                  </span>

                  <ArrowUpRight size={17} className="shrink-0 text-[#94a096]" />
                </button>
              ))}

              <div className="mt-2 flex items-center gap-2 border-t border-[#edf0e9] px-3 py-3 text-[11px] text-[#89948c]">
                <CornerDownLeft size={13} />
                <span>{t('pressKeys')}</span>
              </div>
            </>
          ) : (
            <div className="px-5 py-8 text-center">
              <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-[#f0f2eb] text-[#78877d]">
                <Search size={21} />
              </span>

              <p className="mt-4 text-sm font-bold text-[#19352e]">{t('noResults')}</p>

              <p className="mx-auto mt-2 max-w-xs text-xs leading-6 text-[#839087]">
                {t('tryAgain')}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Popular Searches */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
        <span className="text-xs text-white/65">{t('popular')}:</span>

        {quickSearches.map(item => (
          <button
            key={item}
            type="button"
            onClick={() => handleQuickSearch(item)}
            className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs text-white/90 transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e7b86d]"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
