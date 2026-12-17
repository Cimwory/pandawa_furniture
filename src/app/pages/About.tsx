import { Photo, AssetPhoto } from '../components/WorkshopPhoto';
import { useTranslation } from 'react-i18next';
import artisanImg from '../assets/d455cb17ae1190210b91ca432cd6a6d574f3963a.png';
import { VisualShowcase } from '../components/VisualShowcase';
import { Reveal, SectionHeader, SplitTitle } from '../components/catalogue';

export function About() {
  const { t } = useTranslation();

  const pillars = [1, 2, 3].map((n) => ({
    n: `0${n}`,
    title: t(`about.pillar${n}.title`),
    desc: t(`about.pillar${n}.desc`),
  }));

  return (
    <div>
      <section aria-labelledby="story-heading" className="frame-inset bg-forest text-cream">
        <Photo name="oldwood-pile" sizes="100vw" eager />
        <div className="absolute inset-0 overlay-forest" />
        <div className="relative max-w-6xl mx-auto px-10 lg:px-14 py-16 lg:py-24 grid md:grid-cols-2 gap-10 lg:gap-20 items-center">
          <figure className="w-full max-w-md mx-auto">
            <div className="arch relative aspect-[4/5]">
              <AssetPhoto src={artisanImg} eager sizes="(min-width: 1120px) 448px, (min-width: 768px) calc(50vw - 60px), (min-width: 528px) 448px, calc(100vw - 80px)" alt="Mr. Alex, owner of Pandawa Furniture" className="w-full h-full object-cover" />
            </div>
            <figcaption className="eyebrow text-center mt-5">{t('about.story.owner')}</figcaption>
          </figure>
          <div className="max-w-lg mx-auto">
            <h1 id="story-heading" className="text-[clamp(36px,4.5vw,60px)] leading-[1.08]">
              <SplitTitle text={t('about.story.title')} />
            </h1>
            <span className="gold-rule mt-6 mb-8" aria-hidden="true" />
            <p className="mb-7">{t('about.story.text')}</p>
            <blockquote className="border-l border-camel pl-5 font-light text-xl lg:text-2xl leading-snug">
              {t('about.story.quote')}
            </blockquote>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-beige py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 text-center">
          <Reveal className="py-6 sm:border-r border-espresso/20">
            <p className="text-[56px] md:text-[64px] font-light leading-none text-espresso mb-4">20+</p>
            <p className="eyebrow text-espresso">{t('about.stats.experience')}</p>
          </Reveal>
          <Reveal delay={120} className="py-6">
            <p className="text-[56px] md:text-[64px] font-light leading-none text-espresso mb-4">8</p>
            <p className="eyebrow text-espresso">{t('about.stats.countries')}</p>
          </Reveal>
        </div>
      </section>

      {/* Foundation pillars */}
      <section
        id="foundation-section"
        className="frame-inset bg-espresso text-cream py-section-gap-mobile md:py-section-gap-desktop scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-10 md:px-14">
          <SectionHeader
            tone="dark"
            title={t('about.foundation.title')}
            desc={t('about.foundation.desc')}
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

      {/* Gallery spread */}
      <VisualShowcase />

      {/* Mission */}
      <section className="frame-inset bg-forest text-cream py-section-gap-mobile md:py-section-gap-desktop px-10">
        <Reveal className="max-w-4xl mx-auto text-center">
          <span className="gold-rule mx-auto mb-10" aria-hidden="true" />
          <p
            className="text-[24px] sm:text-[30px] md:text-[36px] font-light leading-[1.4]"
          >
            {t('about.mission.quote')}
          </p>
        </Reveal>
      </section>
    </div>
  );
}
