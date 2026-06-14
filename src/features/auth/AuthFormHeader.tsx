import type { ReactNode } from 'react';

interface AuthFormHeaderProps {
  title: string;
  subtitle?: ReactNode;
}

/** Title + optional subtitle shown at the top of every auth form. */
export function AuthFormHeader({ title, subtitle }: AuthFormHeaderProps) {
  return (
    <header className="auth-form__header">
      <h1 className="auth-form__title">{title}</h1>
      {subtitle && <p className="auth-form__subtitle">{subtitle}</p>}
    </header>
  );
}
