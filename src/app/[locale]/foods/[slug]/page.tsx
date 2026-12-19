import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import FoodDetail from '@/components/food/FoodDetail';
import { SEARCH_ITEMS } from '@/features/search/search-data';
import type { AppLocale } from '@/i18n/routing';

const FOODS = SEARCH_ITEMS.filter(item => item.type === 'food');

type FoodPageProps = {
  params: Promise<{
    locale: AppLocale;
    slug: string;
  }>;
};

export function generateStaticParams() {
  return FOODS.map(food => ({
    slug: food.id,
  }));
}

export async function generateMetadata({ params }: FoodPageProps): Promise<Metadata> {
  const { locale, slug } = await params;

  const food = FOODS.find(item => item.id === slug);

  if (!food) {
    notFound();
  }

  const isBangla = locale === 'bn';

  const foodName = isBangla ? food.nameBn : food.nameEn;

  const categoryName = isBangla ? food.subtitleBn : food.subtitleEn;

  return {
    title: isBangla ? `${foodName} | আবার খাবো` : `${foodName} | Abar Khabo`,

    description: isBangla
      ? `${foodName} সম্পর্কে জানুন। ${categoryName} ক্যাটাগরি আবিষ্কার করুন এবং আবার খাবোতে খাবার খুঁজুন।`
      : `Discover ${foodName}, explore the ${categoryName} category and search for food across Bangladesh with Abar Khabo.`,

    openGraph: {
      title: isBangla ? `${foodName} | আবার খাবো` : `${foodName} | Abar Khabo`,

      description: isBangla
        ? `${foodName} খাবার আবিষ্কার করুন।`
        : `Discover ${foodName} with Abar Khabo.`,

      type: 'website',
    },
  };
}

export default async function FoodPage({ params }: FoodPageProps) {
  const { locale, slug } = await params;

  const food = FOODS.find(item => item.id === slug);

  if (!food) {
    notFound();
  }

  return <FoodDetail locale={locale} food={food} />;
}
