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
    <ul className="border-b border-camel/50 flex flex-wrap justify-center items-center gap-x-3 gap-y-1 px-2 py-1.5 text-center text-xs leading-4 lg:gap-x-10 lg:text-sm">
      <li>{t('home.proof.workshop')}</li>
      <li>{t('home.proof.shipping')}</li>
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
      {pathname === '/' && <ProofBar />}
      <Navigation />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
