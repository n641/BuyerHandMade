import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import './Page.css';

interface PageProps {
  children: ReactNode;
  width?: 'wide' | 'narrow';
  className?: string;
}

/** Centered, padded page container shared by every buyer screen. */
export function Page({ children, width = 'wide', className }: PageProps) {
  return <div className={cx('page', width === 'narrow' && 'page--narrow', className)}>{children}</div>;
}
