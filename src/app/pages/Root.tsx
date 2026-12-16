import { whatsappLink } from '../whatsapp';
import { homeMeta, privacyMeta } from '../metadata';
import { useEffect } from 'react';
import { savedLanguage } from '../../i18n/config';
import { Outlet, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';

function ProofBar() {
  const { t } = useTranslation();
  return (
    <ul className="proof-bar bg-forest text-cream grid grid-cols-[auto_auto] md:flex justify-center items-center gap-x-3 sm:gap-x-6 lg:gap-x-10 gap-y-1 px-2 py-1.5 text-center font-sans text-[11px] uppercase leading-4">
      <li>{t('home.proof.dedication')}</li>
      <li>{t('home.proof.quality')}</li>
      <li>{t('home.proof.drawing')}</li>
      <li>
        <a {...whatsappLink}
          className="whitespace-nowrap font-medium py-1 hover:underline underline-offset-4">
          WhatsApp +62 851-6862-8421
        </a>
      </li>
    </ul>
  );
}

export function Root() {
  const { pathname } = useLocation();
  const { i18n } = useTranslation();
  useEffect(() => {
    const saved = savedLanguage();
    if (saved && saved !== i18n.language) i18n.changeLanguage(saved);
  }, [i18n]);
  useEffect(() => {
    document.documentElement.lang = i18n.resolvedLanguage || 'en';
  }, [i18n.resolvedLanguage]);
  useEffect(() => {
    const meta = pathname.replace(/\/$/, '') === '/privacy' ? privacyMeta : homeMeta;
    if (!pathname.startsWith('/products/')) document.title = meta.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = meta.description;
  }, [pathname]);
  return (
    <div className={`min-h-screen flex flex-col ${pathname === '/' ? 'homepage' : ''}`}>
      <ProofBar />
      <Navigation />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
