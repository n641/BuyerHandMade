import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AuthLayout } from '../../layouts/AuthLayout';
import { AuthFormHeader } from './AuthFormHeader';
import { PasswordField } from '../../components/PasswordField';
import { Button } from '../../components/Button';
import { isStrongEnough } from '../../lib/validation';
import illustration from '../../assets/auth/illustration-pottery.jpg';
import './auth-forms.css';

export default function ResetPasswordPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState<{ password?: string; confirm?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!password) next.password = t('validation.required');
    else if (!isStrongEnough(password)) next.password = t('validation.minPassword');
    if (confirm !== password) next.confirm = t('validation.passwordMatch');

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    setDone(true);
    // UI-only: confirm success, then return to login.
    window.setTimeout(() => navigate('/login'), 1200);
  };

  return (
    <AuthLayout
      showBack
      visual={{
        illustration,
        alt: t('reset.visualTitle'),
        title: t('reset.visualTitle'),
        subtitle: t('reset.visualSubtitle'),
      }}
    >
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <AuthFormHeader title={t('reset.title')} subtitle={t('reset.subtitle')} />

        {done && (
          <p className="auth-banner auth-banner--success" role="status">
            {t('feedback.resetSuccess')}
          </p>
        )}

        <div className="auth-form__fields">
          <PasswordField
            label={t('reset.newPassword')}
            name="new-password"
            autoComplete="new-password"
            placeholder={t('common.passwordPlaceholder')}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
          />
          <PasswordField
            label={t('reset.confirmPassword')}
            name="confirm-password"
            autoComplete="new-password"
            placeholder={t('common.passwordPlaceholder')}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            error={errors.confirm}
          />
        </div>

        <Button type="submit" fullWidth loading={submitting} disabled={done}>
          {t('reset.submit')}
        </Button>
      </form>
    </AuthLayout>
  );
}
