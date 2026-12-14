import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router';
import { InstagramLink } from './InstagramLink';

export function Footer() {
  const { t } = useTranslation();
  const isHome = useLocation().pathname === '/';
  const aboutLines = t(isHome ? 'home.footer.about' : 'footer.about.text').split('\n');

  return (
    <footer className="frame-inset bg-espresso text-cream w-full">
      <div className="max-w-7xl mx-auto px-10 md:px-16 pt-20 md:pt-24 pb-14">
        {/* Wordmark */}
        <div className="mb-14 text-center md:text-left">
          <p className="text-[26px] leading-none">
            <span className="font-bold">Pandawa</span> <span className="font-light">Furniture</span>
          </p>
          <span className="gold-rule mt-5 mx-auto md:mx-0" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10 text-center md:text-left">
          {/* About */}
          <div>
            <h2 className="eyebrow text-camel mb-4">{t('footer.about.title')}</h2>
            {aboutLines.map((line, i) => (
              <p key={i} className="text-cream/85 text-[15px] max-w-xs mx-auto md:mx-0">
                {line}
              </p>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h2 className="eyebrow text-camel mb-4">{t('footer.contactTitle')}</h2>
            <ul className="space-y-2 text-[15px]">
              <li>
                <a
                  href="https://wa.me/6285168628421"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/85 hover:text-cream border-b border-transparent hover:border-camel transition-colors"
                >
                  WhatsApp +62 851-6862-8421 {!isHome && <span className="font-semibold text-cream">Zidane</span>}
                </a>
              </li>
              {!isHome && (
                <>
                  <li>
                    <a
                      href="https://wa.me/6281325892625"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cream/85 hover:text-cream border-b border-transparent hover:border-camel transition-colors"
                    >
                      WhatsApp +62 813-2589-2625 <span className="font-semibold text-cream">Alex</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:Yusavitocompanies@gmail.com"
                      className="text-cream/85 hover:text-cream border-b border-transparent hover:border-camel transition-colors break-all"
                    >
                      Yusavitocompanies@gmail.com
                    </a>
                  </li>
                </>
              )}
              <li className="text-cream/85 hover:text-cream">
                <InstagramLink />
              </li>
            </ul>
          </div>

          {isHome ? (
            <div>
              <h2 className="eyebrow text-camel mb-4">{t('home.footer.shipping')}</h2>
              <p className="text-cream/85 text-[15px] max-w-xs mx-auto md:mx-0">{t('home.footer.countries')}</p>
            </div>
          ) : (
            <div>
              <h2 className="eyebrow text-camel mb-4">{t('footer.warehouseTitle')}</h2>
              <address className="not-italic text-cream/85 text-[15px] max-w-xs mx-auto md:mx-0">
                Jln. Lingkar Selatan Kudus–Jepara Km 3,
                <br />
                Desa Pasuruhan Kidul, Kudus
              </address>
            </div>
          )}
        </div>

        <div className="mt-16 pt-8 border-t border-camel/30 text-center">
          <p className="eyebrow !tracking-[0.14em] text-cream/70">{t('footer.bottom')}</p>
        </div>
      </div>
    </footer>
  );
}
