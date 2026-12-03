import {
  AlertTriangle,
  ArrowRight,
  Bell,
  BellRing,
  Bookmark,
  Bot,
  Briefcase,
  Camera,
  CheckCircle2,
  Clock,
  History,
  MapPin,
  MessageSquare,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Star,
  Trash2,
  User as UserIcon,
  Wallet,
  Wrench,
  X,
} from 'lucide-react';
import { lazy, Suspense, useEffect, useState, type FormEvent } from 'react';
import serviceCarpentryWebp from '../assets/images/service_carpentry_craft_1795509896355.webp';
import serviceCleaningWebp from '../assets/images/service_home_cleaning_1795509896433.webp';
import servicePlumbingWebp from '../assets/images/service_plumbing_craft_1795509895343.webp';
import { AreaWorkersPanel } from '../components/AreaWorkersPanel';
import { CustomerJobBuilder } from '../components/CustomerJobBuilder';
import { CustomerOrdersPanel } from '../components/CustomerOrdersPanel';
import type { AppRoute } from '../components/Navbar';
import { VerifiedWorkerBadge } from '../components/VerifiedWorkerBadge';
import { StarRating } from '../components/StarRating';
import { SuccessCheckmarkAnimation } from '../components/SuccessCheckmarkAnimation';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { SERVICE_BY_ID } from '../data/services';
import {
  getOrCreateConversation,
  subscribeMarketplaceWorkers,
  subscribePublicReviews,
  updateUserAccount,
} from '../services/firestoreService';
import type {
  AccountType,
  JobReview,
  MarketplaceSearchEntry,
  PaymentMethod,
  ServiceJob,
  ServiceTradeId,
  WorkerProfile,
} from '../types/kaam';

const InboxPanel = lazy(() =>
  import('../components/InboxPanel').then((m) => ({ default: m.InboxPanel }))
);
const WorkerPortalPanel = lazy(() =>
  import('../components/WorkerPortalPanel').then((m) => ({ default: m.WorkerPortalPanel }))
);
const WorkerMyEarningsTab = lazy(() =>
  import('../components/WorkerMyEarningsTab').then((m) => ({ default: m.WorkerMyEarningsTab }))
);
const ServiceHistoryPanel = lazy(() =>
  import('../components/ServiceHistoryPanel').then((m) => ({ default: m.ServiceHistoryPanel }))
);
const WorkerReviewsPanel = lazy(() =>
  import('../components/WorkerReviewsPanel').then((m) => ({ default: m.WorkerReviewsPanel }))
);
const WorkerVerificationPanel = lazy(() =>
  import('../components/WorkerVerificationPanel').then((m) => ({
    default: m.WorkerVerificationPanel,
  }))
);
const CnicKycPanel = lazy(() =>
  import('../components/CnicKycPanel').then((m) => ({ default: m.CnicKycPanel }))
);
const SafetyShieldModal = lazy(() =>
  import('../components/SafetyShieldModal').then((m) => ({ default: m.SafetyShieldModal }))
);
const JobReceiptModal = lazy(() =>
  import('../components/JobReceiptModal').then((m) => ({ default: m.JobReceiptModal }))
);
const JobCompletionSuccessAnimation = lazy(() =>
  import('../components/JobCompletionSuccessAnimation').then((m) => ({
    default: m.JobCompletionSuccessAnimation,
  }))
);
const JobReviewForm = lazy(() =>
  import('../components/JobReviewForm').then((m) => ({ default: m.JobReviewForm }))
);

function PanelLoadingFallback() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 animate-pulse">
      <div className="h-6 w-52 rounded-lg bg-slate-200" />
      <div className="h-4 w-80 max-w-full rounded bg-slate-100" />
      <div className="h-48 rounded-xl bg-slate-100" />
    </div>
  );
}
import {
  computeWorkerEarningsSummary,
  formatCurrencyRs,
  formatWorkerAverageRating,
  getSamplePreviewRequests,
  loadMarketplaceSearchHistory,
  MAX_TRUSTED_CONTACTS,
  partitionHiredJobs,
  PAYMENT_METHOD_LABELS,
  removeMarketplaceSearchHistoryItem,
  removeSavedPlace,
  resolveMarketplaceQuickQuery,
  saveMarketplaceSearchHistory,
  upsertMarketplaceSearchHistory,
  type MarketplaceSearchInput,
  type PendingJobDraft,
  type SamplePreviewRequest,
} from '../utils/kaamLogic';

interface MarketplacePageProps {
  initialService: ServiceTradeId;
  initialCity?: string;
  initialArea?: string;
  focusTaskForm?: boolean;
  initialWorkerId?: string;
  initialTab?: WorkspaceTab;
  navTick?: number;
  onTabChange?: (tab: WorkspaceTab) => void;
  initialConversationId?: string;
  initialJobId?: string;
  navigate: (route: AppRoute, query?: string) => void;
}

type WorkspaceTab = 'customer' | 'inbox' | 'worker' | 'earnings' | 'profile';
type ProfileSubView = 'history' | 'details';

export function MarketplacePage({
  initialService,
  initialCity = 'Lahore',
  initialArea = '',
  focusTaskForm = false,
  initialWorkerId = '',
  initialTab = 'customer',
  navTick = 0,
  onTabChange,
  initialConversationId = '',
  initialJobId = '',
  navigate,
}: MarketplacePageProps) {
  const {
    user,
    userAccount,
    workerProfile,
    authReady,
    customerJobs,
    workerAssignedJobs: assignedWorkerJobs,
    userConversations: conversations,
    unreadWorkerNotificationCount,
    resendVerificationEmail,
    refreshAuthUser,
    saveSavedPlaces,
  } = useAuth();
  const { t } = useLanguage();

  const [tab, setTab] = useState<WorkspaceTab>(initialTab);
  const [profileSubView, setProfileSubView] = useState<ProfileSubView>('history');
  const [selectedService, setSelectedService] = useState<ServiceTradeId>(initialService);
  const [city, setCity] = useState(initialCity || 'Lahore');
  const [area, setArea] = useState(initialArea || '');
  const [preferredWorker, setPreferredWorker] = useState<WorkerProfile | null>(null);

  const [workers, setWorkers] = useState<WorkerProfile[]>([]);
  const [reviews, setReviews] = useState<JobReview[]>([]);
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(
    initialConversationId || null
  );
  const [focusedJobId, setFocusedJobId] = useState<string>(initialJobId || '');
  const [loadingMarketplace, setLoadingMarketplace] = useState(false);
  const [justPostedJobId, setJustPostedJobId] = useState<string | null>(null);
  const [completedJobCelebration, setCompletedJobCelebration] = useState<{
    job: ServiceJob;
    paid: boolean;
    paymentMethod: PaymentMethod;
    actor: 'customer' | 'worker';
  } | null>(null);
  const [celebrationReceiptJob, setCelebrationReceiptJob] = useState<ServiceJob | null>(null);
  const [taskSearchQuery, setTaskSearchQuery] = useState('');
  const [quickSearchInput, setQuickSearchInput] = useState('');
  const [searchHistory, setSearchHistory] = useState<MarketplaceSearchEntry[]>([]);

  useEffect(() => {
    setSearchHistory(loadMarketplaceSearchHistory());
  }, []);

  // Account Profile editor state
  const [profileName, setProfileName] = useState('');
  const [profilePhone, setProfilePhone] = useState('');
  const [profileArea, setProfileArea] = useState('');
  const [profileAddress, setProfileAddress] = useState('');
  const [profileAccountType, setProfileAccountType] = useState<AccountType>('customer');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);
  const [verifyNotice, setVerifyNotice] = useState('');
  const [profileSafetyOpen, setProfileSafetyOpen] = useState(false);
  const [removingPlaceId, setRemovingPlaceId] = useState<string | null>(null);
  const [prefillDraft, setPrefillDraft] = useState<PendingJobDraft | null>(null);
  const [prefillTick, setPrefillTick] = useState(0);

  useEffect(() => {
    setSelectedService(initialService);
  }, [initialService]);

  useEffect(() => {
    if (initialCity) {
      setCity(initialCity);
    }
    if (initialArea !== undefined && initialArea !== '') {
      setArea(initialArea);
    }
  }, [initialCity, initialArea]);

  const recordSearchHistory = (entry: MarketplaceSearchInput) => {
    setSearchHistory((prev) => {
      const next = upsertMarketplaceSearchHistory(prev, entry);
      saveMarketplaceSearchHistory(next);
      return next;
    });
  };

  const handleQuickSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = quickSearchInput.trim();
    if (trimmed.length < 2) return;

    const resolved = resolveMarketplaceQuickQuery(trimmed, city || 'Lahore');
    if (!resolved) return;

    if (resolved.serviceType) {
      setSelectedService(resolved.serviceType);
    }
    if (resolved.city) {
      setCity(resolved.city);
    }
    if (resolved.area) {
      setArea(resolved.area);
    }
    if (resolved.keyword) {
      setTaskSearchQuery(resolved.keyword);
    }
    recordSearchHistory(resolved);
    setQuickSearchInput('');
  };

  const handleApplyHistoryEntry = (entry: MarketplaceSearchEntry) => {
    if (entry.serviceType) {
      setSelectedService(entry.serviceType);
    }
    if (entry.city) {
      setCity(entry.city);
    }
    if (entry.area) {
      setArea(entry.area);
    }
    if (entry.keyword !== undefined) {
      setTaskSearchQuery(entry.keyword);
    }
    setTab('customer');
    recordSearchHistory({
      label: entry.label,
      serviceType: entry.serviceType,
      city: entry.city,
      area: entry.area,
      keyword: entry.keyword,
    });
  };

  const handleRemoveHistoryItem = (id: string) => {
    setSearchHistory((prev) => {
      const next = removeMarketplaceSearchHistoryItem(prev, id);
      saveMarketplaceSearchHistory(next);
      return next;
    });
  };

  const handleClearSearchHistory = () => {
    setSearchHistory([]);
    saveMarketplaceSearchHistory([]);
  };

  const buildPostAuthQuery = () => {
    const params = new URLSearchParams();
    params.set('redirect', 'post');
    params.set('service', selectedService);
    if (city.trim()) params.set('city', city.trim());
    if (area.trim()) params.set('area', area.trim());
    return params.toString();
  };

  useEffect(() => {
    if (focusTaskForm) {
      setTab('customer');
      window.setTimeout(() => {
        const el = document.getElementById('task-creation-form');
        if (el) {
          el.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
      }, 40);
    }
  }, [focusTaskForm]);

  useEffect(() => {
    if (initialTab && (initialTab !== 'customer' || !focusTaskForm)) {
      setTab(initialTab);
    }
  }, [initialTab, focusTaskForm, navTick]);

  useEffect(() => {
    onTabChange?.(tab);
  }, [tab, onTabChange]);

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

  useEffect(() => {
    if (initialConversationId) {
      setSelectedConversationId(initialConversationId);
      setTab('inbox');
    }
  }, [initialConversationId]);

  useEffect(() => {
    if (initialJobId) {
      setFocusedJobId(initialJobId);
      if (initialTab === 'worker' || initialTab === 'customer') {
        setTab(initialTab);
      }
      window.setTimeout(() => {
        const el =
          document.getElementById(`job-${initialJobId}`) ||
          document.getElementById('customer-orders-section');
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 90);
    }
  }, [initialJobId, initialTab, navTick]);

  useEffect(() => {
    if (userAccount) {
      setProfileName(userAccount.displayName || '');
      setProfilePhone(userAccount.phone || '');
      setProfileArea(userAccount.defaultArea || '');
      setProfileAddress(userAccount.address || '');
      setProfileAccountType(userAccount.accountType || 'customer');
      if (
        userAccount.accountType === 'worker' &&
        workerProfile &&
        !focusTaskForm &&
        initialTab === 'customer' &&
        !initialJobId
      ) {
        setTab((prev) => (prev === 'customer' ? 'worker' : prev));
      }
    }
  }, [userAccount, workerProfile, focusTaskForm, initialTab, initialJobId]);

  useEffect(() => {
    if (!authReady) return;

    setLoadingMarketplace(true);
    const unsubWorkers = subscribeMarketplaceWorkers(
      (list) => {
        setWorkers(list);
        setLoadingMarketplace(false);
      },
      (err) => {
        console.warn('Public worker directory subscription unavailable:', err.message);
        setLoadingMarketplace(false);
      }
    );
    const unsubReviews = subscribePublicReviews(
      setReviews,
      (err) => {
        console.warn('Public review subscription unavailable:', err.message);
      }
    );

    if (!user) {
      setSelectedConversationId(null);
    }

    return () => {
      unsubWorkers();
      unsubReviews();
    };
  }, [authReady, user]);

  useEffect(() => {
    if (!initialWorkerId || workers.length === 0) return;
    const match = workers.find((w) => w.uid === initialWorkerId);
    if (match) {
      setPreferredWorker(match);
      setSelectedService(match.primaryTrade);
      if (match.city) setCity(match.city);
      if (match.area) setArea(match.area);
      setTab('customer');
    }
  }, [initialWorkerId, workers]);

  const handleOpenInboxWithWorker = async (worker: Pick<WorkerProfile, 'uid' | 'displayName' | 'workerTitle'>) => {
    if (!user) {
      navigate('/login', buildPostAuthQuery());
      return;
    }
    if (!user.emailVerified || worker.uid === user.uid) {
      setTab('inbox');
      return;
    }
    try {
      const conv = await getOrCreateConversation({
        clientId: user.uid,
        clientName: userAccount?.displayName || user.displayName || 'Customer',
        worker,
      });
      setSelectedConversationId(conv.id);
      setTab('inbox');
    } catch {
      setTab('inbox');
    }
  };

  const handleOpenInboxWithAssignedWorker = async (workerId: string, workerName: string) => {
    const matched = workers.find((w) => w.uid === workerId);
    await handleOpenInboxWithWorker(
      matched || {
        uid: workerId,
        displayName: workerName || 'Worker',
        workerTitle: '',
      }
    );
  };

  const handleOpenInboxWithClient = async (job: ServiceJob) => {
    if (!user || !workerProfile || !user.emailVerified) {
      setTab('inbox');
      return;
    }
    try {
      const conv = await getOrCreateConversation({
        clientId: job.customerId,
        clientName: job.customerName,
        worker: workerProfile,
      });
      setSelectedConversationId(conv.id);
      setTab('inbox');
    } catch {
      setTab('inbox');
    }
  };

  const handleSaveAccount = async (e: FormEvent) => {
    e.preventDefault();
    if (!user || !user.emailVerified) return;
    setSavingProfile(true);
    setProfileSaved(false);
    try {
      await updateUserAccount(user.uid, {
        displayName: profileName,
        phone: profilePhone,
        defaultArea: profileArea,
        address: profileAddress,
        accountType: profileAccountType,
      });
      setProfileSaved(true);
    } finally {
      setSavingProfile(false);
    }
  };

  const {
    openCustomerJobs,
    hiredCustomerJobs,
    hiredWorkerJobs,
    activeHiredCount,
    completedHiredCount,
  } = partitionHiredJobs(customerJobs, assignedWorkerJobs);
  const activeTrackedJob =
    hiredCustomerJobs.find((j) => j.status === 'in_progress' || j.status === 'accepted') || null;
  const workerSummary = computeWorkerEarningsSummary(assignedWorkerJobs);
  const myWorkerRating = workerProfile
    ? formatWorkerAverageRating(workerProfile.uid, reviews)
    : null;

  return (
    <div className="min-h-[calc(100vh-10rem)] kaam-page-canvas py-8 px-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Workspace Toolbar */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              {t.workspaceTitle} <span className="font-urdu text-teal-700 ml-1">کام</span>
            </h1>
            <p className="text-xs text-slate-600 mt-0.5">
              {user
                ? `Signed in as ${userAccount?.displayName || user.displayName || user.email}`
                : 'Explore live service areas on the map—sign in or sign up to post a task and receive offers'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap sm:items-center p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl gap-1 w-full md:w-auto">
            <div
              role="tablist"
              aria-label="Marketplace workspace mode"
              className="grid grid-cols-2 sm:flex sm:flex-wrap lg:flex-nowrap items-center gap-1 w-full sm:w-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'customer'}
                onClick={() => setTab('customer')}
                className={`inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  tab === 'customer'
                    ? 'bg-white text-teal-800 border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Wrench className="w-3.5 h-3.5 shrink-0" />
                {t.tabRequestWork}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'inbox'}
                onClick={() => setTab('inbox')}
                className={`inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  tab === 'inbox'
                    ? 'bg-white text-teal-800 border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                {t.tabInbox}
                {conversations.length > 0 && (
                  <span className="px-1.5 py-0.5 rounded-md bg-teal-50 text-teal-800 font-mono-tabular text-[10px]">
                    {conversations.length}
                  </span>
                )}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'worker'}
                onClick={() => {
                  if (!user) {
                    navigate('/login', buildPostAuthQuery());
                    return;
                  }
                  setTab('worker');
                }}
                className={`inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  tab === 'worker'
                    ? 'bg-white text-amber-800 border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5 shrink-0" />
                {t.tabWorkerMode}
                {unreadWorkerNotificationCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-amber-600 text-white font-mono-tabular text-[10px]">
                    {unreadWorkerNotificationCount > 99 ? '99+' : unreadWorkerNotificationCount}
                  </span>
                )}
              </button>
              {user &&
                (workerProfile ||
                  userAccount?.accountType === 'worker' ||
                  userAccount?.accountType === 'both' ||
                  tab === 'earnings') && (
                  <button
                    type="button"
                    role="tab"
                    data-testid="tab-my-earnings"
                    aria-selected={tab === 'earnings'}
                    onClick={() => setTab('earnings')}
                    className={`inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                      tab === 'earnings'
                        ? 'bg-white text-teal-800 border border-slate-200'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Wallet className="w-3.5 h-3.5 shrink-0" />
                    {t.tabMyEarnings}
                    {workerSummary.unpaidCompletedCount > 0 && (
                      <span className="px-1.5 py-0.5 rounded-md bg-amber-100 text-amber-900 font-mono-tabular text-[10px]">
                        {workerSummary.unpaidCompletedCount}
                      </span>
                    )}
                  </button>
                )}
              {user && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'profile'}
                  onClick={() => setTab('profile')}
                  className={`inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    tab === 'profile'
                      ? 'bg-white text-slate-900 border border-slate-200'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <UserIcon className="w-3.5 h-3.5 shrink-0" />
                  {t.tabProfileHistory}
                </button>
              )}
            </div>
            <button
              type="button"
              data-testid="marketplace-kaam-ai-btn"
              onClick={() =>
                navigate('/ai', city ? `city=${encodeURIComponent(city)}` : undefined)
              }
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap text-teal-800 hover:bg-white hover:text-teal-900 border border-slate-200 sm:border-transparent bg-white sm:bg-transparent"
            >
              <Bot className="w-3.5 h-3.5 shrink-0 text-teal-700" />
              {t.tabKaamAi}
            </button>
          </div>
        </div>

        {/* Email verification gate banner */}
        {user && !user.emailVerified && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5 text-sm text-amber-900">
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-amber-700" />
              <div>
                <p className="font-semibold">Email verification required before posting or bidding</p>
                <p className="text-xs text-amber-800 mt-0.5">
                  Check your inbox ({user.email}) for the verification link, or sign in with Google.
                  {verifyNotice ? ` ${verifyNotice}` : ''}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={async () => {
                  await resendVerificationEmail();
                  setVerifyNotice('Verification email re-sent.');
                }}
                className="px-3 py-1.5 text-xs font-semibold bg-white border border-amber-300 text-amber-900 rounded-lg hover:bg-amber-100"
              >
                Resend Link
              </button>
              <button
                type="button"
                onClick={refreshAuthUser}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-amber-700 text-white rounded-lg hover:bg-amber-800"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                I&apos;ve Verified
              </button>
            </div>
          </div>
        )}

        {justPostedJobId && (
          <div
            role="status"
            aria-live="polite"
            className="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-4 flex items-center justify-between gap-3 text-sm text-teal-950 animate-kaam-fade-slide-up"
          >
            <div className="flex items-center gap-3">
              <SuccessCheckmarkAnimation size="sm" />
              <span>
                <strong className="font-bold">Your service request is live!</strong> Track its
                real-time progress below or talk to workers directly in Inbox.
              </span>
            </div>
            <button
              type="button"
              onClick={() => setJustPostedJobId(null)}
              className="text-xs font-semibold text-teal-800 hover:underline shrink-0"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Quick Service / Location Search & Recent Search History */}
        {(tab === 'customer' || tab === 'worker') && (
          <section
            aria-label="Service and location quick search with history"
            className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3"
          >
            <form
              onSubmit={handleQuickSearchSubmit}
              className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center"
            >
              <div className="relative flex-1 flex items-center">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                <input
                  id="marketplace-quick-search"
                  type="search"
                  value={quickSearchInput}
                  onChange={(e) => setQuickSearchInput(e.target.value)}
                  placeholder="Quick search a service (e.g. Plumber, AC Repair) or area (e.g. Lake City, Bagbanpura, Gulberg)..."
                  aria-label="Quick search service or location"
                  className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#FAFAF9] border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:border-teal-700"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap transition-colors"
              >
                Search &amp; Save
              </button>
            </form>

            {searchHistory.length > 0 && (
              <div
                data-testid="marketplace-search-history"
                className="flex flex-wrap items-center gap-2 pt-1"
              >
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 mr-1">
                  <Clock className="w-3.5 h-3.5 text-teal-700" />
                  Recent Searches:
                </span>
                {searchHistory.map((item) => (
                  <div
                    key={item.id}
                    className="inline-flex items-center bg-[#FAFAF9] border border-slate-200 hover:border-teal-700 rounded-lg overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => handleApplyHistoryEntry(item)}
                      className="px-2.5 py-1 text-xs font-medium text-slate-700 hover:text-teal-800 whitespace-nowrap"
                    >
                      {item.label}
                    </button>
                    <button
                      type="button"
                      aria-label={`Remove ${item.label} from search history`}
                      onClick={() => handleRemoveHistoryItem(item.id)}
                      className="px-1.5 py-1 text-slate-400 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={handleClearSearchHistory}
                  className="text-[11px] font-semibold text-slate-500 hover:text-rose-700 ml-auto px-2 py-1"
                >
                  Clear History
                </button>
              </div>
            )}
          </section>
        )}

        {tab === 'customer' && (
          <div className="space-y-5">
            {/* Saved Favorite Workers quick-book strip */}
            {userAccount?.favoriteWorkerIds &&
              userAccount.favoriteWorkerIds.length > 0 &&
              workers.some((w) => userAccount.favoriteWorkerIds?.includes(w.uid)) && (
                <section
                  aria-label="Favorite workers for quick booking"
                  className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center gap-2.5"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800 mr-1">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
                    Book Again (Favorites):
                  </span>
                  {workers
                    .filter((w) => userAccount.favoriteWorkerIds?.includes(w.uid))
                    .slice(0, 6)
                    .map((fav) => {
                      const isSelected = preferredWorker?.uid === fav.uid;
                      return (
                        <button
                          key={fav.uid}
                          type="button"
                          onClick={() => {
                            setPreferredWorker(fav);
                            setSelectedService(fav.primaryTrade);
                            if (fav.city) setCity(fav.city);
                            if (fav.area) setArea(fav.area);
                          }}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                            isSelected
                              ? 'bg-teal-700 text-white border-teal-700'
                              : 'bg-[#FAFAF9] text-slate-800 border-slate-300 hover:border-teal-700'
                          }`}
                        >
                          <span>{fav.displayName}</span>
                          <span className={isSelected ? 'text-teal-100' : 'text-slate-500'}>
                            · {fav.area}
                          </span>
                        </button>
                      );
                    })}
                </section>
              )}

            <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-teal-700 text-white flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Need help estimating a Rupee price or posting fast?
                  </p>
                  <p className="text-xs text-slate-600">
                    Chat with Kaam AI in Urdu, Roman Urdu, or English to scope your repair and notify matching workers.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  navigate('/ai', city ? `city=${encodeURIComponent(city)}` : undefined)
                }
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[40px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
              >
                <span>Open Kaam AI</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6">
                <CustomerJobBuilder
                  selectedService={selectedService}
                  onSelectService={(svc) => {
                    setSelectedService(svc);
                    recordSearchHistory({
                      serviceType: svc,
                      city: city || 'Lahore',
                      area,
                    });
                  }}
                  city={city}
                  onCityChange={setCity}
                  area={area}
                  onAreaChange={setArea}
                  preferredWorker={preferredWorker}
                  onClearPreferredWorker={() => setPreferredWorker(null)}
                  prefillDraft={prefillDraft}
                  prefillTick={prefillTick}
                  onRequireLogin={() => navigate('/login', buildPostAuthQuery())}
                  onRequireSignup={() => navigate('/signup', buildPostAuthQuery())}
                  onJobCreated={(id) => setJustPostedJobId(id)}
                />
              </div>

            <div className="lg:col-span-6 space-y-6">
              <AreaWorkersPanel
                isAuthenticated={Boolean(user)}
                selectedService={selectedService}
                city={city}
                area={area}
                workers={workers}
                reviews={reviews}
                customerJobs={customerJobs}
                activeTrackedJob={activeTrackedJob}
                loading={loadingMarketplace}
                preferredWorkerId={preferredWorker?.uid || ''}
                onSelectPreferredWorker={(w) => setPreferredWorker(w)}
                onSelectLocation={(loc) => {
                  if (loc.city) setCity(loc.city);
                  if (loc.area) setArea(loc.area);
                  if (loc.city || loc.area) {
                    recordSearchHistory({
                      serviceType: selectedService,
                      city: loc.city || city || 'Lahore',
                      area: loc.area || area,
                    });
                  }
                }}
                onMessageWorker={handleOpenInboxWithWorker}
                onPromptSignIn={() => navigate('/login', buildPostAuthQuery())}
                onSwitchToWorkerSetup={() => {
                  if (!user) navigate('/signup', buildPostAuthQuery());
                  else setTab('worker');
                }}
              />

              {user ? (
                <div id="customer-orders-section" className="scroll-mt-24 space-y-5">
                  <section
                    data-testid="customer-hired-jobs-banner"
                    className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-sm font-bold text-slate-900">
                          Hired &amp; Completed Jobs
                        </h2>
                        <span className="px-2 py-0.5 rounded-md bg-teal-50 border border-teal-200 text-[11px] font-bold font-mono-tabular text-teal-800">
                          {activeHiredCount} Active · {completedHiredCount} Completed
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">
                        Confirmed bookings, arrival PINs, Before &amp; After AI photo verification,
                        and behavior ratings live cleanly on your dedicated Hired Jobs page.
                      </p>
                    </div>
                    <button
                      type="button"
                      data-testid="marketplace-open-hired-jobs-btn"
                      onClick={() => navigate('/hired-jobs')}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
                    >
                      <span>Open Hired Jobs ({hiredCustomerJobs.length})</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </section>

                  <CustomerOrdersPanel
                    jobs={openCustomerJobs}
                    reviews={reviews}
                    customerId={user.uid}
                    emailVerified={user.emailVerified}
                    userAccount={userAccount}
                    focusedJobId={focusedJobId}
                    panelTitle="Your Open Requests (Awaiting Bids)"
                    panelSubtitle="Open posts appear here until you accept an offer. Accepted & completed jobs live on Hired Jobs."
                    emptyMessage="No open task requests right now. Post a task on the left or manage accepted jobs on Hired Jobs."
                    searchQuery={taskSearchQuery}
                    onSearchQueryChange={setTaskSearchQuery}
                    onMessageWorker={handleOpenInboxWithAssignedWorker}
                    onJobCompleted={(job, details) =>
                      setCompletedJobCelebration({ job, ...details })
                    }
                  />
                </div>
              ) : (
                <section
                  data-testid="live-sample-requests-preview"
                  className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-200 pb-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-base font-bold text-slate-900">
                          Live Sample Service Requests &amp; Worker Bids
                        </h2>
                        <span className="px-2 py-0.5 rounded-md bg-teal-50 border border-teal-200 text-[11px] font-semibold text-teal-800">
                          Interactive Preview
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        See how direct InDrive-style offers, repair photos, and readiness checks
                        work before signing in
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {getSamplePreviewRequests(selectedService)
                      .slice(0, 3)
                      .map((sample: SamplePreviewRequest) => {
                        const sampleImg =
                          sample.serviceType === 'carpenter'
                            ? serviceCarpentryWebp
                            : sample.serviceType === 'cleaner'
                              ? serviceCleaningWebp
                              : servicePlumbingWebp;
                        const tradeName = SERVICE_BY_ID[sample.serviceType]?.nameEn || 'Service';

                        return (
                          <article
                            key={sample.id}
                            className="p-4 rounded-xl border border-slate-200 bg-[#FAFAF9] space-y-3"
                          >
                            <div className="flex items-start gap-3">
                              <img
                                src={sampleImg}
                                alt={`${tradeName} sample issue preview`}
                                width={64}
                                height={64}
                                loading="lazy"
                                decoding="async"
                                className="w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0"
                              />
                              <div className="min-w-0 flex-1 space-y-1">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span className="text-[11px] font-semibold text-teal-800">
                                    {tradeName} · {sample.area}, {sample.city} ·{' '}
                                    {sample.urgencyLabel}
                                  </span>
                                  <span className="font-mono-tabular text-sm font-extrabold text-slate-900">
                                    Offer {formatCurrencyRs(sample.offeredPrice)}
                                  </span>
                                </div>
                                <h3 className="text-sm font-bold text-slate-900">{sample.title}</h3>
                                <p className="text-xs text-slate-600 line-clamp-2">
                                  {sample.description}
                                </p>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700">
                                <Camera className="w-3 h-3 text-teal-700" />
                                {sample.photoHintLabel}
                              </span>
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 font-medium">
                                <ShieldCheck className="w-3 h-3" />
                                Site &amp; Tools Ready
                              </span>
                            </div>

                            <div className="space-y-1.5">
                              {sample.sampleBids.map((bid, bIdx) => (
                                <div
                                  key={`${sample.id}-bid-${bIdx}`}
                                  className="px-3 py-2 rounded-lg bg-white border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs"
                                >
                                  <div className="min-w-0 space-y-0.5">
                                    <div className="flex flex-wrap items-center gap-2">
                                      <span className="font-semibold text-slate-800">
                                        {bid.workerLabel}
                                      </span>
                                      <StarRating
                                        rating={bid.rating}
                                        reviewCount={bid.reviewCount}
                                        size="xs"
                                      />
                                    </div>
                                    <p className="text-[11px] text-slate-500">{bid.note}</p>
                                  </div>
                                  <div className="text-right shrink-0">
                                    <span className="block font-mono-tabular font-bold text-teal-800">
                                      {formatCurrencyRs(bid.pricePkr)}
                                    </span>
                                    <span className="text-[11px] text-slate-500">
                                      ~{bid.etaMinutes} min ETA
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                              <button
                                type="button"
                                onClick={() => {
                                  setPrefillDraft({
                                    serviceType: sample.serviceType,
                                    scopeItems: sample.scopeItems,
                                    description: sample.description,
                                    city: sample.city,
                                    area: sample.area,
                                    urgency: sample.urgency,
                                    offeredPrice: sample.offeredPrice,
                                    siteAccessConfirmed: true,
                                    equipmentReadyConfirmed: true,
                                    readinessNote: sample.readinessNote,
                                  });
                                  setPrefillTick((n) => n + 1);
                                  document
                                    .getElementById('task-creation-form')
                                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                }}
                                className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800 transition-colors"
                              >
                                Try This in Task Builder
                              </button>
                              <button
                                type="button"
                                onClick={() => navigate('/signup', buildPostAuthQuery())}
                                className="text-xs font-semibold text-teal-700 hover:underline"
                              >
                                Sign In to Bid / Post
                              </button>
                            </div>
                          </article>
                        );
                      })}
                  </div>

                  <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[11px] text-slate-500">
                      Street addresses &amp; phone numbers stay private until an offer is accepted.
                    </span>
                    <button
                      type="button"
                      onClick={() => navigate('/signup', buildPostAuthQuery())}
                      className="px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors whitespace-nowrap"
                    >
                      Create Free Account
                    </button>
                  </div>
                </section>
              )}
            </div>
          </div>
          </div>
        )}

        {!user && tab === 'inbox' && (
          <section
            aria-label="Inbox split-pane messages and notifications workspace"
            className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">{t.inboxTitle}</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Messages and Custom Offers on the left · Live job notifications and task details
                  on the right
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigate('/login', buildPostAuthQuery())}
                  className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors"
                >
                  Sign In to Load Inbox
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/signup', buildPostAuthQuery())}
                  className="px-4 py-2 rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-slate-800 text-xs font-semibold transition-colors"
                >
                  Create Free Account
                </button>
              </div>
            </div>

            <div
              data-testid="inbox-split-layout"
              className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]"
            >
              {/* LEFT SIDE: Message List & Direct Chat Workspace */}
              <div
                data-testid="inbox-messages-pane"
                className="lg:col-span-7 xl:col-span-8 order-1 flex flex-col min-w-0 bg-white"
              >
                <div className="px-5 py-3 border-b border-slate-200 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-teal-700 shrink-0" />
                    <h3 className="text-sm font-bold text-slate-900">Messages</h3>
                  </div>
                  <span className="text-[11px] text-slate-500">
                    Chats, voice notes &amp; custom offers
                  </span>
                </div>

                <div className="flex-1 p-6 sm:p-8 flex flex-col items-center justify-center text-center space-y-4 bg-[#FAFAF9]/60">
                  <div className="w-11 h-11 rounded-2xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5 max-w-md">
                    <h4 className="text-base font-bold text-slate-900">
                      Sign in to view your active message list
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Once signed in, your active customer and worker conversations appear on the
                      left so you can share voice clips, repair photos, arrival updates, and
                      Custom Offers in real time.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => navigate('/login', buildPostAuthQuery())}
                      className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors"
                    >
                      Sign In
                    </button>
                    <button
                      type="button"
                      onClick={() => setTab('customer')}
                      className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:border-teal-700 text-slate-700 text-xs font-semibold transition-colors"
                    >
                      Back to Post Task
                    </button>
                  </div>
                </div>
              </div>

              {/* RIGHT SIDE: Notifications & Details Panel */}
              <aside
                data-testid="inbox-notifications-pane"
                aria-label="Notifications and details panel"
                className="lg:col-span-5 xl:col-span-4 order-2 border-t lg:border-t-0 lg:border-l border-slate-200 bg-[#FAFAF9] flex flex-col min-w-0"
              >
                <div className="px-4 py-3 border-b border-slate-200 bg-white flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-teal-700 shrink-0" />
                    <h3 className="text-sm font-bold text-slate-900">Notifications &amp; Details</h3>
                  </div>
                  <span className="text-[11px] font-medium text-slate-500">Sign in required</span>
                </div>

                <div
                  data-testid="inbox-details-panel"
                  className="p-4 border-b border-slate-200 bg-white space-y-2"
                >
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-teal-800">
                    Notification &amp; Job Details
                  </span>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Select any live bid, job request, or offer notification to inspect its Rupee
                    budget, neighborhood, checklist, and jump straight to chat or job tracking.
                  </p>
                </div>

                <div className="p-4 space-y-2.5 text-xs text-slate-600">
                  <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-start gap-2.5">
                    <BellRing className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-slate-900">Real-Time Bid &amp; Offer Alerts</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Track new worker bids, accepted jobs, and arrival PIN updates without
                        leaving Inbox.
                      </p>
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-slate-900">Full Task Context</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Review neighborhood location, agreed Rupee amount, and task checklist side
                        by side with your messages.
                      </p>
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-slate-900">One-Click Open Chat or Job</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Switch straight to the linked message stream or job card from any alert.
                      </p>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </section>
        )}

        {!user && tab !== 'customer' && tab !== 'inbox' && (
          <section
            aria-label="Sign in required for workspace tab"
            className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 max-w-2xl mx-auto text-center space-y-4"
          >
            <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center mx-auto">
              {tab === 'earnings' ? (
                <Wallet className="w-6 h-6" />
              ) : (
                <Briefcase className="w-6 h-6" />
              )}
            </div>
            <div className="space-y-1.5">
              <h2 className="text-xl font-bold text-slate-900">
                {tab === 'earnings'
                  ? 'Sign in to view My Earnings & Weekly Payouts'
                  : 'Sign in to open Worker Mode & Live Requests'}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed max-w-lg mx-auto">
                {tab === 'earnings'
                  ? 'Track your daily and weekly earnings charts, total payouts in Rupees, and pending customer payments in one clean dashboard.'
                  : 'Switch into Worker Mode to browse live neighborhood service requests, send Rupee bids, and chat directly with customers.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('/login', buildPostAuthQuery())}
                className="px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold transition-colors"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => navigate('/signup', buildPostAuthQuery())}
                className="px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-slate-800 text-sm font-semibold transition-colors"
              >
                Create Free Account
              </button>
              <button
                type="button"
                onClick={() => setTab('customer')}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-teal-800 hover:underline"
              >
                Back to Marketplace
              </button>
            </div>
          </section>
        )}

        {tab === 'inbox' && user && (
          <Suspense fallback={<PanelLoadingFallback />}>
            <InboxPanel
              currentUserId={user.uid}
              currentUserName={userAccount?.displayName || user.displayName || 'Kaam Member'}
              userAccount={userAccount}
              emailVerified={user.emailVerified}
              conversations={conversations}
              workers={workers}
              customerJobs={customerJobs}
              assignedWorkerJobs={assignedWorkerJobs}
              workerProfile={workerProfile}
              selectedConversationId={selectedConversationId}
              onSelectConversation={setSelectedConversationId}
              onJobStarted={(jobId, actorRole) => {
                setJustPostedJobId(jobId);
                navigate(
                  '/hired-jobs',
                  `view=${actorRole === 'worker' ? 'worker' : 'client'}&jobId=${encodeURIComponent(jobId)}`
                );
              }}
              onOpenJobFromNotification={(targetTab, jobId) => {
                if (jobId) {
                  const isHiredJob =
                    hiredCustomerJobs.some((j) => j.id === jobId) ||
                    hiredWorkerJobs.some((j) => j.id === jobId);
                  if (isHiredJob) {
                    const targetView = hiredWorkerJobs.some((j) => j.id === jobId)
                      ? 'worker'
                      : 'client';
                    navigate(
                      '/hired-jobs',
                      `view=${targetView}&jobId=${encodeURIComponent(jobId)}`
                    );
                    return;
                  }
                  setFocusedJobId(jobId);
                }
                setTab(targetTab);
              }}
            />
          </Suspense>
        )}

        {tab === 'worker' && user && (
          <Suspense fallback={<PanelLoadingFallback />}>
            <WorkerPortalPanel
              reviews={reviews}
              focusedJobId={focusedJobId}
              searchQuery={taskSearchQuery}
              onSearchQueryChange={setTaskSearchQuery}
              onMessageClient={handleOpenInboxWithClient}
              onOpenHiredJobs={() => navigate('/hired-jobs', 'view=worker')}
              onOpenAssignedJob={(jobId) =>
                navigate('/hired-jobs', `view=worker&jobId=${encodeURIComponent(jobId)}`)
              }
              onJobCompleted={(job, details) => setCompletedJobCelebration({ job, ...details })}
            />
          </Suspense>
        )}

        {tab === 'earnings' && user && (
          <Suspense fallback={<PanelLoadingFallback />}>
            <WorkerMyEarningsTab
              workerProfile={workerProfile}
              currentUserId={user.uid}
              assignedJobs={assignedWorkerJobs}
              onSwitchToWorkerMode={() => setTab('worker')}
            />
          </Suspense>
        )}

        {tab === 'profile' && user && (
          <div className="space-y-6">
            {/* User Profile Header + View Switcher */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl font-bold text-slate-900">
                    {userAccount?.displayName || user.displayName || 'Kaam Member'}
                  </h2>
                  {workerProfile && (
                    <VerifiedWorkerBadge worker={workerProfile} size="sm" showNonVerifiedStatus />
                  )}
                </div>
                <p className="text-xs text-slate-600">
                  {user.email}
                  {workerProfile?.workerTitle ? ` · ${workerProfile.workerTitle}` : ''}
                  {userAccount?.phone ? ` · ${userAccount.phone}` : ''}
                  {userAccount?.address ? ` · ${userAccount.address}` : ''}
                </p>
                <p className="text-xs font-semibold text-teal-800">
                  {t.completedWorksTitle}:{' '}
                  {workerProfile
                    ? `${workerSummary.completedJobs.length} completed as worker`
                    : `${customerJobs.filter((j) => j.status === 'completed').length} completed requests`}
                </p>
              </div>

              <div
                role="tablist"
                aria-label="User profile views"
                className="inline-flex p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl gap-1 self-start sm:self-auto"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={profileSubView === 'history'}
                  onClick={() => setProfileSubView('history')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    profileSubView === 'history'
                      ? 'bg-white text-teal-800 border border-slate-200'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <History className="w-3.5 h-3.5" />
                  History &amp; Completed Works
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={profileSubView === 'details'}
                  onClick={() => setProfileSubView('details')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    profileSubView === 'details'
                      ? 'bg-white text-slate-900 border border-slate-200'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <UserIcon className="w-3.5 h-3.5" />
                  Profile Details
                </button>
              </div>
            </div>

            {profileSubView === 'history' ? (
              <Suspense fallback={<PanelLoadingFallback />}>
                <ServiceHistoryPanel
                  customerJobs={customerJobs}
                  assignedWorkerJobs={assignedWorkerJobs}
                  workerProfile={workerProfile}
                  reviews={reviews}
                />
              </Suspense>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
                  <div className="border-b border-slate-200 pb-4">
                    <h3 className="text-lg font-bold text-slate-900">
                      Private Account &amp; Contact Profile
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Only you can read this record. Your phone and address are only shared on jobs
                      you accept or post.
                    </p>
                  </div>

                  <form onSubmit={handleSaveAccount} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="acc-name" className="block text-sm font-medium text-slate-700">
                          Full Name
                        </label>
                        <input
                          id="acc-name"
                          value={profileName}
                          onChange={(e) => setProfileName(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="acc-email" className="block text-sm font-medium text-slate-700">
                          Email Address
                        </label>
                        <input
                          id="acc-email"
                          type="email"
                          readOnly
                          value={user.email || ''}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF9] text-slate-600 border border-slate-200 rounded-xl"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="acc-phone" className="block text-sm font-medium text-slate-700">
                          Phone Number
                        </label>
                        <input
                          id="acc-phone"
                          value={profilePhone}
                          onChange={(e) => setProfilePhone(e.target.value)}
                          placeholder="0300-1234567"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="acc-area" className="block text-sm font-medium text-slate-700">
                          Neighborhood / Area
                        </label>
                        <input
                          id="acc-area"
                          value={profileArea}
                          onChange={(e) => setProfileArea(e.target.value)}
                          placeholder="e.g. Gulberg III, Lahore"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="acc-address" className="block text-sm font-medium text-slate-700">
                        Full Street / Home / Shop Address
                      </label>
                      <input
                        id="acc-address"
                        maxLength={200}
                        value={profileAddress}
                        onChange={(e) => setProfileAddress(e.target.value)}
                        placeholder="e.g. House 18, Street 4, Block C, Gulberg III"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="acc-type" className="block text-sm font-medium text-slate-700">
                        Primary Role
                      </label>
                      <select
                        id="acc-type"
                        value={profileAccountType}
                        onChange={(e) => setProfileAccountType(e.target.value as AccountType)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                      >
                        <option value="customer">Customer (Hire Workers)</option>
                        <option value="worker">Worker (Offer Services)</option>
                        <option value="both">Both Customer &amp; Worker</option>
                      </select>
                    </div>

                    {profileSaved && (
                      <p className="text-xs font-semibold text-teal-700">
                        Profile &amp; contact details saved.
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={savingProfile || !user.emailVerified}
                      className="px-6 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold disabled:opacity-60"
                    >
                      {savingProfile ? 'Saving...' : 'Save Profile Details'}
                    </button>
                  </form>

                  <div className="pt-6 border-t border-slate-200 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">
                          Safety Shield &amp; Saved Places
                        </h4>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {(userAccount?.trustedContacts || []).length}/{MAX_TRUSTED_CONTACTS}{' '}
                          trusted contacts · {(userAccount?.savedPlaces || []).length} saved places
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setProfileSafetyOpen(true)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 border border-rose-200 hover:bg-rose-100 text-xs font-semibold text-rose-800"
                      >
                        <ShieldAlert className="w-3.5 h-3.5" />
                        Manage Safety Shield
                      </button>
                    </div>

                    {(userAccount?.savedPlaces || []).length > 0 && (
                      <div className="space-y-2">
                        <span className="block text-xs font-semibold text-slate-700">
                          Your Saved Places
                        </span>
                        <div className="space-y-1.5">
                          {(userAccount?.savedPlaces || []).map((place) => (
                            <div
                              key={place.id}
                              className="p-2.5 rounded-xl bg-[#FAFAF9] border border-slate-200 flex items-center justify-between gap-3 text-xs"
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <Bookmark className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                                <div className="min-w-0">
                                  <p className="font-semibold text-slate-900 truncate">
                                    {place.label}{' '}
                                    <span className="font-normal text-slate-600">
                                      · {place.area}, {place.city}
                                    </span>
                                  </p>
                                  {place.address && (
                                    <p className="text-[11px] text-slate-500 truncate">
                                      {place.address}
                                    </p>
                                  )}
                                </div>
                              </div>
                              <button
                                type="button"
                                disabled={removingPlaceId === place.id || !user.emailVerified}
                                aria-label={`Remove saved place ${place.label}`}
                                onClick={async () => {
                                  setRemovingPlaceId(place.id);
                                  try {
                                    const next = removeSavedPlace(
                                      userAccount?.savedPlaces || [],
                                      place.id
                                    );
                                    await saveSavedPlaces(next);
                                  } finally {
                                    setRemovingPlaceId(null);
                                  }
                                }}
                                className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-rose-700 hover:border-rose-200 shrink-0"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-6">
                  <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                    <div className="border-b border-slate-200 pb-3">
                      <h3 className="text-lg font-bold text-slate-900">Worker Trade Profile</h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Public title, service categories, completed works &amp; starting rate
                      </p>
                    </div>

                    {workerProfile ? (
                      <div className="space-y-3 text-sm">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <span className="text-xs text-slate-500 block">Worker Title</span>
                            <span className="font-bold text-slate-900">
                              {workerProfile.workerTitle || 'Skilled Worker'}
                            </span>
                          </div>
                          <VerifiedWorkerBadge
                            worker={workerProfile}
                            size="sm"
                            showNonVerifiedStatus
                          />
                        </div>
                        <div>
                          <span className="text-xs text-slate-500 block">Service Area</span>
                          <span className="text-slate-800">
                            {workerProfile.locationName ||
                              `${workerProfile.area}, ${workerProfile.city}`}
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-2.5 text-xs">
                          <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200 space-y-1">
                            <span className="block text-amber-900">Avg. Rating</span>
                            <StarRating
                              rating={myWorkerRating?.averageRating}
                              reviewCount={myWorkerRating?.reviewCount}
                              size="xs"
                              showCount={false}
                              emptyLabel="New"
                            />
                          </div>
                          <div className="p-3 rounded-xl bg-[#FAFAF9] border border-slate-200">
                            <span className="block text-slate-500">{t.completedWorksTitle}</span>
                            <span className="text-base font-bold font-mono-tabular text-teal-800 block mt-0.5">
                              {workerSummary.completedJobs.length}
                            </span>
                          </div>
                          <div className="p-3 rounded-xl bg-[#FAFAF9] border border-slate-200">
                            <span className="block text-slate-500">Availability</span>
                            <span
                              className={
                                workerProfile.isAvailable
                                  ? 'text-teal-700 font-semibold block mt-0.5'
                                  : 'text-slate-600 font-semibold block mt-0.5'
                              }
                            >
                              {workerProfile.isAvailable ? 'Online' : 'Offline'}
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setTab('worker')}
                          className="w-full py-2.5 px-4 rounded-xl bg-[#FAFAF9] border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800"
                        >
                          Manage Worker Profile &amp; Open Jobs
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Want to offer plumbing, carpentry, cleaning, ironing, or custom services? Set
                          up your public worker title, service area, and starting price.
                        </p>
                        <button
                          type="button"
                          onClick={() => setTab('worker')}
                          className="w-full py-2.5 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold"
                        >
                          Create Worker Profile
                        </button>
                      </div>
                    )}
                  </div>

                  {workerProfile && (
                    <div className="bg-white border border-slate-200 rounded-2xl p-6">
                      <Suspense fallback={<PanelLoadingFallback />}>
                        <WorkerReviewsPanel workerId={workerProfile.uid} reviews={reviews} compact />
                      </Suspense>
                    </div>
                  )}

                  {(workerProfile || userAccount?.accountType !== 'customer') && (
                    <Suspense fallback={null}>
                      <WorkerVerificationPanel compact />
                    </Suspense>
                  )}

                  <Suspense fallback={null}>
                    <CnicKycPanel />
                  </Suspense>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {completedJobCelebration && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="job-completion-celebration-title"
          data-testid="job-completion-celebration"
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
              <h2
                id="job-completion-celebration-title"
                className="text-xl font-bold text-slate-900 text-balance"
              >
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
                      job={{
                        ...completedJobCelebration.job,
                        status: 'completed',
                      }}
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
                className="px-4 py-2.5 text-xs font-semibold text-teal-900 bg-teal-50 border border-teal-200 hover:bg-teal-100 rounded-xl transition-colors"
              >
                View Receipt
              </button>
              <button
                type="button"
                onClick={() => setCompletedJobCelebration(null)}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors"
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

      {profileSafetyOpen && (
        <Suspense fallback={null}>
          <SafetyShieldModal open onClose={() => setProfileSafetyOpen(false)} />
        </Suspense>
      )}
    </div>
  );
}

