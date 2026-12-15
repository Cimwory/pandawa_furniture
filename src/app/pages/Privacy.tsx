import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export function Privacy() {
  const { t } = useTranslation();
  const title = t('privacy.title');
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <article className="mx-auto max-w-3xl px-6 pt-32 pb-20 text-espresso">
      <h1 className="text-4xl font-medium">{title}</h1>
      {['messages', 'browser', 'services', 'contact'].map(key => (
        <section key={key} className="mt-9">
          <h2 className="text-xl font-medium mb-2">{t(`privacy.${key}.title`)}</h2>
          <p>{t(`privacy.${key}.text`)}</p>
        </section>
      ))}
      <a className="underline underline-offset-4 break-all" href="mailto:Yusavitocompanies@gmail.com">
        Yusavitocompanies@gmail.com
      </a>
    </article>
  );
}
