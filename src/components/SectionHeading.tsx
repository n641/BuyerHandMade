import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Icon } from './Icon';
import './ui.css';

interface SectionHeadingProps {
  title: string;
  to?: string;
}

export function SectionHeading({ title, to }: SectionHeadingProps) {
  const { t } = useTranslation();
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {to && (
        <Link to={to}>
          {t('shop.seeAll')}
          <Icon name="chevron-right" size={16} />
        </Link>
      )}
    </div>
  );
}
