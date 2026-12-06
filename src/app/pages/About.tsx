import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import artisanImg from '../assets/d455cb17ae1190210b91ca432cd6a6d574f3963a.png';
import { VisualShowcase } from '../components/VisualShowcase';
import { Reveal, SectionHeader, SplitTitle } from '../components/catalogue';

export function About() {
  const { t } = useTranslation();

  const scrollToFoundation = () => {
    const el = document.getElementById('foundation-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const heroTitle = `${t('about.hero.headlinePart1')} *${t('about.hero.headlineHighlight')}* ${t(
    'about.hero.headlinePart2'
  )}`;

  const pillars = [1, 2, 3].map((n) => ({
    n: `0${n}`,
    title: t(`about.pillar${n}.title`),
    desc: t(`about.pillar${n}.desc`),
  }));

  return (
    <div>
      {/* Hero */}
      <section className="frame-inset bg-forest text-cream">
        <div className="max-w-5xl mx-auto px-10 md:px-14 pt-40 pb-28 md:pt-48 md:pb-36 text-center">
          <Reveal>
            <p className="eyebrow text-camel mb-6">{t('about.hero.eyebrow')}</p>
            <h1 className="text-[clamp(40px,5vw,68px)] leading-[1.08] tracking-[-0.015em]">
              <SplitTitle text={heroTitle} />
            </h1>
            <span className="gold-rule mx-auto mt-8 mb-10" aria-hidden="true" />
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button type="button" onClick={scrollToFoundation} className="btn btn-light">
                {t('about.hero.btnPhilosophy')} <span aria-hidden="true">↓</span>
              </button>
              <Link to="/production" className="btn btn-light">
                {t('about.hero.btnProcess')} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="bg-cream py-section-gap-mobile md:py-section-gap-desktop">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-14 lg:gap-24 items-center">
          <Reveal>
            <figure className="max-w-md mx-auto">
              <div className="arch aspect-[4/5] bg-beige">
                <img
                  src={artisanImg}
                  alt="Pak Alex / Mr. Alex - Owner of Pandawa Furniture Workshop"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="eyebrow text-muted text-center mt-5">{t('about.hero.artisanName')}</figcaption>
            </figure>
          </Reveal>

          <Reveal delay={120} className="text-center md:text-left">
            <p className="eyebrow text-muted mb-4">{t('about.hero.badge')}</p>
            <h2 className="text-[32px] md:text-[44px] leading-[1.1] text-espresso">
              <SplitTitle text={t('about.story.title')} />
            </h2>
            <span className="gold-rule mt-6 mb-8 mx-auto md:mx-0" aria-hidden="true" />
            <p className="text-espresso/90 mb-6">{t('about.hero.subtext')}</p>
            <blockquote className="border-l border-camel pl-5 text-muted italic text-left">
              {t('about.hero.artisanQuote')}
            </blockquote>
          </Reveal>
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
            <p className="text-[56px] md:text-[64px] font-light leading-none text-espresso mb-4">90%</p>
            <p className="eyebrow text-espresso">{t('about.stats.wood')}</p>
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
            eyebrow={t('about.foundation.badge')}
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
            dangerouslySetInnerHTML={{ __html: t('about.mission.quote') }}
          />
        </Reveal>
      </section>
    </div>
  );
}
