import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import DistrictDetail from '@/components/discovery/DistrictDetail';
import { SEARCH_ITEMS } from '@/features/search/search-data';
import type { AppLocale } from '@/i18n/routing';

const DISTRICTS = SEARCH_ITEMS.filter(
  item => item.type === 'location' && item.subtitleEn !== 'Bangladesh Division',
);

type DistrictPageProps = {
  params: Promise<{
    locale: AppLocale;
    slug: string;
  }>;
};

export function generateStaticParams() {
  return DISTRICTS.map(district => ({
    slug: district.id,
  }));
}

export async function generateMetadata({ params }: DistrictPageProps): Promise<Metadata> {
  const { locale, slug } = await params;

  const district = DISTRICTS.find(item => item.id === slug);

  if (!district) {
    notFound();
  }

  const isBangla = locale === 'bn';

  const districtName = isBangla ? district.nameBn : district.nameEn;

  return {
    title: isBangla ? `${districtName} | আবার খাবো` : `${districtName} | Abar Khabo`,

    description: isBangla
      ? `${districtName} ও ${district.subtitleBn}-এর খাবারের ক্যাটাগরি আবিষ্কার করুন। আবার খাবোতে আপনার পছন্দের খাবার খুঁজুন।`
      : `Explore food categories in ${districtName}, ${district.subtitleEn}. Discover food across Bangladesh with Abar Khabo.`,

    openGraph: {
      title: isBangla ? `${districtName} | আবার খাবো` : `${districtName} | Abar Khabo`,

      description: isBangla
        ? `${districtName} জেলার খাবার আবিষ্কার করুন।`
        : `Discover food categories in ${districtName}.`,

      type: 'website',
    },
  };
}

export default async function DistrictPage({ params }: DistrictPageProps) {
  const { locale, slug } = await params;

  const district = DISTRICTS.find(item => item.id === slug);

  if (!district) {
    notFound();
  }

  return <DistrictDetail locale={locale} district={district} />;
}
