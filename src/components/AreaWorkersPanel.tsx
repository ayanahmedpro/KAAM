import {
  BadgeCheck,
  ChevronDown,
  ChevronUp,
  Heart,
  Map as MapIcon,
  MapPin,
  MessageSquare,
  RotateCcw,
  SlidersHorizontal,
  UserCheck,
} from 'lucide-react';
import { lazy, Suspense, useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { SERVICE_BY_ID, SERVICE_CATALOG } from '../data/services';
import type { JobReview, ServiceJob, ServiceTradeId, WorkerProfile } from '../types/kaam';
import {
  computeNearbyMapPins,
  computeWorkerCompletionSummary,
  computeWorkerStats,
  filterMarketplaceWorkers,
  formatCurrencyRs,
  formatReviewDateLabel,
  getWorkerRecentReviews,
  isWorkerVerifiedBadge,
  resolveLocationCoordinates,
  type WorkerAvailabilityFilter,
  type WorkerMinRatingFilter,
  type WorkerPriceRangePreset,
  type WorkerSortOption,
} from '../utils/kaamLogic';
import { StarRating } from './StarRating';
import { VerifiedWorkerBadge } from './VerifiedWorkerBadge';

const LiveTrackingMap = lazy(() =>
  import('./LiveTrackingMap').then((m) => ({ default: m.LiveTrackingMap }))
);
const WorkerProfileModal = lazy(() =>
  import('./WorkerProfileModal').then((m) => ({ default: m.WorkerProfileModal }))
);

interface AreaWorkersPanelProps {
  isAuthenticated: boolean;
  selectedService: ServiceTradeId;
  city: string;
  area: string;
  workers: WorkerProfile[];
  reviews: JobReview[];
  customerJobs?: ServiceJob[];
  activeTrackedJob?: ServiceJob | null;
  loading: boolean;
  preferredWorkerId: string;
  onSelectPreferredWorker: (worker: WorkerProfile) => void;
  onSelectLocation?: (location: { city?: string; area: string; lat?: number; lng?: number }) => void;
  onMessageWorker?: (worker: WorkerProfile) => void;
  onPromptSignIn: () => void;
  onSwitchToWorkerSetup: () => void;
}

export function AreaWorkersPanel({
  isAuthenticated,
  selectedService,
  city,
  area,
  workers,
  reviews,
  customerJobs = [],
  activeTrackedJob,
  loading,
  preferredWorkerId,
  onSelectPreferredWorker,
  onSelectLocation,
  onMessageWorker,
  onPromptSignIn,
  onSwitchToWorkerSetup,
}: AreaWorkersPanelProps) {
  const { user, userAccount, toggleFavoriteWorkerById } = useAuth();
  const [categoryFilter, setCategoryFilter] = useState<ServiceTradeId | 'all'>(selectedService);
  const [availabilityFilter, setAvailabilityFilter] = useState<WorkerAvailabilityFilter>('all');
  const [priceRange, setPriceRange] = useState<WorkerPriceRangePreset>('all');
  const [minRating, setMinRating] = useState<WorkerMinRatingFilter>(0);
  const [onlyMatchingArea, setOnlyMatchingArea] = useState(true);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<WorkerSortOption>('match');
  const [showMap, setShowMap] = useState(true);
  const [activePinWorkerId, setActivePinWorkerId] = useState<string | null>(null);
  const [inspectWorker, setInspectWorker] = useState<WorkerProfile | null>(null);
  const [togglingFavoriteId, setTogglingFavoriteId] = useState<string | null>(null);
  const [expandedReviewsIds, setExpandedReviewsIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setCategoryFilter(selectedService);
  }, [selectedService]);

  const activeServiceDef = categoryFilter === 'all' ? null : SERVICE_BY_ID[categoryFilter];
  const headingLabel = activeServiceDef
    ? `Nearby ${activeServiceDef.nameEn}s (${activeServiceDef.nameUr})`
    : 'Skilled Workers Directory';
  const favoriteIds = userAccount?.favoriteWorkerIds || [];

  const handleToggleFavorite = async (workerId: string) => {
    if (!user?.emailVerified) return;
    setTogglingFavoriteId(workerId);
    try {
      await toggleFavoriteWorkerById(workerId);
    } finally {
      setTogglingFavoriteId(null);
    }
  };

  const toggleInlineReviews = (workerId: string) => {
    setExpandedReviewsIds((prev) => ({ ...prev, [workerId]: !prev[workerId] }));
  };

  const hasExtraFilters =
    categoryFilter !== 'all' ||
    availabilityFilter !== 'all' ||
    priceRange !== 'all' ||
    minRating > 0 ||
    verifiedOnly ||
    !onlyMatchingArea;

  const handleResetFilters = () => {
    setCategoryFilter('all');
    setAvailabilityFilter('all');
    setPriceRange('all');
    setMinRating(0);
    setVerifiedOnly(false);
    setOnlyMatchingArea(false);
    setSortBy('match');
  };

  const customerCoords = resolveLocationCoordinates({
    city: city || 'Lahore',
    area: area || 'Gulberg III',
  });

  const rankedWorkers = filterMarketplaceWorkers(workers, {
    serviceCategory: categoryFilter,
    cityFilter: city,
    areaFilter: area,
    onlyMatchingArea,
    availability: availabilityFilter,
    priceRange,
    minRating,
    verifiedOnly,
    sortBy,
    reviews,
  });
  const mapPins = computeNearbyMapPins(rankedWorkers, customerCoords);

  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">{headingLabel}</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Live Google Map, verified profiles, star ratings &amp; neighborhood availability
            {area ? ` around ${area}` : city ? ` in ${city}` : ''}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowMap((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
              showMap
                ? 'bg-teal-50 text-teal-800 border-teal-200'
                : 'bg-[#FAFAF9] text-slate-600 border-slate-200 hover:text-slate-900'
            }`}
          >
            <MapIcon className="w-3.5 h-3.5 shrink-0" />
            {showMap ? 'Hide Map' : 'Live Map'}
          </button>

          <div className="inline-flex p-1 bg-[#FAFAF9] border border-slate-200 rounded-lg gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setOnlyMatchingArea(true)}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                onlyMatchingArea
                  ? 'bg-white text-slate-900 border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Nearby Area
            </button>
            <button
              type="button"
              onClick={() => setOnlyMatchingArea(false)}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                !onlyMatchingArea
                  ? 'bg-white text-slate-900 border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Areas
            </button>
          </div>
        </div>
      </div>

      {/* Category, Availability, Price Range, Min Rating & Verification Filter Bar */}
      <div
        data-testid="marketplace-worker-filters"
        className="p-3.5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-3"
      >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800">
              <SlidersHorizontal className="w-3.5 h-3.5 text-teal-700 shrink-0" />
              Filter Workers
            </span>
            <div className="flex items-center gap-3 text-xs">
              <span className="font-mono-tabular text-slate-600 font-semibold">
                {rankedWorkers.length} {rankedWorkers.length === 1 ? 'worker' : 'workers'} shown
              </span>
              {hasExtraFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1 text-teal-700 font-semibold hover:underline whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset Filters
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <label className="block space-y-1">
              <span className="block text-[11px] font-semibold text-slate-600">Trade Category</span>
              <select
                aria-label="Filter by trade category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value as ServiceTradeId | 'all')}
                className="w-full px-2.5 py-1.5 text-xs font-medium bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-teal-700"
              >
                <option value="all">All Trades</option>
                {SERVICE_CATALOG.map((srv) => (
                  <option key={srv.id} value={srv.id}>
                    {srv.nameEn} ({srv.nameUr})
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1">
              <span className="block text-[11px] font-semibold text-slate-600">Price Range</span>
              <select
                aria-label="Filter by price range"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value as WorkerPriceRangePreset)}
                className="w-full px-2.5 py-1.5 text-xs font-medium bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-teal-700"
              >
                <option value="all">Any Base Rate</option>
                <option value="budget">Budget (Up to Rs. 1,500)</option>
                <option value="standard">Standard (Rs. 1,500 – 3,000)</option>
                <option value="premium">Specialist (Above Rs. 3,000)</option>
              </select>
            </label>

            <label className="block space-y-1">
              <span className="block text-[11px] font-semibold text-slate-600">Minimum Rating</span>
              <select
                aria-label="Filter by minimum rating"
                value={String(minRating)}
                onChange={(e) => setMinRating(Number(e.target.value) as WorkerMinRatingFilter)}
                className="w-full px-2.5 py-1.5 text-xs font-medium bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-teal-700"
              >
                <option value="0">Any Rating</option>
                <option value="4">4.0★ &amp; Above</option>
                <option value="4.5">4.5★ &amp; Above</option>
              </select>
            </label>

            <label className="block space-y-1">
              <span className="block text-[11px] font-semibold text-slate-600">Sort By</span>
              <select
                aria-label="Sort workers by"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as WorkerSortOption)}
                className="w-full px-2.5 py-1.5 text-xs font-medium bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-teal-700"
              >
                <option value="match">Best Area Match</option>
                <option value="rating">Highest Rated</option>
                <option value="reviews">Most Reviewed</option>
                <option value="rate">Lowest Base Rate</option>
              </select>
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="inline-flex flex-wrap items-center gap-1.5" role="group" aria-label="Availability filter">
              <span className="text-[11px] font-semibold text-slate-600 mr-0.5">Availability:</span>
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'available', label: 'Available Now' },
                  { id: 'busy', label: 'Busy' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={availabilityFilter === opt.id}
                  onClick={() => setAvailabilityFilter(opt.id)}
                  className={`px-2.5 py-1 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    availabilityFilter === opt.id
                      ? 'bg-teal-700 text-white border-teal-700'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              aria-pressed={verifiedOnly}
              onClick={() => setVerifiedOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                verifiedOnly
                  ? 'bg-emerald-700 text-white border-emerald-700'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-600'
              }`}
            >
              <BadgeCheck className="w-3.5 h-3.5 shrink-0" />
              Verified Only
            </button>
          </div>
        </div>

      {/* Live Google Map + Location Names + Real-Time Route Tracking */}
      {showMap && (
        <Suspense
          fallback={
            <div className="h-[340px] rounded-2xl bg-slate-100 border border-slate-200 animate-pulse" />
          }
        >
          <LiveTrackingMap
            isAuthenticated={isAuthenticated}
            city={city}
            area={area}
            customerCoords={customerCoords}
            mapPins={mapPins}
            reviews={reviews}
            activeTrackedJob={activeTrackedJob}
            allWorkers={workers}
            preferredWorkerId={preferredWorkerId}
            activePinWorkerId={activePinWorkerId}
            onSelectPinWorker={(id) => setActivePinWorkerId(id)}
            onSelectLocation={onSelectLocation}
            onRequestWorker={onSelectPreferredWorker}
            onViewProfile={(w) => setInspectWorker(w)}
            onMessageWorker={onMessageWorker}
          />
        </Suspense>
      )}

      {!isAuthenticated && (
        <div className="px-3.5 py-2.5 rounded-xl bg-teal-50/70 border border-teal-200 flex flex-wrap items-center justify-between gap-2 text-xs text-teal-950">
          <span>
            Exploring live registered workers and verified customer ratings in real time. Sign in
            only when publishing a request or messaging directly.
          </span>
          <button
            type="button"
            onClick={onPromptSignIn}
            className="font-semibold text-teal-800 hover:underline whitespace-nowrap shrink-0"
          >
            Sign In / Create Account
          </button>
        </div>
      )}

      {loading ? (
        <div className="space-y-3">
          <div className="h-20 rounded-xl bg-slate-100 animate-pulse" />
          <div className="h-20 rounded-xl bg-slate-100 animate-pulse" />
        </div>
      ) : rankedWorkers.length === 0 ? (
        <div className="py-4 text-center space-y-3">
          <MapPin className="w-6 h-6 text-slate-400 mx-auto" />
          <div className="space-y-1">
            <p className="text-sm font-semibold text-slate-900">
              {workers.length === 0
                ? 'No registered workers in live Firestore yet'
                : `No matching ${verifiedOnly ? 'verified ' : ''}${
                    activeServiceDef ? activeServiceDef.nameEn.toLowerCase() : 'skilled worker'
                  } profiles${onlyMatchingArea && (area || city) ? ` in ${area || city}` : ''}`}
            </p>
            <p className="text-xs text-slate-600 max-w-md mx-auto">
              {workers.length === 0
                ? 'You can still build your task, attach repair photos, preview sample requests below, or register as a skilled worker.'
                : 'Try widening your area, resetting your filters, or post your work request so nearby workers can send offers directly.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {workers.length > 0 && hasExtraFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-3.5 py-2 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg hover:bg-teal-100"
              >
                Show All Workers
              </button>
            )}
            <button
              type="button"
              onClick={onSwitchToWorkerSetup}
              className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-[#FAFAF9] border border-slate-300 rounded-lg hover:bg-white"
            >
              Register as a Worker
            </button>
          </div>
        </div>
      ) : (
        <div className="divide-y divide-slate-200">
          {rankedWorkers.map((worker) => {
            const stats = computeWorkerStats(worker.uid, reviews);
            const completionSummary = computeWorkerCompletionSummary({
              completedJobsCount: worker.completedJobsCount,
              cancelledJobsCount: worker.cancelledJobsCount,
            });
            const recentReviews = getWorkerRecentReviews(worker.uid, reviews);
            const isSelected = preferredWorkerId === worker.uid;
            const latestWithComment = recentReviews.find((r) => Boolean(r.comment));
            const isReviewsExpanded = Boolean(expandedReviewsIds[worker.uid]);

            return (
              <article key={worker.uid} className="py-4 first:pt-0 last:pb-0 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <h3 className="text-sm font-bold text-slate-900">{worker.displayName}</h3>
                      <VerifiedWorkerBadge worker={worker} size="sm" />
                      {worker.workerTitle && (
                        <span className="text-xs font-medium text-teal-800">
                          · {worker.workerTitle}
                        </span>
                      )}
                      <span className="text-xs text-slate-500">
                        · {SERVICE_BY_ID[worker.primaryTrade]?.nameEn} · {worker.experienceYears} yrs
                        exp
                      </span>
                      <span
                        className={`text-xs font-semibold ${
                          worker.isAvailable ? 'text-teal-700' : 'text-slate-500'
                        }`}
                      >
                        · {worker.isAvailable ? 'Available Now' : 'Busy'}
                      </span>
                    </div>

                    {isWorkerVerifiedBadge(worker) && worker.certificationTitle ? (
                      <p className="text-[11px] font-medium text-emerald-800">
                        Credentials Verified: {worker.certificationTitle}
                      </p>
                    ) : null}

                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-slate-600">
                      <span
                        data-testid={`worker-card-rating-${worker.uid}`}
                        className="inline-flex items-center px-2 py-0.5 rounded-lg bg-amber-50/80 border border-amber-200/80"
                      >
                        <StarRating
                          rating={stats.averageRating}
                          reviewCount={stats.reviewCount}
                          size="sm"
                          emptyLabel="New worker"
                          onClick={() => setInspectWorker(worker)}
                        />
                      </span>
                      <span>{worker.locationName || `${worker.area}, ${worker.city}`}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular font-semibold text-slate-800">
                        Base {formatCurrencyRs(worker.baseRate)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular font-medium text-slate-700">
                        {completionSummary.label}
                      </span>
                    </div>

                    {latestWithComment?.comment && !isReviewsExpanded && (
                      <p className="text-xs text-slate-600 italic line-clamp-1">
                        &ldquo;{latestWithComment.comment}&rdquo; — {latestWithComment.customerName}
                      </p>
                    )}

                    {worker.bio && (
                      <p className="text-xs text-slate-500 line-clamp-2">{worker.bio}</p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {user?.emailVerified && user.uid !== worker.uid && (
                      <button
                        type="button"
                        disabled={togglingFavoriteId === worker.uid}
                        aria-pressed={favoriteIds.includes(worker.uid)}
                        aria-label={
                          favoriteIds.includes(worker.uid)
                            ? `Remove ${worker.displayName} from favorites`
                            : `Save ${worker.displayName} to favorites`
                        }
                        onClick={() => void handleToggleFavorite(worker.uid)}
                        className={`p-2 rounded-xl border transition-colors ${
                          favoriteIds.includes(worker.uid)
                            ? 'bg-rose-50 border-rose-200 text-rose-700'
                            : 'bg-[#FAFAF9] border-slate-300 text-slate-500 hover:text-rose-700 hover:border-rose-300'
                        }`}
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            favoriteIds.includes(worker.uid) ? 'fill-rose-600 text-rose-600' : ''
                          }`}
                        />
                      </button>
                    )}

                    <button
                      type="button"
                      aria-expanded={isReviewsExpanded}
                      onClick={() => toggleInlineReviews(worker.uid)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-[#FAFAF9] border border-slate-300 hover:border-teal-700 whitespace-nowrap shrink-0"
                    >
                      <span>Reviews ({stats.reviewCount})</span>
                      {isReviewsExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>

                    {onMessageWorker && (
                      <button
                        type="button"
                        onClick={() => onMessageWorker(worker)}
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 hover:bg-teal-100 whitespace-nowrap shrink-0"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        Message
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setActivePinWorkerId(worker.uid);
                        onSelectPreferredWorker(worker);
                      }}
                      className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        isSelected
                          ? 'bg-teal-700 text-white'
                          : 'bg-teal-700 text-white hover:bg-teal-800'
                      }`}
                    >
                      <UserCheck className="w-3.5 h-3.5" />
                      {isSelected ? 'Selected' : 'Request Worker'}
                    </button>
                  </div>
                </div>

                {/* Inline Expandable Customer Reviews Drawer */}
                {isReviewsExpanded && (
                  <div className="p-3.5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold text-slate-900">
                          Customer Reviews for {worker.displayName}
                        </span>
                        <StarRating
                          rating={stats.averageRating}
                          reviewCount={stats.reviewCount}
                          size="xs"
                          emptyLabel="No reviews yet"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => setInspectWorker(worker)}
                        className="text-xs font-semibold text-teal-700 hover:underline whitespace-nowrap"
                      >
                        Open Full Profile &amp; All Reviews
                      </button>
                    </div>

                    {recentReviews.length === 0 ? (
                      <p className="text-xs text-slate-500">
                        No reviews yet. Verified customer reviews appear here once completed jobs are
                        rated.
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {recentReviews.slice(0, 3).map((review) => (
                          <div
                            key={review.jobId}
                            className="p-3 rounded-lg bg-white border border-slate-200 space-y-1"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                                <span className="font-bold text-slate-900">
                                  {review.customerName}
                                </span>
                                <span className="text-slate-400" aria-hidden="true">
                                  ·
                                </span>
                                <span className="text-slate-600">
                                  {SERVICE_BY_ID[review.serviceType]?.nameEn || 'Service'}
                                </span>
                                <span className="text-slate-400" aria-hidden="true">
                                  ·
                                </span>
                                <span className="text-[11px] text-slate-500">
                                  {formatReviewDateLabel(review.createdAt)}
                                </span>
                              </div>
                              <StarRating rating={review.rating} size="xs" showCount={false} />
                            </div>
                            {review.comment ? (
                              <p className="text-xs text-slate-700 leading-relaxed">
                                {review.comment}
                              </p>
                            ) : (
                              <p className="text-xs text-slate-400 italic">
                                Rated without written comment.
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {inspectWorker && (
        <Suspense fallback={null}>
          <WorkerProfileModal
            worker={inspectWorker}
            reviews={reviews}
            customerJobs={customerJobs}
            isPreferred={preferredWorkerId === inspectWorker.uid}
            onClose={() => setInspectWorker(null)}
            onRequestWorker={(w) => {
              setActivePinWorkerId(w.uid);
              onSelectPreferredWorker(w);
            }}
            onMessageWorker={onMessageWorker}
          />
        </Suspense>
      )}
    </section>
  );
}
