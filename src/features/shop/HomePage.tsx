import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Page } from '../../layouts/Page';
import { SectionHeading } from '../../components/SectionHeading';
import { CategoryCard } from '../../components/CategoryCard';
import { ProductCard } from '../../components/ProductCard';
import { Button } from '../../components/Button';
import { PartnersSection } from './PartnersSection';
import { PartnerCTA } from './PartnerCTA';
import { categories, getDeals, products } from '../../data/catalog';
import heroImage from '../../assets/shop/hero-crafts.jpg';
import './HomePage.css';

export default function HomePage() {
  const { t } = useTranslation();
  const deals = getDeals();
  const featured = products.slice(0, 10);

  return (
    <Page>
      <section className="home-hero">
        <div className="home-hero__bg">
          <img src={heroImage} alt="" />
        </div>
        <div className="home-hero__content">
          <h1>{t('home.heroTitle')}</h1>
          <p>{t('home.heroSubtitle')}</p>
          <Link to="/search">
            <Button>{t('home.heroCta')}</Button>
          </Link>
        </div>
      </section>

      <section className="home-section">
        <SectionHeading title={t('home.categoriesTitle')} />
        <div className="home-categories">
          {categories.map((c) => (
            <CategoryCard key={c.slug} category={c} />
          ))}
        </div>
      </section>

      {deals.length > 0 && (
        <section className="home-section">
          <SectionHeading title={t('home.dealsTitle')} to="/search" />
          <div className="product-grid">
            {deals.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <section className="home-section">
        <SectionHeading title={t('home.featuredTitle')} to="/search" />
        <div className="product-grid">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <div className="home-section">
        <PartnersSection />
      </div>
      <div className="home-section">
        <PartnerCTA />
      </div>
    </Page>
  );
}
