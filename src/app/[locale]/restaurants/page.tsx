import RestaurantDiscovery from '@/components/restaurant/RestaurantDiscovery';

import type { AppLocale } from '@/i18n/routing';

type RestaurantsPageProps = {
  params: Promise<{
    locale: AppLocale;
  }>;
};

export const metadata = {
  title: 'Restaurants | Abar Khabo',
  description:
    'Discover food categories and explore restaurant locations across Bangladesh with Abar Khabo.',
};

export default async function RestaurantsPage({ params }: RestaurantsPageProps) {
  const { locale } = await params;

  return <RestaurantDiscovery locale={locale} />;
}
