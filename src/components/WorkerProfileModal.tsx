import {
  BadgeCheck,
  Briefcase,
  CheckCircle2,
  Heart,
  MapPin,
  MessageSquare,
  UserCheck,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { SERVICE_BY_ID } from '../data/services';
import type { JobReview, ServiceJob, WorkerProfile } from '../types/kaam';
import {
  computeWorkerCompletionSummary,
  formatCurrencyRs,
  formatWorkerAverageRating,
  getRatedJobsByCustomerForWorker,
  getUnratedCompletedJobsForWorker,
  getWorkerVerificationBadgeInfo,
} from '../utils/kaamLogic';
import { JobReviewForm } from './JobReviewForm';
import { StarRating } from './StarRating';
import { VerifiedWorkerBadge } from './VerifiedWorkerBadge';
import { WorkerReviewsPanel } from './WorkerReviewsPanel';

interface WorkerProfileModalProps {
  worker: WorkerProfile;
  reviews: JobReview[];
  customerJobs?: ServiceJob[];
  isPreferred: boolean;
  onClose: () => void;
  onRequestWorker: (worker: WorkerProfile) => void;
  onMessageWorker?: (worker: WorkerProfile) => void;
}

export function WorkerProfileModal({
  worker,
  reviews,
  customerJobs = [],
  isPreferred,
  onClose,
  onRequestWorker,
  onMessageWorker,
}: WorkerProfileModalProps) {
  const { user, userAccount, toggleFavoriteWorkerById } = useAuth();
  const [savingFav, setSavingFav] = useState(false);
  const verifiedJobsCount = reviews.filter((r) => r.workerId === worker.uid).length;
  const completionSummary = computeWorkerCompletionSummary({
    completedJobsCount: worker.completedJobsCount,
    cancelledJobsCount: worker.cancelledJobsCount,
  });
  const ratingInfo = formatWorkerAverageRating(worker.uid, reviews);
  const isFavorite = (userAccount?.favoriteWorkerIds || []).includes(worker.uid);
  const unratedCompletedJobs = getUnratedCompletedJobsForWorker(
    customerJobs,
    worker.uid,
    reviews,
    user?.uid
  );
  const ratedCompletedJobs = getRatedJobsByCustomerForWorker(
    customerJobs,
    worker.uid,
    reviews,
    user?.uid
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleToggleFav = async () => {
    if (!user?.emailVerified) return;
    setSavingFav(true);
    try {
      await toggleFavoriteWorkerById(worker.uid);
    } finally {
      setSavingFav(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${worker.displayName} profile and reviews`}
      className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900">{worker.displayName}</h2>
              <VerifiedWorkerBadge worker={worker} size="sm" />
              {worker.workerTitle && (
                <span className="text-sm font-semibold text-teal-800">· {worker.workerTitle}</span>
              )}
              <span
                className={`text-xs font-semibold ${
                  worker.isAvailable ? 'text-teal-700' : 'text-slate-500'
                }`}
              >
                · {worker.isAvailable ? 'Available Now' : 'Currently Busy'}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <StarRating
                rating={ratingInfo.averageRating}
                reviewCount={ratingInfo.reviewCount}
                size="sm"
                emptyLabel="New worker · No reviews yet"
              />
            </div>
            <p className="text-xs text-slate-600 flex flex-wrap items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-teal-700" />
              <span>{SERVICE_BY_ID[worker.primaryTrade]?.nameEn}</span>
              <span aria-hidden="true">·</span>
              <span>{worker.experienceYears} yrs experience</span>
              <span aria-hidden="true">·</span>
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span>{worker.locationName || `${worker.area}, ${worker.city}`}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close worker profile"
            className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200 space-y-1">
            <span className="block text-amber-900 font-medium">Average Rating</span>
            <StarRating
              rating={ratingInfo.averageRating}
              reviewCount={ratingInfo.reviewCount}
              size="xs"
              showCount={false}
              emptyLabel="New"
            />
          </div>
          <div className="p-3.5 rounded-xl bg-[#FAFAF9] border border-slate-200">
            <span className="block text-slate-500">Typical Base Rate</span>
            <span className="text-base font-bold font-mono-tabular text-slate-900 block mt-0.5">
              {formatCurrencyRs(worker.baseRate)}
            </span>
          </div>
          <div className="p-3.5 rounded-xl bg-[#FAFAF9] border border-slate-200">
            <span className="block text-slate-500">Trades Offered</span>
            <span className="font-semibold text-slate-900 block mt-0.5">
              {worker.trades.map((id) => SERVICE_BY_ID[id]?.nameEn || id).join(', ')}
            </span>
          </div>
          <div className="p-3.5 rounded-xl bg-[#FAFAF9] border border-slate-200">
            <span className="block text-slate-500">Completion Rate</span>
            <span className="font-bold font-mono-tabular text-teal-800 inline-flex items-center gap-1 mt-0.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {completionSummary.label}
            </span>
            <span className="block text-[11px] font-mono-tabular text-slate-500 mt-0.5">
              {Math.max(verifiedJobsCount, completionSummary.completedCount)} completed
            </span>
          </div>
        </div>

        {(() => {
          const badgeInfo = getWorkerVerificationBadgeInfo(worker);
          if (!badgeInfo.isVerified) return null;
          return (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5 text-xs text-emerald-900">
              <BadgeCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Staff-Verified Worker Credentials</p>
                <p className="mt-0.5">{badgeInfo.detailText}</p>
              </div>
            </div>
          );
        })()}

        {worker.bio && (
          <div className="p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 text-xs text-slate-700 leading-relaxed">
            {worker.bio}
          </div>
        )}

        {unratedCompletedJobs.length > 0 && (
          <section
            data-testid="worker-profile-review-section"
            aria-label="Leave rating and review for completed work"
            className="space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900">
                Leave a Rating &amp; Review for Your Completed Work
              </h3>
              <span className="text-[11px] font-semibold text-teal-800">
                {unratedCompletedJobs.length}{' '}
                {unratedCompletedJobs.length === 1 ? 'job ready to rate' : 'jobs ready to rate'}
              </span>
            </div>
            {unratedCompletedJobs.map((job) => (
              <JobReviewForm key={job.id} job={job} showJobContext />
            ))}
          </section>
        )}

        {ratedCompletedJobs.length > 0 && (
          <div className="p-3.5 rounded-xl bg-teal-50/70 border border-teal-200 space-y-1.5 text-xs">
            <p className="font-bold text-teal-900">Your Published Feedback for {worker.displayName}</p>
            {ratedCompletedJobs.map(({ job, review }) => (
              <div key={job.id} className="flex flex-wrap items-center gap-2 text-teal-900">
                <StarRating rating={review.rating} size="xs" showScore={false} />
                <span className="font-semibold">{job.title}:</span>
                <span className="font-bold font-mono-tabular">{review.rating}/5</span>
                {review.comment && <span className="text-teal-800">— &ldquo;{review.comment}&rdquo;</span>}
              </div>
            ))}
          </div>
        )}

        <WorkerReviewsPanel workerId={worker.uid} reviews={reviews} />

        <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-end gap-3">
          {user?.emailVerified && user.uid !== worker.uid && (
            <button
              type="button"
              disabled={savingFav}
              aria-pressed={isFavorite}
              onClick={() => void handleToggleFav()}
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-xl border ${
                isFavorite
                  ? 'bg-rose-50 border-rose-200 text-rose-800'
                  : 'bg-[#FAFAF9] border-slate-300 text-slate-700 hover:border-rose-300'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-rose-600 text-rose-600' : ''}`} />
              {isFavorite ? 'Saved Favorite' : 'Save Worker'}
            </button>
          )}
          {onMessageWorker && (
            <button
              type="button"
              onClick={() => {
                onMessageWorker(worker);
                onClose();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-teal-900 bg-teal-50 border border-teal-200 hover:bg-teal-100 rounded-xl"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              Message in Inbox
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              onRequestWorker(worker);
              onClose();
            }}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl"
          >
            <UserCheck className="w-3.5 h-3.5" />
            {isPreferred ? 'Selected Worker' : 'Request Worker'}
          </button>
        </div>
      </div>
    </div>
  );
}
