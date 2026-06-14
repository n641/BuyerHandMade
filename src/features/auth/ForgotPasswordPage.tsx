import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AuthLayout } from '../../layouts/AuthLayout';
import { AuthFormHeader } from './AuthFormHeader';
import { TextField } from '../../components/TextField';
import { Button } from '../../components/Button';
import { isValidEmail } from '../../lib/validation';
import illustration from '../../assets/auth/illustration-envelope.jpg';
import './auth-forms.css';

export default function ForgotPasswordPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError(t('validation.required'));
      return;
    }
    if (!isValidEmail(email)) {
      setError(t('validation.email'));
      return;
    }
    setError(undefined);
    setSubmitting(true);
    // UI-only: send the user to enter the code we "emailed", then reset.
    window.setTimeout(() => {
      navigate('/verify-email', { state: { email, next: '/reset-password' } });
    }, 600);
  };

  return (
    <AuthLayout
      showBack
      visual={{
        illustration,
        alt: t('forgot.visualTitle'),
        title: t('forgot.visualTitle'),
        subtitle: t('forgot.visualSubtitle'),
      }}
    >
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <AuthFormHeader title={t('forgot.title')} subtitle={t('forgot.subtitle')} />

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
          error={error}
        />

        <Button type="submit" fullWidth loading={submitting}>
          {t('forgot.submit')}
        </Button>
      </form>
    </AuthLayout>
  );
}
