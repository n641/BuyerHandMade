import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Icon } from './Icon';
import type { Category } from '../data/types';
import './CategoryCard.css';

export function CategoryCard({ category }: { category: Category }) {
  const { t } = useTranslation();
  return (
    <Link to={`/category/${category.slug}`} className="ccard">
      <span className="ccard__icon">
        <Icon name={category.icon} size={26} />
      </span>
      <span className="ccard__name">{t(`categories.${category.slug}`)}</span>
      <span className="ccard__count">{t('category.count', { count: category.productCount })}</span>
    </Link>
  );
}
