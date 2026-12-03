import { AlertTriangle, CheckCircle2, Flag, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { createDisputeReport } from '../services/firestoreService';
import type { DisputeCategory, ServiceJob } from '../types/kaam';
import { DISPUTE_CATEGORY_LABELS, validateDisputeSubmission } from '../utils/kaamLogic';

interface DisputeReportModalProps {
  open: boolean;
  onClose: () => void;
  job?: ServiceJob | null;
  reporterId: string;
  reporterName: string;
  reporterRole: 'customer' | 'worker';
  onSubmitted?: (disputeId: string) => void;
}

const CATEGORIES: DisputeCategory[] = [
  'pricing_dispute',
  'no_show',
  'work_quality',
  'safety_conduct',
  'payment_issue',
  'other',
];

export function DisputeReportModal({
  open,
  onClose,
  job,
  reporterId,
  reporterName,
  reporterRole,
  onSubmitted,
}: DisputeReportModalProps) {
  const [category, setCategory] = useState<DisputeCategory>('pricing_dispute');
  const [jobTitle, setJobTitle] = useState(job?.title || 'Platform Safety / Service Issue');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedId, setSubmittedId] = useState('');

  if (!open) return null;

  const reportedUserId = job
    ? reporterRole === 'customer'
      ? job.assignedWorkerId
      : job.customerId
    : '';
  const reportedUserName = job
    ? reporterRole === 'customer'
      ? job.assignedWorkerName
      : job.customerName
    : '';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const effectiveTitle = job?.title || jobTitle;
    const validation = validateDisputeSubmission({
      jobTitle: effectiveTitle,
      category,
      description,
    });
    if (!validation.valid) {
      setError(validation.error || 'Please provide valid dispute details.');
      return;
    }

    setSubmitting(true);
    try {
      const disputeId = await createDisputeReport({
        jobId: job?.id || '',
        jobTitle: validation.sanitizedTitle,
        reporterId,
        reporterName,
        reporterRole,
        reportedUserId,
        reportedUserName,
        category,
        description: validation.sanitizedDescription,
      });
      setSubmittedId(disputeId);
      setDescription('');
      onSubmitted?.(disputeId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit dispute report.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dispute-modal-title"
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 flex items-center justify-center shrink-0">
              <Flag className="w-4 h-4" />
            </div>
            <div>
              <h2 id="dispute-modal-title" className="text-base font-bold text-slate-900">
                Report a Dispute or Safety Issue
              </h2>
              <p className="text-xs text-slate-500">
                Reviewed directly by verified Kaam trust &amp; safety staff.
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close dispute dialog"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submittedId ? (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 text-teal-950 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs">
                <p className="font-bold text-sm">Dispute Report Filed</p>
                <p>
                  Reference ID: <span className="font-mono-tabular font-semibold">{submittedId}</span>.
                  You can track staff status updates anytime on your Profile page.
                </p>
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {job ? (
              <div className="p-3 rounded-xl bg-[#FAFAF9] border border-slate-200 text-xs space-y-0.5">
                <p className="font-semibold text-slate-900">{job.title}</p>
                <p className="text-slate-600">
                  {reportedUserName
                    ? `Reported party: ${reportedUserName}`
                    : `Job ID: ${job.id}`}
                </p>
              </div>
            ) : (
              <div className="space-y-1.5">
                <label htmlFor="dispute-subject" className="block text-xs font-semibold text-slate-700">
                  Subject / Related Booking
                </label>
                <input
                  id="dispute-subject"
                  maxLength={120}
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="e.g. Plumber pricing overcharge or misconduct"
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                />
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="dispute-category" className="block text-xs font-semibold text-slate-700">
                Issue Category
              </label>
              <select
                id="dispute-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as DisputeCategory)}
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {DISPUTE_CATEGORY_LABELS[cat]}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="dispute-desc" className="block text-xs font-semibold text-slate-700">
                What happened? (minimum 10 characters)
              </label>
              <textarea
                id="dispute-desc"
                rows={4}
                maxLength={800}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe dates, agreed price vs charged amount, safety concerns, or no-show details..."
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2"
              >
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-4 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold disabled:opacity-60"
              >
                {submitting ? 'Submitting Report...' : 'Submit Dispute Report'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
