import { useState } from 'react';
import type { FormEvent, MouseEvent } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { cx } from '../lib/cx';
import { useCart } from '../context/CartContext';
import { useFavourites } from '../context/FavouritesContext';
import { useAuth } from '../context/AuthContext';
import { categories } from '../data/catalog';
import { currentUser } from '../data/user';
import { useLang } from '../lib/localize';
import { Logo } from './Logo';
import { Icon } from './Icon';
import { Avatar } from './Avatar';
import { LanguageToggle } from './LanguageToggle';
import './TopNavBar.css';

export function TopNavBar() {
  const { t } = useTranslation();
  const { tl } = useLang();
  const navigate = useNavigate();
  const cart = useCart();
  const favourites = useFavourites();
  const { isAuthenticated } = useAuth();
  const [query, setQuery] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  // Close the drawer when any link inside it is activated.
  const handleDrawerClick = (e: MouseEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest('a')) setDrawerOpen(false);
  };

  return (
    <header className="topnav">
      <div className="topnav__bar">
        <button
          type="button"
          className="topnav__menu"
          aria-label={t('nav.menu')}
          aria-expanded={drawerOpen}
          onClick={() => setDrawerOpen((v) => !v)}
        >
          <Icon name="menu" size={22} />
        </button>

        <Link to="/home" className="topnav__logo" aria-label={t('common.brand')}>
          <Logo height={36} />
        </Link>

        <form className="topnav__search" role="search" onSubmit={submitSearch}>
          <Icon name="search" size={18} className="topnav__search-icon" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('nav.searchPlaceholder')}
            aria-label={t('nav.search')}
          />
        </form>

        <nav className="topnav__links" aria-label={t('nav.primary')}>
          <NavLink to="/home" className="topnav__link">
            {t('nav.home')}
          </NavLink>
          <NavLink to="/orders" className="topnav__link">
            {t('nav.orders')}
          </NavLink>
        </nav>

        <div className="topnav__actions">
          <Link to="/favourites" className="topnav__icon" aria-label={t('nav.favourites')}>
            <Icon name="heart" size={22} />
            {favourites.count > 0 && <span className="topnav__badge">{favourites.count}</span>}
          </Link>
          <Link to="/cart" className="topnav__icon" aria-label={t('nav.cart')}>
            <Icon name="cart" size={22} />
            {cart.count > 0 && <span className="topnav__badge">{cart.count}</span>}
          </Link>
          {isAuthenticated ? (
            <Link to="/profile" className="topnav__avatar" aria-label={t('nav.profile')}>
              <Avatar src={currentUser.avatar} name={tl(currentUser.name)} size={36} />
            </Link>
          ) : (
            <Link to="/login" className="topnav__icon" aria-label={t('profile.login')}>
              <Icon name="user" size={22} />
            </Link>
          )}
          <LanguageToggle className="topnav__lang" />
        </div>
      </div>

      {drawerOpen && (
        <button
          type="button"
          className="topnav__scrim"
          aria-label={t('nav.close')}
          onClick={() => setDrawerOpen(false)}
        />
      )}
      <aside className={cx('topnav__drawer', drawerOpen && 'is-open')} onClick={handleDrawerClick}>
        <div className="topnav__drawer-head">
          <Logo height={32} />
          <button
            type="button"
            className="topnav__icon"
            aria-label={t('nav.close')}
            onClick={() => setDrawerOpen(false)}
          >
            <Icon name="x" size={22} />
          </button>
        </div>
        <nav className="topnav__drawer-nav" aria-label={t('nav.primary')}>
          <Link to="/home" className="topnav__draw-link"><Icon name="home" size={18} />{t('nav.home')}</Link>
          <Link to="/orders" className="topnav__draw-link"><Icon name="package" size={18} />{t('nav.orders')}</Link>
          <Link to="/favourites" className="topnav__draw-link"><Icon name="heart" size={18} />{t('nav.favourites')}</Link>
          <Link to="/profile" className="topnav__draw-link"><Icon name="user" size={18} />{t('nav.profile')}</Link>
          <Link to="/settings" className="topnav__draw-link"><Icon name="settings" size={18} />{t('nav.settings')}</Link>
          <Link to="/partner" className="topnav__draw-link"><Icon name="store" size={18} />{t('nav.partner')}</Link>
        </nav>
        <div className="topnav__drawer-cats">
          <p className="topnav__drawer-title">{t('nav.categories')}</p>
          {categories.map((c) => (
            <Link key={c.slug} to={`/category/${c.slug}`} className="topnav__cat">
              {t(`categories.${c.slug}`)}
            </Link>
          ))}
        </div>
        <div className="topnav__drawer-foot">
          <LanguageToggle />
        </div>
      </aside>
    </header>
  );
}
