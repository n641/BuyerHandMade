import { Link, Navigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Page } from '../../layouts/Page';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { StatusBadge } from '../../components/Badge';
import { Icon } from '../../components/Icon';
import { formatPrice, useLang } from '../../lib/localize';
import { useOrders } from '../../context/OrdersContext';
import { currentUser } from '../../data/user';
import './orders.css';

const SHIPPING = 40;

export default function OrderDetailPage() {
  const { id = '' } = useParams();
  const { t } = useTranslation();
  const { lang, tl } = useLang();
  const { getOrder } = useOrders();

  const order = getOrder(id);
  if (!order) return <Navigate to="/orders" replace />;

  const dateLabel = new Date(order.date).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <Page>
      <div className="od-head">
        <div>
          <h1>{order.id}</h1>
          <p>{t('orderDetail.placedOn', { date: dateLabel })}</p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <div className="od">
        <div className="od-main">
          <Card className="od-block">
            <h2>{t('orderDetail.items')}</h2>
            <ul className="od-items">
              {order.items.map((it) => (
                <li key={it.productId} className="od-item">
                  <img src={it.image} alt={tl(it.name)} />
                  <div className="od-item__info">
                    <span className="od-item__name">{tl(it.name)}</span>
                    <span className="od-item__qty">× {it.quantity}</span>
                  </div>
                  <span className="od-item__price">{formatPrice(it.price * it.quantity, lang)}</span>
                </li>
              ))}
            </ul>
          </Card>

          {order.deliveryType ? (
            <Card className="od-block">
              <h2>{t('orderDetail.paymentDelivery')}</h2>
              <div className="od-kv">
                <span>{t('checkout.payment')}</span>
                <span>{t(order.paymentMethod === 'cod' ? 'checkout.cod' : 'checkout.transfer')}</span>
              </div>
              <div className="od-kv">
                <span>{t(order.deliveryType === 'meetup' ? 'checkout.meetup' : 'checkout.addressLabel')}</span>
                <span>{order.deliveryType === 'meetup' ? order.deliveryNotes : order.deliveryAddress}</span>
              </div>
              {order.deliveryContact && (
                <div className="od-kv">
                  <span>{t('checkout.contact')}</span>
                  <span>{order.deliveryContact}</span>
                </div>
              )}
            </Card>
          ) : (
            <Card className="od-block">
              <h2>{t('orderDetail.shippingTo')}</h2>
              <p className="od-address">
                <Icon name="map-pin" size={18} />
                <span>
                  {tl(currentUser.name)}
                  <br />
                  {tl(currentUser.address.line1)}, {tl(currentUser.address.city)}
                  <br />
                  {currentUser.address.phone}
                </span>
              </p>
            </Card>
          )}
        </div>

        <Card className="od-summary">
          <h2>{t('orderDetail.summary')}</h2>
          <div className="od-row">
            <span>{t('cart.subtotal')}</span>
            <span>{formatPrice(order.subtotal, lang)}</span>
          </div>
          <div className="od-row">
            <span>{t('cart.shipping')}</span>
            <span>{formatPrice(SHIPPING, lang)}</span>
          </div>
          <div className="od-row od-row--total">
            <span>{t('cart.total')}</span>
            <span>{formatPrice(order.total, lang)}</span>
          </div>

          {order.status === 'awaiting-payment' && (
            <Link to={`/orders/${order.id}/receipt`}>
              <Button fullWidth>{t('orderDetail.uploadReceipt')}</Button>
            </Link>
          )}
          {order.status === 'completed' && (
            <Link to={`/orders/${order.id}/rate`}>
              <Button fullWidth variant="ghost">{t('orderDetail.rateOrder')}</Button>
            </Link>
          )}
        </Card>
      </div>
    </Page>
  );
}
