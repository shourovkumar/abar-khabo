import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import Image from 'next/image';

import { ArrowLeft, ExternalLink, ShieldCheck, Utensils } from 'lucide-react';

import { Link } from '@/i18n/navigation';

type PageProps = {
  params: Promise<{
    locale: string;
  }>;
};

const imageCredits = [
  {
    key: 'kacchi',
    imageSrc: '/images/foods/kacchi-biryani.jpg',
    originalTitle: 'Kacchi Biryani.jpg',
    author: 'ANKAN',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kacchi_Biryani.jpg',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  {
    key: 'fuchka',
    imageSrc: '/images/foods/fuchka.jpg',
    originalTitle: 'Fuchka by Mahbub Hasan.JPG',
    author: 'Mahbub Hasan',
    license: 'CC BY 2.5',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Fuchka_by_Mahbub_Hasan.JPG',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.5/',
  },
  {
    key: 'kalaBhuna',
    imageSrc: '/images/foods/kala-bhuna.jpg',
    originalTitle: 'Kala bhuna 1.jpg',
    author: 'Dolon Prova',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kala_bhuna_1.jpg',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  {
    key: 'roshmalai',
    imageSrc: '/images/foods/roshmalai.jpg',
    originalTitle: 'Ras malai.jpg',
    author: 'Darakshanehaluddin',
    license: 'CC0 1.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ras_malai.jpg',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  {
    key: 'tehari',
    imageSrc: '/images/foods/tehari.jpg',
    originalTitle: 'Tehari.jpg',
    author: 'Ferdous',
    license: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tehari.jpg',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  {
    key: 'hilsa',
    imageSrc: '/images/foods/ilish.jpg',
    originalTitle: 'Smoked Hilsa cooked with Mustard seeds.jpg',
    author: 'Mohammed Tawsif Salam',
    license: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Smoked_Hilsa_cooked_with_Mustard_seeds.jpg',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
] as const;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: 'ImageCredits',
  });

  return {
    title: `${t('title')} | Abar Khabo`,
    description: t('description'),
  };
}

export default async function ImageCreditsPage({ params }: PageProps) {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: 'ImageCredits',
  });

  const foods = await getTranslations({
    locale,
    namespace: 'Foods',
  });

  return (
    <div className="min-h-screen bg-[#f7f8f5]">
      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-[#e5e9e2] bg-[#f7f8f5]/95 backdrop-blur-xl">
        <div className="section-container flex min-h-[76px] items-center justify-between gap-4">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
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

          <Link
            href="/"
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#dce4db] bg-white px-4 text-xs font-semibold text-[#355548] transition hover:border-[#d8b16e] hover:bg-[#eff2ec] sm:text-sm"
          >
            <ArrowLeft size={16} />
            {t('backHome')}
          </Link>
        </div>
      </header>

      <main>
        {/* PAGE INTRO */}
        <section className="section-container pb-10 pt-12 sm:pb-14 sm:pt-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#e5e9e2] bg-white px-4 py-2 text-xs font-bold text-[#a27a3e]">
              <ShieldCheck size={15} />
              {t('eyebrow')}
            </div>

            <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight text-[#19352e] sm:text-4xl lg:text-5xl">
              {t('title')}
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#68776e] sm:text-base">
              {t('description')}
            </p>

            <p className="mx-auto mt-3 max-w-2xl text-xs leading-6 text-[#859087] sm:text-sm">
              {t('intro')}
            </p>
          </div>
        </section>

        {/* IMAGE CREDITS */}
        <section className="section-container pb-16 sm:pb-20">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {imageCredits.map(image => (
              <article
                key={image.key}
                className="group overflow-hidden rounded-2xl border border-[#e5e9e2] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#d8b16e] hover:shadow-xl hover:shadow-[#19352e]/10"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#eff2ec]">
                  <Image
                    src={image.imageSrc}
                    alt={foods(image.key)}
                    fill
                    sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 30vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-5">
                  <h2 className="text-lg font-bold text-[#19352e]">{foods(image.key)}</h2>

                  <div className="mt-4 space-y-3 text-sm">
                    <div>
                      <p className="text-xs font-semibold text-[#859087]">{t('author')}</p>

                      <p className="mt-1 font-semibold text-[#355548]">{image.author}</p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-[#859087]">{t('originalFile')}</p>

                      <p className="mt-1 break-all text-xs leading-5 text-[#53665c]">
                        {image.originalTitle}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-[#859087]">{t('license')}</p>

                      <p className="mt-1 inline-flex rounded-lg bg-[#eff2ec] px-3 py-1.5 text-xs font-bold text-[#355548]">
                        {image.license}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3 border-t border-[#edf0ea] pt-4">
                    <a
                      href={image.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#245344] transition hover:text-[#a27a3e]"
                    >
                      {t('viewSource')}
                      <ExternalLink size={13} />
                    </a>

                    <a
                      href={image.licenseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#245344] transition hover:text-[#a27a3e]"
                    >
                      {t('viewLicense')}
                      <ExternalLink size={13} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* USAGE NOTICE */}
        <section className="section-container pb-16 sm:pb-20">
          <div className="rounded-3xl border border-[#e4e9df] bg-[#eff2ec] p-6 sm:p-9">
            <div className="flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-[#a27a3e]">
                <ShieldCheck size={23} />
              </span>

              <div>
                <h2 className="text-lg font-bold text-[#19352e]">{t('modificationsTitle')}</h2>

                <p className="mt-3 text-sm leading-7 text-[#68776e]">{t('modifications')}</p>

                <p className="mt-3 text-xs leading-6 text-[#859087]">{t('licenseNotice')}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#153c32] px-4 py-7 text-center text-xs text-white/65">
        © 2026 Abar Khabo. {t('eyebrow')}
      </footer>
    </div>
  );
}
