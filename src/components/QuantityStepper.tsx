import { useTranslation } from 'react-i18next';
import { Icon } from './Icon';
import './QuantityStepper.css';

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

export function QuantityStepper({ value, onChange, min = 1, max = 99 }: QuantityStepperProps) {
  const { t } = useTranslation();
  return (
    <div className="qty" role="group" aria-label={t('shop.quantity')}>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={t('shop.decrease')}
      >
        <Icon name="minus" size={16} />
      </button>
      <span className="qty__value" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={t('shop.increase')}
      >
        <Icon name="plus" size={16} />
      </button>
    </div>
  );
}
