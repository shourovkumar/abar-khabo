import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  MapPin,
  Search,
  Store,
  Utensils,
} from 'lucide-react';

import LanguageSwitcher from '@/components/layout/LanguageSwitcher';
import FoodSearch from '@/features/search/FoodSearch';
import { SEARCH_ITEMS, type SearchItem } from '@/features/search/search-data';
import { Link } from '@/i18n/navigation';
import type { AppLocale } from '@/i18n/routing';

type RestaurantDiscoveryProps = {
  locale: AppLocale;
};

const categories = SEARCH_ITEMS.filter(item => item.type === 'category');

const featuredFoods = SEARCH_ITEMS.filter(item => item.type === 'food').slice(0, 6);

function getLocalizedName(item: SearchItem, locale: AppLocale) {
  return locale === 'bn' ? item.nameBn : item.nameEn;
}

const categoryVisuals: Record<string, string> = {
  'biryani-category': '🍛',
  'traditional-food-category': '🥘',
  'street-food-category': '🥙',
  'fast-food-category': '🍔',
  'dessert-category': '🍰',
  'seafood-category': '🐟',
};

export default function RestaurantDiscovery({ locale }: RestaurantDiscoveryProps) {
  const isBangla = locale === 'bn';

  return (
    <main className="min-h-screen bg-[#f7f8f5] pb-16 text-[#20352d]">
      {/* HEADER */}
      <header className="border-b border-[#e5e9e2] bg-white">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-3">
            <span className="grid size-10 place-items-center rounded-2xl bg-[#153c32] text-[#e7b86d]">
              <Utensils size={20} />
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

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="hidden text-sm font-semibold text-[#53665c] transition hover:text-[#a27a3e] sm:inline-flex"
            >
              {isBangla ? 'হোম' : 'Home'}
            </Link>

            <LanguageSwitcher />
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="px-4 pb-10 pt-6 sm:px-6 sm:pb-14 sm:pt-9 lg:px-8">
        <div className="hero-surface hero-decoration relative mx-auto max-w-[1200px] overflow-hidden rounded-[28px] px-5 py-12 text-white sm:rounded-[36px] sm:px-10 sm:py-16 lg:px-14">
          <div className="pointer-events-none absolute -right-24 -top-32 size-[380px] rounded-full border border-white/10" />

          <div className="pointer-events-none absolute -right-8 -top-16 size-[270px] rounded-full border border-white/10" />

          <div className="relative z-10 mx-auto max-w-4xl text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-2xl border border-white/15 bg-white/10 text-[#e7b86d]">
              <Store size={27} />
            </span>

            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#e7b86d]">
              {isBangla ? 'রেস্টুরেন্ট ও খাবারের জায়গা' : 'Restaurants & Food Places'}
            </p>

            <h1 className="mt-3 text-balance text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
              {isBangla
                ? 'বাংলাদেশের রেস্টুরেন্ট আবিষ্কার করুন'
                : 'Discover Restaurants Across Bangladesh'}
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
              {isBangla
                ? 'পছন্দের খাবার ও এলাকা দিয়ে অনুসন্ধান শুরু করুন। আপনার জন্য উপযুক্ত খাবারের জায়গা খুঁজে পাওয়ার অভিজ্ঞতা তৈরি করছি।'
                : 'Start with your favourite food and location. We are building an easier way to discover places to eat across Bangladesh.'}
            </p>

            <div className="mx-auto mt-8 max-w-3xl">
              <FoodSearch />
            </div>

            <p className="mt-4 text-xs leading-6 text-white/60">
              {isBangla
                ? 'বর্তমান Search খাবার, ক্যাটাগরি ও লোকেশন শনাক্ত করে; এখনো রেস্টুরেন্টের যাচাইকৃত তালিকা দেখায় না।'
                : 'The current search interprets foods, categories and locations; it does not yet return verified restaurant listings.'}
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <div className="rounded-2xl border border-white/15 bg-white/10 px-5 py-3">
                <span className="block text-2xl font-black">৬৪</span>
                <span className="mt-1 block text-xs text-white/65">
                  {isBangla ? 'জেলা' : 'Districts'}
                </span>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 px-5 py-3">
                <span className="block text-2xl font-black">৬</span>
                <span className="mt-1 block text-xs text-white/65">
                  {isBangla ? 'খাবারের ক্যাটাগরি' : 'Food Categories'}
                </span>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 px-5 py-3">
                <span className="block text-2xl font-black">২</span>
                <span className="mt-1 block text-xs text-white/65">
                  {isBangla ? 'ভাষা' : 'Languages'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOD CATEGORIES */}
      <section className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a27a3e]">
              {isBangla ? 'খাবার দিয়ে খুঁজুন' : 'Explore by Food'}
            </p>

            <h2 className="mt-2 text-2xl font-black tracking-tight text-[#153c32] sm:text-3xl">
              {isBangla
                ? 'কী ধরনের রেস্টুরেন্ট খুঁজছেন?'
                : 'What Kind of Food Place Are You Looking For?'}
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#78877d]">
              {isBangla
                ? 'একটি ক্যাটাগরি বেছে নিয়ে সেই খাবার সম্পর্কে অনুসন্ধান শুরু করুন।'
                : 'Choose a category to start exploring related food searches.'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map(category => {
              const name = getLocalizedName(category, locale);

              return (
                <Link
                  key={category.id}
                  href={`/search?q=${encodeURIComponent(name)}`}
                  className="group flex min-h-40 flex-col justify-between rounded-2xl border border-[#e5e9e2] bg-white p-4 transition hover:-translate-y-1 hover:border-[#d8b16e] hover:shadow-lg hover:shadow-[#19352e]/5 sm:p-5"
                >
                  <span className="text-4xl transition group-hover:scale-110">
                    {categoryVisuals[category.id] ?? '🍽️'}
                  </span>

                  <span className="mt-5 block text-sm font-bold text-[#30483c]">{name}</span>

                  <span className="mt-3 flex justify-end text-[#a27a3e]">
                    <ArrowUpRight size={17} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* POPULAR FOODS */}
      <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a27a3e]">
                {isBangla ? 'জনপ্রিয় খাবার' : 'Popular Foods'}
              </p>

              <h2 className="mt-2 text-2xl font-black tracking-tight text-[#153c32] sm:text-3xl">
                {isBangla ? 'কোন খাবার খেতে ইচ্ছে করছে?' : 'What Are You Craving?'}
              </h2>
            </div>

            <Link
              href="/foods"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#315b43] transition hover:text-[#a27a3e]"
            >
              {isBangla ? 'সব খাবার দেখুন' : 'View All Foods'}
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="flex flex-wrap gap-2">
            {featuredFoods.map(food => {
              const name = getLocalizedName(food, locale);

              return (
                <Link
                  key={food.id}
                  href={`/foods/${food.id}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#e5e9e2] bg-[#f7f8f5] px-4 py-2 text-sm font-semibold text-[#315b43] transition hover:border-[#d8b16e] hover:bg-[#eff2ec]"
                >
                  <Utensils size={15} />
                  {name}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* LOCATION DISCOVERY */}
      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-7 overflow-hidden rounded-[2rem] border border-[#e5ebe3] bg-[#eff2ec] p-6 sm:p-9 md:grid-cols-[1fr_auto]">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#a27a3e]">
                <MapPin size={15} />
                {isBangla ? 'লোকেশন দিয়ে খুঁজুন' : 'Explore by Location'}
              </span>

              <h2 className="mt-3 text-2xl font-black text-[#153c32] sm:text-3xl">
                {isBangla ? 'বাংলাদেশের কোন জেলায় খুঁজছেন?' : 'Which District Are You Exploring?'}
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#718077]">
                {isBangla
                  ? '৬৪ জেলার তালিকা থেকে আপনার পছন্দের জেলা বেছে নিয়ে খাবার আবিষ্কার করুন।'
                  : 'Choose from 64 districts and start discovering food by location.'}
              </p>
            </div>

            <Link
              href="/districts"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#153c32] px-6 text-sm font-bold text-white transition hover:bg-[#245344]"
            >
              {isBangla ? 'সব জেলা দেখুন' : 'Browse All Districts'}
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* RESTAURANT DATA STATUS */}
      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="overflow-hidden rounded-[2rem] border border-[#eadfca] bg-[#fffaf0] p-6 sm:p-9">
            <div className="flex items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#f5ead5] text-[#926b32]">
                <BadgeCheck size={23} />
              </span>

              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#a27a3e]">
                  {isBangla ? 'যাচাইকৃত তথ্য' : 'Verified Information'}
                </p>

                <h2 className="mt-2 text-xl font-black text-[#72552a] sm:text-2xl">
                  {isBangla
                    ? 'রেস্টুরেন্টের তালিকা প্রস্তুত হচ্ছে'
                    : 'Restaurant Listings Are Being Prepared'}
                </h2>

                <p className="mt-3 max-w-3xl text-sm leading-7 text-[#806f50]">
                  {isBangla
                    ? 'এই মুহূর্তে Abar Khabo-তে কোনো যাচাইকৃত রেস্টুরেন্ট রেকর্ড যুক্ত নেই। তাই ভুল বা বানানো রেস্টুরেন্টের নাম, ঠিকানা, রেটিং, দাম কিংবা খোলার সময় দেখানো হচ্ছে না। ডেটাবেস ও যাচাইকরণ ব্যবস্থা তৈরি হলে প্রকৃত রেস্টুরেন্টের তথ্য এখানে দেখানো হবে।'
                    : 'Abar Khabo does not currently have verified restaurant records. We are not displaying invented restaurant names, addresses, ratings, prices or opening hours. Real restaurant information will appear here when the database and verification workflow are ready.'}
                </p>

                <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-[#806f50]">
                  {[
                    isBangla ? 'রেস্টুরেন্টের নাম' : 'Restaurant names',
                    isBangla ? 'ঠিকানা ও শাখা' : 'Addresses & branches',
                    isBangla ? 'মেনু ও দাম' : 'Menus & prices',
                    isBangla ? 'সময় ও প্রাপ্যতা' : 'Hours & availability',
                  ].map(item => (
                    <span
                      key={item}
                      className="rounded-full border border-[#eadfca] bg-white/70 px-3 py-2"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="px-4 pb-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#153c32] px-6 py-8 text-center text-white sm:px-10 sm:py-10">
          <h2 className="text-2xl font-black">
            {isBangla ? 'খাবারের নতুন জায়গা আবিষ্কার করুন' : 'Keep Discovering New Food Places'}
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-white/70">
            {isBangla
              ? 'খাবার, ক্যাটাগরি ও জেলা দিয়ে অনুসন্ধান চালিয়ে যান।'
              : 'Continue exploring by food, category and district.'}
          </p>

          <Link
            href="/search"
            className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#e7b86d] px-6 text-sm font-bold text-[#17392f] transition hover:bg-[#f1cb8e]"
          >
            <Search size={17} />
            {isBangla ? 'খাবার খুঁজুন' : 'Explore Foods'}
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
