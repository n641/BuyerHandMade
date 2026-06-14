import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Page } from '../../layouts/Page';
import { ProductCard } from '../../components/ProductCard';
import { EmptyState } from '../../components/EmptyState';
import { Button } from '../../components/Button';
import { products } from '../../data/catalog';
import emptyImage from '../../assets/shop/empty-search.jpg';
import './shop-pages.css';

type Sort = 'popular' | 'price-low' | 'price-high' | 'rating';

export default function SearchResultsPage() {
  const { t } = useTranslation();
  const [params] = useSearchParams();
  const query = (params.get('q') ?? '').trim();
  const [sort, setSort] = useState<Sort>('popular');

  const results = useMemo(() => {
    const needle = query.toLowerCase();
    const matched = query
      ? products.filter(
          (p) =>
            p.name.en.toLowerCase().includes(needle) ||
            p.name.ar.includes(query) ||
            p.category.includes(needle),
        )
      : products.slice();
    const sorted = matched.slice();
    if (sort === 'price-low') sorted.sort((a, b) => a.price - b.price);
    else if (sort === 'price-high') sorted.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    else sorted.sort((a, b) => b.reviewCount - a.reviewCount);
    return sorted;
  }, [query, sort]);

  return (
    <Page>
      <div className="shop-head">
        <div>
          <h1 className="shop-head__title">
            {query ? t('search.resultsTitle', { query }) : t('search.allResults')}
          </h1>
          <p className="shop-head__count">{t('search.count', { count: results.length })}</p>
        </div>
        {results.length > 0 && (
          <label className="shop-sort">
            <span>{t('search.sortBy')}</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
              <option value="popular">{t('search.sortPopular')}</option>
              <option value="price-low">{t('search.sortPriceLow')}</option>
              <option value="price-high">{t('search.sortPriceHigh')}</option>
              <option value="rating">{t('search.sortRating')}</option>
            </select>
          </label>
        )}
      </div>

      {results.length === 0 ? (
        <EmptyState
          image={emptyImage}
          title={t('search.emptyTitle')}
          message={t('search.emptyMessage')}
          action={
            <Link to="/home">
              <Button>{t('search.browse')}</Button>
            </Link>
          }
        />
      ) : (
        <div className="product-grid">
          {results.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </Page>
  );
}
