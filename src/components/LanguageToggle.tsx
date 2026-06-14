import { useTranslation } from 'react-i18next';
import { cx } from '../lib/cx';
import { Icon } from './Icon';
import './LanguageToggle.css';

/** Toggles between English and Arabic; i18n updates <html dir/lang> on change. */
export function LanguageToggle({ className }: { className?: string }) {
  const { i18n, t } = useTranslation();
  const nextLanguage = i18n.language === 'ar' ? 'en' : 'ar';

  return (
    <button
      type="button"
      className={cx('lang-toggle', className)}
      onClick={() => void i18n.changeLanguage(nextLanguage)}
      aria-label={`Switch language to ${t('common.languageName')}`}
    >
      <Icon name="globe" size={18} />
      <span>{t('common.languageName')}</span>
    </button>
  );
}
