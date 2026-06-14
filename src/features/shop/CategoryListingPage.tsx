import { Navigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Page } from '../../layouts/Page';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { ProductCard } from '../../components/ProductCard';
import { getCategory, getProductsByCategory } from '../../data/catalog';
import './shop-pages.css';

export default function CategoryListingPage() {
  const { slug = '' } = useParams();
  const { t } = useTranslation();
  const category = getCategory(slug);

  if (!category) return <Navigate to="/home" replace />;

  const items = getProductsByCategory(slug);
  const name = t(`categories.${slug}`);

  return (
    <Page>
      <Breadcrumbs
        items={[{ label: t('nav.home'), to: '/home' }, { label: t('nav.categories') }, { label: name }]}
      />
      <div className="shop-head">
        <div>
          <h1 className="shop-head__title">{name}</h1>
          <p className="shop-head__count">{t('category.count', { count: items.length })}</p>
        </div>
      </div>
      <div className="product-grid">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </Page>
  );
}
