import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  MapPin,
  Navigation,
  Search,
  ShieldCheck,
  User as UserIcon,
  Wrench,
  X,
} from 'lucide-react';
import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { CustomerOrdersPanel } from '../components/CustomerOrdersPanel';
import type { AppRoute } from '../components/Navbar';
import { SafetyTips } from '../components/SafetyTips';
import { SuccessCheckmarkAnimation } from '../components/SuccessCheckmarkAnimation';
import { AssignedJobCard } from '../components/WorkerPortalPanel';
import { useAuth } from '../context/AuthContext';
import {
  subscribeMarketplaceWorkers,
  subscribePublicReviews,
} from '../services/firestoreService';
import type { JobReview, PaymentMethod, ServiceJob, WorkerProfile } from '../types/kaam';
import {
  buildConversationId,
  computeNearbyMapPins,
  filterTasksByKeyword,
  formatCurrencyRs,
  partitionHiredJobs,
  PAYMENT_METHOD_LABELS,
  resolveLocationCoordinates,
} from '../utils/kaamLogic';

const LiveTrackingMap = lazy(() =>
  import('../components/LiveTrackingMap').then((m) => ({ default: m.LiveTrackingMap }))
);
const CancelJobModal = lazy(() =>
  import('../components/CancelJobModal').then((m) => ({ default: m.CancelJobModal }))
);
const DisputeReportModal = lazy(() =>
  import('../components/DisputeReportModal').then((m) => ({ default: m.DisputeReportModal }))
);
const JobReceiptModal = lazy(() =>
  import('../components/JobReceiptModal').then((m) => ({ default: m.JobReceiptModal }))
);
const SafetyShieldModal = lazy(() =>
  import('../components/SafetyShieldModal').then((m) => ({ default: m.SafetyShieldModal }))
);
const JobCompletionSuccessAnimation = lazy(() =>
  import('../components/JobCompletionSuccessAnimation').then((m) => ({
    default: m.JobCompletionSuccessAnimation,
  }))
);
const JobReviewForm = lazy(() =>
  import('../components/JobReviewForm').then((m) => ({ default: m.JobReviewForm }))
);

interface HiredJobsPageProps {
  initialJobId?: string;
  initialView?: 'client' | 'worker';
  navigate: (route: AppRoute, query?: string) => void;
}

export function HiredJobsPage({
  initialJobId = '',
  initialView = 'client',
  navigate,
}: HiredJobsPageProps) {
  const {
    user,
    userAccount,
    workerProfile,
    authReady,
    customerJobs,
    workerAssignedJobs: assignedWorkerJobs,
  } = useAuth();

  const [workers, setWorkers] = useState<WorkerProfile[]>([]);
  const [reviews, setReviews] = useState<JobReview[]>([]);
  const [view, setView] = useState<'client' | 'worker'>(initialView);
  const [showLiveTracking, setShowLiveTracking] = useState(true);
  const [activePinWorkerId, setActivePinWorkerId] = useState<string | null>(null);
  const [workerActiveOnly, setWorkerActiveOnly] = useState(false);
  const [workerSearchQuery, setWorkerSearchQuery] = useState('');
  const [safetyTipsOpen, setSafetyTipsOpen] = useState(false);
  const [disputeJob, setDisputeJob] = useState<ServiceJob | null>(null);
  const [safetyJob, setSafetyJob] = useState<ServiceJob | null>(null);
  const [cancelModalJob, setCancelModalJob] = useState<ServiceJob | null>(null);
  const [completedJobCelebration, setCompletedJobCelebration] = useState<{
    job: ServiceJob;
    paid: boolean;
    paymentMethod: PaymentMethod;
    actor: 'customer' | 'worker';
  } | null>(null);
  const [celebrationReceiptJob, setCelebrationReceiptJob] = useState<ServiceJob | null>(null);

  useEffect(() => {
    setView(initialView);
  }, [initialView]);

  useEffect(() => {
    if (!authReady || !user) return;
    const unsubWorkers = subscribeMarketplaceWorkers(
      (list) => setWorkers(list),
      () => setWorkers([])
    );
    const unsubReviews = subscribePublicReviews(
      (list) => setReviews(list),
      () => setReviews([])
    );
    return () => {
      unsubWorkers();
      unsubReviews();
    };
  }, [authReady, user]);

  useEffect(() => {
    if (!completedJobCelebration) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCompletedJobCelebration(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [completedJobCelebration]);

  const {
    openCustomerJobs,
    hiredCustomerJobs,
    hiredWorkerJobs,
    activeHiredCount,
    completedHiredCount,
  } = useMemo(
    () => partitionHiredJobs(customerJobs, assignedWorkerJobs),
    [customerJobs, assignedWorkerJobs]
  );

  // Auto-switch view when a highlighted job belongs specifically to worker or client side,
  // or if a worker-only user has worker hired jobs and no client hired jobs.
  useEffect(() => {
    if (initialJobId) {
      if (hiredWorkerJobs.some((j) => j.id === initialJobId)) {
        setView('worker');
        return;
      }
      if (hiredCustomerJobs.some((j) => j.id === initialJobId)) {
        setView('client');
        return;
      }
    }
    if (
      initialView === 'client' &&
      userAccount?.accountType === 'worker' &&
      hiredCustomerJobs.length === 0 &&
      hiredWorkerJobs.length > 0
    ) {
      setView('worker');
    }
  }, [initialJobId, initialView, userAccount?.accountType, hiredCustomerJobs, hiredWorkerJobs]);

  const activeTrackedJob =
    hiredCustomerJobs.find((j) => j.status === 'in_progress' || j.status === 'accepted') || null;

  const trackedCustomerCoords = useMemo(() => {
    if (activeTrackedJob) {
      return resolveLocationCoordinates({
        city: activeTrackedJob.city || 'Lahore',
        area: activeTrackedJob.area || 'Gulberg III',
        explicitLat: activeTrackedJob.lat,
        explicitLng: activeTrackedJob.lng,
        locationName: activeTrackedJob.locationName,
        seed: activeTrackedJob.id,
      });
    }
    return resolveLocationCoordinates({
      city: 'Lahore',
      area: userAccount?.defaultArea || 'Gulberg III',
    });
  }, [activeTrackedJob, userAccount?.defaultArea]);

  const trackedPins = useMemo(() => {
    if (!activeTrackedJob?.assignedWorkerId) return [];
    const assigned = workers
      .filter((w) => w.uid === activeTrackedJob.assignedWorkerId)
      .map((w) => ({ ...w, areaMatchScore: 2 }));
    return computeNearbyMapPins(assigned, trackedCustomerCoords);
  }, [activeTrackedJob, workers, trackedCustomerCoords]);

  const visibleWorkerHiredJobs = useMemo(
    () =>
      filterTasksByKeyword(hiredWorkerJobs, workerSearchQuery, {
        activeOnly: workerActiveOnly,
      }),
    [hiredWorkerJobs, workerSearchQuery, workerActiveOnly]
  );

  if (!authReady) {
    return (
      <div className="min-h-[calc(100vh-12rem)] kaam-page-canvas py-12 px-6 flex items-center justify-center">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-2">
          <h1 className="text-xl font-bold text-slate-900">Hired &amp; Active Jobs</h1>
          <p className="text-sm text-slate-600">Loading your hired jobs workspace...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[calc(100vh-12rem)] kaam-page-canvas py-12 px-6 flex items-center justify-center">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-4">
          <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center mx-auto">
            <ClipboardCheck className="w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold text-slate-900">Sign in to view Hired Jobs</h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Track accepted workers, live arrival distance &amp; ETA, shared 4-digit PINs, Before &amp;
            After photo verification, and completed service ratings in one dedicated workspace.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('/login', 'redirect=/hired-jobs')}
              className="px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => navigate('/app')}
              className="px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-slate-800 text-sm font-semibold"
            >
              Back to Marketplace
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-12rem)] kaam-page-canvas py-8 px-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Page Header & Role Switcher */}
        <header className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-teal-700">
              Dedicated Active &amp; Completed Workspace · ہائرڈ کام
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Hired &amp; Active Jobs
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
              Manage confirmed bookings, shared 4-digit arrival codes, Before &amp; After AI photo
              verification, live chat, and ratings cleanly away from the open task board.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div
              role="tablist"
              aria-label="Hired jobs perspective"
              className="inline-flex p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl gap-1"
            >
              <button
                type="button"
                role="tab"
                data-testid="hired-jobs-client-tab"
                aria-selected={view === 'client'}
                onClick={() => setView('client')}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  view === 'client'
                    ? 'bg-white text-teal-800 border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <UserIcon className="w-3.5 h-3.5 shrink-0" />
                <span>Hired by You ({hiredCustomerJobs.length})</span>
              </button>
              <button
                type="button"
                role="tab"
                data-testid="hired-jobs-worker-tab"
                aria-selected={view === 'worker'}
                onClick={() => setView('worker')}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  view === 'worker'
                    ? 'bg-white text-amber-800 border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5 shrink-0" />
                <span>Assigned to You ({hiredWorkerJobs.length})</span>
              </button>
            </div>

            <button
              type="button"
              data-testid="hired-jobs-safety-btn"
              onClick={() => setSafetyTipsOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-[#FAFAF9] hover:border-teal-700 text-slate-800 text-xs font-semibold whitespace-nowrap"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-teal-700" />
              <span>Safety &amp; Conduct</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/app', view === 'worker' ? 'tab=worker' : 'post=1')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap"
            >
              <span>{view === 'worker' ? 'Browse Open Jobs' : 'Post Task on Marketplace'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </header>

        {/* Summary Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500">Active Hired Jobs</p>
              <p className="text-2xl font-bold font-mono-tabular text-teal-800 mt-0.5">
                {activeHiredCount}
              </p>
            </div>
            <Navigation className="w-5 h-5 text-teal-700" />
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500">Completed Works</p>
              <p className="text-2xl font-bold font-mono-tabular text-slate-900 mt-0.5">
                {completedHiredCount}
              </p>
            </div>
            <CheckCircle2 className="w-5 h-5 text-teal-700" />
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-slate-500">Open Requests (Awaiting Bids)</p>
              <p className="text-2xl font-bold font-mono-tabular text-amber-700 mt-0.5">
                {openCustomerJobs.length}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/app')}
              className="px-3 py-1.5 rounded-lg bg-[#FAFAF9] border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800 whitespace-nowrap"
            >
              Open Board
            </button>
          </div>
        </div>

        {/* Client View: Live Tracking Map + Hired Customer Jobs */}
        {view === 'client' && (
          <div className="space-y-6">
            {activeTrackedJob && (
              <section
                aria-label="Live worker distance and arrival tracking"
                className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                      <MapPin className="w-4 h-4 text-teal-700 shrink-0" />
                      <span>
                        Live Worker Location &amp; ETA · {activeTrackedJob.title}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">
                      Assigned worker: {activeTrackedJob.assignedWorkerName || 'Assigned Worker'} ·{' '}
                      {activeTrackedJob.area}, {activeTrackedJob.city}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowLiveTracking((prev) => !prev)}
                    className="px-3 py-1.5 rounded-lg border border-slate-300 bg-[#FAFAF9] hover:border-teal-700 text-xs font-semibold text-slate-800 whitespace-nowrap"
                  >
                    {showLiveTracking ? 'Hide Live Map' : 'Show Live Map'}
                  </button>
                </div>

                {showLiveTracking && (
                  <Suspense
                    fallback={
                      <div className="h-72 rounded-xl bg-slate-100 border border-slate-200 animate-pulse" />
                    }
                  >
                    <LiveTrackingMap
                      isAuthenticated
                      city={activeTrackedJob.city || 'Lahore'}
                      area={activeTrackedJob.area || 'Gulberg III'}
                      customerCoords={trackedCustomerCoords}
                      mapPins={trackedPins}
                      reviews={reviews}
                      activeTrackedJob={activeTrackedJob}
                      allWorkers={workers}
                      preferredWorkerId={activeTrackedJob.assignedWorkerId || ''}
                      activePinWorkerId={activePinWorkerId}
                      onSelectPinWorker={(id) => setActivePinWorkerId(id)}
                      onRequestWorker={() => undefined}
                      onViewProfile={() => undefined}
                      onMessageWorker={(w) => {
                        const convId = buildConversationId(user.uid, w.uid);
                        navigate('/app', `tab=inbox&conv=${encodeURIComponent(convId)}`);
                      }}
                    />
                  </Suspense>
                )}
              </section>
            )}

            {hiredCustomerJobs.length === 0 ? (
              <section className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-3">
                <Wrench className="w-7 h-7 text-slate-400 mx-auto" />
                <h2 className="text-base font-bold text-slate-900">
                  No hired or completed customer jobs yet
                </h2>
                <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                  {openCustomerJobs.length > 0
                    ? `You currently have ${openCustomerJobs.length} open request${openCustomerJobs.length === 1 ? '' : 's'} receiving worker bids on the Marketplace. Once you accept an offer, the hired job moves cleanly here.`
                    : 'Post a household repair request on the Marketplace and accept a worker offer to track your hired work here.'}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => navigate('/app', openCustomerJobs.length > 0 ? undefined : 'post=1')}
                    className="px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold"
                  >
                    {openCustomerJobs.length > 0 ? 'Review Open Requests on Marketplace' : 'Post a Task'}
                  </button>
                </div>
              </section>
            ) : (
              <CustomerOrdersPanel
                jobs={hiredCustomerJobs}
                reviews={reviews}
                customerId={user.uid}
                emailVerified={user.emailVerified}
                userAccount={userAccount}
                focusedJobId={initialJobId}
                panelTitle="Your Hired & Completed Jobs"
                panelSubtitle="Open any job to view full scope details, arrival PIN, Before & After AI verification, live chat, and ratings."
                emptyMessage="No hired or completed jobs match the selected filter."
                onMessageWorker={(workerId) => {
                  const convId = buildConversationId(user.uid, workerId);
                  navigate('/app', `tab=inbox&conv=${encodeURIComponent(convId)}`);
                }}
                onJobCompleted={(job, details) => setCompletedJobCelebration({ job, ...details })}
              />
            )}
          </div>
        )}

        {/* Worker View: Assigned & Completed Jobs */}
        {view === 'worker' && (
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Jobs Assigned to You ({visibleWorkerHiredJobs.length})
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Verify the 4-digit arrival PIN, unlock customer street address, upload After-Work
                  photos for AI verification, and view customer feedback.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setWorkerActiveOnly((v) => !v)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 self-start sm:self-auto ${
                  workerActiveOnly
                    ? 'bg-teal-700 text-white border-teal-700'
                    : 'bg-[#FAFAF9] text-slate-700 border-slate-300'
                }`}
              >
                Active Only
              </button>
            </div>

            {hiredWorkerJobs.length > 0 && (
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                <input
                  type="search"
                  aria-label="Search assigned hired jobs"
                  value={workerSearchQuery}
                  onChange={(e) => setWorkerSearchQuery(e.target.value)}
                  placeholder="Search assigned jobs by title, neighborhood, or customer name..."
                  className="w-full pl-10 pr-20 py-2.5 text-sm bg-[#FAFAF9] border border-slate-300 rounded-xl text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-teal-700"
                />
                {workerSearchQuery.trim() && (
                  <button
                    type="button"
                    onClick={() => setWorkerSearchQuery('')}
                    className="absolute right-2.5 inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 rounded-lg"
                  >
                    <X className="w-3 h-3" />
                    Clear
                  </button>
                )}
              </div>
            )}

            {visibleWorkerHiredJobs.length === 0 ? (
              <div className="py-8 text-center space-y-3">
                <Briefcase className="w-7 h-7 text-slate-400 mx-auto" />
                <p className="text-sm font-semibold text-slate-900">
                  {hiredWorkerJobs.length === 0
                    ? 'No assigned worker jobs yet'
                    : 'No assigned jobs match this filter'}
                </p>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Browse open neighborhood requests in Worker Mode and submit a fair Rupee bid to
                  get hired.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/app', 'tab=worker')}
                  className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold"
                >
                  Open Worker Job Feed
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {visibleWorkerHiredJobs.map((job, idx) => (
                  <AssignedJobCard
                    key={job.id}
                    job={job}
                    jobReview={reviews.find((r) => r.jobId === job.id)}
                    currentUserId={user.uid}
                    currentUserName={
                      workerProfile?.displayName || userAccount?.displayName || user.displayName || 'Worker'
                    }
                    emailVerified={Boolean(user.emailVerified)}
                    highlighted={initialJobId === job.id}
                    defaultChatOpen={
                      initialJobId === job.id ||
                      (idx === 0 && (job.status === 'accepted' || job.status === 'in_progress'))
                    }
                    onMessageClient={(targetJob) => {
                      const convId = buildConversationId(targetJob.customerId, user.uid);
                      navigate('/app', `tab=inbox&conv=${encodeURIComponent(convId)}`);
                    }}
                    onReportDispute={(selected) => setDisputeJob(selected)}
                    onOpenSafetyShield={(selected) => setSafetyJob(selected)}
                    onCancelJob={(selected) => setCancelModalJob(selected)}
                    onJobCompleted={(completed, details) =>
                      setCompletedJobCelebration({ job: completed, ...details })
                    }
                  />
                ))}
              </div>
            )}
          </section>
        )}
      </div>

      <SafetyTips open={safetyTipsOpen} onClose={() => setSafetyTipsOpen(false)} navigate={navigate} />

      {disputeJob && (
        <Suspense fallback={null}>
          <DisputeReportModal
            open
            onClose={() => setDisputeJob(null)}
            job={disputeJob}
            reporterId={user.uid}
            reporterName={workerProfile?.displayName || userAccount?.displayName || 'Worker'}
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

      {completedJobCelebration && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="hired-job-completion-title"
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setCompletedJobCelebration(null)}
        >
          <div
            className="w-full max-w-md max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 text-center space-y-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-center pt-1">
              <Suspense fallback={<SuccessCheckmarkAnimation size="lg" />}>
                <JobCompletionSuccessAnimation size="lg" />
              </Suspense>
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-teal-700">
                {completedJobCelebration.paid
                  ? 'Job Completed · Payment Confirmed'
                  : 'Job Marked Completed'}
              </p>
              <h2 id="hired-job-completion-title" className="text-xl font-bold text-slate-900">
                {completedJobCelebration.job.title}
              </h2>
              <p className="text-xs text-slate-600">
                {completedJobCelebration.actor === 'worker'
                  ? `Customer: ${completedJobCelebration.job.customerName || 'Customer'}`
                  : `Worker: ${completedJobCelebration.job.assignedWorkerName || 'Assigned Worker'}`}{' '}
                · {completedJobCelebration.job.area}, {completedJobCelebration.job.city}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 flex items-center justify-between gap-3 text-left">
              <div className="text-xs space-y-0.5">
                <span className="block text-slate-500">
                  {completedJobCelebration.paid ? 'Paid via' : 'Payment Status'}
                </span>
                <span className="font-semibold text-slate-900">
                  {completedJobCelebration.paid
                    ? PAYMENT_METHOD_LABELS[completedJobCelebration.paymentMethod] || 'Cash in Hand'
                    : 'Awaiting Payment Confirmation'}
                </span>
              </div>
              <span className="text-lg font-extrabold font-mono-tabular text-teal-800">
                {formatCurrencyRs(
                  completedJobCelebration.job.agreedPrice > 0
                    ? completedJobCelebration.job.agreedPrice
                    : completedJobCelebration.job.offeredPrice
                )}
              </span>
            </div>

            {completedJobCelebration.actor === 'customer' &&
              completedJobCelebration.job.assignedWorkerId &&
              !reviews.some((r) => r.jobId === completedJobCelebration.job.id) && (
                <div className="text-left">
                  <Suspense fallback={null}>
                    <JobReviewForm
                      job={{ ...completedJobCelebration.job, status: 'completed' }}
                      showJobContext
                    />
                  </Suspense>
                </div>
              )}

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  const job = completedJobCelebration.job;
                  setCompletedJobCelebration(null);
                  setCelebrationReceiptJob(job);
                }}
                className="px-4 py-2.5 text-xs font-semibold text-teal-900 bg-teal-50 border border-teal-200 hover:bg-teal-100 rounded-xl"
              >
                View Receipt
              </button>
              <button
                type="button"
                onClick={() => setCompletedJobCelebration(null)}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {celebrationReceiptJob && (
        <Suspense fallback={null}>
          <JobReceiptModal
            job={celebrationReceiptJob}
            onClose={() => setCelebrationReceiptJob(null)}
          />
        </Suspense>
      )}
    </div>
  );
}
