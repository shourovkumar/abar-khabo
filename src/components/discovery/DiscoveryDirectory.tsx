import Image from 'next/image';

import { ArrowLeft, ArrowUpRight, Search } from 'lucide-react';

import { Link } from '@/i18n/navigation';

import LanguageSwitcher from '@/components/layout/LanguageSwitcher';

import type { SearchItem } from '@/features/search/search-data';

type DiscoveryDirectoryProps = {
  locale: string;
  title: string;
  description: string;
  eyebrow: string;
  items: SearchItem[];
  itemTypeLabel: string;
  actionLabel: string;
  backHomeLabel: string;
  countLabel: string;
  notice: string;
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

const CATEGORY_VISUALS: Record<string, { icon: string; background: string }> = {
  'biryani-category': {
    icon: '🍛',
    background: 'bg-[#f6ead5]',
  },
  'traditional-food-category': {
    icon: '🥘',
    background: 'bg-[#e7eee5]',
  },
  'street-food-category': {
    icon: '🥙',
    background: 'bg-[#f8e9e5]',
  },
  'fast-food-category': {
    icon: '🍔',
    background: 'bg-[#eaebf7]',
  },
  'dessert-category': {
    icon: '🍰',
    background: 'bg-[#f2eaf2]',
  },
  'seafood-category': {
    icon: '🐟',
    background: 'bg-[#e5eef0]',
  },
};

function getLocalizedName(item: SearchItem, locale: string) {
  return locale === 'bn' ? item.nameBn : item.nameEn;
}

function getLocalizedSubtitle(item: SearchItem, locale: string) {
  return locale === 'bn' ? item.subtitleBn : item.subtitleEn;
}

function DirectoryCard({
  item,
  locale,
  actionLabel,
}: {
  item: SearchItem;
  locale: string;
  actionLabel: string;
}) {
  const name = getLocalizedName(item, locale);
  const subtitle = getLocalizedSubtitle(item, locale);

  const imageSrc = item.type === 'food' ? FOOD_IMAGES[item.id] : undefined;

  const categoryVisual = CATEGORY_VISUALS[item.id];

  const emoji =
    item.type === 'food' ? (FOOD_EMOJIS[item.id] ?? '🍽️') : (categoryVisual?.icon ?? '🍽️');

  const placeholderBackground =
    item.type === 'category' ? categoryVisual?.background : 'bg-[#eff2ec]';

  const destination =
    item.type === 'food' ? `/foods/${item.id}` : `/search?q=${encodeURIComponent(name)}`;

  return (
    <article className="group overflow-hidden rounded-2xl border border-[#e5e9e2] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#d8b16e] hover:shadow-xl hover:shadow-[#19352e]/10">
      <div className="relative aspect-[5/4] overflow-hidden">
        {imageSrc ? (
          <>
            <Image
              src={imageSrc}
              alt={name}
              fill
              sizes="(max-width: 639px) 46vw, (max-width: 1023px) 30vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
          </>
        ) : (
          <div className={`food-visual h-full w-full ${placeholderBackground ?? 'bg-[#eff2ec]'}`}>
            <span className="relative z-10 text-6xl transition-transform duration-300 group-hover:scale-110">
              {emoji}
            </span>
          </div>
        )}
      </div>

      <div className="p-4">
        <span className="inline-flex rounded-full bg-[#f5ead6] px-2.5 py-1 text-[10px] font-semibold text-[#926b32]">
          {item.type === 'food'
            ? locale === 'bn'
              ? 'খাবার'
              : 'Food'
            : locale === 'bn'
              ? 'ক্যাটাগরি'
              : 'Category'}
        </span>

        <h2 className="mt-3 text-base font-bold text-[#19352e] sm:text-lg">{name}</h2>

        <p className="mt-1 text-xs text-[#78877d]">{subtitle}</p>

        <Link
          href={destination}
          className="mt-5 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#eff2ec] px-3 text-sm font-semibold text-[#315b43] transition hover:bg-[#e5ebdf] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a27a3e]"
        >
          {actionLabel}
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}

export default function DiscoveryDirectory({
  locale,
  title,
  description,
  eyebrow,
  items,
  itemTypeLabel,
  actionLabel,
  backHomeLabel,
  countLabel,
  notice,
}: DiscoveryDirectoryProps) {
  return (
    <main className="min-h-screen bg-[#f7f8f5] pb-16">
      <section className="px-4 pb-8 pt-5 sm:px-6 sm:pt-8">
        <div className="hero-surface hero-decoration relative mx-auto max-w-[1200px] overflow-hidden rounded-[28px] px-5 py-9 text-white sm:rounded-[36px] sm:px-10 sm:py-12">
          <div className="relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/"
                className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-white/85 transition hover:text-[#e7b86d]"
              >
                <ArrowLeft size={18} />
                {backHomeLabel}
              </Link>

              <div className="flex items-center gap-2">
                <LanguageSwitcher />

                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#e7b86d]">
                  Abar Khabo
                </span>
              </div>
            </div>

            <div className="mx-auto mt-10 max-w-3xl text-center">
              <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-white/10 text-[#e7b86d]">
                <Search size={24} />
              </div>

              <p className="mt-5 text-xs font-bold uppercase tracking-[0.17em] text-[#e7b86d]">
                {eyebrow}
              </p>

              <h1 className="mt-3 text-balance text-3xl font-bold sm:text-4xl lg:text-5xl">
                {title}
              </h1>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
                {description}
              </p>

              <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white/90">
                {items.length} {countLabel} · {itemTypeLabel}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DIRECTORY CARDS */}
      <section className="section-container py-7">
        {items.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {items.map(item => (
              <DirectoryCard key={item.id} item={item} locale={locale} actionLabel={actionLabel} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-[#d9ded3] bg-white px-5 py-14 text-center">
            <p className="text-sm text-[#78877d]">{notice}</p>
          </div>
        )}
      </section>

      {/* NOTICE */}
      <section className="section-container mt-5">
        <div className="flex items-start gap-3 rounded-2xl bg-[#edf1e9] p-4">
          <Search size={19} className="mt-0.5 shrink-0 text-[#315b43]" />

          <p className="text-xs leading-6 text-[#64766a]">{notice}</p>
        </div>
      </section>
    </main>
  );
}
