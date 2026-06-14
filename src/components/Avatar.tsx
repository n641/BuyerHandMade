import { cx } from '../lib/cx';
import './ui.css';

interface AvatarProps {
  src?: string;
  name?: string;
  size?: number;
  className?: string;
}

export function Avatar({ src, name, size = 40, className }: AvatarProps) {
  const style = { width: size, height: size, fontSize: Math.round(size * 0.4) };
  if (src) {
    return <img className={cx('avatar', className)} src={src} alt={name ?? ''} style={style} />;
  }
  const initials = (name ?? '?')
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  return (
    <span className={cx('avatar', className)} style={style} aria-hidden={!name}>
      {initials}
    </span>
  );
}
