import { useRef } from 'react';
import type { ClipboardEvent, KeyboardEvent } from 'react';
import { cx } from '../lib/cx';
import './OtpInput.css';

interface OtpInputProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  ariaLabel?: string;
  hasError?: boolean;
  autoFocus?: boolean;
}

/** Accessible segmented one-time-code input (auto-advance, paste, arrow keys). */
export function OtpInput({
  length = 6,
  value,
  onChange,
  ariaLabel,
  hasError = false,
  autoFocus = false,
}: OtpInputProps) {
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);
  const digits = Array.from({ length }, (_, i) => value[i] ?? '');

  const focusBox = (index: number) => {
    const el = inputsRef.current[index];
    if (el) {
      el.focus();
      el.select();
    }
  };

  const writeFrom = (start: number, chars: string) => {
    const next = digits.slice();
    let idx = start;
    for (const c of chars) {
      if (idx >= length) break;
      next[idx] = c;
      idx += 1;
    }
    onChange(next.join('').slice(0, length));
    focusBox(Math.min(idx, length - 1));
  };

  const handleChange = (index: number, raw: string) => {
    const cleaned = raw.replace(/\D/g, '');
    if (!cleaned) {
      const next = digits.slice();
      next[index] = '';
      onChange(next.join(''));
      return;
    }
    writeFrom(index, cleaned);
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      e.preventDefault();
      const next = digits.slice();
      if (digits[index]) {
        next[index] = '';
        onChange(next.join(''));
      } else if (index > 0) {
        next[index - 1] = '';
        onChange(next.join(''));
        focusBox(index - 1);
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      focusBox(index - 1);
    } else if (e.key === 'ArrowRight' && index < length - 1) {
      e.preventDefault();
      focusBox(index + 1);
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLDivElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    if (!pasted) return;
    e.preventDefault();
    writeFrom(0, pasted);
  };

  return (
    <div
      className={cx('otp', hasError && 'otp--error')}
      role="group"
      aria-label={ariaLabel}
      onPaste={handlePaste}
    >
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(el) => {
            inputsRef.current[index] = el;
          }}
          className="otp__box"
          type="text"
          inputMode="numeric"
          autoComplete={index === 0 ? 'one-time-code' : 'off'}
          maxLength={1}
          value={digit}
          aria-label={`${ariaLabel ?? 'Digit'} ${index + 1}`}
          autoFocus={autoFocus && index === 0}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onFocus={(e) => e.target.select()}
        />
      ))}
    </div>
  );
}
