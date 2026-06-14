import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Page } from '../../layouts/Page';
import { Card } from '../../components/Card';
import { Avatar } from '../../components/Avatar';
import { Button } from '../../components/Button';
import { Icon, type IconName } from '../../components/Icon';
import { useLang } from '../../lib/localize';
import { useAuth } from '../../context/AuthContext';
import { useFavourites } from '../../context/FavouritesContext';
import { useOrders } from '../../context/OrdersContext';
import { currentUser } from '../../data/user';
import './account.css';

export default function ProfilePage() {
  const { t } = useTranslation();
  const { tl } = useLang();
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();
  const { count: favCount } = useFavourites();
  const { orders } = useOrders();

  // Guest: prompt to log in / sign up — no account options.
  if (!isAuthenticated) {
    return (
      <Page width="narrow">
        <Card className="guest-card">
          <span className="guest-card__icon">
            <Icon name="user" size={40} />
          </span>
          <h1>{t('profile.guestTitle')}</h1>
          <p>{t('profile.guestMessage')}</p>
          <div className="guest-card__actions">
            <Link to="/login">
              <Button>{t('profile.login')}</Button>
            </Link>
            <Link to="/signup">
              <Button variant="ghost">{t('profile.signup')}</Button>
            </Link>
          </div>
        </Card>
      </Page>
    );
  }

  const menu: { to: string; icon: IconName; label: string }[] = [
    { to: '/profile/edit', icon: 'edit', label: t('profile.editProfile') },
    { to: '/orders', icon: 'package', label: t('nav.orders') },
    { to: '/favourites', icon: 'heart', label: t('nav.favourites') },
    { to: '/settings', icon: 'settings', label: t('nav.settings') },
    { to: '/partner', icon: 'store', label: t('nav.partner') },
  ];

  const handleLogout = () => {
    logout();
    navigate('/home');
  };

  return (
    <Page width="narrow">
      <Card className="profile-head">
        <Avatar src={currentUser.avatar} name={tl(currentUser.name)} size={80} />
        <div className="profile-head__info">
          <h1>{tl(currentUser.name)}</h1>
          <p>{t('profile.memberSince', { year: currentUser.memberSince })}</p>
        </div>
        <Link to="/profile/edit">
          <Button variant="ghost">{t('profile.editProfile')}</Button>
        </Link>
      </Card>

      <div className="profile-stats">
        <Card className="stat">
          <span className="stat__num">{orders.length}</span>
          <span className="stat__label">{t('profile.ordersCount')}</span>
        </Card>
        <Card className="stat">
          <span className="stat__num">{favCount}</span>
          <span className="stat__label">{t('profile.favouritesCount')}</span>
        </Card>
      </div>

      <Card className="profile-block">
        <h2>{t('profile.contact')}</h2>
        <p className="profile-line">
          <Icon name="mail" size={18} />
          {currentUser.email}
        </p>
        <p className="profile-line">
          <Icon name="phone" size={18} />
          {currentUser.phone}
        </p>
      </Card>

      <Card className="profile-block">
        <h2>{t('profile.address')}</h2>
        <p className="profile-line">
          <Icon name="map-pin" size={18} />
          {tl(currentUser.address.line1)}, {tl(currentUser.address.city)}
        </p>
      </Card>

      <nav className="profile-menu">
        {menu.map((m) => (
          <Link key={m.to} to={m.to} className="profile-menu__item">
            <Icon name={m.icon} size={20} />
            <span>{m.label}</span>
            <Icon name="chevron-right" size={18} className="profile-menu__chev" />
          </Link>
        ))}
      </nav>

      <Button variant="ghost" fullWidth onClick={handleLogout}>
        <Icon name="logout" size={18} />
        {t('profile.logout')}
      </Button>
    </Page>
  );
}
