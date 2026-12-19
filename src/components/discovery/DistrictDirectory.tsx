import { ArrowUpRight, MapPin } from 'lucide-react';

import LanguageSwitcher from '@/components/layout/LanguageSwitcher';
import { SEARCH_ITEMS } from '@/features/search/search-data';
import { Link } from '@/i18n/navigation';

type Locale = 'bn' | 'en';

type DistrictDirectoryProps = {
  locale: Locale;
};

const locationItems = SEARCH_ITEMS.filter(
  (item) => item.type === 'location',
);

const divisionItems = locationItems.filter(
  (item) => item.subtitleEn === 'Bangladesh Division',
);

const districtItems = locationItems.filter(
  (item) => item.subtitleEn !== 'Bangladesh Division',
);

const divisionGroups = divisionItems
  .map((division) => ({
    id: division.id,
    division,
    districts: districtItems.filter(
      (district) => district.subtitleEn === division.nameEn,
    ),
  }))
  .filter((group) => group.districts.length > 0);

export default function DistrictDirectory({
  locale,
}: DistrictDirectoryProps) {
  const isBangla = locale === 'bn';

  return (
    <main className="min-h-screen bg-[#f7f8f4] text-[#20352d]">
      <header className="border-b border-[#e8ece5] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-2xl bg-[#153c32] text-white">
              <MapPin size={19} />
            </span>

            <span>
              <span className="block text-lg font-black tracking-tight text-[#153c32]">
                আবার খাবো
              </span>
              <span className="block text-[10px] font-semibold tracking-[0.18em] text-[#859188]">
                ABAR KHABO
              </span>
            </span>
          </Link>

          <LanguageSwitcher />
        </div>
      </header>

      <section className="px-4 pb-10 pt-8 sm:px-6 sm:pb-14 sm:pt-12 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-[#859188]">
            <Link href="/" className="transition hover:text-[#153c32]">
              {isBangla ? 'হোম' : 'Home'}
            </Link>
            <span>/</span>
            <span className="text-[#153c32]">
              {isBangla ? 'জেলাসমূহ' : 'Districts'}
            </span>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] bg-[#153c32] px-6 py-10 text-white sm:px-10 sm:py-14 lg:px-14">
            <div className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-8 -top-12 size-56 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -bottom-32 left-1/3 size-64 rounded-full bg-white/5 blur-3xl" />

            <div className="relative z-10 max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#e8c58d]">
                <MapPin size={13} />
                {isBangla
                  ? 'বাংলাদেশ ঘুরে খাবারের খোঁজে'
                  : 'Discover food across Bangladesh'}
              </span>

              <h1 className="mt-5 text-3xl font-black leading-tight tracking-tight sm:text-5xl">
                {isBangla
                  ? 'বাংলাদেশের ৬৪ জেলা'
                  : 'Explore 64 Districts of Bangladesh'}
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
                {isBangla
                  ? 'বিভাগ অনুযায়ী জেলা বেছে নাও। প্রতিটি জেলার খাবার ও খাবারের অভিজ্ঞতা খুঁজে দেখার যাত্রা শুরু হোক এখান থেকেই।'
                  : 'Choose a district by division and start exploring local food, popular dishes and food experiences across Bangladesh.'}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <div className="rounded-2xl border border-white/15 bg-white/10 px-5 py-3">
                  <span className="block text-2xl font-black">
                    {districtItems.length}
                  </span>
                  <span className="mt-1 block text-xs text-white/65">
                    {isBangla ? 'জেলা' : 'Districts'}
                  </span>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/10 px-5 py-3">
                  <span className="block text-2xl font-black">
                    {divisionGroups.length}
                  </span>
                  <span className="mt-1 block text-xs text-white/65">
                    {isBangla ? 'বিভাগ' : 'Divisions'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#bd8d4c]">
                {isBangla ? 'বিভাগ অনুযায়ী' : 'Browse by division'}
              </p>

              <h2 className="mt-2 text-2xl font-black tracking-tight text-[#153c32] sm:text-3xl">
                {isBangla ? 'তোমার জেলা বেছে নাও' : 'Choose Your District'}
              </h2>
            </div>

            <p className="text-xs font-medium text-[#859188]">
              {isBangla
                ? `${districtItems.length}টি জেলা • ${divisionGroups.length}টি বিভাগ`
                : `${districtItems.length} Districts • ${divisionGroups.length} Divisions`}
            </p>
          </div>

          <div className="space-y-8">
            {divisionGroups.map((group, groupIndex) => (
              <section
                key={group.id}
                className="overflow-hidden rounded-[1.75rem] border border-[#e5ebe3] bg-white p-5 shadow-sm sm:p-7"
              >
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-2xl bg-[#edf3ed] text-[#153c32]">
                      <MapPin size={19} />
                    </span>

                    <div>
                      <h3 className="text-lg font-extrabold text-[#153c32] sm:text-xl">
                        {isBangla
                          ? group.division.nameBn
                          : group.division.nameEn}
                      </h3>

                      <p className="mt-1 text-xs text-[#849087]">
                        {isBangla
                          ? `${group.districts.length}টি জেলা`
                          : `${group.districts.length} Districts`}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full bg-[#f5f6f1] px-3 py-1.5 text-xs font-bold text-[#738178]">
                    {String(groupIndex + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {group.districts.map((district) => {
                    const searchName = isBangla
                      ? district.nameBn.replace(/\sজেলা$/, '')
                      : district.nameEn.replace(/\sDistrict$/, '');

                    return (
                      <Link
                        key={district.id}
                        href={`/search?q=${encodeURIComponent(searchName)}`}
                        className="group flex min-h-16 items-center justify-between gap-2 rounded-2xl border border-[#e9ede7] bg-[#fbfcf9] px-3 py-3 transition duration-200 hover:-translate-y-0.5 hover:border-[#b9cbbd] hover:bg-[#f1f6ef] hover:shadow-sm sm:px-4"
                      >
                        <span className="min-w-0 truncate text-sm font-bold text-[#30483c] transition group-hover:text-[#153c32]">
                          {isBangla ? district.nameBn : district.nameEn}
                        </span>

                        <ArrowUpRight
                          size={16}
                          className="shrink-0 text-[#a3afa5] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#153c32]"
                        />
                      </Link>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-[#e5ebe3] bg-white px-5 py-6 text-center sm:px-8">
            <p className="text-sm font-semibold text-[#53665a]">
              {isBangla
                ? 'বাংলাদেশের খাবার ও খাবারের সংস্কৃতি আবিষ্কারের যাত্রা চলবে।'
                : 'The journey to discover Bangladesh’s food and food culture continues.'}
            </p>

            <p className="mt-2 text-xs leading-6 text-[#96a097]">
              {isBangla
                ? 'জেলা নির্বাচন করলে আপাতত সেই জেলার Search Results দেখা যাবে। বিস্তারিত জেলা পেজ পরবর্তী ধাপে তৈরি হবে।'
                : 'Selecting a district currently opens its search results. Dedicated district pages will be built in a later step.'}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
