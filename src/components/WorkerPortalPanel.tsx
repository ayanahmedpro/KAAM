import {
  AlertCircle,
  AlertTriangle,
  Bell,
  BellRing,
  CalendarClock,
  Camera,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Flag,
  KeyRound,
  MapPin,
  Navigation,
  Phone,
  Receipt,
  Search,
  Send,
  ShieldAlert,
  ShieldCheck,
  Star,
  Trash2,
  Wallet,
  X,
  XCircle,
} from 'lucide-react';
import { lazy, Suspense, useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { POPULAR_CITIES, SERVICE_BY_ID, SERVICE_CATALOG } from '../data/services';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { VerifiedWorkerBadge } from './VerifiedWorkerBadge';
import { WorkerVerificationPanel } from './WorkerVerificationPanel';
import {
  acceptDirectJobRequest,
  completeJobWithPayment,
  confirmJobPaid,
  fetchJobContact,
  submitOrUpdateWorkerOffer,
  subscribeWorkerOfferForJob,
  syncWorkerCompletionStats,
  toggleWorkerAvailability,
  updateUserAccount,
  updateWorkerLiveLocation,
  upsertWorkerProfile,
  verifyArrivalPinAndStartJob,
  withdrawWorkerOffer,
  subscribeJobArrivalPin,
  ensureJobArrivalPin,
} from '../services/firestoreService';
import type {
  JobArrivalPin,
  JobContact,
  JobReview,
  PaymentMethod,
  ServiceJob,
  ServiceTradeId,
  WorkerOffer,
  WorkerProfile,
} from '../types/kaam';
import { compressTaskPhotoFile } from '../utils/imageUpload';
import {
  buildWorkerQuickBidPresets,
  computeOfferExpiryTimestamp,
  computeOfferRemainingSeconds,
  computeWorkerCompletionSummary,
  computeWorkerEarningsSummary,
  filterOpenJobsForWorker,
  filterTasksByKeyword,
  formatCountdownMmSs,
  formatCurrencyRs,
  formatJobScheduleSummary,
  formatNeighborhoodLabel,
  formatWorkerAverageRating,
  getCancellationReasonLabel,
  getJobReadinessInfo,
  getJobServiceDisplayName,
  PAYMENT_METHOD_LABELS,
  validateArrivalPinEntry,
  WORKER_OFFER_VALIDITY_MINUTES,
  WORKER_QUICK_ETA_OPTIONS,
} from '../utils/kaamLogic';
import { AcceptedJobChatPanel } from './AcceptedJobChatPanel';
import { JobStatusTracker } from './JobStatusTracker';
import { PhotoGalleryStrip } from './PhotoGalleryStrip';
import { PhotoVerificationCard } from './PhotoVerificationCard';
import { StarRating } from './StarRating';
import { WorkerEarningsSummarySection } from './WorkerEarningsSummarySection';
import { WorkerReviewsPanel } from './WorkerReviewsPanel';

const CancelJobModal = lazy(() =>
  import('./CancelJobModal').then((m) => ({ default: m.CancelJobModal }))
);
const DisputeReportModal = lazy(() =>
  import('./DisputeReportModal').then((m) => ({ default: m.DisputeReportModal }))
);
const JobReceiptModal = lazy(() =>
  import('./JobReceiptModal').then((m) => ({ default: m.JobReceiptModal }))
);
const SafetyShieldModal = lazy(() =>
  import('./SafetyShieldModal').then((m) => ({ default: m.SafetyShieldModal }))
);

function OpenJobBidCard({
  job,
  worker,
  highlighted = false,
}: {
  job: ServiceJob;
  worker: WorkerProfile;
  highlighted?: boolean;
}) {
  const [myOffer, setMyOffer] = useState<WorkerOffer | null>(null);
  const [proposedPrice, setProposedPrice] = useState<number>(job.offeredPrice);
  const [etaMinutes, setEtaMinutes] = useState<number>(30);
  const [validityMinutes, setValidityMinutes] = useState<number>(20);
  const [note, setNote] = useState('');
  const [editing, setEditing] = useState(false);
  const [expanded, setExpanded] = useState(Boolean(highlighted));
  const [saving, setSaving] = useState(false);
  const [acceptingDirect, setAcceptingDirect] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [error, setError] = useState('');

  useEffect(() => {
    if (highlighted) setExpanded(true);
  }, [highlighted]);

  useEffect(() => {
    const unsub = subscribeWorkerOfferForJob(job.id, worker.uid, (offer) => {
      setMyOffer(offer);
      if (offer) {
        setProposedPrice(offer.proposedPrice);
        setEtaMinutes(offer.etaMinutes);
        setNote(offer.note);
      }
    });
    return () => unsub();
  }, [job.id, worker.uid]);

  const hasTimedPendingOffer =
    myOffer?.status === 'pending' &&
    typeof myOffer.expiresAtMs === 'number' &&
    myOffer.expiresAtMs > 0;

  useEffect(() => {
    if (!hasTimedPendingOffer) return;
    setNowMs(Date.now());
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [hasTimedPendingOffer]);

  const serviceDisplay = getJobServiceDisplayName(job);
  const readiness = getJobReadinessInfo(job);
  const isDirectRequestToMe = job.preferredWorkerId === worker.uid;
  const quickPresets = buildWorkerQuickBidPresets(job.offeredPrice);
  const myOfferRemainingSec =
    myOffer?.status === 'pending'
      ? computeOfferRemainingSeconds(myOffer.expiresAtMs, nowMs)
      : null;

  const handleAcceptDirectTask = async () => {
    setError('');
    setAcceptingDirect(true);
    try {
      await acceptDirectJobRequest({ job, worker });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to accept direct request.');
    } finally {
      setAcceptingDirect(false);
    }
  };

  const handleSendOffer = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await submitOrUpdateWorkerOffer({
        job,
        worker,
        proposedPrice,
        etaMinutes,
        note,
        expiresAtMs: computeOfferExpiryTimestamp(validityMinutes),
      });
      setEditing(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send offer.');
    } finally {
      setSaving(false);
    }
  };

  const handleWithdraw = async () => {
    setError('');
    setSaving(true);
    try {
      await withdrawWorkerOffer(job.id, worker.uid);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to withdraw offer.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <article
      id={`job-${job.id}`}
      data-highlighted={highlighted ? 'true' : undefined}
      className={`border rounded-2xl p-5 space-y-3 transition-colors ${
        highlighted
          ? 'border-teal-600 ring-2 ring-teal-500/25 bg-teal-50/20'
          : 'border-slate-200 bg-white'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1 min-w-0 flex-1">
          <h3 className="text-base font-bold text-slate-900">{job.title}</h3>
          <div className="text-xs text-slate-600 flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 font-semibold text-teal-800">
              <MapPin className="w-3.5 h-3.5 text-teal-700 shrink-0" />
              {formatNeighborhoodLabel(job)}
            </span>
            <span className="text-[11px] text-slate-500">
              (Neighborhood · street &amp; phone unlock after acceptance)
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-slate-700">{serviceDisplay}</span>
            <span aria-hidden="true">·</span>
            <span>{formatJobScheduleSummary(job)}</span>
          </div>
          <p className="text-xs text-slate-500">
            Posted by {job.customerName}
            {isDirectRequestToMe && (
              <span className="ml-2 font-semibold text-amber-800">· Direct Request to You</span>
            )}
            {myOffer && (
              <span className="ml-2 font-semibold text-teal-700">
                · Your offer: {formatCurrencyRs(myOffer.proposedPrice)} ({myOffer.status})
              </span>
            )}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="text-right">
            <span className="block text-[11px] text-slate-500">Customer Offer</span>
            <span className="text-lg font-bold font-mono-tabular text-teal-800">
              {formatCurrencyRs(job.offeredPrice)}
            </span>
          </div>
          <button
            type="button"
            aria-expanded={expanded}
            data-testid={`open-job-toggle-${job.id}`}
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FAFAF9] border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800 whitespace-nowrap"
          >
            <span>{expanded ? 'Hide Details' : 'View Details'}</span>
            {expanded ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="pt-3 border-t border-slate-100 space-y-4">
          {isDirectRequestToMe && (
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5 text-xs">
                <p className="font-bold text-amber-950">Direct Request Sent Specifically to You</p>
                <p className="text-amber-900">
                  {job.customerName} requested you directly at {formatCurrencyRs(job.offeredPrice)}.
                  Accept now to confirm &amp; notify the customer instantly, or send a counter-offer
                  below.
                </p>
              </div>
              <button
                type="button"
                disabled={acceptingDirect || saving}
                onClick={handleAcceptDirectTask}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap disabled:opacity-60"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {acceptingDirect
                  ? 'Accepting...'
                  : `Accept Task (${formatCurrencyRs(job.offeredPrice)})`}
              </button>
            </div>
          )}

          <div className="text-xs text-slate-700 bg-[#FAFAF9] border border-slate-200 rounded-xl p-3 space-y-1">
            <div className="font-semibold text-slate-800">Work Checklist:</div>
        <ul className="list-disc list-inside space-y-0.5 text-slate-600">
          {job.scopeItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {job.description && <p className="pt-1 text-slate-600">Note: {job.description}</p>}
      </div>

      {job.voiceNoteDataUrl && (
        <div className="p-3 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1">
          <span className="block text-[11px] font-semibold text-slate-700">
            Customer Voice Note {job.voiceNoteDurationSec ? `(${job.voiceNoteDurationSec}s)` : ''}
          </span>
          <audio controls src={job.voiceNoteDataUrl} className="h-8 w-full" />
        </div>
      )}

      <PhotoGalleryStrip photos={job.issuePhotoDataUrls} label="Customer Issue Photos" />

      {/* Equipment & Site Access Verification Status (Shown before bidding) */}
      <div
        data-testid={`worker-job-readiness-${job.id}`}
        className={`rounded-xl border p-3 text-xs flex items-start gap-2.5 ${
          readiness.isVerified
            ? 'bg-teal-50/70 border-teal-200 text-teal-950'
            : 'bg-amber-50/80 border-amber-200 text-amber-950'
        }`}
      >
        {readiness.isVerified ? (
          <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
        ) : (
          <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
        )}
        <div className="space-y-0.5 min-w-0">
          <p className="font-bold">{readiness.statusLabel}</p>
          <p className={readiness.isVerified ? 'text-teal-900' : 'text-amber-900'}>
            {readiness.detailLabel}
          </p>
          {readiness.note && (
            <p className="pt-0.5 font-medium text-slate-800">
              Access / Equipment Note: {readiness.note}
            </p>
          )}
        </div>
      </div>

      {myOffer && myOffer.status === 'pending' && !editing ? (
        <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-200 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-teal-950 space-y-0.5">
            <p className="font-semibold">
              Your Pending Offer: <span className="font-mono-tabular">{formatCurrencyRs(myOffer.proposedPrice)}</span> · {myOffer.etaMinutes}{' '}
              min ETA
              {myOfferRemainingSec !== null && (
                <span
                  className={`font-mono-tabular ml-1.5 ${
                    myOfferRemainingSec === 0 ? 'text-rose-700' : 'text-teal-800'
                  }`}
                >
                  · {myOfferRemainingSec === 0 ? 'Expired (update offer)' : `Valid ${formatCountdownMmSs(myOfferRemainingSec)}`}
                </span>
              )}
            </p>
            {myOffer.note && <p className="text-teal-800">{myOffer.note}</p>}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="px-3 py-1.5 text-xs font-semibold text-teal-900 bg-white border border-teal-300 rounded-lg hover:bg-teal-50"
            >
              Edit Offer
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={handleWithdraw}
              className="px-3 py-1.5 text-xs font-semibold text-rose-700 bg-white border border-rose-200 rounded-lg hover:bg-rose-50"
            >
              Withdraw
            </button>
          </div>
        </div>
      ) : myOffer && myOffer.status === 'declined' ? (
        <p className="text-xs text-slate-500">Your earlier offer was declined by the customer.</p>
      ) : (
        <form onSubmit={handleSendOffer} className="space-y-3 pt-1">
          <div className="space-y-1.5">
            <span className="block text-xs text-slate-600 font-medium">
              1-tap price preset or custom amount:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {quickPresets.map((preset) => {
                const active = proposedPrice === preset.price;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setProposedPrice(preset.price)}
                    className={`px-2.5 py-1 rounded-lg border text-xs font-semibold font-mono-tabular transition-colors ${
                      active
                        ? 'bg-teal-700 text-white border-teal-700'
                        : 'bg-[#FAFAF9] text-slate-700 border-slate-300 hover:border-teal-700'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-slate-600 font-medium">ETA:</span>
              {WORKER_QUICK_ETA_OPTIONS.map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => setEtaMinutes(mins)}
                  className={`px-2 py-1 rounded-lg border text-[11px] font-semibold font-mono-tabular transition-colors ${
                    etaMinutes === mins
                      ? 'bg-teal-700 text-white border-teal-700'
                      : 'bg-[#FAFAF9] text-slate-700 border-slate-200 hover:border-teal-700'
                  }`}
                >
                  {mins}m
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-slate-600 font-medium">Valid for:</span>
              {WORKER_OFFER_VALIDITY_MINUTES.map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => setValidityMinutes(mins)}
                  className={`px-2 py-1 rounded-lg border text-[11px] font-semibold font-mono-tabular transition-colors ${
                    validityMinutes === mins
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-[#FAFAF9] text-slate-700 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  {mins}m
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-600">
                Your Price (Rs.)
              </label>
              <input
                type="number"
                min={100}
                max={1000000}
                value={proposedPrice}
                onChange={(e) => setProposedPrice(Number(e.target.value) || 0)}
                className="w-full px-3 py-2 text-sm font-mono-tabular font-semibold bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-600">
                Arrival ETA (minutes)
              </label>
              <input
                type="number"
                min={5}
                max={1440}
                value={etaMinutes}
                onChange={(e) => setEtaMinutes(Number(e.target.value) || 15)}
                className="w-full px-3 py-2 text-sm font-mono-tabular bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-600">
                Short Note (optional)
              </label>
              <input
                type="text"
                maxLength={250}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Tools ready, nearby..."
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
              />
            </div>
          </div>

          {error && <p className="text-xs text-rose-600">{error}</p>}

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl disabled:opacity-60"
            >
              <Send className="w-3.5 h-3.5" />
              {saving ? 'Sending...' : editing ? 'Update Offer' : 'Send Your Price Offer'}
            </button>
            {editing && (
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="px-3 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      )}
        </div>
      )}
    </article>
  );
}

export function AssignedJobCard({
  job,
  jobReview,
  currentUserId,
  currentUserName,
  emailVerified,
  defaultChatOpen = false,
  highlighted = false,
  onMessageClient,
  onReportDispute,
  onOpenSafetyShield,
  onCancelJob,
  onJobCompleted,
}: {
  job: ServiceJob;
  jobReview?: JobReview;
  currentUserId: string;
  currentUserName: string;
  emailVerified: boolean;
  defaultChatOpen?: boolean;
  highlighted?: boolean;
  onMessageClient?: (job: ServiceJob) => void;
  onReportDispute?: (job: ServiceJob) => void;
  onOpenSafetyShield?: (job: ServiceJob) => void;
  onCancelJob?: (job: ServiceJob) => void;
  onJobCompleted?: (
    job: ServiceJob,
    details: { paid: boolean; paymentMethod: PaymentMethod; actor: 'customer' | 'worker' }
  ) => void;
}) {
  const { language } = useLanguage();
  const [contact, setContact] = useState<JobContact | null>(null);
  const [contactChecked, setContactChecked] = useState(false);
  const [loadingContact, setLoadingContact] = useState(false);
  const [arrivalPinInput, setArrivalPinInput] = useState('');
  const [completionPhotoDataUrls, setCompletionPhotoDataUrls] = useState<string[]>(
    job.completionPhotoDataUrls || []
  );
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(job.paymentMethod || 'cash');
  const [paymentReference, setPaymentReference] = useState(job.paymentReference || '');
  const [showReceipt, setShowReceipt] = useState(false);
  const [expanded, setExpanded] = useState(Boolean(highlighted));
  const [updating, setUpdating] = useState(false);
  const [actionError, setActionError] = useState('');
  const isPaid = (job.paymentStatus || 'unpaid') === 'paid';

  useEffect(() => {
    if (highlighted) setExpanded(true);
  }, [highlighted]);

  const handleLoadContact = async () => {
    setLoadingContact(true);
    try {
      const data = await fetchJobContact(job.id);
      setContact(data);
      setContactChecked(true);
    } finally {
      setLoadingContact(false);
    }
  };

  const handleCompletionPhotoChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (files.length === 0) return;

    setActionError('');
    setUploadingPhoto(true);
    try {
      const remaining = Math.max(0, 2 - completionPhotoDataUrls.length);
      const next: string[] = [];
      for (const file of files.slice(0, remaining)) {
        const compressed = await compressTaskPhotoFile(file);
        next.push(compressed);
      }
      if (next.length > 0) {
        setCompletionPhotoDataUrls((prev) => [...prev, ...next].slice(0, 2));
      }
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Unable to attach completion photo.');
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleVerifyPinAndStart = async (e: FormEvent) => {
    e.preventDefault();
    const check = validateArrivalPinEntry(arrivalPinInput);
    if (!check.valid) {
      setActionError(check.error || 'Enter the 4-digit arrival PIN.');
      return;
    }
    setActionError('');
    setUpdating(true);
    try {
      await verifyArrivalPinAndStartJob(job.id, check.normalizedPin);
      setArrivalPinInput('');
    } catch (err) {
      setActionError(
        err instanceof Error
          ? err.message
          : 'Arrival PIN did not match. Ask the customer to verify their 4-digit booking PIN.'
      );
    } finally {
      setUpdating(false);
    }
  };

  const handleComplete = async (paid: boolean) => {
    setActionError('');
    setUpdating(true);
    try {
      await completeJobWithPayment(job.id, paid, {
        paymentMethod,
        paymentReference,
        completionPhotoDataUrls,
      });
      onJobCompleted?.(
        {
          ...job,
          status: 'completed',
          paymentStatus: paid ? 'paid' : 'unpaid',
          paymentMethod,
          paymentReference,
          completionPhotoDataUrls,
        },
        { paid, paymentMethod, actor: 'worker' }
      );
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Unable to update job completion.');
    } finally {
      setUpdating(false);
    }
  };

  const handleConfirmPaid = async () => {
    setActionError('');
    setUpdating(true);
    try {
      await confirmJobPaid(job.id, {
        paymentMethod,
        paymentReference,
        completionPhotoDataUrls,
      });
      onJobCompleted?.(
        {
          ...job,
          status: 'completed',
          paymentStatus: 'paid',
          paymentMethod,
          paymentReference,
          completionPhotoDataUrls,
        },
        { paid: true, paymentMethod, actor: 'worker' }
      );
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Unable to confirm payment.');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <article
      id={`job-${job.id}`}
      data-highlighted={highlighted ? 'true' : undefined}
      className={`border rounded-2xl p-5 space-y-3 transition-colors ${
        highlighted
          ? 'border-teal-600 ring-2 ring-teal-500/25 bg-teal-50/20'
          : 'border-slate-200 bg-white'
      }`}
    >
      {highlighted && (
        <div className="text-[11px] font-bold text-teal-800 pb-1 border-b border-teal-200/70">
          Opened from notification
        </div>
      )}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1 min-w-0 flex-1">
          <h3 className="text-base font-bold text-slate-900">{job.title}</h3>
          <div className="text-xs text-slate-600 flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 font-semibold text-teal-800">
              <MapPin className="w-3.5 h-3.5 text-teal-700 shrink-0" />
              {formatNeighborhoodLabel(job)}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-slate-700">{getJobServiceDisplayName(job)}</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-teal-800 capitalize">
              {job.status.replace('_', ' ')}
            </span>
            <span aria-hidden="true">·</span>
            <span>Client: {job.customerName}</span>
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <div className="text-right">
            <span className="block text-[11px] text-slate-500">Agreed Price</span>
            <span className="text-base font-bold font-mono-tabular text-slate-900">
              {formatCurrencyRs(job.agreedPrice)}
            </span>
          </div>
          <button
            type="button"
            aria-expanded={expanded}
            data-testid={`assigned-job-toggle-${job.id}`}
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FAFAF9] border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800 whitespace-nowrap"
          >
            <span>{expanded ? 'Hide Details' : 'View Details'}</span>
            {expanded ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="pt-3 border-t border-slate-100 space-y-3">
          <JobStatusTracker status={job.status} />

          <p className="text-xs text-slate-600">Tasks: {job.scopeItems.join(' · ')}</p>

          <p className="text-xs text-slate-600 inline-flex items-center gap-1.5">
            <CalendarClock className="w-3.5 h-3.5 text-teal-700 shrink-0" />
            <span>{formatJobScheduleSummary(job)}</span>
          </p>

          {(() => {
            const readiness = getJobReadinessInfo(job);
            if (!readiness.isVerified && !readiness.note) return null;
            return (
              <div className="px-3 py-2 rounded-xl bg-teal-50/70 border border-teal-200 text-xs text-teal-900 flex items-start gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold">{readiness.statusLabel}</span>
                  {readiness.note ? <span> · {readiness.note}</span> : null}
                </div>
              </div>
            );
          })()}

          {job.voiceNoteDataUrl && (
            <div className="p-3 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1">
              <span className="block text-[11px] font-semibold text-slate-700">
                Customer Voice Note {job.voiceNoteDurationSec ? `(${job.voiceNoteDurationSec}s)` : ''}
              </span>
              <audio controls src={job.voiceNoteDataUrl} className="h-8 w-full" />
            </div>
          )}

          <PhotoGalleryStrip photos={job.issuePhotoDataUrls} label="Issue Photos" />
          <PhotoGalleryStrip
            photos={job.completionPhotoDataUrls || completionPhotoDataUrls}
            label="Completion Photos"
          />

          {(job.status === 'in_progress' || job.status === 'completed') && (
            <PhotoVerificationCard
              job={job}
              afterPhotos={completionPhotoDataUrls}
              emailVerified={emailVerified}
            />
          )}

      {contact ? (
        <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-950 space-y-1">
          <div className="flex items-center gap-2 font-semibold">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>Address: {contact.address}</span>
          </div>
          <div className="flex items-center gap-2 font-semibold">
            <Phone className="w-3.5 h-3.5 shrink-0" />
            <span>Phone: {contact.phone}</span>
          </div>
          {contact.notes && <p className="text-teal-800">Notes: {contact.notes}</p>}
        </div>
      ) : contactChecked ? (
        <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-3">
          Customer hasn&apos;t attached street address yet — ask in live chat below.
        </p>
      ) : (
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleLoadContact}
            disabled={loadingContact}
            className="px-3.5 py-2 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-xl hover:bg-teal-100"
          >
            {loadingContact ? 'Loading Customer Contact...' : 'View Unlocked Address & Phone'}
          </button>
        </div>
      )}

      <AcceptedJobChatPanel
        job={job}
        currentUserId={currentUserId}
        currentUserName={currentUserName}
        emailVerified={emailVerified}
        defaultOpen={defaultChatOpen}
        onOpenFullInbox={onMessageClient}
      />

      {actionError && (
        <p role="alert" className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
          {actionError}
        </p>
      )}

      {job.status === 'accepted' && (
        <WorkerArrivalPinBox
          jobId={job.id}
          customerId={job.customerId}
          assignedWorkerId={job.assignedWorkerId || currentUserId}
          onVerifyPin={async (pin) => {
            await verifyArrivalPinAndStartJob(job.id, pin);
          }}
          updating={updating}
          setActionError={setActionError}
        />
      )}

      {job.status === 'cancelled' && (job.cancellationReason || job.cancellationNote) && (
        <div className="px-3.5 py-2.5 rounded-xl bg-rose-50/70 border border-rose-200 text-xs text-rose-900 space-y-0.5">
          <p className="font-semibold">
            {job.cancelledByRole === 'worker' ? 'Cancelled by Worker' : 'Cancelled by Customer'} ·{' '}
            {getCancellationReasonLabel(job.cancellationReason, language)}
          </p>
          {job.cancellationNote && <p className="text-rose-800">{job.cancellationNote}</p>}
        </div>
      )}

      {(job.status === 'accepted' || job.status === 'in_progress') && (
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          {onOpenSafetyShield ? (
            <button
              type="button"
              onClick={() => onOpenSafetyShield(job)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-50 border border-rose-200 hover:bg-rose-100 text-xs font-semibold text-rose-800"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              Safety Shield
            </button>
          ) : (
            <span />
          )}
          {job.status === 'accepted' && onCancelJob && (
            <button
              type="button"
              onClick={() => onCancelJob(job)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 hover:underline"
            >
              <XCircle className="w-3.5 h-3.5" />
              Cancel Booking
            </button>
          )}
        </div>
      )}

      {job.status !== 'completed' && job.status !== 'cancelled' && (
        <div className="p-3.5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-800">
              After-Work Completion Photos &amp; Payment Details
            </span>
            {completionPhotoDataUrls.length < 2 && (
              <label
                htmlFor={`worker-completion-photo-${job.id}`}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800 cursor-pointer"
              >
                <Camera className="w-3.5 h-3.5 text-teal-700" />
                {uploadingPhoto ? 'Optimizing...' : 'Upload After-Work Photo'}
                <input
                  id={`worker-completion-photo-${job.id}`}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  disabled={uploadingPhoto}
                  onChange={handleCompletionPhotoChange}
                  className="sr-only"
                />
              </label>
            )}
          </div>

          {completionPhotoDataUrls.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {completionPhotoDataUrls.map((_, idx) => (
                <button
                  key={`remove-comp-${job.id}-${idx}`}
                  type="button"
                  onClick={() =>
                    setCompletionPhotoDataUrls((prev) => prev.filter((__, i) => i !== idx))
                  }
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-rose-700 hover:bg-rose-50"
                >
                  <Trash2 className="w-3 h-3" />
                  Remove After Photo {idx + 1}
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <select
              aria-label={`Payment method received for ${job.title}`}
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
              className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl"
            >
              {(Object.keys(PAYMENT_METHOD_LABELS) as PaymentMethod[]).map((method) => (
                <option key={method} value={method}>
                  {PAYMENT_METHOD_LABELS[method]}
                </option>
              ))}
            </select>
            {paymentMethod !== 'cash' && (
              <input
                type="text"
                maxLength={80}
                aria-label="Optional payment reference"
                value={paymentReference}
                onChange={(e) => setPaymentReference(e.target.value)}
                placeholder="Transaction / TID # (optional)"
                className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl"
              />
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={updating}
              onClick={() => handleComplete(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl disabled:opacity-60"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {updating ? 'Saving...' : 'Completed & Payment Received'}
            </button>
            <button
              type="button"
              disabled={updating}
              onClick={() => handleComplete(false)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl disabled:opacity-60"
            >
              Mark Completed (Unpaid)
            </button>
          </div>
        </div>
      )}

      {job.status === 'completed' && !isPaid && (
        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200">
          <span className="text-xs font-medium text-amber-700">
            Completed · Awaiting payment confirmation
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label={`Payment method for ${job.title}`}
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
              className="px-2.5 py-1.5 text-xs bg-[#FAFAF9] border border-slate-300 rounded-lg"
            >
              {(Object.keys(PAYMENT_METHOD_LABELS) as PaymentMethod[]).map((method) => (
                <option key={method} value={method}>
                  {PAYMENT_METHOD_LABELS[method]}
                </option>
              ))}
            </select>
            <button
              type="button"
              disabled={updating}
              onClick={handleConfirmPaid}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl disabled:opacity-60"
            >
              <Wallet className="w-3.5 h-3.5" />
              {updating ? 'Saving...' : 'Payment Received — Add to Earnings'}
            </button>
          </div>
        </div>
      )}

      {job.status === 'completed' && isPaid && (
        <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-teal-700">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>
              Completed &amp; Payment Added ({PAYMENT_METHOD_LABELS[job.paymentMethod || 'cash']})
            </span>
          </span>
        </div>
      )}

      {job.status === 'completed' && (
        <div className="p-3 rounded-xl bg-amber-50/50 border border-amber-200 text-xs flex items-start gap-2">
          <Star
            className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
              jobReview ? 'fill-amber-500 text-amber-500' : 'text-amber-600'
            }`}
          />
          {jobReview ? (
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 font-bold text-slate-900">
                <span>Work Quality: {jobReview.rating}/5 ★</span>
                {typeof jobReview.behaviorRating === 'number' && jobReview.behaviorRating > 0 && (
                  <span className="text-teal-800">
                    Behavior &amp; Courtesy: {jobReview.behaviorRating}/5 ★
                  </span>
                )}
              </div>
              {jobReview.comment ? (
                <p className="text-slate-700">&ldquo;{jobReview.comment}&rdquo;</p>
              ) : (
                <p className="text-slate-500 italic">Rated without written comment.</p>
              )}
              {jobReview.behaviorComment && (
                <p className="text-teal-900">
                  Behavior feedback: &ldquo;{jobReview.behaviorComment}&rdquo;
                </p>
              )}
            </div>
          ) : (
            <span className="text-amber-900">
              Awaiting customer&apos;s 1–5 star quality &amp; behavior rating from Hired Jobs or profile.
            </span>
          )}
        </div>
      )}

      {(onReportDispute || job.status === 'completed') && (
        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          {job.status === 'completed' ? (
            <button
              type="button"
              onClick={() => setShowReceipt(true)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 hover:underline"
            >
              <Receipt className="w-3.5 h-3.5" />
              View / Download Receipt
            </button>
          ) : (
            <span />
          )}
          {onReportDispute && (
            <button
              type="button"
              onClick={() => onReportDispute(job)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-rose-700"
            >
              <Flag className="w-3.5 h-3.5" />
              Report Dispute
            </button>
          )}
        </div>
      )}
        </div>
      )}

      {showReceipt && (
        <Suspense fallback={null}>
          <JobReceiptModal job={job} onClose={() => setShowReceipt(false)} />
        </Suspense>
      )}
    </article>
  );
}

interface WorkerPortalPanelProps {
  reviews?: JobReview[];
  focusedJobId?: string;
  searchQuery?: string;
  onSearchQueryChange?: (value: string) => void;
  onMessageClient?: (job: ServiceJob) => void;
  onOpenHiredJobs?: () => void;
  onOpenAssignedJob?: (jobId: string) => void;
  onJobCompleted?: (
    job: ServiceJob,
    details: { paid: boolean; paymentMethod: PaymentMethod; actor: 'customer' | 'worker' }
  ) => void;
}

export function WorkerPortalPanel({
  reviews = [],
  focusedJobId = '',
  searchQuery,
  onSearchQueryChange,
  onMessageClient,
  onOpenHiredJobs,
  onOpenAssignedJob,
  onJobCompleted,
}: WorkerPortalPanelProps) {
  const {
    user,
    userAccount,
    workerProfile,
    workerOpenJobs: openJobs,
    workerAssignedJobs: assignedJobs,
    fcmRegistration,
    pushPermission,
    workerNotifications,
    unreadWorkerNotificationCount,
    enableWorkerPushAlerts,
    sendTestWorkerPush,
    markWorkerAlertRead,
    markAllWorkerAlertsRead,
  } = useAuth();
  const [editingProfile, setEditingProfile] = useState(false);
  const [pushLoading, setPushLoading] = useState(false);
  const [pushFeedback, setPushFeedback] = useState('');

  const [displayName, setDisplayName] = useState(
    workerProfile?.displayName || userAccount?.displayName || user?.displayName || ''
  );
  const [workerTitle, setWorkerTitle] = useState(workerProfile?.workerTitle || '');
  const [phone, setPhone] = useState(userAccount?.phone || '');
  const [address, setAddress] = useState(userAccount?.address || '');
  const [primaryTrade, setPrimaryTrade] = useState<ServiceTradeId>(
    workerProfile?.primaryTrade || 'carpenter'
  );
  const [trades, setTrades] = useState<ServiceTradeId[]>(
    workerProfile?.trades || ['carpenter']
  );
  const [city, setCity] = useState(workerProfile?.city || 'Lahore');
  const [area, setArea] = useState(workerProfile?.area || userAccount?.defaultArea || '');
  const [baseRate, setBaseRate] = useState(workerProfile?.baseRate || 1200);
  const [experienceYears, setExperienceYears] = useState(workerProfile?.experienceYears || 2);
  const [bio, setBio] = useState(workerProfile?.bio || '');
  const [isAvailable, setIsAvailable] = useState(workerProfile?.isAvailable ?? true);

  const [profileError, setProfileError] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);
  const [gpsStatus, setGpsStatus] = useState('');
  const [updatingGps, setUpdatingGps] = useState(false);

  const [onlyMyTrades, setOnlyMyTrades] = useState(true);
  const [onlyMyCity, setOnlyMyCity] = useState(false);
  const [onlyActiveAssigned, setOnlyActiveAssigned] = useState(false);
  const [localSearchQuery, setLocalSearchQuery] = useState('');
  const [highlightedJobId, setHighlightedJobId] = useState<string>(focusedJobId);
  const [disputeJob, setDisputeJob] = useState<ServiceJob | null>(null);
  const [safetyJob, setSafetyJob] = useState<ServiceJob | null>(null);
  const [cancelModalJob, setCancelModalJob] = useState<ServiceJob | null>(null);
  const lastSyncedStatsRef = useRef('');
  const lastAutoPhoneRef = useRef('');
  const lastAutoAddressRef = useRef('');

  const effectiveQuery = searchQuery ?? localSearchQuery;
  const setEffectiveQuery = onSearchQueryChange ?? setLocalSearchQuery;

  useEffect(() => {
    if (focusedJobId) {
      setHighlightedJobId(focusedJobId);
    }
  }, [focusedJobId]);

  useEffect(() => {
    if (!highlightedJobId) return;
    const inOpen = openJobs.some((j) => j.id === highlightedJobId);
    const inAssigned = assignedJobs.some((j) => j.id === highlightedJobId);
    if (!inOpen && !inAssigned) return;

    if (inOpen) {
      if (onlyMyTrades) setOnlyMyTrades(false);
      if (onlyMyCity) setOnlyMyCity(false);
    }
    if (inAssigned && onlyActiveAssigned) {
      setOnlyActiveAssigned(false);
    }
    if (effectiveQuery.trim()) {
      setEffectiveQuery('');
    }
    const timer = window.setTimeout(() => {
      document.getElementById(`job-${highlightedJobId}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 90);
    return () => window.clearTimeout(timer);
  }, [
    highlightedJobId,
    openJobs,
    assignedJobs,
    onlyMyTrades,
    onlyMyCity,
    onlyActiveAssigned,
    effectiveQuery,
    setEffectiveQuery,
  ]);

  const handleShareLiveGps = () => {
    if (!user || !workerProfile) return;
    if (!navigator.geolocation) {
      setGpsStatus('GPS is unavailable on this browser.');
      return;
    }
    setUpdatingGps(true);
    setGpsStatus('Reading GPS coordinates...');
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;
          const locationName = workerProfile.area
            ? `${workerProfile.area}, ${workerProfile.city}`
            : workerProfile.city;
          await updateWorkerLiveLocation({
            uid: user.uid,
            lat,
            lng,
            locationName,
          });
          setGpsStatus(`Live GPS updated (${lat.toFixed(4)}, ${lng.toFixed(4)}).`);
        } catch (err) {
          setGpsStatus(err instanceof Error ? err.message : 'Unable to save GPS coordinates.');
        } finally {
          setUpdatingGps(false);
        }
      },
      () => {
        setGpsStatus('Location permission declined.');
        setUpdatingGps(false);
      },
      { timeout: 8000 }
    );
  };

  useEffect(() => {
    if (workerProfile) {
      setDisplayName(workerProfile.displayName);
      setWorkerTitle(workerProfile.workerTitle || '');
      setPrimaryTrade(workerProfile.primaryTrade);
      setTrades(workerProfile.trades);
      setCity(workerProfile.city);
      setArea(workerProfile.area);
      setBaseRate(workerProfile.baseRate);
      setExperienceYears(workerProfile.experienceYears);
      setBio(workerProfile.bio);
      setIsAvailable(workerProfile.isAvailable);
    }
  }, [workerProfile]);

  useEffect(() => {
    if (!userAccount) return;
    if (userAccount.phone && userAccount.phone !== lastAutoPhoneRef.current) {
      lastAutoPhoneRef.current = userAccount.phone;
      setPhone((prev) => prev || userAccount.phone || '');
    }
    if (userAccount.address && userAccount.address !== lastAutoAddressRef.current) {
      lastAutoAddressRef.current = userAccount.address;
      setAddress((prev) => prev || userAccount.address || '');
    }
  }, [userAccount]);

  useEffect(() => {
    if (!user?.uid || !user.emailVerified || !workerProfile) return;
    const jobStats = computeWorkerCompletionSummary({
      jobs: assignedJobs,
      workerId: user.uid,
    });
    const storedCompleted = workerProfile.completedJobsCount || 0;
    const storedCancelled = workerProfile.cancelledJobsCount || 0;
    if (
      jobStats.completedCount <= storedCompleted &&
      jobStats.cancelledCount <= storedCancelled
    ) {
      return;
    }
    const nextCompleted = Math.max(storedCompleted, jobStats.completedCount);
    const nextCancelled = Math.max(storedCancelled, jobStats.cancelledCount);
    const key = `${user.uid}:${nextCompleted}:${nextCancelled}`;
    if (lastSyncedStatsRef.current === key) return;
    lastSyncedStatsRef.current = key;
    void syncWorkerCompletionStats({
      workerId: user.uid,
      completedJobsCount: nextCompleted,
      cancelledJobsCount: nextCancelled,
    }).catch(() => {
      // ignore background sync failure
    });
  }, [user?.uid, user?.emailVerified, workerProfile, assignedJobs]);

  const toggleExtraTrade = (id: ServiceTradeId) => {
    setTrades((prev) => {
      if (prev.includes(id)) {
        if (prev.length === 1 || id === primaryTrade) return prev;
        return prev.filter((t) => t !== id);
      }
      if (prev.length >= 4) return prev;
      return [...prev, id];
    });
  };

  const handleSaveWorkerProfile = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setProfileError('');
    if (!user.emailVerified) {
      setProfileError('Please verify your email address (or sign in with Google) first.');
      return;
    }
    if (displayName.trim().length < 2) {
      setProfileError('Enter your name (at least 2 characters).');
      return;
    }
    if (workerTitle.trim().length < 2) {
      setProfileError('Enter your worker title (e.g. Senior Carpenter & Lock Specialist).');
      return;
    }
    if (phone.trim().length < 5) {
      setProfileError('Enter your phone number (kept private on your account).');
      return;
    }
    if (address.trim().length < 3) {
      setProfileError('Enter your home or workshop address.');
      return;
    }
    if (city.trim().length < 2 || area.trim().length < 2) {
      setProfileError('Enter both your city and neighborhood area.');
      return;
    }
    setSavingProfile(true);
    try {
      await updateUserAccount(user.uid, {
        displayName: displayName.trim(),
        phone: phone.trim(),
        defaultArea: area.trim(),
        address: address.trim(),
        accountType:
          userAccount?.accountType === 'customer' ? 'both' : userAccount?.accountType || 'worker',
      });

      await upsertWorkerProfile({
        uid: user.uid,
        displayName: displayName.trim(),
        workerTitle: workerTitle.trim(),
        photoUrl: user.photoURL || '',
        primaryTrade,
        trades: trades.includes(primaryTrade) ? trades : [primaryTrade, ...trades].slice(0, 4),
        city: city.trim(),
        area: area.trim(),
        baseRate,
        experienceYears,
        bio,
        isAvailable,
      });
      setEditingProfile(false);
    } catch (err) {
      setProfileError(err instanceof Error ? err.message : 'Unable to save worker profile.');
    } finally {
      setSavingProfile(false);
    }
  };

  if (!workerProfile || editingProfile) {
    return (
      <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="space-y-1 border-b border-slate-200 pb-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">
              {workerProfile ? 'Edit Skilled Worker Profile' : 'Register as a Skilled Worker'}
            </h2>
            <span className="font-urdu text-lg font-bold text-amber-700">کاریگر پروفائل</span>
          </div>
          <p className="text-sm text-slate-600">
            Add your name, worker title, email, phone number, and address. Your trade title &amp;
            area appear publicly; phone, email, and street address stay private.
          </p>
        </div>

        <form onSubmit={handleSaveWorkerProfile} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="w-name" className="block text-sm font-medium text-slate-700">
                Full Name
              </label>
              <input
                id="w-name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="e.g. Ustad Tariq Mahmood"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="w-title" className="block text-sm font-medium text-slate-700">
                Worker Title (Who You Are)
              </label>
              <input
                id="w-title"
                maxLength={80}
                value={workerTitle}
                onChange={(e) => setWorkerTitle(e.target.value)}
                placeholder="e.g. Senior Carpenter & Lock Specialist"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="w-email" className="block text-sm font-medium text-slate-700">
                Account Email (Private)
              </label>
              <input
                id="w-email"
                type="email"
                readOnly
                value={user?.email || userAccount?.email || ''}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF9] text-slate-600 border border-slate-200 rounded-xl"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="w-phone" className="block text-sm font-medium text-slate-700">
                Phone Number (Private)
              </label>
              <input
                id="w-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0300-1234567"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="w-address" className="block text-sm font-medium text-slate-700">
              Full Street / Shop Address (Private)
            </label>
            <input
              id="w-address"
              maxLength={200}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="e.g. Shop 4, Main Market, Gulberg III"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="w-primary" className="block text-sm font-medium text-slate-700">
              Primary Service Category
            </label>
            <select
              id="w-primary"
              value={primaryTrade}
              onChange={(e) => {
                const next = e.target.value as ServiceTradeId;
                setPrimaryTrade(next);
                if (!trades.includes(next)) {
                  setTrades((prev) => [next, ...prev].slice(0, 4));
                }
              }}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
            >
              {SERVICE_CATALOG.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.nameEn} ({s.nameUr})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <span className="block text-sm font-medium text-slate-700">
              All Services You Offer (up to 4)
            </span>
            <div className="flex flex-wrap gap-2">
              {SERVICE_CATALOG.map((s) => {
                const active = trades.includes(s.id);
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => toggleExtraTrade(s.id)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-teal-700 text-white border-teal-700'
                        : 'bg-[#FAFAF9] text-slate-700 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {s.nameEn}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="w-city" className="block text-sm font-medium text-slate-700">
                City
              </label>
              <input
                id="w-city"
                list="kaam-worker-cities"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
              />
              <datalist id="kaam-worker-cities">
                {POPULAR_CITIES.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="w-area" className="block text-sm font-medium text-slate-700">
                Service Neighborhood / Area
              </label>
              <input
                id="w-area"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="e.g. Gulberg III, Model Town"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="w-rate" className="block text-sm font-medium text-slate-700">
                Typical Starting Rate (Rs.)
              </label>
              <input
                id="w-rate"
                type="number"
                min={100}
                max={500000}
                value={baseRate}
                onChange={(e) => setBaseRate(Number(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 text-sm font-mono-tabular bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="w-exp" className="block text-sm font-medium text-slate-700">
                Years of Experience
              </label>
              <input
                id="w-exp"
                type="number"
                min={0}
                max={60}
                value={experienceYears}
                onChange={(e) => setExperienceYears(Number(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 text-sm font-mono-tabular bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="w-bio" className="block text-sm font-medium text-slate-700">
              Short Bio / Tools &amp; Specialties
            </label>
            <textarea
              id="w-bio"
              rows={2}
              maxLength={300}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="e.g. Complete wood lock, wardrobe & door repair tools on motorbike."
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
            />
          </div>

          <label className="flex items-center gap-3 text-sm font-medium text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={isAvailable}
              onChange={(e) => setIsAvailable(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-teal-700"
            />
            Show me as Available Now to customers in my area
          </label>

          {profileError && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{profileError}</span>
            </div>
          )}

          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={savingProfile}
              className="px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold transition-colors"
            >
              {savingProfile ? 'Saving...' : 'Save Worker Profile'}
            </button>
            {workerProfile && (
              <button
                type="button"
                onClick={() => setEditingProfile(false)}
                className="px-4 py-3 text-sm font-semibold text-slate-600 hover:text-slate-900"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="pt-4 border-t border-slate-200">
          <WorkerVerificationPanel compact />
        </div>
      </div>
    );
  }

  const matchedOpenJobs = filterOpenJobsForWorker(
    openJobs.filter((j) => j.customerId !== user?.uid),
    workerProfile,
    onlyMyTrades,
    onlyMyCity
  );
  const visibleOpenJobs = filterTasksByKeyword(matchedOpenJobs, effectiveQuery, {
    activeOnly: true,
  });
  const visibleAssignedJobs = filterTasksByKeyword(assignedJobs, effectiveQuery, {
    activeOnly: onlyActiveAssigned,
  });
  const earningsSummary = computeWorkerEarningsSummary(assignedJobs);
  const completionSummary = computeWorkerCompletionSummary({
    completedJobsCount: workerProfile.completedJobsCount,
    cancelledJobsCount: workerProfile.cancelledJobsCount,
    jobs: assignedJobs,
    workerId: workerProfile.uid,
  });
  const ratingInfo = formatWorkerAverageRating(workerProfile.uid, reviews);

  return (
    <div className="space-y-8">
      {/* Worker Status, Average Rating & Earnings Summary */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-bold text-slate-900">{workerProfile.displayName}</h2>
            <VerifiedWorkerBadge worker={workerProfile} size="sm" showNonVerifiedStatus />
            {workerProfile.workerTitle && (
              <span className="text-sm font-semibold text-teal-800">
                · {workerProfile.workerTitle}
              </span>
            )}
            <StarRating
              rating={ratingInfo.averageRating}
              reviewCount={ratingInfo.reviewCount}
              size="sm"
              emptyLabel="No reviews yet"
            />
            <span className="text-xs text-slate-500">
              · {SERVICE_BY_ID[workerProfile.primaryTrade]?.nameEn} · {workerProfile.area},{' '}
              {workerProfile.city}
            </span>
          </div>
          <p className="text-xs text-slate-600">
            Starting Rate: {formatCurrencyRs(workerProfile.baseRate)} ·{' '}
            {workerProfile.experienceYears} yrs exp ·{' '}
            <span className="font-mono-tabular font-semibold text-slate-800">
              {completionSummary.label}
            </span>{' '}
            · Confirmed Earnings:{' '}
            <span className="font-mono-tabular font-bold text-teal-800">
              {formatCurrencyRs(earningsSummary.totalEarnings)}
            </span>{' '}
            · Status:{' '}
            <span
              className={
                workerProfile.isAvailable
                  ? 'text-teal-700 font-semibold'
                  : 'text-slate-600 font-semibold'
              }
            >
              {workerProfile.isAvailable ? 'Online & Visible' : 'Offline'}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={updatingGps}
            onClick={handleShareLiveGps}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-teal-200 bg-teal-50 text-teal-900 hover:bg-teal-100"
          >
            <Navigation className="w-3.5 h-3.5" />
            {updatingGps ? 'Updating GPS...' : 'Share Live GPS'}
          </button>
          <button
            type="button"
            onClick={() =>
              user && toggleWorkerAvailability(user.uid, !workerProfile.isAvailable)
            }
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-colors ${
              workerProfile.isAvailable
                ? 'bg-teal-50 border-teal-300 text-teal-900 hover:bg-teal-100'
                : 'bg-[#FAFAF9] border-slate-300 text-slate-800 hover:bg-white'
            }`}
          >
            {workerProfile.isAvailable ? 'Go Offline' : 'Go Online'}
          </button>
          <button
            type="button"
            onClick={() => setEditingProfile(true)}
            className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-300 bg-white hover:bg-slate-50 text-slate-800"
          >
            Edit Worker Profile
          </button>
        </div>
      </div>

      {gpsStatus && (
        <p className="text-xs text-teal-800 bg-teal-50 border border-teal-200 rounded-xl px-4 py-2">
          {gpsStatus}
        </p>
      )}

      {/* Private Worker Earnings Summary (Only visible to the worker himself) */}
      <WorkerEarningsSummarySection
        workerProfile={workerProfile}
        currentUserId={user?.uid}
        assignedJobs={assignedJobs}
      />

      {/* Worker Verification Badge & Certification Upload */}
      <WorkerVerificationPanel />

      {/* Firestore-Triggered Real-Time Push Notifications (FCM) */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <BellRing className="w-4 h-4 text-teal-700 shrink-0" />
              <h3 className="text-sm font-bold text-slate-900">
                Real-Time Job &amp; Offer Push Notifications (FCM)
              </h3>
              <span
                className={`px-2 py-0.5 rounded-md text-[11px] font-semibold border ${
                  fcmRegistration?.pushEnabled && pushPermission === 'granted'
                    ? 'bg-teal-50 border-teal-200 text-teal-800'
                    : 'bg-[#FAFAF9] border-slate-200 text-slate-600'
                }`}
              >
                {fcmRegistration?.pushEnabled && pushPermission === 'granted'
                  ? fcmRegistration.token
                    ? 'FCM Token Active'
                    : 'Live SW Push Active'
                  : pushPermission === 'denied'
                    ? 'Blocked in Browser'
                    : 'Off'}
              </span>
              {unreadWorkerNotificationCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-amber-600 text-white text-[10px] font-bold font-mono-tabular">
                  {unreadWorkerNotificationCount} unread
                </span>
              )}
            </div>
            <p className="text-xs text-slate-600">
              Automatically triggers when a customer posts a new matching job in{' '}
              <span className="font-semibold text-slate-800">
                {workerProfile.area}, {workerProfile.city}
              </span>{' '}
              ({workerProfile.trades.map((tr) => SERVICE_BY_ID[tr]?.nameEn || tr).join(', ')}), sends
              a direct work request, accepts your bid, or messages you in Inbox.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={pushLoading}
              onClick={async () => {
                setPushLoading(true);
                try {
                  const res = await enableWorkerPushAlerts();
                  setPushFeedback(res.message);
                } finally {
                  setPushLoading(false);
                }
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-teal-700 hover:bg-teal-800 text-white whitespace-nowrap disabled:opacity-60"
            >
              <Bell className="w-3.5 h-3.5" />
              {pushLoading
                ? 'Enabling...'
                : fcmRegistration?.pushEnabled && pushPermission === 'granted'
                  ? 'Refresh Push Token'
                  : 'Enable Job Push Alerts'}
            </button>
            <button
              type="button"
              disabled={pushLoading}
              onClick={async () => {
                setPushLoading(true);
                try {
                  const res = await sendTestWorkerPush();
                  setPushFeedback(res.message);
                } finally {
                  setPushLoading(false);
                }
              }}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-300 bg-[#FAFAF9] hover:bg-white text-slate-800 whitespace-nowrap disabled:opacity-60"
            >
              Send Test Push
            </button>
          </div>
        </div>

        {pushFeedback && (
          <p className="text-xs text-teal-900 bg-teal-50 border border-teal-200 rounded-xl px-3.5 py-2">
            {pushFeedback}
          </p>
        )}

        {workerNotifications.length > 0 && (
          <div className="pt-3 border-t border-slate-200 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-800">
                Recent Triggered Alerts ({workerNotifications.length})
              </span>
              {unreadWorkerNotificationCount > 0 && (
                <button
                  type="button"
                  onClick={() => void markAllWorkerAlertsRead()}
                  className="text-xs font-semibold text-teal-700 hover:underline"
                >
                  Mark all read
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-56 overflow-y-auto">
              {workerNotifications.slice(0, 6).map((alert) => (
                <div
                  key={alert.id}
                  className={`p-3 rounded-xl border text-xs flex items-start justify-between gap-3 ${
                    alert.read
                      ? 'bg-[#FAFAF9] border-slate-200 text-slate-600'
                      : 'bg-amber-50/60 border-amber-300 text-slate-900'
                  }`}
                >
                  <div className="space-y-0.5 min-w-0">
                    <p className="font-bold truncate">{alert.title}</p>
                    <p className="text-[11px] text-slate-600 line-clamp-2">{alert.body}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {alert.jobId && (
                      <button
                        type="button"
                        onClick={() => {
                          const isAssigned = assignedJobs.some((j) => j.id === alert.jobId);
                          if (!alert.read) void markWorkerAlertRead(alert.id);
                          if (isAssigned && onOpenAssignedJob) {
                            onOpenAssignedJob(alert.jobId);
                            return;
                          }
                          setHighlightedJobId(alert.jobId);
                        }}
                        className="px-2 py-1 rounded-lg bg-white border border-teal-300 hover:border-teal-600 text-[11px] font-semibold text-teal-800 whitespace-nowrap"
                      >
                        Open Job
                      </button>
                    )}
                    {!alert.read && (
                      <button
                        type="button"
                        onClick={() => void markWorkerAlertRead(alert.id)}
                        className="px-2 py-1 rounded-lg bg-white border border-amber-300 hover:border-amber-500 text-[11px] font-semibold text-amber-950 whitespace-nowrap"
                      >
                        Mark read
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Keyword Search Filter for Active Open & Assigned Tasks */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
          <input
            id="worker-task-keyword-search"
            type="search"
            aria-label="Search active open and assigned tasks by description or service requirement"
            value={effectiveQuery}
            onChange={(e) => setEffectiveQuery(e.target.value)}
            placeholder="Search active tasks by description, work checklist requirement (e.g. R32 gas, leak, cabinet), or area..."
            className="w-full pl-10 pr-20 py-2.5 text-sm bg-[#FAFAF9] border border-slate-300 rounded-xl text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-teal-700"
          />
          {effectiveQuery.trim() && (
            <button
              type="button"
              onClick={() => setEffectiveQuery('')}
              className="absolute right-2.5 inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 rounded-lg"
            >
              <X className="w-3 h-3" />
              Clear
            </button>
          )}
        </div>
        {effectiveQuery.trim() && (
          <p className="text-xs text-slate-500">
            Showing <span className="font-semibold text-slate-800">{visibleOpenJobs.length}</span>{' '}
            open request{visibleOpenJobs.length === 1 ? '' : 's'} and{' '}
            <span className="font-semibold text-slate-800">{visibleAssignedJobs.length}</span>{' '}
            assigned job{visibleAssignedJobs.length === 1 ? '' : 's'} matching “
            {effectiveQuery.trim()}”.
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Open Jobs Feed */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-bold text-slate-900">
              Open Work Requests ({visibleOpenJobs.length})
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setOnlyMyTrades((v) => !v)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 ${
                  onlyMyTrades
                    ? 'bg-teal-700 text-white border-teal-700'
                    : 'bg-white text-slate-700 border-slate-300'
                }`}
              >
                My Trades Only
              </button>
              <button
                type="button"
                onClick={() => setOnlyMyCity((v) => !v)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 ${
                  onlyMyCity
                    ? 'bg-teal-700 text-white border-teal-700'
                    : 'bg-white text-slate-700 border-slate-300'
                }`}
              >
                {workerProfile.city} Only
              </button>
            </div>
          </div>

          {visibleOpenJobs.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-3">
              <p className="text-sm font-semibold text-slate-900">
                {effectiveQuery.trim()
                  ? `No active open tasks match "${effectiveQuery.trim()}"`
                  : 'No matching open jobs right now'}
              </p>
              <p className="text-xs text-slate-600">
                {effectiveQuery.trim()
                  ? 'Try clearing your keyword search or turning off trade/city filters to inspect all live requests.'
                  : 'When a customer posts a new request in your trade, it will appear here in real time. Try turning off filters if you want to browse all open trades.'}
              </p>
              {effectiveQuery.trim() && (
                <button
                  type="button"
                  onClick={() => setEffectiveQuery('')}
                  className="px-3.5 py-1.5 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg hover:bg-teal-100"
                >
                  Clear search
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {visibleOpenJobs.map((job) => (
                <OpenJobBidCard
                  key={job.id}
                  job={job}
                  worker={workerProfile}
                  highlighted={highlightedJobId === job.id}
                />
              ))}
            </div>
          )}
        </div>

        {/* Assigned Jobs Summary (full management on /hired-jobs) + Public Reviews */}
        <div className="lg:col-span-5 space-y-6">
          {onOpenHiredJobs ? (
            <section
              data-testid="worker-hired-jobs-summary"
              className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Your Hired &amp; Assigned Jobs
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Manage confirmed bookings, shared 4-digit PINs, Before &amp; After AI photo
                    verification, and completed receipts on Hired Jobs.
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-teal-50 border border-teal-200 text-xs font-bold font-mono-tabular text-teal-800 whitespace-nowrap">
                  {assignedJobs.filter((j) => j.status === 'accepted' || j.status === 'in_progress').length}{' '}
                  Active ·{' '}
                  {assignedJobs.filter((j) => j.status === 'completed').length} Done
                </span>
              </div>

              {assignedJobs.length > 0 && (
                <div className="space-y-2">
                  {assignedJobs
                    .filter((j) => j.status === 'accepted' || j.status === 'in_progress')
                    .slice(0, 2)
                    .map((job) => (
                      <button
                        key={job.id}
                        type="button"
                        onClick={() =>
                          onOpenAssignedJob ? onOpenAssignedJob(job.id) : onOpenHiredJobs()
                        }
                        className="w-full text-left p-3 rounded-xl bg-[#FAFAF9] border border-slate-200 hover:border-teal-700 flex items-center justify-between gap-3 transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-900 truncate">{job.title}</p>
                          <p className="text-[11px] text-slate-600 truncate">
                            {formatNeighborhoodLabel(job)} · Client: {job.customerName}
                          </p>
                        </div>
                        <span className="text-xs font-bold font-mono-tabular text-teal-800 shrink-0">
                          {formatCurrencyRs(job.agreedPrice)}
                        </span>
                      </button>
                    ))}
                </div>
              )}

              <button
                type="button"
                data-testid="worker-open-hired-jobs-btn"
                onClick={onOpenHiredJobs}
                className="w-full px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors"
              >
                Open Hired Jobs Workspace ({assignedJobs.length})
              </button>
            </section>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-slate-900">
                  My Assigned Jobs ({visibleAssignedJobs.length})
                </h3>
                <button
                  type="button"
                  onClick={() => setOnlyActiveAssigned((v) => !v)}
                  className={`px-3 py-1 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 ${
                    onlyActiveAssigned
                      ? 'bg-teal-700 text-white border-teal-700'
                      : 'bg-white text-slate-700 border-slate-300'
                  }`}
                >
                  Active Only
                </button>
              </div>
              {visibleAssignedJobs.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-2xl p-6 text-xs text-slate-600">
                  {effectiveQuery.trim()
                    ? `No assigned jobs match "${effectiveQuery.trim()}".`
                    : "Accepted offers will appear here with the customer's unlocked address and phone number."}
                </div>
              ) : (
                <div className="space-y-4">
                  {visibleAssignedJobs.map((job, idx) => (
                    <AssignedJobCard
                      key={job.id}
                      job={job}
                      jobReview={reviews.find((r) => r.jobId === job.id)}
                      currentUserId={user?.uid || workerProfile.uid}
                      currentUserName={workerProfile.displayName || userAccount?.displayName || 'Worker'}
                      emailVerified={Boolean(user?.emailVerified)}
                      highlighted={highlightedJobId === job.id}
                      defaultChatOpen={
                        highlightedJobId === job.id ||
                        (idx === 0 && (job.status === 'accepted' || job.status === 'in_progress'))
                      }
                      onMessageClient={onMessageClient}
                      onReportDispute={(selected) => setDisputeJob(selected)}
                      onOpenSafetyShield={(selected) => setSafetyJob(selected)}
                      onCancelJob={(selected) => setCancelModalJob(selected)}
                      onJobCompleted={onJobCompleted}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
            <WorkerReviewsPanel workerId={workerProfile.uid} reviews={reviews} compact />
          </div>
        </div>
      </div>

      {disputeJob && (
        <Suspense fallback={null}>
          <DisputeReportModal
            open
            onClose={() => setDisputeJob(null)}
            job={disputeJob}
            reporterId={user?.uid || workerProfile.uid}
            reporterName={workerProfile.displayName || userAccount?.displayName || 'Worker'}
            reporterRole="worker"
          />
        </Suspense>
      )}

      {cancelModalJob && (
        <Suspense fallback={null}>
          <CancelJobModal
            open
            onClose={() => setCancelModalJob(null)}
            job={cancelModalJob}
            actorRole="worker"
          />
        </Suspense>
      )}

      {safetyJob && (
        <Suspense fallback={null}>
          <SafetyShieldModal
            open
            onClose={() => setSafetyJob(null)}
            job={safetyJob}
            actorRole="worker"
          />
        </Suspense>
      )}
    </div>
  );
}

function WorkerArrivalPinBox({
  jobId,
  customerId,
  assignedWorkerId,
  onVerifyPin,
  updating,
  setActionError,
}: {
  jobId: string;
  customerId: string;
  assignedWorkerId: string;
  onVerifyPin: (pin: string) => Promise<void>;
  updating: boolean;
  setActionError: (msg: string) => void;
}) {
  const [pinRecord, setPinRecord] = useState<JobArrivalPin | null>(null);
  const [arrivalPinInput, setArrivalPinInput] = useState('');
  const ensuredRef = useRef(false);

  useEffect(() => {
    ensuredRef.current = false;
    const unsub = subscribeJobArrivalPin(
      jobId,
      (record) => {
        setPinRecord(record);
        if (!record && !ensuredRef.current && customerId && assignedWorkerId) {
          ensuredRef.current = true;
          void ensureJobArrivalPin({ jobId, customerId, assignedWorkerId }).catch(() => undefined);
        }
      },
      () => setPinRecord(null)
    );
    return () => unsub();
  }, [jobId, customerId, assignedWorkerId]);

  const activePin = pinRecord?.pin || '----';

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const check = validateArrivalPinEntry(arrivalPinInput, activePin);
        if (!check.valid) {
          setActionError(check.error || 'Enter the correct 4-digit arrival PIN.');
          return;
        }
        setActionError('');
        try {
          await onVerifyPin(check.normalizedPin);
          setArrivalPinInput('');
        } catch (err) {
          setActionError(err instanceof Error ? err.message : 'Invalid arrival PIN.');
        }
      }}
      className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-amber-950">
        <div className="flex items-start gap-2">
          <KeyRound className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold block">Verify 4-Digit Arrival PIN to Start Work</span>
            <span className="text-amber-900">
              Shared verification code with customer is{' '}
              <strong className="font-mono font-bold text-amber-950 bg-amber-100 px-1.5 py-0.5 rounded">
                {activePin}
              </strong>
            </span>
          </div>
        </div>
        <span className="px-2.5 py-1 bg-white border border-amber-300 rounded font-mono font-extrabold text-amber-900 text-xs tracking-wider">
          {activePin}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="text"
          inputMode="numeric"
          maxLength={4}
          aria-label="4-digit arrival PIN"
          value={arrivalPinInput}
          onChange={(e) => setArrivalPinInput(e.target.value.replace(/\D/g, '').slice(0, 4))}
          placeholder="Enter PIN"
          className="w-28 px-3 py-2 text-sm font-mono-tabular font-bold tracking-[0.2em] text-center bg-white border border-amber-300 rounded-xl focus:outline-none focus:border-teal-700"
        />
        <button
          type="submit"
          disabled={updating || arrivalPinInput.length < 4}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-amber-600 hover:bg-amber-700 rounded-xl disabled:opacity-60"
        >
          <Clock className="w-3.5 h-3.5" />
          {updating ? 'Verifying...' : 'Verify PIN & Start Work'}
        </button>
      </div>
    </form>
  );
}

