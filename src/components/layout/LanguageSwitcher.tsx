'use client';

import { Languages } from 'lucide-react';
import { useLocale } from 'next-intl';

import { usePathname, useRouter } from '@/i18n/navigation';

import type { AppLocale } from '@/i18n/routing';

export default function LanguageSwitcher() {
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const router = useRouter();

  function changeLanguage(nextLocale: AppLocale) {
    if (nextLocale === locale) {
      return;
    }

    // Preserve existing search query parameters.
    const currentQuery = Object.fromEntries(new URLSearchParams(window.location.search).entries());

    const destination =
      Object.keys(currentQuery).length > 0
        ? {
            pathname,
            query: currentQuery,
          }
        : pathname;

    router.replace(destination, {
      locale: nextLocale,
    });
  }

  return (
    <div
      role="group"
      aria-label="Select website language"
      className="inline-flex shrink-0 items-center gap-0.5 rounded-full border border-[#e4e9e2] bg-white p-1 shadow-sm"
    >
      <span className="grid size-7 place-items-center text-[#708078]">
        <Languages size={15} />
      </span>

      <button
        type="button"
        onClick={() => changeLanguage('bn')}
        aria-pressed={locale === 'bn'}
        className={`rounded-full px-3 py-2 text-xs font-bold transition ${
          locale === 'bn'
            ? 'bg-[#153c32] text-white shadow-sm'
            : 'text-[#64736a] hover:bg-[#eff2ec]'
        }`}
      >
        বাংলা
      </button>

      <button
        type="button"
        onClick={() => changeLanguage('en')}
        aria-pressed={locale === 'en'}
        className={`rounded-full px-3 py-2 text-xs font-bold transition ${
          locale === 'en'
            ? 'bg-[#153c32] text-white shadow-sm'
            : 'text-[#64736a] hover:bg-[#eff2ec]'
        }`}
      >
        EN
      </button>
    </div>
  );
}
