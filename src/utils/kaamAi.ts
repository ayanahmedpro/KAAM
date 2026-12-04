import { CORE_SERVICES, SERVICE_BY_ID } from '../data/services';
import type {
  JobReview,
  JobUrgency,
  ServiceJob,
  ServiceTradeId,
  WorkerProfile,
} from '../types/kaam';
import {
  buildStructuredJobTitle,
  computeFairPriceHint,
  filterAndRankWorkers,
  formatCurrencyRs,
  isWorkerVerifiedBadge,
  sanitizeText,
} from './kaamLogic';

export type KaamAiTradeId = 'plumber' | 'electrician' | 'carpenter' | 'cleaner' | 'ac_repair';

export const KAAM_AI_SUPPORTED_TRADES: readonly KaamAiTradeId[] = [
  'plumber',
  'electrician',
  'carpenter',
  'cleaner',
  'ac_repair',
] as const;

export const KAAM_AI_TRADE_LABELS: Record<KaamAiTradeId, { en: string; ur: string }> = {
  plumber: { en: 'Plumber', ur: 'پلمبر' },
  electrician: { en: 'Electrician', ur: 'الیکٹریشن' },
  carpenter: { en: 'Carpenter', ur: 'بڑھئی' },
  cleaner: { en: 'House Cleaning', ur: 'گھر کی صفائی' },
  ac_repair: { en: 'AC Technician', ur: 'اے سی ٹیکنیشن' },
};

const TRADE_ALIAS_MAP: Array<{ trade: KaamAiTradeId; patterns: RegExp[] }> = [
  {
    trade: 'ac_repair',
    patterns: [
      /^ac_repair$/i,
      /\bac\b/i,
      /a\.c\./i,
      /air\s*condition/i,
      /\bsplit\b/i,
      /\bhvac\b/i,
      /\bcooling\b/i,
      /\bfridge\b/i,
      /\brefrigerator\b/i,
      /washing\s*machine/i,
      /اے\s*سی/,
    ],
  },
  {
    trade: 'plumber',
    patterns: [
      /^plumber$/i,
      /\bplumb/i,
      /\bpipe\b/i,
      /\bsink\b/i,
      /\btap\b/i,
      /\bnalka\b/i,
      /\bflush\b/i,
      /\bgutter\b/i,
      /\bwater\s*motor\b/i,
      /پلمبر/,
      /نلکا/,
      /پائپ/,
    ],
  },
  {
    trade: 'electrician',
    patterns: [
      /^electrician$/i,
      /\belectric/i,
      /\bwiring\b/i,
      /\bwire\b/i,
      /\bbreaker\b/i,
      /\bswitch\b/i,
      /\bsocket\b/i,
      /\bups\b/i,
      /\bfan\b/i,
      /\bbijli\b/i,
      /الیکٹریشن/,
      /بجلی/,
      /سوئچ/,
    ],
  },
  {
    trade: 'carpenter',
    patterns: [
      /^carpenter$/i,
      /\bcarpent/i,
      /\bwood/i,
      /\bdoor\b/i,
      /\bhinge\b/i,
      /\bcabinet\b/i,
      /\bcupboard\b/i,
      /\bfurniture\b/i,
      /\block\b/i,
      /\bbarhai\b/i,
      /بڑھئی/,
      /لکڑی/,
      /دروازہ/,
    ],
  },
  {
    trade: 'cleaner',
    patterns: [
      /^cleaner$/i,
      /\bclean/i,
      /\bsafai\b/i,
      /\bmop\b/i,
      /\bwashing\b/i,
      /\bdeep\s*clean/i,
      /\bhouse\s*keep/i,
      /صفائی/,
    ],
  },
];

const EXTRA_WORKER_TRADE_ALIAS_MAP: Array<{ trade: ServiceTradeId; patterns: RegExp[] }> = [
  {
    trade: 'painter',
    patterns: [/^painter$/i, /\bpaint(er|ing)?\b/i, /\brang\b/i, /\bwhitewash\b/i, /پینٹر/, /رنگ/],
  },
  {
    trade: 'handyman',
    patterns: [
      /^handyman$/i,
      /\bhandyman\b/i,
      /\bdrill(ing)?\b/i,
      /\bmounting\b/i,
      /\bgeneral\s*repair\b/i,
      /عام\s*مرمت/,
    ],
  },
  {
    trade: 'ironer',
    patterns: [
      /^ironer$/i,
      /\biron(er|man|ing)?\b/i,
      /\bpress(ing)?\b/i,
      /\bistri\b/i,
      /استری/,
    ],
  },
  {
    trade: 'other',
    patterns: [
      /^other$/i,
      /\bmason\b/i,
      /\bmistri\b/i,
      /\btile\b/i,
      /\bwelder\b/i,
      /\bwelding\b/i,
      /\bgardener\b/i,
      /\bmali\b/i,
      /\bmover/i,
      /\bshifting\b/i,
      /\bsolar\b/i,
      /\bpest\b/i,
      /مستری/,
      /ویلڈر/,
      /مالی/,
    ],
  },
];

const ALL_SERVICE_TRADE_IDS: readonly ServiceTradeId[] = [
  'plumber',
  'electrician',
  'carpenter',
  'cleaner',
  'ac_repair',
  'painter',
  'handyman',
  'ironer',
  'other',
] as const;

export function normalizeKaamAiTrade(raw: unknown): KaamAiTradeId | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if ((KAAM_AI_SUPPORTED_TRADES as readonly string[]).includes(trimmed)) {
    return trimmed as KaamAiTradeId;
  }
  const lower = trimmed.toLowerCase();
  for (const entry of TRADE_ALIAS_MAP) {
    if (entry.patterns.some((rx) => rx.test(lower) || rx.test(trimmed))) {
      return entry.trade;
    }
  }
  return null;
}

export function normalizeWorkerJobTrade(raw: unknown): ServiceTradeId | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if ((ALL_SERVICE_TRADE_IDS as readonly string[]).includes(trimmed)) {
    return trimmed as ServiceTradeId;
  }
  const core = normalizeKaamAiTrade(trimmed);
  if (core) return core;
  const lower = trimmed.toLowerCase();
  for (const entry of EXTRA_WORKER_TRADE_ALIAS_MAP) {
    if (entry.patterns.some((rx) => rx.test(lower) || rx.test(trimmed))) {
      return entry.trade;
    }
  }
  return null;
}

export interface KaamAiTradePricingInfo {
  trade: KaamAiTradeId;
  tradeNameEn: string;
  tradeNameUr: string;
  typicalRangeLabel: string;
  suggestedStartPricePkr: number;
  minFairPricePkr: number;
  recommendedPricePkr: number;
  maxFairPricePkr: number;
  oneLineExplanation: string;
}

export function getKaamAiTradePricing(
  trade: KaamAiTradeId,
  scopeCount = 1,
  customOfferPkr?: number
): KaamAiTradePricingInfo {
  const def = SERVICE_BY_ID[trade] || CORE_SERVICES[0];
  const hint = computeFairPriceHint(
    trade as ServiceTradeId,
    Math.max(1, Math.min(10, Math.round(scopeCount || 1))),
    customOfferPkr && Number.isFinite(customOfferPkr) ? customOfferPkr : def.suggestedStartPrice
  );
  const label = KAAM_AI_TRADE_LABELS[trade];
  return {
    trade,
    tradeNameEn: label.en,
    tradeNameUr: label.ur,
    typicalRangeLabel: def.typicalRangeLabel,
    suggestedStartPricePkr: def.suggestedStartPrice,
    minFairPricePkr: hint.minFairPrice,
    recommendedPricePkr: hint.recommendedPrice,
    maxFairPricePkr: hint.maxFairPrice,
    oneLineExplanation: `${label.en} visits typically start at ${formatCurrencyRs(
      hint.minFairPrice
    )}–${formatCurrencyRs(hint.maxFairPrice)} (${def.typicalRangeLabel} overall depending on parts and job size).`,
  };
}

export interface SafetyHazardAlert {
  hasHazard: boolean;
  hazardType: 'gas_leak' | 'exposed_wiring' | 'water_electric' | null;
  oneLineTipEn: string;
  oneLineTipUr: string;
}

export function detectKaamAiSafetyHazard(text: string): SafetyHazardAlert {
  const raw = (text || '').trim();
  const lower = raw.toLowerCase();

  if (
    /gas\s*leak|sui\s*gas|gas\s*smell|gas\s*ki\s*boo|گیس\s*لیک|گیس\s*کی\s*بو/.test(lower) ||
    /گیس\s*لیک|گیس\s*کی\s*بو/.test(raw)
  ) {
    return {
      hasHazard: true,
      hazardType: 'gas_leak',
      oneLineTipEn:
        'Safety first: turn off the main gas valve, open windows, and avoid switches or flames right now.',
      oneLineTipUr:
        'حفاظتی ہدایت: فوراً گیس کا مین والو بند کریں، کھڑکیاں کھولیں، اور ماچس یا بجلی کے سوئچ نہ چلائیں۔',
    };
  }

  if (
    /exposed\s*wir|live\s*wire|bare\s*wire|spark|short\s*circuit|electric\s*shock|current\s*(aa|lag)|nangi\s*taar|chingari|کرنٹ|چنگاری|ننگی\s*تار/.test(
      lower
    ) ||
    /کرنٹ|چنگاری|ننگی\s*تار/.test(raw)
  ) {
    return {
      hasHazard: true,
      hazardType: 'exposed_wiring',
      oneLineTipEn:
        'Safety first: switch off the main breaker immediately and do not touch any exposed or sparking wires.',
      oneLineTipUr:
        'حفاظتی ہدایت: فوراً مین بریکر بند کر دیں اور کھلی یا چنگاری والی تاروں کو ہاتھ نہ لگائیں۔',
    };
  }

  if (
    /(water|geyser|motor|tank).*(shock|current|spark)|(shock|current|spark).*(water|geyser|motor|tap)/.test(
      lower
    )
  ) {
    return {
      hasHazard: true,
      hazardType: 'water_electric',
      oneLineTipEn:
        'Safety first: turn off the power supply to the wet appliance or motor before going near it.',
      oneLineTipUr:
        'حفاظتی ہدایت: گیلے آلات یا واٹر موٹر کے قریب جانے سے پہلے اس کی بجلی بند کر دیں۔',
    };
  }

  return {
    hasHazard: false,
    hazardType: null,
    oneLineTipEn: '',
    oneLineTipUr: '',
  };
}

export interface KaamAiEligibleWorker {
  uid: string;
  displayName: string;
  workerTitle: string;
  city: string;
  area: string;
  baseRate: number;
  isVerified: boolean;
  isAvailable: boolean;
  areaMatchScore: number;
}

export function findEligibleWorkersForKaamAi(
  workers: WorkerProfile[],
  params: {
    trade: KaamAiTradeId;
    city: string;
    area: string;
    excludeUserId?: string;
    reviews?: JobReview[];
    limit?: number;
  }
): KaamAiEligibleWorker[] {
  const cleanCity = sanitizeText(params.city || '', 60).toLowerCase();
  const cleanArea = sanitizeText(params.area || '', 100);
  const limit = Math.min(25, Math.max(1, Math.round(params.limit || 10)));

  const eligiblePool = workers.filter((w) => {
    if (!w || !w.uid || !w.isAvailable) return false;
    if (params.excludeUserId && w.uid === params.excludeUserId) return false;
    if (cleanCity && (w.city || '').trim().toLowerCase() !== cleanCity) {
      return false;
    }
    return true;
  });

  const ranked = filterAndRankWorkers(
    eligiblePool,
    params.trade as ServiceTradeId,
    params.city || '',
    cleanArea,
    false,
    'match',
    params.reviews || [],
    false
  );

  return ranked.slice(0, limit).map((w) => ({
    uid: w.uid,
    displayName: sanitizeText(w.displayName || 'Skilled Worker', 80),
    workerTitle: sanitizeText(w.workerTitle || KAAM_AI_TRADE_LABELS[params.trade].en, 80),
    city: sanitizeText(w.city || '', 60),
    area: sanitizeText(w.area || '', 100),
    baseRate: Math.round(Number(w.baseRate || 0)),
    isVerified: isWorkerVerifiedBadge(w),
    isAvailable: Boolean(w.isAvailable),
    areaMatchScore: w.areaMatchScore,
  }));
}

export interface KaamAiMatchedOpenJob {
  id: string;
  serviceType: ServiceTradeId;
  tradeLabelEn: string;
  title: string;
  description: string;
  scopeItems: string[];
  city: string;
  area: string;
  offeredPrice: number;
  urgency: JobUrgency;
  scheduledFor: string;
  customerName: string;
  isDirectToMe: boolean;
  siteAccessConfirmed: boolean;
  equipmentReadyConfirmed: boolean;
  matchScore: number;
  skillMatchReasons: string[];
}

export interface KaamAiWorkerProfileSkills {
  workerTitle?: string;
  bio?: string;
  primaryTrade?: ServiceTradeId;
  baseRate?: number;
  experienceYears?: number;
}

export interface KaamAiWorkerJobSearchParams {
  trade?: unknown;
  trades?: unknown[];
  workerProfileTrades?: ServiceTradeId[];
  workerProfileSkills?: KaamAiWorkerProfileSkills;
  city?: unknown;
  area?: unknown;
  preferredCity?: string;
  preferredArea?: string;
  keyword?: unknown;
  includeAllOpen?: unknown;
  currentUserId?: string;
  limit?: number;
}

export interface KaamAiWorkerJobSearchResult {
  matchedJobs: KaamAiMatchedOpenJob[];
  totalOpenScanned: number;
  otherCityCount: number;
  appliedTrades: ServiceTradeId[];
  appliedCity: string;
  appliedArea: string;
}

function readJobTimestampMs(value: unknown): number {
  if (typeof value === 'number') return value;
  if (value instanceof Date) return value.getTime();
  if (value && typeof value === 'object') {
    const maybe = value as { toMillis?: () => number; seconds?: number };
    if (typeof maybe.toMillis === 'function') return maybe.toMillis();
    if (typeof maybe.seconds === 'number') return maybe.seconds * 1000;
  }
  return 0;
}

function jobMatchesWorkerTrades(
  job: Pick<ServiceJob, 'serviceType' | 'customServiceName'>,
  targetTrades: ServiceTradeId[]
): boolean {
  if (targetTrades.length === 0) return true;
  if (targetTrades.includes(job.serviceType)) return true;
  if (
    job.serviceType === 'other' &&
    (targetTrades.includes('painter') || targetTrades.includes('handyman'))
  ) {
    return true;
  }
  return false;
}

const SKILL_STOP_WORDS = new Set([
  'with',
  'and',
  'for',
  'the',
  'all',
  'your',
  'work',
  'service',
  'services',
  'skilled',
  'expert',
  'experienced',
  'years',
  'home',
  'house',
  'repair',
  'kaam',
  'reliable',
  'fast',
]);

function extractWorkerSkillTokens(skills?: KaamAiWorkerProfileSkills): string[] {
  if (!skills) return [];
  const raw = `${skills.workerTitle || ''} ${skills.bio || ''}`.toLowerCase();
  const tokens = raw.match(/[a-z0-9]{3,}/g) || [];
  return Array.from(new Set(tokens.filter((tok) => !SKILL_STOP_WORDS.has(tok)))).slice(0, 12);
}

export function findMatchingOpenJobsForWorker(
  jobs: ServiceJob[],
  params: KaamAiWorkerJobSearchParams
): KaamAiWorkerJobSearchResult {
  const includeAllOpen = params.includeAllOpen === true;
  const requestedTradesSet = new Set<ServiceTradeId>();

  if (!includeAllOpen) {
    const rawTrades: unknown[] = [
      ...(Array.isArray(params.trades) ? params.trades : []),
      ...(params.trade !== undefined ? [params.trade] : []),
    ];
    for (const rawItem of rawTrades) {
      const normalized = normalizeWorkerJobTrade(rawItem);
      if (normalized) {
        requestedTradesSet.add(normalized);
      }
    }
    if (requestedTradesSet.size === 0 && Array.isArray(params.workerProfileTrades)) {
      for (const profileTrade of params.workerProfileTrades) {
        if ((ALL_SERVICE_TRADE_IDS as readonly string[]).includes(profileTrade)) {
          requestedTradesSet.add(profileTrade);
        }
      }
    }
    if (
      requestedTradesSet.size === 0 &&
      params.workerProfileSkills?.primaryTrade &&
      (ALL_SERVICE_TRADE_IDS as readonly string[]).includes(params.workerProfileSkills.primaryTrade)
    ) {
      requestedTradesSet.add(params.workerProfileSkills.primaryTrade);
    }
  }

  const appliedTrades = Array.from(requestedTradesSet);
  const profileTradesSet = new Set<ServiceTradeId>([
    ...(Array.isArray(params.workerProfileTrades) ? params.workerProfileTrades : []),
    ...(params.workerProfileSkills?.primaryTrade ? [params.workerProfileSkills.primaryTrade] : []),
  ]);
  const skillTokens = extractWorkerSkillTokens(params.workerProfileSkills);
  const rawCity = typeof params.city === 'string' ? sanitizeText(params.city, 60) : '';
  const allCitiesRequested = /^(all|any|pakistan|everywhere|tamam|sab)$/i.test(rawCity);
  const filterCity = allCitiesRequested ? '' : rawCity;
  const rawArea = typeof params.area === 'string' ? sanitizeText(params.area, 100) : '';
  const boostCity = (filterCity || params.preferredCity || '').trim().toLowerCase();
  const boostArea = (rawArea || params.preferredArea || '').trim().toLowerCase();
  const keyword =
    typeof params.keyword === 'string' ? sanitizeText(params.keyword, 100).toLowerCase() : '';
  const workerBaseRate =
    typeof params.workerProfileSkills?.baseRate === 'number' &&
    params.workerProfileSkills.baseRate > 0
      ? Math.round(params.workerProfileSkills.baseRate)
      : 0;
  const limit = Math.min(25, Math.max(1, Math.round(params.limit || 20)));

  const visibleOpenJobs = jobs.filter((job) => {
    if (!job || job.status !== 'open') return false;
    if (params.currentUserId && job.customerId === params.currentUserId) return false;
    if (
      job.preferredWorkerId &&
      job.preferredWorkerId.trim() !== '' &&
      job.preferredWorkerId !== params.currentUserId
    ) {
      return false;
    }
    return true;
  });

  const tradeAndKeywordMatches = visibleOpenJobs.filter((job) => {
    const haystack = [
      job.title,
      job.description,
      job.customServiceName || '',
      job.area,
      job.city,
      ...(job.scopeItems || []),
    ]
      .join(' ')
      .toLowerCase();

    const tradeFits = jobMatchesWorkerTrades(job, appliedTrades);
    const skillTextFits =
      appliedTrades.length > 0 &&
      job.serviceType === 'other' &&
      skillTokens.some((tok) => haystack.includes(tok));

    if (!tradeFits && !skillTextFits) return false;

    if (keyword) {
      const tokens = keyword.split(/[\s,]+/).filter((t) => t.length >= 2);
      if (tokens.length > 0 && !tokens.some((tok) => haystack.includes(tok))) {
        return false;
      }
    }
    return true;
  });

  const normFilterCity = filterCity.toLowerCase();
  const cityFiltered = normFilterCity
    ? tradeAndKeywordMatches.filter((job) => (job.city || '').trim().toLowerCase() === normFilterCity)
    : tradeAndKeywordMatches;

  const otherCityCount = normFilterCity
    ? Math.max(0, tradeAndKeywordMatches.length - cityFiltered.length)
    : 0;

  const scored = cityFiltered
    .map((job) => {
      const isDirectToMe = Boolean(
        params.currentUserId && job.preferredWorkerId === params.currentUserId
      );
      const jCity = (job.city || '').trim().toLowerCase();
      const jArea = (job.area || '').trim().toLowerCase();
      const haystack = [
        job.title,
        job.description,
        job.customServiceName || '',
        ...(job.scopeItems || []),
      ]
        .join(' ')
        .toLowerCase();
      const tradeLabelEn =
        job.serviceType === 'other' && job.customServiceName?.trim()
          ? sanitizeText(job.customServiceName, 60)
          : SERVICE_BY_ID[job.serviceType]?.nameEn || job.serviceType;

      let score = 0;
      const skillMatchReasons: string[] = [];

      if (isDirectToMe) {
        score += 50;
        skillMatchReasons.push('Direct request sent to you');
      }
      if (profileTradesSet.has(job.serviceType)) {
        score += 20;
        skillMatchReasons.push(`Matches your ${tradeLabelEn} skill`);
      } else if (appliedTrades.includes(job.serviceType)) {
        score += 14;
        skillMatchReasons.push(`Matches ${tradeLabelEn}`);
      }

      const matchedSkillTokens = skillTokens.filter((tok) => haystack.includes(tok));
      if (matchedSkillTokens.length > 0) {
        score += Math.min(24, matchedSkillTokens.length * 10);
        skillMatchReasons.push(`Skill fit: ${matchedSkillTokens.slice(0, 2).join(', ')}`);
      }

      if (boostArea && jArea) {
        if (jArea.includes(boostArea) || boostArea.includes(jArea)) {
          score += 15;
          skillMatchReasons.push(`Near ${job.area}`);
        } else {
          const areaTokens = boostArea.split(/[\s,]+/).filter((tok) => tok.length >= 3);
          if (areaTokens.some((tok) => jArea.includes(tok))) {
            score += 8;
            skillMatchReasons.push(`Near ${job.area}`);
          }
        }
      }
      if (boostCity && jCity === boostCity) {
        score += 10;
        if (!skillMatchReasons.some((r) => r.startsWith('Near '))) {
          skillMatchReasons.push(`In ${job.city}`);
        }
      }

      const offeredPrice = Math.round(Number(job.offeredPrice || 0));
      if (workerBaseRate > 0 && offeredPrice >= workerBaseRate) {
        score += 6;
        skillMatchReasons.push(`Meets your ${formatCurrencyRs(workerBaseRate)} base rate`);
      }

      if (job.urgency === 'now') score += 4;
      else if (job.urgency === 'today') score += 2;

      return {
        rawCreatedMs: readJobTimestampMs(job.createdAt),
        item: {
          id: job.id,
          serviceType: job.serviceType,
          tradeLabelEn,
          title: sanitizeText(job.title || `${tradeLabelEn} Request`, 120),
          description: sanitizeText(job.description || '', 240),
          scopeItems: (job.scopeItems || []).map((s) => sanitizeText(s, 100)).filter(Boolean),
          city: sanitizeText(job.city || '', 60),
          area: sanitizeText(job.area || '', 100),
          offeredPrice,
          urgency: job.urgency || 'today',
          scheduledFor: sanitizeText(job.scheduledFor || '', 40),
          customerName: sanitizeText(job.customerName || 'Customer', 60),
          isDirectToMe,
          siteAccessConfirmed: job.siteAccessConfirmed === true,
          equipmentReadyConfirmed: job.equipmentReadyConfirmed === true,
          matchScore: score,
          skillMatchReasons: skillMatchReasons.slice(0, 3),
        } satisfies KaamAiMatchedOpenJob,
      };
    })
    .sort((a, b) => {
      if (b.item.matchScore !== a.item.matchScore) {
        return b.item.matchScore - a.item.matchScore;
      }
      if (b.rawCreatedMs !== a.rawCreatedMs) {
        return b.rawCreatedMs - a.rawCreatedMs;
      }
      return b.item.offeredPrice - a.item.offeredPrice;
    });

  return {
    matchedJobs: scored.slice(0, limit).map((s) => s.item),
    totalOpenScanned: visibleOpenJobs.length,
    otherCityCount,
    appliedTrades,
    appliedCity: filterCity,
    appliedArea: rawArea,
  };
}

export function selectDiscoveredJobsForPresentation(
  candidates: KaamAiMatchedOpenJob[],
  selectedJobIds: string[]
): KaamAiMatchedOpenJob[] {
  if (!Array.isArray(candidates) || candidates.length === 0) return [];
  const cleanIds = Array.from(
    new Set(
      selectedJobIds
        .filter((id): id is string => typeof id === 'string')
        .map((id) => id.trim())
        .filter(Boolean)
    )
  );
  if (cleanIds.length === 0) return candidates;
  const byId = new Map(candidates.map((job) => [job.id, job]));
  const curated: KaamAiMatchedOpenJob[] = [];
  for (const id of cleanIds) {
    const found = byId.get(id);
    if (found) curated.push(found);
  }
  return curated.length > 0 ? curated : candidates;
}

export interface KaamAiCompletedJobSummary {
  id: string;
  title: string;
  serviceType: ServiceTradeId;
  tradeLabelEn: string;
  scopeItems: string[];
  city: string;
  area: string;
  settledPricePkr: number;
  keywords: string[];
}

export interface KaamAiSuggestedForYouPick {
  job: KaamAiMatchedOpenJob;
  reason: string;
  similarPastJobTitle: string;
  matchConfidence: 'high' | 'medium';
  historyScore: number;
}

function extractMeaningfulKeywords(text: string, maxTokens = 12): string[] {
  const tokens = (text || '').toLowerCase().match(/[a-z0-9]{3,}/g) || [];
  return Array.from(new Set(tokens.filter((tok) => !SKILL_STOP_WORDS.has(tok)))).slice(0, maxTokens);
}

export function buildCompletedJobHistorySummary(
  jobs: ServiceJob[],
  limit = 12
): KaamAiCompletedJobSummary[] {
  if (!Array.isArray(jobs) || jobs.length === 0) return [];
  const completed = jobs
    .filter((job) => job && job.status === 'completed')
    .sort((a, b) => readJobTimestampMs(b.updatedAt) - readJobTimestampMs(a.updatedAt))
    .slice(0, Math.min(25, Math.max(1, limit)));

  return completed.map((job) => {
    const tradeLabelEn =
      job.serviceType === 'other' && job.customServiceName?.trim()
        ? sanitizeText(job.customServiceName, 60)
        : SERVICE_BY_ID[job.serviceType]?.nameEn || job.serviceType;
    const scopeItems = (job.scopeItems || []).map((s) => sanitizeText(s, 100)).filter(Boolean);
    const title = sanitizeText(job.title || `${tradeLabelEn} Job`, 120);
    const rawKeywords = extractMeaningfulKeywords(
      [title, job.description || '', job.customServiceName || '', ...scopeItems].join(' '),
      10
    );
    return {
      id: job.id,
      title,
      serviceType: job.serviceType,
      tradeLabelEn,
      scopeItems: scopeItems.slice(0, 4),
      city: sanitizeText(job.city || '', 60),
      area: sanitizeText(job.area || '', 100),
      settledPricePkr: Math.round(Number(job.agreedPrice || job.offeredPrice || 0)),
      keywords: rawKeywords,
    };
  });
}

export function findHistoryMatchedOpenJobsForWorker(
  openJobs: ServiceJob[],
  completedJobs: ServiceJob[],
  options?: {
    currentUserId?: string;
    preferredCity?: string;
    preferredArea?: string;
    limit?: number;
  }
): KaamAiSuggestedForYouPick[] {
  const history = buildCompletedJobHistorySummary(completedJobs, 15);
  if (history.length === 0) return [];

  const candidateResult = findMatchingOpenJobsForWorker(openJobs, {
    includeAllOpen: true,
    currentUserId: options?.currentUserId,
    preferredCity: options?.preferredCity,
    preferredArea: options?.preferredArea,
    limit: 25,
  });
  if (candidateResult.matchedJobs.length === 0) return [];

  const limit = Math.min(10, Math.max(1, Math.round(options?.limit || 4)));
  const picks: KaamAiSuggestedForYouPick[] = [];

  for (const openJob of candidateResult.matchedJobs) {
    const openHaystack = [
      openJob.title,
      openJob.description,
      openJob.tradeLabelEn,
      ...(openJob.scopeItems || []),
    ]
      .join(' ')
      .toLowerCase();

    let bestPast: KaamAiCompletedJobSummary | null = null;
    let bestScore = 0;
    let bestOverlapKeywords: string[] = [];
    let bestSameArea = false;

    for (const past of history) {
      let score = 0;
      const tradeMatches = past.serviceType === openJob.serviceType;
      if (tradeMatches) score += 18;

      const overlap = past.keywords.filter((tok) => openHaystack.includes(tok));
      if (overlap.length > 0) {
        score += Math.min(36, overlap.length * 12);
      }

      const sameArea =
        Boolean(past.area && openJob.area) &&
        (past.area.toLowerCase().includes(openJob.area.toLowerCase()) ||
          openJob.area.toLowerCase().includes(past.area.toLowerCase()));
      if (sameArea) score += 14;
      else if (past.city && openJob.city && past.city.toLowerCase() === openJob.city.toLowerCase()) {
        score += 6;
      }

      if (
        past.settledPricePkr > 0 &&
        openJob.offeredPrice >= Math.round(past.settledPricePkr * 0.85)
      ) {
        score += 6;
      }

      // Require either same trade or strong keyword overlap to qualify as a history-based suggestion
      if ((tradeMatches || overlap.length >= 2) && score > bestScore) {
        bestScore = score;
        bestPast = past;
        bestOverlapKeywords = overlap;
        bestSameArea = sameArea;
      }
    }

    if (bestPast && bestScore >= 20) {
      const reasonParts: string[] = [];
      if (bestOverlapKeywords.length > 0) {
        reasonParts.push(
          `Similar to "${bestPast.title}" (${bestOverlapKeywords.slice(0, 2).join(', ')})`
        );
      } else {
        reasonParts.push(`Matches your completed ${bestPast.tradeLabelEn} job "${bestPast.title}"`);
      }
      if (bestSameArea) {
        reasonParts.push(`same area (${openJob.area})`);
      } else if (
        bestPast.settledPricePkr > 0 &&
        openJob.offeredPrice >= bestPast.settledPricePkr
      ) {
        reasonParts.push(`offer beats past ${formatCurrencyRs(bestPast.settledPricePkr)} job`);
      }

      picks.push({
        job: openJob,
        reason: reasonParts.join(' · '),
        similarPastJobTitle: bestPast.title,
        matchConfidence: bestScore >= 36 ? 'high' : 'medium',
        historyScore: bestScore,
      });
    }
  }

  return picks
    .sort((a, b) => {
      if (b.historyScore !== a.historyScore) return b.historyScore - a.historyScore;
      return b.job.matchScore - a.job.matchScore;
    })
    .slice(0, limit);
}

export function selectSuggestedForYouJobs(
  candidates: KaamAiMatchedOpenJob[],
  picks: Array<{
    jobId: string;
    reason?: string;
    similarPastJobTitle?: string;
    matchConfidence?: string;
  }>
): KaamAiSuggestedForYouPick[] {
  if (!Array.isArray(candidates) || candidates.length === 0 || !Array.isArray(picks)) return [];
  const byId = new Map(candidates.map((job) => [job.id, job]));
  const seen = new Set<string>();
  const result: KaamAiSuggestedForYouPick[] = [];

  for (const item of picks) {
    const jobId = typeof item.jobId === 'string' ? item.jobId.trim() : '';
    if (!jobId || seen.has(jobId)) continue;
    const job = byId.get(jobId);
    if (!job) continue;
    seen.add(jobId);
    const similarPastJobTitle = sanitizeText(item.similarPastJobTitle || '', 120);
    const reason = sanitizeText(
      item.reason ||
        (similarPastJobTitle
          ? `Similar to your completed job "${similarPastJobTitle}"`
          : `Matches your completed ${job.tradeLabelEn} history`),
      220
    );
    result.push({
      job,
      reason,
      similarPastJobTitle,
      matchConfidence: item.matchConfidence === 'medium' ? 'medium' : 'high',
      historyScore: 50,
    });
  }

  return result;
}

export function buildWorkerCompletedHistoryContext(
  completedJobs: ServiceJob[],
  limit = 8
): string {
  const summaries = buildCompletedJobHistorySummary(completedJobs, limit);
  if (summaries.length === 0) {
    return 'completedJobHistory: 0 completed jobs recorded yet';
  }
  const formatted = summaries
    .map(
      (item, idx) =>
        `#${idx + 1} "${item.title}" (${item.tradeLabelEn}, ${item.area}, ${item.city}, Rs.${item.settledPricePkr}${item.scopeItems.length > 0 ? `, scope: ${item.scopeItems.slice(0, 2).join('; ')}` : ''})`
    )
    .join(' | ');
  return `completedJobHistory (${summaries.length}): ${formatted}`;
}

export function buildKaamAiWorkerProfileContext(options: {
  hasWorkerProfile: boolean;
  workerTitle?: string;
  trades?: ServiceTradeId[];
  bio?: string;
  experienceYears?: number;
  baseRate?: number;
  city?: string;
  area?: string;
  openJobsCount?: number;
  completedJobs?: ServiceJob[];
}): string {
  const parts: string[] = [];
  if (options.hasWorkerProfile) {
    const tradeList = (options.trades || []).join(', ') || 'not specified';
    const expLabel =
      typeof options.experienceYears === 'number' && options.experienceYears > 0
        ? `, experience=${options.experienceYears}yr`
        : '';
    const rateLabel =
      typeof options.baseRate === 'number' && options.baseRate > 0
        ? `, baseRate=Rs.${Math.round(options.baseRate)}`
        : '';
    const bioLabel = options.bio?.trim()
      ? `, skillsSummary="${sanitizeText(options.bio, 180)}"`
      : '';
    parts.push(
      `Signed-in user has Worker Profile${options.workerTitle ? ` (${sanitizeText(options.workerTitle, 60)})` : ''}: trades=[${tradeList}]${expLabel}${rateLabel}, base city="${sanitizeText(options.city || '', 60) || 'Lahore'}", area="${sanitizeText(options.area || '', 80) || 'not set'}"${bioLabel}`
    );
  } else {
    parts.push('Signed-in worker profile: none created yet');
  }
  if (typeof options.openJobsCount === 'number' && options.openJobsCount >= 0) {
    parts.push(`live open customer jobs in feed=${options.openJobsCount}`);
  }
  if (Array.isArray(options.completedJobs)) {
    parts.push(buildWorkerCompletedHistoryContext(options.completedJobs, 6));
  }
  return `Worker Discovery Mode Profile Context: ${parts.join('; ')}.`;
}

export interface SanitizedCreateJobArgs {
  trade: KaamAiTradeId;
  title: string;
  scopeItems: string[];
  description: string;
  city: string;
  area: string;
  urgency: JobUrgency;
  scheduledFor: string;
  offeredPricePkr: number;
  userConfirmed: boolean;
}

export function normalizeKaamAiUrgency(raw: unknown): JobUrgency {
  if (typeof raw !== 'string') return 'today';
  const lower = raw.trim().toLowerCase();
  if (
    lower === 'now' ||
    lower === 'urgent' ||
    lower === 'asap' ||
    lower === 'emergency' ||
    lower === 'abhi' ||
    lower === 'foran'
  ) {
    return 'now';
  }
  if (lower === 'scheduled' || lower === 'later' || lower === 'tomorrow' || lower === 'kal') {
    return 'scheduled';
  }
  return 'today';
}

export function sanitizeCreateJobArgs(
  rawArgs: Record<string, unknown>,
  defaults?: { defaultCity?: string; defaultArea?: string }
): { ok: true; value: SanitizedCreateJobArgs } | { ok: false; error: string } {
  const trade = normalizeKaamAiTrade(rawArgs.trade);
  if (!trade) {
    return {
      ok: false,
      error:
        'Unsupported or unclear trade. Kaam AI supports plumber, electrician, carpenter, cleaner, and AC technician (ac_repair).',
    };
  }

  const city = sanitizeText(
    typeof rawArgs.city === 'string' && rawArgs.city.trim()
      ? rawArgs.city
      : defaults?.defaultCity || 'Lahore',
    60
  );
  const area = sanitizeText(
    typeof rawArgs.area === 'string' && rawArgs.area.trim()
      ? rawArgs.area
      : defaults?.defaultArea || '',
    100
  );

  if (city.length < 2 || area.length < 2) {
    return {
      ok: false,
      error: 'A valid city and neighborhood/area are required before posting the job.',
    };
  }

  const rawScope = Array.isArray(rawArgs.scopeItems)
    ? rawArgs.scopeItems
        .filter((item): item is string => typeof item === 'string')
        .map((item) => sanitizeText(item, 120))
        .filter(Boolean)
        .slice(0, 8)
    : [];

  const description = sanitizeText(
    typeof rawArgs.description === 'string' ? rawArgs.description : '',
    600
  );

  const scopeItems =
    rawScope.length > 0
      ? rawScope
      : [
          sanitizeText(
            typeof rawArgs.title === 'string' && rawArgs.title.trim()
              ? rawArgs.title
              : description || `${KAAM_AI_TRADE_LABELS[trade].en} inspection & repair`,
            120
          ),
        ];

  const title =
    typeof rawArgs.title === 'string' && rawArgs.title.trim().length >= 3
      ? sanitizeText(rawArgs.title, 120)
      : buildStructuredJobTitle(trade, scopeItems);

  const urgency = normalizeKaamAiUrgency(rawArgs.urgency);
  const scheduledFor =
    urgency === 'now'
      ? 'Within 1–2 hours'
      : urgency === 'scheduled'
        ? sanitizeText(
            typeof rawArgs.scheduledFor === 'string' ? rawArgs.scheduledFor : 'Scheduled visit',
            40
          ) || 'Scheduled visit'
        : 'Today';

  const pricing = getKaamAiTradePricing(trade, scopeItems.length);
  const parsedPrice = Number(rawArgs.offeredPricePkr);
  const offeredPricePkr = Number.isFinite(parsedPrice)
    ? Math.min(1000000, Math.max(100, Math.round(parsedPrice)))
    : pricing.recommendedPricePkr;

  const userConfirmed = rawArgs.userConfirmed === true;

  return {
    ok: true,
    value: {
      trade,
      title,
      scopeItems,
      description: description || `${title} in ${area}, ${city}.`,
      city,
      area,
      urgency,
      scheduledFor,
      offeredPricePkr,
      userConfirmed,
    },
  };
}

export function buildKaamAiCatalogPricingSnapshot(
  workers: WorkerProfile[],
  options?: {
    city?: string;
    area?: string;
    excludeUserId?: string;
    reviews?: JobReview[];
  }
): string {
  const targetCity = sanitizeText(options?.city || 'Lahore', 60);
  const targetArea = sanitizeText(options?.area || '', 100);
  const lines = KAAM_AI_SUPPORTED_TRADES.map((trade) => {
    const pricing = getKaamAiTradePricing(trade, 1);
    const localCount = findEligibleWorkersForKaamAi(workers, {
      trade,
      city: targetCity,
      area: targetArea,
      excludeUserId: options?.excludeUserId,
      reviews: options?.reviews,
      limit: 25,
    }).length;
    const anyCityCount =
      localCount > 0
        ? localCount
        : findEligibleWorkersForKaamAi(workers, {
            trade,
            city: '',
            area: '',
            excludeUserId: options?.excludeUserId,
            reviews: options?.reviews,
            limit: 25,
          }).length;
    return `- ${trade} (${pricing.tradeNameEn}): range ${pricing.typicalRangeLabel}, standard visit Rs. ${pricing.recommendedPricePkr.toLocaleString('en-PK')} (${localCount} online in ${targetCity || 'your city'}${localCount === 0 && anyCityCount > 0 ? `, ${anyCityCount} across Pakistan` : ''})`;
  });
  return `Verified Kaam Catalog Rates & Live Availability (${targetCity || 'Pakistan'}${targetArea ? ` · ${targetArea}` : ''}):\n${lines.join('\n')}`;
}

export function buildKaamAiSystemInstruction(
  catalogContext?: string,
  workerContext?: string,
  discoveryMode?: 'auto' | 'worker_discovery'
): string {
  const baseRules = [
    'You are Kaam AI, the assistant for Kaam, a services marketplace in Pakistan serving both Customers (who need a service) and Workers (who want to discover active posted jobs matching their skills).',
    ...(discoveryMode === 'worker_discovery'
      ? [
          'ACTIVE MODE: WORKER DISCOVERY MODE. The user is interacting specifically as a worker looking for posted jobs to perform.',
        ]
      : []),
    'Goals:',
    '- For a CUSTOMER needing help: turn their problem into a confirmed posted job and notify matching workers.',
    '- For a WORKER in Worker Discovery Mode (looking for work): analyze their Worker Profile skills, trades, title, bio, and base rate against active open job postings via find_open_jobs_for_worker, curate the best-matching jobs, and present interactive job results directly in chat.',
    '',
    'Rules (follow strictly in every response):',
    '1. Match the user\'s exact language and script: English input -> reply ONLY in English; Roman Urdu input -> reply in Roman Urdu; Urdu script (اردو) -> reply in Urdu script. Keep replies concise, clear, and polite.',
    '2. Worker Discovery Mode & Intent Detection:',
    '   - Whenever ACTIVE MODE is WORKER DISCOVERY MODE OR the user expresses interest in finding work (e.g. "I am looking for plumbing work", "find work matching my skills", "what jobs can I do", "mujhe AC ka kaam chahiye", "پلمبر کا کام ڈھونڈ رہا ہوں"): NEVER treat them as a customer and NEVER suggest posting a job.',
    '   - Immediately call find_open_jobs_for_worker with the requested trade(s), city, area, or keywords (or rely on their Worker Profile skills / includeAllOpen=true when they ask generally).',
    '   - Analyze the worker\'s profile skills (workerTitle, trades, skillsSummary, baseRate, area) AND cross-reference their past completedJobHistory (if any completed jobs exist) against the returned open postings.',
    '   - Call curate_worker_job_matches with selectedJobIds for matching active jobs, and whenever past completed jobs align with new listings, include suggestedForYou entries ({ jobId, similarPastJobTitle, reason }) to highlight "Suggested for You" cards.',
    '   - Summarize the matching jobs concisely (mentioning "Suggested for You" picks based on past completed jobs when applicable) and tell the worker they can tap "View Details" on any card in the chat to inspect the full posting and submit a bid.',
    '   - If find_open_jobs_for_worker returns authRequired=true, politely ask the worker to sign in using the Sign In button below so live posted jobs can be loaded.',
    '   - If 0 matching jobs are found, state the exact result transparently (mentioning otherCityCount if > 0) and offer to broaden to all cities or all open trades.',
    '3. CUSTOMER INTENT: Identify the trade (plumber, electrician, carpenter, cleaner, or ac_repair). If the customer\'s requested service fits none of these 5 trades, say so politely and do NOT suggest posting a job.',
    '4. For customers, ask at most ONE short question, and ONLY if the trade, area/city, or urgency is truly missing.',
    '5. Read verified PKR price ranges and live worker availability from the Verified Kaam Catalog context below — do NOT call get_trade_pricing when that trade is already listed in context. Suggest a fair PKR price range and explain it in one line.',
    '6. Never post a job until the customer explicitly confirms the summary. Before confirmation, present a crisp summary (Trade, Problem, Area & City, Urgency, Suggested PKR Offer) and ask the customer to confirm.',
    '7. After customer confirmation ONLY: call create_job, then find_eligible_workers, then notify_workers in that exact order.',
    '8. Never invent workers, open jobs, prices, or availability. Use ONLY verified catalog/tool results.',
    '9. After posting, tell the customer exactly how many workers were notified (from notify_workers) and what to expect next.',
    '10. If a customer request describes an unsafe hazard (e.g. gas leak or exposed/sparking wiring), FIRST give a one-line safety tip, then continue.',
    '11. Keep formatting clean and plain without raw markdown asterisks or bracketed button syntax.',
  ];
  const cleanSnapshot = (catalogContext || '').trim();
  if (cleanSnapshot) {
    baseRules.push('', cleanSnapshot);
  }
  const cleanWorkerCtx = (workerContext || '').trim();
  if (cleanWorkerCtx) {
    baseRules.push('', cleanWorkerCtx);
  }
  return baseRules.join('\n');
}

export function isWorkerJobSeekingText(text: string): boolean {
  const raw = (text || '').trim();
  if (!raw) return false;
  const lower = raw.toLowerCase();
  if (
    /\b(i\s*(am|'m)\s*(a\s*)?.*look(ing)?\s*(for\s*)?(work|job|jobs|tasks?)|look(ing)?\s+for\s+.*(work|job|jobs|tasks?)\s*(to\s+do|to\s+perform)?|want\s+(work|a\s+job|jobs)\s*(to\s+perform|to\s+do)?|find\s+(me\s+)?(open\s+)?(work|jobs|tasks?)|show\s+(me\s+)?(all\s+)?(posted|open)\s+(work|jobs|tasks?)|jobs?\s+i\s+can\s+(do|perform)|available\s+(work|jobs)\s+for\s+me)\b/i.test(
      lower
    )
  ) {
    return true;
  }
  if (
    /\b(kaam\s+(chahiye|dhund|dhoond|mil\s*sakta|bata|dikha)|mujhe\s+.*kaam\s+karna|open\s+jobs?\s+dikha|posted\s+kaam)\b/i.test(
      lower
    )
  ) {
    return true;
  }
  if (
    /(کام\s*(ڈھونڈ|تلاش|چاہیے|کرنا\s*چاہتا|دکھائیں)|موجودہ\s*کام|دستیاب\s*کام|پوسٹ\s*شدہ\s*کام)/.test(
      raw
    )
  ) {
    return true;
  }
  return false;
}

export interface KaamAiQuickReply {
  label: string;
  text: string;
  isConfirm?: boolean;
}

export function pickQuickReplySuggestions(params: {
  lastAssistantText: string;
  hasPostedOutcome: boolean;
  sending: boolean;
  isWorkerSearchMode?: boolean;
}): KaamAiQuickReply[] {
  if (params.sending || params.hasPostedOutcome || !params.lastAssistantText.trim()) {
    return [];
  }
  const text = params.lastAssistantText.trim();
  const isUrduScript = /[\u0600-\u06FF]/.test(text);
  const isRomanUrdu =
    !isUrduScript &&
    /\b(aap|kya|chahiye|hai|hain|mein|kar|dein|masla|kab|abhi|aaj|shehar|tamam|dikhayen|bataen|milega|mil\s*sakte)\b/i.test(
      text
    ) &&
    /\b(mein|chahiye|hai|hain|kar|aaj|abhi|kaun|kahan|masla|tamam|dein|dikhayen|bataen)\b/i.test(
      text
    );

  if (params.isWorkerSearchMode) {
    if (isUrduScript) {
      return [
        { label: 'تمام شہروں کے کام دکھائیں', text: 'تمام شہروں میں دستیاب اوپن کام دکھائیں۔' },
        { label: 'تمام کیٹیگریز کے کام', text: 'تمام ٹریڈز کے پوسٹ شدہ کام دکھائیں۔' },
      ];
    }
    if (isRomanUrdu) {
      return [
        { label: 'Tamam Shehron Ke Kaam', text: 'Tamam cities mein open jobs dikhayen.' },
        { label: 'Sab Trades Ke Kaam', text: 'Sab trades ke posted kaam dikhayen.' },
      ];
    }
    return [
      { label: 'Show All Cities', text: 'Show matching open jobs across all cities in Pakistan.' },
      { label: 'Show All Open Trades', text: 'Show all open posted jobs across every trade.' },
    ];
  }

  const hasSummaryCard =
    /(Urgency:|Suggested Offer:|Suggested PKR Offer:|Shall I post|Kya main ye job post|خلاصہ:)/i.test(
      text
    );

  const asksConfirmation =
    /\b(confirm|post|proceed|go ahead|summary)\b/i.test(text) ||
    /(پوسٹ|کنفرم|تصدیق)/.test(text) ||
    /(Rs\.?|PKR)\s*[\d,]+/i.test(text);

  const asksUrgency =
    !hasSummaryCard &&
    (/\b(when|urgent|urgency|today|now|schedule|kab)\b/i.test(text) || /(کب|فوری|آج)/.test(text));

  if (isUrduScript) {
    const replies: KaamAiQuickReply[] = [];
    if (asksConfirmation) {
      replies.push({
        label: 'جی ہاں، جاب پوسٹ کریں',
        text: 'جی ہاں، تفصیل درست ہے، ابھی جاب پوسٹ کر دیں۔',
        isConfirm: true,
      });
    }
    if (asksUrgency) {
      replies.push({ label: 'ابھی (فوری)', text: 'مجھے ابھی فوری کاریگر چاہیے۔' });
      replies.push({ label: 'آج کسی وقت', text: 'آج کسی بھی وقت کام ہو جائے۔' });
    }
    if (replies.length === 0) {
      replies.push({ label: 'جی ہاں، پوسٹ کریں', text: 'جی ہاں، پوسٹ کر دیں۔', isConfirm: true });
    }
    return replies.slice(0, 3);
  }

  if (isRomanUrdu) {
    const replies: KaamAiQuickReply[] = [];
    if (asksConfirmation) {
      replies.push({
        label: 'Haan, Post Kar Dein',
        text: 'Haan, summary theek hai, please job post kar dein.',
        isConfirm: true,
      });
    }
    if (asksUrgency) {
      replies.push({ label: 'Abhi (Urgent)', text: 'Abhi urgent chahiye.' });
      replies.push({ label: 'Aaj hi', text: 'Aaj kisi bhi waqt.' });
    }
    if (replies.length === 0) {
      replies.push({ label: 'Haan Confirm', text: 'Haan, post kar dein.', isConfirm: true });
    }
    return replies.slice(0, 3);
  }

  const replies: KaamAiQuickReply[] = [];
  if (asksConfirmation) {
    replies.push({
      label: 'Yes, Post Job Now',
      text: 'Yes, I confirm this summary. Please post the job and notify eligible workers.',
      isConfirm: true,
    });
  }
  if (asksUrgency) {
    replies.push({ label: 'Urgent (Now)', text: 'Urgent, I need a worker right now.' });
    replies.push({ label: 'Today', text: 'Today is fine.' });
  }
  if (replies.length === 0) {
    replies.push({
      label: 'Confirm & Post',
      text: 'Yes, confirm and post this job.',
      isConfirm: true,
    });
  }
  return replies.slice(0, 3);
}

export function isExplicitUserConfirmation(text: string): boolean {
  const raw = (text || '').trim();
  if (!raw) return false;
  const lower = raw.toLowerCase();
  if (
    /^(yes|yeah|yep|yup|ok|okay|sure|confirm|confirmed|go ahead|post it|post job|book it|haan|han|hanji|ji|ji haan|theek hai|thik hai|kar dein|post kar dein|bilkul)[\s!.,؟۔]*$/i.test(
      lower
    )
  ) {
    return true;
  }
  if (
    /\b(yes,?\s*(please\s*)?(post|confirm|go ahead)|confirm(ed)?\s*(and\s*)?post|haan\s*post|post\s*kar\s*d(o|ein)|theek\s*hai\s*post)\b/i.test(
      lower
    )
  ) {
    return true;
  }
  if (/^(ہاں|جی\s*ہاں|جی|ٹھیک\s*ہے|پوسٹ\s*کریں|پوسٹ\s*کر\s*دیں|کنفرم)[\s!.,؟۔]*$/.test(raw)) {
    return true;
  }
  return /(پوسٹ\s*کر|کنفرم\s*ہے|ہاں\s*پوسٹ)/.test(raw);
}

export interface SanitizableGeminiPart {
  text?: string;
  thought?: boolean;
  thoughtSignature?: string;
  functionCall?: unknown;
  functionResponse?: unknown;
  [key: string]: unknown;
}

export interface SanitizableGeminiContent {
  role: 'user' | 'model';
  parts: SanitizableGeminiPart[];
}

export function sanitizeGeminiContentsForModel<T extends SanitizableGeminiContent>(
  contents: T[],
  stripThoughtArtifacts: boolean
): T[] {
  if (!stripThoughtArtifacts) {
    return contents;
  }
  const sanitized: T[] = [];
  for (const turn of contents) {
    const cleanedParts: SanitizableGeminiPart[] = [];
    for (const part of turn.parts) {
      if (!part || typeof part !== 'object') continue;
      if (part.thought === true) continue;
      if ('thoughtSignature' in part || 'thought' in part) {
        const clone: SanitizableGeminiPart = { ...part };
        delete clone.thoughtSignature;
        delete clone.thought;
        if (Object.keys(clone).length > 0) {
          cleanedParts.push(clone);
        }
      } else {
        cleanedParts.push(part);
      }
    }
    if (cleanedParts.length > 0) {
      sanitized.push({
        ...turn,
        parts: cleanedParts,
      });
    }
  }
  return sanitized;
}

export interface KaamAiAttemptPlanStep {
  model: string;
  stream: boolean;
  backoffMs: number;
  stripThought: boolean;
  timeoutMs: number;
}

export function buildKaamAiModelAttemptPlan(options: {
  fastModel: string;
  fallbackModel: string;
  wantStream: boolean;
  fastModelCooldownActive: boolean;
  fastTimeoutMs?: number;
  fallbackTimeoutMs?: number;
}): KaamAiAttemptPlanStep[] {
  const fastTimeoutMs = options.fastTimeoutMs ?? 20_000;
  const fallbackTimeoutMs = options.fallbackTimeoutMs ?? 22_000;

  if (options.fastModelCooldownActive) {
    return [
      {
        model: options.fallbackModel,
        stream: options.wantStream,
        backoffMs: 0,
        stripThought: false,
        timeoutMs: fallbackTimeoutMs,
      },
      {
        model: options.fastModel,
        stream: false,
        backoffMs: 250,
        stripThought: false,
        timeoutMs: fastTimeoutMs,
      },
    ];
  }

  return [
    {
      model: options.fastModel,
      stream: options.wantStream,
      backoffMs: 0,
      stripThought: false,
      timeoutMs: fastTimeoutMs,
    },
    {
      model: options.fallbackModel,
      stream: false,
      backoffMs: 200,
      stripThought: false,
      timeoutMs: fallbackTimeoutMs,
    },
    {
      model: options.fastModel,
      stream: false,
      backoffMs: 500,
      stripThought: false,
      timeoutMs: fastTimeoutMs,
    },
  ];
}



