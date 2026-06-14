import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Icon } from '../components/Icon';
import { Logo } from '../components/Logo';
import { LanguageToggle } from '../components/LanguageToggle';
import './AuthLayout.css';

export interface AuthVisual {
  illustration: string;
  alt: string;
  title: string;
  subtitle: string;
}

interface AuthLayoutProps {
  /** Artwork + copy shown on the decorative panel. */
  visual: AuthVisual;
  /** Show a "Back to login" link in the top chrome. */
  showBack?: boolean;
  /** The form card contents. */
  children: ReactNode;
}

/**
 * Split-screen auth shell: a decorative visual panel beside a form card.
 * Collapses to a single column under 900px and mirrors cleanly in RTL
 * (all spacing uses logical properties; the grid follows text direction).
 */
export function AuthLayout({ visual, showBack = false, children }: AuthLayoutProps) {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <div className="auth">
      <div className="auth__chrome">
        {showBack ? (
          <Link to="/login" className="auth__back">
            <Icon name="arrow-left" size={18} className="auth__back-icon" />
            <span>{t('common.backToLogin')}</span>
          </Link>
        ) : (
          <span />
        )}
        <LanguageToggle />
      </div>

      <div className="auth__grid">
        <aside className="auth__visual">
          <span className="auth__blob auth__blob--1" aria-hidden="true" />
          <span className="auth__blob auth__blob--2" aria-hidden="true" />
          <Icon name="sparkles" size={28} className="auth__spark auth__spark--1" />
          <Icon name="brush" size={26} className="auth__spark auth__spark--2" />

          <div className="auth__art">
            <img src={visual.illustration} alt={visual.alt} />
          </div>

          <div className="auth__visual-copy">
            <h2 className="auth__visual-title">{visual.title}</h2>
            <p className="auth__visual-sub">{visual.subtitle}</p>
          </div>

          <p className="auth__tagline">{t('common.tagline')}</p>
        </aside>

        <section className="auth__panel">
          <div className="auth__panel-inner">
            <div className="auth__card">
              <div className="auth__brand">
                <Logo />
              </div>
              {children}
            </div>
          </div>
          <footer className="auth__footer">{t('common.copyright', { year })}</footer>
        </section>
      </div>
    </div>
  );
}
