import { useState } from 'react';
import type { FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Page } from '../../layouts/Page';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { TextField } from '../../components/TextField';
import { cx } from '../../lib/cx';
import { formatPrice, useLang } from '../../lib/localize';
import { useCart } from '../../context/CartContext';
import { useOrders } from '../../context/OrdersContext';
import { getProviderById } from '../../data/catalog';
import type { DeliveryType, Order, PaymentMethod } from '../../data/types';
import './checkout.css';

const SHIPPING = 40;

export default function CheckoutPage() {
  const { t } = useTranslation();
  const { lang, tl } = useLang();
  const navigate = useNavigate();
  const { lines, subtotal, clear } = useCart();
  const { placeOrder } = useOrders();

  const [payment, setPayment] = useState<PaymentMethod>('transfer');
  const [delivery, setDelivery] = useState<DeliveryType>('address');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [contact, setContact] = useState('');
  const [errors, setErrors] = useState<{ address?: string; notes?: string; contact?: string }>({});
  const [placed, setPlaced] = useState(false);

  // Empty cart bounces back — but not during the place (clearing the cart would
  // otherwise redirect here before the navigation to /order-placed lands).
  if (lines.length === 0 && !placed) return <Navigate to="/cart" replace />;

  const total = subtotal + SHIPPING;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!contact.trim()) next.contact = t('validation.required');
    if (delivery === 'address' && !address.trim()) next.address = t('validation.required');
    if (delivery === 'meetup' && !notes.trim()) next.notes = t('validation.required');
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const order: Order = {
      id: `HM-${String(Date.now()).slice(-5)}`,
      date: new Date().toISOString().slice(0, 10),
      // Transfer lands on AWAITING_PAYMENT (enables Upload Receipt); COD is confirmed.
      status: payment === 'transfer' ? 'awaiting-payment' : 'confirmed',
      provider: getProviderById(lines[0].product.providerId)?.name ?? 'HandMade',
      items: lines.map(({ product, quantity }) => ({
        productId: product.id,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity,
      })),
      subtotal,
      shipping: SHIPPING,
      total,
      paymentMethod: payment,
      deliveryType: delivery,
      deliveryAddress: delivery === 'address' ? address.trim() : undefined,
      deliveryNotes: delivery === 'meetup' ? notes.trim() : undefined,
      deliveryContact: contact.trim(),
    };
    setPlaced(true);
    placeOrder(order);
    clear();
    navigate('/order-placed', { replace: true, state: { id: order.id, paymentMethod: payment } });
  };

  return (
    <Page>
      <div className="page-title">
        <h1>{t('checkout.title')}</h1>
      </div>

      <form className="checkout" onSubmit={submit}>
        <div className="checkout__main">
          <Card className="checkout__block">
            <h2>{t('checkout.payment')}</h2>
            <div className="opt-group">
              {(['transfer', 'cod'] as PaymentMethod[]).map((m) => (
                <label key={m} className={cx('opt', payment === m && 'is-selected')}>
                  <input type="radio" name="payment" value={m} checked={payment === m} onChange={() => setPayment(m)} />
                  <span className="opt__body">
                    <span className="opt__title">{t(m === 'transfer' ? 'checkout.transfer' : 'checkout.cod')}</span>
                    <span className="opt__hint">{t(m === 'transfer' ? 'checkout.transferHint' : 'checkout.codHint')}</span>
                  </span>
                </label>
              ))}
            </div>
          </Card>

          <Card className="checkout__block">
            <h2>{t('checkout.delivery')}</h2>
            <div className="opt-group opt-group--row">
              {(['address', 'meetup'] as DeliveryType[]).map((d) => (
                <label key={d} className={cx('opt', delivery === d && 'is-selected')}>
                  <input type="radio" name="delivery" value={d} checked={delivery === d} onChange={() => setDelivery(d)} />
                  <span className="opt__body">
                    <span className="opt__title">{t(d === 'address' ? 'checkout.address' : 'checkout.meetup')}</span>
                  </span>
                </label>
              ))}
            </div>

            {delivery === 'address' ? (
              <div className="field">
                <label className="field__label" htmlFor="addr">{t('checkout.addressLabel')}</label>
                <textarea
                  id="addr"
                  className={cx('checkout__textarea', errors.address && 'has-error')}
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={t('checkout.addressPlaceholder')}
                />
                {errors.address && <p className="field__error" role="alert">{errors.address}</p>}
              </div>
            ) : (
              <div className="field">
                <label className="field__label" htmlFor="meet">{t('checkout.meetupLabel')}</label>
                <textarea
                  id="meet"
                  className={cx('checkout__textarea', errors.notes && 'has-error')}
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t('checkout.meetupPlaceholder')}
                />
                {errors.notes && <p className="field__error" role="alert">{errors.notes}</p>}
              </div>
            )}

            <TextField
              label={t('checkout.contact')}
              name="contact"
              type="tel"
              inputMode="tel"
              icon="phone"
              placeholder={t('common.phonePlaceholder')}
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              error={errors.contact}
            />
          </Card>
        </div>

        <Card className="checkout__summary">
          <h2>{t('checkout.summaryTitle')}</h2>
          <ul className="checkout__items">
            {lines.map(({ product, quantity }) => (
              <li key={product.id} className="checkout__item">
                <img src={product.image} alt={tl(product.name)} />
                <span className="checkout__item-name">
                  {tl(product.name)} × {quantity}
                </span>
                <span className="checkout__item-price">{formatPrice(product.price * quantity, lang)}</span>
              </li>
            ))}
          </ul>
          <div className="ck-row">
            <span>{t('cart.subtotal')}</span>
            <span>{formatPrice(subtotal, lang)}</span>
          </div>
          <div className="ck-row">
            <span>{t('cart.shipping')}</span>
            <span>{formatPrice(SHIPPING, lang)}</span>
          </div>
          <div className="ck-row ck-row--total">
            <span>{t('cart.total')}</span>
            <span>{formatPrice(total, lang)}</span>
          </div>
          <Button type="submit" fullWidth>{t('checkout.place')}</Button>
        </Card>
      </form>
    </Page>
  );
}
