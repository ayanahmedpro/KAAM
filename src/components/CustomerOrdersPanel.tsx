import {
  Bell,
  BellRing,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Flag,
  KeyRound,
  Lock,
  MapPin,
  Receipt,
  Search,
  ShieldAlert,
  ShieldCheck,
  Star,
  Wallet,
  X,
  XCircle,
} from 'lucide-react';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { SERVICE_BY_ID } from '../data/services';
import {
  acceptWorkerOffer,
  boostOpenJobOfferPrice,
  completeJobWithPayment,
  confirmJobPaid,
  declineWorkerOffer,
  ensureJobArrivalPin,
  saveJobPrivateContact,
  subscribeJobArrivalPin,
  updateOpenJobOfferPrice,
} from '../services/firestoreService';
import type {
  JobArrivalPin,
  JobReview,
  PaymentMethod,
  ServiceJob,
  UserAccount,
  WorkerOffer,
} from '../types/kaam';
import {
  adjustOfferPrice,
  BOOST_PRICE_INCREMENTS,
  canAcceptOffer,
  canChatOnAcceptedJob,
  canRateCompletedJob,
  compareOfferToTarget,
  computeOfferRemainingSeconds,
  filterTasksByKeyword,
  formatCountdownMmSs,
  formatCurrencyRs,
  formatJobScheduleSummary,
  formatNeighborhoodLabel,
  getCancellationReasonLabel,
  getJobReadinessInfo,
  getJobServiceDisplayName,
  isTaskActive,
  PAYMENT_METHOD_LABELS,
  sortJobOffers,
} from '../utils/kaamLogic';
import { AcceptedJobChatPanel } from './AcceptedJobChatPanel';
import { JobReviewForm } from './JobReviewForm';
import { JobStatusTracker } from './JobStatusTracker';
import { PhotoGalleryStrip } from './PhotoGalleryStrip';
import { PhotoVerificationCard } from './PhotoVerificationCard';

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

interface CustomerOrdersPanelProps {
  jobs: ServiceJob[];
  reviews: JobReview[];
  customerId: string;
  emailVerified?: boolean;
  userAccount: UserAccount | null;
  focusedJobId?: string;
  panelTitle?: string;
  panelSubtitle?: string;
  emptyMessage?: string;
  searchQuery?: string;
  onSearchQueryChange?: (value: string) => void;
  onMessageWorker?: (workerId: string, workerName: string) => void;
  onJobCompleted?: (
    job: ServiceJob,
    details: { paid: boolean; paymentMethod: PaymentMethod; actor: 'customer' | 'worker' }
  ) => void;
}

function JobOffersFeed({ job }: { job: ServiceJob }) {
  const { offersByJobId } = useAuth();
  const offers = offersByJobId[job.id] || [];
  const [busyId, setBusyId] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'price' | 'eta'>('price');
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [actionError, setActionError] = useState('');

  const pendingOffers = offers.filter((o) => o.status === 'pending');
  const hasTimedOffer = pendingOffers.some(
    (o) => typeof o.expiresAtMs === 'number' && o.expiresAtMs > 0
  );

  useEffect(() => {
    if (!hasTimedOffer) return;
    setNowMs(Date.now());
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [hasTimedOffer]);

  const sortedOffers = sortJobOffers(pendingOffers, sortBy, nowMs);

  const handleAccept = async (offer: WorkerOffer) => {
    const rem = computeOfferRemainingSeconds(offer.expiresAtMs, nowMs);
    if (rem === 0 || !canAcceptOffer(job, offer)) return;
    setActionError('');
    setBusyId(offer.workerId);
    try {
      await acceptWorkerOffer(job, offer, offers);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to accept offer.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDecline = async (offer: WorkerOffer) => {
    setActionError('');
    setBusyId(offer.workerId);
    try {
      await declineWorkerOffer(job.id, offer.workerId);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to decline offer.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="mt-4 pt-4 border-t border-slate-200 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-slate-800">
          Live Worker Offers ({pendingOffers.length})
        </span>
        {pendingOffers.length > 1 ? (
          <div className="inline-flex p-0.5 bg-[#FAFAF9] border border-slate-200 rounded-lg gap-0.5 text-[11px]">
            <button
              type="button"
              onClick={() => setSortBy('price')}
              className={`px-2 py-0.5 rounded-md font-semibold transition-colors ${
                sortBy === 'price' ? 'bg-white text-teal-800 border border-slate-200' : 'text-slate-600'
              }`}
            >
              Lowest Price
            </button>
            <button
              type="button"
              onClick={() => setSortBy('eta')}
              className={`px-2 py-0.5 rounded-md font-semibold transition-colors ${
                sortBy === 'eta' ? 'bg-white text-teal-800 border border-slate-200' : 'text-slate-600'
              }`}
            >
              Fastest ETA
            </button>
          </div>
        ) : (
          <span className="text-xs text-slate-500">Compare price &amp; arrival time</span>
        )}
      </div>

      {actionError && <p className="text-xs text-rose-600">{actionError}</p>}

      {sortedOffers.length === 0 ? (
        <p className="text-xs text-slate-500 py-2">
          Waiting for nearby workers to review your checklist and send offers...
        </p>
      ) : (
        <div className="space-y-2.5">
          {sortedOffers.map((offer) => {
            const cmp = compareOfferToTarget(offer.proposedPrice, job.offeredPrice);
            const remainingSec = computeOfferRemainingSeconds(offer.expiresAtMs, nowMs);
            const isExpired = remainingSec === 0;
            return (
              <div
                key={offer.workerId}
                className="p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">{offer.workerName}</span>
                    <span className="text-xs text-slate-500">
                      · {SERVICE_BY_ID[offer.workerTrade]?.nameEn}
                    </span>
                    <span className="text-xs text-slate-600 inline-flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      {offer.etaMinutes} min ETA
                    </span>
                    {remainingSec !== null && (
                      <span
                        className={`text-xs font-mono-tabular font-semibold ${
                          isExpired
                            ? 'text-rose-700'
                            : remainingSec <= 120
                              ? 'text-amber-700'
                              : 'text-slate-600'
                        }`}
                      >
                        · {isExpired ? 'Offer expired' : `Valid ${formatCountdownMmSs(remainingSec)}`}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono-tabular font-bold text-base text-slate-900">
                      {formatCurrencyRs(offer.proposedPrice)}
                    </span>
                    <span
                      className={
                        cmp.tone === 'lower'
                          ? 'text-teal-700 font-medium'
                          : cmp.tone === 'higher'
                            ? 'text-amber-700 font-medium'
                            : 'text-slate-600 font-medium'
                      }
                    >
                      · {cmp.label}
                    </span>
                  </div>

                  {offer.note && <p className="text-xs text-slate-600">{offer.note}</p>}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={busyId === offer.workerId}
                    onClick={() => handleDecline(offer)}
                    className="px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg disabled:opacity-50"
                  >
                    Decline
                  </button>
                  <button
                    type="button"
                    disabled={busyId === offer.workerId || isExpired}
                    onClick={() => handleAccept(offer)}
                    className="px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg disabled:opacity-50"
                  >
                    {busyId === offer.workerId
                      ? 'Accepting...'
                      : isExpired
                        ? 'Expired'
                        : 'Accept Offer'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function CustomerArrivalPinCard({
  jobId,
  customerId,
  assignedWorkerId,
  status,
  verifiedPin,
  onPinLoaded,
}: {
  jobId: string;
  customerId: string;
  assignedWorkerId: string;
  status: ServiceJob['status'];
  verifiedPin?: string;
  onPinLoaded?: (pin: string) => void;
}) {
  const [pinRecord, setPinRecord] = useState<JobArrivalPin | null>(null);
  const ensuredRef = useRef(false);

  useEffect(() => {
    ensuredRef.current = false;
    const unsub = subscribeJobArrivalPin(
      jobId,
      (record) => {
        setPinRecord(record);
        if (record?.pin && onPinLoaded) {
          onPinLoaded(record.pin);
        }
        if (
          !record &&
          !ensuredRef.current &&
          status === 'accepted' &&
          customerId &&
          assignedWorkerId
        ) {
          ensuredRef.current = true;
          void ensureJobArrivalPin({
            jobId,
            customerId,
            assignedWorkerId,
          }).catch((err) => console.warn('Ensure arrival PIN warning:', err));
        }
      },
      () => setPinRecord(null)
    );
    return () => unsub();
  }, [jobId, customerId, assignedWorkerId, status, onPinLoaded]);

  const pinCode = verifiedPin || pinRecord?.pin;
  if (!pinCode) return null;

  return (
    <div
      data-testid={`customer-arrival-pin-${jobId}`}
      className="px-4 py-3 rounded-xl bg-teal-50 border border-teal-200 flex flex-wrap items-center justify-between gap-3"
    >
      <div className="flex items-start gap-2.5 text-xs">
        <KeyRound className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
        <div>
          <p className="font-bold text-teal-950">
            {status === 'in_progress'
              ? 'Arrival PIN Verified · Work Started'
              : '4-Digit Worker Arrival Verification PIN'}
          </p>
          <p className="text-teal-800">
            {status === 'in_progress'
              ? 'The worker entered this PIN upon arrival.'
              : 'Share this 4-digit PIN with your worker only when they arrive at your door to start the job.'}
          </p>
        </div>
      </div>
      <span className="px-3.5 py-1.5 rounded-lg bg-white border border-teal-300 font-mono-tabular text-lg font-extrabold tracking-[0.25em] text-teal-900">
        {pinCode}
      </span>
    </div>
  );
}

export function CustomerOrdersPanel({
  jobs,
  reviews,
  customerId,
  emailVerified = true,
  userAccount,
  focusedJobId = '',
  panelTitle,
  panelSubtitle,
  emptyMessage,
  searchQuery,
  onSearchQueryChange,
  onMessageWorker,
  onJobCompleted,
}: CustomerOrdersPanelProps) {
  const { language, t } = useLanguage();
  const {
    fcmRegistration,
    pushPermission,
    customerNotifications,
    unreadCustomerNotificationCount,
    enablePushAlerts,
    sendTestCustomerPush,
    markWorkerAlertRead,
    markAllCustomerAlertsRead,
  } = useAuth();
  const [pushLoading, setPushLoading] = useState(false);
  const [pushFeedback, setPushFeedback] = useState('');
  const [updatingJobId, setUpdatingJobId] = useState<string | null>(null);
  const [filterTab, setFilterTab] = useState<
    'all' | 'active' | 'pending' | 'in_progress' | 'completed'
  >('all');
  const [localSearchQuery, setLocalSearchQuery] = useState('');
  const [highlightedJobId, setHighlightedJobId] = useState<string>(focusedJobId);
  const [expandedJobIds, setExpandedJobIds] = useState<Record<string, boolean>>({});
  const [sharedContactJobs, setSharedContactJobs] = useState<Record<string, boolean>>({});
  const [disputeJob, setDisputeJob] = useState<ServiceJob | null>(null);
  const [receiptJob, setReceiptJob] = useState<ServiceJob | null>(null);
  const [cancelModalJob, setCancelModalJob] = useState<ServiceJob | null>(null);
  const [safetyJob, setSafetyJob] = useState<ServiceJob | null>(null);
  const [pinByJobId, setPinByJobId] = useState<Record<string, string>>({});
  const [paymentMethodByJob, setPaymentMethodByJob] = useState<Record<string, PaymentMethod>>({});
  const [paymentRefByJob, setPaymentRefByJob] = useState<Record<string, string>>({});

  const effectiveQuery = searchQuery ?? localSearchQuery;
  const setEffectiveQuery = onSearchQueryChange ?? setLocalSearchQuery;

  useEffect(() => {
    if (focusedJobId) {
      setHighlightedJobId(focusedJobId);
      setExpandedJobIds((prev) => ({ ...prev, [focusedJobId]: true }));
    }
  }, [focusedJobId]);

  useEffect(() => {
    if (!highlightedJobId) return;
    const match = jobs.find((j) => j.id === highlightedJobId);
    if (!match) return;
    setExpandedJobIds((prev) =>
      prev[highlightedJobId] ? prev : { ...prev, [highlightedJobId]: true }
    );
    if (filterTab !== 'all') setFilterTab('all');
    if (effectiveQuery.trim()) setEffectiveQuery('');
    const timer = window.setTimeout(() => {
      document.getElementById(`job-${highlightedJobId}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 90);
    return () => window.clearTimeout(timer);
  }, [highlightedJobId, jobs, filterTab, effectiveQuery, setEffectiveQuery]);

  const handlePriceAdjust = async (job: ServiceJob, delta: number) => {
    setUpdatingJobId(job.id);
    try {
      await updateOpenJobOfferPrice(job.id, adjustOfferPrice(job.offeredPrice, delta));
    } finally {
      setUpdatingJobId(null);
    }
  };

  const handleBoostPrice = async (job: ServiceJob, boostDelta: number) => {
    setUpdatingJobId(job.id);
    try {
      await boostOpenJobOfferPrice({
        jobId: job.id,
        currentOfferedPrice: job.offeredPrice,
        boostDelta,
        currentBoostCount: job.boostCount,
      });
    } finally {
      setUpdatingJobId(null);
    }
  };

  const handleCompleteAndPaid = async (job: ServiceJob) => {
    const method = paymentMethodByJob[job.id] || 'cash';
    const ref = paymentRefByJob[job.id] || '';
    setUpdatingJobId(job.id);
    try {
      await completeJobWithPayment(job.id, true, {
        paymentMethod: method,
        paymentReference: ref,
      });
      onJobCompleted?.(
        {
          ...job,
          status: 'completed',
          paymentStatus: 'paid',
          paymentMethod: method,
          paymentReference: ref,
        },
        { paid: true, paymentMethod: method, actor: 'customer' }
      );
    } finally {
      setUpdatingJobId(null);
    }
  };

  const handleConfirmPaid = async (job: ServiceJob) => {
    const method = paymentMethodByJob[job.id] || job.paymentMethod || 'cash';
    const ref = paymentRefByJob[job.id] || job.paymentReference || '';
    setUpdatingJobId(job.id);
    try {
      await confirmJobPaid(job.id, {
        paymentMethod: method,
        paymentReference: ref,
      });
      onJobCompleted?.(
        {
          ...job,
          status: 'completed',
          paymentStatus: 'paid',
          paymentMethod: method,
          paymentReference: ref,
        },
        { paid: true, paymentMethod: method, actor: 'customer' }
      );
    } finally {
      setUpdatingJobId(null);
    }
  };

  const handleShareProfileContact = async (job: ServiceJob) => {
    if (!userAccount?.address || !userAccount?.phone) return;
    setUpdatingJobId(job.id);
    try {
      await saveJobPrivateContact({
        jobId: job.id,
        customerId,
        address: userAccount.address,
        phone: userAccount.phone,
        notes: 'Shared from profile contact',
      });
      setSharedContactJobs((prev) => ({ ...prev, [job.id]: true }));
    } finally {
      setUpdatingJobId(null);
    }
  };

  const activeTotalCount = jobs.filter((j) => isTaskActive(j)).length;
  const pendingCount = jobs.filter((j) => j.status === 'open').length;
  const inProgressCount = jobs.filter(
    (j) => j.status === 'accepted' || j.status === 'in_progress'
  ).length;
  const completedCount = jobs.filter((j) => j.status === 'completed').length;

  const statusFilteredJobs = jobs.filter((job) => {
    if (filterTab === 'active') return isTaskActive(job);
    if (filterTab === 'pending') return job.status === 'open';
    if (filterTab === 'in_progress') {
      return job.status === 'accepted' || job.status === 'in_progress';
    }
    if (filterTab === 'completed') return job.status === 'completed';
    return true;
  });

  const filteredJobs = filterTasksByKeyword(statusFilteredJobs, effectiveQuery);

  const statusLabel: Record<ServiceJob['status'], string> = {
    open: `${t.statusPending} · Receiving Offers`,
    accepted: `${t.statusAccepted} · Worker Assigned`,
    in_progress: t.statusInProgress,
    completed: t.statusCompleted,
    cancelled: t.statusCancelled,
  };

  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            {panelTitle || 'Your Posted Jobs & Live Status'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {panelSubtitle ||
              'Track real-time progress from Pending to Completed, search requirements, and message workers.'}
          </p>
        </div>

        {jobs.length > 0 && (
          <div className="inline-flex flex-wrap p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl gap-1">
            {(
              [
                { id: 'all', label: `All (${jobs.length})` },
                { id: 'active', label: `Active (${activeTotalCount})` },
                { id: 'pending', label: `${t.statusPending} (${pendingCount})` },
                { id: 'in_progress', label: `${t.statusInProgress} (${inProgressCount})` },
                { id: 'completed', label: `${t.statusCompleted} (${completedCount})` },
              ] as const
            ).map((tabItem) => (
              <button
                key={tabItem.id}
                type="button"
                onClick={() => setFilterTab(tabItem.id)}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  filterTab === tabItem.id
                    ? 'bg-white text-teal-800 border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tabItem.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Customer Real-Time FCM Push Notification Controls */}
      <div className="rounded-xl bg-[#FAFAF9] border border-slate-200 p-4 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <BellRing className="w-4 h-4 text-teal-700 shrink-0" />
              <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                Real-Time Task Push Notifications (FCM)
              </h3>
              <span
                className={`px-2 py-0.5 rounded-md text-[11px] font-semibold border ${
                  fcmRegistration?.pushEnabled && pushPermission === 'granted'
                    ? 'bg-teal-50 border-teal-200 text-teal-800'
                    : 'bg-white border-slate-200 text-slate-600'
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
              {unreadCustomerNotificationCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-amber-600 text-white text-[10px] font-bold font-mono-tabular">
                  {unreadCustomerNotificationCount} unread
                </span>
              )}
            </div>
            <p className="text-xs text-slate-600">
              Receive instant push alerts when a worker accepts your task, sends a price offer,
              starts work, or messages you in Inbox.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={pushLoading}
              onClick={async () => {
                setPushLoading(true);
                try {
                  const res = await enablePushAlerts();
                  setPushFeedback(res.message);
                } finally {
                  setPushLoading(false);
                }
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-teal-700 hover:bg-teal-800 text-white whitespace-nowrap disabled:opacity-60"
            >
              <Bell className="w-3.5 h-3.5" />
              {pushLoading
                ? 'Enabling...'
                : fcmRegistration?.pushEnabled && pushPermission === 'granted'
                  ? 'Refresh Push Token'
                  : 'Enable Task Push Alerts'}
            </button>
            <button
              type="button"
              disabled={pushLoading}
              onClick={async () => {
                setPushLoading(true);
                try {
                  const res = await sendTestCustomerPush();
                  setPushFeedback(res.message);
                } finally {
                  setPushLoading(false);
                }
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 whitespace-nowrap disabled:opacity-60"
            >
              Send Test Push
            </button>
          </div>
        </div>

        {pushFeedback && (
          <p className="text-xs text-teal-900 bg-teal-50 border border-teal-200 rounded-lg px-3 py-1.5">
            {pushFeedback}
          </p>
        )}

        {customerNotifications.length > 0 && (
          <div className="pt-2.5 border-t border-slate-200 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-slate-700">
                Recent Task Push Alerts ({customerNotifications.length})
              </span>
              {unreadCustomerNotificationCount > 0 && (
                <button
                  type="button"
                  onClick={() => void markAllCustomerAlertsRead()}
                  className="text-[11px] font-semibold text-teal-800 hover:underline"
                >
                  Mark all read
                </button>
              )}
            </div>
            <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
              {customerNotifications.slice(0, 6).map((alert) => (
                <div
                  key={alert.id}
                  className={`p-2.5 rounded-lg border flex items-start justify-between gap-3 text-xs ${
                    alert.read
                      ? 'bg-white border-slate-200 text-slate-600'
                      : 'bg-amber-50/70 border-amber-200 text-slate-900'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="font-semibold truncate">{alert.title}</p>
                    <p className="text-[11px] text-slate-600 line-clamp-2">{alert.body}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {alert.jobId && (
                      <button
                        type="button"
                        onClick={() => {
                          setHighlightedJobId(alert.jobId);
                          if (!alert.read) void markWorkerAlertRead(alert.id);
                        }}
                        className="px-2 py-1 rounded-md bg-white border border-teal-200 text-[11px] font-semibold text-teal-800 hover:bg-teal-50 whitespace-nowrap"
                      >
                        Open Job
                      </button>
                    )}
                    {!alert.read && (
                      <button
                        type="button"
                        onClick={() => void markWorkerAlertRead(alert.id)}
                        className="text-[11px] font-semibold text-teal-800 hover:underline shrink-0"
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
      </div>

      {/* Keyword Search Filter for Tasks */}
      <div className="space-y-2">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
          <input
            id="customer-task-keyword-search"
            type="search"
            aria-label="Search posted tasks by description or service requirement"
            value={effectiveQuery}
            onChange={(e) => setEffectiveQuery(e.target.value)}
            placeholder="Filter tasks by keyword, description, or service requirement (e.g. sink tap, R32 gas, hinge)..."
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
        {(effectiveQuery.trim() || filterTab === 'active') && jobs.length > 0 && (
          <p className="text-xs text-slate-500">
            Showing <span className="font-semibold text-slate-800">{filteredJobs.length}</span> of{' '}
            {jobs.length} tasks
            {effectiveQuery.trim() ? ` matching “${effectiveQuery.trim()}”` : ''}.
          </p>
        )}
      </div>

      {filteredJobs.length === 0 ? (
        <div className="py-4 space-y-2">
          <p className="text-sm text-slate-600">
            {jobs.length === 0
              ? emptyMessage ||
                'You have not posted any work requests yet. Use the form on the left to post your first job.'
              : effectiveQuery.trim()
                ? `No tasks match "${effectiveQuery.trim()}" in the selected filter.`
                : 'No requests in this status filter yet.'}
          </p>
          {jobs.length > 0 && effectiveQuery.trim() && (
            <button
              type="button"
              onClick={() => {
                setEffectiveQuery('');
                setFilterTab('all');
              }}
              className="px-3 py-1.5 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg hover:bg-teal-100"
            >
              Reset search &amp; filters
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-5">
          {filteredJobs.map((job, idx) => {
            const existingReview = reviews.find((r) => r.jobId === job.id);
            const isPaid = (job.paymentStatus || 'unpaid') === 'paid';
            const showChat = canChatOnAcceptedJob(job, customerId);
            const canRate = canRateCompletedJob(job, reviews, customerId);
            const canShareInboxContact =
              Boolean(job.sourceOfferId) &&
              !sharedContactJobs[job.id] &&
              (job.status === 'accepted' || job.status === 'in_progress') &&
              Boolean(userAccount?.address) &&
              Boolean(userAccount?.phone);

            const isHighlighted = highlightedJobId === job.id;
            const isExpanded = Boolean(expandedJobIds[job.id]);

            return (
              <article
                key={job.id}
                id={`job-${job.id}`}
                data-highlighted={isHighlighted ? 'true' : undefined}
                className={`border rounded-xl p-5 space-y-3 transition-colors ${
                  isHighlighted
                    ? 'border-teal-600 ring-2 ring-teal-500/25 bg-teal-50/20'
                    : 'border-slate-200 bg-white'
                }`}
              >
                {isHighlighted && (
                  <div className="text-[11px] font-bold text-teal-800 flex items-center justify-between gap-2 pb-1 border-b border-teal-200/70">
                    <span>Opened from notification</span>
                    <button
                      type="button"
                      onClick={() => setHighlightedJobId('')}
                      className="text-slate-500 hover:text-slate-900 font-semibold"
                    >
                      Clear highlight
                    </button>
                  </div>
                )}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <h3 className="text-base font-bold text-slate-900">{job.title}</h3>
                    <div className="text-xs text-slate-600 flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 font-semibold text-teal-800">
                        <MapPin className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                        {formatNeighborhoodLabel(job)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-slate-700">
                        {getJobServiceDisplayName(job)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{statusLabel[job.status]}</span>
                      {job.assignedWorkerName && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Worker: {job.assignedWorkerName}</span>
                        </>
                      )}
                      {job.status === 'completed' && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span
                            className={
                              isPaid
                                ? 'font-semibold text-teal-700'
                                : 'font-semibold text-amber-700'
                            }
                          >
                            {isPaid ? 'Paid' : 'Unpaid'}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right">
                      <div className="text-[11px] text-slate-500">
                        {job.agreedPrice > 0 ? 'Agreed Price' : 'Your Offer'}
                      </div>
                      <div className="text-base font-bold font-mono-tabular text-slate-900">
                        {formatCurrencyRs(job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice)}
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      data-testid={`customer-job-toggle-${job.id}`}
                      onClick={() =>
                        setExpandedJobIds((prev) => ({ ...prev, [job.id]: !prev[job.id] }))
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FAFAF9] border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800 whitespace-nowrap"
                    >
                      <span>{isExpanded ? 'Hide Details' : 'View Details'}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="pt-3 border-t border-slate-100 space-y-3">
                    {/* Visual Real-Time Status Tracker */}
                    <JobStatusTracker status={job.status} />

                    <div className="text-xs text-slate-600">
                      Tasks: {job.scopeItems.join(' · ')}
                    </div>

                <p className="text-xs text-slate-600 inline-flex items-center gap-1.5">
                  <CalendarClock className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                  <span>{formatJobScheduleSummary(job)}</span>
                </p>

                {(() => {
                  const readiness = getJobReadinessInfo(job);
                  return (
                    <div
                      className={`px-3 py-2 rounded-lg border text-xs flex items-start gap-2 ${
                        readiness.isVerified
                          ? 'bg-teal-50/60 border-teal-200 text-teal-900'
                          : 'bg-[#FAFAF9] border-slate-200 text-slate-600'
                      }`}
                    >
                      <ShieldCheck
                        className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                          readiness.isVerified ? 'text-teal-700' : 'text-slate-400'
                        }`}
                      />
                      <div>
                        <span className="font-semibold">{readiness.statusLabel}</span>
                        {readiness.note ? <span> · {readiness.note}</span> : null}
                      </div>
                    </div>
                  );
                })()}

                {job.description && (
                  <p className="text-xs text-slate-600 bg-[#FAFAF9] p-3 rounded-lg border border-slate-200">
                    {job.description}
                  </p>
                )}

                {job.voiceNoteDataUrl && (
                  <div className="p-3 rounded-lg bg-[#FAFAF9] border border-slate-200 space-y-1">
                    <span className="block text-[11px] font-semibold text-slate-700">
                      Customer Voice Note{' '}
                      {job.voiceNoteDurationSec ? `(${job.voiceNoteDurationSec}s)` : ''}
                    </span>
                    <audio controls src={job.voiceNoteDataUrl} className="h-8 w-full max-w-sm" />
                  </div>
                )}

                <PhotoGalleryStrip photos={job.issuePhotoDataUrls} label="Issue Photos" />
                <PhotoGalleryStrip photos={job.completionPhotoDataUrls} label="Completion Photos" />

                {(job.status === 'in_progress' || job.status === 'completed') && (
                  <PhotoVerificationCard job={job} emailVerified={emailVerified} />
                )}

                {canShareInboxContact && (
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-amber-900 inline-flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 shrink-0" />
                      Started from Inbox offer — share your saved street address &amp; phone with{' '}
                      {job.assignedWorkerName}?
                    </span>
                    <button
                      type="button"
                      disabled={updatingJobId === job.id}
                      onClick={() => handleShareProfileContact(job)}
                      className="px-3 py-1 rounded-lg bg-amber-700 hover:bg-amber-800 text-white font-semibold"
                    >
                      Share Street Address &amp; Phone
                    </button>
                  </div>
                )}

                {job.status === 'open' && (
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-xs text-slate-500 mr-0.5">Boost price:</span>
                      <button
                        type="button"
                        disabled={updatingJobId === job.id}
                        onClick={() => handlePriceAdjust(job, -200)}
                        className="px-2 py-1 text-xs font-semibold font-mono-tabular border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50"
                      >
                        -200
                      </button>
                      {BOOST_PRICE_INCREMENTS.map((delta) => (
                        <button
                          key={delta}
                          type="button"
                          disabled={updatingJobId === job.id}
                          onClick={() => handleBoostPrice(job, delta)}
                          className="px-2.5 py-1 text-xs font-semibold font-mono-tabular border border-teal-300 bg-teal-50/70 text-teal-900 rounded-lg hover:bg-teal-100 disabled:opacity-50"
                        >
                          +Rs. {delta}
                        </button>
                      ))}
                      {(job.boostCount || 0) > 0 && (
                        <span className="text-[11px] font-mono-tabular font-semibold text-teal-800 ml-1">
                          · Boosted {job.boostCount}×
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      disabled={updatingJobId === job.id}
                      onClick={() => setCancelModalJob(job)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 hover:underline"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      Cancel Request
                    </button>
                  </div>
                )}

                {job.status === 'open' && <JobOffersFeed job={job} />}

                {job.status === 'cancelled' && (job.cancellationReason || job.cancellationNote) && (
                  <div className="px-3.5 py-2.5 rounded-xl bg-rose-50/70 border border-rose-200 text-xs text-rose-900 space-y-0.5">
                    <p className="font-semibold">
                      {job.cancelledByRole === 'worker'
                        ? 'Cancelled by Worker'
                        : 'Cancelled by Customer'}{' '}
                      · {getCancellationReasonLabel(job.cancellationReason, language)}
                    </p>
                    {job.cancellationNote && (
                      <p className="text-rose-800">{job.cancellationNote}</p>
                    )}
                  </div>
                )}

                {(job.status === 'accepted' || job.status === 'in_progress') && (
                  <div className="mt-3 pt-3 border-t border-slate-200 space-y-3">
                    <CustomerArrivalPinCard
                      jobId={job.id}
                      customerId={customerId}
                      assignedWorkerId={job.assignedWorkerId}
                      status={job.status}
                      verifiedPin={job.verifiedArrivalPin}
                      onPinLoaded={(pin) =>
                        setPinByJobId((prev) =>
                          prev[job.id] === pin ? prev : { ...prev, [job.id]: pin }
                        )
                      }
                    />
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="text-xs text-slate-700">
                        Assigned Worker:{' '}
                        <span className="font-bold text-slate-900">{job.assignedWorkerName}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          aria-label={`Payment method for ${job.title}`}
                          value={paymentMethodByJob[job.id] || 'cash'}
                          onChange={(e) =>
                            setPaymentMethodByJob((prev) => ({
                              ...prev,
                              [job.id]: e.target.value as PaymentMethod,
                            }))
                          }
                          className="px-2.5 py-1.5 text-xs bg-[#FAFAF9] border border-slate-300 rounded-lg"
                        >
                          {(Object.keys(PAYMENT_METHOD_LABELS) as PaymentMethod[]).map((method) => (
                            <option key={method} value={method}>
                              {PAYMENT_METHOD_LABELS[method]}
                            </option>
                          ))}
                        </select>
                        {(paymentMethodByJob[job.id] || 'cash') !== 'cash' && (
                          <input
                            type="text"
                            maxLength={80}
                            aria-label="Optional payment transaction reference"
                            value={paymentRefByJob[job.id] || ''}
                            onChange={(e) =>
                              setPaymentRefByJob((prev) => ({
                                ...prev,
                                [job.id]: e.target.value,
                              }))
                            }
                            placeholder="Ref # (optional)"
                            className="w-32 px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                          />
                        )}
                        <button
                          type="button"
                          onClick={() => setSafetyJob(job)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-rose-800 bg-rose-50 border border-rose-200 hover:bg-rose-100 rounded-lg"
                        >
                          <ShieldAlert className="w-3.5 h-3.5" />
                          Safety Shield
                        </button>
                        {job.status === 'accepted' && (
                          <button
                            type="button"
                            disabled={updatingJobId === job.id}
                            onClick={() => setCancelModalJob(job)}
                            className="text-xs font-semibold text-rose-700 hover:underline px-1"
                          >
                            Cancel
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={updatingJobId === job.id}
                          onClick={() => handleCompleteAndPaid(job)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Complete &amp; Confirm Paid
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {showChat && (
                  <AcceptedJobChatPanel
                    job={job}
                    currentUserId={customerId}
                    currentUserName={userAccount?.displayName || job.customerName || 'Customer'}
                    emailVerified={emailVerified}
                    defaultOpen={
                      idx === 0 && (job.status === 'accepted' || job.status === 'in_progress')
                    }
                    onOpenFullInbox={
                      onMessageWorker
                        ? (j) => onMessageWorker(j.assignedWorkerId, j.assignedWorkerName)
                        : undefined
                    }
                  />
                )}

                {job.status === 'completed' && !isPaid && (
                  <div className="mt-3 pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-amber-700 font-medium">
                      Work completed — confirm once you have paid the worker
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        aria-label={`Payment method for ${job.title}`}
                        value={paymentMethodByJob[job.id] || job.paymentMethod || 'cash'}
                        onChange={(e) =>
                          setPaymentMethodByJob((prev) => ({
                            ...prev,
                            [job.id]: e.target.value as PaymentMethod,
                          }))
                        }
                        className="px-2.5 py-1.5 text-xs bg-[#FAFAF9] border border-slate-300 rounded-lg"
                      >
                        {(Object.keys(PAYMENT_METHOD_LABELS) as PaymentMethod[]).map((method) => (
                          <option key={method} value={method}>
                            {PAYMENT_METHOD_LABELS[method]}
                          </option>
                        ))}
                      </select>
                      {(paymentMethodByJob[job.id] || 'cash') !== 'cash' && (
                        <input
                          type="text"
                          maxLength={80}
                          aria-label="Optional payment transaction reference"
                          value={paymentRefByJob[job.id] || ''}
                          onChange={(e) =>
                            setPaymentRefByJob((prev) => ({
                              ...prev,
                              [job.id]: e.target.value,
                            }))
                          }
                          placeholder="Ref # (optional)"
                          className="w-32 px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                        />
                      )}
                      <button
                        type="button"
                        disabled={updatingJobId === job.id}
                        onClick={() => handleConfirmPaid(job)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg"
                      >
                        <Wallet className="w-3.5 h-3.5" />
                        Confirm Paid
                      </button>
                    </div>
                  </div>
                )}

                {job.status === 'completed' && isPaid && job.paymentMethod && (
                  <p className="text-xs text-teal-800 font-medium">
                    Paid via {PAYMENT_METHOD_LABELS[job.paymentMethod]}
                    {job.paymentReference ? ` · Ref: ${job.paymentReference}` : ''}
                  </p>
                )}

                {canRate && (
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-[11px] font-bold text-amber-900">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500 shrink-0" />
                      <span>Completed · Rate {job.assignedWorkerName || 'Worker'} (1–5★)</span>
                    </div>
                    <JobReviewForm job={job} />
                  </div>
                )}

                {job.status === 'completed' && existingReview && (
                  <div className="mt-3 pt-3 border-t border-slate-200 text-xs text-slate-700 space-y-1">
                    <div className="flex items-start gap-2">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500 shrink-0 mt-0.5" />
                      <span>
                        Work Quality: <strong>{existingReview.rating}/5</strong>
                        {existingReview.comment ? ` — "${existingReview.comment}"` : ''}
                      </span>
                    </div>
                    {(typeof existingReview.behaviorRating === 'number' ||
                      existingReview.behaviorComment) && (
                      <div className="pl-5 text-teal-800">
                        Behavior &amp; Courtesy:{' '}
                        <strong>
                          {typeof existingReview.behaviorRating === 'number'
                            ? `${existingReview.behaviorRating}/5`
                            : 'Noted'}
                        </strong>
                        {existingReview.behaviorComment
                          ? ` — "${existingReview.behaviorComment}"`
                          : ''}
                      </div>
                    )}
                  </div>
                )}

                {(job.assignedWorkerId || job.status === 'completed') && (
                  <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    {job.status === 'completed' ? (
                      <button
                        type="button"
                        onClick={() => setReceiptJob(job)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 hover:underline"
                      >
                        <Receipt className="w-3.5 h-3.5" />
                        View / Download Receipt
                      </button>
                    ) : (
                      <span />
                    )}
                    {job.assignedWorkerId && (
                      <button
                        type="button"
                        onClick={() => setDisputeJob(job)}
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
              </article>
            );
          })}
        </div>
      )}

      {receiptJob && (
        <Suspense fallback={null}>
          <JobReceiptModal job={receiptJob} onClose={() => setReceiptJob(null)} />
        </Suspense>
      )}

      {disputeJob && (
        <Suspense fallback={null}>
          <DisputeReportModal
            open
            onClose={() => setDisputeJob(null)}
            job={disputeJob}
            reporterId={customerId}
            reporterName={userAccount?.displayName || disputeJob.customerName || 'Customer'}
            reporterRole="customer"
          />
        </Suspense>
      )}

      {cancelModalJob && (
        <Suspense fallback={null}>
          <CancelJobModal
            open
            onClose={() => setCancelModalJob(null)}
            job={cancelModalJob}
            actorRole="customer"
          />
        </Suspense>
      )}

      {safetyJob && (
        <Suspense fallback={null}>
          <SafetyShieldModal
            open
            onClose={() => setSafetyJob(null)}
            job={safetyJob}
            actorRole="customer"
            pinCode={pinByJobId[safetyJob.id] || safetyJob.verifiedArrivalPin}
          />
        </Suspense>
      )}
    </section>
  );
}

