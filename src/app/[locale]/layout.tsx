import type { Metadata, Viewport } from 'next';

import { Hind_Siliguri, Inter } from 'next/font/google';

import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';

import { hasLocale } from 'next-intl';

import { notFound } from 'next/navigation';

import { routing } from '@/i18n/routing';

import '../globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const hindSiliguri = Hind_Siliguri({
  variable: '--font-hind-siliguri',
  subsets: ['latin', 'bengali'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{
    locale: string;
  }>;
};

export function generateStaticParams() {
  return routing.locales.map(locale => ({
    locale,
  }));
}

export async function generateMetadata({
  params,
}: Pick<LocaleLayoutProps, 'params'>): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  if (locale === 'en') {
    return {
      title: {
        default: 'Abar Khabo | Bangladesh Food Discovery',
        template: '%s | Abar Khabo',
      },
      description:
        'Discover Bangladeshi foods, restaurants, local favourites and real community reviews.',
      applicationName: 'Abar Khabo',
      keywords: [
        'Abar Khabo',
        'Bangladesh Food Discovery',
        'Bangladeshi Food',
        'Restaurant Reviews',
      ],
    };
  }

  return {
    title: {
      default: 'আবার খাবো | Abar Khabo',
      template: '%s | Abar Khabo',
    },
    description:
      'বাংলাদেশের খাবার খুঁজুন, রেস্টুরেন্ট আবিষ্কার করুন এবং মানুষের বাস্তব অভিজ্ঞতা জানুন।',
    applicationName: 'Abar Khabo',
    keywords: ['আবার খাবো', 'Abar Khabo', 'বাংলাদেশের খাবার', 'খাবারের রিভিউ'],
  };
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#12372F',
};

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${hindSiliguri.variable}`}
    >
      <body>
        <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
