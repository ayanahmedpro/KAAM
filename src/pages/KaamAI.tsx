import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  MapPin,
  MessageSquare,
  Sparkles,
  User as UserIcon,
  Wrench,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { KaamAiAssistant } from '../components/KaamAiAssistant';
import type { AppRoute } from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { NEIGHBORHOOD_ANCHORS } from '../data/locations';
import { CORE_SERVICES } from '../data/services';
import {
  subscribeMarketplaceWorkers,
  subscribeOpenJobs,
  subscribePublicReviews,
} from '../services/firestoreService';
import type { JobReview, ServiceJob, ServiceTradeId, WorkerProfile } from '../types/kaam';
import type { KaamAiMatchedOpenJob, KaamAiSuggestedForYouPick } from '../utils/kaamAi';
import { formatCurrencyRs } from '../utils/kaamLogic';

const CITY_OPTIONS = Array.from(new Set(NEIGHBORHOOD_ANCHORS.map((anchor) => anchor.city)));

interface KaamAIProps {
  initialCity?: string;
  initialArea?: string;
  navigate: (route: AppRoute, query?: string) => void;
}

const AI_SUPPORTED_TRADES: ServiceTradeId[] = [
  'plumber',
  'electrician',
  'carpenter',
  'cleaner',
  'ac_repair',
];

export function KaamAI({
  initialCity = 'Lahore',
  initialArea = '',
  navigate,
}: KaamAIProps) {
  const { user, userAccount, authReady, workerProfile, workerOpenJobs, workerAssignedJobs } =
    useAuth();
  const { language } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const completedWorkerJobs = useMemo(
    () => (workerAssignedJobs || []).filter((job) => job.status === 'completed'),
    [workerAssignedJobs]
  );

  const [city, setCity] = useState(initialCity || 'Lahore');
  const [area, setArea] = useState(initialArea || '');
  const [workers, setWorkers] = useState<WorkerProfile[]>([]);
  const [reviews, setReviews] = useState<JobReview[]>([]);
  const [openJobs, setOpenJobs] = useState<ServiceJob[]>([]);
  const [loadingDirectory, setLoadingDirectory] = useState(false);

  useEffect(() => {
    if (initialCity) setCity(initialCity);
  }, [initialCity]);

  useEffect(() => {
    if (initialArea) setArea(initialArea);
  }, [initialArea]);

  useEffect(() => {
    if (!authReady) return;
    let active = true;
    setLoadingDirectory(true);

    const unsubWorkers = subscribeMarketplaceWorkers(
      (rows) => {
        if (!active) return;
        setWorkers(rows);
        setLoadingDirectory(false);
      },
      () => {
        if (!active) return;
        setLoadingDirectory(false);
      }
    );
    const unsubReviews = subscribePublicReviews(
      (rows) => {
        if (!active) return;
        setReviews(rows);
      },
      () => {
        // Non-fatal fallback: keep empty reviews array if query fails
      }
    );

    return () => {
      active = false;
      unsubWorkers();
      unsubReviews();
    };
  }, [authReady]);

  useEffect(() => {
    if (!authReady || !user) {
      setOpenJobs([]);
      return;
    }
    let active = true;
    const unsubOpenJobs = subscribeOpenJobs(
      (rows) => {
        if (!active) return;
        setOpenJobs(rows);
      },
      () => {
        if (!active) return;
        setOpenJobs([]);
      }
    );
    return () => {
      active = false;
      unsubOpenJobs();
    };
  }, [authReady, user]);

  const effectiveOpenJobs = useMemo(
    () => (openJobs.length > 0 ? openJobs : workerOpenJobs),
    [openJobs, workerOpenJobs]
  );

  const openJobsInCityCount = useMemo(() => {
    const normalizedCity = city.trim().toLowerCase();
    return effectiveOpenJobs.filter(
      (job) =>
        job.status === 'open' &&
        job.customerId !== user?.uid &&
        (!normalizedCity || job.city.trim().toLowerCase() === normalizedCity)
    ).length;
  }, [effectiveOpenJobs, city, user?.uid]);

  const tradeCoverage = useMemo(() => {
    const normalizedCity = city.trim().toLowerCase();
    return AI_SUPPORTED_TRADES.map((tradeId) => {
      const def = CORE_SERVICES.find((s) => s.id === tradeId);
      const matching = workers.filter(
        (w) =>
          w.isAvailable !== false &&
          (w.primaryTrade === tradeId ||
            (Array.isArray(w.trades) && w.trades.includes(tradeId))) &&
          (!normalizedCity || w.city.trim().toLowerCase() === normalizedCity)
      );
      return {
        id: tradeId,
        nameEn: def?.nameEn || tradeId,
        nameUr: def?.nameUr || '',
        typicalRangeLabel: def?.typicalRangeLabel || 'Rs. 1,000 – 4,000',
        activeCount: matching.length,
      };
    });
  }, [workers, city]);

  const totalCityWorkers = useMemo(
    () => tradeCoverage.reduce((sum, row) => sum + row.activeCount, 0),
    [tradeCoverage]
  );

  const buildMarketplaceQuery = (extra?: string) => {
    const params = new URLSearchParams();
    if (city.trim()) params.set('city', city.trim());
    if (area.trim()) params.set('area', area.trim());
    if (extra) {
      const extraParams = new URLSearchParams(extra);
      extraParams.forEach((v, k) => params.set(k, v));
    }
    return params.toString();
  };

  const renderSuggestedJobCards = (picks: KaamAiSuggestedForYouPick[]) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
      {picks.map((pick) => (
        <article
          key={pick.job.id}
          data-testid={`kaam-ai-suggested-job-${pick.job.id}`}
          className="bg-white border border-teal-200 hover:border-teal-700 rounded-xl p-3.5 flex flex-col justify-between gap-3 transition-colors"
        >
          <div className="space-y-2">
            <div className="flex items-start justify-between gap-2.5">
              <div className="min-w-0 space-y-0.5">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-teal-800">
                  <Sparkles className="w-3 h-3 shrink-0" />
                  {pick.similarPastJobTitle
                    ? `Similar to: ${pick.similarPastJobTitle}`
                    : 'Based on Completed Work'}
                </span>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                  {pick.job.title}
                </h4>
                <p className="text-[11px] font-medium text-slate-600">{pick.job.tradeLabelEn}</p>
              </div>
              <div className="text-right shrink-0">
                <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                  Price Offer
                </span>
                <span className="text-xs sm:text-sm font-extrabold font-mono tabular-nums text-teal-800">
                  {formatCurrencyRs(pick.job.offeredPrice)}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3 h-3 text-teal-700 shrink-0" />
                {pick.job.area}, {pick.job.city}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3 h-3 text-slate-500 shrink-0" />
                {pick.job.urgency === 'now' ? 'Urgent Now' : pick.job.scheduledFor}
              </span>
            </div>

            <p className="text-[11px] font-medium text-teal-900 bg-teal-50/75 border border-teal-200/70 rounded-lg px-2.5 py-1.5 leading-snug">
              {pick.reason}
            </p>
          </div>

          <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
            <span className="text-[11px] text-slate-500 truncate">{pick.job.customerName}</span>
            <button
              type="button"
              data-testid={`kaam-ai-suggested-view-details-${pick.job.id}`}
              onClick={() =>
                navigate(
                  '/app',
                  buildMarketplaceQuery(`tab=worker&jobId=${encodeURIComponent(pick.job.id)}`)
                )
              }
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 min-h-[34px] rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
            >
              <span>View Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </article>
      ))}
    </div>
  );

  const renderWorkerJobCards = (
    jobs: KaamAiMatchedOpenJob[],
    options?: {
      messageId: string;
      emptyMeta?: { otherCityCount: number } | null;
      suggestedJobs?: KaamAiSuggestedForYouPick[];
    }
  ) => {
    const suggestedList = Array.isArray(options?.suggestedJobs) ? options.suggestedJobs : [];
    const suggestedIds = new Set(suggestedList.map((s) => s.job.id));
    const remainingJobs = jobs.filter((job) => !suggestedIds.has(job.id));

    return (
      <div className="w-full max-w-[96%] space-y-3">
        {suggestedList.length > 0 && (
          <div
            data-testid="kaam-ai-chat-suggested-for-you"
            className="rounded-2xl border border-teal-200 bg-teal-50/45 p-3.5 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-teal-800 shrink-0" />
                <h3 className="text-xs font-bold text-slate-900">
                  Suggested for You ({suggestedList.length})
                </h3>
              </div>
              <span className="text-[11px] font-medium text-teal-900">
                Matched to your past completed work
              </span>
            </div>
            {renderSuggestedJobCards(suggestedList)}
          </div>
        )}

        {remainingJobs.length > 0 && (
          <div
            data-testid="kaam-ai-worker-jobs"
            className="rounded-2xl border border-amber-200 bg-amber-50/45 p-3.5 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-amber-800 shrink-0" />
                <h3 className="text-xs font-bold text-slate-900">
                  {suggestedList.length > 0
                    ? `More Matching Jobs (${remainingJobs.length})`
                    : `Worker Discovery Results (${remainingJobs.length})`}
                </h3>
              </div>
              <span className="text-[11px] font-medium text-amber-900">
                Open in Worker Mode to inspect details &amp; place a bid
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {remainingJobs.map((job) => (
                <article
                  key={job.id}
                  data-testid={`kaam-ai-worker-job-${job.id}`}
                  className="bg-white border border-slate-200 hover:border-teal-700/50 rounded-xl p-3.5 flex flex-col justify-between gap-3 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="min-w-0 space-y-0.5">
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                          {job.title}
                        </h4>
                        <p className="text-[11px] font-medium text-slate-600">
                          {job.tradeLabelEn}
                          {job.isDirectToMe ? ' · Direct Request' : ''}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                          Price Offer
                        </span>
                        <span className="text-xs sm:text-sm font-extrabold font-mono tabular-nums text-teal-800">
                          {formatCurrencyRs(job.offeredPrice)}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-teal-700 shrink-0" />
                        {job.area}, {job.city}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-500 shrink-0" />
                        {job.urgency === 'now' ? 'Urgent Now' : job.scheduledFor}
                      </span>
                    </div>

                    {Array.isArray(job.skillMatchReasons) && job.skillMatchReasons.length > 0 ? (
                      <p className="text-[11px] font-medium text-teal-900 bg-teal-50/70 border border-teal-200/70 rounded-lg px-2.5 py-1.5 leading-snug">
                        {job.skillMatchReasons[0]}
                      </p>
                    ) : (
                      job.description && (
                        <p className="text-[11px] text-slate-600 line-clamp-2 leading-snug">
                          {job.description}
                        </p>
                      )
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                    <span className="text-[11px] text-slate-500 truncate">{job.customerName}</span>
                    <button
                      type="button"
                      data-testid={`kaam-ai-view-details-${job.id}`}
                      onClick={() =>
                        navigate(
                          '/app',
                          buildMarketplaceQuery(`tab=worker&jobId=${encodeURIComponent(job.id)}`)
                        )
                      }
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 min-h-[34px] rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-[calc(100vh-10rem)] kaam-page-canvas py-8 px-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page Header Toolbar */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Kaam AI <span className="font-urdu text-teal-700 ml-1">کام اے آئی</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">
              {language === 'ur'
                ? 'اردو، رومن اردو یا انگریزی میں کام بک کریں یا کاریگر کی حیثیت سے اپنے شعبے کے دستیاب کام تلاش کریں۔'
                : 'Book household repairs with fair PKR estimates, or tell Kaam AI what work you perform as a worker to see matching open jobs.'}
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
            <label className="inline-flex items-center gap-2 px-3 py-2 min-h-[40px] rounded-xl bg-[#FAFAF9] border border-slate-200 text-xs font-semibold text-slate-700">
              <MapPin className="w-3.5 h-3.5 text-teal-700 shrink-0" />
              <span className="sr-only">City</span>
              <select
                aria-label="Select city for Kaam AI"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="bg-transparent text-slate-900 font-semibold focus:outline-none cursor-pointer"
              >
                {CITY_OPTIONS.map((cityName) => (
                  <option key={cityName} value={cityName}>
                    {cityName}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              onClick={() => navigate('/app', buildMarketplaceQuery())}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[40px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
            >
              <span>Open Marketplace</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Main Chat + Context Workspace */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          <div className="lg:col-span-8">
            <KaamAiAssistant
              city={city}
              area={area || userAccount?.defaultArea || ''}
              workers={workers}
              reviews={reviews}
              openJobs={effectiveOpenJobs}
              completedJobs={completedWorkerJobs}
              workerProfile={workerProfile}
              submitButtonLabel="Ask AI"
              isDedicatedPage
              onRequireLogin={() => navigate('/login', 'redirect=/ai')}
              onRequireSignup={() => navigate('/signup', 'redirect=/ai')}
              onJobCreated={() => {
                // Job creation feedback & outcome card handled directly in KaamAiAssistant
              }}
              onFocusJob={(jobId) =>
                navigate('/app', buildMarketplaceQuery(`jobId=${encodeURIComponent(jobId)}`))
              }
              onFocusWorkerJob={(jobId) =>
                navigate(
                  '/app',
                  buildMarketplaceQuery(`tab=worker&jobId=${encodeURIComponent(jobId)}`)
                )
              }
              renderWorkerJobCards={(jobs, options) => renderWorkerJobCards(jobs, options)}
              renderSuggestedJobCards={(picks) => renderSuggestedJobCards(picks)}
            />
          </div>

          <aside className="lg:col-span-4 space-y-5">
            {/* Real Directory Availability */}
            <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-sm font-bold text-slate-900">
                  Live Trades in {city}
                </h2>
                <span className="text-xs font-semibold text-teal-800 font-mono-tabular">
                  {loadingDirectory
                    ? '...'
                    : user && openJobsInCityCount > 0
                      ? `${totalCityWorkers} active · ${openJobsInCityCount} open jobs`
                      : `${totalCityWorkers} active`}
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {tradeCoverage.map((row) => (
                  <div
                    key={row.id}
                    className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-slate-900">
                        {row.nameEn}{' '}
                        <span className="font-urdu text-teal-800 font-normal ml-1">
                          {row.nameUr}
                        </span>
                      </p>
                      <p className="text-[11px] text-slate-500 font-mono-tabular mt-0.5">
                        {row.typicalRangeLabel}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-slate-700 font-mono-tabular shrink-0">
                      {loadingDirectory
                        ? '—'
                        : `${row.activeCount} worker${row.activeCount === 1 ? '' : 's'}`}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* How It Works */}
            <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
              <h2 className="text-sm font-bold text-slate-900">How Kaam AI Works</h2>
              <ol className="space-y-2.5 text-xs text-slate-600 leading-relaxed">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-800">Book a service:</strong> Describe your issue
                    in English, Roman Urdu, or Urdu for a fair PKR range and instant worker dispatch.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-800">Find worker jobs:</strong> Tell Kaam AI what
                    work you perform (e.g., &ldquo;I am looking for plumbing work&rdquo;) to list
                    matching posted tasks.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-800">Act in one tap:</strong> Confirm to post your
                    request or open any matched job directly in Worker Mode to send a bid.
                  </span>
                </li>
              </ol>
            </section>

            {/* Direct Workspace Shortcuts */}
            <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2.5">
              <h2 className="text-sm font-bold text-slate-900">Marketplace Shortcuts</h2>
              <div className="grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => navigate('/app', buildMarketplaceQuery('post=1'))}
                  className="w-full inline-flex items-center justify-between px-3.5 py-2.5 min-h-[42px] rounded-xl bg-[#FAFAF9] hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-800 transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Wrench className="w-3.5 h-3.5 text-teal-700" />
                    Post Task Manually
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/app', buildMarketplaceQuery('tab=inbox'))}
                  className="w-full inline-flex items-center justify-between px-3.5 py-2.5 min-h-[42px] rounded-xl bg-[#FAFAF9] hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-800 transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageSquare className="w-3.5 h-3.5 text-teal-700" />
                    Inbox &amp; Custom Offers
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/app', buildMarketplaceQuery('tab=worker'))}
                  className="w-full inline-flex items-center justify-between px-3.5 py-2.5 min-h-[42px] rounded-xl bg-[#FAFAF9] hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-800 transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Briefcase className="w-3.5 h-3.5 text-amber-700" />
                    Worker Mode
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </button>
                {user && (
                  <button
                    type="button"
                    onClick={() => navigate('/hired-jobs')}
                    className="w-full inline-flex items-center justify-between px-3.5 py-2.5 min-h-[42px] rounded-xl bg-[#FAFAF9] hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-800 transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-700" />
                      Hired &amp; Active Jobs
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                )}
                {user && (
                  <button
                    type="button"
                    onClick={() => navigate('/app', buildMarketplaceQuery('tab=profile'))}
                    className="w-full inline-flex items-center justify-between px-3.5 py-2.5 min-h-[42px] rounded-xl bg-[#FAFAF9] hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-800 transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <UserIcon className="w-3.5 h-3.5 text-slate-700" />
                      Profile &amp; History
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                )}
              </div>
            </section>
          </aside>
        </motion.div>
      </div>
    </div>
  );
}

export default KaamAI;
