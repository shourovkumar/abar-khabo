import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';

import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Compass,
  Heart,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Store,
  Utensils,
} from 'lucide-react';

import FoodCard from '@/components/food/FoodCard';
import LanguageSwitcher from '@/components/layout/LanguageSwitcher';
import FoodSearch from '@/features/search/FoodSearch';

const categories = [
  { key: 'biryani', icon: '🍛', className: 'bg-[#f6ead5]' },
  { key: 'traditional', icon: '🥘', className: 'bg-[#e7eee5]' },
  { key: 'street', icon: '🥙', className: 'bg-[#f8e9e5]' },
  { key: 'fast', icon: '🍔', className: 'bg-[#eaebf7]' },
  { key: 'dessert', icon: '🍰', className: 'bg-[#f2eaf2]' },
  { key: 'seafood', icon: '🐟', className: 'bg-[#e5eef0]' },
] as const;

const foods = [
  { key: 'kacchi', imageSrc: '/images/foods/kacchi-biryani.jpg' },
  { key: 'fuchka', imageSrc: '/images/foods/fuchka.jpg' },
  { key: 'kalaBhuna', imageSrc: '/images/foods/kala-bhuna.jpg' },
  { key: 'roshmalai', imageSrc: '/images/foods/roshmalai.jpg' },
  { key: 'tehari', imageSrc: '/images/foods/tehari.jpg' },
  { key: 'hilsa', imageSrc: '/images/foods/ilish.jpg' },
] as const;

const divisions = [
  { key: 'dhaka', icon: '🏙️' },
  { key: 'chattogram', icon: '⛰️' },
  { key: 'barishal', icon: '🌊' },
  { key: 'khulna', icon: '🌿' },
  { key: 'rajshahi', icon: '🥭' },
  { key: 'sylhet', icon: '🍃' },
  { key: 'rangpur', icon: '🌾' },
  { key: 'mymensingh', icon: '🌳' },
] as const;

function BrandLogo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Abar Khabo Home">
      <span className="grid size-11 place-items-center rounded-2xl bg-[#153c32] text-[#e7b86d]">
        <Utensils size={23} strokeWidth={2.2} />
      </span>

      <span className="flex flex-col leading-tight">
        <span className="text-xl font-bold tracking-tight text-[#153c32]">আবার খাবো</span>

        <span className="text-[11px] font-semibold tracking-[0.15em] text-[#a27a3e]">
          ABAR KHABO
        </span>
      </span>
    </Link>
  );
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mb-7 flex flex-col gap-2">
      <span className="text-xs font-bold uppercase tracking-[0.17em] text-[#a27a3e]">
        {eyebrow}
      </span>

      <h2 className="text-balance text-2xl font-bold tracking-tight text-[#19352e] sm:text-3xl">
        {title}
      </h2>

      <p className="max-w-2xl text-sm leading-7 text-[#68776e]">{subtitle}</p>
    </div>
  );
}

export default function HomePage() {
  const t = useTranslations();

  return (
    <div className="min-h-screen overflow-x-hidden pb-20 md:pb-0">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-[#e5e9e2] bg-[#f7f8f5]/95 backdrop-blur-xl">
        <div className="section-container flex h-[76px] items-center justify-between gap-3">
          <BrandLogo />

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
            <Link
              href="/categories"
              className="text-sm font-semibold text-[#53665c] transition hover:text-[#a27a3e]"
            >
              {t('Navigation.explore')}
            </Link>

            <Link
              href="/foods"
              className="text-sm font-semibold text-[#53665c] transition hover:text-[#a27a3e]"
            >
              {t('Navigation.foods')}
            </Link>

            <Link
              href="/restaurants"
              className="text-sm font-semibold text-[#53665c] transition hover:text-[#a27a3e]"
            >
              {t('Navigation.restaurants')}
            </Link>

            <Link
              href="#districts"
              className="text-sm font-semibold text-[#53665c] transition hover:text-[#a27a3e]"
            >
              {t('Navigation.districts')}
            </Link>

            <Link
              href="#nearby"
              className="text-sm font-semibold text-[#53665c] transition hover:text-[#a27a3e]"
            >
              {t('Navigation.nearby')}
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />

            <Link
              href="/foods"
              className="hidden min-h-10 items-center gap-2 rounded-full bg-[#153c32] px-5 text-sm font-semibold text-white transition hover:bg-[#245344] sm:inline-flex"
            >
              {t('Home.exploreFoods')}
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="px-4 pb-12 pt-5 sm:px-6 sm:pt-8">
          <div className="hero-surface hero-decoration relative mx-auto max-w-[1440px] overflow-hidden rounded-[28px] px-5 py-16 text-white sm:rounded-[36px] sm:px-12 sm:py-24 lg:px-20">
            <div className="pointer-events-none absolute -right-24 -top-32 size-[420px] rounded-full border border-white/10" />

            <div className="pointer-events-none absolute -right-8 -top-16 size-[300px] rounded-full border border-white/10" />

            <div className="pointer-events-none absolute -bottom-40 -left-24 size-[350px] rounded-full border border-white/10" />

            <div className="relative z-10 mx-auto max-w-4xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-[#f1d6a6] backdrop-blur">
                <Sparkles size={15} />
                {t('Home.heroEyebrow')}
              </div>

              <h1 className="text-balance text-4xl font-bold leading-[1.25] tracking-tight sm:text-5xl lg:text-7xl">
                {t('Home.heroTitleLine1')}
                <br />
                <span className="text-[#e7b86d]">{t('Home.heroTitleLine2')}</span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
                {t('Home.heroDescription')}
              </p>

              <FoodSearch />

              <div className="mt-12 flex flex-wrap justify-center gap-8 sm:gap-14">
                <div>
                  <p className="text-2xl font-bold text-[#e7b86d]">৬৪</p>
                  <p className="mt-1 text-xs text-white/70">{t('Home.districtStat')}</p>
                </div>

                <div>
                  <p className="text-2xl font-bold text-[#e7b86d]">২</p>
                  <p className="mt-1 text-xs text-white/70">{t('Home.languageStat')}</p>
                </div>

                <div>
                  <p className="text-2xl font-bold text-[#e7b86d]">Free</p>
                  <p className="mt-1 text-xs text-white/70">{t('Home.freeStat')}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section id="categories" className="section-container py-12 sm:py-16">
          <SectionHeading
            eyebrow={t('Home.categoriesEyebrow')}
            title={t('Home.categoriesTitle')}
            subtitle={t('Home.categoriesDescription')}
          />

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map(category => {
              const categoryName = t(`Categories.${category.key}`);

              return (
                <Link
                  key={category.key}
                  href={`/search?q=${encodeURIComponent(categoryName)}`}
                  aria-label={`${categoryName} ${t('Navigation.explore')}`}
                  className={`category-card group flex min-h-[165px] flex-col justify-between rounded-2xl border border-transparent p-4 sm:p-5 ${category.className}`}
                >
                  <span className="text-4xl transition duration-200 group-hover:scale-110">
                    {category.icon}
                  </span>

                  <div>
                    <h3 className="font-bold text-[#19352e]">{categoryName}</h3>
                    <p className="mt-1 text-[11px] text-[#68776e]">
                      {t(`Categories.${category.key}Subtitle`)}
                    </p>
                  </div>

                  <span className="mt-3 flex justify-end text-[#46604f]">
                    <ArrowUpRight size={17} />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mt-7 flex justify-center">
            <Link
              href="/categories"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#dce5d9] bg-white px-6 text-sm font-bold text-[#315b43] transition hover:border-[#d8b16e] hover:bg-[#f8f7f2]"
            >
              {t('Navigation.explore')}
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        {/* POPULAR FOODS */}
        <section id="foods" className="bg-white py-14 sm:py-20">
          <div className="section-container">
            <SectionHeading
              eyebrow={t('Home.foodsEyebrow')}
              title={t('Home.foodsTitle')}
              subtitle={t('Home.foodsDescription')}
            />

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
              {foods.map(food => {
                const foodName = t(`Foods.${food.key}`);

                return (
                  <Link
                    key={food.key}
                    href={`/search?q=${encodeURIComponent(foodName)}`}
                    aria-label={`${foodName} ${t('Navigation.explore')}`}
                    className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e7b86d]"
                  >
                    <FoodCard
                      name={foodName}
                      category={t(`Foods.${food.key}Category`)}
                      imageSrc={food.imageSrc}
                      imageAlt={foodName}
                    />
                  </Link>
                );
              })}
            </div>

            <p className="mt-5 text-center text-xs leading-6 text-[#89948c]">
              {t('Home.foodDataNote')}
            </p>

            <div className="mt-7 flex justify-center">
              <Link
                href="/foods"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#153c32] px-6 text-sm font-bold text-white transition hover:bg-[#245344]"
              >
                {t('Navigation.foods')}
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* DIVISIONS */}
        <section id="districts" className="section-container py-14 sm:py-20">
          <SectionHeading
            eyebrow={t('Home.districtEyebrow')}
            title={t('Home.districtTitle')}
            subtitle={t('Home.districtDescription')}
          />

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {divisions.map(division => {
              const divisionName = t(`Divisions.${division.key}`);

              return (
                <Link
                  key={division.key}
                  href="/districts"
                  className="group flex items-center gap-3 rounded-2xl border border-[#e5e9e2] bg-white p-4 transition hover:-translate-y-1 hover:border-[#d8b16e] hover:shadow-lg hover:shadow-[#19352e]/5"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#eff2ec] text-2xl">
                    {division.icon}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-[#19352e]">{divisionName}</h3>
                    <p className="text-xs text-[#859087]">{t('Home.divisionSuffix')}</p>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="shrink-0 text-[#a27a3e] transition group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </Link>
              );
            })}
          </div>
        </section>

        {/* NEARBY DISCOVERY */}
        <section id="nearby" className="px-4 py-8 sm:px-6">
          <div className="section-container hero-surface overflow-hidden rounded-[28px] px-6 py-12 text-white sm:px-12 sm:py-16">
            <div className="grid items-center gap-8 md:grid-cols-2">
              <div className="relative z-10">
                <div className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-[#e7b86d]">
                  <MapPin size={18} />
                  {t('Home.nearbyEyebrow')}
                </div>

                <h2 className="text-balance text-3xl font-bold leading-tight sm:text-4xl">
                  {t('Home.nearbyTitle')}
                </h2>

                <p className="mt-5 max-w-lg text-sm leading-7 text-white/75">
                  {t('Home.nearbyDescription')}
                </p>

                <Link
                  href="/districts"
                  className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#e7b86d] px-6 text-sm font-bold text-[#17392f] transition hover:bg-[#f1cb8e]"
                >
                  {t('Home.exploreLocations')}
                  <ArrowRight size={17} />
                </Link>
              </div>

              <div className="relative mx-auto grid aspect-square w-full max-w-[330px] place-items-center rounded-full border border-white/15 bg-white/5">
                <div className="grid size-[76%] place-items-center rounded-full border border-white/15 bg-white/5">
                  <div className="flex size-28 flex-col items-center justify-center rounded-3xl bg-[#e7b86d] text-[#17392f] shadow-2xl">
                    <MapPin size={36} />
                    <span className="mt-1 text-xs font-bold">{t('Navigation.nearby')}</span>
                  </div>
                </div>

                <span className="absolute left-[16%] top-[21%] rounded-full bg-white p-3 text-[#a27a3e] shadow-lg">
                  <Utensils size={20} />
                </span>

                <span className="absolute right-[12%] top-[32%] rounded-full bg-white p-3 text-[#a27a3e] shadow-lg">
                  <Heart size={20} />
                </span>

                <span className="absolute bottom-[18%] left-[24%] rounded-full bg-white p-3 text-[#a27a3e] shadow-lg">
                  <Compass size={20} />
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* WHY ABAR KHABO */}
        <section id="how-it-works" className="section-container py-16 sm:py-20">
          <SectionHeading
            eyebrow={t('Home.whyEyebrow')}
            title={t('Home.whyTitle')}
            subtitle={t('Home.whyDescription')}
          />

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-[#e5e9e2] bg-white p-6">
              <span className="grid size-12 place-items-center rounded-xl bg-[#e6efe6] text-[#245a3e]">
                <Search size={23} />
              </span>

              <h3 className="mt-5 text-lg font-bold">{t('Home.easyTitle')}</h3>
              <p className="mt-2 text-sm leading-7 text-[#68776e]">{t('Home.easyDescription')}</p>
            </div>

            <div className="rounded-2xl border border-[#e5e9e2] bg-white p-6">
              <span className="grid size-12 place-items-center rounded-xl bg-[#f8ead4] text-[#9a6a23]">
                <ShieldCheck size={23} />
              </span>

              <h3 className="mt-5 text-lg font-bold">{t('Home.trustTitle')}</h3>
              <p className="mt-2 text-sm leading-7 text-[#68776e]">{t('Home.trustDescription')}</p>
            </div>

            <div className="rounded-2xl border border-[#e5e9e2] bg-white p-6">
              <span className="grid size-12 place-items-center rounded-xl bg-[#f4e8f2] text-[#8b5081]">
                <BadgeCheck size={23} />
              </span>

              <h3 className="mt-5 text-lg font-bold">{t('Home.communityTitle')}</h3>
              <p className="mt-2 text-sm leading-7 text-[#68776e]">
                {t('Home.communityDescription')}
              </p>
            </div>
          </div>
        </section>

        {/* BUSINESS */}
        <section className="section-container pb-16">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#e5e9e2] bg-[#eff2ec] p-7 sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#a27a3e]">
                {t('Home.businessEyebrow')}
              </p>

              <h2 className="mt-2 text-2xl font-bold text-[#19352e]">{t('Home.businessTitle')}</h2>

              <p className="mt-2 max-w-xl text-sm leading-7 text-[#68776e]">
                {t('Home.businessDescription')}
              </p>
            </div>

            <Link
              href="#how-it-works"
              className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-[#153c32] px-6 text-sm font-bold text-white transition hover:bg-[#245344]"
            >
              {t('Home.businessButton')}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#153c32] px-4 pb-8 pt-12 text-white">
        <div className="section-container">
          <div className="grid gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
            <div>
              <BrandLogo />

              <p className="mt-5 max-w-sm text-sm leading-7 text-white/70">
                {t('Footer.description')}
              </p>
            </div>

            <div>
              <h3 className="font-bold text-[#e7b86d]">{t('Footer.explore')}</h3>

              <div className="mt-4 flex flex-col gap-3 text-sm text-white/75">
                <Link href="/categories" className="hover:text-white">
                  {t('Navigation.explore')}
                </Link>

                <Link href="/foods" className="hover:text-white">
                  {t('Navigation.foods')}
                </Link>

                <Link href="/restaurants" className="hover:text-white">
                  {t('Navigation.restaurants')}
                </Link>

                <Link href="#districts" className="hover:text-white">
                  {t('Navigation.districts')}
                </Link>

                <Link href="#nearby" className="hover:text-white">
                  {t('Navigation.nearby')}
                </Link>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-[#e7b86d]">{t('Footer.platform')}</h3>

              <div className="mt-4 flex flex-col gap-3 text-sm text-white/75">
                <Link href="#how-it-works" className="hover:text-white">
                  {t('Footer.about')}
                </Link>

                <Link href="/foods" className="hover:text-white">
                  {t('Footer.foodLovers')}
                </Link>

                <Link href="#how-it-works" className="hover:text-white">
                  {t('Footer.business')}
                </Link>

                <Link href="/image-credits" className="hover:text-white">
                  {t('Footer.imageCredits')}
                </Link>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row">
            <p>© 2026 Abar Khabo. {t('Footer.copyright')}</p>
            <p>{t('Footer.tagline')}</p>
          </div>
        </div>
      </footer>

      {/* MOBILE BOTTOM NAVIGATION */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-[#e5e9e2] bg-white/95 px-2 pb-[max(8px,env(safe-area-inset-bottom))] pt-2 backdrop-blur-xl md:hidden"
      >
        <div className="mx-auto grid max-w-lg grid-cols-5">
          <Link href="/" className="flex flex-col items-center gap-1 py-2 text-[#1c6548]">
            <Utensils size={21} />
            <span className="text-[10px] font-bold">{t('Navigation.home')}</span>
          </Link>

          <Link href="/categories" className="flex flex-col items-center gap-1 py-2 text-[#78877d]">
            <Compass size={21} />
            <span className="text-[10px] font-semibold">{t('Navigation.explore')}</span>
          </Link>

          <Link
            href="/restaurants"
            className="flex flex-col items-center gap-1 py-2 text-[#78877d]"
          >
            <Store size={21} />
            <span className="text-[10px] font-semibold">{t('Navigation.restaurants')}</span>
          </Link>

          <Link href="#nearby" className="flex flex-col items-center gap-1 py-2 text-[#78877d]">
            <MapPin size={21} />
            <span className="text-[10px] font-semibold">{t('Navigation.nearby')}</span>
          </Link>

          <Link href="/foods" className="flex flex-col items-center gap-1 py-2 text-[#78877d]">
            <Heart size={21} />
            <span className="text-[10px] font-semibold">{t('Navigation.foods')}</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
