import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { cx } from '../lib/cx';
import { useLang } from '../lib/localize';
import { useCart } from '../context/CartContext';
import { useFavourites } from '../context/FavouritesContext';
import { getProviderById } from '../data/catalog';
import type { Product } from '../data/types';
import { Icon } from './Icon';
import { StarRating } from './StarRating';
import { PriceTag } from './PriceTag';
import { Badge } from './Badge';
import './ProductCard.css';

export function ProductCard({ product }: { product: Product }) {
  const { t } = useTranslation();
  const { tl } = useLang();
  const { add } = useCart();
  const { isFavourite, toggle } = useFavourites();
  const provider = getProviderById(product.providerId);
  const fav = isFavourite(product.id);

  return (
    <article className="pcard">
      <div className="pcard__media">
        <Link to={`/product/${product.id}`} className="pcard__imglink" aria-label={tl(product.name)}>
          <img src={product.image} alt={tl(product.name)} loading="lazy" />
        </Link>
        <span className="pcard__tags">
          {product.originalPrice != null && <Badge tone="deal">{t('shop.sale')}</Badge>}
          {!product.inStock && <Badge tone="neutral">{t('shop.soldOut')}</Badge>}
        </span>
        <button
          type="button"
          className={cx('pcard__fav', fav && 'is-active')}
          onClick={() => toggle(product.id)}
          aria-pressed={fav}
          aria-label={fav ? t('shop.removeFavourite') : t('shop.addFavourite')}
        >
          <Icon name={fav ? 'heart-filled' : 'heart'} size={18} />
        </button>
      </div>

      <div className="pcard__body">
        <Link to={`/product/${product.id}`} className="pcard__title">
          {tl(product.name)}
        </Link>
        {provider && (
          <Link to={`/store/${provider.id}`} className="pcard__provider">
            {provider.name}
          </Link>
        )}
        <StarRating value={product.rating} count={product.reviewCount} size={14} />
        <div className="pcard__footer">
          <PriceTag price={product.price} original={product.originalPrice} size="md" />
          <button
            type="button"
            className="pcard__add"
            onClick={() => add(product.id)}
            disabled={!product.inStock}
            aria-label={t('shop.addToCart')}
          >
            <Icon name="plus" size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
