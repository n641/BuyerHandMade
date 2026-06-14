import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trans, useTranslation } from 'react-i18next';
import { AuthLayout } from '../../layouts/AuthLayout';
import { AuthFormHeader } from './AuthFormHeader';
import { TextField } from '../../components/TextField';
import { PasswordField } from '../../components/PasswordField';
import { Button } from '../../components/Button';
import { isStrongEnough, isValidEmail } from '../../lib/validation';
import illustration from '../../assets/auth/illustration-pottery.jpg';
import './auth-forms.css';

interface SignupErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirm?: string;
  terms?: string;
}

export default function SignupPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<SignupErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: SignupErrors = {};
    if (!fullName.trim()) next.fullName = t('validation.fullName');
    if (!email.trim()) next.email = t('validation.required');
    else if (!isValidEmail(email)) next.email = t('validation.email');
    if (!phone.trim()) next.phone = t('validation.required');
    if (!password) next.password = t('validation.required');
    else if (!isStrongEnough(password)) next.password = t('validation.minPassword');
    if (confirm !== password) next.confirm = t('validation.passwordMatch');
    if (!agree) next.terms = t('validation.terms');

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    // UI-only: hand off to email verification, carrying the address forward.
    window.setTimeout(() => {
      navigate('/verify-email', { state: { email, next: '/login' } });
    }, 600);
  };

  return (
    <AuthLayout
      visual={{
        illustration,
        alt: t('signup.visualTitle'),
        title: t('signup.visualTitle'),
        subtitle: t('signup.visualSubtitle'),
      }}
    >
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <AuthFormHeader title={t('signup.title')} subtitle={t('signup.subtitle')} />

        <div className="auth-form__fields">
          <TextField
            label={t('common.fullName')}
            name="name"
            autoComplete="name"
            icon="user"
            placeholder={t('common.fullNamePlaceholder')}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            error={errors.fullName}
          />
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
          <TextField
            label={t('common.phone')}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            icon="phone"
            placeholder={t('common.phonePlaceholder')}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            error={errors.phone}
          />
          <div className="auth-form__grid-2">
            <PasswordField
              label={t('common.password')}
              name="new-password"
              autoComplete="new-password"
              placeholder={t('common.passwordPlaceholder')}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
            />
            <PasswordField
              label={t('signup.confirmPassword')}
              name="confirm-password"
              autoComplete="new-password"
              placeholder={t('common.passwordPlaceholder')}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              error={errors.confirm}
            />
          </div>
        </div>

        <div>
          <label className="auth-terms">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
            />
            <span>
              <Trans
                i18nKey="signup.terms"
                components={{ terms: <a href="#" />, privacy: <a href="#" /> }}
              />
            </span>
          </label>
          {errors.terms && (
            <p className="field__error" role="alert" style={{ marginBlockStart: 8 }}>
              {errors.terms}
            </p>
          )}
        </div>

        <Button type="submit" fullWidth loading={submitting}>
          {t('signup.submit')}
        </Button>

        <p className="auth-form__alt">
          {t('signup.hasAccount')}
          <Link to="/login">{t('signup.loginLink')}</Link>
        </p>
      </form>
    </AuthLayout>
  );
}
