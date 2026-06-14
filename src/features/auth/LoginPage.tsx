import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import { AuthLayout } from '../../layouts/AuthLayout';
import { AuthFormHeader } from './AuthFormHeader';
import { TextField } from '../../components/TextField';
import { PasswordField } from '../../components/PasswordField';
import { Button } from '../../components/Button';
import { isValidEmail } from '../../lib/validation';
import illustration from '../../assets/auth/illustration-knitting.png';
import './auth-forms.css';

export default function LoginPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const from = (location.state as { from?: string } | null)?.from ?? '/home';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!email.trim()) next.email = t('validation.required');
    else if (!isValidEmail(email)) next.email = t('validation.email');
    if (!password) next.password = t('validation.required');

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    // UI-only: simulate a request, mark authenticated, then continue where intended.
    setSubmitting(true);
    window.setTimeout(() => {
      login();
      navigate(from, { replace: true });
    }, 700);
  };

  return (
    <AuthLayout
      visual={{
        illustration,
        alt: t('login.visualTitle'),
        title: t('login.visualTitle'),
        subtitle: t('login.visualSubtitle'),
      }}
    >
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <AuthFormHeader title={t('login.title')} subtitle={t('login.subtitle')} />

        <div className="auth-form__fields">
          <TextField
            label={t('common.email')}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            icon="mail"
            placeholder={t('common.emailPlaceholder')}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
          />
          <PasswordField
            label={t('common.password')}
            name="password"
            autoComplete="current-password"
            placeholder={t('common.passwordPlaceholder')}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
          />
        </div>

        <div className="auth-form__row auth-form__row--end">
          <Link to="/forgot-password">{t('login.forgot')}</Link>
        </div>

        <Button type="submit" fullWidth loading={submitting}>
          {t('login.submit')}
        </Button>

        <p className="auth-form__alt">
          {t('login.noAccount')}
          <Link to="/signup">{t('login.signupLink')}</Link>
        </p>
      </form>
    </AuthLayout>
  );
}
