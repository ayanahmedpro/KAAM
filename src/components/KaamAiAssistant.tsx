import {
  AlertTriangle,
  ArrowRight,
  Bot,
  Briefcase,
  CheckCircle2,
  History,
  Loader2,
  MapPin,
  Phone,
  RefreshCw,
  RotateCcw,
  Send,
  ShieldAlert,
  Sparkles,
  Users,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  createServiceJob,
  fetchAvailableWorkersSnapshot,
  fetchOpenJobsSnapshot,
} from '../services/firestoreService';
import type { JobReview, ServiceJob, ServiceTradeId, WorkerProfile } from '../types/kaam';
import {
  buildCompletedJobHistorySummary,
  buildKaamAiCatalogPricingSnapshot,
  buildKaamAiWorkerProfileContext,
  detectKaamAiSafetyHazard,
  findEligibleWorkersForKaamAi,
  findHistoryMatchedOpenJobsForWorker,
  findMatchingOpenJobsForWorker,
  getKaamAiTradePricing,
  isExplicitUserConfirmation,
  isWorkerJobSeekingText,
  normalizeKaamAiTrade,
  pickQuickReplySuggestions,
  sanitizeCreateJobArgs,
  selectDiscoveredJobsForPresentation,
  selectSuggestedForYouJobs,
  type KaamAiEligibleWorker,
  type KaamAiMatchedOpenJob,
  type KaamAiSuggestedForYouPick,
  type SafetyHazardAlert,
} from '../utils/kaamAi';
import { formatCurrencyRs, sanitizeText } from '../utils/kaamLogic';
import { parseApiJsonResponse } from '../utils/apiClient';

interface GeminiPart {
  text?: string;
  functionCall?: {
    id?: string;
    name?: string;
    args?: Record<string, unknown>;
  };
  functionResponse?: {
    id?: string;
    name: string;
    response: Record<string, unknown>;
  };
  [key: string]: unknown;
}

interface GeminiContent {
  role: 'user' | 'model';
  parts: GeminiPart[];
}

interface KaamAiFunctionCall {
  id: string;
  name: string;
  args: Record<string, unknown>;
}

interface KaamAiChatApiResponse {
  ok: boolean;
  model?: string;
  replyText?: string;
  functionCalls?: KaamAiFunctionCall[];
  assistantContent?: GeminiContent | null;
  errorCode?: string;
  error?: string;
}

interface UiChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  actions?: string[];
  matchedJobs?: KaamAiMatchedOpenJob[];
  suggestedJobs?: KaamAiSuggestedForYouPick[];
  workerEmptyMeta?: { otherCityCount: number } | null;
}

interface PostedAiOutcome {
  jobId: string;
  title: string;
  city: string;
  area: string;
  offeredPricePkr: number;
  notifiedCount: number;
  matchedWorkers: KaamAiEligibleWorker[];
  deliveryMode: string;
}

type DispatchPhase = 'idle' | 'creating' | 'matching' | 'notifying' | 'done';

interface KaamAiAssistantProps {
  city: string;
  area: string;
  workers: WorkerProfile[];
  reviews: JobReview[];
  openJobs?: ServiceJob[];
  completedJobs?: ServiceJob[];
  workerProfile?: WorkerProfile | null;
  onRequireLogin: () => void;
  onRequireSignup: () => void;
  onJobCreated: (jobId: string) => void;
  onFocusJob: (jobId: string) => void;
  onFocusWorkerJob?: (jobId: string) => void;
  renderWorkerJobCards?: (
    jobs: KaamAiMatchedOpenJob[],
    options: {
      messageId: string;
      emptyMeta?: { otherCityCount: number } | null;
      suggestedJobs?: KaamAiSuggestedForYouPick[];
    }
  ) => ReactNode;
  renderSuggestedJobCards?: (picks: KaamAiSuggestedForYouPick[]) => ReactNode;
  submitButtonLabel?: string;
  isDedicatedPage?: boolean;
}

function renderCleanMessageText(text: string) {
  const lines = text.split('\n');
  return lines.map((line, lineIdx) => {
    const cleanLine = line.replace(/(^|\s)\*([^*\n]+)\*(\s|$|[.,!?])/g, '$1$2$3');
    const segments = cleanLine.split(/(\*\*[^*\n]+\*\*)/g);
    return (
      <span key={lineIdx} className="block min-h-[1.25em]">
        {segments.map((seg, segIdx) => {
          if (seg.startsWith('**') && seg.endsWith('**') && seg.length > 4) {
            return (
              <strong key={segIdx} className="font-bold">
                {seg.slice(2, -2)}
              </strong>
            );
          }
          return <span key={segIdx}>{seg}</span>;
        })}
      </span>
    );
  });
}

async function executeKaamAiFetch(params: {
  contents: GeminiContent[];
  userContext: {
    defaultCity: string;
    defaultArea: string;
    signedIn: boolean;
    catalogContext: string;
    workerContext: string;
    discoveryMode: 'auto' | 'worker_discovery';
  };
  onDelta: (accumulatedText: string) => void;
}): Promise<KaamAiChatApiResponse> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 55_000);

  let res: Response;
  try {
    res = await fetch('/api/kaam-ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        contents: params.contents,
        stream: true,
        userContext: params.userContext,
      }),
    });
  } catch (err) {
    window.clearTimeout(timeoutId);
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error('Kaam AI took too long to respond. Please tap Retry.');
    }
    throw err;
  }

  try {
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('text/event-stream') || !res.body) {
      const parsed = await parseApiJsonResponse<KaamAiChatApiResponse & Record<string, unknown>>(
        res,
        'Kaam AI'
      );
      if (!parsed.ok || !parsed.data) {
        const err = new Error(
          parsed.errorMessage || 'Kaam AI could not process your request right now.'
        ) as Error & { status?: number; errorCode?: string };
        err.status = parsed.status;
        err.errorCode = parsed.errorCode;
        throw err;
      }
      return parsed.data;
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let streamedText = '';
    let finalPayload: KaamAiChatApiResponse | null = null;

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      let boundary = buffer.indexOf('\n\n');
      while (boundary !== -1) {
        const rawEvent = buffer.slice(0, boundary).trim();
        buffer = buffer.slice(boundary + 2);
        boundary = buffer.indexOf('\n\n');

        for (const line of rawEvent.split('\n')) {
          if (!line.startsWith('data:')) continue;
          const jsonStr = line.slice(5).trim();
          if (!jsonStr) continue;
          let parsed: Record<string, unknown>;
          try {
            parsed = JSON.parse(jsonStr) as Record<string, unknown>;
          } catch {
            continue;
          }
          if (parsed.type === 'delta' && typeof parsed.text === 'string') {
            streamedText += parsed.text;
            params.onDelta(streamedText);
          } else if (parsed.type === 'error') {
            throw new Error(
              typeof parsed.error === 'string'
                ? parsed.error
                : 'Kaam AI upstream stream encountered an error.'
            );
          } else if (parsed.type === 'done') {
            finalPayload = parsed as unknown as KaamAiChatApiResponse;
          }
        }
      }
    }

    if (!finalPayload || !finalPayload.ok) {
      if (streamedText.trim()) {
        return {
          ok: true,
          replyText: streamedText,
          functionCalls: [],
          assistantContent: { role: 'model', parts: [{ text: streamedText }] },
        };
      }
      throw new Error(finalPayload?.error || 'Kaam AI stream closed unexpectedly.');
    }

    return finalPayload;
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error('Kaam AI took too long to respond. Please tap Retry.');
    }
    throw err;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

async function fetchKaamAiTurn(params: {
  contents: GeminiContent[];
  userContext: {
    defaultCity: string;
    defaultArea: string;
    signedIn: boolean;
    catalogContext: string;
    workerContext: string;
    discoveryMode: 'auto' | 'worker_discovery';
  };
  onDelta: (accumulatedText: string) => void;
  onRetryStatus?: (statusMessage: string) => void;
}): Promise<KaamAiChatApiResponse> {
  try {
    return await executeKaamAiFetch(params);
  } catch (err) {
    const status = (err as { status?: number })?.status;
    const message = err instanceof Error ? err.message : '';
    const isTransient =
      status === 503 ||
      /high demand|slowly|took.*long|temporarily|unavailable/i.test(message);

    if (!isTransient) {
      throw err;
    }

    params.onRetryStatus?.('Server busy — retrying smoothly...');
    await new Promise((resolve) => window.setTimeout(resolve, 1200));
    return await executeKaamAiFetch(params);
  }
}

const STARTER_PROMPTS: Array<{ label: string; prompt: string; badgeTone?: 'worker' }> = [
  {
    label: 'English · Kitchen Leak',
    prompt: 'My kitchen sink pipe is leaking badly in Gulberg III Lahore, urgent.',
  },
  {
    label: 'Roman Urdu · AC Service',
    prompt: 'DHA Phase 5 Lahore mein split AC cooling nahi kar raha, aaj service chahiye.',
  },
  {
    label: 'اردو · بجلی کی تار',
    prompt: 'جوہر ٹاؤن لاہور میں سوئچ بورڈ سے چنگاری نکل رہی ہے، ابھی الیکٹریشن چاہیے۔',
  },
  {
    label: 'Worker · Find Posted Work',
    prompt: 'I am a plumber looking for posted work I can do.',
    badgeTone: 'worker',
  },
];

export function KaamAiAssistant({
  city,
  area,
  workers,
  reviews,
  openJobs,
  completedJobs: completedJobsProp,
  workerProfile: workerProfileProp,
  onRequireLogin,
  onRequireSignup,
  onJobCreated,
  onFocusJob,
  onFocusWorkerJob,
  renderWorkerJobCards,
  renderSuggestedJobCards,
  submitButtonLabel = 'Ask AI',
  isDedicatedPage = false,
}: KaamAiAssistantProps) {
  const {
    user,
    userAccount,
    workerProfile: contextWorkerProfile,
    workerOpenJobs: contextOpenJobs,
    workerAssignedJobs,
  } = useAuth();
  const prefersReducedMotion = useReducedMotion();

  const effectiveWorkerProfile = workerProfileProp ?? contextWorkerProfile ?? null;
  const effectiveOpenJobs =
    openJobs && openJobs.length > 0 ? openJobs : contextOpenJobs || [];
  const completedHistoryJobs = useMemo(
    () =>
      (completedJobsProp && completedJobsProp.length > 0
        ? completedJobsProp
        : workerAssignedJobs || []
      ).filter((job) => job.status === 'completed'),
    [completedJobsProp, workerAssignedJobs]
  );

  const [expanded, setExpanded] = useState(true);
  const [messages, setMessages] = useState<UiChatMessage[]>([]);
  const [streamingText, setStreamingText] = useState('');
  const [inputText, setInputText] = useState('');
  const [sending, setSending] = useState(false);
  const [statusStep, setStatusStep] = useState('');
  const [dispatchPhase, setDispatchPhase] = useState<DispatchPhase>('idle');
  const [errorText, setErrorText] = useState('');
  const [authNeededPrompt, setAuthNeededPrompt] = useState(false);
  const [authPromptPurpose, setAuthPromptPurpose] = useState<'customer_post' | 'worker_jobs'>(
    'customer_post'
  );
  const [contactNeededPrompt, setContactNeededPrompt] = useState(false);
  const [safetyAlert, setSafetyAlert] = useState<SafetyHazardAlert | null>(null);
  const [postedOutcome, setPostedOutcome] = useState<PostedAiOutcome | null>(null);
  const [assistantMode, setAssistantMode] = useState<'customer' | 'worker_search'>('customer');
  const [workerSearchPerformed, setWorkerSearchPerformed] = useState(false);
  const [workerSearchMeta, setWorkerSearchMeta] = useState<{
    otherCityCount: number;
    appliedCity: string;
    appliedTrades: ServiceTradeId[];
  } | null>(null);
  const [suggestedLoading, setSuggestedLoading] = useState(false);
  const [suggestedError, setSuggestedError] = useState('');
  const [suggestedPicks, setSuggestedPicks] = useState<KaamAiSuggestedForYouPick[]>([]);

  const [contactPhone, setContactPhone] = useState('');
  const [contactAddress, setContactAddress] = useState('');

  const geminiHistoryRef = useRef<GeminiContent[]>([]);
  const confirmedForSessionRef = useRef(false);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const lastAutoPhoneRef = useRef('');
  const lastAutoAddressRef = useRef('');
  const lastSuggestedFetchKeyRef = useRef('');

  const starterPrompts = useMemo(() => {
    const base = [...STARTER_PROMPTS];
    if (effectiveWorkerProfile) {
      const roleTitle = effectiveWorkerProfile.workerTitle?.trim() || 'skilled worker';
      base[3] = {
        label: 'Worker Discovery · Match My Skills',
        prompt: `Analyze my ${roleTitle} profile skills and completed job history to find open jobs I can perform.`,
        badgeTone: 'worker',
      };
    }
    return base;
  }, [effectiveWorkerProfile]);

  const catalogSnapshot = useMemo(
    () =>
      buildKaamAiCatalogPricingSnapshot(workers, {
        city: city || 'Lahore',
        area: area || userAccount?.defaultArea || '',
        excludeUserId: user?.uid,
        reviews,
      }),
    [workers, city, area, userAccount?.defaultArea, user?.uid, reviews]
  );

  const workerContextSnapshot = useMemo(
    () =>
      buildKaamAiWorkerProfileContext({
        hasWorkerProfile: Boolean(effectiveWorkerProfile),
        workerTitle: effectiveWorkerProfile?.workerTitle,
        trades: effectiveWorkerProfile?.trades,
        bio: effectiveWorkerProfile?.bio,
        experienceYears: effectiveWorkerProfile?.experienceYears,
        baseRate: effectiveWorkerProfile?.baseRate,
        city: effectiveWorkerProfile?.city || city || 'Lahore',
        area: effectiveWorkerProfile?.area || area || userAccount?.defaultArea || '',
        openJobsCount: user ? effectiveOpenJobs.length : undefined,
        completedJobs: user ? completedHistoryJobs : undefined,
      }),
    [
      effectiveWorkerProfile,
      city,
      area,
      userAccount?.defaultArea,
      user,
      effectiveOpenJobs.length,
      completedHistoryJobs,
    ]
  );

  const openJobsForSuggestions = useMemo(
    () =>
      user
        ? findMatchingOpenJobsForWorker(effectiveOpenJobs, {
            includeAllOpen: true,
            currentUserId: user.uid,
            preferredCity: effectiveWorkerProfile?.city || city || 'Lahore',
            preferredArea: effectiveWorkerProfile?.area || area || userAccount?.defaultArea || '',
            limit: 20,
          }).matchedJobs
        : [],
    [user, effectiveOpenJobs, effectiveWorkerProfile, city, area, userAccount?.defaultArea]
  );

  const completedHistorySummaries = useMemo(
    () => buildCompletedJobHistorySummary(completedHistoryJobs, 10),
    [completedHistoryJobs]
  );

  const fetchSuggestedForYou = async (forceRefresh = false) => {
    if (!user || completedHistorySummaries.length === 0 || openJobsForSuggestions.length === 0) {
      setSuggestedPicks([]);
      setSuggestedError('');
      return;
    }

    const fetchKey = [
      user.uid,
      completedHistorySummaries.map((c) => c.id).join(','),
      openJobsForSuggestions.map((j) => j.id).join(','),
    ].join('|');

    if (!forceRefresh && lastSuggestedFetchKeyRef.current === fetchKey && suggestedPicks.length > 0) {
      return;
    }

    lastSuggestedFetchKeyRef.current = fetchKey;
    setSuggestedLoading(true);
    setSuggestedError('');

    try {
      const resp = await fetch('/api/kaam-ai/suggest-jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          completedJobs: completedHistorySummaries.map((c) => ({
            id: c.id,
            title: c.title,
            trade: c.tradeLabelEn,
            area: c.area,
            city: c.city,
            settledPricePkr: c.settledPricePkr,
            scopeItems: c.scopeItems,
          })),
          openJobs: openJobsForSuggestions.map((j) => ({
            id: j.id,
            title: j.title,
            trade: j.tradeLabelEn,
            area: j.area,
            city: j.city,
            offeredPricePkr: j.offeredPrice,
            urgency: j.urgency,
            description: j.description,
            scopeItems: j.scopeItems.slice(0, 4),
          })),
          workerProfile: effectiveWorkerProfile
            ? {
                workerTitle: effectiveWorkerProfile.workerTitle,
                trades: effectiveWorkerProfile.trades,
                skillsSummary: effectiveWorkerProfile.bio,
                city: effectiveWorkerProfile.city || city,
                area: effectiveWorkerProfile.area || area,
                baseRate: effectiveWorkerProfile.baseRate,
              }
            : { city, area },
        }),
      });
      const parsed = await parseApiJsonResponse<{
        ok?: boolean;
        error?: string;
        suggestions?: Array<{
          jobId: string;
          similarPastJobTitle?: string;
          reason?: string;
          matchConfidence?: string;
        }>;
      }>(resp, 'Kaam AI Job Matcher');

      if (!parsed.ok || !parsed.data) {
        throw new Error(
          parsed.errorMessage || 'Unable to generate history-matched suggestions right now.'
        );
      }
      const json = parsed.data;

      const curated = selectSuggestedForYouJobs(
        openJobsForSuggestions,
        Array.isArray(json.suggestions) ? json.suggestions : []
      );
      setSuggestedPicks(curated);
    } catch (err) {
      lastSuggestedFetchKeyRef.current = '';
      setSuggestedError(
        err instanceof Error ? err.message : 'Unable to generate Suggested for You picks right now.'
      );
    } finally {
      setSuggestedLoading(false);
    }
  };

  useEffect(() => {
    if (assistantMode !== 'worker_search') return;
    if (!user || completedHistorySummaries.length === 0 || openJobsForSuggestions.length === 0) {
      return;
    }
    const fetchKey = [
      user.uid,
      completedHistorySummaries.map((c) => c.id).join(','),
      openJobsForSuggestions.map((j) => j.id).join(','),
    ].join('|');
    if (lastSuggestedFetchKeyRef.current !== fetchKey) {
      void fetchSuggestedForYou(false);
    }
  }, [assistantMode, user, completedHistorySummaries, openJobsForSuggestions]);

  useEffect(() => {
    if (!userAccount) return;
    if (userAccount.phone && userAccount.phone !== lastAutoPhoneRef.current) {
      lastAutoPhoneRef.current = userAccount.phone;
      setContactPhone((prev) => prev || userAccount.phone || '');
    }
    const fallbackAddr = userAccount.address || userAccount.defaultArea || '';
    if (fallbackAddr && fallbackAddr !== lastAutoAddressRef.current) {
      lastAutoAddressRef.current = fallbackAddr;
      setContactAddress((prev) => prev || fallbackAddr);
    }
  }, [userAccount]);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const raf = window.requestAnimationFrame(() => {
      el.scrollTop = el.scrollHeight;
    });
    return () => window.cancelAnimationFrame(raf);
  }, [messages, streamingText, sending, statusStep, dispatchPhase]);

  const handleReset = () => {
    geminiHistoryRef.current = [];
    confirmedForSessionRef.current = false;
    setMessages([]);
    setStreamingText('');
    setInputText('');
    setErrorText('');
    setStatusStep('');
    setDispatchPhase('idle');
    setAuthNeededPrompt(false);
    setAuthPromptPurpose('customer_post');
    setContactNeededPrompt(false);
    setSafetyAlert(null);
    setPostedOutcome(null);
    setAssistantMode('customer');
    setWorkerSearchPerformed(false);
    setWorkerSearchMeta(null);
  };

  const executeToolCall = async (
    call: KaamAiFunctionCall,
    latestActionLog: string[],
    stateTracker: {
      lastCreatedJobId: string;
      lastMatchedWorkers: KaamAiEligibleWorker[];
      latestMatchedJobs?: KaamAiMatchedOpenJob[];
      latestSuggestedJobs?: KaamAiSuggestedForYouPick[];
      latestWorkerEmptyMeta?: { otherCityCount: number } | null;
    }
  ): Promise<Record<string, unknown>> => {
    if (call.name === 'find_open_jobs_for_worker') {
      setAssistantMode('worker_search');
      if (!user) {
        setAuthPromptPurpose('worker_jobs');
        setAuthNeededPrompt(true);
        stateTracker.latestMatchedJobs = undefined;
        stateTracker.latestSuggestedJobs = undefined;
        stateTracker.latestWorkerEmptyMeta = null;
        return {
          ok: false,
          authRequired: true,
          matchedCount: 0,
          jobs: [],
          message:
            'User is not signed in. Politely ask them to sign in using the Sign In button below so live posted jobs can be retrieved.',
        };
      }

      setStatusStep('Analyzing your skills & completed jobs...');
      let liveJobs = effectiveOpenJobs;
      if (liveJobs.length === 0) {
        try {
          liveJobs = await fetchOpenJobsSnapshot();
        } catch {
          liveJobs = [];
        }
      }

      const result = findMatchingOpenJobsForWorker(liveJobs, {
        trade: call.args.trade,
        trades: Array.isArray(call.args.trades) ? call.args.trades : undefined,
        workerProfileTrades: effectiveWorkerProfile?.trades,
        workerProfileSkills: effectiveWorkerProfile
          ? {
              workerTitle: effectiveWorkerProfile.workerTitle,
              bio: effectiveWorkerProfile.bio,
              primaryTrade: effectiveWorkerProfile.primaryTrade,
              baseRate: effectiveWorkerProfile.baseRate,
              experienceYears: effectiveWorkerProfile.experienceYears,
            }
          : undefined,
        city: call.args.city,
        area: call.args.area,
        preferredCity: effectiveWorkerProfile?.city || city || 'Lahore',
        preferredArea: effectiveWorkerProfile?.area || area || userAccount?.defaultArea || '',
        keyword: call.args.keyword,
        includeAllOpen: call.args.includeAllOpen,
        currentUserId: user.uid,
        limit: 20,
      });

      const historyFallback = findHistoryMatchedOpenJobsForWorker(liveJobs, completedHistoryJobs, {
        currentUserId: user.uid,
        preferredCity: effectiveWorkerProfile?.city || city || 'Lahore',
        preferredArea: effectiveWorkerProfile?.area || area || userAccount?.defaultArea || '',
        limit: 4,
      });

      setWorkerSearchPerformed(true);
      stateTracker.latestMatchedJobs = result.matchedJobs;
      stateTracker.latestSuggestedJobs = historyFallback.length > 0 ? historyFallback : undefined;
      stateTracker.latestWorkerEmptyMeta =
        result.matchedJobs.length === 0 ? { otherCityCount: result.otherCityCount } : null;
      setWorkerSearchMeta({
        otherCityCount: result.otherCityCount,
        appliedCity: result.appliedCity,
        appliedTrades: result.appliedTrades,
      });
      setAuthNeededPrompt(false);

      latestActionLog.push(
        `Matched ${result.matchedJobs.length} open job${result.matchedJobs.length === 1 ? '' : 's'}${
          result.appliedCity ? ` in ${result.appliedCity}` : ''
        }`
      );

      return {
        ok: true,
        totalOpenScanned: result.totalOpenScanned,
        matchedCount: result.matchedJobs.length,
        otherCityCount: result.otherCityCount,
        appliedTrades: result.appliedTrades,
        appliedCity: result.appliedCity || 'All cities',
        hasWorkerProfile: Boolean(effectiveWorkerProfile),
        completedJobHistory: completedHistorySummaries.map((c) => ({
          id: c.id,
          title: c.title,
          trade: c.tradeLabelEn,
          city: c.city,
          area: c.area,
          settledPricePkr: c.settledPricePkr,
          scopeItems: c.scopeItems,
        })),
        jobs: result.matchedJobs.map((job) => ({
          id: job.id,
          title: job.title,
          trade: job.tradeLabelEn,
          city: job.city,
          area: job.area,
          offeredPricePkr: job.offeredPrice,
          urgency: job.urgency,
          scheduledFor: job.scheduledFor,
          scopeItems: job.scopeItems.slice(0, 4),
          description: job.description,
          isDirectToMe: job.isDirectToMe,
          customerName: job.customerName,
          skillMatchReasons: job.skillMatchReasons,
        })),
      };
    }

    if (call.name === 'curate_worker_job_matches') {
      const selectedIds = Array.isArray(call.args.selectedJobIds)
        ? call.args.selectedJobIds.filter((id): id is string => typeof id === 'string')
        : [];
      const currentCandidates = stateTracker.latestMatchedJobs || [];
      const curated = selectDiscoveredJobsForPresentation(currentCandidates, selectedIds);
      stateTracker.latestMatchedJobs = curated;

      const rawSuggested = Array.isArray(call.args.suggestedForYou)
        ? (call.args.suggestedForYou as Array<{
            jobId?: unknown;
            similarPastJobTitle?: unknown;
            reason?: unknown;
            matchConfidence?: unknown;
          }>)
            .filter((item) => item && typeof item.jobId === 'string')
            .map((item) => ({
              jobId: String(item.jobId),
              similarPastJobTitle:
                typeof item.similarPastJobTitle === 'string' ? item.similarPastJobTitle : undefined,
              reason: typeof item.reason === 'string' ? item.reason : undefined,
              matchConfidence:
                typeof item.matchConfidence === 'string' ? item.matchConfidence : undefined,
            }))
        : [];

      if (rawSuggested.length > 0 && completedHistoryJobs.length > 0) {
        const suggested = selectSuggestedForYouJobs(currentCandidates, rawSuggested);
        if (suggested.length > 0) {
          stateTracker.latestSuggestedJobs = suggested;
        }
      }

      return {
        ok: true,
        curatedCount: curated.length,
        selectedJobIds: curated.map((j) => j.id),
        suggestedForYouCount: stateTracker.latestSuggestedJobs?.length || 0,
      };
    }

    if (call.name === 'get_trade_pricing') {
      const trade = normalizeKaamAiTrade(call.args.trade);
      if (!trade) {
        return {
          ok: false,
          supported: false,
          supportedTrades: ['plumber', 'electrician', 'carpenter', 'cleaner', 'ac_repair'],
          message:
            'Requested service does not fit plumber, electrician, carpenter, cleaner, or AC technician.',
        };
      }
      const scopeCount = Number(call.args.scopeCount || 1);
      const pricing = getKaamAiTradePricing(trade, scopeCount);
      const queryCity = sanitizeText(
        typeof call.args.city === 'string' && call.args.city.trim() ? call.args.city : city || '',
        60
      );
      const queryArea = sanitizeText(
        typeof call.args.area === 'string' && call.args.area.trim() ? call.args.area : area || '',
        100
      );
      const currentMatches = findEligibleWorkersForKaamAi(workers, {
        trade,
        city: queryCity,
        area: queryArea,
        excludeUserId: user?.uid,
        reviews,
      });

      return {
        ok: true,
        supported: true,
        ...pricing,
        checkedCity: queryCity || 'All cities',
        checkedArea: queryArea || 'All areas',
        availableWorkersMatchingCount: currentMatches.length,
      };
    }

    if (call.name === 'create_job') {
      setAssistantMode('customer');
      if (stateTracker.lastCreatedJobId) {
        return {
          ok: true,
          alreadyCreated: true,
          jobId: stateTracker.lastCreatedJobId,
        };
      }

      if (!confirmedForSessionRef.current || call.args.userConfirmed !== true) {
        return {
          ok: false,
          error:
            'Customer confirmation is required before posting. Present a concise job summary with PKR offer and ask the customer to confirm first.',
        };
      }

      if (!user || !user.emailVerified) {
        setAuthPromptPurpose('customer_post');
        setAuthNeededPrompt(true);
        return {
          ok: false,
          authRequired: true,
          error:
            'Customer is not signed in with a verified account. Ask them to sign in using the button below, then confirm again.',
        };
      }

      const cleanPhone = sanitizeText(contactPhone || userAccount?.phone || '', 30);
      const cleanAddress = sanitizeText(
        contactAddress || userAccount?.address || userAccount?.defaultArea || '',
        200
      );

      if (cleanPhone.length < 5 || cleanAddress.length < 2) {
        setContactNeededPrompt(true);
        return {
          ok: false,
          contactRequired: true,
          error:
            'Customer phone number (min 5 digits) and house/street address (min 2 chars) are needed for private worker dispatch after bid acceptance. Ask customer to fill the contact box below and click Confirm & Post.',
        };
      }

      const parsedArgs = sanitizeCreateJobArgs(call.args, {
        defaultCity: city || 'Lahore',
        defaultArea: area || userAccount?.defaultArea || '',
      });

      if (!parsedArgs.ok) {
        return {
          ok: false,
          error: parsedArgs.error,
        };
      }

      setDispatchPhase('creating');
      setStatusStep('Posting your confirmed job...');
      const jobId = await createServiceJob({
        customerId: user.uid,
        customerName:
          userAccount?.displayName || user.displayName || user.email?.split('@')[0] || 'Customer',
        serviceType: parsedArgs.value.trade,
        title: parsedArgs.value.title,
        scopeItems: parsedArgs.value.scopeItems,
        description: parsedArgs.value.description,
        city: parsedArgs.value.city,
        area: parsedArgs.value.area,
        urgency: parsedArgs.value.urgency,
        scheduledFor: parsedArgs.value.scheduledFor,
        offeredPrice: parsedArgs.value.offeredPricePkr,
        address: cleanAddress,
        phone: cleanPhone,
        contactNotes: 'Posted via Kaam AI assistant',
        siteAccessConfirmed: true,
        equipmentReadyConfirmed: true,
        readinessNote: 'Confirmed with Kaam AI assistant',
      });

      stateTracker.lastCreatedJobId = jobId;
      setContactNeededPrompt(false);
      setAuthNeededPrompt(false);
      onJobCreated(jobId);
      latestActionLog.push(
        `Posted job (${parsedArgs.value.title} · ${formatCurrencyRs(parsedArgs.value.offeredPricePkr)})`
      );

      setPostedOutcome({
        jobId,
        title: parsedArgs.value.title,
        city: parsedArgs.value.city,
        area: parsedArgs.value.area,
        offeredPricePkr: parsedArgs.value.offeredPricePkr,
        notifiedCount: 0,
        matchedWorkers: [],
        deliveryMode: 'live_feed',
      });

      return {
        ok: true,
        jobId,
        trade: parsedArgs.value.trade,
        title: parsedArgs.value.title,
        city: parsedArgs.value.city,
        area: parsedArgs.value.area,
        urgency: parsedArgs.value.urgency,
        offeredPricePkr: parsedArgs.value.offeredPricePkr,
      };
    }

    if (call.name === 'find_eligible_workers') {
      const trade = normalizeKaamAiTrade(call.args.trade);
      if (!trade) {
        return {
          ok: false,
          count: 0,
          workers: [],
          error: 'Unsupported trade for worker matching.',
        };
      }
      const queryCity = sanitizeText(
        typeof call.args.city === 'string' && call.args.city.trim() ? call.args.city : city || 'Lahore',
        60
      );
      const queryArea = sanitizeText(
        typeof call.args.area === 'string' && call.args.area.trim() ? call.args.area : area || '',
        100
      );

      setDispatchPhase('matching');
      setStatusStep('Matching nearby eligible workers...');
      let liveWorkers = workers;
      if (liveWorkers.length === 0) {
        try {
          const fetched = await fetchAvailableWorkersSnapshot();
          if (fetched.length > 0) {
            liveWorkers = fetched;
          }
        } catch {
          // Fallback to already subscribed marketplace workers
        }
      }

      const matched = findEligibleWorkersForKaamAi(liveWorkers, {
        trade,
        city: queryCity,
        area: queryArea,
        excludeUserId: user?.uid,
        reviews,
        limit: 20,
      });

      stateTracker.lastMatchedWorkers = matched;
      latestActionLog.push(`Found ${matched.length} eligible worker${matched.length === 1 ? '' : 's'}`);

      return {
        ok: true,
        trade,
        city: queryCity,
        area: queryArea,
        count: matched.length,
        workers: matched.map((w) => ({
          uid: w.uid,
          displayName: w.displayName,
          workerTitle: w.workerTitle,
          area: w.area,
          city: w.city,
          baseRatePkr: w.baseRate,
          isVerified: w.isVerified,
        })),
      };
    }

    if (call.name === 'notify_workers') {
      const rawJobId =
        typeof call.args.jobId === 'string' && call.args.jobId.trim()
          ? call.args.jobId.trim()
          : stateTracker.lastCreatedJobId;

      if (!rawJobId) {
        return {
          ok: false,
          notifiedCount: 0,
          error: 'Cannot notify workers before create_job returns a valid jobId.',
        };
      }

      if (!user || !user.emailVerified) {
        return {
          ok: false,
          notifiedCount: 0,
          error: 'Sign in with a verified account to notify workers.',
        };
      }

      const rawWorkerIds = Array.isArray(call.args.workerIds)
        ? call.args.workerIds.filter((id): id is string => typeof id === 'string' && id.trim().length > 0)
        : [];
      const fallbackMatchedIds = stateTracker.lastMatchedWorkers.map((w) => w.uid);
      const validIds = (rawWorkerIds.length > 0 ? rawWorkerIds : fallbackMatchedIds).slice(0, 25);

      setDispatchPhase('notifying');

      if (validIds.length === 0) {
        latestActionLog.push('0 matching workers online right now — listed on open board');
        setPostedOutcome((prev) =>
          prev
            ? {
                ...prev,
                notifiedCount: 0,
                matchedWorkers: stateTracker.lastMatchedWorkers,
              }
            : prev
        );
        setDispatchPhase('done');
        return {
          ok: true,
          jobId: rawJobId,
          notifiedCount: 0,
          deliveryMode: 'open_board_only',
          message:
            'No matching workers were online in that trade/city right now. Job is live on the open marketplace board for incoming workers.',
        };
      }

      setStatusStep(`Notifying ${validIds.length} matched worker${validIds.length === 1 ? '' : 's'}...`);
      const idToken = await user.getIdToken();
      const resp = await fetch('/api/kaam-ai/notify-workers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          jobId: rawJobId,
          workerIds: validIds,
          summary: typeof call.args.summary === 'string' ? call.args.summary : '',
        }),
      });
      const parsedNotify = await parseApiJsonResponse<{
        ok?: boolean;
        notifiedCount?: number;
        fcmSuccessCount?: number;
        deliveryMode?: string;
        error?: string;
      }>(resp, 'Kaam AI Worker Notify');

      if (!parsedNotify.ok || !parsedNotify.data) {
        return {
          ok: false,
          jobId: rawJobId,
          notifiedCount: 0,
          error: parsedNotify.errorMessage || 'Worker notification dispatch failed.',
        };
      }
      const data = parsedNotify.data;

      const count = typeof data.notifiedCount === 'number' ? data.notifiedCount : validIds.length;
      latestActionLog.push(
        `Notified ${count} worker${count === 1 ? '' : 's'}${
          data.fcmSuccessCount ? ` (${data.fcmSuccessCount} push alerts)` : ''
        }`
      );
      setPostedOutcome((prev) =>
        prev
          ? {
              ...prev,
              notifiedCount: count,
              matchedWorkers: stateTracker.lastMatchedWorkers,
              deliveryMode: data.deliveryMode || 'live_feed',
            }
          : prev
      );
      setDispatchPhase('done');

      return {
        ok: true,
        jobId: rawJobId,
        notifiedCount: count,
        fcmSuccessCount: data.fcmSuccessCount || 0,
        deliveryMode: data.deliveryMode || 'live_feed',
      };
    }

    return { ok: false, error: `Unknown tool: ${call.name}` };
  };

  const runConversationTurn = async (
    userPromptText: string,
    initialStatus: string,
    turnModeOverride?: 'auto' | 'worker_discovery'
  ) => {
    setErrorText('');
    setExpanded(true);
    setStreamingText('');
    setSending(true);
    setStatusStep(initialStatus);

    const activeDiscoveryMode: 'auto' | 'worker_discovery' =
      turnModeOverride ??
      (assistantMode === 'worker_search' || isWorkerJobSeekingText(userPromptText)
        ? 'worker_discovery'
        : 'auto');

    const workingHistory: GeminiContent[] = [
      ...geminiHistoryRef.current,
      {
        role: 'user',
        parts: [{ text: userPromptText }],
      },
    ];

    const actionLog: string[] = [];
    const stateTracker: {
      lastCreatedJobId: string;
      lastMatchedWorkers: KaamAiEligibleWorker[];
      latestMatchedJobs?: KaamAiMatchedOpenJob[];
      latestSuggestedJobs?: KaamAiSuggestedForYouPick[];
      latestWorkerEmptyMeta?: { otherCityCount: number } | null;
    } = {
      lastCreatedJobId: postedOutcome?.jobId || '',
      lastMatchedWorkers: [],
    };

    try {
      for (let step = 0; step < 6; step += 1) {
        setStreamingText('');
        const payload = await fetchKaamAiTurn({
          contents: workingHistory,
          userContext: {
            defaultCity: city || 'Lahore',
            defaultArea: area || userAccount?.defaultArea || '',
            signedIn: Boolean(user),
            catalogContext: catalogSnapshot,
            workerContext: workerContextSnapshot,
            discoveryMode: activeDiscoveryMode,
          },
          onDelta: (partialText) => {
            setStreamingText(partialText);
          },
          onRetryStatus: (statusMessage) => {
            setStreamingText('');
            setStatusStep(statusMessage);
          },
        });

        setStreamingText('');

        if (payload.assistantContent) {
          workingHistory.push(payload.assistantContent);
        } else if (payload.replyText) {
          workingHistory.push({
            role: 'model',
            parts: [{ text: payload.replyText }],
          });
        }

        const calls = payload.functionCalls || [];
        if (calls.length === 0) {
          geminiHistoryRef.current = workingHistory;
          const finalText = (payload.replyText || '').trim();
          const hasWorkerCards =
            Array.isArray(stateTracker.latestMatchedJobs) ||
            Array.isArray(stateTracker.latestSuggestedJobs) ||
            Boolean(stateTracker.latestWorkerEmptyMeta);
          if (finalText || actionLog.length > 0 || hasWorkerCards) {
            setMessages((prev) => [
              ...prev,
              {
                id: `a_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
                role: 'assistant',
                text: finalText || 'Here are the active jobs matching your profile:',
                actions: actionLog.length > 0 ? [...actionLog] : undefined,
                matchedJobs: stateTracker.latestMatchedJobs,
                suggestedJobs: stateTracker.latestSuggestedJobs,
                workerEmptyMeta: stateTracker.latestWorkerEmptyMeta ?? null,
              },
            ]);
          }
          setSending(false);
          setStatusStep('');
          return;
        }

        const responseParts: GeminiPart[] = [];
        for (const call of calls) {
          const toolResult = await executeToolCall(call, actionLog, stateTracker);
          responseParts.push({
            functionResponse: {
              id: call.id || undefined,
              name: call.name,
              response: toolResult,
            },
          });
        }

        workingHistory.push({
          role: 'user',
          parts: responseParts,
        });
      }

      geminiHistoryRef.current = workingHistory;
      setStreamingText('');
      setSending(false);
      setStatusStep('');
    } catch (err) {
      setErrorText(
        err instanceof Error ? err.message : 'Unable to reach Kaam AI right now. Please try again.'
      );
      setStreamingText('');
      setSending(false);
      setStatusStep('');
    }
  };

  const sendMessageToKaamAi = async (
    rawMessage: string,
    options?: { explicitConfirmClick?: boolean; forceWorkerDiscovery?: boolean }
  ) => {
    const cleanMsg = sanitizeText(rawMessage, 600);
    if (!cleanMsg || sending) return;

    const hazard = detectKaamAiSafetyHazard(cleanMsg);
    if (hazard.hasHazard) {
      setSafetyAlert(hazard);
    }

    const entersWorkerDiscovery =
      Boolean(options?.forceWorkerDiscovery) ||
      isWorkerJobSeekingText(cleanMsg) ||
      (assistantMode === 'worker_search' && !options?.explicitConfirmClick);

    if (entersWorkerDiscovery) {
      setAssistantMode('worker_search');
    } else if (options?.explicitConfirmClick) {
      setAssistantMode('customer');
    }

    const hadAssistantSummary = messages.some((m) => m.role === 'assistant');
    if (
      options?.explicitConfirmClick ||
      (hadAssistantSummary &&
        !entersWorkerDiscovery &&
        isExplicitUserConfirmation(cleanMsg))
    ) {
      confirmedForSessionRef.current = true;
    }

    const userMsg: UiChatMessage = {
      id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      role: 'user',
      text: cleanMsg,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');

    await runConversationTurn(
      cleanMsg,
      entersWorkerDiscovery
        ? 'Analyzing skills & active jobs...'
        : 'Understanding your request...',
      entersWorkerDiscovery ? 'worker_discovery' : 'auto'
    );
  };

  const handleRetryLastTurn = async () => {
    if (sending) return;
    const lastUserMsg = [...messages].reverse().find((m) => m.role === 'user');
    if (!lastUserMsg) return;
    await runConversationTurn(lastUserMsg.text, 'Retrying your request...');
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessageToKaamAi(inputText);
  };

  const lastAssistantMsg = useMemo(() => {
    for (let i = messages.length - 1; i >= 0; i -= 1) {
      if (messages[i].role === 'assistant') return messages[i].text;
    }
    return '';
  }, [messages]);

  const quickReplies = useMemo(
    () =>
      pickQuickReplySuggestions({
        lastAssistantText: lastAssistantMsg,
        hasPostedOutcome: Boolean(postedOutcome),
        sending,
        isWorkerSearchMode: assistantMode === 'worker_search' || workerSearchPerformed,
      }),
    [lastAssistantMsg, postedOutcome, sending, assistantMode, workerSearchPerformed]
  );

  const canShowConfirmButton =
    messages.some((m) => m.role === 'assistant') &&
    assistantMode !== 'worker_search' &&
    !workerSearchPerformed &&
    !postedOutcome &&
    !sending;

  const handleOpenWorkerJob = (jobId: string) => {
    if (onFocusWorkerJob) {
      onFocusWorkerJob(jobId);
      return;
    }
    onFocusJob(jobId);
  };

  return (
    <section
      id="kaam-ai-assistant"
      data-testid="kaam-ai-assistant"
      aria-label="Kaam AI Job Assistant"
      className="scroll-mt-20 bg-white border border-slate-200 rounded-2xl overflow-hidden"
    >
      {/* Header Bar */}
      <div className="px-5 py-3.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-[#FAFAF9]">
        {isDedicatedPage ? (
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-teal-700 text-white flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Chat Assistant · English, Roman Urdu &amp; Urdu
              </h2>
              <p className="text-[11px] text-slate-500">
                Customers: post &amp; notify workers · Workers: find open posted jobs matching your trade
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-700 text-white flex items-center justify-center shrink-0">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 flex flex-wrap items-baseline gap-2">
                <span>Kaam AI</span>
                <span className="font-urdu text-teal-800">کام اے آئی</span>
                <span className="text-xs font-medium text-slate-500">· Customer &amp; Worker AI</span>
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Customers can quote &amp; post jobs; Workers can ask to view all matching open jobs to perform.
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2 max-w-full">
          {/* Clean Mode Switcher: Customer Booking vs Worker Discovery Mode */}
          <div
            role="group"
            aria-label="Kaam AI mode"
            className="inline-flex flex-wrap items-center p-0.5 rounded-xl bg-white border border-slate-200 text-xs max-w-full"
          >
            <button
              type="button"
              disabled={sending}
              data-testid="kaam-ai-mode-customer"
              aria-pressed={assistantMode === 'customer'}
              onClick={() => setAssistantMode('customer')}
              className={`px-2.5 py-1.5 rounded-lg font-semibold transition-colors whitespace-nowrap ${
                assistantMode === 'customer'
                  ? 'bg-teal-700 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Book Service
            </button>
            <button
              type="button"
              disabled={sending}
              data-testid="kaam-ai-mode-worker"
              aria-pressed={assistantMode === 'worker_search'}
              onClick={() => setAssistantMode('worker_search')}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-semibold transition-colors whitespace-nowrap ${
                assistantMode === 'worker_search'
                  ? 'bg-amber-700 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Briefcase className="w-3 h-3 shrink-0" />
              <span>Worker Discovery Mode</span>
            </button>
          </div>
          {messages.length > 0 && (
            <button
              type="button"
              onClick={handleReset}
              disabled={sending}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 disabled:opacity-50"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              New Chat
            </button>
          )}
          {!isDedicatedPage && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="px-3 py-2 min-h-[38px] rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0"
            >
              {expanded ? 'Collapse' : 'Open Kaam AI'}
            </button>
          )}
        </div>
      </div>

      {expanded && (
        <div className="p-4 sm:p-5 space-y-4">
          {assistantMode === 'worker_search' && (
            <div
              data-testid="kaam-ai-worker-discovery-banner"
              className="rounded-xl border border-amber-200 bg-amber-50/60 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-950"
            >
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-amber-800 shrink-0" />
                <span>
                  <strong className="font-bold">Worker Discovery Mode active:</strong>{' '}
                  {effectiveWorkerProfile
                    ? `Matching active postings against your ${effectiveWorkerProfile.workerTitle || effectiveWorkerProfile.primaryTrade} skills in ${effectiveWorkerProfile.city || city}.`
                    : 'Tell Kaam AI your trade or skills to filter matching active jobs in chat.'}
                </span>
              </div>
              {messages.length === 0 && (
                <button
                  type="button"
                  disabled={sending}
                  onClick={() =>
                    void sendMessageToKaamAi(
                      effectiveWorkerProfile
                        ? `Analyze my ${effectiveWorkerProfile.workerTitle || effectiveWorkerProfile.primaryTrade} profile skills and completed job history to find matching active jobs.`
                        : 'I am looking for open jobs matching my skills.',
                      { forceWorkerDiscovery: true }
                    )
                  }
                  className="px-3 py-1.5 rounded-lg bg-amber-700 hover:bg-amber-800 text-white font-semibold whitespace-nowrap transition-colors"
                >
                  Scan Matching Jobs
                </button>
              )}
            </div>
          )}

          {/* Suggested for You: Gemini Cross-Reference of Completed Jobs & New Listings */}
          {assistantMode === 'worker_search' && (
            <section
              data-testid="kaam-ai-suggested-for-you"
              className="rounded-2xl border border-teal-200 bg-teal-50/40 p-3.5 sm:p-4 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-teal-800 shrink-0" />
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                      Suggested for You
                    </h3>
                    <p className="text-[11px] text-slate-600">
                      Gemini matches your completed job history with similar active listings
                    </p>
                  </div>
                </div>
                {user && completedHistorySummaries.length > 0 && openJobsForSuggestions.length > 0 && (
                  <button
                    type="button"
                    disabled={suggestedLoading}
                    data-testid="kaam-ai-refresh-suggestions"
                    onClick={() => void fetchSuggestedForYou(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-teal-300 hover:border-teal-700 text-xs font-semibold text-teal-900 whitespace-nowrap disabled:opacity-50 transition-colors"
                  >
                    <RefreshCw
                      className={`w-3.5 h-3.5 ${suggestedLoading ? 'animate-spin' : ''}`}
                    />
                    <span>{suggestedLoading ? 'Matching...' : 'Refresh Suggestions'}</span>
                  </button>
                )}
              </div>

              {!user ? (
                <div className="rounded-xl bg-white border border-slate-200 px-3.5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
                  <div className="flex items-start gap-2 text-slate-700">
                    <History className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                    <span>
                      Sign in with your worker account so Kaam AI can cross-reference your past
                      completed jobs with newly posted customer tasks.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onRequireLogin}
                    className="px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white font-semibold whitespace-nowrap shrink-0 self-start sm:self-auto"
                  >
                    Sign In
                  </button>
                </div>
              ) : completedHistorySummaries.length === 0 ? (
                <div className="rounded-xl bg-white border border-slate-200 px-3.5 py-3 text-xs text-slate-600 flex items-start gap-2">
                  <History className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <span>
                    No completed jobs recorded on your account yet. Complete your first Kaam job to
                    unlock history-matched suggestions here, or ask Kaam AI above to match by your
                    profile skills.
                  </span>
                </div>
              ) : suggestedLoading ? (
                <div className="rounded-xl bg-white border border-slate-200 px-3.5 py-3 text-xs font-semibold text-teal-900 inline-flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-teal-700 shrink-0" />
                  <span>
                    Cross-referencing your {completedHistorySummaries.length} completed job
                    {completedHistorySummaries.length === 1 ? '' : 's'} against active listings...
                  </span>
                </div>
              ) : suggestedError ? (
                <div
                  role="alert"
                  className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs text-rose-900"
                >
                  <span>{suggestedError}</span>
                  <button
                    type="button"
                    onClick={() => void fetchSuggestedForYou(true)}
                    className="px-3 py-1 rounded-lg bg-white border border-rose-300 font-semibold whitespace-nowrap shrink-0"
                  >
                    Retry
                  </button>
                </div>
              ) : suggestedPicks.length === 0 ? (
                <div className="rounded-xl bg-white border border-slate-200 px-3.5 py-3 text-xs text-slate-600">
                  {openJobsForSuggestions.length === 0
                    ? 'There are no active customer postings in the live feed right now to match against your completed history.'
                    : 'No closely matching new postings were found for your completed job history right now. Tap Refresh Suggestions anytime as new requests arrive.'}
                </div>
              ) : renderSuggestedJobCards ? (
                renderSuggestedJobCards(suggestedPicks)
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {suggestedPicks.map((pick) => (
                    <article
                      key={pick.job.id}
                      data-testid={`kaam-ai-suggested-job-${pick.job.id}`}
                      className="bg-white border border-teal-200 rounded-xl p-3 flex flex-col justify-between gap-2.5"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-xs font-bold text-slate-900 leading-snug">
                            {pick.job.title}
                          </h4>
                          <span className="text-xs font-extrabold font-mono tabular-nums text-teal-800 shrink-0">
                            {formatCurrencyRs(pick.job.offeredPrice)}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500">
                          {pick.job.tradeLabelEn} · {pick.job.area}, {pick.job.city}
                        </p>
                        <p className="text-[11px] text-teal-900 bg-teal-50/70 border border-teal-200/70 rounded-lg px-2 py-1">
                          {pick.reason}
                        </p>
                      </div>
                      <div className="flex justify-end pt-1.5 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => handleOpenWorkerJob(pick.job.id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap transition-colors"
                        >
                          <span>View Details</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Starter Prompts when thread is empty */}
          {messages.length === 0 && (
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-slate-600">
                Try a customer booking or worker discovery prompt:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {starterPrompts.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() =>
                      void sendMessageToKaamAi(item.prompt, {
                        forceWorkerDiscovery: item.badgeTone === 'worker',
                      })
                    }
                    disabled={sending}
                    className={`text-left p-3 rounded-xl border text-xs transition-colors ${
                      item.badgeTone === 'worker'
                        ? 'bg-amber-50/50 hover:bg-amber-50 border-amber-200 hover:border-amber-500'
                        : 'bg-[#FAFAF9] hover:bg-teal-50/60 border-slate-200 hover:border-teal-700'
                    }`}
                  >
                    <span
                      className={`inline-flex items-center gap-1.5 font-bold ${
                        item.badgeTone === 'worker' ? 'text-amber-900' : 'text-teal-800'
                      }`}
                    >
                      {item.badgeTone === 'worker' && <Briefcase className="w-3.5 h-3.5 shrink-0" />}
                      {item.label}
                    </span>
                    <span dir="auto" className="block text-slate-700 mt-1 line-clamp-2 leading-relaxed">
                      {item.prompt}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Live 3-Step Dispatch Stepper during job confirmation */}
          {dispatchPhase !== 'idle' && (
            <div
              data-testid="kaam-ai-dispatch-stepper"
              className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-[#FAFAF9] border border-slate-200 text-xs"
            >
              {[
                { key: 'creating', num: '1', label: 'Posting Job' },
                { key: 'matching', num: '2', label: 'Matching Workers' },
                { key: 'notifying', num: '3', label: 'Notifying Workers' },
              ].map((stepItem, idx) => {
                const phaseOrder = ['idle', 'creating', 'matching', 'notifying', 'done'];
                const currentIdx = phaseOrder.indexOf(dispatchPhase);
                const stepIdx = idx + 1;
                const isDone = currentIdx > stepIdx || dispatchPhase === 'done';
                const isActive = currentIdx === stepIdx;
                return (
                  <div
                    key={stepItem.key}
                    className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg ${
                      isDone
                        ? 'bg-emerald-50 text-emerald-900 font-semibold'
                        : isActive
                          ? 'bg-teal-50 text-teal-900 font-semibold'
                          : 'text-slate-500'
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    ) : isActive ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-teal-700 shrink-0" />
                    ) : (
                      <span className="w-4 h-4 rounded-full border border-slate-300 text-[10px] flex items-center justify-center shrink-0 font-mono">
                        {stepItem.num}
                      </span>
                    )}
                    <span className="truncate">{stepItem.label}</span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Safety Alert Banner */}
          {safetyAlert?.hasHazard && (
            <div
              role="alert"
              className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-2.5 text-xs text-rose-950"
            >
              <ShieldAlert className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold">Urgent Safety Reminder</p>
                <p>{safetyAlert.oneLineTipEn}</p>
                <p dir="rtl" className="font-urdu text-rose-900">
                  {safetyAlert.oneLineTipUr}
                </p>
              </div>
            </div>
          )}

          {/* Conversation Stream */}
          {(isDedicatedPage || messages.length > 0 || streamingText) && (
            <div
              ref={scrollContainerRef}
              data-testid="kaam-ai-messages"
              className={`${
                isDedicatedPage ? 'min-h-[140px] max-h-[500px]' : 'max-h-[420px]'
              } overflow-y-auto space-y-3 pr-1`}
            >
              {isDedicatedPage && messages.length === 0 && !streamingText && !sending && (
                <div className="rounded-xl border border-dashed border-slate-200 bg-[#FAFAF9] px-4 py-5 text-xs text-slate-600 leading-relaxed">
                  Your conversation will appear here. Describe a household repair to post &amp; notify
                  workers, or tell Kaam AI what trade you work in (e.g. &ldquo;I am looking for
                  plumbing work&rdquo;) to inspect all matching posted jobs.
                </div>
              )}
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    layout="position"
                    data-testid={`kaam-ai-message-${msg.role}`}
                    initial={
                      prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.985 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className={`flex flex-col gap-2.5 ${
                      msg.role === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[90%] sm:max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed space-y-2 ${
                        msg.role === 'user'
                          ? 'bg-teal-700 text-white'
                          : 'bg-[#FAFAF9] border border-slate-200 text-slate-800'
                      }`}
                    >
                      <div dir="auto" className="break-words font-normal space-y-1">
                        {renderCleanMessageText(msg.text)}
                      </div>
                      {msg.actions && msg.actions.length > 0 && (
                        <div className="pt-2 border-t border-slate-200/80 space-y-1">
                          {msg.actions.map((stepText, idx) => (
                            <div
                              key={`${msg.id}-act-${idx}`}
                              className="flex items-center gap-1.5 text-[11px] font-semibold text-teal-800"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                              <span>{stepText}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Interactive Worker Job Results directly inside the chat stream */}
                    {msg.role === 'assistant' &&
                      Array.isArray(msg.matchedJobs) &&
                      msg.matchedJobs.length > 0 &&
                      (renderWorkerJobCards ? (
                        renderWorkerJobCards(msg.matchedJobs, {
                          messageId: msg.id,
                          emptyMeta: msg.workerEmptyMeta,
                          suggestedJobs: msg.suggestedJobs,
                        })
                      ) : (
                        <div
                          data-testid="kaam-ai-worker-jobs"
                          className="w-full max-w-[96%] rounded-2xl border border-amber-200 bg-amber-50/40 p-3.5 space-y-3"
                        >
                          <div className="flex items-center gap-2">
                            <Briefcase className="w-4 h-4 text-amber-800 shrink-0" />
                            <h3 className="text-xs font-bold text-slate-900">
                              Matching Active Jobs ({msg.matchedJobs.length})
                            </h3>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                            {msg.matchedJobs.map((job) => (
                              <article
                                key={job.id}
                                data-testid={`kaam-ai-worker-job-${job.id}`}
                                className="bg-white border border-slate-200 rounded-xl p-3 flex flex-col justify-between gap-2.5"
                              >
                                <div className="space-y-1">
                                  <div className="flex items-start justify-between gap-2">
                                    <h4 className="text-xs font-bold text-slate-900 leading-snug">
                                      {job.title}
                                    </h4>
                                    <span className="text-xs font-extrabold font-mono-tabular text-teal-800 shrink-0">
                                      {formatCurrencyRs(job.offeredPrice)}
                                    </span>
                                  </div>
                                  <p className="text-[11px] text-slate-500">
                                    {job.tradeLabelEn} · {job.area}, {job.city}
                                  </p>
                                </div>
                                <div className="flex justify-end pt-1.5 border-t border-slate-100">
                                  <button
                                    type="button"
                                    onClick={() => handleOpenWorkerJob(job.id)}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap transition-colors"
                                  >
                                    <span>View Details</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </article>
                            ))}
                          </div>
                        </div>
                      ))}

                    {msg.role === 'assistant' &&
                      Array.isArray(msg.matchedJobs) &&
                      msg.matchedJobs.length === 0 &&
                      !authNeededPrompt && (
                        <div
                          data-testid="kaam-ai-worker-jobs-empty"
                          className="w-full max-w-[96%] rounded-xl border border-slate-200 bg-[#FAFAF9] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                        >
                          <div className="space-y-0.5">
                            <p className="font-bold text-slate-900">
                              No open jobs matched that exact filter right now
                            </p>
                            <p className="text-slate-600">
                              {msg.workerEmptyMeta?.otherCityCount || workerSearchMeta?.otherCityCount
                                ? `${msg.workerEmptyMeta?.otherCityCount ?? workerSearchMeta?.otherCityCount} matching open job${(msg.workerEmptyMeta?.otherCityCount ?? workerSearchMeta?.otherCityCount) === 1 ? ' is' : 's are'} posted in other cities.`
                                : 'Try expanding to all cities or browsing every trade in Worker Mode.'}
                            </p>
                          </div>
                          <button
                            type="button"
                            disabled={sending}
                            onClick={() =>
                              void sendMessageToKaamAi(
                                'Show all open posted jobs across every trade and city.',
                                { forceWorkerDiscovery: true }
                              )
                            }
                            className="px-3 py-2 rounded-xl bg-white border border-slate-300 hover:border-teal-700 font-semibold text-slate-800 whitespace-nowrap shrink-0"
                          >
                            Show All Open Jobs
                          </button>
                        </div>
                      )}
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Live Streaming Assistant Draft */}
              {sending && streamingText && (
                <div className="flex justify-start">
                  <div
                    data-testid="kaam-ai-streaming-bubble"
                    className="max-w-[90%] sm:max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed bg-[#FAFAF9] border border-slate-200 text-slate-800"
                  >
                    <div dir="auto" className="break-words font-normal space-y-1">
                      {renderCleanMessageText(streamingText)}
                    </div>
                  </div>
                </div>
              )}

              {sending && !streamingText && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#FAFAF9] border border-slate-200 text-xs font-semibold text-slate-700">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-teal-700" />
                    <span>{statusStep || 'Kaam AI is thinking...'}</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Contextual One-Tap Quick Replies */}
          {quickReplies.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              {quickReplies.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() =>
                    void sendMessageToKaamAi(chip.text, {
                      explicitConfirmClick: Boolean(chip.isConfirm),
                    })
                  }
                  className={`px-3.5 py-2 min-h-[38px] rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    chip.isConfirm
                      ? 'bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900'
                      : 'bg-[#FAFAF9] hover:bg-slate-100 border border-slate-300 text-slate-800'
                  }`}
                >
                  {chip.label}
                </button>
              ))}
            </div>
          )}

          {/* Auth Required Inline Prompt */}
          {authNeededPrompt &&
            (authPromptPurpose === 'worker_jobs' ? !user : !user || !user.emailVerified) && (
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-950">
                <div>
                  <p className="font-bold">
                    {authPromptPurpose === 'worker_jobs'
                      ? 'Sign in required to view live posted customer jobs'
                      : user && !user.emailVerified
                        ? 'Email verification required before posting'
                        : 'Sign in required to post your confirmed job'}
                  </p>
                  <p className="text-amber-900 mt-0.5">
                    {authPromptPurpose === 'worker_jobs'
                      ? 'Customer job postings are visible to signed-in Kaam members. Sign in or create a free account to see all open work and place bids.'
                      : 'Your conversation is ready — sign in with a verified account so nearby workers can send real Rupee bids.'}
                  </p>
                </div>
                {!user && (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={onRequireLogin}
                      className="px-3.5 py-2 min-h-[38px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold whitespace-nowrap"
                    >
                      Sign In
                    </button>
                    <button
                      type="button"
                      onClick={onRequireSignup}
                      className="px-3.5 py-2 min-h-[38px] rounded-xl bg-white border border-amber-300 text-amber-950 font-semibold whitespace-nowrap"
                    >
                      Create Account
                    </button>
                  </div>
                )}
              </div>
            )}

          {/* Private Contact Details Prompt */}
          {contactNeededPrompt && user && (
            <div className="p-3.5 rounded-xl bg-teal-50/60 border border-teal-200 space-y-3 text-xs">
              <p className="font-bold text-teal-950">
                Private Contact Details (shared only after you accept a worker offer)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="space-y-1 block">
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                    <Phone className="w-3.5 h-3.5 text-teal-700" />
                    Phone Number
                  </span>
                  <input
                    type="tel"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="0300-1234567"
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-sm focus:outline-none focus:border-teal-700"
                  />
                </label>
                <label className="space-y-1 block">
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                    <MapPin className="w-3.5 h-3.5 text-teal-700" />
                    House / Street Reference
                  </span>
                  <input
                    type="text"
                    value={contactAddress}
                    onChange={(e) => setContactAddress(e.target.value)}
                    placeholder="e.g. House 14, Street 3, Block K"
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-sm focus:outline-none focus:border-teal-700"
                  />
                </label>
              </div>
            </div>
          )}

          {/* Posted Job Outcome Summary Card */}
          {postedOutcome && (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              data-testid="kaam-ai-posted-outcome"
              className="p-4 rounded-xl bg-emerald-50/80 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-emerald-900 font-mono tabular-nums">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Job Posted Live · {formatCurrencyRs(postedOutcome.offeredPricePkr)}</span>
                </div>
                <p className="text-sm font-bold text-slate-900">{postedOutcome.title}</p>
                <p className="text-xs text-slate-700 inline-flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                  <span>
                    {postedOutcome.area}, {postedOutcome.city} ·{' '}
                    <strong>{postedOutcome.notifiedCount}</strong> eligible worker
                    {postedOutcome.notifiedCount === 1 ? '' : 's'} notified
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => onFocusJob(postedOutcome.jobId)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[40px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap shrink-0"
              >
                {isDedicatedPage ? 'Track Bids in Marketplace' : 'Track Bids Below'}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          )}

          {/* Error Banner */}
          {errorText && (
            <div
              role="alert"
              data-testid="kaam-ai-error"
              className="p-3 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-between gap-3 text-xs text-rose-900"
            >
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                <span>{errorText}</span>
              </div>
              {messages.some((m) => m.role === 'user') && (
                <button
                  type="button"
                  onClick={() => void handleRetryLastTurn()}
                  disabled={sending}
                  className="px-3 py-1.5 min-h-[32px] rounded-lg bg-white border border-rose-300 hover:bg-rose-100 text-rose-900 font-semibold whitespace-nowrap shrink-0 disabled:opacity-50"
                >
                  Retry
                </button>
              )}
            </div>
          )}

          {/* Input + Explicit Confirmation Trigger */}
          <form onSubmit={handleFormSubmit} className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              dir="auto"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={sending}
              placeholder="Write in Urdu, Roman Urdu, or English (e.g. 'Tap leaking in Gulberg' or 'I am a plumber looking for work')..."
              aria-label="Message Kaam AI assistant"
              className="flex-1 min-h-[44px] px-4 py-2.5 text-sm bg-[#FAFAF9] border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:border-teal-700 disabled:opacity-60"
            />
            <div className="flex items-center gap-2 shrink-0">
              {canShowConfirmButton && (
                <button
                  type="button"
                  data-testid="kaam-ai-confirm-post"
                  onClick={() =>
                    void sendMessageToKaamAi(
                      'Yes, I confirm this summary. Please post the job and notify eligible workers.',
                      { explicitConfirmClick: true }
                    )
                  }
                  className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Confirm &amp; Post Job
                </button>
              )}
              <button
                type="submit"
                disabled={sending || inputText.trim().length < 2}
                className="inline-flex items-center justify-center gap-1.5 px-5 min-h-[44px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 disabled:opacity-50 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                {submitButtonLabel}
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}

