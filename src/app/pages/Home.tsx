import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import Image from 'next/image';
import { Reveal, SectionHeader, SplitTitle } from '../components/catalogue';

const whatsapp = 'https://wa.me/6285168628421';
const designInquiry = whatsapp + '?text=Hi%20Pandawa%2C%20I%27d%20like%20to%20discuss%20a%20custom%20order';

// The second value is the focal point for object-fit: cover.
const photos = {
  'hero-workshop': ['A man stands among reclaimed teak boards inside an old Javanese house being dismantled.', '0% 52%'],
  'oldwood-pile': ['Old teak boards, some still painted green, lean against a brick wall.', '70% 65%'],
  'carved-panel': ['Detail of a carved teak panel recovered from a demolished house in Java.', '50% 45%'],
  'process-machine': ['An old drilling machine covered in sawdust in the furniture workshop.', '48% 45%'],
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

function Photo({ name }: { name: PhotoName }) {
  const [alt, objectPosition] = photos[name];
  const hero = name === 'hero-workshop';
  return (
    <Image
      src={`/photos/${name}.jpg`}
      alt={alt}
      fill
      unoptimized
      loading={hero ? 'eager' : 'lazy'}
      fetchPriority={hero ? 'high' : undefined}
      style={{ objectFit: 'cover', objectPosition, filter: 'none' }}
    />
  );
}

function PhotoRow({ names, layout, frame = 'aspect-[3/4]' }: {
  names: PhotoName[];
  layout: string;
  frame?: string;
}) {
  return (
    <div className={`grid gap-3 md:gap-6 ${layout}`}>
      {names.map(name => (
        <div key={name} className={`relative overflow-hidden ${frame}`}>
          <Photo name={name} />
        </div>
      ))}
    </div>
  );
}

export function Home() {
  const { t } = useTranslation();
  return (
    <div>
      <section className="grid bg-beige text-espresso lg:grid-cols-2 lg:min-h-[min(calc(100svh-112px),860px)]">
        <div className="self-center px-4 pt-3 pb-8 sm:px-12 lg:py-14 lg:pl-[max(3rem,calc(50vw-600px))] lg:pr-10">
          <p className="eyebrow text-forest mb-2 lg:mb-6 max-sm:text-[10px] max-sm:tracking-[0.06em]">
            {t('home.hero.eyebrow')}
          </p>
          <h1 className="text-[clamp(25px,8vw,46px)] lg:text-[clamp(44px,4.2vw,68px)] leading-[1.05] tracking-[-0.025em] text-balance mb-3 lg:mb-6">
            <SplitTitle text={t('home.hero.title')} italic />
          </h1>
          <p className="text-[15px] sm:text-lg leading-snug max-w-lg mb-5 lg:mb-8">{t('home.hero.desc')}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 max-sm:flex-col">
            <a href={designInquiry} target="_blank" rel="noopener noreferrer"
              className="btn bg-forest text-cream border-forest normal-case tracking-normal text-base px-5 hover:bg-espresso hover:text-cream max-sm:w-full max-sm:px-2 max-sm:text-[15px]">
              {t('home.hero.chat')}
            </a>
            <a href="#how-we-work" className="font-medium text-forest underline underline-offset-4 hover:text-espresso">
              {t('home.hero.process')}
            </a>
          </div>
        </div>

        <figure className="max-lg:order-first flex flex-col">
          <div className="relative h-[clamp(130px,25svh,340px)] lg:h-auto lg:flex-1 lg:min-h-[440px]">
            <Photo name="hero-workshop" />
            <svg className="hidden lg:block absolute inset-y-0 left-0 h-full w-[5%] text-beige"
              viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 0 H30 C 112 22, 112 74, 14 100 H0 Z" fill="currentColor" />
            </svg>
          </div>
          <figcaption className="px-6 pt-2 lg:py-4 text-[13px] sm:text-[15px] leading-snug italic text-center [font-family:Georgia,serif]">
            {t('home.hero.caption')}
          </figcaption>
        </figure>
      </section>

      <section className="bg-cream py-section-gap-mobile md:py-section-gap-desktop">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 grid lg:grid-cols-[2fr_3fr] gap-12 items-center">
          <SectionHeader eyebrow={t('home.pillars.badge')} title={t('home.pillars.title')} desc={t('home.values.desc1')} />
          <PhotoRow names={['oldwood-pile', 'carved-panel']} layout="grid-cols-2" frame="aspect-[2/3]" />
        </div>
      </section>

      <section id="how-we-work" className="scroll-mt-[73px] md:scroll-mt-[85px] frame-inset bg-forest text-cream py-section-gap-mobile md:py-section-gap-desktop">
        <div className="max-w-7xl mx-auto px-8 lg:px-12">
          <SectionHeader tone="dark" title={t('home.values.title2')} desc={t('home.values.desc2')} className="mb-12" />
          <PhotoRow
            names={['process-machine', 'process-joinery', 'process-sanding', 'process-unfinished', 'process-warehouse']}
            layout="grid-cols-2 lg:grid-cols-5 max-lg:[&>*:last-child]:col-span-2 max-lg:[&>*:last-child]:aspect-[5/3]"
            frame="aspect-[2/3]"
          />
        </div>
      </section>

      <section className="bg-cream py-section-gap-mobile md:py-section-gap-desktop">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <SectionHeader eyebrow={t('home.collection.badge')} title={t('home.collection.title')} desc={t('home.collection.desc')} className="mb-12" />
          <PhotoRow names={['product-sideboard', 'product-drawers', 'product-cabinet']} layout="sm:grid-cols-3 max-sm:px-4 max-sm:gap-8" frame="arch aspect-[3/4]" />
          <div className="mt-12 text-center">
            <Link to="/products" className="btn">
              {t('home.collection.viewAllBtn')} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-beige py-section-gap-mobile md:py-section-gap-desktop">
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <SectionHeader tone="beige" eyebrow="Tulungagung" title={t('home.values.title3')} desc={t('home.values.desc3')} className="mb-12" />
          <PhotoRow names={['sink-raw', 'sink-carving', 'sink-yard']} layout="sm:grid-cols-3 max-sm:gap-6" />
        </div>
      </section>

      <section className="bg-cream py-section-gap-mobile md:py-section-gap-desktop">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <SectionHeader title={t('home.footer.shipping')} desc={t('home.footer.countries')} className="mb-12" />
          <PhotoRow names={['loading-kudus', 'arrival']} layout="grid-cols-2" />
        </div>
      </section>

      {/* Orders */}
      <section className="bg-beige py-section-gap-mobile md:py-section-gap-desktop px-6">
        <SectionHeader tone="beige" title={t('home.cta.title')} desc={t('home.cta.desc')} />
        <Reveal className="mt-10 text-center">
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn">
            {t('home.cta.button')} <span aria-hidden="true">→</span>
          </a>
        </Reveal>
      </section>
    </div>
  );
}
