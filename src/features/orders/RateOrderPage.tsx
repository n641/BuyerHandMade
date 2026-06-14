import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Page } from '../../layouts/Page';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { StarRating } from '../../components/StarRating';
import { useOrders } from '../../context/OrdersContext';
import './orders.css';

export default function RateOrderPage() {
  const { id = '' } = useParams();
  const { t } = useTranslation();
  const { getOrder } = useOrders();
  const [rating, setRating] = useState(0);
  const [text, setText] = useState('');
  const [done, setDone] = useState(false);

  const order = getOrder(id);
  if (!order) return <Navigate to="/orders" replace />;

  return (
    <Page width="narrow">
      <div className="page-title">
        <h1>{t('rate.title')}</h1>
        <p>{t('rate.subtitle', { provider: order.provider })}</p>
      </div>

      {done ? (
        <Card className="success-card">
          <span className="success-card__icon">
            <Icon name="check-circle" size={40} />
          </span>
          <p>{t('rate.success')}</p>
          <Link to={`/orders/${order.id}`}>
            <Button>{t('nav.orders')}</Button>
          </Link>
        </Card>
      ) : (
        <Card className="rate">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (rating > 0) setDone(true);
            }}
          >
            <div className="rate__field">
              <label>{t('rate.yourRating')}</label>
              <StarRating value={rating} size={34} interactive onChange={setRating} />
            </div>
            <div className="rate__field">
              <label htmlFor="review">{t('rate.reviewLabel')}</label>
              <textarea
                id="review"
                rows={5}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={t('rate.reviewPlaceholder')}
              />
            </div>
            <Button type="submit" fullWidth disabled={rating === 0}>
              {t('rate.submit')}
            </Button>
          </form>
        </Card>
      )}
    </Page>
  );
}
