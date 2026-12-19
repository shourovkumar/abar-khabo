import DistrictDirectory from '@/components/discovery/DistrictDirectory';

import type { AppLocale } from '@/i18n/routing';

type DistrictsPageProps = {
  params: Promise<{
    locale: AppLocale;
  }>;
};

export default async function DistrictsPage({
  params,
}: DistrictsPageProps) {
  const { locale } = await params;

  return <DistrictDirectory locale={locale} />;
}
