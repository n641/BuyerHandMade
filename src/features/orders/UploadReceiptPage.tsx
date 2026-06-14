import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Page } from '../../layouts/Page';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { useOrders } from '../../context/OrdersContext';
import './orders.css';

export default function UploadReceiptPage() {
  const { id = '' } = useParams();
  const { t } = useTranslation();
  const { getOrder } = useOrders();
  const [preview, setPreview] = useState<string>();
  const [hasFile, setHasFile] = useState(false);
  const [done, setDone] = useState(false);

  const order = getOrder(id);
  if (!order) return <Navigate to="/orders" replace />;

  const onFile = (file: File | undefined) => {
    if (!file) return;
    setHasFile(true);
    setPreview(URL.createObjectURL(file));
  };

  return (
    <Page width="narrow">
      <div className="page-title">
        <h1>{t('receipt.title')}</h1>
        <p>{t('receipt.subtitle', { id: order.id })}</p>
      </div>

      {done ? (
        <Card className="success-card">
          <span className="success-card__icon">
            <Icon name="check-circle" size={40} />
          </span>
          <p>{t('receipt.success')}</p>
          <Link to={`/orders/${order.id}`}>
            <Button>{t('nav.orders')}</Button>
          </Link>
        </Card>
      ) : (
        <form
          className="receipt"
          onSubmit={(e) => {
            e.preventDefault();
            if (hasFile) setDone(true);
          }}
        >
          <label className="dropzone">
            {preview ? (
              <img className="dropzone__preview" src={preview} alt="" />
            ) : (
              <>
                <span className="dropzone__icon">
                  <Icon name="upload" size={32} />
                </span>
                <span className="dropzone__text">{t('receipt.dropzone')}</span>
                <span className="dropzone__hint">{t('receipt.formats')}</span>
              </>
            )}
            <input
              type="file"
              accept="image/png,image/jpeg"
              onChange={(e) => onFile(e.target.files?.[0])}
            />
          </label>
          {hasFile && (
            <button
              type="button"
              className="receipt__change"
              onClick={() => {
                setHasFile(false);
                setPreview(undefined);
              }}
            >
              {t('receipt.change')}
            </button>
          )}
          <Button type="submit" fullWidth disabled={!hasFile}>
            {t('receipt.submit')}
          </Button>
        </form>
      )}
    </Page>
  );
}
