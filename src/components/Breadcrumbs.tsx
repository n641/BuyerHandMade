import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from './Icon';
import './Breadcrumbs.css';

export interface Crumb {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {items.map((c, i) => {
        const isLast = i === items.length - 1;
        return (
          <Fragment key={`${c.label}-${i}`}>
            {i > 0 && <Icon name="chevron-right" size={14} className="crumbs__sep" />}
            {c.to && !isLast ? (
              <Link to={c.to}>{c.label}</Link>
            ) : (
              <span aria-current={isLast ? 'page' : undefined}>{c.label}</span>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}
