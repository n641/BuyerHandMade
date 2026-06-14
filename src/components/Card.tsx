import type { HTMLAttributes } from 'react';
import { cx } from '../lib/cx';
import './ui.css';

/** Generic elevated surface used for panels and grouped content. */
export function Card({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('card', className)} {...rest} />;
}
