import { useLang } from '../lib/localize';
import type { Review } from '../data/types';
import { Avatar } from './Avatar';
import { StarRating } from './StarRating';
import './ReviewCard.css';

export function ReviewCard({ review }: { review: Review }) {
  const { lang, tl } = useLang();
  const dateLabel = new Date(review.date).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <article className="rcard">
      <div className="rcard__head">
        <Avatar name={review.author} size={42} />
        <div className="rcard__who">
          <p className="rcard__author">{review.author}</p>
          <span className="rcard__date">{dateLabel}</span>
        </div>
        <span className="rcard__stars">
          <StarRating value={review.rating} size={14} />
        </span>
      </div>
      <p className="rcard__text">{tl(review.text)}</p>
    </article>
  );
}
