import { getTranslations } from 'next-intl/server';

import DiscoveryDirectory from '@/components/discovery/DiscoveryDirectory';

import { SEARCH_ITEMS } from '@/features/search/search-data';

type FoodsPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function FoodsPage({ params }: FoodsPageProps) {
  const { locale } = await params;

  const home = await getTranslations({
    locale,
    namespace: 'Home',
  });

  const search = await getTranslations({
    locale,
    namespace: 'Search',
  });

  const navigation = await getTranslations({
    locale,
    namespace: 'Navigation',
  });

  const foods = SEARCH_ITEMS.filter(item => item.type === 'food');

  return (
    <DiscoveryDirectory
      locale={locale}
      title={home('foodsTitle')}
      description={home('foodsDescription')}
      eyebrow={home('foodsEyebrow')}
      items={foods}
      itemTypeLabel={search('foodType')}
      actionLabel={search('exploreSection')}
      backHomeLabel={navigation('home')}
      countLabel={search('resultCount')}
      notice={search('dictionaryNotice')}
    />
  );
}
