import type { ReactNode } from 'react';
import { Icon, type IconName } from './Icon';
import './EmptyState.css';

interface EmptyStateProps {
  icon?: IconName;
  image?: string;
  title: string;
  message?: string;
  action?: ReactNode;
}

/** Shared empty/zero-state for Search, Cart, and Favourites. */
export function EmptyState({ icon, image, title, message, action }: EmptyStateProps) {
  return (
    <div className="empty">
      {image ? (
        <img className="empty__img" src={image} alt="" />
      ) : icon ? (
        <span className="empty__icon">
          <Icon name={icon} size={40} />
        </span>
      ) : null}
      <h2 className="empty__title">{title}</h2>
      {message && <p className="empty__msg">{message}</p>}
      {action && <div className="empty__action">{action}</div>}
    </div>
  );
}
