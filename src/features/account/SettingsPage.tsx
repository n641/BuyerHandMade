import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Page } from '../../layouts/Page';
import { Card } from '../../components/Card';
import { Switch } from '../../components/Switch';
import { Icon } from '../../components/Icon';
import { LanguageToggle } from '../../components/LanguageToggle';
import { useAuth } from '../../context/AuthContext';
import './account.css';

export default function SettingsPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();
  const [push, setPush] = useState(true);
  const [emailUpdates, setEmailUpdates] = useState(true);
  const [orderUpdates, setOrderUpdates] = useState(true);

  return (
    <Page width="narrow">
      <div className="page-title">
        <h1>{t('settings.title')}</h1>
      </div>

      <Card className="settings-group">
        <h2>{t('settings.preferences')}</h2>
        <div className="settings-row">
          <span>{t('settings.language')}</span>
          <LanguageToggle />
        </div>
      </Card>

      <Card className="settings-group">
        <h2>{t('settings.notifications')}</h2>
        <div className="settings-row">
          <span>{t('settings.pushNotifs')}</span>
          <Switch checked={push} onChange={setPush} label={t('settings.pushNotifs')} />
        </div>
        <div className="settings-row">
          <span>{t('settings.emailNotifs')}</span>
          <Switch checked={emailUpdates} onChange={setEmailUpdates} label={t('settings.emailNotifs')} />
        </div>
        <div className="settings-row">
          <span>{t('settings.orderUpdates')}</span>
          <Switch checked={orderUpdates} onChange={setOrderUpdates} label={t('settings.orderUpdates')} />
        </div>
      </Card>

      <Card className="settings-group">
        <h2>{t('settings.account')}</h2>
        {isAuthenticated ? (
          <>
            <Link to="/forgot-password" className="settings-link">
              <Icon name="lock" size={18} />
              <span>{t('settings.changePassword')}</span>
              <Icon name="chevron-right" size={18} className="settings-link__chev" />
            </Link>
            <button
              type="button"
              className="settings-link"
              onClick={() => {
                logout();
                navigate('/home');
              }}
            >
              <Icon name="logout" size={18} />
              <span>{t('settings.logout')}</span>
            </button>
            <button type="button" className="settings-link settings-link--danger">
              <Icon name="trash" size={18} />
              <span>{t('settings.deleteAccount')}</span>
            </button>
          </>
        ) : (
          <Link to="/login" className="settings-link">
            <Icon name="logout" size={18} />
            <span>{t('profile.login')}</span>
            <Icon name="chevron-right" size={18} className="settings-link__chev" />
          </Link>
        )}
      </Card>
    </Page>
  );
}
