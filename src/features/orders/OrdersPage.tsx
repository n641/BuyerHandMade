import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Page } from '../../layouts/Page';
import { Tabs } from '../../components/Tabs';
import { OrderCard } from '../../components/OrderCard';
import { useOrders } from '../../context/OrdersContext';
import type { OrderStatus } from '../../data/types';
import './orders.css';

type Filter = 'all' | OrderStatus;
const STATUSES: OrderStatus[] = ['awaiting-payment', 'verified', 'confirmed', 'completed', 'rejected'];

export default function OrdersPage() {
  const { t } = useTranslation();
  const { orders } = useOrders();
  const [filter, setFilter] = useState<Filter>('all');

  const tabs = [
    { id: 'all', label: t('orders.filterAll') },
    ...STATUSES.map((s) => ({ id: s, label: t(`orderStatus.${s}`) })),
  ];

  const filtered = useMemo(
    () => (filter === 'all' ? orders : orders.filter((o) => o.status === filter)),
    [filter, orders],
  );

  return (
    <Page>
      <div className="page-title">
        <h1>{t('orders.title')}</h1>
        <p>{t('orders.subtitle')}</p>
      </div>

      <div className="orders-tabs">
        <Tabs tabs={tabs} active={filter} onChange={(id) => setFilter(id as Filter)} ariaLabel={t('orders.title')} />
      </div>

      {filtered.length > 0 ? (
        <div className="orders-list">
          {filtered.map((o) => (
            <OrderCard key={o.id} order={o} />
          ))}
        </div>
      ) : (
        <p className="orders-empty">{t('orders.empty')}</p>
      )}
    </Page>
  );
}
