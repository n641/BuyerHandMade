import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Page } from '../../layouts/Page';
import { Card } from '../../components/Card';
import { TextField } from '../../components/TextField';
import { Button } from '../../components/Button';
import { Icon, type IconName } from '../../components/Icon';
import './account.css';

export default function BecomePartnerPage() {
  const { t } = useTranslation();
  const [shop, setShop] = useState('');
  const [craft, setCraft] = useState('');
  const [about, setAbout] = useState('');
  const [done, setDone] = useState(false);

  const benefits: { icon: IconName; title: string; text: string }[] = [
    { icon: 'store', title: t('partner.benefit1Title'), text: t('partner.benefit1') },
    { icon: 'package', title: t('partner.benefit2Title'), text: t('partner.benefit2') },
    { icon: 'sparkles', title: t('partner.benefit3Title'), text: t('partner.benefit3') },
  ];

  return (
    <Page width="narrow">
      <div className="page-title">
        <h1>{t('partner.title')}</h1>
        <p>{t('partner.subtitle')}</p>
      </div>

      <div className="partner-benefits">
        {benefits.map((b) => (
          <Card key={b.title} className="partner-benefit">
            <span className="partner-benefit__icon">
              <Icon name={b.icon} size={24} />
            </span>
            <h3>{b.title}</h3>
            <p>{b.text}</p>
          </Card>
        ))}
      </div>

      {done ? (
        <p className="notice notice--success" role="status">
          {t('partner.success')}
        </p>
      ) : (
        <Card className="partner-form-card">
          <h2>{t('partner.formTitle')}</h2>
          <form
            className="partner-form"
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
          >
            <TextField label={t('partner.shopName')} name="shop" icon="store" value={shop} onChange={(e) => setShop(e.target.value)} required />
            <TextField label={t('partner.craftType')} name="craft" value={craft} onChange={(e) => setCraft(e.target.value)} required />
            <div className="field">
              <label className="field__label" htmlFor="about">
                {t('partner.about')}
              </label>
              <textarea
                id="about"
                className="partner-about"
                rows={4}
                value={about}
                onChange={(e) => setAbout(e.target.value)}
              />
            </div>
            <Button type="submit" fullWidth>
              {t('partner.submit')}
            </Button>
          </form>
        </Card>
      )}
    </Page>
  );
}
