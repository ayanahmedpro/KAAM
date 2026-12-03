import {
  ArrowRight,
  Bell,
  BellRing,
  Briefcase,
  CheckCircle2,
  Clock,
  Flag,
  Heart,
  History,
  MapPin,
  Receipt,
  Repeat,
  ShieldCheck,
  Star,
  User as UserIcon,
  Wallet,
} from 'lucide-react';
import { lazy, Suspense, useEffect, useState } from 'react';
import { AcceptedJobChatPanel } from '../components/AcceptedJobChatPanel';
import { CnicKycPanel } from '../components/CnicKycPanel';
import { JobReviewForm } from '../components/JobReviewForm';
import type { AppRoute } from '../components/Navbar';
import { PhotoGalleryStrip } from '../components/PhotoGalleryStrip';
import { ReferralRewardsPanel } from '../components/ReferralRewardsPanel';
import { KaamRewardsPanel } from '../components/KaamRewardsPanel';
import { WorkerEarningsSummarySection } from '../components/WorkerEarningsSummarySection';
import { VerifiedWorkerBadge } from '../components/VerifiedWorkerBadge';
import { WorkerReviewsPanel } from '../components/WorkerReviewsPanel';
import { WorkerVerificationPanel } from '../components/WorkerVerificationPanel';
import { useAuth } from '../context/AuthContext';
import { SERVICE_BY_ID } from '../data/services';
import {
  completeJobWithPayment,
  confirmJobPaid,
  subscribeAvailableWorkers,
  subscribePublicReviews,
  subscribeUserDisputes,
} from '../services/firestoreService';

const DisputeReportModal = lazy(() =>
  import('../components/DisputeReportModal').then((m) => ({ default: m.DisputeReportModal }))
);
const JobReceiptModal = lazy(() =>
  import('../components/JobReceiptModal').then((m) => ({ default: m.JobReceiptModal }))
);
const WorkerProfileModal = lazy(() =>
  import('../components/WorkerProfileModal').then((m) => ({ default: m.WorkerProfileModal }))
);
const SafetyTips = lazy(() =>
  import('../components/SafetyTips').then((m) => ({ default: m.SafetyTips }))
);
import type { DisputeReport, JobReview, ServiceJob, WorkerProfile } from '../types/kaam';
import {
  buildConversationId,
  canChatOnAcceptedJob,
  canRateCompletedJob,
  DISPUTE_CATEGORY_LABELS,
  formatCurrencyRs,
  formatWorkerAverageRating,
  getJobReadinessInfo,
  getJobServiceDisplayName,
  partitionUserTasks,
} from '../utils/kaamLogic';

interface UserProfilePageProps {
  navigate: (route: AppRoute, query?: string) => void;
}

export function UserProfilePage({ navigate }: UserProfilePageProps) {
  const {
    user,
    userAccount,
    workerProfile,
    fcmRegistration,
    pushPermission,
    enablePushAlerts,
    authReady,
    customerJobs,
    workerAssignedJobs: assignedWorkerJobs,
    bidNotifications,
    markBidNotificationsRead,
    referralsEarned,
    claimReferralCode,
  } = useAuth();
  const [availableWorkers, setAvailableWorkers] = useState<WorkerProfile[]>([]);
  const [reviews, setReviews] = useState<JobReview[]>([]);
  const [userDisputes, setUserDisputes] = useState<DisputeReport[]>([]);
  const [disputeTargetJob, setDisputeTargetJob] = useState<ServiceJob | null | undefined>(undefined);
  const [receiptJob, setReceiptJob] = useState<ServiceJob | null>(null);
  const [inspectWorker, setInspectWorker] = useState<WorkerProfile | null>(null);
  const [taskView, setTaskView] = useState<'active' | 'past'>('active');
  const [updatingWorkerJobId, setUpdatingWorkerJobId] = useState<string | null>(null);
  const [workerActionError, setWorkerActionError] = useState('');
  const [pushEnabling, setPushEnabling] = useState(false);
  const [pushStatusMessage, setPushStatusMessage] = useState('');
  const [safetyTipsOpen, setSafetyTipsOpen] = useState(false);

  const openWorkerProfileFromJob = (job: ServiceJob) => {
    if (!job.assignedWorkerId) return;
    const matched = availableWorkers.find((w) => w.uid === job.assignedWorkerId);
    if (matched) {
      setInspectWorker(matched);
      return;
    }
    setInspectWorker({
      uid: job.assignedWorkerId,
      displayName: job.assignedWorkerName || 'Skilled Worker',
      workerTitle: SERVICE_BY_ID[job.serviceType]?.nameEn || 'Skilled Technician',
      photoUrl: '',
      primaryTrade: job.serviceType,
      trades: [job.serviceType],
      city: job.city,
      area: job.area,
      locationName: job.locationName,
      baseRate: job.agreedPrice || job.offeredPrice || 1000,
      experienceYears: 1,
      bio: '',
      isAvailable: true,
      createdAt: null,
      updatedAt: null,
    });
  };

  const handleWorkerCompletePaid = async (jobId: string, paid: boolean) => {
    setWorkerActionError('');
    setUpdatingWorkerJobId(jobId);
    try {
      await completeJobWithPayment(jobId, paid);
    } catch (err) {
      setWorkerActionError(err instanceof Error ? err.message : 'Unable to update task completion.');
    } finally {
      setUpdatingWorkerJobId(null);
    }
  };

  const handleWorkerConfirmPaid = async (jobId: string) => {
    setWorkerActionError('');
    setUpdatingWorkerJobId(jobId);
    try {
      await confirmJobPaid(jobId);
    } catch (err) {
      setWorkerActionError(err instanceof Error ? err.message : 'Unable to record payment.');
    } finally {
      setUpdatingWorkerJobId(null);
    }
  };

  useEffect(() => {
    if (!authReady || !user) {
      setReviews([]);
      setUserDisputes([]);
      return;
    }
    const unsubWorkers = subscribeAvailableWorkers(setAvailableWorkers);
    const unsubReviews = subscribePublicReviews(setReviews);
    const unsubDisputes = subscribeUserDisputes(user.uid, setUserDisputes);
    return () => {
      unsubWorkers();
      unsubReviews();
      unsubDisputes();
    };
  }, [authReady, user]);

  if (!authReady) {
    return (
      <div className="min-h-[calc(100vh-12rem)] kaam-page-canvas py-12 px-6 flex items-center justify-center">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-2">
          <h1 className="text-xl font-bold text-slate-900">My Profile &amp; Tasks</h1>
          <p className="text-sm text-slate-600">Loading your Kaam profile...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[calc(100vh-12rem)] kaam-page-canvas py-12 px-6 flex items-center justify-center">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-4">
          <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center mx-auto">
            <UserIcon className="w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold text-slate-900">Sign in to view your Profile &amp; Tasks</h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Your active bookings, past completed services, and private account details are protected
            by sign-in.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => navigate('/signup')}
              className="px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-slate-800 text-sm font-semibold"
            >
              Create Account
            </button>
          </div>
        </div>
      </div>
    );
  }

  const { activeTasks, pastTasks } = partitionUserTasks(customerJobs, assignedWorkerJobs);
  const shownTasks = taskView === 'active' ? activeTasks : pastTasks;
  const workerRating = workerProfile ? formatWorkerAverageRating(workerProfile.uid, reviews) : null;

  const statusText: Record<ServiceJob['status'], string> = {
    open: 'Pending Offers',
    accepted: 'Offer Accepted',
    in_progress: 'In Progress',
    completed: 'Completed',
    cancelled: 'Cancelled',
  };

  return (
    <div className="min-h-[calc(100vh-12rem)] kaam-page-canvas py-10 px-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-teal-700">User Profile · پروفائل</p>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-bold text-slate-900">
                {userAccount?.displayName || user.displayName || 'Kaam Member'}
              </h1>
              {workerProfile && (
                <VerifiedWorkerBadge worker={workerProfile} size="sm" showNonVerifiedStatus />
              )}
              {workerRating && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-amber-50 border border-amber-200 text-xs font-bold text-amber-800">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  Worker Rating: {workerRating.summaryLabel}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-600">
              {user.email}
              {userAccount?.defaultArea ? ` · ${userAccount.defaultArea}` : ''}
              {workerProfile?.workerTitle ? ` · ${workerProfile.workerTitle}` : ''}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={pushEnabling}
              onClick={async () => {
                setPushEnabling(true);
                try {
                  const res = await enablePushAlerts();
                  setPushStatusMessage(res.message);
                } finally {
                  setPushEnabling(false);
                }
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border text-xs font-semibold whitespace-nowrap disabled:opacity-60 ${
                fcmRegistration?.pushEnabled && pushPermission === 'granted'
                  ? 'bg-teal-50 border-teal-200 text-teal-800 hover:bg-teal-100'
                  : 'bg-[#FAFAF9] border-slate-300 hover:border-teal-700 text-slate-800'
              }`}
            >
              <Bell className="w-3.5 h-3.5" />
              <span>
                {pushEnabling
                  ? 'Enabling Push...'
                  : fcmRegistration?.pushEnabled && pushPermission === 'granted'
                    ? 'Push Alerts Active'
                    : 'Enable Push Alerts'}
              </span>
            </button>
            {bidNotifications.unseenBidCount > 0 && (
              <button
                type="button"
                onClick={() => markBidNotificationsRead()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-amber-50 border border-amber-300 hover:bg-amber-100 text-amber-950 text-xs font-semibold whitespace-nowrap"
              >
                <BellRing className="w-3.5 h-3.5 text-amber-700" />
                <span>Mark {bidNotifications.unseenBidCount} New Bids Seen</span>
              </button>
            )}
            <button
              type="button"
              data-testid="profile-safety-conduct-btn"
              onClick={() => setSafetyTipsOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#FAFAF9] border border-slate-300 hover:border-teal-700 text-slate-800 text-xs font-semibold whitespace-nowrap"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-teal-700" />
              <span>Safety &amp; Conduct</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/hired-jobs')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-slate-800 text-xs font-semibold whitespace-nowrap"
            >
              <Briefcase className="w-3.5 h-3.5 text-teal-700" />
              <span>Hired Jobs</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/app', 'post=1')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap"
            >
              <span>Post a Task</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {pushStatusMessage && (
          <p className="text-xs text-teal-900 bg-teal-50 border border-teal-200 rounded-xl px-4 py-2.5">
            {pushStatusMessage}
          </p>
        )}

        <KaamRewardsPanel
          completedJobs={customerJobs}
          userName={userAccount?.displayName || user.displayName || 'Member'}
        />

        {bidNotifications.unseenBidCount > 0 && (
          <div
            role="status"
            className="bg-amber-50 border border-amber-300 rounded-2xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex items-start gap-3">
              <BellRing className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="text-sm font-bold text-amber-950">
                  {bidNotifications.unseenBidCount} new worker{' '}
                  {bidNotifications.unseenBidCount === 1 ? 'bid received' : 'bids received'} on your
                  active tasks
                </p>
                <p className="text-xs text-amber-900">
                  Review incoming Rupee bids below or open the Marketplace to accept a worker.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => markBidNotificationsRead()}
              className="px-3.5 py-2 rounded-lg bg-white border border-amber-300 hover:border-amber-500 text-xs font-semibold text-amber-950 whitespace-nowrap shrink-0"
            >
              Dismiss Alert
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500">Active Tasks</p>
              <p className="text-2xl font-bold font-mono-tabular text-teal-800 mt-0.5">
                {activeTasks.length}
              </p>
            </div>
            <Clock className="w-5 h-5 text-teal-700" />
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500">Pending Bids on Active Tasks</p>
              <p className="text-2xl font-bold font-mono-tabular text-amber-700 mt-0.5">
                {bidNotifications.totalPendingBids}
              </p>
            </div>
            <BellRing className="w-5 h-5 text-amber-700" />
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500">Past Tasks (Completed / Cancelled)</p>
              <p className="text-2xl font-bold font-mono-tabular text-slate-900 mt-0.5">
                {pastTasks.length}
              </p>
            </div>
            <History className="w-5 h-5 text-slate-600" />
          </div>
        </div>

        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <h2 className="text-base font-bold text-slate-900">Your Tasks</h2>
            <div
              role="tablist"
              aria-label="Filter user tasks"
              className="inline-flex p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl gap-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={taskView === 'active'}
                onClick={() => setTaskView('active')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  taskView === 'active'
                    ? 'bg-white text-teal-800 border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Active Tasks ({activeTasks.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={taskView === 'past'}
                onClick={() => setTaskView('past')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  taskView === 'past'
                    ? 'bg-white text-slate-900 border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Past Tasks ({pastTasks.length})
              </button>
            </div>
          </div>

          {shownTasks.length === 0 ? (
            <div className="py-10 text-center space-y-3">
              <CheckCircle2 className="w-6 h-6 text-slate-400 mx-auto" />
              <p className="text-sm text-slate-600">
                {taskView === 'active'
                  ? 'You have no active tasks right now.'
                  : 'You have no past completed or cancelled tasks yet.'}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {shownTasks.map((job) => {
                const pendingBids = bidNotifications.pendingOffersByJobId[job.id] || [];
                const hasNewBid = bidNotifications.jobIdsWithNewBids.includes(job.id);
                const existingReview = reviews.find((r) => r.jobId === job.id);
                const showLiveChat = canChatOnAcceptedJob(job, user.uid);
                const canRate = canRateCompletedJob(job, reviews, user.uid);

                return (
                  <div
                    key={job.id}
                    className={`p-4 rounded-xl border space-y-3 ${
                      hasNewBid
                        ? 'bg-amber-50/40 border-amber-300'
                        : 'bg-[#FAFAF9] border-slate-200'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-bold text-slate-900">{job.title}</h3>
                          <span className="text-xs font-semibold text-teal-800">
                            {statusText[job.status]}
                          </span>
                          {hasNewBid && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-600 text-white text-[10px] font-bold uppercase tracking-wide">
                              New Bid ({pendingBids.length})
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 flex flex-wrap items-center gap-2">
                          <span>{getJobServiceDisplayName(job)}</span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-slate-500" />
                            {job.locationName || `${job.area}, ${job.city}`}
                          </span>
                          {(() => {
                            const readiness = getJobReadinessInfo(job);
                            if (!readiness.isVerified) return null;
                            return (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="inline-flex items-center gap-1 text-teal-800 font-medium">
                                  <ShieldCheck className="w-3 h-3 text-teal-700" />
                                  Access &amp; Equipment Verified
                                </span>
                              </>
                            );
                          })()}
                          {job.assignedWorkerName && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>Worker: {job.assignedWorkerName}</span>
                            </>
                          )}
                        </p>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <span className="font-mono-tabular text-sm font-bold text-slate-900">
                          {formatCurrencyRs(job.agreedPrice || job.offeredPrice)}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            if (hasNewBid) markBidNotificationsRead(job.id);
                            navigate('/app');
                          }}
                          className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800 whitespace-nowrap"
                        >
                          {pendingBids.length > 0 ? 'Review Bids in Marketplace' : 'Open in Marketplace'}
                        </button>
                      </div>
                    </div>

                    {pendingBids.length > 0 && (
                      <div className="pt-2.5 border-t border-slate-200/80 space-y-2">
                        <p className="text-[11px] font-semibold text-slate-700">
                          Incoming Worker Bids ({pendingBids.length}):
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {pendingBids.map((offer) => (
                            <div
                              key={`${job.id}_${offer.workerId}`}
                              className="px-3 py-2 rounded-lg bg-white border border-slate-200 flex items-center justify-between gap-2 text-xs"
                            >
                              <div className="min-w-0">
                                <p className="font-semibold text-slate-900 truncate">
                                  {offer.workerName}
                                </p>
                                <p className="text-[11px] text-slate-500 truncate">
                                  ~{offer.etaMinutes} min ETA{offer.note ? ` · ${offer.note}` : ''}
                                </p>
                              </div>
                              <span className="font-mono-tabular font-bold text-teal-800 shrink-0">
                                {formatCurrencyRs(offer.proposedPrice)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {showLiveChat && (
                      <AcceptedJobChatPanel
                        job={job}
                        currentUserId={user.uid}
                        currentUserName={userAccount?.displayName || user.displayName || 'Kaam Member'}
                        emailVerified={user.emailVerified}
                        defaultOpen={false}
                        onOpenFullInbox={(targetJob) => {
                          const convId = targetJob.assignedWorkerId
                            ? buildConversationId(targetJob.customerId, targetJob.assignedWorkerId)
                            : '';
                          navigate(
                            '/app',
                            convId ? `tab=inbox&conv=${encodeURIComponent(convId)}` : 'tab=inbox'
                          );
                        }}
                      />
                    )}

                    {job.assignedWorkerId === user.uid &&
                      (job.status === 'accepted' || job.status === 'in_progress') && (
                        <div className="pt-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] text-slate-600">
                            Finished the work &amp; received payment?
                          </span>
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              disabled={updatingWorkerJobId === job.id}
                              onClick={() => handleWorkerCompletePaid(job.id, true)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-60"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              {updatingWorkerJobId === job.id
                                ? 'Saving...'
                                : 'Completed & Payment Received'}
                            </button>
                            <button
                              type="button"
                              disabled={updatingWorkerJobId === job.id}
                              onClick={() => handleWorkerCompletePaid(job.id, false)}
                              className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold disabled:opacity-60"
                            >
                              Mark Completed (Unpaid)
                            </button>
                          </div>
                        </div>
                      )}

                    {job.assignedWorkerId === user.uid &&
                      job.status === 'completed' &&
                      (job.paymentStatus || 'unpaid') !== 'paid' && (
                        <div className="pt-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] font-medium text-amber-800">
                            Completed · Payment not yet added to Earnings Summary
                          </span>
                          <button
                            type="button"
                            disabled={updatingWorkerJobId === job.id}
                            onClick={() => handleWorkerConfirmPaid(job.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-60"
                          >
                            <Wallet className="w-3.5 h-3.5" />
                            {updatingWorkerJobId === job.id
                              ? 'Saving...'
                              : 'Payment Received — Add to Earnings'}
                          </button>
                        </div>
                      )}

                    <PhotoGalleryStrip photos={job.issuePhotoDataUrls} label="Issue Photos" />
                    <PhotoGalleryStrip photos={job.completionPhotoDataUrls} label="Completion Photos" />

                    {canRate && <JobReviewForm job={job} />}

                    {job.status === 'completed' && existingReview && (
                      <div className="pt-2.5 border-t border-slate-200 text-xs text-slate-700 space-y-1">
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
                      <div className="pt-2 border-t border-slate-200/60 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-3">
                          {job.status === 'completed' && (
                            <button
                              type="button"
                              onClick={() => setReceiptJob(job)}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 hover:underline"
                            >
                              <Receipt className="w-3.5 h-3.5" />
                              View / Download Receipt
                            </button>
                          )}
                          {job.assignedWorkerId && job.customerId === user.uid && (
                            <button
                              type="button"
                              onClick={() => openWorkerProfileFromJob(job)}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 hover:underline"
                            >
                              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                              {canRate ? 'Open Worker Profile & Rate' : 'View Worker Profile'}
                            </button>
                          )}
                        </div>
                        {job.assignedWorkerId && (
                          <button
                            type="button"
                            onClick={() => setDisputeTargetJob(job)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-rose-700"
                          >
                            <Flag className="w-3.5 h-3.5" />
                            Report Dispute
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {workerActionError && (
          <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2">
            {workerActionError}
          </p>
        )}

        {/* Private Worker Earnings Summary (Only visible to the worker himself) */}
        {workerProfile && (
          <div className="space-y-6">
            <WorkerEarningsSummarySection
              workerProfile={workerProfile}
              currentUserId={user.uid}
              assignedJobs={assignedWorkerJobs}
            />
            <WorkerReviewsPanel workerId={workerProfile.uid} reviews={reviews} compact />
          </div>
        )}

        {/* Saved Favorite Workers — Quick Book Again */}
        {(() => {
          const favIds = userAccount?.favoriteWorkerIds || [];
          const favWorkers = availableWorkers.filter((w) => favIds.includes(w.uid));
          if (favWorkers.length === 0) return null;
          return (
            <section
              aria-label="Saved favorite workers"
              className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4"
            >
              <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
                <Heart className="w-4 h-4 fill-rose-600 text-rose-600 shrink-0" />
                <h2 className="text-base font-bold text-slate-900">
                  Saved Favorite Workers ({favWorkers.length})
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {favWorkers.map((worker) => (
                  <div
                    key={worker.uid}
                    className="p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900 truncate">
                        {worker.displayName}
                      </p>
                      <p className="text-xs text-slate-600 truncate">
                        {SERVICE_BY_ID[worker.primaryTrade]?.nameEn} · {worker.area}, {worker.city}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setInspectWorker(worker)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold whitespace-nowrap"
                      >
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        Profile &amp; Rate
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate('/app', `post=1&worker=${encodeURIComponent(worker.uid)}`)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap"
                      >
                        <Repeat className="w-3.5 h-3.5" />
                        Book Again
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })()}

        {/* Referral Rewards & Invite Credits */}
        {userAccount && (
          <ReferralRewardsPanel
            userAccount={userAccount}
            referralsEarned={referralsEarned}
            onClaimCode={async (code) => {
              try {
                const res = await claimReferralCode(code);
                return {
                  ok: true,
                  message: `Code ${res.code} applied! +${formatCurrencyRs(res.bonusPkr)} credit added.`,
                };
              } catch (err) {
                return {
                  ok: false,
                  message: err instanceof Error ? err.message : 'Unable to apply referral code.',
                };
              }
            }}
          />
        )}

        {(workerProfile || userAccount?.accountType !== 'customer') && (
          <WorkerVerificationPanel />
        )}

        <CnicKycPanel />

        {/* Reported Disputes & Safety Cases */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <Flag className="w-4 h-4 text-rose-700 shrink-0" />
                <h2 className="text-base font-bold text-slate-900">
                  Reported Disputes &amp; Platform Safety
                </h2>
              </div>
              <p className="text-xs text-slate-500">
                Report booking or safety issues for review by verified Kaam staff.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDisputeTargetJob(null)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-900 text-xs font-semibold"
            >
              <Flag className="w-3.5 h-3.5" />
              Report an Issue
            </button>
          </div>

          {userDisputes.length === 0 ? (
            <p className="text-xs text-slate-500">No disputes filed from your account.</p>
          ) : (
            <div className="space-y-3">
              {userDisputes.map((d) => (
                <div
                  key={d.id}
                  className="p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1.5 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-slate-900">{d.jobTitle}</span>
                    <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 font-semibold capitalize text-slate-700">
                      {d.status}
                    </span>
                  </div>
                  <p className="text-slate-600">
                    {DISPUTE_CATEGORY_LABELS[d.category] || d.category}
                    {d.reportedUserName ? ` · Against ${d.reportedUserName}` : ''}
                  </p>
                  <p className="text-slate-700">{d.description}</p>
                  {d.resolutionNote && (
                    <p className="p-2.5 rounded-lg bg-white border border-slate-200 text-slate-800">
                      <span className="font-semibold">Staff Resolution: </span>
                      {d.resolutionNote}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {receiptJob && (
        <Suspense fallback={null}>
          <JobReceiptModal job={receiptJob} onClose={() => setReceiptJob(null)} />
        </Suspense>
      )}

      {inspectWorker && (
        <Suspense fallback={null}>
          <WorkerProfileModal
            worker={inspectWorker}
            reviews={reviews}
            customerJobs={customerJobs}
            isPreferred={false}
            onClose={() => setInspectWorker(null)}
            onRequestWorker={(w) => navigate('/app', `post=1&worker=${encodeURIComponent(w.uid)}`)}
          />
        </Suspense>
      )}

      {disputeTargetJob !== undefined && (
        <Suspense fallback={null}>
          <DisputeReportModal
            open
            onClose={() => setDisputeTargetJob(undefined)}
            job={disputeTargetJob ?? undefined}
            reporterId={user.uid}
            reporterName={userAccount?.displayName || user.displayName || 'Kaam Member'}
            reporterRole={
              disputeTargetJob && disputeTargetJob.assignedWorkerId === user.uid
                ? 'worker'
                : 'customer'
            }
          />
        </Suspense>
      )}
      {safetyTipsOpen && (
        <Suspense fallback={null}>
          <SafetyTips
            open
            onClose={() => setSafetyTipsOpen(false)}
            navigate={navigate}
          />
        </Suspense>
      )}
    </div>
  );
}

