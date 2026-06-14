import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Page } from '../../layouts/Page';
import { ProductCard } from '../../components/ProductCard';
import { EmptyState } from '../../components/EmptyState';
import { Button } from '../../components/Button';
import { useFavourites } from '../../context/FavouritesContext';

export default function FavouritesPage() {
  const { t } = useTranslation();
  const { products, count } = useFavourites();

  if (count === 0) {
    return (
      <Page>
        <EmptyState
          icon="heart"
          title={t('favourites.emptyTitle')}
          message={t('favourites.emptyMessage')}
          action={
            <Link to="/home">
              <Button>{t('favourites.browse')}</Button>
            </Link>
          }
        />
      </Page>
    );
  }

  return (
    <Page>
      <div className="page-title">
        <h1>{t('favourites.title')}</h1>
        <p>{t('favourites.subtitle', { count })}</p>
      </div>
      <div className="product-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </Page>
  );
}
