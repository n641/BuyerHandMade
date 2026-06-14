import { Link, Navigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Page } from '../../layouts/Page';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import './checkout.css';

interface PlacedState {
  id?: string;
  paymentMethod?: string;
}

export default function OrderPlacedPage() {
  const { t } = useTranslation();
  const { state } = useLocation() as { state: PlacedState | null };

  if (!state?.id) return <Navigate to="/home" replace />;

  return (
    <Page width="narrow">
      <div className="placed">
        <span className="placed__icon">
          <Icon name="check-circle" size={48} />
        </span>
        <h1>{t('orderPlaced.title')}</h1>
        <p className="placed__sub">{t('orderPlaced.subtitle', { id: state.id })}</p>
        <p className="placed__note">
          {t(state.paymentMethod === 'cod' ? 'orderPlaced.codNote' : 'orderPlaced.transferNote')}
        </p>
        <div className="placed__actions">
          <Link to={`/orders/${state.id}`}>
            <Button>{t('orderPlaced.viewOrder')}</Button>
          </Link>
          <Link to="/home">
            <Button variant="ghost">{t('shop.continueShopping')}</Button>
          </Link>
        </div>
      </div>
    </Page>
  );
}
