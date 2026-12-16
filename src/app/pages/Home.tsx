import { whatsappLink } from '../whatsapp';
import './Home.css';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Trans, useTranslation } from 'react-i18next';
import NextImage, { type ImageLoaderProps } from 'next/image.js';
import { ImageConfigContext } from 'next/dist/shared/lib/image-config-context.shared-runtime.js';
import { imageConfigDefault } from 'next/dist/shared/lib/image-config.js';
import widths from '../../photo-widths.json';
import { mobileHero } from '../mobileHero';
import { VisualShowcase } from '../components/VisualShowcase';
import { SectionHeader, SplitTitle } from '../components/catalogue';


// Node exposes the CommonJS default differently from Vite's browser bundle.
const Image = ('default' in NextImage ? NextImage.default : NextImage) as typeof NextImage;
const imageConfig = { ...imageConfigDefault, ...widths };
const photoLoader = ({ src, width }: ImageLoaderProps) => {
  const format = src.endsWith('/hero-workshop.jpg') ? 'avif' : 'webp';
  return src.replace('/photos/', '/photos/responsive/').replace(/\.jpg$/, `-${width}.${format}`);
};

// The second value is the focal point for object-fit: cover.
const photos = {
  'hero-workshop': ['A man stands among reclaimed teak boards inside an old Javanese house being dismantled.', '0% 45%'],
  'hero-logs': ['Logs stacked outdoors with their round cut ends facing the camera.', '50% 42%'],
  'hero-timber-stack': ['Close view of the grain and saw marks on the ends of stacked timber boards.', '50% 50%'],
  'oldwood-pile': ['Old teak boards, some still painted green, lean against a brick wall.', '70% 65%'],
  'carved-panel': ['Detail of a carved teak panel recovered from a demolished house in Java.', '50% 45%'],
  'process-joinery': ['A mortise joint above a slatted panel on an unfinished teak cabinet.', '45% 50%'],
  'process-sanding': ['Tools on a workbench and sawdust on the floor in the sanding corner.', '50% 48%'],
  'process-unfinished': ['A one-door teak cabinet before finishing.', '50% 50%'],
  'process-warehouse': ['A long aisle between rows of furniture awaiting packing in the Kudus warehouse.', '50% 62%'],
  'loading-kudus': ['The Kudus team loads wrapped furniture into a shipping container inside the warehouse.', '50% 52%'],
  arrival: ['A shipping container being unloaded beside a road under a blue sky abroad.', '50% 64%'],
  'product-sideboard': ['A long teak sideboard with six drawers in the workshop.', '45% 59%'],
  'product-drawers': ['A close view of the teak sideboard with one drawer pulled open.', '70% 66%'],
  'product-cabinet': ['A one-door teak cabinet against a plain beige background.', '50% 50%'],
  'sink-raw': ['A pile of raw river stones before carving.', '50% 52%'],
  'sink-carving': ['A stone craftsman shapes a rectangular sink by hand in Tulungagung.', '48% 54%'],
  'sink-yard': ['Rows of finished natural stone sinks in the stone yard.', '50% 60%'],
} as const;

type PhotoName = keyof typeof photos;

function Photo({ name, sizes }: { name: PhotoName; sizes: string }) {
  const [alt, objectPosition] = photos[name];
  const hero = name === 'hero-workshop';
  const image = (
    <Image
      src={`/photos/${name}.jpg`}
      alt={alt}
      fill
      loader={photoLoader}
      sizes={sizes}
      loading={hero ? 'eager' : 'lazy'}
      fetchPriority={hero ? 'high' : 'low'}
      style={{ objectFit: 'cover', objectPosition, filter: 'none', mixBlendMode: 'normal' }}
    />
  );
  if (!hero) return image;
  return (
    <picture>
      <source type="image/avif" {...mobileHero} />
      {image}
    </picture>
  );
}

const heroPhotos = ['hero-workshop', 'hero-logs', 'hero-timber-stack'] as const;

function HeroPhotos() {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);
  const name = heroPhotos[index];
  const change = (step: number) => setIndex(current => (current + step + heroPhotos.length) % heroPhotos.length);
  const control = 'absolute bottom-2 grid size-11 place-items-center rounded-[4px] border border-camel bg-forest/90 text-cream hover:bg-forest focus-visible:outline-2';

  return (
    <figure className="max-lg:order-first">
      <div className="arch hero-frame relative" aria-live="polite">
        <Photo name={name} sizes="(min-width: 1280px) 556px, (min-width: 1024px) calc(50vw - 68px), (orientation: landscape) and (max-height: 540px) 38vw, (min-width: 640px) calc(100vw - 80px), calc(100vw - 32px)" />
        <button type="button" className={`${control} right-[60px] lg:right-auto lg:left-2`} onClick={() => change(-1)} aria-label={t('home.hero.previous')}>
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <button type="button" className={`${control} right-2`} onClick={() => change(1)} aria-label={t('home.hero.next')}>
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>
    </figure>
  );
}

function PhotoRow({ names, layout, sizes, frame = 'aspect-[3/4]' }: {
  names: PhotoName[];
  layout: string;
  sizes: string;
  frame?: string;
}) {
  return (
    <div className={`grid gap-3 md:gap-6 ${layout}`}>
      {names.map(name => (
        <figure key={name}>
          <div className={`relative overflow-hidden ${frame}`}>
            <Photo name={name} sizes={sizes} />
          </div>
        </figure>
      ))}
    </div>
  );
}

const galleryNames: PhotoName[] = [
  'product-sideboard', 'product-drawers', 'product-cabinet', 'carved-panel', 'process-joinery',
];

// Cycle the five photos across seven columns so adjacent tiles vary in both directions.
const galleryItems = Array.from({ length: 7 * 3 }, (_, index) => {
  const name = galleryNames[index % galleryNames.length];
  return {
    image: `/photos/${name}.jpg`,
    title: photos[name][0],
    content: <Photo name={name} sizes="200px" />,
  };
});

const workshopSteps = [
  ['houses', 'oldwood-pile'],
  ['sorting', 'carved-panel'],
  ['joinery', 'process-joinery'],
  ['sanding', 'process-sanding'],
  ['unfinished', 'process-unfinished'],
  ['loading', 'loading-kudus'],
  ['arrival', 'arrival'],
] as const;

function WorkshopProcess() {
  const { t } = useTranslation();
  return (
    <section id="how-we-work" aria-labelledby="process-heading"
      className="scroll-mt-[73px] md:scroll-mt-[85px] bg-espresso text-cream py-section-gap-mobile md:py-section-gap-desktop">
      <div className="mx-auto max-w-4xl px-6 text-center mb-9 lg:mb-12">
        <h2 id="process-heading" className="text-balance text-[32px] md:text-[44px] leading-tight">
          <SplitTitle text={t('home.process.heading')} />
        </h2>
        <span className="gold-rule mx-auto mt-6" aria-hidden="true" />
      </div>
      <ol aria-labelledby="process-heading" tabIndex={0}
        className="mx-auto max-w-[1680px] grid grid-flow-col auto-cols-[min(72vw,275px)] gap-5 px-6 pb-4 overflow-x-auto snap-x snap-mandatory scroll-px-6 lg:grid-cols-7 lg:gap-3 xl:gap-5 xl:px-10 lg:overflow-visible lg:pb-0">
        {workshopSteps.map(([key, photo], index) => (
          <li key={key} className="min-w-0 snap-start">
            <div className="relative aspect-[3/4]">
              <Photo name={photo} sizes="(min-width: 1680px) 212px, (min-width: 1024px) 13vw, (min-width: 382px) 275px, 72vw" />
            </div>
            <span className="block mt-6 mb-3 text-camel text-[40px] font-light leading-none" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="text-[20px]"><SplitTitle text={t(`home.process.${key}.title`)} /></h3>
            <p className="mt-3 text-[15px] text-cream/85">
              {t(`home.process.${key}.caption`)}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

const productGroups = [
  ['sideboards', 'product-sideboard'],
  ['cabinets', 'product-cabinet'],
  ['sinks', 'sink-yard'],
] as const;

function WhatWeMake() {
  const { t } = useTranslation();
  return (
    <section className="bg-cream py-section-gap-mobile md:py-section-gap-desktop">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">
        <SectionHeader title={t('home.collection.title')} className="mb-12" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-y-12 gap-x-6 xl:gap-x-10">
          {productGroups.map(([key, photo]) => (
            <article key={key} className="w-full max-w-sm mx-auto">
              <div className="relative aspect-[3/4]">
                <Photo name={photo} sizes="(min-width: 1280px) 373px, (min-width: 1024px) 30vw, (min-width: 432px) 384px, calc(100vw - 48px)" />
              </div>
              <h3 className="mt-6 mb-3 text-[24px]"><SplitTitle text={t(`home.collection.${key}.title`)} /></h3>
              <p className="text-muted text-[15px]">{t(`home.collection.${key}.description`)}</p>
            </article>
          ))}
        </div>
        <p className="mt-12 text-balance text-base text-muted">{t('home.collection.note')}</p>
      </div>
    </section>
  );
}

export function Home() {
  const { t } = useTranslation();

  const orderingSteps = t('home.ordering.steps', { returnObjects: true }) as string[];
  return (
    <ImageConfigContext.Provider value={imageConfig}>
      <section className="frame-inset bg-forest text-cream max-lg:after:hidden">
        <div className="workshop-hero mx-auto grid max-w-7xl px-4 pt-3 sm:px-10 lg:grid-cols-2 lg:items-center lg:gap-14 lg:py-16 xl:px-14">
          <div className="hero-copy pt-4 pb-8 lg:py-8">
            <h1 className="text-[clamp(25px,8vw,46px)] lg:text-[clamp(44px,4.2vw,68px)] leading-[1.05] tracking-[-0.025em] text-balance mb-3 lg:mb-6">
              <SplitTitle text={t('home.hero.title')} />
            </h1>
            <span className="gold-rule mb-3 lg:my-7" aria-hidden="true" />
            <p className="text-cream/90 text-[15px] sm:text-[17px] leading-snug max-w-lg mb-5 lg:mb-8">{t('home.hero.desc')}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 max-sm:flex-col">
              <a {...whatsappLink}
                className="btn btn-light max-sm:w-full max-sm:px-2">
                {t('home.hero.chat')}
              </a>
              <a href="#how-we-work" className="btn btn-outline-light max-sm:w-full">
                {t('home.hero.process')}
              </a>
            </div>
          </div>

          <HeroPhotos />
        </div>
      </section>

      <VisualShowcase
        description={t('home.galleryDescription')}
        items={galleryItems}
        reducedFallback={
          <PhotoRow names={galleryNames} layout="max-w-7xl mx-auto px-6 grid-cols-2 md:grid-cols-5"
            sizes="(min-width: 1280px) 227px, (min-width: 768px) calc(20vw - 29px), calc(50vw - 30px)"
            frame="aspect-[3/4] rounded-lg" />
        }
      />

      <WorkshopProcess />
      <WhatWeMake />

      <section aria-labelledby="ordering-heading" className="bg-beige px-6 py-16 md:py-20">
        <div className="max-w-2xl mx-auto">
          <h2 id="ordering-heading" className="text-[32px] md:text-[44px] leading-tight">
            <SplitTitle text={t('home.ordering.title')} />
          </h2>
          <span className="gold-rule mt-6 mb-8" aria-hidden="true" />
          <ol className="list-decimal pl-6 space-y-3 text-base md:text-lg">
            {orderingSteps.map(step => <li key={step} className="pl-2">{step}</li>)}
          </ol>
          <p className="mt-6 text-sm">{t('home.ordering.note')}</p>
        </div>
      </section>

      <section className="bg-cream py-section-gap-mobile md:py-section-gap-desktop">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-[3fr_2fr] gap-10 lg:gap-16 items-center">
          <PhotoRow names={['sink-raw', 'sink-carving']} layout="grid-cols-2" frame="aspect-[2/3]"
            sizes="(min-width: 1280px) 329px, (min-width: 1024px) calc(30vw - 55px), (min-width: 768px) calc(50vw - 36px), calc(50vw - 30px)" />
          <SectionHeader title={t('home.sinks.title')} desc={t('home.sinks.description')} />
        </div>
      </section>

      <section aria-labelledby="closing-heading" className="frame-inset bg-forest text-cream grid lg:grid-cols-2 items-center px-10 py-section-gap-mobile md:py-section-gap-desktop lg:px-[max(3.5rem,calc(50vw-560px))] gap-12 lg:gap-20">
        <figure className="mx-auto w-full max-w-xl">
          <div className="arch relative aspect-[4/5]">
            <Photo name="process-warehouse" sizes="(min-width: 1280px) 576px, (min-width: 1024px) calc(50vw - 80px), (min-width: 624px) 576px, calc(100vw - 48px)" />
          </div>
        </figure>
        <div className="self-center">
          <div className="max-w-lg">
            <h2 id="closing-heading" className="text-[32px] md:text-[44px] leading-[1.1] text-balance">
              <SplitTitle text={t('home.cta.title')} />
            </h2>
            <span className="gold-rule mt-6 mb-8" aria-hidden="true" />
            <p className="mb-8 text-cream/90">{t('home.cta.description')}</p>
            <a {...whatsappLink}
              className="btn btn-light">
              {t('home.cta.button')}
            </a>
            <p className="mt-5 text-base leading-relaxed">
              <Trans i18nKey="home.cta.contact" components={{
                email: <a href="mailto:Yusavitocompanies@gmail.com" className="underline underline-offset-4 hover:text-camel" />,
                instagram: <a href="https://www.instagram.com/homepandawa/" target="_blank" rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-camel" />,
              }} />
            </p>
          </div>
        </div>
      </section>
    </ImageConfigContext.Provider>
  );
}
