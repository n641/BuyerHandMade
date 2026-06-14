import { useState } from 'react';
import type { FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Trans, useTranslation } from 'react-i18next';
import { AuthLayout } from '../../layouts/AuthLayout';
import { AuthFormHeader } from './AuthFormHeader';
import { OtpInput } from '../../components/OtpInput';
import { Button } from '../../components/Button';
import { useCountdown } from '../../hooks/useCountdown';
import illustration from '../../assets/auth/illustration-envelope.jpg';
import './auth-forms.css';

const CODE_LENGTH = 6;
const RESEND_SECONDS = 43;

interface VerifyState {
  email?: string;
  next?: string;
}

export default function VerifyEmailPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { state } = useLocation() as { state: VerifyState | null };
  const email = state?.email ?? t('common.emailPlaceholder');
  const nextRoute = state?.next ?? '/reset-password';

  const [code, setCode] = useState('');
  const [error, setError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);
  const [resentNotice, setResentNotice] = useState(false);
  const countdown = useCountdown(RESEND_SECONDS);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (code.length < CODE_LENGTH) {
      setError(t('validation.otpIncomplete'));
      return;
    }
    setError(undefined);
    setSubmitting(true);
    window.setTimeout(() => navigate(nextRoute), 600);
  };

  const handleResend = () => {
    if (countdown.isActive) return;
    countdown.reset();
    setResentNotice(true);
  };

  return (
    <AuthLayout
      showBack
      visual={{
        illustration,
        alt: t('verify.visualTitle'),
        title: t('verify.visualTitle'),
        subtitle: t('verify.visualSubtitle'),
      }}
    >
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <AuthFormHeader
          title={t('verify.title')}
          subtitle={
            <Trans i18nKey="verify.subtitle" values={{ email }} components={{ strong: <strong /> }} />
          }
        />

        {resentNotice && (
          <p className="auth-banner auth-banner--success" role="status">
            {t('feedback.codeResent')}
          </p>
        )}

        <OtpInput
          length={CODE_LENGTH}
          value={code}
          onChange={setCode}
          hasError={Boolean(error)}
          ariaLabel={t('verify.codeLabel')}
          autoFocus
        />
        {error && (
          <p className="field__error" role="alert">
            {error}
          </p>
        )}

        <Button type="submit" fullWidth loading={submitting}>
          {t('verify.submit')}
        </Button>

        <p className="auth-resend">
          {t('verify.noCode')}
          <button type="button" onClick={handleResend} disabled={countdown.isActive}>
            {countdown.isActive ? t('verify.resendIn', { time: countdown.formatted }) : t('verify.resend')}
          </button>
        </p>
      </form>
    </AuthLayout>
  );
}
