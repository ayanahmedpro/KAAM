import { Star } from 'lucide-react';
import { getStarFillRatios } from '../utils/kaamLogic';

interface StarRatingProps {
  rating: number | null | undefined;
  reviewCount?: number;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  showScore?: boolean;
  showCount?: boolean;
  emptyLabel?: string;
  className?: string;
  onClick?: () => void;
}

const STAR_SIZE_CLASSES = {
  xs: 'w-3 h-3',
  sm: 'w-3.5 h-3.5',
  md: 'w-4 h-4',
  lg: 'w-5 h-5',
} as const;

const SCORE_TEXT_CLASSES = {
  xs: 'text-[11px]',
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
} as const;

export function StarRating({
  rating,
  reviewCount = 0,
  size = 'sm',
  showScore = true,
  showCount = true,
  emptyLabel = 'No reviews yet',
  className = '',
  onClick,
}: StarRatingProps) {
  const numericRating =
    typeof rating === 'number' && Number.isFinite(rating) && rating > 0
      ? Math.max(0, Math.min(5, rating))
      : null;

  const ratios = getStarFillRatios(numericRating ?? 0);
  const iconCls = STAR_SIZE_CLASSES[size];
  const textCls = SCORE_TEXT_CLASSES[size];
  const unitLabel = reviewCount === 1 ? 'review' : 'reviews';
  const ariaLabel =
    numericRating !== null
      ? `Rated ${numericRating.toFixed(1)} out of 5 stars${
          reviewCount > 0 ? ` based on ${reviewCount} ${unitLabel}` : ''
        }`
      : emptyLabel;

  const content = (
    <span
      className={`inline-flex items-center gap-1.5 ${className}`}
      aria-label={onClick ? undefined : ariaLabel}
    >
      <span className="inline-flex items-center gap-0.5 shrink-0" aria-hidden="true">
        {ratios.map((ratio, idx) => (
          <span key={idx} className={`relative inline-block ${iconCls}`}>
            <Star className={`${iconCls} text-slate-300`} />
            {ratio > 0 && (
              <span
                className="absolute inset-y-0 left-0 overflow-hidden"
                style={{ width: `${Math.round(ratio * 100)}%` }}
              >
                <Star className={`${iconCls} fill-amber-400 text-amber-500`} />
              </span>
            )}
          </span>
        ))}
      </span>

      {showScore && (
        <span className={`${textCls} inline-flex items-center gap-1 leading-none`}>
          {numericRating !== null ? (
            <>
              <span className="font-mono-tabular font-bold text-slate-900">
                {numericRating.toFixed(1)}
              </span>
              {showCount && reviewCount > 0 && (
                <span className="text-slate-500 font-medium">
                  ({reviewCount} {unitLabel})
                </span>
              )}
            </>
          ) : (
            <span className="text-slate-500 font-medium">{emptyLabel}</span>
          )}
        </span>
      )}
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        className="inline-flex items-center rounded-md hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 text-left"
      >
        {content}
      </button>
    );
  }

  return content;
}
