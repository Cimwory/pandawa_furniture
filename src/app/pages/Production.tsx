import { AssetPhoto } from '../components/WorkshopPhoto';
import { useTranslation } from 'react-i18next';
import productionHeroImg from '../assets/production-hero.jpeg';
import image_08deb210930238d0b61573463464031a301d6be3 from '../assets/08deb210930238d0b61573463464031a301d6be3.png';
import image_f5553a4a208f9b99979e04e8268a24f5a5feabcd from '../assets/f5553a4a208f9b99979e04e8268a24f5a5feabcd.png';
import image_ea4e0d3666996065ddeb190c4028a8c43ca1eab2 from '../assets/ea4e0d3666996065ddeb190c4028a8c43ca1eab2.png';
import image_1aad063b976faef1f4b68af17eca100c145ee9a7 from '../assets/1aad063b976faef1f4b68af17eca100c145ee9a7.png';
import image_e77818745e813bf5ce0d49cc96412216566da6c8 from '../assets/e77818745e813bf5ce0d49cc96412216566da6c8.png';
import image_810c3ec98355f08a9c766659a6ea0cd9314b15ac from '../assets/810c3ec98355f08a9c766659a6ea0cd9314b15ac.png';
import image_ba07c6ac9f6733b987465b474d9baa59a1afefd6 from '../assets/ba07c6ac9f6733b987465b474d9baa59a1afefd6.png';
import image_621d39621b0ef347797640e713ebeb2bd5c51081 from '../assets/621d39621b0ef347797640e713ebeb2bd5c51081.png';
import image_61f250a254b4a06e52d903637392bbace611f978 from '../assets/61f250a254b4a06e52d903637392bbace611f978.png';
import { Reveal, SectionHeader, SplitTitle } from '../components/catalogue';

export function Production() {
  const { t } = useTranslation();

  const processSteps = ['s1', 's2', 's3', 's4'].map((k, i) => ({
    n: `0${i + 1}`,
    title: t(`production.process.steps.${k}.title`),
    desc: t(`production.process.steps.${k}.desc`),
  }));

  const orderSteps = ['s1', 's2', 's3', 's4'].map((k, i) => ({
    n: `${i + 1}`,
    title: t(`production.ordering.${k}.title`),
    desc: t(`production.ordering.${k}.desc`),
  }));

  const craftPoints = [t('production.craft.point1'), t('production.craft.point2'), t('production.craft.point3')];

  // Large plate on the left, two small plates and one wide plate on the right: a clean 4×2 spread
  const gallery = [
    { src: image_ea4e0d3666996065ddeb190c4028a8c43ca1eab2, alt: 'Warehouse Facility', cls: 'md:col-span-2 md:row-span-2' },
    { src: image_f5553a4a208f9b99979e04e8268a24f5a5feabcd, alt: 'Artisan Workshop', cls: 'md:col-span-1 md:row-span-1' },
    { src: image_1aad063b976faef1f4b68af17eca100c145ee9a7, alt: 'Furniture Delivery', cls: 'md:col-span-1 md:row-span-1' },
    { src: image_e77818745e813bf5ce0d49cc96412216566da6c8, alt: 'Happy Customer with Furniture', cls: 'md:col-span-2 md:row-span-1' },
  ];

  const shippingImages = [
    { src: image_810c3ec98355f08a9c766659a6ea0cd9314b15ac, alt: 'Furniture Packaging Detail 1' },
    { src: image_ba07c6ac9f6733b987465b474d9baa59a1afefd6, alt: 'Loading Shipping Truck' },
    { src: image_621d39621b0ef347797640e713ebeb2bd5c51081, alt: 'Furniture Packaging Detail 2' },
    { src: image_61f250a254b4a06e52d903637392bbace611f978, alt: 'Shipping Container' },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="frame-inset relative w-full min-h-[min(78vh,760px)] flex items-center justify-center overflow-hidden text-cream">
        <AssetPhoto src={productionHeroImg} alt="" sizes="100vw" eager />
        <div className="absolute inset-0 overlay-espresso" />
        <Reveal className="relative z-10 text-center px-10 py-24 max-w-4xl mx-auto">
          <h1 className="text-[clamp(44px,6vw,80px)] leading-[1.04] tracking-[-0.02em]">
            <SplitTitle text={t('production.hero.title')} />
          </h1>
          <span className="gold-rule mx-auto my-8" aria-hidden="true" />
          <p className="text-[17px] text-cream/90 max-w-2xl mx-auto">{t('production.hero.desc')}</p>
        </Reveal>
      </section>

      {/* Transparent process */}
      <section className="bg-cream py-section-gap-mobile md:py-section-gap-desktop">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <SectionHeader
            title={t('production.process.title')}
            desc={t('production.process.desc')}
            className="mb-16 md:mb-20"
          />
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">
            {processSteps.map((step, i) => (
              <Reveal as="li" key={step.n} delay={i * 100} className="border-t border-camel pt-8">
                <p className="text-[48px] font-light leading-none text-espresso mb-6" aria-hidden="true">
                  {step.n}
                </p>
                <h3 className="text-[22px] text-espresso mb-3">
                  <SplitTitle text={step.title} />
                </h3>
                <span className="gold-rule mb-4" aria-hidden="true" />
                <p className="text-muted text-[15px]">{step.desc}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Craftsmanship */}
      <section className="bg-beige py-section-gap-mobile md:py-section-gap-desktop">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-14 lg:gap-24 items-center">
          <Reveal className="order-2 md:order-1 text-center md:text-left">
            <h2 className="text-[32px] md:text-[44px] leading-[1.1] text-espresso">
              <SplitTitle text={t('production.craft.title')} />
            </h2>
            <span className="gold-rule mt-6 mb-8 mx-auto md:mx-0" aria-hidden="true" />
            <p className="text-espresso mb-8">{t('production.craft.desc1')}</p>
            <ul className="space-y-0 border-t border-espresso/20 text-left">
              {craftPoints.map((point, i) => (
                <li key={point} className="flex items-baseline gap-5 py-4 border-b border-espresso/20">
                  <span className="eyebrow text-espresso">0{i + 1}</span>
                  <span className="font-semibold text-espresso">{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120} className="order-1 md:order-2">
            <div className="relative overflow-hidden aspect-[4/5] max-w-md mx-auto bg-cream">
              <AssetPhoto
                src={image_08deb210930238d0b61573463464031a301d6be3}
                alt="Artisan Craftsmanship Detail"
                sizes="(min-width: 1072px) 448px, (min-width: 768px) calc(50vw - 52px), (min-width: 496px) 448px, calc(100vw - 48px)"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Workshop gallery */}
      <section className="bg-cream py-section-gap-mobile md:py-section-gap-desktop">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 md:auto-rows-[300px]">
          {gallery.map((g, i) => (
            <Reveal key={g.alt} delay={i * 90} className={`relative h-[300px] md:h-full ${g.cls}`}>
              <AssetPhoto src={g.src} alt={g.alt} sizes={i === 0 || i === 3 ? "(min-width: 1280px) 588px, (min-width: 768px) calc(50vw - 36px), calc(100vw - 48px)" : "(min-width: 1280px) 282px, (min-width: 768px) calc(25vw - 30px), calc(100vw - 48px)"} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Global shipping */}
      <section className="bg-cream pb-section-gap-mobile md:pb-section-gap-desktop">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-section-gap-mobile md:pt-24 border-t border-camel/40">
          <SectionHeader
            title={t('production.shipping.title')}
            desc={t('production.shipping.desc')}
            className="mb-14 md:mb-16"
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {shippingImages.map((img, i) => (
              <Reveal key={img.alt} delay={i * 90}>
                <div className="relative aspect-square overflow-hidden">
                  <AssetPhoto src={img.src} alt={img.alt} sizes="(min-width: 1280px) 282px, (min-width: 1024px) calc(25vw - 38px), calc(50vw - 32px)" className="w-full h-full object-cover" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Ordering process */}
      <section className="frame-inset bg-forest text-cream py-section-gap-mobile md:py-section-gap-desktop">
        <div className="max-w-7xl mx-auto px-10 md:px-14">
          <SectionHeader
            tone="dark"
            title={t('production.ordering.title')}
            desc={t('production.ordering.desc')}
            className="mb-16 md:mb-20"
          />
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">
            {orderSteps.map((step, i) => (
              <Reveal as="li" key={step.n} delay={i * 100} className="text-center lg:text-left">
                <div className="flex items-center gap-4 mb-6 justify-center lg:justify-start">
                  <span className="text-[48px] font-light leading-none text-camel" aria-hidden="true">
                    {step.n}
                  </span>
                  <span className="hidden lg:block flex-1 h-px bg-camel/50" aria-hidden="true" />
                </div>
                <h3 className="text-[22px] mb-3">
                  <SplitTitle text={step.title} />
                </h3>
                <span className="gold-rule mx-auto lg:mx-0 mb-4" aria-hidden="true" />
                <p className="text-cream/80 text-[15px]">{step.desc}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
