import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '../../components/Button';
import ctaImage from '../../assets/shop/partner-cta.jpg';
import './home-sections.css';

/** "Become a Partner" call-to-action — links to the application page. */
export function PartnerCTA() {
  const { t } = useTranslation();
  return (
    <section className="pcta">
      <span className="pcta__blob" aria-hidden="true" />
      <div className="pcta__media" aria-hidden="true">
        <img src={ctaImage} alt="" loading="lazy" />
      </div>
      <div className="pcta__body">
        <h2 className="pcta__title">{t('home.ctaTitle')}</h2>
        <p className="pcta__text">{t('home.ctaText')}</p>
        <Link to="/partner">
          <Button>{t('home.ctaButton')}</Button>
        </Link>
      </div>
    </section>
  );
}
