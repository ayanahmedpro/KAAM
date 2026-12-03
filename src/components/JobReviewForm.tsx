import { AlertCircle, CheckCircle2, Star } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { submitJobReview } from '../services/firestoreService';
import type { ServiceJob } from '../types/kaam';
import { formatCurrencyRs, getJobServiceDisplayName, validateReviewInput } from '../utils/kaamLogic';

interface JobReviewFormProps {
  job: ServiceJob;
  showJobContext?: boolean;
  onSubmitted?: () => void;
}

const RATING_LABELS: Record<number, string> = {
  1: 'Poor',
  2: 'Fair',
  3: 'Good',
  4: 'Very Good',
  5: 'Excellent',
};

export function JobReviewForm({ job, showJobContext = false, onSubmitted }: JobReviewFormProps) {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [comment, setComment] = useState('');
  const [behaviorRating, setBehaviorRating] = useState(5);
  const [hoverBehaviorRating, setHoverBehaviorRating] = useState<number | null>(null);
  const [behaviorComment, setBehaviorComment] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const activeStars = hoverRating ?? rating;
  const activeBehaviorStars = hoverBehaviorRating ?? behaviorRating;
  const amount = job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice;
  const commentId = `job-review-comment-${job.id}`;
  const behaviorCommentId = `job-review-behavior-comment-${job.id}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const check = validateReviewInput(rating, comment, behaviorRating, behaviorComment);
    if (!check.valid) {
      setError(check.error || 'Please check your ratings and feedback comments.');
      return;
    }

    setSaving(true);
    try {
      await submitJobReview({
        job,
        rating: check.normalizedRating,
        comment: check.sanitizedComment,
        behaviorRating: check.normalizedBehaviorRating,
        behaviorComment: check.sanitizedBehaviorComment,
      });
      setSubmitted(true);
      onSubmitted?.();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not save your review. Please verify your email and try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="mt-3 p-3.5 rounded-xl bg-teal-50 border border-teal-200 flex items-start gap-2.5 text-xs font-semibold text-teal-900"
      >
        <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p>
            Thank you! Work Quality ({rating}/5) &amp; Behavior ({behaviorRating}/5) published to{' '}
            {job.assignedWorkerName || 'the worker'}&apos;s profile.
          </p>
          {comment.trim() && (
            <p className="font-normal text-teal-800">Service: &ldquo;{comment.trim()}&rdquo;</p>
          )}
          {behaviorComment.trim() && (
            <p className="font-normal text-teal-800">
              Behavior: &ldquo;{behaviorComment.trim()}&rdquo;
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <form
      data-testid={`job-review-form-${job.id}`}
      onSubmit={handleSubmit}
      className="mt-3 p-4 rounded-xl bg-amber-50/45 border border-amber-200 space-y-4"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-0.5">
          <p className="text-xs font-bold text-slate-900">
            Rate {job.assignedWorkerName || 'Assigned Worker'} for this completed job
          </p>
          {showJobContext && (
            <p className="text-[11px] text-slate-600">
              {getJobServiceDisplayName(job)} · {job.title}
              {amount > 0 ? ` · ${formatCurrencyRs(amount)}` : ''}
            </p>
          )}
        </div>
        <span className="px-2.5 py-0.5 rounded-lg bg-white border border-amber-200 text-xs font-bold text-amber-800 font-mono-tabular">
          Quality {activeStars}/5 · Behavior {activeBehaviorStars}/5
        </span>
      </div>

      {/* Section 1: Service Quality Rating & Feedback */}
      <div className="space-y-2 p-3 rounded-xl bg-white/80 border border-amber-200/70">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-slate-800">Work &amp; Service Quality</span>
          <span className="text-[11px] font-semibold text-amber-800">
            {activeStars}/5 · {RATING_LABELS[activeStars] || 'Rated'}
          </span>
        </div>

        <div
          className="flex items-center gap-1"
          role="radiogroup"
          aria-label={`Select 1 to 5 star quality rating for ${job.title}`}
        >
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={rating === star}
              aria-label={`Rate work quality ${star} out of 5`}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(null)}
              onClick={() => setRating(star)}
              className="p-1.5 rounded-lg hover:bg-amber-100/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 transition-colors"
            >
              <Star
                className={`w-5 h-5 transition-colors ${
                  star <= activeStars ? 'fill-amber-500 text-amber-500' : 'text-slate-300'
                }`}
              />
            </button>
          ))}
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor={commentId} className="text-xs font-semibold text-slate-700">
              Quality &amp; skill feedback (optional)
            </label>
            <span className="text-[11px] font-mono-tabular text-slate-500">{comment.length}/300</span>
          </div>
          <textarea
            id={commentId}
            rows={2}
            maxLength={300}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share repair workmanship, punctuality, or service quality..."
            className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700 resize-none"
          />
        </div>
      </div>

      {/* Section 2: Worker Behavior & Courtesy Rating & Feedback */}
      <div className="space-y-2 p-3 rounded-xl bg-white/80 border border-amber-200/70">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-slate-800">
            Worker Behavior &amp; Courtesy
          </span>
          <span className="text-[11px] font-semibold text-teal-800">
            {activeBehaviorStars}/5 · {RATING_LABELS[activeBehaviorStars] || 'Rated'}
          </span>
        </div>

        <div
          className="flex items-center gap-1"
          role="radiogroup"
          aria-label={`Select 1 to 5 star behavior rating for ${job.title}`}
        >
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={behaviorRating === star}
              aria-label={`Rate worker behavior ${star} out of 5`}
              onMouseEnter={() => setHoverBehaviorRating(star)}
              onMouseLeave={() => setHoverBehaviorRating(null)}
              onClick={() => setBehaviorRating(star)}
              className="p-1.5 rounded-lg hover:bg-teal-100/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 transition-colors"
            >
              <Star
                className={`w-5 h-5 transition-colors ${
                  star <= activeBehaviorStars ? 'fill-teal-600 text-teal-600' : 'text-slate-300'
                }`}
              />
            </button>
          ))}
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor={behaviorCommentId} className="text-xs font-semibold text-slate-700">
              Behavior, politeness &amp; tidiness comment (optional)
            </label>
            <span className="text-[11px] font-mono-tabular text-slate-500">
              {behaviorComment.length}/300
            </span>
          </div>
          <textarea
            id={behaviorCommentId}
            rows={2}
            maxLength={300}
            value={behaviorComment}
            onChange={(e) => setBehaviorComment(e.target.value)}
            placeholder="Share if the worker was polite, respectful, and left the space tidy..."
            className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700 resize-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] text-slate-500">
          Published publicly on the worker&apos;s Kaam profile.
        </span>
        <button
          type="submit"
          disabled={saving}
          className="px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl whitespace-nowrap shrink-0 disabled:opacity-60 transition-colors"
        >
          {saving ? 'Submitting...' : 'Submit Rating & Review'}
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2"
        >
          <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}
    </form>
  );
}

