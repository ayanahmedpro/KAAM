import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { SERVICE_BY_ID } from '../data/services';
import type { JobReview } from '../types/kaam';
import {
  computeRatingDistribution,
  formatReviewDateLabel,
  getWorkerRecentReviews,
} from '../utils/kaamLogic';
import { StarRating } from './StarRating';

interface WorkerReviewsPanelProps {
  workerId: string;
  reviews: JobReview[];
  compact?: boolean;
}

export function WorkerReviewsPanel({ workerId, reviews, compact = false }: WorkerReviewsPanelProps) {
  const { t } = useLanguage();
  const [starFilter, setStarFilter] = useState<0 | 1 | 2 | 3 | 4 | 5>(0);
  const { stats, buckets } = computeRatingDistribution(workerId, reviews);
  const filteredReviews = getWorkerRecentReviews(workerId, reviews, starFilter);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#FAFAF9] border border-slate-200">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-slate-500">{t.reviewsTitle}</p>
          <div className="flex items-center gap-3">
            <span className="text-3xl font-extrabold font-mono-tabular text-slate-900">
              {stats.averageRating !== null ? stats.averageRating.toFixed(1) : '—'}
            </span>
            <div className="space-y-1">
              <StarRating
                rating={stats.averageRating}
                reviewCount={stats.reviewCount}
                size="md"
                showScore={false}
              />
              <p className="text-xs text-slate-600">
                {stats.reviewCount} verified {stats.reviewCount === 1 ? 'review' : 'reviews'}
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1 max-w-xs space-y-1">
          {buckets.map((bucket) => {
            const isSelected = starFilter === bucket.stars;
            return (
              <button
                key={bucket.stars}
                type="button"
                disabled={bucket.count === 0 && !isSelected}
                onClick={() =>
                  setStarFilter((prev) =>
                    prev === bucket.stars ? 0 : (bucket.stars as 1 | 2 | 3 | 4 | 5)
                  )
                }
                aria-pressed={isSelected}
                className={`w-full flex items-center gap-2 text-[11px] rounded px-1 py-0.5 transition-colors ${
                  isSelected
                    ? 'bg-amber-50 text-amber-900 font-semibold'
                    : bucket.count > 0
                      ? 'text-slate-600 hover:bg-slate-100'
                      : 'text-slate-400 cursor-default'
                }`}
              >
                <span className="w-7 font-mono-tabular text-right">{bucket.stars}★</span>
                <span className="flex-1 h-2 rounded-full bg-slate-200 overflow-hidden">
                  <span
                    className="block h-full bg-amber-400 rounded-full"
                    style={{ width: `${bucket.percent}%` }}
                  />
                </span>
                <span className="w-6 font-mono-tabular text-slate-500 text-right">
                  {bucket.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {stats.reviewCount > 0 && (
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter reviews by rating">
          <button
            type="button"
            onClick={() => setStarFilter(0)}
            aria-pressed={starFilter === 0}
            className={`px-2.5 py-1 rounded-lg border text-xs font-semibold whitespace-nowrap ${
              starFilter === 0
                ? 'bg-teal-700 text-white border-teal-700'
                : 'bg-[#FAFAF9] text-slate-700 border-slate-200 hover:border-slate-300'
            }`}
          >
            All ({stats.reviewCount})
          </button>
          {buckets
            .filter((b) => b.count > 0)
            .map((b) => (
              <button
                key={b.stars}
                type="button"
                onClick={() =>
                  setStarFilter((prev) =>
                    prev === b.stars ? 0 : (b.stars as 1 | 2 | 3 | 4 | 5)
                  )
                }
                aria-pressed={starFilter === b.stars}
                className={`px-2.5 py-1 rounded-lg border text-xs font-semibold whitespace-nowrap ${
                  starFilter === b.stars
                    ? 'bg-amber-600 text-white border-amber-600'
                    : 'bg-[#FAFAF9] text-slate-700 border-slate-200 hover:border-amber-400'
                }`}
              >
                {b.stars}★ ({b.count})
              </button>
            ))}
        </div>
      )}

      {stats.reviewCount === 0 ? (
        <p className="text-xs text-slate-500 py-2">
          No customer reviews yet. Verified reviews appear here automatically after completed jobs are
          rated.
        </p>
      ) : filteredReviews.length === 0 ? (
        <div className="py-3 flex items-center justify-between gap-2 text-xs text-slate-500">
          <span>No {starFilter}-star reviews yet.</span>
          <button
            type="button"
            onClick={() => setStarFilter(0)}
            className="text-teal-700 font-semibold hover:underline"
          >
            Show all reviews
          </button>
        </div>
      ) : (
        <div className={`space-y-3 ${compact ? 'max-h-72 overflow-y-auto pr-1' : ''}`}>
          {filteredReviews.map((review) => (
            <article
              key={review.jobId}
              className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  <span className="font-bold text-slate-900">{review.customerName}</span>
                  <span className="text-slate-400" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-slate-600">
                    {SERVICE_BY_ID[review.serviceType]?.nameEn || 'Service'}
                  </span>
                  <span className="text-slate-400" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {formatReviewDateLabel(review.createdAt)}
                  </span>
                </div>
                <StarRating rating={review.rating} size="xs" showCount={false} />
              </div>
              {review.comment ? (
                <p className="text-xs text-slate-700 leading-relaxed">{review.comment}</p>
              ) : (
                <p className="text-xs text-slate-400 italic">Rated without written comment.</p>
              )}
              {(typeof review.behaviorRating === 'number' || review.behaviorComment) && (
                <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-600 space-y-0.5">
                  {typeof review.behaviorRating === 'number' && (
                    <p className="font-semibold text-teal-800 font-mono-tabular">
                      Worker Behavior &amp; Courtesy: {review.behaviorRating}/5 ★
                    </p>
                  )}
                  {review.behaviorComment && (
                    <p className="text-slate-700">{review.behaviorComment}</p>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
