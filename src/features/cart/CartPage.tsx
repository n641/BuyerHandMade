import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Page } from '../../layouts/Page';
import { EmptyState } from '../../components/EmptyState';
import { Button } from '../../components/Button';
import { QuantityStepper } from '../../components/QuantityStepper';
import { PriceTag } from '../../components/PriceTag';
import { Card } from '../../components/Card';
import { Icon } from '../../components/Icon';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { formatPrice, useLang } from '../../lib/localize';
import './CartPage.css';

const SHIPPING = 40;

export default function CartPage() {
  const { t } = useTranslation();
  const { lang, tl } = useLang();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { lines, subtotal, setQty, remove } = useCart();

  // Guests must log in before checking out; remember the checkout intent.
  const goToCheckout = () =>
    isAuthenticated
      ? navigate('/checkout')
      : navigate('/login', { state: { from: '/checkout' } });

  if (lines.length === 0) {
    return (
      <Page>
        <EmptyState
          icon="cart"
          title={t('cart.emptyTitle')}
          message={t('cart.emptyMessage')}
          action={
            <Link to="/home">
              <Button>{t('shop.continueShopping')}</Button>
            </Link>
          }
        />
      </Page>
    );
  }

  return (
    <Page>
      <div className="page-title">
        <h1>{t('cart.title')}</h1>
      </div>

      <div className="cart">
        <ul className="cart__items">
          {lines.map(({ product, quantity }) => (
            <li key={product.id} className="cart__item">
              <Link to={`/product/${product.id}`} className="cart__thumb">
                <img src={product.image} alt={tl(product.name)} />
              </Link>
              <div className="cart__info">
                <Link to={`/product/${product.id}`} className="cart__name">
                  {tl(product.name)}
                </Link>
                <PriceTag price={product.price} size="sm" />
              </div>
              <div className="cart__controls">
                <QuantityStepper value={quantity} onChange={(q) => setQty(product.id, q)} />
                <button
                  type="button"
                  className="cart__remove"
                  onClick={() => remove(product.id)}
                  aria-label={t('cart.remove')}
                >
                  <Icon name="trash" size={18} />
                </button>
              </div>
              <span className="cart__line-total">{formatPrice(product.price * quantity, lang)}</span>
            </li>
          ))}
        </ul>

        <Card className="cart__summary">
          <h2>{t('cart.summary')}</h2>
          <div className="summary__row">
            <span>{t('cart.subtotal')}</span>
            <span>{formatPrice(subtotal, lang)}</span>
          </div>
          <div className="summary__row">
            <span>{t('cart.shipping')}</span>
            <span>{formatPrice(SHIPPING, lang)}</span>
          </div>
          <div className="summary__row summary__row--total">
            <span>{t('cart.total')}</span>
            <span>{formatPrice(subtotal + SHIPPING, lang)}</span>
          </div>
          <Button fullWidth onClick={goToCheckout}>
            {isAuthenticated ? t('cart.checkout') : t('checkout.loginRequired')}
          </Button>
        </Card>
      </div>
    </Page>
  );
}
