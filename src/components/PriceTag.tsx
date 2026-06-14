import { cx } from '../lib/cx';
import { formatPrice, useLang } from '../lib/localize';
import './ui.css';

interface PriceTagProps {
  price: number;
  original?: number;
  size?: 'sm' | 'md' | 'lg';
}

export function PriceTag({ price, original, size = 'md' }: PriceTagProps) {
  const { lang } = useLang();
  return (
    <span className={cx('price', `price--${size}`)}>
      <span className="price__now">{formatPrice(price, lang)}</span>
      {original != null && <span className="price__was">{formatPrice(original, lang)}</span>}
    </span>
  );
}
