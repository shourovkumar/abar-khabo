import { ArrowLeft, ArrowUpRight, Info, MapPin, Search, Utensils } from 'lucide-react';

import LanguageSwitcher from '@/components/layout/LanguageSwitcher';
import { SEARCH_ITEMS, type SearchItem } from '@/features/search/search-data';
import { Link } from '@/i18n/navigation';
import type { AppLocale } from '@/i18n/routing';

type DistrictDetailProps = {
  locale: AppLocale;
  district: SearchItem;
};

const categories = SEARCH_ITEMS.filter(item => item.type === 'category');

export default function DistrictDetail({ locale, district }: DistrictDetailProps) {
  const isBangla = locale === 'bn';

  const districtName = isBangla
    ? district.nameBn.replace(/\sজেলা$/, '')
    : district.nameEn.replace(/\sDistrict$/, '');

  const divisionName = isBangla ? district.subtitleBn : district.subtitleEn;

  return (
    <main className="min-h-screen bg-[#f7f8f4] text-[#20352d]">
      {/* HEADER */}
      <header className="border-b border-[#e8ece5] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-2xl bg-[#153c32] text-white">
              <Utensils size={19} />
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

      {/* HERO */}
      <section className="px-4 pb-10 pt-8 sm:px-6 sm:pb-14 sm:pt-12 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* BREADCRUMB */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-[#859188]"
          >
            <Link href="/" className="transition hover:text-[#153c32]">
              {isBangla ? 'হোম' : 'Home'}
            </Link>

            <span>/</span>

            <Link href="/districts" className="transition hover:text-[#153c32]">
              {isBangla ? 'জেলাসমূহ' : 'Districts'}
            </Link>

            <span>/</span>

            <span className="font-bold text-[#153c32]">{districtName}</span>
          </nav>

          <div className="relative overflow-hidden rounded-[2rem] bg-[#153c32] px-6 py-10 text-white sm:px-10 sm:py-14 lg:px-14">
            <div className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full border border-white/10" />

            <div className="pointer-events-none absolute -right-8 -top-12 size-56 rounded-full border border-white/10" />

            <div className="pointer-events-none absolute -bottom-32 left-1/3 size-64 rounded-full bg-white/5 blur-3xl" />

            <div className="relative z-10 max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#e8c58d]">
                <MapPin size={13} />
                {divisionName}
              </span>

              <h1 className="mt-5 text-3xl font-black leading-tight tracking-tight sm:text-5xl">
                {districtName}
                {isBangla ? ' জেলা' : ' District'}
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
                {isBangla
                  ? `${districtName} জেলার খাবার ও খাবারের ক্যাটাগরি আবিষ্কার করুন। আপনার পছন্দের খাবার দিয়ে অনুসন্ধান শুরু করুন।`
                  : `Explore food categories and begin discovering food in ${districtName}. Start with the type of food you are looking for.`}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={`/search?q=${encodeURIComponent(districtName)}`}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#e7b86d] px-6 text-sm font-bold text-[#17392f] transition hover:bg-[#f1cb8e]"
                >
                  <Search size={17} />
                  {isBangla ? 'এই জেলায় খাবার খুঁজুন' : 'Search in this District'}
                </Link>

                <Link
                  href="/districts"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  <ArrowLeft size={16} />
                  {isBangla ? 'সব জেলা' : 'All Districts'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DATA STATUS */}
      <section className="px-4 pb-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-start gap-4 rounded-2xl border border-[#eadfca] bg-[#fffaf0] p-5 sm:p-6">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#f5ead5] text-[#9a6a23]">
              <Info size={20} />
            </span>

            <div>
              <h2 className="font-bold text-[#72552a]">
                {isBangla
                  ? 'জেলার তথ্য ও তালিকা প্রস্তুত হচ্ছে'
                  : 'District information is being prepared'}
              </h2>

              <p className="mt-2 text-sm leading-7 text-[#806f50]">
                {isBangla
                  ? 'বর্তমানে এই পেজে জেলা ও বিভাগের নাম এবং খাবারের ক্যাটাগরি দিয়ে অনুসন্ধানের সুবিধা রয়েছে। এখনো যাচাইকৃত রেস্টুরেন্ট, খাবারের প্রাপ্যতা, দাম বা রিভিউয়ের তথ্য যুক্ত করা হয়নি।'
                  : 'This page currently provides district and division information with food category search links. Verified restaurants, food availability, prices and reviews have not been added yet.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOD CATEGORIES */}
      <section className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#bd8d4c]">
              {isBangla ? 'খাবার আবিষ্কার' : 'Food Discovery'}
            </p>

            <h2 className="mt-2 text-2xl font-black tracking-tight text-[#153c32] sm:text-3xl">
              {isBangla
                ? `${districtName} জেলায় কী খাবার খুঁজছেন?`
                : `What Food Are You Looking for in ${districtName}?`}
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#718077]">
              {isBangla
                ? 'একটি ক্যাটাগরি বেছে নাও। সেই খাবারের ক্যাটাগরি ও জেলার নাম দিয়ে অনুসন্ধান তৈরি হবে।'
                : 'Choose a category to search using both the category and district name.'}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map(category => {
              const categoryName = isBangla ? category.nameBn : category.nameEn;

              const query = `${categoryName} ${districtName}`;

              return (
                <Link
                  key={category.id}
                  href={`/search?q=${encodeURIComponent(query)}`}
                  aria-label={
                    isBangla
                      ? `${districtName} জেলায় ${categoryName} খুঁজুন`
                      : `Search ${categoryName} in ${districtName}`
                  }
                  className="group flex min-h-24 items-center justify-between gap-4 rounded-2xl border border-[#e5ebe3] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#c4d4c4] hover:shadow-md"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#edf3ed] text-[#315b43]">
                      <Utensils size={21} />
                    </span>

                    <span className="min-w-0">
                      <span className="block font-bold text-[#30483c] transition group-hover:text-[#153c32]">
                        {categoryName}
                      </span>

                      <span className="mt-1 block text-xs text-[#89958c]">
                        {isBangla ? `${districtName} জেলায় খুঁজুন` : `Search in ${districtName}`}
                      </span>
                    </span>
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="shrink-0 text-[#a3afa5] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#153c32]"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* DISCOVERY NOTE */}
      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-3xl border border-[#e5ebe3] bg-white px-6 py-8 text-center sm:px-10">
            <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-[#edf3ed] text-[#315b43]">
              <MapPin size={22} />
            </span>

            <h2 className="mt-4 text-xl font-black text-[#153c32]">
              {isBangla
                ? `${districtName} সম্পর্কে আরও আবিষ্কার করুন`
                : `Discover More About ${districtName}`}
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#718077]">
              {isBangla
                ? 'যাচাইকৃত স্থানীয় খাবার, রেস্টুরেন্ট, দাম, ছবি ও মানুষের অভিজ্ঞতা ধাপে ধাপে যুক্ত হলে এই জেলা পেজ আরও সমৃদ্ধ হবে।'
                : 'This district page will grow as verified local food, restaurants, prices, photos and community experiences are added.'}
            </p>

            <Link
              href="/districts"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#153c32] px-6 text-sm font-bold text-white transition hover:bg-[#245344]"
            >
              {isBangla ? 'অন্য জেলা দেখুন' : 'Explore Other Districts'}
              <ArrowLeft size={16} className="rotate-180" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
