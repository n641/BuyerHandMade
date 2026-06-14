import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { cx } from '../lib/cx';
import type { OrderStatus } from '../data/types';
import './ui.css';

type Tone = 'neutral' | 'success' | 'warn' | 'info' | 'danger' | 'deal';

export function Badge({ children, tone = 'neutral' }: { children: ReactNode; tone?: Tone }) {
  return <span className={cx('badge', `badge--${tone}`)}>{children}</span>;
}

const STATUS_TONE: Record<OrderStatus, Tone> = {
  verified: 'info',
  'awaiting-payment': 'warn',
  completed: 'success',
  confirmed: 'info',
  rejected: 'danger',
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  const { t } = useTranslation();
  return <Badge tone={STATUS_TONE[status]}>{t(`orderStatus.${status}`)}</Badge>;
}
