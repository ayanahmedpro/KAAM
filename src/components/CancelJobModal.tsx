import { AlertCircle, X, XCircle } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { cancelJobWithReason } from '../services/firestoreService';
import type { CancellationReasonCode, ServiceJob } from '../types/kaam';
import {
  CUSTOMER_CANCELLATION_REASONS,
  validateCancellationReason,
  WORKER_CANCELLATION_REASONS,
} from '../utils/kaamLogic';

interface CancelJobModalProps {
  open: boolean;
  onClose: () => void;
  job: ServiceJob | null;
  actorRole: 'customer' | 'worker';
  onCancelled?: (jobId: string) => void;
}

export function CancelJobModal({
  open,
  onClose,
  job,
  actorRole,
  onCancelled,
}: CancelJobModalProps) {
  const { language } = useLanguage();
  const [selectedReason, setSelectedReason] = useState<CancellationReasonCode | ''>('');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    setSelectedReason('');
    setNote('');
    setError('');
  }, [open, job?.id]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open || !job) return null;

  const reasonOptions =
    actorRole === 'worker' ? WORKER_CANCELLATION_REASONS : CUSTOMER_CANCELLATION_REASONS;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    const check = validateCancellationReason({ reason: selectedReason, note });
    if (!check.valid || !check.reason) {
      setError(check.error || 'Please choose a cancellation reason.');
      return;
    }
    setSubmitting(true);
    try {
      await cancelJobWithReason({
        jobId: job.id,
        actorRole,
        reason: check.reason,
        note: check.sanitizedNote,
      });
      if (onCancelled) onCancelled(job.id);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to cancel this booking right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cancel service booking with reason"
      data-testid="cancel-job-modal"
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-3">
          <div className="flex items-start gap-2.5">
            <XCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-base font-bold text-slate-900">Cancel Booking</h2>
              <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">{job.title}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cancellation dialog"
            className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <fieldset className="space-y-2">
            <legend className="text-xs font-semibold text-slate-700 mb-1">
              {actorRole === 'worker'
                ? 'Why do you need to cancel before starting work?'
                : 'Select your reason for cancelling this request:'}
            </legend>
            {reasonOptions.map((opt) => {
              const active = selectedReason === opt.code;
              return (
                <label
                  key={opt.code}
                  className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-xs cursor-pointer transition-colors ${
                    active
                      ? 'bg-rose-50/70 border-rose-300 text-rose-950 font-semibold'
                      : 'bg-[#FAFAF9] border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="cancellation-reason"
                    value={opt.code}
                    checked={active}
                    onChange={() => setSelectedReason(opt.code)}
                    className="h-4 w-4 text-rose-700 border-slate-300"
                  />
                  <span>{language === 'ur' ? opt.labelUr : opt.labelEn}</span>
                </label>
              );
            })}
          </fieldset>

          <div className="space-y-1">
            <label htmlFor="cancel-reason-note" className="block text-xs font-medium text-slate-700">
              Additional note {selectedReason === 'other' ? '(required)' : '(optional)'}
            </label>
            <textarea
              id="cancel-reason-note"
              rows={2}
              maxLength={200}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Share a quick detail so the other party knows..."
              className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Keep Booking
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold disabled:opacity-60"
            >
              <XCircle className="w-3.5 h-3.5" />
              {submitting ? 'Cancelling...' : 'Confirm Cancellation'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
