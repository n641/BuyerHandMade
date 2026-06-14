import { useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Page } from '../../layouts/Page';
import { Avatar } from '../../components/Avatar';
import { Tabs } from '../../components/Tabs';
import { ProductCard } from '../../components/ProductCard';
import { ReviewCard } from '../../components/ReviewCard';
import { StarRating } from '../../components/StarRating';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { useLang } from '../../lib/localize';
import { getProductsByProvider, getProviderById } from '../../data/catalog';
import { reviews as allReviews } from '../../data/reviews';
import './shop-pages.css';

export default function ProviderStorefrontPage() {
  const { id = '' } = useParams();
  const { t } = useTranslation();
  const { tl } = useLang();
  const [tab, setTab] = useState('products');

  const provider = getProviderById(id);
  if (!provider) return <Navigate to="/home" replace />;

  const items = getProductsByProvider(id);
  const productIds = new Set(items.map((p) => p.id));
  const providerReviews = allReviews.filter((r) => productIds.has(r.productId));

  return (
    <Page>
      <div className="store-banner">
        <img src={provider.banner} alt="" />
      </div>
      <div className="store-head">
        <Avatar src={provider.avatar} name={provider.name} size={96} className="store-head__avatar" />
        <div className="store-head__body">
          <h1 className="store-head__name">{provider.name}</h1>
          <div className="store-head__meta">
            <span>
              <Icon name="map-pin" size={16} />
              {tl(provider.location)}
            </span>
            <span>
              <StarRating value={provider.rating} size={14} /> {provider.rating}
            </span>
            <span>
              <Icon name="package" size={16} />
              {t('storefront.productCount', { count: provider.productCount })}
            </span>
            <span>{t('storefront.joined', { year: provider.joinedYear })}</span>
          </div>
        </div>
        <Button variant="ghost">{t('storefront.follow')}</Button>
      </div>

      <p className="store-bio">{tl(provider.bio)}</p>

      <div className="store-tabs">
        <Tabs
          tabs={[
            { id: 'products', label: t('storefront.products') },
            { id: 'reviews', label: t('storefront.reviews') },
          ]}
          active={tab}
          onChange={setTab}
        />
      </div>

      {tab === 'products' ? (
        <div className="product-grid">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="reviews-grid">
          {providerReviews.map((r) => (
            <ReviewCard key={r.id} review={r} />
          ))}
        </div>
      )}
    </Page>
  );
}
