import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { formatPrice, useLang } from '../lib/localize';
import type { Order } from '../data/types';
import { StatusBadge } from './Badge';
import { Icon } from './Icon';
import './OrderCard.css';

export function OrderCard({ order }: { order: Order }) {
  const { t } = useTranslation();
  const { lang, tl } = useLang();
  const itemCount = order.items.reduce((s, i) => s + i.quantity, 0);
  const dateLabel = new Date(order.date).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <Link to={`/orders/${order.id}`} className="ocard">
      <div className="ocard__head">
        <div className="ocard__ids">
          <span className="ocard__id">{order.id}</span>
          <span className="ocard__date">{dateLabel}</span>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <div className="ocard__thumbs">
        {order.items.slice(0, 4).map((it) => (
          <img key={it.productId} src={it.image} alt={tl(it.name)} loading="lazy" />
        ))}
      </div>

      <div className="ocard__foot">
        <span className="ocard__meta">
          {order.provider} · {t('orders.itemsCount', { count: itemCount })}
        </span>
        <span className="ocard__total">{formatPrice(order.total, lang)}</span>
        <Icon name="chevron-right" size={18} className="ocard__chev" />
      </div>
    </Link>
  );
}
