import test from 'node:test';
import assert from 'node:assert/strict';
import {
  adjustOfferPrice,
  areAllFaqItemsExpanded,
  buildConversationId,
  buildFaqPageJsonLd,
  buildJobReceiptHtml,
  buildMarketplaceSearchLabel,
  buildMonthlyEarningsReport,
  buildOfferNotificationKey,
  buildPeriodEarningsReport,
  buildStructuredJobTitle,
  buildTaskSubmissionConfirmation,
  calculateDistanceKm,
  canAcceptInboxCustomOffer,
  canAcceptOffer,
  canChatOnAcceptedJob,
  canRateCompletedJob,
  canViewPrivateWorkerEarnings,
  compareOfferToTarget,
  computeAdminQueueMetrics,
  computeCustomerHistorySummary,
  computeNearbyMapPins,
  computePendingBidNotifications,
  computeRatingDistribution,
  computeWeeklyPerformanceSeries,
  computeWeeklyWorkerEarnings,
  computeWorkerEarningsSummary,
  computeWorkerStats,
  detectNewCustomerPushEvents,
  detectNewWorkerPushEvents,
  dismissLiveToastItem,
  doesJobMatchWorkerArea,
  enqueueLiveToastItems,
  estimateEtaMinutes,
  extractNeighborhoodLabelFromGeocode,
  fallbackResolveAreaQuery,
  filterAndRankWorkers,
  filterMarketplaceWorkers,
  filterContactMessagesForAdmin,
  filterDisputesForAdmin,
  filterFaqItems,
  filterOpenJobsForWorker,
  filterRegistrationsForAdmin,
  filterTasksByKeyword,
  formatChatTimestamp,
  formatCompactRupeeTick,
  formatCurrencyRs,
  formatJobScheduleSummary,
  formatMonthlyEarningsCsv,
  formatPeriodEarningsCsv,
  formatReviewDateLabel,
  formatWorkerAverageRating,
  generateArrivalPin,
  generateReferralCode,
  generateSampleVoiceNoteDataUrl,
  generateSimulatedGpsWaypoints,
  getAreasForCity,
  getAvailableEarningsMonths,
  getCityOptionsWithSummary,
  getConversationJobPartnersForWorker,
  getEffectiveVerificationStatus,
  getFaqCategoryCounts,
  getJobReadinessInfo,
  getJobServiceDisplayName,
  getMatchingJobsForConversation,
  getNextJobStatuses,
  getRatedJobsByCustomerForWorker,
  getRouteSeo,
  getSamplePreviewRequests,
  getStarFillRatios,
  getStatusStepIndex,
  interpolateTrackedWorkerPosition,
  getUnratedCompletedJobsForWorker,
  getWorkerRecentReviews,
  getWorkerVerificationBadgeInfo,
  isTaskActive,
  isValidArrivalPinFormat,
  isValidCnicImageDataUrl,
  isValidTaskPhotoDataUrl,
  isValidTaskPhotoList,
  isValidVoiceDataUrl,
  isVerifiedStaffMember,
  isWorkerVerifiedBadge,
  MAX_SEARCH_HISTORY_ITEMS,
  mergeCustomLocationAnchor,
  normalizeReferralCode,
  parseJobDraftFromStorage,
  partitionUserTasks,
  PAYMENT_METHOD_LABELS,
  pruneExpiredLiveToasts,
  removeMarketplaceSearchHistoryItem,
  resolveLiveToastPresentation,
  resolveLocationCoordinates,
  resolveMarketplaceQuickQuery,
  resolveSimulatedWorkerOrigin,
  ROUTE_SEO_MAP,
  SAMPLE_PREVIEW_REQUESTS,
  searchAndFilterFaqItems,
  serializeJobDraftForStorage,
  toggleAccordionItemId,
  toggleFavoriteWorkerId,
  upsertMarketplaceSearchHistory,
  validateArrivalPinEntry,
  validateArrivalUpdateInput,
  validateCnicModerationDecision,
  validateContactMessageInput,
  validateDisputeSubmission,
  validateJobDraft,
  validateMandatoryAccountFields,
  validateReferralClaimInput,
  validateRepairPhotoMessageInput,
  validateReviewInput,
  validateWorkerBadgeModeration,
  validateWorkerCredentialUpload,
  WORKER_CREDENTIAL_TYPE_LABELS,
  BOOST_PRICE_INCREMENTS,
  computeFairPriceHint,
  buildWorkerQuickBidPresets,
  computeOfferExpiryTimestamp,
  computeOfferRemainingSeconds,
  formatCountdownMmSs,
  sortJobOffers,
  EMERGENCY_HELPLINES,
  MAX_TRUSTED_CONTACTS,
  validateTrustedContactInput,
  upsertTrustedContact,
  removeTrustedContact,
  buildLiveVisitShareSummary,
  SAFETY_CHECKLIST_SECTIONS,
  normalizePhotoVerificationResult,
  formatNeighborhoodLabel,
  partitionHiredJobs,
  MAX_SAVED_PLACES,
  validateSavedPlaceInput,
  upsertSavedPlace,
  removeSavedPlace,
  getQuickReplyChatChips,
  CUSTOMER_CANCELLATION_REASONS,
  WORKER_CANCELLATION_REASONS,
  getCancellationReasonLabel,
  validateCancellationReason,
  computeWorkerCompletionSummary,
  MAX_VOICE_RECORDING_SECONDS,
  MAX_VOICE_DATA_URL_LENGTH,
  encodePcmFloat32ToWavDataUrl,
  resolveHeroNotificationTarget,
  buildHeroJobNotificationItems,
  buildHeroJobsOverview,
  resolveNotificationJobDetails,
  OCCASION_THEME_IDS,
  OCCASION_THEMES,
  OCCASION_THEME_LIST,
  isValidOccasionThemeId,
  normalizeOccasionThemeId,
  sanitizeThemeCustomNote,
  prepareWorkerOfferWritePlan,
} from './kaamLogic';
import { LANDING_FAQ_ITEMS } from '../data/faq';
import type {
  ContactMessage,
  Conversation,
  DisputeReport,
  JobReview,
  MarketplaceSearchEntry,
  ServiceJob,
  UserAccount,
  WorkerNotificationRecord,
  WorkerOffer,
  WorkerProfile,
} from '../types/kaam';

test('adjustOfferPrice clamps between 100 and 1,000,000', () => {
  assert.equal(adjustOfferPrice(1200, 300), 1500);
  assert.equal(adjustOfferPrice(150, -200), 100);
  assert.equal(adjustOfferPrice(999900, 500), 1000000);
});

test('formatCurrencyRs formats whole rupees cleanly', () => {
  assert.equal(formatCurrencyRs(1500), 'Rs. 1,500');
  assert.equal(formatCurrencyRs(0), 'Rs. 0');
});

test('buildStructuredJobTitle summarizes tasks and custom other services cleanly', () => {
  assert.equal(
    buildStructuredJobTitle('carpenter', ['Door lock or handle replacement']),
    'Carpenter: Door lock or handle replacement'
  );
  assert.equal(
    buildStructuredJobTitle('plumber', ['Leaking tap', 'Drain unblocking', 'Motor check']),
    'Plumber: Leaking tap + 2 more'
  );
  assert.equal(
    buildStructuredJobTitle('other', ['Panel wash', 'Battery check'], 'Solar Technician'),
    'Solar Technician: Panel wash + 1 more'
  );
});

test('validateJobDraft catches missing fields including customServiceName and readiness verification', () => {
  const invalid = validateJobDraft({
    serviceType: 'other',
    customServiceName: '',
    scopeItems: [],
    description: '',
    city: 'L',
    area: '',
    offeredPrice: 50,
    address: '',
    phone: '12',
    siteAccessConfirmed: false,
    equipmentReadyConfirmed: false,
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.customServiceName);
  assert.ok(invalid.errors.scopeItems);
  assert.ok(invalid.errors.city);
  assert.ok(invalid.errors.area);
  assert.ok(invalid.errors.offeredPrice);
  assert.ok(invalid.errors.address);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.siteAccessConfirmed);
  assert.ok(invalid.errors.equipmentReadyConfirmed);

  const partial = validateJobDraft({
    serviceType: 'plumber',
    scopeItems: ['Leaking tap'],
    description: 'Kitchen tap',
    city: 'Lahore',
    area: 'Gulberg III',
    offeredPrice: 1200,
    address: 'House 14, Block C',
    phone: '03001234567',
    siteAccessConfirmed: true,
    equipmentReadyConfirmed: false,
  });
  assert.equal(partial.valid, false);
  assert.ok(!partial.errors.siteAccessConfirmed);
  assert.ok(partial.errors.equipmentReadyConfirmed);

  const valid = validateJobDraft({
    serviceType: 'other',
    customServiceName: 'RO Water Filter Tech',
    scopeItems: ['Filter cartridge change'],
    description: 'Kitchen under-sink RO unit.',
    city: 'Lahore',
    area: 'Gulberg III',
    offeredPrice: 1500,
    address: 'House 14, Block C',
    phone: '03001234567',
    siteAccessConfirmed: true,
    equipmentReadyConfirmed: true,
    readinessNote: 'Main water shutoff valve accessible under sink.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('getJobReadinessInfo summarizes verified and unverified/legacy job readiness status', () => {
  const verified = getJobReadinessInfo({
    siteAccessConfirmed: true,
    equipmentReadyConfirmed: true,
    readinessNote: '  Ladder on site; gate pass ready.  ',
  });
  assert.equal(verified.isVerified, true);
  assert.equal(verified.siteAccessConfirmed, true);
  assert.equal(verified.equipmentReadyConfirmed, true);
  assert.match(verified.statusLabel, /Verified/i);
  assert.equal(verified.note, 'Ladder on site; gate pass ready.');

  const legacyUnverified = getJobReadinessInfo({});
  assert.equal(legacyUnverified.isVerified, false);
  assert.equal(legacyUnverified.siteAccessConfirmed, false);
  assert.equal(legacyUnverified.equipmentReadyConfirmed, false);
  assert.match(legacyUnverified.statusLabel, /Not Verified/i);
});

test('compareOfferToTarget distinguishes matching, lower, and higher offers', () => {
  assert.equal(compareOfferToTarget(1500, 1500).tone, 'equal');
  assert.equal(compareOfferToTarget(1300, 1500).tone, 'lower');
  assert.equal(compareOfferToTarget(1800, 1500).tone, 'higher');
});

test('filterAndRankWorkers and computeNearbyMapPins resolve real coordinates & distances', () => {
  const baseWorker: Omit<WorkerProfile, 'uid' | 'displayName' | 'area' | 'city' | 'baseRate'> = {
    workerTitle: 'Senior Carpenter',
    photoUrl: '',
    primaryTrade: 'carpenter',
    trades: ['carpenter'],
    experienceYears: 5,
    bio: '',
    isAvailable: true,
    createdAt: null,
    updatedAt: null,
  };

  const workers: WorkerProfile[] = [
    { ...baseWorker, uid: 'w1', displayName: 'Tariq', city: 'Lahore', area: 'DHA Phase 5', baseRate: 1200 },
    { ...baseWorker, uid: 'w2', displayName: 'Bilal', city: 'Lahore', area: 'Gulberg III', baseRate: 1500 },
    { ...baseWorker, uid: 'w3', displayName: 'Imran', city: 'Karachi', area: 'Clifton', baseRate: 1000 },
    { ...baseWorker, uid: 'w4', displayName: 'Asif', city: 'Lahore', area: 'Gulberg III', baseRate: 1400, isAvailable: false },
  ];

  const ranked = filterAndRankWorkers(workers, 'carpenter', 'Lahore', 'Gulberg', true);
  assert.equal(ranked.length, 2);
  assert.equal(ranked[0].uid, 'w2');
  assert.equal(ranked[1].uid, 'w1');

  const origin = resolveLocationCoordinates({ city: 'Lahore', area: 'Gulberg III' });
  const pins = computeNearbyMapPins(ranked, origin);
  assert.equal(pins.length, 2);
  assert.ok(pins[0].coords.lat > 31 && pins[0].coords.lng > 74);
  assert.ok(pins[0].distanceKm < pins[1].distanceKm);
  assert.ok(pins[0].locationName.includes('Gulberg'));
  assert.equal(pins[0].distanceLabel, 'In your area');
});

test('calculateDistanceKm and estimateEtaMinutes return realistic travel metrics', () => {
  const gulberg = resolveLocationCoordinates({ city: 'Lahore', area: 'Gulberg III' });
  const dha = resolveLocationCoordinates({ city: 'Lahore', area: 'DHA Phase 5' });
  const km = calculateDistanceKm(gulberg, dha);
  assert.ok(km > 4 && km < 12);
  const eta = estimateEtaMinutes(km);
  assert.ok(eta >= 15 && eta <= 50);
});

test('computeWorkerStats & computeRatingDistribution calculate star breakdown', () => {
  assert.deepEqual(computeWorkerStats('w1', []), { reviewCount: 0, averageRating: null });
  const reviews: JobReview[] = [
    {
      jobId: 'j1',
      workerId: 'w1',
      customerId: 'c1',
      customerName: 'Amina',
      serviceType: 'plumber',
      rating: 5,
      comment: 'Fast and clean work',
      isPublic: true,
      createdAt: null,
    },
    {
      jobId: 'j2',
      workerId: 'w1',
      customerId: 'c2',
      customerName: 'Usman',
      serviceType: 'plumber',
      rating: 4,
      comment: 'Good work',
      isPublic: true,
      createdAt: null,
    },
  ];
  assert.deepEqual(computeWorkerStats('w1', reviews), { reviewCount: 2, averageRating: 4.5 });
  const dist = computeRatingDistribution('w1', reviews);
  assert.equal(dist.buckets[0].stars, 5);
  assert.equal(dist.buckets[0].count, 1);
  assert.equal(dist.buckets[0].percent, 50);
  assert.equal(dist.buckets[1].stars, 4);
  assert.equal(dist.buckets[1].count, 1);
});

test('computeWorkerEarningsSummary & computeCustomerHistorySummary aggregate paid and completed jobs', () => {
  const baseJob: ServiceJob = {
    id: 'j1',
    customerId: 'c1',
    customerName: 'Sana',
    serviceType: 'plumber',
    customServiceName: '',
    title: 'Plumber: Tap fix',
    scopeItems: ['Tap fix'],
    description: '',
    city: 'Lahore',
    area: 'Model Town',
    urgency: 'now',
    scheduledFor: '',
    offeredPrice: 1200,
    status: 'completed',
    paymentStatus: 'paid',
    assignedWorkerId: 'w1',
    assignedWorkerName: 'Rashid',
    agreedPrice: 1400,
    preferredWorkerId: '',
    createdAt: null,
    updatedAt: null,
  };

  const jobs: ServiceJob[] = [
    baseJob,
    {
      ...baseJob,
      id: 'j2',
      serviceType: 'other',
      customServiceName: 'Painter',
      status: 'completed',
      paymentStatus: 'unpaid',
      agreedPrice: 2500,
    },
    {
      ...baseJob,
      id: 'j3',
      status: 'in_progress',
      paymentStatus: 'unpaid',
      agreedPrice: 1800,
    },
  ];

  assert.equal(getJobServiceDisplayName(jobs[1]), 'Painter');

  const earnings = computeWorkerEarningsSummary(jobs);
  assert.equal(earnings.totalEarnings, 1400);
  assert.equal(earnings.pendingPaymentTotal, 2500);
  assert.equal(earnings.paidJobsCount, 1);
  assert.equal(earnings.unpaidCompletedCount, 1);
  assert.equal(earnings.activeJobsCount, 1);

  const customerSummary = computeCustomerHistorySummary(jobs);
  assert.equal(customerSummary.totalSpent, 1400);
  assert.equal(customerSummary.completedCount, 2);
  assert.equal(customerSummary.paidCount, 1);
  assert.equal(customerSummary.activeOrOpenCount, 1);
});

test('canViewPrivateWorkerEarnings, getAvailableEarningsMonths, buildMonthlyEarningsReport & formatMonthlyEarningsCsv work strictly for the worker', () => {
  assert.equal(canViewPrivateWorkerEarnings('w1', 'w1'), true);
  assert.equal(canViewPrivateWorkerEarnings('w1', 'other_user'), false);
  assert.equal(canViewPrivateWorkerEarnings('w1', null), false);

  const nov2026 = new Date(2026, 10, 15, 12, 0, 0).getTime();
  const oct2026 = new Date(2026, 9, 20, 10, 0, 0).getTime();

  const baseJob: ServiceJob = {
    id: 'j_nov_1',
    customerId: 'c1',
    customerName: 'Amina, "Block A"',
    serviceType: 'plumber',
    customServiceName: '',
    title: 'Plumber: Sink & Tap Fix',
    scopeItems: ['Sink & Tap Fix'],
    description: '',
    city: 'Lahore',
    area: 'Gulberg III',
    urgency: 'now',
    scheduledFor: '',
    offeredPrice: 1500,
    status: 'completed',
    paymentStatus: 'paid',
    assignedWorkerId: 'w1',
    assignedWorkerName: 'Tariq',
    agreedPrice: 1800,
    preferredWorkerId: '',
    createdAt: nov2026 - 1000,
    updatedAt: nov2026,
  };

  const jobs: ServiceJob[] = [
    baseJob,
    {
      ...baseJob,
      id: 'j_nov_2',
      title: 'Plumber: Heater Valve',
      paymentStatus: 'unpaid',
      agreedPrice: 900,
      updatedAt: nov2026 + 5000,
    },
    {
      ...baseJob,
      id: 'j_oct_1',
      title: 'Plumber: Tank Cleaning',
      paymentStatus: 'paid',
      agreedPrice: 2200,
      updatedAt: oct2026,
    },
  ];

  const months = getAvailableEarningsMonths(jobs, nov2026);
  assert.equal(months[0].key, '2026-11');
  assert.equal(months[0].completedCount, 2);
  assert.equal(months[0].paidAmount, 1800);
  assert.equal(months[1].key, '2026-10');
  assert.equal(months[1].paidAmount, 2200);

  const novReport = buildMonthlyEarningsReport(jobs, '2026-11', nov2026);
  assert.equal(novReport.completedCount, 2);
  assert.equal(novReport.paidCount, 1);
  assert.equal(novReport.unpaidCount, 1);
  assert.equal(novReport.totalPaymentsReceived, 1800);
  assert.equal(novReport.pendingPaymentsAmount, 900);

  // Simulate worker clicking "Completed & Payment Received" on j_nov_2
  const updatedJobs = jobs.map((j) =>
    j.id === 'j_nov_2' ? { ...j, paymentStatus: 'paid' as const } : j
  );
  const updatedSummary = computeWorkerEarningsSummary(updatedJobs);
  const updatedNovReport = buildMonthlyEarningsReport(updatedJobs, '2026-11', nov2026);
  assert.equal(updatedSummary.paidJobsCount, 3);
  assert.equal(updatedSummary.totalEarnings, 4900);
  assert.equal(updatedNovReport.paidCount, 2);
  assert.equal(updatedNovReport.totalPaymentsReceived, 2700);

  const csv = formatMonthlyEarningsCsv(updatedNovReport, {
    displayName: 'Tariq Mahmood',
    workerTitle: 'Senior Plumber',
    city: 'Lahore',
    area: 'Gulberg III',
  });
  assert.match(csv, /Kaam Worker Monthly Earnings Report,November 2026/);
  assert.match(csv, /Total Payments Received \(PKR\): 2700/);
  assert.match(csv, /"Amina, ""Block A"""/);
  assert.match(csv, /j_nov_2/);
});

test('canAcceptOffer, getStatusStepIndex, buildConversationId & canAcceptInboxCustomOffer work accurately', () => {
  const job: ServiceJob = {
    id: 'j1',
    customerId: 'c1',
    customerName: 'Sana',
    serviceType: 'ironer',
    customServiceName: '',
    title: 'Ironing: 15 clothes',
    scopeItems: ['Up to 15 everyday shirts & trousers'],
    description: '',
    city: 'Lahore',
    area: 'Model Town',
    urgency: 'now',
    scheduledFor: '',
    offeredPrice: 700,
    status: 'open',
    paymentStatus: 'unpaid',
    assignedWorkerId: '',
    assignedWorkerName: '',
    agreedPrice: 0,
    preferredWorkerId: '',
    createdAt: null,
    updatedAt: null,
  };
  const offer: WorkerOffer = {
    workerId: 'w1',
    workerName: 'Rashid',
    workerTrade: 'ironer',
    jobId: 'j1',
    customerId: 'c1',
    proposedPrice: 700,
    etaMinutes: 25,
    note: 'On my way',
    status: 'pending',
    createdAt: null,
    updatedAt: null,
  };

  assert.equal(canAcceptOffer(job, offer), true);
  assert.deepEqual(getNextJobStatuses('accepted', 'worker'), ['in_progress', 'completed']);
  assert.deepEqual(getNextJobStatuses('completed', 'customer'), []);
  assert.equal(getStatusStepIndex('open'), 0);
  assert.equal(getStatusStepIndex('accepted'), 1);
  assert.equal(getStatusStepIndex('in_progress'), 2);
  assert.equal(getStatusStepIndex('completed'), 3);
  assert.equal(getStatusStepIndex('cancelled'), -1);

  assert.equal(buildConversationId('c1', 'w1'), 'conv_c1_w1');

  const clientOffer = {
    kind: 'custom_offer' as const,
    offerStatus: 'pending' as const,
    clientId: 'c1',
    workerId: 'w1',
    clientAccepted: true,
    workerAccepted: false,
  };
  assert.equal(canAcceptInboxCustomOffer(clientOffer, 'c1'), false);
  assert.equal(canAcceptInboxCustomOffer(clientOffer, 'w1'), true);

  assert.equal(
    filterOpenJobsForWorker(
      [job],
      {
        uid: 'w1',
        displayName: 'Rashid',
        workerTitle: 'Doorstep Clothes Pressing',
        photoUrl: '',
        primaryTrade: 'ironer',
        trades: ['ironer'],
        city: 'Lahore',
        area: 'Model Town',
        baseRate: 700,
        experienceYears: 4,
        bio: '',
        isAvailable: true,
        createdAt: null,
        updatedAt: null,
      },
      true,
      true
    ).length,
    1
  );
});

test('filterFaqItems filters landing FAQ items accurately across categories', () => {
  const all = filterFaqItems(LANDING_FAQ_ITEMS, 'all');
  assert.equal(all.length, LANDING_FAQ_ITEMS.length);
  const payment = filterFaqItems(LANDING_FAQ_ITEMS, 'payment');
  assert.ok(payment.length >= 2);
  assert.ok(payment.every((item) => item.category === 'payment'));
  const booking = filterFaqItems(LANDING_FAQ_ITEMS, 'booking');
  assert.ok(booking.length >= 2);
  assert.ok(booking.every((item) => item.category === 'booking'));
  const service = filterFaqItems(LANDING_FAQ_ITEMS, 'service');
  assert.ok(service.length >= 2);
  assert.ok(service.every((item) => item.category === 'service'));
});

test('getAreasForCity and getCityOptionsWithSummary return named coverage zones', () => {
  const lahoreAreas = getAreasForCity('lahore');
  assert.ok(lahoreAreas.length >= 5);
  assert.ok(lahoreAreas.some((a) => a.area === 'Gulberg III' && a.locationName === 'Gulberg III, Lahore'));

  const karachiAreas = getAreasForCity('Karachi');
  assert.ok(karachiAreas.length >= 4);
  assert.ok(karachiAreas.every((a) => a.city === 'Karachi'));

  assert.deepEqual(getAreasForCity('UnknownCity'), []);

  const summary = getCityOptionsWithSummary();
  assert.ok(summary.length >= 6);
  const isb = summary.find((s) => s.city === 'Islamabad');
  assert.ok(isb && isb.areas.length >= 4 && isb.center.lat > 33);
});

test('partitionUserTasks splits active and past jobs without duplicates', () => {
  const sampleBase: ServiceJob = {
    id: 'j1',
    customerId: 'u1',
    customerName: 'Ayesha',
    serviceType: 'plumber',
    customServiceName: '',
    title: 'Plumber: Tap fix',
    scopeItems: ['Tap fix'],
    description: '',
    city: 'Lahore',
    area: 'Gulberg III',
    urgency: 'now',
    scheduledFor: '',
    offeredPrice: 1200,
    status: 'open',
    paymentStatus: 'unpaid',
    assignedWorkerId: '',
    assignedWorkerName: '',
    agreedPrice: 0,
    preferredWorkerId: '',
    createdAt: 100,
    updatedAt: null,
  };

  const customerJobs: ServiceJob[] = [
    sampleBase,
    { ...sampleBase, id: 'j2', status: 'completed', createdAt: 200 },
  ];
  const workerJobs: ServiceJob[] = [
    { ...sampleBase, id: 'j2', status: 'completed', createdAt: 200 },
    { ...sampleBase, id: 'j3', status: 'in_progress', createdAt: 300 },
    { ...sampleBase, id: 'j4', status: 'cancelled', createdAt: 50 },
  ];

  const result = partitionUserTasks(customerJobs, workerJobs);
  assert.deepEqual(
    result.activeTasks.map((j) => j.id),
    ['j3', 'j1']
  );
  assert.deepEqual(
    result.pastTasks.map((j) => j.id),
    ['j2', 'j4']
  );
});

test('computePendingBidNotifications tracks unseen pending bids on active open tasks', () => {
  const baseJob: ServiceJob = {
    id: 'j_open_1',
    customerId: 'u1',
    customerName: 'Ayesha',
    serviceType: 'plumber',
    customServiceName: '',
    title: 'Plumber: Tap fix',
    scopeItems: ['Tap fix'],
    description: '',
    city: 'Lahore',
    area: 'Gulberg III',
    urgency: 'now',
    scheduledFor: '',
    offeredPrice: 1200,
    status: 'open',
    paymentStatus: 'unpaid',
    assignedWorkerId: '',
    assignedWorkerName: '',
    agreedPrice: 0,
    preferredWorkerId: '',
    createdAt: 100,
    updatedAt: null,
  };

  const offer1: WorkerOffer = {
    workerId: 'w1',
    workerName: 'Rashid',
    workerTrade: 'plumber',
    jobId: 'j_open_1',
    customerId: 'u1',
    proposedPrice: 1300,
    etaMinutes: 20,
    note: 'Available now',
    status: 'pending',
    createdAt: null,
    updatedAt: null,
  };

  const offerDeclined: WorkerOffer = {
    ...offer1,
    workerId: 'w2',
    workerName: 'Kamran',
    proposedPrice: 1500,
    status: 'declined',
  };

  const jobs: ServiceJob[] = [
    baseJob,
    { ...baseJob, id: 'j_closed', status: 'completed' },
  ];

  const offersByJob = {
    j_open_1: [offer1, offerDeclined],
    j_closed: [{ ...offer1, jobId: 'j_closed' }],
  };

  const unread = computePendingBidNotifications(jobs, offersByJob, []);
  assert.equal(unread.totalPendingBids, 1);
  assert.equal(unread.unseenBidCount, 1);
  assert.deepEqual(unread.jobIdsWithNewBids, ['j_open_1']);

  const seenKey = buildOfferNotificationKey('j_open_1', offer1);
  const afterSeen = computePendingBidNotifications(jobs, offersByJob, [seenKey]);
  assert.equal(afterSeen.totalPendingBids, 1);
  assert.equal(afterSeen.unseenBidCount, 0);
  assert.deepEqual(afterSeen.jobIdsWithNewBids, []);
});

test('mergeCustomLocationAnchor, extractNeighborhoodLabelFromGeocode, and fallbackResolveAreaQuery handle new areas', () => {
  const initial = getAreasForCity('Lahore');
  const resolvedSearch = fallbackResolveAreaQuery('Bagbanpura', 'Lahore');
  assert.equal(resolvedSearch.area, 'Baghbanpura');
  assert.equal(resolvedSearch.city, 'Lahore');
  assert.ok(resolvedSearch.lat > 31.5 && resolvedSearch.lng > 74.3);

  const merged = mergeCustomLocationAnchor(initial, resolvedSearch);
  assert.equal(merged.added, true);
  assert.equal(merged.anchors[0].area, 'Baghbanpura');

  const duplicate = mergeCustomLocationAnchor(merged.anchors, resolvedSearch);
  assert.equal(duplicate.added, false);
  assert.equal(duplicate.anchors.length, merged.anchors.length);

  const extracted = extractNeighborhoodLabelFromGeocode(
    {
      formatted_address: 'Lake City, Raiwind Road, Lahore, Punjab, Pakistan',
      address_components: [
        { long_name: 'Lake City', types: ['neighborhood', 'political'] },
        { long_name: 'Lahore', types: ['locality', 'political'] },
      ],
    },
    'Lahore'
  );
  assert.equal(extracted.area, 'Lake City');
  assert.equal(extracted.city, 'Lahore');
  assert.equal(extracted.locationName, 'Lake City, Lahore');
});

test('canChatOnAcceptedJob, canRateCompletedJob, validateReviewInput, and formatWorkerAverageRating enforce rules', () => {
  const openJob = {
    id: 'j_open',
    status: 'open' as const,
    customerId: 'c1',
    assignedWorkerId: '',
  };
  const acceptedJob = {
    id: 'j_acc',
    status: 'accepted' as const,
    customerId: 'c1',
    assignedWorkerId: 'w1',
  };
  const completedJob = {
    id: 'j_done',
    status: 'completed' as const,
    customerId: 'c1',
    assignedWorkerId: 'w1',
  };

  assert.equal(canChatOnAcceptedJob(openJob, 'c1'), false);
  assert.equal(canChatOnAcceptedJob(acceptedJob, 'c1'), true);
  assert.equal(canChatOnAcceptedJob(acceptedJob, 'w1'), true);
  assert.equal(canChatOnAcceptedJob(acceptedJob, 'stranger'), false);
  assert.equal(canChatOnAcceptedJob(completedJob, 'c1'), true);

  assert.equal(canRateCompletedJob(acceptedJob, [], 'c1'), false);
  assert.equal(canRateCompletedJob(completedJob, [], 'w1'), false);
  assert.equal(canRateCompletedJob(completedJob, [], 'c1'), true);
  assert.equal(canRateCompletedJob(completedJob, [{ jobId: 'j_done' }], 'c1'), false);

  assert.equal(validateReviewInput(0, 'bad').valid, false);
  assert.equal(validateReviewInput(6, 'bad').valid, false);
  assert.equal(validateReviewInput(5, 'x'.repeat(305)).valid, false);
  const validRev = validateReviewInput(5, '  Punctual and neat job!  ');
  assert.equal(validRev.valid, true);
  assert.equal(validRev.normalizedRating, 5);
  assert.equal(validRev.sanitizedComment, 'Punctual and neat job!');

  assert.deepEqual(formatWorkerAverageRating('w_none', []), {
    averageRating: null,
    reviewCount: 0,
    displayRating: 'New',
    summaryLabel: 'No ratings yet',
  });

  const sampleReviews: JobReview[] = [
    {
      jobId: 'r1',
      workerId: 'w1',
      customerId: 'c1',
      customerName: 'Ali',
      serviceType: 'plumber',
      rating: 5,
      comment: 'Great',
      isPublic: true,
      createdAt: null,
    },
    {
      jobId: 'r2',
      workerId: 'w1',
      customerId: 'c2',
      customerName: 'Zara',
      serviceType: 'plumber',
      rating: 4,
      comment: 'Good',
      isPublic: true,
      createdAt: null,
    },
  ];
  assert.deepEqual(formatWorkerAverageRating('w1', sampleReviews), {
    averageRating: 4.5,
    reviewCount: 2,
    displayRating: '4.5',
    summaryLabel: '4.5 (2 reviews)',
  });
  assert.equal(
    formatWorkerAverageRating('w1', [sampleReviews[0]]).summaryLabel,
    '5.0 (1 review)'
  );
  assert.equal(formatChatTimestamp(null), 'Just now');
});

test('filterTasksByKeyword matches description, scope requirements, and active status', () => {
  const sampleBase: ServiceJob = {
    id: 'j1',
    customerId: 'c1',
    customerName: 'Amina',
    serviceType: 'plumber',
    customServiceName: '',
    title: 'Plumber: Kitchen leak',
    scopeItems: ['Replace kitchen sink tap', 'Clear drain trap'],
    description: 'Water dripping steadily under the stainless sink.',
    city: 'Lahore',
    area: 'Gulberg III',
    urgency: 'now',
    scheduledFor: '',
    offeredPrice: 1500,
    status: 'open',
    paymentStatus: 'unpaid',
    assignedWorkerId: '',
    assignedWorkerName: '',
    agreedPrice: 0,
    preferredWorkerId: '',
    createdAt: null,
    updatedAt: null,
  };

  const jobs: ServiceJob[] = [
    sampleBase,
    {
      ...sampleBase,
      id: 'j2',
      serviceType: 'ac_repair',
      title: 'AC & Appliance: Split cooling service',
      scopeItems: ['Indoor coil wash', 'Refill R32 refrigerant gas'],
      description: 'Bedroom inverter AC blowing warm air.',
      status: 'in_progress',
      area: 'DHA Phase 5',
    },
    {
      ...sampleBase,
      id: 'j3',
      serviceType: 'plumber',
      title: 'Plumber: Old sink valve',
      scopeItems: ['Change brass valve'],
      description: 'Fixed kitchen tap last week.',
      status: 'completed',
    },
  ];

  assert.equal(isTaskActive(jobs[0]), true);
  assert.equal(isTaskActive(jobs[1]), true);
  assert.equal(isTaskActive(jobs[2]), false);

  const sinkActive = filterTasksByKeyword(jobs, 'sink', { activeOnly: true });
  assert.deepEqual(
    sinkActive.map((j) => j.id),
    ['j1']
  );

  const refrigerantMatch = filterTasksByKeyword(jobs, 'refrigerant inverter', { activeOnly: true });
  assert.deepEqual(
    refrigerantMatch.map((j) => j.id),
    ['j2']
  );

  const allSink = filterTasksByKeyword(jobs, 'kitchen tap');
  assert.deepEqual(
    allSink.map((j) => j.id),
    ['j1', 'j3']
  );
});

test('buildFaqPageJsonLd generates valid Schema.org FAQPage structured data', () => {
  const schemaEn = buildFaqPageJsonLd(LANDING_FAQ_ITEMS, 'en');
  assert.equal(schemaEn['@context'], 'https://schema.org');
  assert.equal(schemaEn['@type'], 'FAQPage');
  assert.equal(schemaEn.mainEntity.length, LANDING_FAQ_ITEMS.length);
  assert.equal(schemaEn.mainEntity[0]['@type'], 'Question');
  assert.equal(schemaEn.mainEntity[0].name, LANDING_FAQ_ITEMS[0].questionEn);
  assert.equal(schemaEn.mainEntity[0].acceptedAnswer['@type'], 'Answer');
  assert.equal(schemaEn.mainEntity[0].acceptedAnswer.text, LANDING_FAQ_ITEMS[0].answerEn);

  const schemaUr = buildFaqPageJsonLd(LANDING_FAQ_ITEMS, 'ur');
  assert.equal(schemaUr.mainEntity[0].name, LANDING_FAQ_ITEMS[0].questionUr);
});

test('validateMandatoryAccountFields enforces name, phone, email, CNIC front & back', () => {
  const sampleValidImage = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/';

  assert.equal(isValidCnicImageDataUrl(sampleValidImage), true);
  assert.equal(isValidCnicImageDataUrl('https://example.com/cnic.jpg'), false);
  assert.equal(isValidCnicImageDataUrl('data:image/jpeg;base64,short'), false);

  const missingAll = validateMandatoryAccountFields({
    displayName: '',
    phone: '123',
    email: 'invalid-email',
    password: '123',
    requireEmailAndPassword: true,
    cnicFrontDataUrl: '',
    cnicBackDataUrl: '',
    acceptedPolicies: false,
  });
  assert.equal(missingAll.valid, false);
  assert.ok(missingAll.fieldErrors.displayName);
  assert.ok(missingAll.fieldErrors.phone);
  assert.ok(missingAll.fieldErrors.email);
  assert.ok(missingAll.fieldErrors.password);
  assert.ok(missingAll.fieldErrors.cnicFront);
  assert.ok(missingAll.fieldErrors.cnicBack);
  assert.ok(missingAll.fieldErrors.acceptedPolicies);

  const missingCnic = validateMandatoryAccountFields({
    displayName: 'Bilal Ahmed',
    phone: '0300-1234567',
    email: 'bilal@example.com',
    password: 'password123',
    requireEmailAndPassword: true,
    cnicFrontDataUrl: '',
    cnicBackDataUrl: sampleValidImage,
    acceptedPolicies: true,
  });
  assert.equal(missingCnic.valid, false);
  assert.match(missingCnic.error || '', /CNIC Front/i);

  const missingPhone = validateMandatoryAccountFields({
    displayName: 'Bilal Ahmed',
    phone: '123',
    email: 'bilal@example.com',
    requireEmailAndPassword: false,
    cnicFrontDataUrl: sampleValidImage,
    cnicBackDataUrl: sampleValidImage,
    acceptedPolicies: true,
  });
  assert.equal(missingPhone.valid, false);
  assert.match(missingPhone.error || '', /phone/i);

  const validSignup = validateMandatoryAccountFields({
    displayName: 'Bilal Ahmed',
    phone: '0300-1234567',
    email: 'bilal@example.com',
    password: 'password123',
    requireEmailAndPassword: true,
    cnicFrontDataUrl: sampleValidImage,
    cnicBackDataUrl: sampleValidImage,
    acceptedPolicies: true,
  });
  assert.equal(validSignup.valid, true);
  assert.deepEqual(validSignup.fieldErrors, {});
});

test('detectNewWorkerPushEvents triggers on matching open jobs, direct requests, accepted bids, and new inbox offers', () => {
  const worker: Pick<WorkerProfile, 'uid' | 'trades' | 'isAvailable'> = {
    uid: 'worker_1',
    trades: ['plumber', 'electrician'],
    isAvailable: true,
  };

  const baseJob: ServiceJob = {
    id: 'job_100',
    customerId: 'cust_1',
    customerName: 'Ayesha',
    serviceType: 'plumber',
    customServiceName: '',
    title: 'Kitchen Pipe Leak',
    scopeItems: ['Fix pipe leak'],
    description: 'Urgent',
    city: 'Lahore',
    area: 'Gulberg III',
    urgency: 'now',
    scheduledFor: '',
    offeredPrice: 2200,
    status: 'open',
    paymentStatus: 'unpaid',
    assignedWorkerId: '',
    assignedWorkerName: '',
    agreedPrice: 0,
    preferredWorkerId: '',
    createdAt: null,
    updatedAt: null,
  };

  const newOpenJobs: ServiceJob[] = [
    baseJob,
    {
      ...baseJob,
      id: 'job_101',
      serviceType: 'carpenter',
      preferredWorkerId: 'worker_1',
      title: 'Direct Door Lock Request',
    },
    {
      ...baseJob,
      id: 'job_102',
      serviceType: 'painter',
      preferredWorkerId: '',
      title: 'Unmatched Painter Job',
    },
    {
      ...baseJob,
      id: 'job_known',
      title: 'Already Seen Job',
    },
  ];

  const assignedJobs: ServiceJob[] = [
    {
      ...baseJob,
      id: 'job_accepted_1',
      status: 'accepted',
      assignedWorkerId: 'worker_1',
      agreedPrice: 2400,
      title: 'Bathroom Tap Fit',
    },
  ];

  const conversations: Conversation[] = [
    {
      id: 'cust_2__worker_1',
      clientId: 'cust_2',
      clientName: 'Usman',
      workerId: 'worker_1',
      workerName: 'Tariq',
      workerTitle: 'Plumber',
      participantIds: ['cust_2', 'worker_1'],
      lastMessageText: 'Custom Offer: Sink Trap Replacement · Rs. 1,800',
      lastSenderId: 'cust_2',
      lastMessageAt: { toMillis: () => 5000 },
      createdAt: null,
      updatedAt: null,
    },
  ];

  const events = detectNewWorkerPushEvents({
    currentUserId: 'worker_1',
    workerProfile: worker,
    openJobs: newOpenJobs,
    assignedJobs,
    conversations,
    knownOpenJobIds: new Set(['job_known']),
    knownAssignedJobIds: new Set(),
    knownConversationActivity: new Map([['cust_2__worker_1', 2000]]),
  });

  assert.equal(events.length, 4);
  assert.deepEqual(
    events.map((e) => e.kind),
    ['new_job_match', 'direct_job_request', 'bid_accepted', 'inbox_offer']
  );
  assert.equal(events[0].jobId, 'job_100');
  assert.equal(events[1].jobId, 'job_101');
  assert.equal(events[2].jobId, 'job_accepted_1');
  assert.equal(events[3].conversationId, 'cust_2__worker_1');
});

test('isVerifiedStaffMember enforces verified email and active staff roster', () => {
  assert.equal(
    isVerifiedStaffMember({ email: 'ayanahmadpro75@gmail.com', emailVerified: true, staffRecord: null }),
    true
  );
  assert.equal(
    isVerifiedStaffMember({ email: 'ayanahmadpro75@gmail.com', emailVerified: false, staffRecord: null }),
    false
  );
  assert.equal(
    isVerifiedStaffMember({ email: 'staff@kaam.pk', emailVerified: true, staffRecord: { active: true } }),
    true
  );
  assert.equal(
    isVerifiedStaffMember({ email: 'staff@kaam.pk', emailVerified: true, staffRecord: { active: false } }),
    false
  );
  assert.equal(
    isVerifiedStaffMember({ email: 'random@example.com', emailVerified: true, staffRecord: null }),
    false
  );
});

test('computeAdminQueueMetrics, filterRegistrationsForAdmin & validateCnicModerationDecision work cleanly', () => {
  const users: UserAccount[] = [
    {
      uid: 'u_1',
      displayName: 'Bilal Khan',
      email: 'bilal@example.com',
      phone: '03001112223',
      defaultArea: 'Gulberg III, Lahore',
      address: '',
      accountType: 'worker',
      cnicSubmitted: true,
      verificationStatus: 'pending',
      acceptedTermsAt: null,
      createdAt: { toMillis: () => 2000 },
      updatedAt: null,
    },
    {
      uid: 'u_2',
      displayName: 'Ayesha Malik',
      email: 'ayesha@example.com',
      phone: '03219998887',
      defaultArea: 'DHA Phase 5, Lahore',
      address: '',
      accountType: 'customer',
      cnicSubmitted: true,
      verificationStatus: 'approved',
      acceptedTermsAt: null,
      createdAt: { toMillis: () => 1000 },
      updatedAt: null,
    },
    {
      uid: 'u_3',
      displayName: 'Zain Tariq',
      email: 'zain@example.com',
      phone: '03335554443',
      defaultArea: 'Clifton, Karachi',
      address: '',
      accountType: 'both',
      cnicSubmitted: true,
      verificationStatus: 'rejected',
      acceptedTermsAt: null,
      createdAt: { toMillis: () => 3000 },
      updatedAt: null,
    },
  ];

  const disputes: DisputeReport[] = [
    {
      id: 'd_1',
      jobId: 'job_1',
      jobTitle: 'Split AC Gas Refill',
      reporterId: 'u_2',
      reporterName: 'Ayesha Malik',
      reporterRole: 'customer',
      reportedUserId: 'u_1',
      reportedUserName: 'Bilal Khan',
      category: 'pricing_dispute',
      description: 'Worker requested extra charges beyond agreed scope.',
      status: 'open',
      resolutionNote: '',
      resolvedBy: '',
      createdAt: { toMillis: () => 4000 },
      updatedAt: null,
    },
    {
      id: 'd_2',
      jobId: 'job_2',
      jobTitle: 'Kitchen Sink Tap',
      reporterId: 'u_1',
      reporterName: 'Bilal Khan',
      reporterRole: 'worker',
      reportedUserId: 'u_2',
      reportedUserName: 'Ayesha Malik',
      category: 'no_show',
      description: 'Customer was unavailable at scheduled arrival window.',
      status: 'resolved',
      resolutionNote: 'Rescheduled and closed cleanly.',
      resolvedBy: 'ayanahmadpro75@gmail.com',
      createdAt: { toMillis: () => 2500 },
      updatedAt: null,
    },
  ];

  assert.equal(getEffectiveVerificationStatus(users[0]), 'pending');
  const metrics = computeAdminQueueMetrics(users, disputes);
  assert.equal(metrics.totalUsers, 3);
  assert.equal(metrics.pendingRegistrations, 1);
  assert.equal(metrics.approvedRegistrations, 1);
  assert.equal(metrics.rejectedRegistrations, 1);
  assert.equal(metrics.openDisputes, 1);
  assert.equal(metrics.resolvedDisputes, 1);

  assert.equal(filterRegistrationsForAdmin(users, 'pending', '').length, 1);
  assert.equal(filterRegistrationsForAdmin(users, 'all', 'karachi')[0]?.uid, 'u_3');

  assert.equal(validateCnicModerationDecision('rejected', 'blur').valid, false);
  assert.equal(
    validateCnicModerationDecision('rejected', 'CNIC back photo is blurred and unreadable.').valid,
    true
  );
  assert.equal(validateCnicModerationDecision('approved', '').valid, true);

  assert.equal(
    validateDisputeSubmission({ jobTitle: 'Tap fix', category: 'no_show', description: 'short' }).valid,
    false
  );
  assert.equal(
    validateDisputeSubmission({
      jobTitle: 'Tap fix',
      category: 'no_show',
      description: 'Worker did not arrive within the 2 hour window.',
    }).valid,
    true
  );
  assert.equal(filterDisputesForAdmin(disputes, 'active', '').length, 1);
  assert.equal(filterDisputesForAdmin(disputes, 'all', 'pricing')[0]?.id, 'd_1');
});

test('upsertMarketplaceSearchHistory deduplicates, caps, resolves queries, and removes entries cleanly', () => {
  const qPlumber = resolveMarketplaceQuickQuery('Plumber');
  assert.equal(qPlumber?.serviceType, 'plumber');

  const qLake = resolveMarketplaceQuickQuery('Lake City');
  assert.equal(qLake?.area, 'Lake City');
  assert.equal(qLake?.city, 'Lahore');

  const qKeyword = resolveMarketplaceQuickQuery('geyser thermostat leak');
  assert.equal(qKeyword?.keyword, 'geyser thermostat leak');

  let history: MarketplaceSearchEntry[] = [];
  history = upsertMarketplaceSearchHistory(history, {
    serviceType: 'plumber',
    city: 'Lahore',
    area: 'Gulberg III',
    savedAt: 100,
  });
  assert.equal(history.length, 1);
  assert.equal(buildMarketplaceSearchLabel(history[0]), 'Plumber · Gulberg III, Lahore');

  // Re-adding identical search moves it to top without duplicating
  history = upsertMarketplaceSearchHistory(history, {
    serviceType: 'electrician',
    city: 'Karachi',
    area: 'Clifton',
    savedAt: 200,
  });
  history = upsertMarketplaceSearchHistory(history, {
    serviceType: 'plumber',
    city: 'Lahore',
    area: 'Gulberg III',
    savedAt: 300,
  });
  assert.equal(history.length, 2);
  assert.equal(history[0].serviceType, 'plumber');
  assert.equal(history[0].savedAt, 300);

  // Verify cap enforcement
  for (let i = 0; i < 12; i += 1) {
    history = upsertMarketplaceSearchHistory(history, {
      keyword: `query_${i}`,
      savedAt: 400 + i,
    });
  }
  assert.equal(history.length, MAX_SEARCH_HISTORY_ITEMS);

  const removedId = history[0].id;
  const afterRemove = removeMarketplaceSearchHistoryItem(history, removedId);
  assert.equal(afterRemove.length, MAX_SEARCH_HISTORY_ITEMS - 1);
  assert.equal(afterRemove.some((item) => item.id === removedId), false);
});

test('validateContactMessageInput and filterContactMessagesForAdmin enforce schema and admin filtering', () => {
  const invalid = validateContactMessageInput({
    senderName: 'A',
    senderEmail: 'bad-email',
    senderPhone: '12',
    category: 'complaint',
    subject: 'Hi',
    message: 'Short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.fieldErrors.senderName);
  assert.ok(invalid.fieldErrors.senderEmail);
  assert.ok(invalid.fieldErrors.senderPhone);
  assert.ok(invalid.fieldErrors.subject);
  assert.ok(invalid.fieldErrors.message);

  const valid = validateContactMessageInput({
    senderName: '  Hamza Raza  ',
    senderEmail: ' hamza@example.com ',
    senderPhone: '0300-4455667',
    category: 'complaint',
    subject: '  Late worker arrival  ',
    message: '  The electrician arrived 2 hours late without calling ahead.  ',
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.sanitized.senderName, 'Hamza Raza');
  assert.equal(valid.sanitized.senderEmail, 'hamza@example.com');

  const messages: ContactMessage[] = [
    {
      id: 'msg_1',
      senderUid: '',
      senderName: 'Hamza Raza',
      senderEmail: 'hamza@example.com',
      senderPhone: '0300-4455667',
      category: 'complaint',
      subject: 'Late arrival complaint',
      message: 'Electrician arrived very late without notice.',
      status: 'new',
      adminNote: '',
      handledBy: '',
      createdAt: { toMillis: () => 5000 },
      updatedAt: null,
    },
    {
      id: 'msg_2',
      senderUid: 'u_5',
      senderName: 'Sana Iqbal',
      senderEmail: 'sana@example.com',
      senderPhone: '',
      category: 'feedback',
      subject: 'Great plumber experience',
      message: 'Very polite and fast pipe repair in Model Town.',
      status: 'resolved',
      adminNote: 'Thanked customer.',
      handledBy: 'ayanahmadpro75@gmail.com',
      createdAt: { toMillis: () => 3000 },
      updatedAt: null,
    },
  ];

  assert.equal(filterContactMessagesForAdmin(messages, 'active', '').length, 1);
  assert.equal(filterContactMessagesForAdmin(messages, 'resolved', '').length, 1);
  assert.equal(filterContactMessagesForAdmin(messages, 'all', 'electrician')[0]?.id, 'msg_1');
});

test('ROUTE_SEO_MAP covers all 15 routes with unique 30-60 char titles and 120-160 char descriptions', () => {
  const routes = Object.keys(ROUTE_SEO_MAP);
  assert.equal(routes.length, 15);
  const seenTitles = new Set<string>();
  for (const route of routes) {
    const seo = getRouteSeo(route);
    assert.ok(
      seo.title.length >= 30 && seo.title.length <= 60,
      `Title length ${seo.title.length} out of 30-60 range for ${route}: "${seo.title}"`
    );
    assert.ok(
      seo.description.length >= 120 && seo.description.length <= 160,
      `Description length ${seo.description.length} out of 120-160 range for ${route}: "${seo.description}"`
    );
    assert.equal(seenTitles.has(seo.title), false, `Duplicate SEO title for ${route}`);
    seenTitles.add(seo.title);
  }
  assert.equal(getRouteSeo('/unknown').title, ROUTE_SEO_MAP['/'].title);
});

test('task photos, voice notes, scheduling labels, arrival PIN, favorites, referrals, and receipt HTML work accurately', () => {
  const validPhoto = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/';
  assert.equal(isValidTaskPhotoDataUrl(validPhoto), true);
  assert.equal(isValidTaskPhotoList([validPhoto, validPhoto]), true);
  assert.equal(isValidTaskPhotoList([validPhoto, validPhoto, validPhoto]), false);

  const validVoice = 'data:audio/webm;codecs=opus;base64,GkXfo59ChoEBQveBAULygQRC84EIQoKEd2VibUKHgQRChYECGFOAZw==';
  assert.equal(isValidVoiceDataUrl(validVoice), true);
  assert.equal(isValidVoiceDataUrl('https://evil.com/audio.mp3'), false);

  assert.equal(
    formatJobScheduleSummary({
      urgency: 'scheduled',
      scheduledFor: '2026-12-01',
      timeWindow: 'evening',
      recurrence: 'weekly',
    }),
    '2026-12-01 · Evening (4 PM – 8 PM) · Repeat Weekly'
  );

  const pin = generateArrivalPin();
  assert.equal(isValidArrivalPinFormat(pin), true);
  assert.equal(validateArrivalPinEntry('4829', '4829').valid, true);
  assert.equal(validateArrivalPinEntry('123', '4829').valid, false);
  assert.equal(validateArrivalPinEntry('9999', '4829').valid, false);

  let favs = toggleFavoriteWorkerId([], 'w_1');
  favs = toggleFavoriteWorkerId(favs, 'w_2');
  assert.deepEqual(favs, ['w_2', 'w_1']);
  favs = toggleFavoriteWorkerId(favs, 'w_1');
  assert.deepEqual(favs, ['w_2']);

  assert.equal(normalizeReferralCode(' kaam-ay12 '), 'KAAMAY12');
  const generatedCode = generateReferralCode('uid_987654', 'Bilal');
  assert.ok(generatedCode.startsWith('KAAMBILA') && generatedCode.length <= 12);
  assert.equal(
    validateReferralClaimInput({
      code: generatedCode,
      claimantUid: 'u1',
      referrerUid: 'u1',
    }).valid,
    false
  );
  assert.equal(
    validateReferralClaimInput({
      code: generatedCode,
      claimantUid: 'u2',
      referrerUid: 'u1',
    }).valid,
    true
  );

  const receiptHtml = buildJobReceiptHtml({
    id: 'job_rcpt_1',
    customerId: 'c1',
    customerName: 'Amina <Guest>',
    serviceType: 'electrician',
    customServiceName: '',
    title: 'Electrician: Fan & UPS Check',
    scopeItems: ['Inspect inverter', 'Replace ceiling fan capacitor'],
    description: '',
    city: 'Lahore',
    area: 'Gulberg III',
    urgency: 'today',
    scheduledFor: '',
    timeWindow: 'afternoon',
    recurrence: 'once',
    offeredPrice: 1200,
    status: 'completed',
    paymentStatus: 'paid',
    paymentMethod: 'jazzcash',
    paymentReference: 'JC-99218',
    assignedWorkerId: 'w1',
    assignedWorkerName: 'Tariq Mahmood',
    agreedPrice: 1500,
    preferredWorkerId: '',
    createdAt: 1700000000000,
    updatedAt: 1700001000000,
  });
  assert.match(receiptHtml, /Kaam Digital Receipt/);
  assert.match(receiptHtml, /Amina &lt;Guest&gt;/);
  assert.match(receiptHtml, /JazzCash/);
  assert.match(receiptHtml, /JC-99218/);
  assert.match(receiptHtml, /Rs\. 1,500/);
  assert.equal(PAYMENT_METHOD_LABELS.easypaisa, 'Easypaisa');
});

test('getUnratedCompletedJobsForWorker and getRatedJobsByCustomerForWorker isolate eligible completed jobs', () => {
  const jobs: ServiceJob[] = [
    {
      id: 'j_comp_unrated',
      customerId: 'cust_1',
      customerName: 'Zara',
      serviceType: 'plumber',
      customServiceName: '',
      title: 'Fix Kitchen Mixer',
      scopeItems: ['Replace mixer'],
      description: '',
      city: 'Lahore',
      area: 'Gulberg III',
      urgency: 'now',
      scheduledFor: '',
      offeredPrice: 1500,
      status: 'completed',
      paymentStatus: 'paid',
      assignedWorkerId: 'w_1',
      assignedWorkerName: 'Tariq',
      agreedPrice: 1500,
      preferredWorkerId: '',
      createdAt: 1000,
      updatedAt: 2000,
    },
    {
      id: 'j_comp_rated',
      customerId: 'cust_1',
      customerName: 'Zara',
      serviceType: 'plumber',
      customServiceName: '',
      title: 'Install Geyser Valve',
      scopeItems: ['Install safety valve'],
      description: '',
      city: 'Lahore',
      area: 'Gulberg III',
      urgency: 'today',
      scheduledFor: '',
      offeredPrice: 1200,
      status: 'completed',
      paymentStatus: 'paid',
      assignedWorkerId: 'w_1',
      assignedWorkerName: 'Tariq',
      agreedPrice: 1200,
      preferredWorkerId: '',
      createdAt: 1000,
      updatedAt: 3000,
    },
    {
      id: 'j_in_progress',
      customerId: 'cust_1',
      customerName: 'Zara',
      serviceType: 'plumber',
      customServiceName: '',
      title: 'Motor Check',
      scopeItems: ['Check pump'],
      description: '',
      city: 'Lahore',
      area: 'Gulberg III',
      urgency: 'today',
      scheduledFor: '',
      offeredPrice: 900,
      status: 'in_progress',
      paymentStatus: 'unpaid',
      assignedWorkerId: 'w_1',
      assignedWorkerName: 'Tariq',
      agreedPrice: 900,
      preferredWorkerId: '',
      createdAt: 1000,
      updatedAt: 4000,
    },
    {
      id: 'j_other_worker',
      customerId: 'cust_1',
      customerName: 'Zara',
      serviceType: 'electrician',
      customServiceName: '',
      title: 'UPS Check',
      scopeItems: ['UPS wiring'],
      description: '',
      city: 'Lahore',
      area: 'Gulberg III',
      urgency: 'now',
      scheduledFor: '',
      offeredPrice: 1000,
      status: 'completed',
      paymentStatus: 'paid',
      assignedWorkerId: 'w_2',
      assignedWorkerName: 'Salman',
      agreedPrice: 1000,
      preferredWorkerId: '',
      createdAt: 1000,
      updatedAt: 5000,
    },
  ];

  const reviews: JobReview[] = [
    {
      jobId: 'j_comp_rated',
      workerId: 'w_1',
      customerId: 'cust_1',
      customerName: 'Zara',
      serviceType: 'plumber',
      rating: 5,
      comment: 'Clean work and arrived right on time.',
      isPublic: true,
      createdAt: 3500,
    },
  ];

  const unrated = getUnratedCompletedJobsForWorker(jobs, 'w_1', reviews, 'cust_1');
  assert.deepEqual(
    unrated.map((j) => j.id),
    ['j_comp_unrated']
  );

  const rated = getRatedJobsByCustomerForWorker(jobs, 'w_1', reviews, 'cust_1');
  assert.equal(rated.length, 1);
  assert.equal(rated[0].job.id, 'j_comp_rated');
  assert.equal(rated[0].review.rating, 5);

  assert.deepEqual(getUnratedCompletedJobsForWorker(jobs, 'w_1', reviews, 'other_user'), []);
});

test('validateRepairPhotoMessageInput and validateArrivalUpdateInput validate chat media payloads', () => {
  const validPhoto = `data:image/jpeg;base64,${'A'.repeat(64)}`;
  const goodPhoto = validateRepairPhotoMessageInput({
    photoDataUrl: validPhoto,
    caption: ' Leaking copper elbow joint under kitchen sink ',
    tag: 'before_repair',
  });
  assert.equal(goodPhoto.valid, true);
  assert.equal(goodPhoto.photoTag, 'before_repair');
  assert.match(goodPhoto.previewText, /Before Repair photo:/);

  const badPhoto = validateRepairPhotoMessageInput({
    photoDataUrl: 'https://example.com/untrusted.jpg',
    caption: 'test',
  });
  assert.equal(badPhoto.valid, false);

  const goodArrival = validateArrivalUpdateInput({
    status: 'on_the_way',
    timeLabel: 'Arriving in ~20 minutes',
    etaMinutes: 20,
    note: 'Please keep main gate open.',
  });
  assert.equal(goodArrival.valid, true);
  assert.equal(goodArrival.arrivalStatus, 'on_the_way');
  assert.equal(goodArrival.arrivalEtaMinutes, 20);
  assert.match(goodArrival.previewText, /On the Way: Arriving in ~20 minutes/);

  const badArrival = validateArrivalUpdateInput({
    status: 'proposing_time',
    timeLabel: 'x',
  });
  assert.equal(badArrival.valid, false);
});

test('getMatchingJobsForConversation and getConversationJobPartnersForWorker link jobs cleanly', () => {
  const jobs: ServiceJob[] = [
    {
      id: 'job_a',
      customerId: 'c1',
      customerName: 'Hina',
      serviceType: 'electrician',
      customServiceName: '',
      title: 'UPS Inverter Wiring',
      scopeItems: ['Check inverter fuse'],
      description: '',
      city: 'Lahore',
      area: 'DHA Phase 5',
      urgency: 'now',
      scheduledFor: '',
      offeredPrice: 2000,
      status: 'in_progress',
      paymentStatus: 'unpaid',
      assignedWorkerId: 'w1',
      assignedWorkerName: 'Bilal',
      agreedPrice: 2000,
      preferredWorkerId: '',
      createdAt: 100,
      updatedAt: 500,
    },
    {
      id: 'job_b',
      customerId: 'c1',
      customerName: 'Hina',
      serviceType: 'electrician',
      customServiceName: '',
      title: 'Fix Porch Light',
      scopeItems: ['Replace holder'],
      description: '',
      city: 'Lahore',
      area: 'DHA Phase 5',
      urgency: 'today',
      scheduledFor: '',
      offeredPrice: 800,
      status: 'completed',
      paymentStatus: 'paid',
      assignedWorkerId: 'w1',
      assignedWorkerName: 'Bilal',
      agreedPrice: 800,
      preferredWorkerId: '',
      createdAt: 50,
      updatedAt: 200,
    },
    {
      id: 'job_c',
      customerId: 'c2',
      customerName: 'Kamran',
      serviceType: 'electrician',
      customServiceName: '',
      title: 'Ceiling Fan Capacitor',
      scopeItems: ['Swap capacitor'],
      description: '',
      city: 'Lahore',
      area: 'Model Town',
      urgency: 'today',
      scheduledFor: '',
      offeredPrice: 700,
      status: 'accepted',
      paymentStatus: 'unpaid',
      assignedWorkerId: 'w1',
      assignedWorkerName: 'Bilal',
      agreedPrice: 700,
      preferredWorkerId: '',
      createdAt: 150,
      updatedAt: 600,
    },
  ];

  const matched = getMatchingJobsForConversation({ clientId: 'c1', workerId: 'w1' }, jobs);
  assert.deepEqual(
    matched.map((j) => j.id),
    ['job_a', 'job_b']
  );

  const partners = getConversationJobPartnersForWorker('w1', jobs);
  assert.equal(partners.length, 2);
  assert.equal(partners[0].clientId, 'c2');
  assert.equal(partners[1].clientId, 'c1');
});

test('worker verification badge validation, moderation, status info, and marketplace filtering', () => {
  const validDocImg = `data:image/jpeg;base64,${'B'.repeat(80)}`;
  assert.equal(WORKER_CREDENTIAL_TYPE_LABELS.diploma.includes('TEVTA'), true);

  assert.equal(validateWorkerCredentialUpload([]).valid, false);
  assert.equal(
    validateWorkerCredentialUpload([
      {
        docType: 'trade_certificate',
        title: 'A',
        issuer: 'TEVTA',
        imageDataUrl: validDocImg,
      },
    ]).valid,
    false
  );
  assert.equal(
    validateWorkerCredentialUpload([
      {
        docType: 'trade_certificate',
        title: 'Electrical Safety Diploma',
        issuer: 'TEVTA',
        imageDataUrl: 'https://example.com/bad.jpg',
      },
    ]).valid,
    false
  );

  const validDocs = validateWorkerCredentialUpload([
    {
      docType: 'diploma',
      title: ' TEVTA HVAC Certificate ',
      issuer: ' Govt Technical College ',
      imageDataUrl: validDocImg,
    },
    {
      docType: 'cnic_id',
      title: 'CNIC Front ID',
      issuer: 'NADRA',
      imageDataUrl: validDocImg,
    },
  ]);
  assert.equal(validDocs.valid, true);
  assert.equal(validDocs.sanitizedDocs.length, 2);
  assert.match(validDocs.primaryTitle, /TEVTA HVAC Certificate/);

  assert.equal(validateWorkerBadgeModeration('rejected', 'no').valid, false);
  assert.equal(validateWorkerBadgeModeration('rejected', 'Blurry certificate photo').valid, true);
  assert.equal(validateWorkerBadgeModeration('verified', '').valid, true);

  const baseWorker: WorkerProfile = {
    uid: 'w_unverified',
    displayName: 'Aslam Electrician',
    workerTitle: 'Electrician',
    photoUrl: '',
    primaryTrade: 'electrician',
    trades: ['electrician'],
    city: 'Lahore',
    area: 'Gulberg III',
    baseRate: 1000,
    experienceYears: 5,
    bio: '',
    isAvailable: true,
    createdAt: null,
    updatedAt: null,
  };
  const verifiedWorker: WorkerProfile = {
    ...baseWorker,
    uid: 'w_verified',
    displayName: 'Tariq Verified',
    isVerified: true,
    verificationBadgeStatus: 'verified',
    certificationTitle: 'TEVTA HVAC Certificate',
    verificationDocCount: 2,
  };
  const pendingWorker: WorkerProfile = {
    ...baseWorker,
    uid: 'w_pending',
    verificationBadgeStatus: 'pending',
    verificationDocCount: 1,
  };

  assert.equal(isWorkerVerifiedBadge(baseWorker), false);
  assert.equal(isWorkerVerifiedBadge(verifiedWorker), true);
  assert.equal(getWorkerVerificationBadgeInfo(verifiedWorker).shortLabel, 'Verified');
  assert.equal(getWorkerVerificationBadgeInfo(pendingWorker).status, 'pending');
  assert.match(
    getWorkerVerificationBadgeInfo({
      ...baseWorker,
      verificationBadgeStatus: 'rejected',
      verificationFeedback: 'Photo cropped',
    }).detailText,
    /Photo cropped/
  );

  const allMatching = filterAndRankWorkers(
    [baseWorker, verifiedWorker, pendingWorker],
    'electrician',
    'Lahore',
    'Gulberg III',
    true,
    'match',
    [],
    false
  );
  assert.equal(allMatching.length, 3);
  assert.equal(allMatching[0].uid, 'w_verified');

  const onlyVerified = filterAndRankWorkers(
    [baseWorker, verifiedWorker, pendingWorker],
    'electrician',
    'Lahore',
    'Gulberg III',
    true,
    'match',
    [],
    true
  );
  assert.deepEqual(
    onlyVerified.map((w) => w.uid),
    ['w_verified']
  );
});

test('marketplace category, availability, price range, minRating filters & visual star helpers', () => {
  assert.deepEqual(getStarFillRatios(4.5), [1, 1, 1, 1, 0.5]);
  assert.deepEqual(getStarFillRatios(0), [0, 0, 0, 0, 0]);
  assert.deepEqual(getStarFillRatios(3.25), [1, 1, 1, 0.25, 0]);

  const wBudgetAvail: WorkerProfile = {
    uid: 'w_budget',
    displayName: 'Kamran Plumber',
    workerTitle: 'Plumber',
    photoUrl: '',
    primaryTrade: 'plumber',
    trades: ['plumber'],
    city: 'Lahore',
    area: 'Gulberg III',
    baseRate: 1200,
    experienceYears: 4,
    bio: '',
    isAvailable: true,
    createdAt: null,
    updatedAt: null,
  };
  const wStandardBusy: WorkerProfile = {
    ...wBudgetAvail,
    uid: 'w_busy',
    displayName: 'Salman AC Tech',
    workerTitle: 'AC Tech',
    primaryTrade: 'ac_repair',
    trades: ['ac_repair'],
    baseRate: 2400,
    isAvailable: false,
  };
  const wPremiumAvail: WorkerProfile = {
    ...wBudgetAvail,
    uid: 'w_premium',
    displayName: 'Nadeem Master Electrician',
    workerTitle: 'Electrician',
    primaryTrade: 'electrician',
    trades: ['electrician', 'plumber'],
    baseRate: 3600,
    isAvailable: true,
    isVerified: true,
    verificationBadgeStatus: 'verified',
  };

  const sampleReviews: JobReview[] = [
    {
      jobId: 'rev_old',
      workerId: 'w_budget',
      customerId: 'c1',
      customerName: 'Ayesha',
      serviceType: 'plumber',
      rating: 4,
      comment: 'Solid repair',
      isPublic: true,
      createdAt: 1000,
    },
    {
      jobId: 'rev_new',
      workerId: 'w_budget',
      customerId: 'c2',
      customerName: 'Bilal',
      serviceType: 'plumber',
      rating: 5,
      comment: 'Arrived quickly and fixed leak',
      isPublic: true,
      createdAt: 5000,
    },
    {
      jobId: 'rev_prem',
      workerId: 'w_premium',
      customerId: 'c3',
      customerName: 'Hina',
      serviceType: 'electrician',
      rating: 5,
      comment: 'Very professional',
      isPublic: true,
      createdAt: 3000,
    },
  ];

  const sortedRecent = getWorkerRecentReviews('w_budget', sampleReviews);
  assert.deepEqual(
    sortedRecent.map((r) => r.jobId),
    ['rev_new', 'rev_old']
  );
  assert.equal(getWorkerRecentReviews('w_budget', sampleReviews, 5).length, 1);
  assert.equal(formatReviewDateLabel(null), 'Verified work');

  const allWorkers = [wBudgetAvail, wStandardBusy, wPremiumAvail];

  assert.deepEqual(
    filterMarketplaceWorkers(allWorkers, {
      serviceCategory: 'all',
      cityFilter: 'Lahore',
      areaFilter: 'Gulberg III',
      onlyMatchingArea: true,
      availability: 'busy',
    }).map((w) => w.uid),
    ['w_busy']
  );

  assert.deepEqual(
    filterMarketplaceWorkers(allWorkers, {
      serviceCategory: 'all',
      cityFilter: 'Lahore',
      areaFilter: 'Gulberg III',
      onlyMatchingArea: true,
      availability: 'available',
      priceRange: 'budget',
    }).map((w) => w.uid),
    ['w_budget']
  );

  assert.deepEqual(
    filterMarketplaceWorkers(allWorkers, {
      serviceCategory: 'all',
      cityFilter: 'Lahore',
      areaFilter: 'Gulberg III',
      onlyMatchingArea: true,
      priceRange: 'premium',
      minRating: 4.5,
      reviews: sampleReviews,
    }).map((w) => w.uid),
    ['w_premium']
  );

  assert.deepEqual(
    filterMarketplaceWorkers(allWorkers, {
      serviceCategory: 'plumber',
      cityFilter: 'Lahore',
      areaFilter: 'Gulberg III',
      onlyMatchingArea: true,
      sortBy: 'reviews',
      reviews: sampleReviews,
    }).map((w) => w.uid),
    ['w_budget', 'w_premium']
  );
});

test('buildTaskSubmissionConfirmation formats clean summary with location and target worker', () => {
  const summary = buildTaskSubmissionConfirmation({
    jobId: 'job_42',
    title: 'Plumber: Fix kitchen sink tap',
    city: 'Lahore',
    area: 'Gulberg III',
    offeredPrice: 1800,
    targetWorkerName: 'Bilal Tariq',
  });
  assert.equal(summary.jobId, 'job_42');
  assert.equal(summary.locationName, 'Gulberg III, Lahore');
  assert.equal(summary.priceLabel, 'Rs. 1,800');
  assert.equal(summary.targetWorkerName, 'Bilal Tariq');

  const openSummary = buildTaskSubmissionConfirmation({
    jobId: 'job_43',
    title: '',
    city: 'Karachi',
    area: '',
    offeredPrice: 2500,
  });
  assert.equal(openSummary.title, 'Service Request');
  assert.equal(openSummary.locationName, 'Karachi');
  assert.equal(openSummary.targetWorkerName, undefined);
});

test('simulated worker GPS tracking resolves origin, generates waypoints, and interpolates toward destination', () => {
  const destination = { lat: 31.5102, lng: 74.3441 };
  const autoOrigin = resolveSimulatedWorkerOrigin(destination, destination, 'job_sim_1');
  assert.ok(calculateDistanceKm(autoOrigin, destination) >= 1.0);

  const explicitFarOrigin = { lat: 31.4697, lng: 74.4148 };
  assert.deepEqual(
    resolveSimulatedWorkerOrigin(destination, explicitFarOrigin, 'job_sim_1'),
    explicitFarOrigin
  );

  const waypoints = generateSimulatedGpsWaypoints(autoOrigin, destination, 10);
  assert.equal(waypoints.length, 11);
  assert.deepEqual(waypoints[0], {
    lat: Number(autoOrigin.lat.toFixed(5)),
    lng: Number(autoOrigin.lng.toFixed(5)),
  });
  assert.deepEqual(waypoints[10], {
    lat: Number(destination.lat.toFixed(5)),
    lng: Number(destination.lng.toFixed(5)),
  });

  const startState = interpolateTrackedWorkerPosition(waypoints, 0);
  const midState = interpolateTrackedWorkerPosition(waypoints, 5);
  const endState = interpolateTrackedWorkerPosition(waypoints, 10);

  assert.equal(startState.progressPercent, 0);
  assert.equal(startState.hasArrived, false);
  assert.equal(startState.remainingWaypoints.length, 11);
  assert.equal(midState.progressPercent, 50);
  assert.ok(midState.distanceKm < startState.distanceKm);
  assert.equal(endState.progressPercent, 100);
  assert.equal(endState.hasArrived, true);
  assert.equal(endState.etaMinutes, 0);
  assert.equal(endState.distanceKm, 0);
  assert.equal(endState.statusLabel, 'Arrived at Location');
});

test('generateSampleVoiceNoteDataUrl creates a valid RIFF WAV audio data URL passing Firestore constraints', () => {
  const wavUrl = generateSampleVoiceNoteDataUrl(1);
  assert.equal(wavUrl.startsWith('data:audio/wav;base64,'), true);
  assert.equal(isValidVoiceDataUrl(wavUrl), true);
});

test('doesJobMatchWorkerArea and detectNewWorkerPushEvents filter open offers by worker area while allowing direct requests', () => {
  const lahoreWorker = {
    uid: 'worker_lahore',
    trades: ['plumber'] as WorkerProfile['trades'],
    isAvailable: true,
    city: 'Lahore',
    area: 'Gulberg III',
  };

  const baseJob: ServiceJob = {
    id: 'job_lahore',
    customerId: 'cust_1',
    customerName: 'Ayesha',
    serviceType: 'plumber',
    customServiceName: '',
    title: 'Sink Leak Repair',
    scopeItems: ['Fix sink'],
    description: 'Need plumber fast',
    city: 'Lahore',
    area: 'DHA Phase 5',
    urgency: 'now',
    scheduledFor: '',
    offeredPrice: 2000,
    status: 'open',
    paymentStatus: 'unpaid',
    assignedWorkerId: '',
    assignedWorkerName: '',
    agreedPrice: 0,
    preferredWorkerId: '',
    createdAt: null,
    updatedAt: null,
  };

  const karachiJob: ServiceJob = {
    ...baseJob,
    id: 'job_karachi',
    city: 'Karachi',
    area: 'Clifton',
  };

  const directKarachiJob: ServiceJob = {
    ...karachiJob,
    id: 'job_karachi_direct',
    preferredWorkerId: 'worker_lahore',
  };

  assert.equal(doesJobMatchWorkerArea(baseJob, lahoreWorker), true);
  assert.equal(doesJobMatchWorkerArea(karachiJob, lahoreWorker), false);
  assert.equal(
    doesJobMatchWorkerArea(
      { city: 'Rawalpindi', area: 'Saddar' },
      { city: 'Islamabad', area: 'F-10' }
    ),
    true
  );

  const events = detectNewWorkerPushEvents({
    currentUserId: 'worker_lahore',
    workerProfile: lahoreWorker,
    openJobs: [baseJob, karachiJob, directKarachiJob],
    assignedJobs: [],
    conversations: [],
    knownOpenJobIds: new Set(),
    knownAssignedJobIds: new Set(),
    knownConversationActivity: new Map(),
  });

  assert.deepEqual(
    events.map((e) => [e.kind, e.jobId]),
    [
      ['new_job_match', 'job_lahore'],
      ['direct_job_request', 'job_karachi_direct'],
    ]
  );
});

test('detectNewCustomerPushEvents fires when worker accepts a task, starts work, sends an offer, or messages in Inbox', () => {
  const acceptedJob: ServiceJob = {
    id: 'job_c1',
    customerId: 'cust_9',
    customerName: 'Zainab',
    serviceType: 'electrician',
    customServiceName: '',
    title: 'UPS Wiring Check',
    scopeItems: ['Check inverter wiring'],
    description: '',
    city: 'Lahore',
    area: 'Model Town',
    urgency: 'now',
    scheduledFor: '',
    offeredPrice: 2500,
    status: 'accepted',
    paymentStatus: 'unpaid',
    assignedWorkerId: 'worker_5',
    assignedWorkerName: 'Bilal Electric',
    agreedPrice: 2500,
    preferredWorkerId: 'worker_5',
    createdAt: null,
    updatedAt: null,
  };

  const inProgressJob: ServiceJob = {
    ...acceptedJob,
    id: 'job_c2',
    status: 'in_progress',
    title: 'Main Breaker Replacement',
  };

  const openJobWithBid: ServiceJob = {
    ...acceptedJob,
    id: 'job_c3',
    status: 'open',
    assignedWorkerId: '',
    assignedWorkerName: '',
    agreedPrice: 0,
    preferredWorkerId: '',
    title: 'Ceiling Fan Install',
  };

  const offersByJobId: Record<string, WorkerOffer[]> = {
    job_c3: [
      {
        workerId: 'worker_7',
        workerName: 'Imran',
        workerTrade: 'electrician',
        jobId: 'job_c3',
        customerId: 'cust_9',
        proposedPrice: 2200,
        etaMinutes: 20,
        note: 'Available nearby now',
        status: 'pending',
        createdAt: null,
        updatedAt: null,
      },
    ],
  };

  const conversations: Conversation[] = [
    {
      id: 'cust_9__worker_5',
      clientId: 'cust_9',
      clientName: 'Zainab',
      workerId: 'worker_5',
      workerName: 'Bilal Electric',
      workerTitle: 'Electrician',
      participantIds: ['cust_9', 'worker_5'],
      lastMessageText: 'On my way to Model Town now.',
      lastSenderId: 'worker_5',
      lastMessageAt: { toMillis: () => 9000 },
      createdAt: null,
      updatedAt: null,
    },
  ];

  const events = detectNewCustomerPushEvents({
    currentUserId: 'cust_9',
    customerJobs: [acceptedJob, inProgressJob, openJobWithBid],
    offersByJobId,
    conversations,
    knownJobStates: new Map([
      ['job_c1', 'open:'],
      ['job_c2', 'accepted:worker_5'],
      ['job_c3', 'open:'],
    ]),
    knownOfferKeys: new Set(),
    knownConversationActivity: new Map([['cust_9__worker_5', 5000]]),
  });

  assert.deepEqual(
    events.map((e) => e.kind),
    ['worker_accepted_task', 'worker_started_task', 'worker_offer_received', 'inbox_offer']
  );
  assert.match(events[0].title, /Bilal Electric accepted your task/);
  assert.match(events[2].title, /New Offer from Imran/);
});

test('searchAndFilterFaqItems, getFaqCategoryCounts, toggleAccordionItemId, and LANDING_FAQ_ITEMS completeness work accurately', () => {
  assert.ok(LANDING_FAQ_ITEMS.length >= 9);
  for (const item of LANDING_FAQ_ITEMS) {
    assert.ok(item.questionEn.trim().length > 5);
    assert.ok(item.answerEn.trim().length > 20);
    assert.ok(item.questionUr.trim().length > 5);
    assert.ok(item.answerUr.trim().length > 20);
    assert.ok(Array.isArray(item.highlightsEn) && item.highlightsEn.length >= 2);
    assert.ok(Array.isArray(item.highlightsUr) && item.highlightsUr.length >= 2);
  }

  const counts = getFaqCategoryCounts(LANDING_FAQ_ITEMS);
  assert.equal(counts.all, LANDING_FAQ_ITEMS.length);
  assert.equal(counts.booking + counts.payment + counts.service, counts.all);
  assert.ok(counts.booking >= 3 && counts.payment >= 3 && counts.service >= 3);

  const pinResults = searchAndFilterFaqItems(LANDING_FAQ_ITEMS, 'all', '4-digit PIN', 'en');
  assert.ok(pinResults.some((item) => item.id === 'faq-cnic-verification-arrival-pin'));

  const urduCommissionResults = searchAndFilterFaqItems(
    LANDING_FAQ_ITEMS,
    'payment',
    'کمیشن',
    'ur'
  );
  assert.ok(urduCommissionResults.some((item) => item.id === 'faq-zero-commission-earnings'));

  const emptyResults = searchAndFilterFaqItems(LANDING_FAQ_ITEMS, 'all', 'nonexistentxyz99', 'en');
  assert.equal(emptyResults.length, 0);

  let expanded = ['faq-how-booking-works'];
  expanded = toggleAccordionItemId(expanded, 'faq-naming-your-price', true);
  assert.deepEqual(expanded, ['faq-how-booking-works', 'faq-naming-your-price']);
  expanded = toggleAccordionItemId(expanded, 'faq-how-booking-works', true);
  assert.deepEqual(expanded, ['faq-naming-your-price']);

  assert.equal(
    areAllFaqItemsExpanded(
      [{ id: 'a' }, { id: 'b' }],
      ['a', 'b', 'c']
    ),
    true
  );
  assert.equal(
    areAllFaqItemsExpanded([{ id: 'a' }, { id: 'b' }], ['a']),
    false
  );
  assert.equal(areAllFaqItemsExpanded([], ['a']), false);
});

test('computeWeeklyWorkerEarnings aggregates 7-day completed jobs, weekly paid earnings, and pending payments', () => {
  const refDate = new Date(2026, 10, 28, 12, 0, 0).getTime(); // Nov 28, 2026 local noon
  const twoDaysAgo = new Date(2026, 10, 26, 15, 0, 0).getTime();
  const fiveDaysAgo = new Date(2026, 10, 23, 10, 0, 0).getTime();
  const twelveDaysAgo = new Date(2026, 10, 16, 9, 0, 0).getTime();

  const baseJob: ServiceJob = {
    id: 'w_job_1',
    customerId: 'c1',
    customerName: 'Usman',
    serviceType: 'electrician',
    customServiceName: '',
    title: 'Electrician: UPS wiring',
    scopeItems: ['Check inverter'],
    description: '',
    city: 'Lahore',
    area: 'Gulberg III',
    urgency: 'now',
    scheduledFor: '',
    offeredPrice: 1500,
    status: 'completed',
    paymentStatus: 'paid',
    assignedWorkerId: 'w1',
    assignedWorkerName: 'Bilal',
    agreedPrice: 2000,
    preferredWorkerId: '',
    createdAt: refDate,
    updatedAt: refDate,
  };

  const jobs: ServiceJob[] = [
    baseJob, // today, paid 2000
    {
      ...baseJob,
      id: 'w_job_2',
      title: 'Electrician: Ceiling fan',
      agreedPrice: 1500,
      paymentStatus: 'unpaid',
      createdAt: refDate,
      updatedAt: refDate,
    }, // today, pending 1500
    {
      ...baseJob,
      id: 'w_job_3',
      title: 'Electrician: Breaker box',
      agreedPrice: 3200,
      paymentStatus: 'paid',
      createdAt: twoDaysAgo,
      updatedAt: twoDaysAgo,
    }, // 2 days ago, paid 3200
    {
      ...baseJob,
      id: 'w_job_4',
      title: 'Electrician: Socket repair',
      agreedPrice: 1800,
      paymentStatus: 'paid',
      createdAt: fiveDaysAgo,
      updatedAt: fiveDaysAgo,
    }, // 5 days ago, paid 1800
    {
      ...baseJob,
      id: 'w_job_5',
      title: 'Electrician: Old job unpaid',
      agreedPrice: 900,
      paymentStatus: 'unpaid',
      createdAt: twelveDaysAgo,
      updatedAt: twelveDaysAgo,
    }, // 12 days ago (outside 7d window), pending 900
    {
      ...baseJob,
      id: 'w_job_active',
      status: 'in_progress',
      paymentStatus: 'unpaid',
      agreedPrice: 2500,
      createdAt: refDate,
      updatedAt: refDate,
    }, // active, not completed
  ];

  const weekly = computeWeeklyWorkerEarnings(jobs, refDate, 7);
  assert.equal(weekly.dailyBuckets.length, 7);
  assert.equal(weekly.weekCompletedJobsCount, 4);
  assert.equal(weekly.weekPaidJobsCount, 3);
  assert.equal(weekly.weekUnpaidJobsCount, 1);
  assert.equal(weekly.weekPaidEarnings, 7000);
  assert.equal(weekly.weekPendingPayments, 1500);
  assert.equal(weekly.allTimePaidEarnings, 7000);
  assert.equal(weekly.allTimePendingPayments, 2400);
  assert.equal(weekly.allTimeUnpaidJobsCount, 2);
  assert.equal(weekly.allTimeCompletedJobsCount, 5);
  assert.equal(weekly.activeJobsCount, 1);
  assert.equal(weekly.pendingJobs.length, 2);
  assert.equal(weekly.maxDailyEarnings, 3500);
  assert.equal(weekly.maxDailyJobs, 2);
});

test('Feature 1: computeFairPriceHint classifies low, fair, and generous prices with scope adjustments', () => {
  assert.deepEqual([...BOOST_PRICE_INCREMENTS], [100, 250, 500]);

  const plumberSingleLow = computeFairPriceHint('plumber', 1, 700);
  assert.equal(plumberSingleLow.status, 'low');
  assert.equal(plumberSingleLow.recommendedPrice, 1200);
  assert.ok(plumberSingleLow.minFairPrice <= 1200);

  const plumberMultiFair = computeFairPriceHint('plumber', 3, 1700);
  assert.equal(plumberMultiFair.recommendedPrice, 1700);
  assert.equal(plumberMultiFair.status, 'fair');

  const painterPreset = computeFairPriceHint('other', 1, 4500, 'Painter');
  assert.equal(painterPreset.recommendedPrice, 2500);
  assert.equal(painterPreset.status, 'generous');
});

test('Feature 2: quick-bid presets, offer expiry countdowns, and sorting prioritize valid offers', () => {
  const presets = buildWorkerQuickBidPresets(1500);
  assert.equal(presets.length, 3);
  assert.equal(presets[0].price, 1500);
  assert.equal(presets[1].price, 1700);
  assert.equal(presets[2].price, 2000);

  const now = 1_700_000_000_000;
  const expiry = computeOfferExpiryTimestamp(20, now);
  assert.equal(expiry, now + 20 * 60 * 1000);
  assert.equal(computeOfferRemainingSeconds(expiry, now), 1200);
  assert.equal(computeOfferRemainingSeconds(expiry, expiry + 5000), 0);
  assert.equal(computeOfferRemainingSeconds(undefined, now), null);
  assert.equal(formatCountdownMmSs(125), '02:05');
  assert.equal(formatCountdownMmSs(0), '00:00');

  const baseOffer: WorkerOffer = {
    workerId: 'w1',
    workerName: 'Ali',
    workerTrade: 'plumber',
    jobId: 'j1',
    customerId: 'c1',
    proposedPrice: 1500,
    etaMinutes: 30,
    note: '',
    status: 'pending',
    createdAt: null,
    updatedAt: null,
  };
  const offers: WorkerOffer[] = [
    { ...baseOffer, workerId: 'w_expired', proposedPrice: 900, etaMinutes: 10, expiresAtMs: now - 1000 },
    { ...baseOffer, workerId: 'w_fast', proposedPrice: 1800, etaMinutes: 15, expiresAtMs: now + 600_000 },
    { ...baseOffer, workerId: 'w_cheap', proposedPrice: 1300, etaMinutes: 45, expiresAtMs: now + 600_000 },
  ];

  const byPrice = sortJobOffers(offers, 'price', now);
  assert.deepEqual(
    byPrice.map((o) => o.workerId),
    ['w_cheap', 'w_fast', 'w_expired']
  );

  const byEta = sortJobOffers(offers, 'eta', now);
  assert.deepEqual(
    byEta.map((o) => o.workerId),
    ['w_fast', 'w_cheap', 'w_expired']
  );
});

test('Feature 3: Safety Shield emergency helplines, trusted contacts CRUD (max 5), and share summary', () => {
  assert.equal(EMERGENCY_HELPLINES[0].number, '15');
  assert.equal(EMERGENCY_HELPLINES[1].number, '1122');

  const badContact = validateTrustedContactInput({ name: 'A', phone: '12', relation: '' });
  assert.equal(badContact.valid, false);

  const okContact = validateTrustedContactInput({
    name: 'Bilal Bhai',
    phone: '0300-1234567',
    relation: 'Brother',
  });
  assert.equal(okContact.valid, true);

  let contacts = upsertTrustedContact([], {
    id: 'tc_1',
    name: 'Bilal Bhai',
    phone: '0300-1234567',
    relation: 'Brother',
  });
  for (let i = 2; i <= 7; i += 1) {
    contacts = upsertTrustedContact(contacts, {
      id: `tc_${i}`,
      name: `Contact ${i}`,
      phone: `0300000000${i}`,
      relation: 'Family',
    });
  }
  assert.equal(contacts.length, MAX_TRUSTED_CONTACTS);
  contacts = removeTrustedContact(contacts, 'tc_7');
  assert.equal(contacts.length, MAX_TRUSTED_CONTACTS - 1);

  const summary = buildLiveVisitShareSummary({
    job: {
      id: 'job_99',
      title: 'Plumber: Leaking tap repair',
      status: 'accepted',
      customerName: 'Sara',
      assignedWorkerName: 'Ustad Tariq',
      area: 'Gulberg III',
      city: 'Lahore',
      locationName: 'Gulberg III, Lahore',
      agreedPrice: 1400,
      offeredPrice: 1200,
    },
    actorRole: 'customer',
    pinCode: '4829',
    appOrigin: 'https://kaam.pk',
  });
  assert.ok(summary.includes('Ustad Tariq'));
  assert.ok(summary.includes('Rs. 1,400'));
  assert.ok(summary.includes('4829'));
  assert.ok(summary.includes('https://kaam.pk/app#job-job_99'));
});

test('Feature 4: Saved places CRUD (max 6) and bilingual role-aware quick-reply chat chips', () => {
  const invalid = validateSavedPlaceInput({ label: '', city: 'Lahore', area: 'DHA', address: '' });
  assert.equal(invalid.valid, false);

  let places = upsertSavedPlace([], {
    id: 'pl_1',
    label: 'Home',
    city: 'Lahore',
    area: 'Gulberg III',
    address: 'House 12, Block C',
    lat: 31.512,
    lng: 74.345,
  });
  assert.equal(places.length, 1);

  // Updating by same label deduplicates rather than adding duplicate Home
  places = upsertSavedPlace(places, {
    id: 'pl_new',
    label: 'home',
    city: 'Lahore',
    area: 'Model Town',
    address: 'House 44',
  });
  assert.equal(places.length, 1);
  assert.equal(places[0].area, 'Model Town');

  for (let i = 2; i <= 8; i += 1) {
    places = upsertSavedPlace(places, {
      id: `pl_${i}`,
      label: `Spot ${i}`,
      city: 'Lahore',
      area: 'Johar Town',
      address: '',
    });
  }
  assert.equal(places.length, MAX_SAVED_PLACES);
  places = removeSavedPlace(places, 'pl_8');
  assert.equal(places.length, MAX_SAVED_PLACES - 1);

  const enCustomerChips = getQuickReplyChatChips('customer', 'en');
  const urWorkerChips = getQuickReplyChatChips('worker', 'ur');
  assert.ok(enCustomerChips.length >= 3);
  assert.ok(urWorkerChips.length >= 3);
  assert.notEqual(enCustomerChips[0].text, urWorkerChips[0].text);
});

test('Feature 5: Two-way cancellation reasons validation and real completion rate calculation', () => {
  assert.ok(CUSTOMER_CANCELLATION_REASONS.length >= 5);
  assert.ok(WORKER_CANCELLATION_REASONS.length >= 4);

  const missingReason = validateCancellationReason({ reason: '', note: '' });
  assert.equal(missingReason.valid, false);

  const otherWithoutNote = validateCancellationReason({ reason: 'other', note: 'no' });
  assert.equal(otherWithoutNote.valid, false);

  const validWorkerCancel = validateCancellationReason({
    reason: 'customer_unresponsive',
    note: 'Called twice at gate',
  });
  assert.equal(validWorkerCancel.valid, true);
  assert.equal(validWorkerCancel.reason, 'customer_unresponsive');
  assert.equal(
    getCancellationReasonLabel('customer_unresponsive', 'en'),
    'Customer unreachable for gate / location'
  );

  const brandNew = computeWorkerCompletionSummary({});
  assert.equal(brandNew.completionRatePercent, null);
  assert.equal(brandNew.label, 'New');

  const mixed = computeWorkerCompletionSummary({
    completedJobsCount: 9,
    cancelledJobsCount: 1,
  });
  assert.equal(mixed.completionRatePercent, 90);
  assert.equal(mixed.label, '90% completion');
});

test('Voice 30s WAV fallback encoder and 450 KB voice URL validation', () => {
  assert.equal(MAX_VOICE_RECORDING_SECONDS, 30);
  assert.equal(MAX_VOICE_DATA_URL_LENGTH, 450000);

  // Empty chunks return empty safely
  const emptyRes = encodePcmFloat32ToWavDataUrl({ chunks: [], sourceSampleRate: 44100 });
  assert.equal(emptyRes.dataUrl, '');
  assert.equal(emptyRes.durationSec, 0);

  // Simulate 30 seconds at 16,000 Hz input -> downsampled to 8,000 Hz 8-bit WAV
  const totalSamples = 16000 * 30;
  const pcm = new Float32Array(totalSamples);
  for (let i = 0; i < totalSamples; i += 1) {
    pcm[i] = Math.sin((2 * Math.PI * 440 * i) / 16000) * 0.4;
  }
  const encoded = encodePcmFloat32ToWavDataUrl({
    chunks: [pcm.subarray(0, totalSamples / 2), pcm.subarray(totalSamples / 2)],
    sourceSampleRate: 16000,
  });

  assert.equal(encoded.durationSec, 30);
  assert.ok(encoded.dataUrl.startsWith('data:audio/wav;base64,'));
  assert.ok(encoded.dataUrl.length <= MAX_VOICE_DATA_URL_LENGTH);
  assert.equal(isValidVoiceDataUrl(encoded.dataUrl), true);

  // Over-limit string is rejected cleanly
  const oversized = `data:audio/webm;base64,${'A'.repeat(MAX_VOICE_DATA_URL_LENGTH)}`;
  assert.equal(isValidVoiceDataUrl(oversized), false);
});

test('Hero jobs and notifications helpers route each alert directly to the target job or inbox thread', () => {
  const targetWorker = resolveHeroNotificationTarget({
    kind: 'new_job_match',
    jobId: 'job_worker_1',
  });
  assert.equal(targetWorker.targetTab, 'worker');
  assert.equal(targetWorker.routeQuery, 'tab=worker&jobId=job_worker_1');

  const targetCustomer = resolveHeroNotificationTarget({
    kind: 'worker_accepted_task',
    jobId: 'job_cust_1',
  });
  assert.equal(targetCustomer.targetTab, 'customer');
  assert.equal(targetCustomer.routeQuery, 'tab=customer&jobId=job_cust_1');

  const targetInbox = resolveHeroNotificationTarget({
    kind: 'inbox_offer',
    conversationId: 'conv_abc',
  });
  assert.equal(targetInbox.targetTab, 'inbox');
  assert.equal(targetInbox.routeQuery, 'tab=inbox&conv=conv_abc');

  const custJob: ServiceJob = {
    id: 'job_cust_1',
    customerId: 'u_cust',
    customerName: 'Ayesha',
    serviceType: 'plumber',
    customServiceName: '',
    title: 'Kitchen Sink Tap Repair',
    scopeItems: ['Tap replacement'],
    description: '',
    city: 'Lahore',
    area: 'Gulberg III',
    urgency: 'now',
    scheduledFor: 'Now',
    offeredPrice: 1200,
    status: 'open',
    paymentStatus: 'unpaid',
    assignedWorkerId: '',
    assignedWorkerName: '',
    agreedPrice: 0,
    preferredWorkerId: '',
    createdAt: 1000,
    updatedAt: 2000,
  };

  const openJob: ServiceJob = {
    ...custJob,
    id: 'job_open_2',
    customerId: 'u_other',
    serviceType: 'electrician',
    title: 'Breaker Replacement',
    area: 'Model Town',
    offeredPrice: 1800,
    createdAt: 1500,
    updatedAt: 2500,
  };

  const notifications: WorkerNotificationRecord[] = [
    {
      id: 'n_read',
      uid: 'u_cust',
      kind: 'worker_started_task',
      title: 'Work Started',
      body: 'Worker arrived',
      jobId: 'job_cust_1',
      conversationId: '',
      read: true,
      createdAt: 5000,
      updatedAt: 5000,
    },
    {
      id: 'n_unread',
      uid: 'u_cust',
      kind: 'new_job_match',
      title: 'New Electrician Job',
      body: 'Model Town',
      jobId: 'job_open_2',
      conversationId: '',
      read: false,
      createdAt: 3000,
      updatedAt: 3000,
    },
  ];

  const bidOffer: WorkerOffer = {
    workerId: 'w_1',
    workerName: 'Ustad Tariq',
    workerTrade: 'plumber',
    jobId: 'job_cust_1',
    customerId: 'u_cust',
    proposedPrice: 1100,
    etaMinutes: 20,
    note: 'Nearby',
    status: 'pending',
    createdAt: 4000,
    updatedAt: 4000,
  };

  const builtAlerts = buildHeroJobNotificationItems({
    workerNotifications: notifications,
    customerJobs: [custJob],
    openJobs: [openJob],
    pendingOffersByJobId: { job_cust_1: [bidOffer] },
    unseenBidKeys: ['job_cust_1__w_1__1100'],
  });

  assert.equal(builtAlerts.length, 3);
  assert.equal(builtAlerts[0].unread, true);
  assert.equal(builtAlerts[2].unread, false);
  assert.equal(builtAlerts.find((i) => i.id === 'bid_summary_job_cust_1')?.routeQuery, 'tab=customer&jobId=job_cust_1');
  assert.equal(builtAlerts.find((i) => i.id === 'n_unread')?.routeQuery, 'tab=worker&jobId=job_open_2');

  const builtJobs = buildHeroJobsOverview({
    currentUserId: 'u_cust',
    customerJobs: [custJob],
    openJobs: [custJob, openJob],
    workerProfile: {
      uid: 'u_cust',
      trades: ['electrician'],
      city: 'Lahore',
      area: 'Model Town',
    },
  });
  assert.equal(builtJobs.length, 2);
  assert.equal(builtJobs[0].id, 'job_cust_1');
  assert.equal(builtJobs[0].roleBadge, 'Your Request');
  assert.equal(builtJobs[1].id, 'job_open_2');
  assert.equal(builtJobs[1].roleBadge, 'Open Nearby Job');

  const detailsFromAlert = resolveNotificationJobDetails({
    notification: { jobId: 'job_cust_1' },
    jobs: [custJob, openJob],
    currentUserId: 'u_cust',
  });
  assert.ok(detailsFromAlert);
  assert.equal(detailsFromAlert.job.id, 'job_cust_1');
  assert.equal(detailsFromAlert.priceLabel, 'Rs. 1,200');
  assert.equal(detailsFromAlert.counterpartLabel, 'Awaiting worker selection');

  const detailsFromFallback = resolveNotificationJobDetails({
    notification: { jobId: '' },
    fallbackJob: openJob,
    jobs: [custJob, openJob],
    currentUserId: 'u_cust',
  });
  assert.ok(detailsFromFallback);
  assert.equal(detailsFromFallback.job.id, 'job_open_2');
  assert.equal(detailsFromFallback.counterpartLabel, 'Customer: Ayesha');

  const missingDetails = resolveNotificationJobDetails({
    notification: { jobId: 'nonexistent_job' },
    fallbackJob: openJob,
    jobs: [custJob, openJob],
    currentUserId: 'u_cust',
  });
  assert.equal(missingDetails, null);
});

test('Pending job draft preserves repair photos and sample preview requests prioritize selected trade', () => {
  const validPhoto = `data:image/jpeg;base64,${'C'.repeat(80)}`;
  const serialized = serializeJobDraftForStorage({
    serviceType: 'plumber',
    scopeItems: ['Leaking tap or mixer repair'],
    description: 'Kitchen mixer leak under cabinet',
    city: 'Lahore',
    area: 'Gulberg III',
    urgency: 'now',
    offeredPrice: 1400,
    siteAccessConfirmed: true,
    equipmentReadyConfirmed: true,
    readinessNote: 'Brass spindle available',
    issuePhotoDataUrls: [validPhoto, 'https://untrusted.example.com/bad.jpg', validPhoto],
  });

  const parsed = parseJobDraftFromStorage(serialized);
  assert.ok(parsed);
  assert.equal(parsed.serviceType, 'plumber');
  assert.equal(parsed.offeredPrice, 1400);
  assert.equal(parsed.siteAccessConfirmed, true);
  assert.equal(parsed.issuePhotoDataUrls?.length, 2);
  assert.equal(parsed.issuePhotoDataUrls?.[0], validPhoto);
  assert.equal(parseJobDraftFromStorage('not-valid-json'), null);

  assert.ok(SAMPLE_PREVIEW_REQUESTS.length >= 3);
  const sortedForElectrician = getSamplePreviewRequests('electrician');
  assert.equal(sortedForElectrician[0].serviceType, 'electrician');
  assert.ok(sortedForElectrician[0].sampleBids.length >= 1);
});

test('computeWeeklyPerformanceSeries aggregates multi-week earnings, deltas, and compact Rupee ticks', () => {
  // Monday Nov 30, 2026 noon local
  const refNow = new Date(2026, 10, 30, 12, 0, 0).getTime();
  const lastWeekWed = new Date(2026, 10, 25, 14, 0, 0).getTime();
  const threeWeeksAgoTue = new Date(2026, 10, 10, 11, 0, 0).getTime();
  const tenWeeksAgo = new Date(2026, 8, 14, 10, 0, 0).getTime();

  const makeJob = (
    id: string,
    agreedPrice: number,
    paymentStatus: 'paid' | 'unpaid',
    updatedAt: number,
    status: ServiceJob['status'] = 'completed'
  ): ServiceJob => ({
    id,
    customerId: 'c1',
    customerName: 'Ayesha',
    serviceType: 'plumber',
    customServiceName: '',
    title: `Plumbing job ${id}`,
    scopeItems: ['Tap fix'],
    description: '',
    city: 'Lahore',
    area: 'DHA Phase 5',
    urgency: 'now',
    scheduledFor: '',
    offeredPrice: agreedPrice,
    status,
    paymentStatus,
    assignedWorkerId: 'w_perf',
    assignedWorkerName: 'Kamran',
    agreedPrice,
    preferredWorkerId: '',
    createdAt: updatedAt,
    updatedAt,
  });

  const jobs: ServiceJob[] = [
    makeJob('p1', 3000, 'paid', refNow),
    makeJob('p2', 1500, 'unpaid', refNow),
    makeJob('p3', 2000, 'paid', lastWeekWed),
    makeJob('p4', 5000, 'paid', threeWeeksAgoTue),
    makeJob('p5', 9999, 'paid', tenWeeksAgo), // Outside 8-week window
    makeJob('p6', 4000, 'unpaid', refNow, 'in_progress'), // Not completed
  ];

  const series = computeWeeklyPerformanceSeries(jobs, refNow, 8);
  assert.equal(series.weeklyBuckets.length, 8);
  assert.equal(series.currentWeekPaid, 3000);
  assert.equal(series.previousWeekPaid, 2000);
  assert.equal(series.weekOverWeekDeltaPct, 50);
  assert.equal(series.totalPeriodPaid, 10000);
  assert.equal(series.totalPeriodPending, 1500);
  assert.equal(series.totalPeriodJobs, 4);
  assert.equal(series.bestWeekTotal, 5000);
  assert.equal(series.maxWeeklyEarnings, 5000);
  assert.equal(series.maxWeeklyJobs, 2);

  const currentBucket = series.weeklyBuckets[series.weeklyBuckets.length - 1];
  assert.equal(currentBucket.weekLabel, 'This Wk');
  assert.equal(currentBucket.paidEarnings, 3000);
  assert.equal(currentBucket.pendingAmount, 1500);
  assert.equal(currentBucket.completedJobsCount, 2);
  assert.equal(currentBucket.avgPerJob, 2250);

  assert.equal(formatCompactRupeeTick(0), '0');
  assert.equal(formatCompactRupeeTick(750), '750');
  assert.equal(formatCompactRupeeTick(2500), '2.5k');
  assert.equal(formatCompactRupeeTick(12000), '12k');
});

test('buildPeriodEarningsReport and formatPeriodEarningsCsv filter by displayed period and total earnings', () => {
  const refNow = new Date(2026, 10, 30, 14, 0, 0).getTime(); // Nov 30, 2026
  const day = 86400000;
  const makeJob = (
    id: string,
    agreedPrice: number,
    paymentStatus: 'paid' | 'unpaid',
    daysAgo: number,
    status: ServiceJob['status'] = 'completed'
  ): ServiceJob => ({
    id,
    customerId: `c_${id}`,
    customerName: `Customer ${id}`,
    serviceType: 'electrician',
    customServiceName: '',
    title: `Electrical Work, ${id}`,
    scopeItems: ['Fix'],
    description: '',
    city: 'Lahore',
    area: 'DHA Phase 5',
    urgency: 'now',
    scheduledFor: '',
    offeredPrice: agreedPrice,
    status,
    paymentStatus,
    paymentMethod: 'cash',
    assignedWorkerId: 'w_csv',
    assignedWorkerName: 'Kamran Ali',
    agreedPrice,
    preferredWorkerId: '',
    createdAt: refNow - daysAgo * day,
    updatedAt: refNow - daysAgo * day,
  });

  const jobs: ServiceJob[] = [
    makeJob('d1', 4500, 'paid', 0),
    makeJob('d2', 1800, 'unpaid', 3),
    makeJob('d3', 3500, 'paid', 10), // Inside 14D & 8W, outside 7D
    makeJob('d4', 5000, 'paid', 21), // Inside 8W, outside 14D
    makeJob('d5', 9000, 'paid', 80), // Outside 8W
    makeJob('d6', 2500, 'unpaid', 1, 'in_progress'), // Not completed
  ];

  const report7 = buildPeriodEarningsReport(jobs, 'daily-7', refNow);
  assert.equal(report7.completedCount, 2);
  assert.equal(report7.paidCount, 1);
  assert.equal(report7.unpaidCount, 1);
  assert.equal(report7.totalPaymentsReceived, 4500);
  assert.equal(report7.pendingPaymentsAmount, 1800);
  assert.equal(report7.totalEarnings, 6300);

  const report14 = buildPeriodEarningsReport(jobs, 'daily-14', refNow);
  assert.equal(report14.completedCount, 3);
  assert.equal(report14.totalPaymentsReceived, 8000);
  assert.equal(report14.totalEarnings, 9800);

  const report8w = buildPeriodEarningsReport(jobs, 'weekly-8', refNow);
  assert.equal(report8w.completedCount, 4);
  assert.equal(report8w.totalPaymentsReceived, 13000);
  assert.equal(report8w.totalEarnings, 14800);

  const csv = formatPeriodEarningsCsv(report7, {
    displayName: 'Kamran Ali',
    workerTitle: 'Master Electrician',
    city: 'Lahore',
    area: 'DHA Phase 5',
  });
  assert.ok(csv.includes('Kaam Worker Earnings Report'));
  assert.ok(csv.includes('Last 7 Days'));
  assert.ok(csv.includes('"Electrical Work, d1"'));
  assert.ok(csv.includes('Total Earnings (PKR): 6300'));
  assert.ok(csv.includes('TOTAL'));
  assert.ok(!csv.includes('d3'));
});

test('OCCASION_THEMES supports Simple, Christmas, Iqbal Day, Quaid-e-Azam Day, Basant, Eid & 14 August cleanly', () => {
  assert.ok(OCCASION_THEME_IDS.includes('simple'));
  assert.ok(OCCASION_THEME_IDS.includes('christmas'));
  assert.ok(OCCASION_THEME_IDS.includes('iqbal_day'));
  assert.ok(OCCASION_THEME_IDS.includes('quaid_day'));
  assert.ok(OCCASION_THEME_IDS.includes('basant'));
  assert.ok(OCCASION_THEME_IDS.includes('eid'));
  assert.ok(OCCASION_THEME_IDS.includes('independence_day'));
  assert.equal(OCCASION_THEME_LIST.length, OCCASION_THEME_IDS.length);

  for (const theme of OCCASION_THEME_LIST) {
    assert.ok(theme.nameEn.trim().length > 0);
    assert.ok(theme.nameUr.trim().length > 0);
    assert.ok(theme.visualSummaryEn.trim().length > 5);
    assert.ok(theme.dashboardHeadingEn.trim().length > 0);
    assert.ok(theme.primaryHex.startsWith('#'));
    assert.equal(theme.swatches.length, 3);
    if (theme.id === 'simple') {
      assert.equal(theme.motif, 'none');
      assert.equal(theme.primaryHex, '#045a3e');
      assert.equal(theme.bannerHeadlineEn, '');
    } else {
      assert.notEqual(theme.motif, 'none');
      assert.ok(theme.bannerHeadlineEn.trim().length > 10);
      assert.ok(theme.bannerHeadlineUr.trim().length > 10);
    }
  }

  assert.equal(isValidOccasionThemeId('christmas'), true);
  assert.equal(isValidOccasionThemeId('basant'), true);
  assert.equal(isValidOccasionThemeId('invalid_theme'), false);
  assert.equal(normalizeOccasionThemeId('iqbal_day'), 'iqbal_day');
  assert.equal(normalizeOccasionThemeId('quaid_day'), 'quaid_day');
  assert.equal(normalizeOccasionThemeId('unknown'), 'simple');
  assert.equal(normalizeOccasionThemeId(null), 'simple');

  const sanitized = sanitizeThemeCustomNote('  Eid Mubarak   to all neighbors! <script>  ');
  assert.ok(!sanitized.includes('  '));
  assert.ok(sanitized.length <= 140);
  const longText = 'A'.repeat(200);
  assert.equal(sanitizeThemeCustomNote(longText).length, 140);
});

test('live toast queue helpers enqueue, deduplicate, dismiss, expire, and resolve counter-bid vs job acceptance UI cleanly', () => {
  const acceptedEvent = {
    id: 'notif_acc_1',
    kind: 'worker_accepted_task' as const,
    title: 'Bilal accepted your task',
    body: 'Confirmed at Rs. 1,500',
    jobId: 'job_10',
    conversationId: '',
    proposedPricePkr: 1500,
    offeredPricePkr: 1500,
    workerName: 'Bilal',
  };

  const counterBidEvent = {
    id: 'notif_bid_1',
    kind: 'worker_offer_received' as const,
    title: 'New Offer fromTariq (Rs. 1,900)',
    body: 'ETA ~20 min (Counter-bid vs Rs. 1,500)',
    jobId: 'job_11',
    conversationId: '',
    isCounterBid: true,
    proposedPricePkr: 1900,
    offeredPricePkr: 1500,
    etaMinutes: 20,
    workerName: 'Tariq',
  };

  let queue = enqueueLiveToastItems([], [acceptedEvent], 1000, 4);
  assert.equal(queue.length, 1);

  queue = enqueueLiveToastItems(queue, [counterBidEvent], 5000, 4);
  assert.equal(queue.length, 2);
  assert.equal(queue[0].id, 'notif_bid_1');

  // Re-enqueueing same id updates timestamp and avoids duplicates
  queue = enqueueLiveToastItems(queue, [acceptedEvent], 8000, 4);
  assert.equal(queue.length, 2);
  assert.equal(queue[0].id, 'notif_acc_1');

  const counterMeta = resolveLiveToastPresentation(counterBidEvent);
  assert.equal(counterMeta.tone, 'amber');
  assert.equal(counterMeta.categoryLabel, 'Counter-Bid Received');
  assert.equal(counterMeta.targetQuery, 'tab=customer&jobId=job_11');

  const accMeta = resolveLiveToastPresentation(acceptedEvent);
  assert.equal(accMeta.tone, 'emerald');
  assert.equal(accMeta.categoryLabel, 'Job Accepted');
  assert.equal(accMeta.targetQuery, 'tab=customer&jobId=job_10');

  const afterPrune = pruneExpiredLiveToasts(queue, 20_000, 14_000);
  assert.deepEqual(
    afterPrune.map((t) => t.id),
    ['notif_acc_1']
  );

  const afterDismiss = dismissLiveToastItem(afterPrune, 'notif_acc_1');
  assert.equal(afterDismiss.length, 0);
});

test('validateReviewInput validates behaviorRating and behaviorComment alongside quality rating', () => {
  const ok = validateReviewInput(5, 'Fixed leak fast', 5, 'Very polite and cleaned workspace.');
  assert.equal(ok.valid, true);
  assert.equal(ok.normalizedRating, 5);
  assert.equal(ok.normalizedBehaviorRating, 5);
  assert.equal(ok.sanitizedBehaviorComment, 'Very polite and cleaned workspace.');

  const legacyOk = validateReviewInput(4, 'Solid service');
  assert.equal(legacyOk.valid, true);
  assert.equal(legacyOk.normalizedBehaviorRating, undefined);

  const badBehavior = validateReviewInput(5, 'Good', 7, 'Too high');
  assert.equal(badBehavior.valid, false);

  const longBehaviorComment = validateReviewInput(5, 'Good', 4, 'x'.repeat(301));
  assert.equal(longBehaviorComment.valid, false);
});

test('SAFETY_CHECKLIST_SECTIONS, normalizePhotoVerificationResult, formatNeighborhoodLabel, and partitionHiredJobs behave accurately', () => {
  assert.equal(SAFETY_CHECKLIST_SECTIONS.length, 3);
  assert.ok(SAFETY_CHECKLIST_SECTIONS.every((s) => s.items.length >= 4));

  const looksCompleted = normalizePhotoVerificationResult('looks_completed', 'Pipe sealed cleanly.');
  assert.equal(looksCompleted.verdict, 'looks_completed');
  assert.equal(looksCompleted.summary, 'Pipe sealed cleanly.');

  const invalidVerdict = normalizePhotoVerificationResult('unknown_state', '');
  assert.equal(invalidVerdict.verdict, 'unclear');
  assert.ok(invalidVerdict.summary.length > 10);

  assert.equal(
    formatNeighborhoodLabel({ area: 'Gulberg III', city: 'Lahore', locationName: '' }),
    'Gulberg III, Lahore'
  );
  assert.equal(
    formatNeighborhoodLabel({ area: 'DHA Phase 5, Lahore', city: 'Lahore', locationName: '' }),
    'DHA Phase 5, Lahore'
  );

  const baseJob = {
    customerId: 'c1',
    customerName: 'Amina',
    serviceType: 'plumber' as const,
    customServiceName: '',
    title: 'Sink Repair',
    scopeItems: ['Fix pipe'],
    description: '',
    city: 'Lahore',
    area: 'Gulberg III',
    urgency: 'today' as const,
    scheduledFor: '',
    offeredPrice: 1200,
    agreedPrice: 1200,
    preferredWorkerId: '',
    assignedWorkerId: '',
    assignedWorkerName: '',
    paymentStatus: 'unpaid' as const,
    createdAt: 1000,
    updatedAt: 1000,
  };

  const part = partitionHiredJobs(
    [
      { ...baseJob, id: 'open_1', status: 'open' },
      { ...baseJob, id: 'acc_1', status: 'accepted', assignedWorkerId: 'w1', assignedWorkerName: 'Tariq' },
      { ...baseJob, id: 'comp_1', status: 'completed', assignedWorkerId: 'w1', assignedWorkerName: 'Tariq' },
    ],
    [
      { ...baseJob, id: 'w_prog_1', status: 'in_progress', assignedWorkerId: 'w2', assignedWorkerName: 'Ali' },
      { ...baseJob, id: 'w_comp_1', status: 'completed', assignedWorkerId: 'w2', assignedWorkerName: 'Ali' },
    ]
  );

  assert.deepEqual(part.openCustomerJobs.map((j) => j.id), ['open_1']);
  assert.deepEqual(part.hiredCustomerJobs.map((j) => j.id), ['acc_1', 'comp_1']);
  assert.deepEqual(part.hiredWorkerJobs.map((j) => j.id), ['w_prog_1', 'w_comp_1']);
  assert.equal(part.activeHiredCount, 2);
  assert.equal(part.completedHiredCount, 2);
});

test('prepareWorkerOfferWritePlan plans create vs update cleanly for withdrawn re-bids and blocks non-open or accepted/declined states', () => {
  const openJob = {
    id: 'job_6848d51fa2e847',
    customerId: 'cust_123',
    status: 'open' as const,
    offeredPrice: 1500,
  };
  const worker = {
    uid: '6OIwCrSpqCXSJC2l031ouzLRuBw2',
    displayName: '  ',
    primaryTrade: 'plumber' as const,
  };

  // Fresh offer -> create mode with sanitized fallback workerName
  const freshPlan = prepareWorkerOfferWritePlan({
    job: openJob,
    worker,
    proposedPrice: 1800,
    etaMinutes: 25,
    note: 'Available with tools',
    expiresAtMs: Date.now() + 20 * 60 * 1000,
    hasExistingOffer: false,
  });
  assert.equal(freshPlan.ok, true);
  if (freshPlan.ok) {
    assert.equal(freshPlan.mode, 'create');
    assert.equal(freshPlan.createFields.workerName, 'Skilled Worker');
    assert.equal(freshPlan.createFields.proposedPrice, 1800);
    assert.equal(freshPlan.createFields.status, 'pending');
  }

  // Withdrawn existing offer -> update mode (never setDoc overwriting createdAt)
  const withdrawnPlan = prepareWorkerOfferWritePlan({
    job: openJob,
    worker: { ...worker, displayName: 'Ustad Tariq' },
    proposedPrice: Number.NaN,
    etaMinutes: 2,
    note: 'Updated rate after re-checking',
    hasExistingOffer: true,
    existingOfferStatus: 'withdrawn',
  });
  assert.equal(withdrawnPlan.ok, true);
  if (withdrawnPlan.ok) {
    assert.equal(withdrawnPlan.mode, 'update');
    assert.equal(withdrawnPlan.updateFields.proposedPrice, 1500);
    assert.equal(withdrawnPlan.updateFields.etaMinutes, 5);
    assert.equal(withdrawnPlan.updateFields.status, 'pending');
  }

  // Declined & accepted offers are cleanly rejected before hitting Firestore
  const declinedPlan = prepareWorkerOfferWritePlan({
    job: openJob,
    worker,
    proposedPrice: 1400,
    etaMinutes: 20,
    note: '',
    hasExistingOffer: true,
    existingOfferStatus: 'declined',
  });
  assert.equal(declinedPlan.ok, false);

  const acceptedPlan = prepareWorkerOfferWritePlan({
    job: openJob,
    worker,
    proposedPrice: 1400,
    etaMinutes: 20,
    note: '',
    hasExistingOffer: true,
    existingOfferStatus: 'accepted',
  });
  assert.equal(acceptedPlan.ok, false);

  // Non-open job is cleanly rejected before hitting Firestore
  const closedJobPlan = prepareWorkerOfferWritePlan({
    job: { ...openJob, status: 'accepted' },
    worker,
    proposedPrice: 1400,
    etaMinutes: 20,
    note: '',
    hasExistingOffer: false,
  });
  assert.equal(closedJobPlan.ok, false);
});

