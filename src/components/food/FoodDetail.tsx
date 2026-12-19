import Image from 'next/image';

import { ArrowLeft, ArrowUpRight, Info, MapPin, Search, Utensils } from 'lucide-react';

import LanguageSwitcher from '@/components/layout/LanguageSwitcher';
import { SEARCH_ITEMS, type SearchItem } from '@/features/search/search-data';
import { Link } from '@/i18n/navigation';
import type { AppLocale } from '@/i18n/routing';

type FoodDetailProps = {
  locale: AppLocale;
  food: SearchItem;
};

const FOOD_IMAGES: Record<string, string> = {
  'kacchi-biryani': '/images/foods/kacchi-biryani.jpg',
  fuchka: '/images/foods/fuchka.jpg',
  'kala-bhuna': '/images/foods/kala-bhuna.jpg',
  roshmalai: '/images/foods/roshmalai.jpg',
  tehari: '/images/foods/tehari.jpg',
  hilsa: '/images/foods/ilish.jpg',
};

const FOOD_EMOJIS: Record<string, string> = {
  'kacchi-biryani': '🍛',
  biryani: '🍚',
  fuchka: '🥙',
  chotpoti: '🥣',
  'kala-bhuna': '🥘',
  roshmalai: '🍮',
  tehari: '🍛',
  hilsa: '🐟',
  mezbani: '🍖',
  burger: '🍔',
  pizza: '🍕',
};

const FOOD_CATEGORIES = SEARCH_ITEMS.filter(item => item.type === 'category');

export default function FoodDetail({ locale, food }: FoodDetailProps) {
  const isBangla = locale === 'bn';

  const foodName = isBangla ? food.nameBn : food.nameEn;

  const foodCategory = FOOD_CATEGORIES.find(category => category.nameEn === food.subtitleEn);

  const categoryName = foodCategory
    ? isBangla
      ? foodCategory.nameBn
      : foodCategory.nameEn
    : isBangla
      ? food.subtitleBn
      : food.subtitleEn;

  const imageSrc = FOOD_IMAGES[food.id];
  const emoji = FOOD_EMOJIS[food.id] ?? '🍽️';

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

      {/* FOOD HERO */}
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

            <Link href="/foods" className="transition hover:text-[#153c32]">
              {isBangla ? 'জনপ্রিয় খাবার' : 'Popular Foods'}
            </Link>

            <span>/</span>

            <span className="font-bold text-[#153c32]">{foodName}</span>
          </nav>

          <div className="grid overflow-hidden rounded-[2rem] border border-[#e5ebe3] bg-white shadow-sm lg:grid-cols-2">
            {/* FOOD IMAGE */}
            <div className="relative aspect-[5/4] min-h-64 overflow-hidden bg-[#edf3ed] lg:aspect-auto lg:min-h-[430px]">
              {imageSrc ? (
                <Image
                  src={imageSrc}
                  alt={foodName}
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover"
                />
              ) : (
                <div className="food-visual h-full min-h-64 w-full bg-[#edf3ed]">
                  <span className="relative z-10 text-8xl">{emoji}</span>
                </div>
              )}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
            </div>

            {/* FOOD INFORMATION */}
            <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#f5ead6] px-3 py-1.5 text-xs font-bold text-[#926b32]">
                <Utensils size={13} />
                {isBangla ? 'খাবার' : 'Food'}
              </span>

              <h1 className="mt-5 text-3xl font-black leading-tight tracking-tight text-[#153c32] sm:text-4xl lg:text-5xl">
                {foodName}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#edf3ed] px-3 py-1.5 text-xs font-semibold text-[#315b43]">
                  {categoryName}
                </span>
              </div>

              <p className="mt-6 text-sm leading-8 text-[#718077]">
                {isBangla
                  ? `${foodName} সম্পর্কে আরও জানুন, খাবারের ক্যাটাগরি আবিষ্কার করুন এবং আপনার পছন্দের খাবার খুঁজতে অনুসন্ধান শুরু করুন।`
                  : `Explore ${foodName}, discover its food category and start searching for places and information related to this food.`}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`/search?q=${encodeURIComponent(foodName)}`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#153c32] px-6 text-sm font-bold text-white transition hover:bg-[#245344]"
                >
                  <Search size={17} />
                  {isBangla ? 'এই খাবার খুঁজুন' : 'Search This Food'}
                </Link>

                <Link
                  href="/foods"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#dce5d9] bg-white px-6 text-sm font-bold text-[#315b43] transition hover:bg-[#f5f7f2]"
                >
                  <ArrowLeft size={16} />
                  {isBangla ? 'সব খাবার' : 'All Foods'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY DISCOVERY */}
      <section className="px-4 pb-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-3xl border border-[#e5ebe3] bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-2xl bg-[#edf3ed] text-[#315b43]">
                <Utensils size={20} />
              </span>

              <div>
                <p className="text-xs font-semibold text-[#89958c]">
                  {isBangla ? 'খাবারের ক্যাটাগরি' : 'Food Category'}
                </p>

                <h2 className="mt-1 text-lg font-black text-[#153c32]">{categoryName}</h2>
              </div>
            </div>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#718077]">
              {isBangla
                ? `${categoryName} ক্যাটাগরির আরও খাবার আবিষ্কার করতে পারো।`
                : `Discover more foods listed under ${categoryName}.`}
            </p>

            <Link
              href={`/search?q=${encodeURIComponent(categoryName)}`}
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#eff2ec] px-5 text-sm font-bold text-[#315b43] transition hover:bg-[#e5ebdf]"
            >
              {isBangla ? 'এই ক্যাটাগরি দেখুন' : 'Explore This Category'}
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* DATA STATUS */}
      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-start gap-4 rounded-2xl border border-[#eadfca] bg-[#fffaf0] p-5 sm:p-6">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#f5ead5] text-[#9a6a23]">
              <Info size={20} />
            </span>

            <div>
              <h2 className="font-bold text-[#72552a]">
                {isBangla
                  ? 'খাবারের বিস্তারিত তথ্য যুক্ত হচ্ছে'
                  : 'More Food Information Is Coming'}
              </h2>

              <p className="mt-2 text-sm leading-7 text-[#806f50]">
                {isBangla
                  ? 'এই মুহূর্তে খাবারের নাম, ক্যাটাগরি এবং অনুসন্ধানের সুবিধা রয়েছে। বিস্তারিত বিবরণ, যাচাইকৃত রেস্টুরেন্ট, দাম, ছবি ও রিভিউয়ের তথ্য পর্যায়ক্রমে যুক্ত হবে।'
                  : 'This page currently includes the food name, category and search options. Detailed descriptions, verified restaurants, prices, photos and reviews will be added progressively.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LOCATION DISCOVERY */}
      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#153c32] px-6 py-9 text-white sm:px-10">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-[#e7b86d]">
                <MapPin size={17} />
                {isBangla ? 'জেলা অনুযায়ী আবিষ্কার' : 'Explore by Location'}
              </div>

              <h2 className="mt-3 text-2xl font-black">
                {isBangla ? 'কোন জেলায় এই খাবার খুঁজছেন?' : 'Which District Are You Exploring?'}
              </h2>

              <p className="mt-2 text-sm leading-7 text-white/70">
                {isBangla
                  ? 'বাংলাদেশের ৬৪টি জেলার তালিকা থেকে নিজের জেলা বেছে নাও।'
                  : 'Choose a district from the list of 64 districts in Bangladesh.'}
              </p>
            </div>

            <Link
              href="/districts"
              className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-[#e7b86d] px-6 text-sm font-bold text-[#17392f] transition hover:bg-[#f1cb8e]"
            >
              {isBangla ? 'জেলা দেখুন' : 'Explore Districts'}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
