import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslations from './locales/en/translation.json';
import idTranslations from './locales/id/translation.json';

export function savedLanguage() {
  try {
    const language = window.localStorage.getItem('pandawa_language');
    if (language === 'id' || language === 'en') return language;
  } catch {
    // Storage may be disabled.
  }
}

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: enTranslations,
      },
      id: {
        translation: idTranslations,
      },
    },
    lng: typeof document === 'undefined' || document.getElementById('root')?.dataset.page
      ? 'en' : savedLanguage() || 'id',
    fallbackLng: 'id',
    interpolation: {
      escapeValue: false, // react already safes from xss
    },
  });

export default i18n;
