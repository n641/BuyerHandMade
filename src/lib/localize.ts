import { useTranslation } from 'react-i18next';

/** A string available in both supported languages. */
export interface Localized {
  en: string;
  ar: string;
}

/** Resolve the active language and a helper that picks the right Localized value. */
export function useLang() {
  const { i18n } = useTranslation();
  const lang: 'en' | 'ar' = i18n.language === 'ar' ? 'ar' : 'en';
  const tl = (value: Localized) => value[lang];
  return { lang, tl };
}

/** Format a price in the active locale's currency (EGP). */
export function formatPrice(amount: number, lang: 'en' | 'ar'): string {
  return new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-EG', {
    style: 'currency',
    currency: 'EGP',
    maximumFractionDigits: 0,
  }).format(amount);
}
