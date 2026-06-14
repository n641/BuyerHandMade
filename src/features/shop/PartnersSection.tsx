import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { providers } from '../../data/catalog';
import './home-sections.css';

/** "Our Artisan Partners" — provider logos linking to their storefronts. */
export function PartnersSection() {
  const { t } = useTranslation();
  return (
    <section className="partners">
      <h2 className="partners__title">{t('home.partnersTitle')}</h2>
      <div className="partners__row">
        {providers.map((p) => (
          <Link key={p.id} to={`/store/${p.id}`} className="partners__item">
            <span className="partners__logo">
              <img src={p.avatar} alt="" loading="lazy" />
            </span>
            <span className="partners__name">{p.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
