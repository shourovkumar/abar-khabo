import { getTranslations } from 'next-intl/server';

import DiscoveryDirectory from '@/components/discovery/DiscoveryDirectory';

import { SEARCH_ITEMS } from '@/features/search/search-data';

type CategoriesPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function CategoriesPage({ params }: CategoriesPageProps) {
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

  const categories = SEARCH_ITEMS.filter(item => item.type === 'category');

  return (
    <DiscoveryDirectory
      locale={locale}
      title={home('categoriesTitle')}
      description={home('categoriesDescription')}
      eyebrow={home('categoriesEyebrow')}
      items={categories}
      itemTypeLabel={search('categoryType')}
      actionLabel={search('exploreSection')}
      backHomeLabel={navigation('home')}
      countLabel={search('resultCount')}
      notice={search('dictionaryNotice')}
    />
  );
}
