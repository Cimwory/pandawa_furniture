import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import heroBg from '../assets/2874e70677e9347f1c498bc483444526782683b2.png';
import floresTableImg from '../assets/flores_dining_table.jpg';
import teakVanityImg from '../assets/teak_stone_vanity.jpg';
import cabinetStorageImg from '../assets/cabinet_storage_new.jpg';
import baliCoffeeTableImg from '../assets/bali_coffee_table.jpg';
import dressoirSetImg from '../assets/dressoir_set_new.jpg';
import sumatraCredenzaImg from '../assets/sumatra_media_credenza.png';
import { VisualShowcase } from '../components/VisualShowcase';
import { ExpressiveCard } from '../components/animejs/ExpressiveCard';
import { Reveal, SectionHeader, SplitTitle } from '../components/catalogue';

const COUNTRY_CODES = ['us', 'es', 'uk', 'be', 'nl', 'tw', 'mu', 'in'] as const;

export function Home() {
  const { t, i18n } = useTranslation();
  const [visibleItems, setVisibleItems] = useState(3);
  const isId = (i18n.resolvedLanguage || i18n.language)?.startsWith('id');

  const collections = [
    {
      id: 'flores',
      title: isId ? "Set Meja Makan" : "Dining Set",
      subtitle: isId ? "Meja Makan Kayu Jati Solid Pilihan" : "Solid Reclaimed Teak Dining Table",
      image: floresTableImg,
    },
    {
      id: 'mandeling',
      title: isId ? "Koleksi Batu Sungai" : "River Stone Collection",
      subtitle: isId ? "Wastafel Batu Sungai Alami Berpadu Kayu Jati" : "Solid River Stone Washbasin & Handcrafted Vanity",
      image: teakVanityImg,
    },
    {
      id: 'kudus',
      title: isId ? "Koleksi Penyimpanan" : "Storage Collection",
      subtitle: isId ? "Lemari Rak & Penyimpanan Kayu Jati Solid" : "Solid Teak Bookshelf & Storage Cabinet",
      image: cabinetStorageImg,
    },
    {
      id: 'bali',
      title: isId ? "Set Meja Kopi" : "Coffee Table Set",
      subtitle: isId ? "Meja Kopi Kayu Jati dengan Laci Penyimpanan" : "Solid Teak Coffee Table with Storage Drawers",
      image: baliCoffeeTableImg,
    },
    {
      id: 'aceh',
      title: isId ? "Set Bufet & Dressoir" : "Sideboard Set",
      subtitle: isId ? "Bufet Bilah Kayu Jati dengan Laci Fungsional" : "Solid Teak Louvre Sideboard",
      image: dressoirSetImg,
    },
    {
      id: 'sumatra',
      title: isId ? "Set Ruang Keluarga" : "Living Room Set",
      subtitle: isId ? "Kredensa TV Kayu Jati 4 Laci & Rak Terbuka" : "Solid Teak Media TV Console with 4 Drawers",
      image: sumatraCredenzaImg,
    },
  ];

  const pillars = [1, 2, 3].map((n) => ({
    n: `0${n}`,
    title: t(`home.values.title${n}`),
    desc: t(`home.values.desc${n}`),
  }));

  return (
    <div>
      {/* 1. Hero — catalogue cover: forest-green panel meeting the photo in one soft curve */}
      <section className="frame-inset relative bg-forest text-cream overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-8 lg:px-14 pt-36 pb-14 lg:py-0 lg:min-h-[min(100svh,960px)] lg:flex lg:items-center">
          <Reveal className="lg:w-[46%] lg:py-40">
            <p className="eyebrow text-camel mb-6">{t('home.hero.eyebrow')}</p>
            <h1 className="text-[clamp(48px,6vw,88px)] leading-[1.02] tracking-[-0.02em] mb-8">
              <SplitTitle text={t('home.hero.title')} italic />
            </h1>
            <p className="text-[17px] text-cream/85 max-w-md mb-7">{t('home.hero.desc')}</p>
            <span className="gold-rule mb-10" aria-hidden="true" />
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/products" className="btn btn-light">
                {t('home.hero.explore')}
              </Link>
              <Link to="/contact" className="btn btn-light">
                {t('home.hero.chat')}
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="relative h-[min(52vh,460px)] min-h-[320px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[54%]">
          <img src={heroBg} alt="" className="absolute inset-0 w-full h-full object-cover" />
          {/* Soft shade so the transparent header stays legible over the photo */}
          <div className="hidden lg:block absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-espresso/75 to-transparent" aria-hidden="true" />
          {/* Mobile: curve along the top edge of the photo */}
          <svg
            className="lg:hidden absolute top-0 left-0 w-full h-20"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 0 H100 V18 C 72 112, 28 112, 0 46 Z" fill="#2F4A3F" />
          </svg>
          {/* Desktop: curve along the left edge of the photo */}
          <svg
            className="hidden lg:block absolute inset-y-0 left-0 h-full w-[24%]"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 0 H30 C 112 22, 112 74, 14 100 H0 Z" fill="#2F4A3F" />
          </svg>
        </div>
      </section>

      {/* 2. Gallery spread */}
      <VisualShowcase />

      {/* 3. Pillars */}
      <section className="frame-inset bg-forest text-cream py-section-gap-mobile md:py-section-gap-desktop">
        <div className="max-w-6xl mx-auto px-10 md:px-14">
          <SectionHeader
            tone="dark"
            eyebrow={t('home.pillars.badge')}
            title={t('home.pillars.title')}
            className="mb-16 md:mb-20"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-14 md:gap-12">
            {pillars.map((p, i) => (
              <Reveal key={p.n} delay={i * 120} className="text-center md:text-left">
                <p className="text-[48px] font-light leading-none text-camel mb-6" aria-hidden="true">
                  {p.n}
                </p>
                <h3 className="text-[24px] mb-4">
                  <SplitTitle text={p.title} />
                </h3>
                <p className="text-cream/80">{p.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. The Collection */}
      <section className="bg-cream py-section-gap-mobile md:py-section-gap-desktop">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <SectionHeader
            eyebrow={t('home.collection.badge')}
            title={t('home.collection.title')}
            className="mb-16 md:mb-20"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-10 gap-y-16">
            {collections.slice(0, visibleItems).map((item, i) => (
              <Reveal key={item.id} delay={(i % 3) * 120}>
                <ExpressiveCard title={item.title} subtitle={item.subtitle} image={item.image} />
              </Reveal>
            ))}
          </div>

          <div className="mt-16 flex flex-col sm:flex-row gap-4 justify-center">
            {visibleItems < collections.length && (
              <button type="button" onClick={() => setVisibleItems((prev) => prev + 3)} className="btn">
                {t('home.collection.loadMore', { count: collections.length - visibleItems })}
              </button>
            )}
            <Link to="/products" className="btn">
              {t('home.collection.viewAllBtn')} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Global Reach */}
      <section className="frame-inset bg-espresso text-cream py-section-gap-mobile md:py-section-gap-desktop">
        <div className="max-w-7xl mx-auto px-10 md:px-14">
          <SectionHeader
            tone="dark"
            eyebrow={t('home.reach.eyebrow')}
            title={t('home.reach.title')}
            className="mb-14 md:mb-20"
          />
          <ul className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-x-5 gap-y-10">
            {COUNTRY_CODES.map((code, i) => (
              <Reveal as="li" key={code} delay={(i % 4) * 80} className="text-center">
                <p className="eyebrow text-cream mb-3 min-h-[3em] flex items-end justify-center">
                  {t(`home.reach.countries.${code}`)}
                </p>
                <div className="arch aspect-[3/4] border border-camel/70 flex items-end justify-center pb-6">
                  <span className="text-[26px] font-light tracking-[0.08em] text-camel" aria-hidden="true">
                    {code.toUpperCase()}
                  </span>
                </div>
              </Reveal>
            ))}
          </ul>
          <Reveal>
            <p className="mt-14 md:mt-16 max-w-2xl mx-auto text-center text-cream/85">
              {t('home.reach.desc')}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 6. CTA */}
      <section className="bg-beige py-section-gap-mobile md:py-section-gap-desktop px-6">
        <SectionHeader tone="beige" title={t('home.cta.title')} desc={t('home.cta.desc')} />
        <Reveal className="mt-10 text-center">
          <Link to="/contact" className="btn">
            {t('home.cta.button')} <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
