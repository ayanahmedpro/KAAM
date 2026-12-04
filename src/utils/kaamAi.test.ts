import assert from 'node:assert/strict';
import test from 'node:test';
import type { ServiceJob, WorkerProfile } from '../types/kaam';
import {
  buildCompletedJobHistorySummary,
  buildKaamAiCatalogPricingSnapshot,
  buildKaamAiModelAttemptPlan,
  buildKaamAiSystemInstruction,
  buildKaamAiWorkerProfileContext,
  buildWorkerCompletedHistoryContext,
  detectKaamAiSafetyHazard,
  findEligibleWorkersForKaamAi,
  findHistoryMatchedOpenJobsForWorker,
  findMatchingOpenJobsForWorker,
  getKaamAiTradePricing,
  isExplicitUserConfirmation,
  isWorkerJobSeekingText,
  normalizeKaamAiTrade,
  normalizeWorkerJobTrade,
  pickQuickReplySuggestions,
  sanitizeCreateJobArgs,
  sanitizeGeminiContentsForModel,
  selectDiscoveredJobsForPresentation,
  selectSuggestedForYouJobs,
  type SanitizableGeminiContent,
} from './kaamAi';
import { classifyNonJsonApiFailure, parseApiJsonResponse } from './apiClient';

function makeWorker(overrides: Partial<WorkerProfile> & { uid: string }): WorkerProfile {
  return {
    uid: overrides.uid,
    displayName: overrides.displayName || 'Worker',
    workerTitle: overrides.workerTitle || 'Skilled Worker',
    photoUrl: '',
    primaryTrade: overrides.primaryTrade || 'plumber',
    trades: overrides.trades || [overrides.primaryTrade || 'plumber'],
    city: overrides.city || 'Lahore',
    area: overrides.area || 'Gulberg III',
    baseRate: overrides.baseRate ?? 1200,
    experienceYears: overrides.experienceYears ?? 5,
    bio: 'Reliable service',
    isAvailable: overrides.isAvailable ?? true,
    isVerified: overrides.isVerified ?? false,
    verificationBadgeStatus: overrides.isVerified ? 'verified' : 'unverified',
    createdAt: overrides.createdAt ?? null,
    updatedAt: overrides.updatedAt ?? null,
  };
}

function makeJob(overrides: Partial<ServiceJob> & { id: string }): ServiceJob {
  return {
    id: overrides.id,
    customerId: overrides.customerId || 'cust_1',
    customerName: overrides.customerName || 'Sara Khan',
    serviceType: overrides.serviceType || 'plumber',
    customServiceName: overrides.customServiceName || '',
    title: overrides.title || 'Kitchen sink pipe repair',
    scopeItems: overrides.scopeItems || ['Fix leaking sink pipe'],
    description: overrides.description || 'Water dripping under kitchen sink',
    city: overrides.city || 'Lahore',
    area: overrides.area || 'Gulberg III',
    urgency: overrides.urgency || 'today',
    scheduledFor: overrides.scheduledFor || 'Today',
    offeredPrice: overrides.offeredPrice ?? 1500,
    agreedPrice: overrides.agreedPrice ?? 0,
    status: overrides.status || 'open',
    preferredWorkerId: overrides.preferredWorkerId || '',
    assignedWorkerId: overrides.assignedWorkerId || '',
    assignedWorkerName: overrides.assignedWorkerName || '',
    paymentStatus: 'unpaid',
    siteAccessConfirmed: overrides.siteAccessConfirmed ?? true,
    equipmentReadyConfirmed: overrides.equipmentReadyConfirmed ?? true,
    createdAt: overrides.createdAt ?? 1000,
    updatedAt: overrides.updatedAt ?? 1000,
  };
}

test('normalizeKaamAiTrade maps English, Roman Urdu, and Urdu aliases accurately and rejects unsupported trades', () => {
  assert.equal(normalizeKaamAiTrade('plumber'), 'plumber');
  assert.equal(normalizeKaamAiTrade('Kitchen sink pipe leak'), 'plumber');
  assert.equal(normalizeKaamAiTrade('electrician'), 'electrician');
  assert.equal(normalizeKaamAiTrade('بجلی کا سوئچ بورڈ خراب ہے'), 'electrician');
  assert.equal(normalizeKaamAiTrade('AC Technician'), 'ac_repair');
  assert.equal(normalizeKaamAiTrade('Split AC cooling nahi kar raha'), 'ac_repair');
  assert.equal(normalizeKaamAiTrade('carpenter'), 'carpenter');
  assert.equal(normalizeKaamAiTrade('cleaner'), 'cleaner');
  assert.equal(normalizeKaamAiTrade('ghar ki safai'), 'cleaner');
  assert.equal(normalizeKaamAiTrade('car mechanic'), null);
  assert.equal(normalizeKaamAiTrade('wedding photographer'), null);
});

test('normalizeWorkerJobTrade recognizes all 9 service trades for worker job discovery', () => {
  assert.equal(normalizeWorkerJobTrade('plumber'), 'plumber');
  assert.equal(normalizeWorkerJobTrade('Painter'), 'painter');
  assert.equal(normalizeWorkerJobTrade('رنگ و روغن کا کام'), 'painter');
  assert.equal(normalizeWorkerJobTrade('handyman'), 'handyman');
  assert.equal(normalizeWorkerJobTrade('istri ka kaam'), 'ironer');
  assert.equal(normalizeWorkerJobTrade('استری والا'), 'ironer');
  assert.equal(normalizeWorkerJobTrade('welder / mistri'), 'other');
});

test('findMatchingOpenJobsForWorker returns only valid open jobs matching worker trade, city, and exclusions', () => {
  const jobs: ServiceJob[] = [
    makeJob({
      id: 'job_open_lhr_gulberg',
      serviceType: 'plumber',
      title: 'Fix bathroom tap leak',
      city: 'Lahore',
      area: 'Gulberg III',
      offeredPrice: 1400,
      urgency: 'now',
      status: 'open',
      createdAt: 3000,
    }),
    makeJob({
      id: 'job_open_lhr_direct_to_me',
      serviceType: 'plumber',
      title: 'Direct request: Motor valve install',
      city: 'Lahore',
      area: 'Model Town',
      offeredPrice: 2200,
      preferredWorkerId: 'worker_me',
      status: 'open',
      createdAt: 2000,
    }),
    makeJob({
      id: 'job_open_lhr_direct_to_other',
      serviceType: 'plumber',
      title: 'Direct to another worker',
      city: 'Lahore',
      area: 'DHA Phase 5',
      preferredWorkerId: 'worker_other',
      status: 'open',
    }),
    makeJob({
      id: 'job_my_own_post',
      customerId: 'worker_me',
      serviceType: 'plumber',
      title: 'Self posted job should be excluded',
      city: 'Lahore',
      area: 'Gulberg III',
      status: 'open',
    }),
    makeJob({
      id: 'job_completed',
      serviceType: 'plumber',
      title: 'Already completed',
      city: 'Lahore',
      status: 'completed',
    }),
    makeJob({
      id: 'job_khi_plumber',
      serviceType: 'plumber',
      title: 'Karachi sink drain unblock',
      city: 'Karachi',
      area: 'Clifton',
      status: 'open',
    }),
    makeJob({
      id: 'job_lhr_elec',
      serviceType: 'electrician',
      title: 'UPS wiring check',
      city: 'Lahore',
      area: 'Johar Town',
      status: 'open',
    }),
  ];

  const lhrPlumberResult = findMatchingOpenJobsForWorker(jobs, {
    trade: 'plumber',
    city: 'Lahore',
    area: 'Gulberg III',
    currentUserId: 'worker_me',
  });

  assert.deepEqual(
    lhrPlumberResult.matchedJobs.map((j) => j.id),
    ['job_open_lhr_direct_to_me', 'job_open_lhr_gulberg']
  );
  assert.equal(lhrPlumberResult.matchedJobs[0].isDirectToMe, true);
  assert.equal(lhrPlumberResult.otherCityCount, 1);

  const profileFallback = findMatchingOpenJobsForWorker(jobs, {
    workerProfileTrades: ['electrician'],
    city: 'Lahore',
    currentUserId: 'worker_me',
  });
  assert.deepEqual(
    profileFallback.matchedJobs.map((j) => j.id),
    ['job_lhr_elec']
  );

  const allCitiesResult = findMatchingOpenJobsForWorker(jobs, {
    trade: 'plumber',
    city: 'all',
    currentUserId: 'worker_me',
  });
  assert.equal(allCitiesResult.matchedJobs.length, 3);
  assert.equal(allCitiesResult.otherCityCount, 0);

  const keywordResult = findMatchingOpenJobsForWorker(jobs, {
    includeAllOpen: true,
    keyword: 'UPS wiring',
    currentUserId: 'worker_me',
  });
  assert.deepEqual(
    keywordResult.matchedJobs.map((j) => j.id),
    ['job_lhr_elec']
  );

  const skillAnalyzed = findMatchingOpenJobsForWorker(
    [
      ...jobs,
      makeJob({
        id: 'job_geyser_other',
        serviceType: 'other',
        customServiceName: 'Gas Geyser Setup',
        title: 'Install instant geyser valve and thermostat',
        description: 'Need water pipe fittings and geyser leakage inspection',
        city: 'Lahore',
        area: 'Gulberg III',
        offeredPrice: 2200,
        status: 'open',
      }),
    ],
    {
      workerProfileTrades: ['plumber'],
      workerProfileSkills: {
        workerTitle: 'Master Plumber & Geyser Specialist',
        bio: 'Instant geyser installation, bathroom fittings, water motor, and sink leakage',
        primaryTrade: 'plumber',
        baseRate: 1500,
        experienceYears: 7,
      },
      city: 'Lahore',
      preferredArea: 'Gulberg III',
      currentUserId: 'worker_me',
    }
  );
  assert.ok(skillAnalyzed.matchedJobs.some((j) => j.id === 'job_geyser_other'));
  assert.ok(
    skillAnalyzed.matchedJobs[0].skillMatchReasons.some((r) => /Direct request|Matches your|Near|Skill fit|base rate/i.test(r))
  );

  const curated = selectDiscoveredJobsForPresentation(skillAnalyzed.matchedJobs, [
    'job_open_lhr_gulberg',
    'job_geyser_other',
  ]);
  assert.deepEqual(
    curated.map((j) => j.id),
    ['job_open_lhr_gulberg', 'job_geyser_other']
  );
});

test('getKaamAiTradePricing grounds PKR ranges strictly in service catalog data', () => {
  const plumber = getKaamAiTradePricing('plumber', 1);
  assert.equal(plumber.trade, 'plumber');
  assert.equal(plumber.typicalRangeLabel, 'Rs. 800 – 3,500');
  assert.equal(plumber.recommendedPricePkr, 1200);
  assert.ok(plumber.minFairPricePkr >= 800);
  assert.ok(plumber.maxFairPricePkr >= plumber.recommendedPricePkr);

  const ac = getKaamAiTradePricing('ac_repair', 2);
  assert.equal(ac.trade, 'ac_repair');
  assert.equal(ac.typicalRangeLabel, 'Rs. 1,500 – 5,500');
  assert.ok(ac.recommendedPricePkr >= 2000);
});

test('detectKaamAiSafetyHazard detects gas leak and exposed wiring hazards cleanly', () => {
  const gas = detectKaamAiSafetyHazard('There is a strong gas leak smell near our stove');
  assert.equal(gas.hasHazard, true);
  assert.equal(gas.hazardType, 'gas_leak');
  assert.ok(gas.oneLineTipEn.toLowerCase().includes('gas'));

  const wire = detectKaamAiSafetyHazard('Live exposed wire sparking in bathroom');
  assert.equal(wire.hasHazard, true);
  assert.equal(wire.hazardType, 'exposed_wiring');
  assert.ok(wire.oneLineTipEn.toLowerCase().includes('breaker'));

  const safe = detectKaamAiSafetyHazard('Need AC service in DHA Phase 5 Lahore');
  assert.equal(safe.hasHazard, false);
  assert.equal(safe.hazardType, null);
});

test('findEligibleWorkersForKaamAi filters strictly by availability, trade, and city without inventing workers', () => {
  const workers: WorkerProfile[] = [
    makeWorker({
      uid: 'w1',
      displayName: 'Asif Plumber',
      primaryTrade: 'plumber',
      city: 'Lahore',
      area: 'Gulberg III',
      baseRate: 1200,
      isAvailable: true,
      isVerified: true,
    }),
    makeWorker({
      uid: 'w2',
      displayName: 'Busy Plumber',
      primaryTrade: 'plumber',
      city: 'Lahore',
      area: 'Gulberg III',
      isAvailable: false,
    }),
    makeWorker({
      uid: 'w3',
      displayName: 'Karachi Plumber',
      primaryTrade: 'plumber',
      city: 'Karachi',
      area: 'Clifton',
      isAvailable: true,
    }),
    makeWorker({
      uid: 'w4',
      displayName: 'Lahore Electrician',
      primaryTrade: 'electrician',
      city: 'Lahore',
      area: 'Gulberg III',
      isAvailable: true,
    }),
  ];

  const matched = findEligibleWorkersForKaamAi(workers, {
    trade: 'plumber',
    city: 'Lahore',
    area: 'Gulberg III',
  });
  assert.equal(matched.length, 1);
  assert.equal(matched[0].uid, 'w1');
  assert.equal(matched[0].isVerified, true);

  const empty = findEligibleWorkersForKaamAi(workers, {
    trade: 'carpenter',
    city: 'Lahore',
    area: 'Gulberg III',
  });
  assert.equal(empty.length, 0);
});

test('sanitizeCreateJobArgs validates trade, location, price clamping, and confirmation flag', () => {
  const invalidTrade = sanitizeCreateJobArgs({
    trade: 'dentist',
    city: 'Lahore',
    area: 'Gulberg III',
  });
  assert.equal(invalidTrade.ok, false);

  const valid = sanitizeCreateJobArgs({
    trade: 'AC Technician',
    title: 'Split AC not cooling',
    scopeItems: ['Split AC pressure wash & gas check'],
    description: 'AC blowing warm air in bedroom',
    city: 'Lahore',
    area: 'DHA Phase 5',
    urgency: 'now',
    offeredPricePkr: 2400,
    userConfirmed: true,
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.value.trade, 'ac_repair');
    assert.equal(valid.value.urgency, 'now');
    assert.equal(valid.value.offeredPricePkr, 2400);
    assert.equal(valid.value.userConfirmed, true);
  }
});

test('buildKaamAiSystemInstruction encodes customer and worker discovery rules', () => {
  const workerCtx = buildKaamAiWorkerProfileContext({
    hasWorkerProfile: true,
    workerTitle: 'Master Plumber',
    trades: ['plumber'],
    bio: 'Bathroom pipe fitting and geyser repair',
    experienceYears: 6,
    baseRate: 1400,
    city: 'Lahore',
    area: 'Gulberg III',
    openJobsCount: 4,
  });
  const prompt = buildKaamAiSystemInstruction(undefined, workerCtx, 'worker_discovery');
  assert.ok(prompt.includes('Kaam AI'));
  assert.ok(prompt.includes('create_job'));
  assert.ok(prompt.includes('find_eligible_workers'));
  assert.ok(prompt.includes('notify_workers'));
  assert.ok(prompt.includes('find_open_jobs_for_worker'));
  assert.ok(prompt.includes('curate_worker_job_matches'));
  assert.ok(prompt.includes('ACTIVE MODE: WORKER DISCOVERY MODE'));
  assert.ok(prompt.includes('Master Plumber'));
  assert.ok(prompt.includes('baseRate=Rs.1400'));
  assert.ok(prompt.includes('Never invent workers, open jobs, prices, or availability'));
});

test('isWorkerJobSeekingText identifies worker job searches accurately across languages', () => {
  assert.equal(isWorkerJobSeekingText('I am looking for plumbing work in Lahore'), true);
  assert.equal(isWorkerJobSeekingText('Show me all posted jobs I can perform'), true);
  assert.equal(isWorkerJobSeekingText('Mujhe electrician ka kaam chahiye'), true);
  assert.equal(isWorkerJobSeekingText('میں پلمبر کا کام ڈھونڈ رہا ہوں'), true);
  assert.equal(isWorkerJobSeekingText('My kitchen tap is leaking in Gulberg Lahore'), false);
});

test('isExplicitUserConfirmation distinguishes clear confirmation from problem descriptions', () => {
  assert.equal(isExplicitUserConfirmation('Yes'), true);
  assert.equal(isExplicitUserConfirmation('Confirm and post it'), true);
  assert.equal(isExplicitUserConfirmation('Haan post kar dein'), true);
  assert.equal(isExplicitUserConfirmation('جی ہاں'), true);
  assert.equal(isExplicitUserConfirmation('پوسٹ کریں'), true);
  assert.equal(isExplicitUserConfirmation('My sink is leaking in Gulberg'), false);
  assert.equal(isExplicitUserConfirmation('No, change price to 1500'), false);
});

test('buildKaamAiCatalogPricingSnapshot grounds PKR catalog ranges and real online worker counts', () => {
  const workers: WorkerProfile[] = [
    makeWorker({
      uid: 'w_lhr_1',
      primaryTrade: 'plumber',
      city: 'Lahore',
      area: 'Gulberg III',
      isAvailable: true,
    }),
    makeWorker({
      uid: 'w_lhr_2',
      primaryTrade: 'electrician',
      city: 'Lahore',
      area: 'DHA Phase 5',
      isAvailable: true,
    }),
  ];

  const snapshot = buildKaamAiCatalogPricingSnapshot(workers, {
    city: 'Lahore',
    area: 'Gulberg III',
  });
  assert.match(snapshot, /plumber \(Plumber\): range Rs\. 800 – 3,500/);
  assert.match(snapshot, /1 online in Lahore/);
  assert.match(snapshot, /ac_repair \(AC Technician\): range Rs\. 1,500 – 5,500.*0 online in Lahore/);

  const fullPrompt = buildKaamAiSystemInstruction(snapshot);
  assert.ok(fullPrompt.includes('Verified Kaam Catalog Rates & Live Availability'));
});

test('pickQuickReplySuggestions provides contextual bilingual quick replies for customers and workers', () => {
  const enConfirm = pickQuickReplySuggestions({
    lastAssistantText: 'Summary: Plumber in Gulberg III for Rs. 1,200. Please confirm to post.',
    hasPostedOutcome: false,
    sending: false,
  });
  assert.equal(enConfirm.some((c) => c.isConfirm === true && /Post/i.test(c.label)), true);

  const romanConfirm = pickQuickReplySuggestions({
    lastAssistantText: 'Summary: AC Technician DHA Phase 5 mein Rs. 2,000. Kya mein job post kar dein?',
    hasPostedOutcome: false,
    sending: false,
  });
  assert.equal(romanConfirm.some((c) => c.isConfirm === true && /Post/i.test(c.label)), true);

  const urduConfirm = pickQuickReplySuggestions({
    lastAssistantText: 'خلاصہ: الیکٹریشن جوہر ٹاؤن میں Rs. 1,500۔ کیا ہم جاب پوسٹ کریں؟',
    hasPostedOutcome: false,
    sending: false,
  });
  assert.equal(urduConfirm.some((c) => c.isConfirm === true && /پوسٹ/.test(c.label)), true);

  const workerEn = pickQuickReplySuggestions({
    lastAssistantText:
      'Welcome! To view live plumbing jobs currently posted on Kaam, please sign in below.',
    hasPostedOutcome: false,
    sending: false,
    isWorkerSearchMode: true,
  });
  assert.equal(workerEn.some((c) => c.isConfirm === true), false);
  assert.equal(workerEn.some((c) => /Show All Cities/i.test(c.label)), true);

  const workerRoman = pickQuickReplySuggestions({
    lastAssistantText: 'Lahore mein plumber ke 2 open kaam maujood hain:',
    hasPostedOutcome: false,
    sending: false,
    isWorkerSearchMode: true,
  });
  assert.equal(workerRoman.some((c) => /Tamam Shehron/i.test(c.label)), true);

  const workerUrdu = pickQuickReplySuggestions({
    lastAssistantText: 'لاہور میں پلمبر کے 2 اوپن کام موجود ہیں:',
    hasPostedOutcome: false,
    sending: false,
    isWorkerSearchMode: true,
  });
  assert.equal(workerUrdu.some((c) => /شہروں/.test(c.label)), true);

  const hidden = pickQuickReplySuggestions({
    lastAssistantText: 'Posted!',
    hasPostedOutcome: true,
    sending: false,
  });
  assert.deepEqual(hidden, []);
});

test('sanitizeGeminiContentsForModel strips thought parts and thoughtSignature on cross-model fallback', () => {
  const history: SanitizableGeminiContent[] = [
    { role: 'user', parts: [{ text: 'Sink is leaking' }] },
    {
      role: 'model' as const,
      parts: [
        { thought: true, text: 'Internal thinking...' },
        {
          functionCall: { id: 'c1', name: 'get_trade_pricing', args: { trade: 'plumber' } },
          thoughtSignature: 'EpYICp...',
        },
      ],
    },
    {
      role: 'user' as const,
      parts: [{ functionResponse: { id: 'c1', name: 'get_trade_pricing', response: { ok: true } } }],
    },
  ];

  const unchanged = sanitizeGeminiContentsForModel(history, false);
  assert.equal(unchanged[1].parts.length, 2);
  assert.equal(unchanged[1].parts[1].thoughtSignature, 'EpYICp...');

  const stripped = sanitizeGeminiContentsForModel(history, true);
  assert.equal(stripped.length, 3);
  assert.equal(stripped[1].parts.length, 1);
  assert.equal('thoughtSignature' in stripped[1].parts[0], false);
  assert.deepEqual(stripped[1].parts[0].functionCall, {
    id: 'c1',
    name: 'get_trade_pricing',
    args: { trade: 'plumber' },
  });
});

test('findHistoryMatchedOpenJobsForWorker and selectSuggestedForYouJobs cross-reference completed work history', () => {
  const completedJobs: ServiceJob[] = [
    makeJob({
      id: 'past-geyser-1',
      serviceType: 'plumber',
      title: 'Instant Gas Geyser Thermostat & Pipe Repair',
      scopeItems: ['Replace geyser thermostat', 'Seal hot water pipe'],
      city: 'Lahore',
      area: 'Gulberg III',
      offeredPrice: 2200,
      agreedPrice: 2200,
      status: 'completed',
      assignedWorkerId: 'w_me',
      customerId: 'cust_past_1',
    }),
  ];

  const openJobs: ServiceJob[] = [
    makeJob({
      id: 'open-geyser-similar',
      serviceType: 'plumber',
      title: 'Gas Geyser Ignition & Valve Leak Repair',
      description: 'Need thermostat check and hot water line valve sealing.',
      scopeItems: ['Geyser thermostat check', 'Hot water valve'],
      city: 'Lahore',
      area: 'Gulberg III',
      offeredPrice: 2500,
      status: 'open',
      customerId: 'cust_new_1',
    }),
    makeJob({
      id: 'open-ac-unrelated',
      serviceType: 'ac_repair',
      title: 'Split AC Master Service',
      description: 'AC cooling coil freezing and compressor noise',
      scopeItems: ['AC gas topup', 'Filter cleaning'],
      city: 'Lahore',
      area: 'DHA Phase 5',
      offeredPrice: 2800,
      status: 'open',
      customerId: 'cust_new_2',
    }),
  ];

  const summary = buildCompletedJobHistorySummary(completedJobs);
  assert.equal(summary.length, 1);
  assert.equal(summary[0].settledPricePkr, 2200);

  const historyMatches = findHistoryMatchedOpenJobsForWorker(openJobs, completedJobs, {
    currentUserId: 'w_me',
    preferredCity: 'Lahore',
    preferredArea: 'Gulberg III',
  });
  assert.equal(historyMatches.length, 1);
  assert.equal(historyMatches[0].job.id, 'open-geyser-similar');
  assert.equal(historyMatches[0].similarPastJobTitle, 'Instant Gas Geyser Thermostat & Pipe Repair');
  assert.equal(historyMatches[0].matchConfidence, 'high');
  assert.match(historyMatches[0].reason, /Similar to/);

  const historyCtx = buildWorkerCompletedHistoryContext(completedJobs);
  assert.match(historyCtx, /Instant Gas Geyser Thermostat/);

  const profileCtx = buildKaamAiWorkerProfileContext({
    hasWorkerProfile: true,
    workerTitle: 'Master Plumber',
    trades: ['plumber'],
    completedJobs,
  });
  assert.match(profileCtx, /completedJobHistory \(1\)/);

  const selected = selectSuggestedForYouJobs(
    historyMatches.map((m) => m.job),
    [
      {
        jobId: 'open-geyser-similar',
        similarPastJobTitle: 'Instant Gas Geyser Thermostat & Pipe Repair',
        reason: 'Directly matches your past Gulberg III geyser thermostat repair.',
        matchConfidence: 'high',
      },
    ]
  );
  assert.equal(selected.length, 1);
  assert.equal(selected[0].job.id, 'open-geyser-similar');
  assert.match(selected[0].reason, /Directly matches/);
});

test('parseApiJsonResponse handles Vercel NOT_FOUND 404 text, HTML gateway responses, and structured JSON cleanly', async () => {
  const edge404 = classifyNonJsonApiFailure({
    rawText: 'The page could not be found NOT_FOUND bom1::qnxkr-1796324853538-fd7c1d4ad580',
    status: 404,
    endpointLabel: 'Kaam AI',
  });
  assert.equal(edge404.errorCode, 'ENDPOINT_NOT_FOUND');
  assert.match(edge404.errorMessage, /HTTP 404/);
  assert.doesNotMatch(edge404.errorMessage, /qnxkr-1796324853538/);

  const html502 = classifyNonJsonApiFailure({
    rawText: '<!doctype html><html><body>502 Bad Gateway</body></html>',
    status: 502,
    endpointLabel: 'Voice Transcription',
  });
  assert.equal(html502.errorCode, 'GATEWAY_UNAVAILABLE');
  assert.match(html502.errorMessage, /HTTP 502/);

  const vercelRes = new Response(
    'The page could not be found NOT_FOUND bom1::qnxkr-1796324853538-fd7c1d4ad580',
    { status: 404, headers: { 'Content-Type': 'text/plain' } }
  );
  const parsed404 = await parseApiJsonResponse(vercelRes, 'Kaam AI');
  assert.equal(parsed404.ok, false);
  assert.equal(parsed404.errorCode, 'ENDPOINT_NOT_FOUND');

  const okRes = new Response(JSON.stringify({ ok: true, transcript: 'Kitchen tap leaking' }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
  const parsedOk = await parseApiJsonResponse<{ ok: boolean; transcript: string }>(
    okRes,
    'Voice Transcription'
  );
  assert.equal(parsedOk.ok, true);
  assert.equal(parsedOk.data?.transcript, 'Kitchen tap leaking');
});

test('buildKaamAiModelAttemptPlan prioritizes low-latency primary model, honors cooldown, and bounds attempt timeouts', () => {
  const normalPlan = buildKaamAiModelAttemptPlan({
    fastModel: 'gemini-3.1-flash-lite',
    fallbackModel: 'gemini-4-hydrogen',
    wantStream: true,
    fastModelCooldownActive: false,
    fastTimeoutMs: 20_000,
    fallbackTimeoutMs: 22_000,
  });

  assert.equal(normalPlan.length, 3);
  assert.equal(normalPlan[0].model, 'gemini-3.1-flash-lite');
  assert.equal(normalPlan[0].stream, true);
  assert.equal(normalPlan[0].timeoutMs, 20_000);
  assert.equal(normalPlan[1].model, 'gemini-4-hydrogen');
  assert.equal(normalPlan[1].stripThought, false);
  assert.equal(normalPlan[2].model, 'gemini-3.1-flash-lite');
  assert.equal(normalPlan[2].stripThought, false);

  const cooldownPlan = buildKaamAiModelAttemptPlan({
    fastModel: 'gemini-3.1-flash-lite',
    fallbackModel: 'gemini-4-hydrogen',
    wantStream: true,
    fastModelCooldownActive: true,
    fastTimeoutMs: 20_000,
    fallbackTimeoutMs: 22_000,
  });

  assert.equal(cooldownPlan.length, 2);
  assert.equal(cooldownPlan[0].model, 'gemini-4-hydrogen');
  assert.equal(cooldownPlan[0].stream, true);
  assert.equal(cooldownPlan[1].model, 'gemini-3.1-flash-lite');
  assert.ok(cooldownPlan.reduce((sum, s) => sum + s.timeoutMs + s.backoffMs, 0) < 48_000);
});






