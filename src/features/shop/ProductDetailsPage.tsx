import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Page } from '../../layouts/Page';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { StarRating } from '../../components/StarRating';
import { PriceTag } from '../../components/PriceTag';
import { QuantityStepper } from '../../components/QuantityStepper';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { Avatar } from '../../components/Avatar';
import { Card } from '../../components/Card';
import { SectionHeading } from '../../components/SectionHeading';
import { ProductCard } from '../../components/ProductCard';
import { ReviewCard } from '../../components/ReviewCard';
import { cx } from '../../lib/cx';
import { useLang } from '../../lib/localize';
import { useCart } from '../../context/CartContext';
import { useFavourites } from '../../context/FavouritesContext';
import { getProduct, getProductsByCategory, getProviderById } from '../../data/catalog';
import { getReviewsByProduct } from '../../data/reviews';
import './shop-pages.css';

export default function ProductDetailsPage() {
  const { id = '' } = useParams();
  const { t } = useTranslation();
  const { tl } = useLang();
  const { add } = useCart();
  const { isFavourite, toggle } = useFavourites();
  const [qty, setQty] = useState(1);

  const product = getProduct(id);
  if (!product) return <Navigate to="/home" replace />;

  const provider = getProviderById(product.providerId);
  const reviews = getReviewsByProduct(product.id);
  const related = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 5);
  const fav = isFavourite(product.id);

  return (
    <Page>
      <Breadcrumbs
        items={[
          { label: t('nav.home'), to: '/home' },
          { label: t(`categories.${product.category}`), to: `/category/${product.category}` },
          { label: tl(product.name) },
        ]}
      />

      <div className="pdp">
        <div className="pdp__media">
          <img src={product.image} alt={tl(product.name)} />
        </div>
        <div className="pdp__info">
          <h1 className="pdp__title">{tl(product.name)}</h1>
          {provider && (
            <Link to={`/store/${provider.id}`} className="pdp__provider">
              {provider.name}
            </Link>
          )}
          <StarRating value={product.rating} count={product.reviewCount} size={18} />
          <PriceTag price={product.price} original={product.originalPrice} size="lg" />
          <p className="pdp__desc">{tl(product.description)}</p>

          <div className="pdp__actions">
            <QuantityStepper value={qty} onChange={setQty} />
            <span className="pdp__buy">
              <Button fullWidth disabled={!product.inStock} onClick={() => add(product.id, qty)}>
                {product.inStock ? t('shop.addToCart') : t('shop.outOfStock')}
              </Button>
            </span>
            <button
              type="button"
              className={cx('pdp__fav', fav && 'is-active')}
              onClick={() => toggle(product.id)}
              aria-pressed={fav}
              aria-label={fav ? t('shop.removeFavourite') : t('shop.addFavourite')}
            >
              <Icon name={fav ? 'heart-filled' : 'heart'} size={22} />
            </button>
          </div>

          <div className="pdp__notes">
            <span className="pdp__note">
              <Icon name="package" size={18} />
              {t('product.shipping')}
            </span>
            <span className="pdp__note">
              <Icon name="check-circle" size={18} />
              {t('product.secure')}
            </span>
          </div>
        </div>
      </div>

      {provider && (
        <section className="shop-section">
          <SectionHeading title={t('product.aboutMaker')} />
          <Card className="maker">
            <Avatar src={provider.avatar} name={provider.name} size={64} />
            <div className="maker__body">
              <Link to={`/store/${provider.id}`} className="maker__name">
                {provider.name}
              </Link>
              <p className="maker__bio">{tl(provider.bio)}</p>
            </div>
            <Link to={`/store/${provider.id}`}>
              <Button variant="ghost">{t('product.visitStore')}</Button>
            </Link>
          </Card>
        </section>
      )}

      {reviews.length > 0 && (
        <section className="shop-section">
          <SectionHeading title={t('product.reviewsTitle')} />
          <div className="reviews-grid">
            {reviews.map((r) => (
              <ReviewCard key={r.id} review={r} />
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="shop-section">
          <SectionHeading title={t('product.relatedTitle')} />
          <div className="product-grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </Page>
  );
}
