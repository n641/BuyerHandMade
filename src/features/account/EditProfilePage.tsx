import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Page } from '../../layouts/Page';
import { Card } from '../../components/Card';
import { TextField } from '../../components/TextField';
import { Button } from '../../components/Button';
import { Avatar } from '../../components/Avatar';
import { Icon } from '../../components/Icon';
import { useLang } from '../../lib/localize';
import { currentUser } from '../../data/user';
import './account.css';

export default function EditProfilePage() {
  const { t } = useTranslation();
  const { tl } = useLang();
  const navigate = useNavigate();

  const [name, setName] = useState(tl(currentUser.name));
  const [email, setEmail] = useState(currentUser.email);
  const [phone, setPhone] = useState(currentUser.phone);
  const [address, setAddress] = useState(tl(currentUser.address.line1));
  const [city, setCity] = useState(tl(currentUser.address.city));
  const [saved, setSaved] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSaved(true);
  };

  return (
    <Page width="narrow">
      <div className="page-title">
        <h1>{t('editProfile.title')}</h1>
      </div>

      {saved && (
        <p className="notice notice--success" role="status">
          {t('editProfile.success')}
        </p>
      )}

      <Card className="edit-card">
        <div className="edit-avatar">
          <Avatar src={currentUser.avatar} name={name} size={88} />
          <button type="button" className="edit-avatar__btn">
            <Icon name="camera" size={16} />
            {t('editProfile.changePhoto')}
          </button>
        </div>

        <form className="edit-form" onSubmit={submit}>
          <TextField label={t('common.fullName')} name="name" icon="user" value={name} onChange={(e) => setName(e.target.value)} />
          <TextField label={t('common.email')} name="email" type="email" icon="mail" value={email} onChange={(e) => setEmail(e.target.value)} />
          <TextField label={t('common.phone')} name="phone" type="tel" icon="phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <TextField label={t('editProfile.address')} name="address" icon="map-pin" value={address} onChange={(e) => setAddress(e.target.value)} />
          <TextField label={t('editProfile.city')} name="city" value={city} onChange={(e) => setCity(e.target.value)} />
          <div className="edit-actions">
            <Button type="submit">{t('editProfile.save')}</Button>
            <Button type="button" variant="ghost" onClick={() => navigate('/profile')}>
              {t('editProfile.cancel')}
            </Button>
          </div>
        </form>
      </Card>
    </Page>
  );
}
