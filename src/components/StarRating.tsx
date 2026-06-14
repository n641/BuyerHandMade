import { cx } from '../lib/cx';
import { Icon } from './Icon';
import './ui.css';

interface StarRatingProps {
  value: number;
  count?: number;
  size?: number;
  interactive?: boolean;
  onChange?: (value: number) => void;
}

export function StarRating({ value, count, size = 16, interactive = false, onChange }: StarRatingProps) {
  return (
    <span className={cx('stars', interactive && 'stars--interactive')}>
      {[1, 2, 3, 4, 5].map((n) => {
        const icon = <Icon name={n <= Math.round(value) ? 'star-filled' : 'star'} size={size} />;
        return interactive ? (
          <button
            key={n}
            type="button"
            className="stars__btn"
            aria-label={`${n} / 5`}
            aria-pressed={n <= value}
            onClick={() => onChange?.(n)}
          >
            {icon}
          </button>
        ) : (
          <span key={n}>{icon}</span>
        );
      })}
      {count != null && <span className="stars__count">({count})</span>}
    </span>
  );
}
