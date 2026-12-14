import { Outlet, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';

function ProofBar() {
  const { t } = useTranslation();
  return (
    <ul className="bg-espresso text-cream flex flex-wrap justify-center items-center gap-x-3 gap-y-1 px-2 py-1.5 text-center text-xs leading-4 lg:gap-x-10 lg:text-sm">
      <li>{t('home.proof.workshop')}</li>
      <li>{t('home.proof.shipping')}</li>
      <li>{t('home.proof.drawing')}</li>
      <li>
        <a href="https://wa.me/6285168628421" target="_blank" rel="noopener noreferrer"
          className="whitespace-nowrap font-medium py-1 hover:underline underline-offset-4">
          WhatsApp +62 851-6862-8421
        </a>
      </li>
    </ul>
  );
}

export function Root() {
  const { pathname } = useLocation();
  return (
    <div className="min-h-screen flex flex-col">
      {pathname === '/' && <ProofBar />}
      <Navigation />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
