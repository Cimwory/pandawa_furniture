import { Link, useLocation } from 'react-router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X } from 'lucide-react';

/** Routes that open with a full-bleed dark hero, so the header starts transparent. */
const HERO_ROUTES = ['/about', '/production', '/contact'];

export function Navigation() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t, i18n } = useTranslation();

  const navKey = location.pathname === '/' ? 'home.nav' : 'nav';
  const links = [
    { path: '/', label: t('nav.home') },
    { path: '/about', label: t(`${navKey}.about`) },
    { path: '/products', label: t('nav.products') },
    { path: '/production', label: t(`${navKey}.production`) },
    { path: '/contact', label: t('nav.contact') },
  ];

  const isId = (i18n.resolvedLanguage || i18n.language)?.startsWith('id');

  const setLanguage = (lang: 'id' | 'en') => {
    i18n.changeLanguage(lang);
    try {
      localStorage.setItem('pandawa_language', lang);
    } catch {}
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const overHero = HERO_ROUTES.includes(location.pathname) && !scrolled && !mobileMenuOpen;
  const ink = overHero ? 'text-cream' : 'text-espresso';
  const inkSoft = overHero ? 'text-cream/80' : 'text-muted';

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const LangToggle = () => (
    <div className={`flex items-center gap-1 text-[12px] font-medium tracking-[0.14em] ${ink}`}>
      <button
        type="button"
        onClick={() => setLanguage('id')}
        aria-label="Pilih Bahasa Indonesia"
        aria-pressed={isId}
        className={`px-1.5 py-1 border-b transition-colors ${
          isId ? 'border-camel font-semibold' : `border-transparent ${inkSoft} hover:border-camel`
        }`}
      >
        ID
      </button>
      <span aria-hidden="true" className={inkSoft}>/</span>
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-label="Select English Language"
        aria-pressed={!isId}
        className={`px-1.5 py-1 border-b transition-colors ${
          !isId ? 'border-camel font-semibold' : `border-transparent ${inkSoft} hover:border-camel`
        }`}
      >
        EN
      </button>
    </div>
  );

  return (
    <header
      className={`${location.pathname === '/' ? 'sticky' : 'fixed'} top-0 w-full z-50 transition-colors duration-300 ${
        overHero ? 'bg-transparent' : 'bg-cream border-b border-camel/40'
      }`}
    >
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-[72px] md:h-[84px]">
        {/* Wordmark */}
        <Link to="/" className={`flex flex-col leading-none ${ink}`} aria-label="Pandawa Furniture, Home">
          <span className="text-[22px] md:text-[26px] tracking-[0.01em]">
            <span className="font-bold">Pandawa</span>{' '}
            <span className="font-light">Furniture</span>
          </span>
          <span className={`eyebrow !text-[10px] mt-1.5 ${inkSoft}`}>{t('nav.place')}</span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              aria-current={isActive(link.path) ? 'page' : undefined}
              className={`eyebrow !tracking-[0.16em] py-1 border-b transition-colors ${
                isActive(link.path)
                  ? `${ink} border-camel`
                  : `${inkSoft} border-transparent hover:border-camel ${overHero ? 'hover:text-cream' : 'hover:text-espresso'}`
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right: language + consultation */}
        <div className="hidden lg:flex items-center gap-6">
          <LangToggle />
          <Link to="/contact" className={`btn !min-h-[42px] !px-5 ${overHero ? 'btn-light' : ''}`}>
            {t(`${navKey}.consultation`)}
          </Link>
        </div>

        {/* Mobile */}
        <div className="lg:hidden flex items-center gap-3">
          <LangToggle />
          <button
            type="button"
            className={`w-11 h-11 flex items-center justify-center rounded-[6px] border border-camel/60 ${ink}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-cream border-t border-camel/40 absolute w-full left-0 px-6 pt-4 pb-8 max-h-[calc(100vh-72px)] overflow-y-auto">
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.path} className="border-b border-espresso/10">
                <Link
                  to={link.path}
                  aria-current={isActive(link.path) ? 'page' : undefined}
                  className={`flex items-center justify-between py-4 eyebrow !text-[13px] ${
                    isActive(link.path) ? 'text-espresso font-semibold' : 'text-muted'
                  }`}
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/contact" className="btn w-full mt-6">
            {t(`${navKey}.mobileConsultation`)}
          </Link>
        </div>
      )}
    </header>
  );
}
