import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['bn', 'en'],

  defaultLocale: 'bn',

  localePrefix: 'always',

  // Keep Bangla as the default language.
  // Users can explicitly switch to English.
  localeDetection: false,
});

export type AppLocale = (typeof routing.locales)[number];
