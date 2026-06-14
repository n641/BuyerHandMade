import { useId } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Icon, type IconName } from './Icon';
import './TextField.css';

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  label: string;
  /** Leading icon shown inside the input. */
  icon?: IconName;
  /** Validation error message; also flips the field into its error style. */
  error?: string;
  /** Optional trailing control (e.g. a password visibility toggle). */
  trailing?: ReactNode;
}

export function TextField({ label, icon, error, trailing, className, ...input }: TextFieldProps) {
  const autoId = useId();
  const fieldId = input.name ? `field-${input.name}` : autoId;
  const errorId = `${fieldId}-error`;

  return (
    <div className={cx('field', error && 'field--error', className)}>
      <label className="field__label" htmlFor={fieldId}>
        {label}
      </label>
      <div className="field__control">
        {icon && <Icon name={icon} size={20} className="field__icon" />}
        <input
          id={fieldId}
          className={cx(
            'field__input',
            icon && 'field__input--with-icon',
            trailing ? 'field__input--with-trailing' : undefined,
          )}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          {...input}
        />
        {trailing && <span className="field__trailing">{trailing}</span>}
      </div>
      {error && (
        <p id={errorId} className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
