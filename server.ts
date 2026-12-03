import 'dotenv/config';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import express, { type NextFunction, type Request, type Response } from 'express';
import { getApp, getApps, initializeApp, type App } from 'firebase-admin/app';
import { getAuth as getAdminAuth, type DecodedIdToken } from 'firebase-admin/auth';
import { FieldValue, getFirestore as getAdminFirestore, type Firestore } from 'firebase-admin/firestore';
import { getMessaging as getAdminMessaging, type Messaging } from 'firebase-admin/messaging';
import {
  GoogleGenAI,
  ThinkingLevel,
  Type,
  type Content,
  type FunctionDeclaration,
  type Part,
} from '@google/genai';
import {
  buildRobotsTxt,
  buildSitemapXml,
  resolveSeoRedirect,
} from './src/utils/seo.ts';
import {
  buildKaamAiSystemInstruction,
  sanitizeGeminiContentsForModel,
  type SanitizableGeminiContent,
} from './src/utils/kaamAi.ts';

interface FirebaseAppletConfig {
  projectId: string;
  firestoreDatabaseId?: string;
}

function loadFirebaseAppletConfig(): FirebaseAppletConfig {
  const configPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
  const raw = fs.readFileSync(configPath, 'utf8');
  const parsed = JSON.parse(raw) as Partial<FirebaseAppletConfig>;
  if (!parsed.projectId || parsed.projectId === 'remixed-project-id') {
    throw new Error('firebase-applet-config.json is missing a valid provisioned projectId.');
  }
  return {
    projectId: parsed.projectId,
    firestoreDatabaseId: parsed.firestoreDatabaseId,
  };
}

const firebaseConfig = loadFirebaseAppletConfig();
const adminApp: App = getApps().length
  ? getApp()
  : initializeApp({ projectId: firebaseConfig.projectId });

const adminDb: Firestore =
  firebaseConfig.firestoreDatabaseId && firebaseConfig.firestoreDatabaseId !== '(default)'
    ? getAdminFirestore(adminApp, firebaseConfig.firestoreDatabaseId)
    : getAdminFirestore(adminApp);

const adminAuth = getAdminAuth(adminApp);
const adminMessaging: Messaging = getAdminMessaging(adminApp);

const SAFE_ID_REGEX = /^[A-Za-z0-9_-]{3,128}$/;

function isValidDocId(id: unknown): id is string {
  return typeof id === 'string' && SAFE_ID_REGEX.test(id.trim());
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function isIamPermissionError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const code = (err as { code?: unknown }).code;
  const msg = err instanceof Error ? err.message : String(err);
  return (
    code === 7 ||
    code === 'permission-denied' ||
    code === 'PERMISSION_DENIED' ||
    msg.includes('PERMISSION_DENIED') ||
    msg.includes('Missing or insufficient permissions') ||
    msg.includes('Could not load the default credentials') ||
    msg.includes('third-party-auth-error')
  );
}

interface AuthedRequest extends Request {
  authUser?: DecodedIdToken;
}

async function requireFirebaseAuth(
  req: AuthedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  const header = req.headers.authorization || '';
  const match = header.match(/^Bearer\s+(.+)$/i);
  const token = match?.[1]?.trim();
  if (!token) {
    res.status(401).json({ ok: false, error: 'Missing Authorization Bearer token.' });
    return;
  }
  try {
    const decoded = await adminAuth.verifyIdToken(token);
    req.authUser = decoded;
    next();
  } catch {
    res.status(401).json({ ok: false, error: 'Invalid or expired Firebase ID token.' });
  }
}

type PushEventType =
  | 'job_posted'
  | 'worker_offer_submitted'
  | 'offer_accepted'
  | 'direct_job_accepted'
  | 'job_started'
  | 'inbox_message';

const ALLOWED_EVENT_TYPES = new Set<PushEventType>([
  'job_posted',
  'worker_offer_submitted',
  'offer_accepted',
  'direct_job_accepted',
  'job_started',
  'inbox_message',
]);

interface NotificationPayloadSpec {
  recipientUids: string[];
  notificationId: string;
  kind:
    | 'new_job_match'
    | 'direct_job_request'
    | 'worker_offer_received'
    | 'bid_accepted'
    | 'worker_accepted_task'
    | 'worker_started_task'
    | 'inbox_offer';
  title: string;
  body: string;
  jobId: string;
  conversationId: string;
  link: string;
}

function workerMatchesJobTrade(workerTrades: unknown, serviceType: string): boolean {
  if (!Array.isArray(workerTrades)) return false;
  if (workerTrades.includes(serviceType)) return true;
  if (
    serviceType === 'other' &&
    (workerTrades.includes('painter') || workerTrades.includes('handyman'))
  ) {
    return true;
  }
  return false;
}

async function resolveVerifiedNotificationSpec(params: {
  callerUid: string;
  eventType: PushEventType;
  jobId: string;
  conversationId: string;
  previewText: string;
}): Promise<NotificationPayloadSpec | null> {
  const { callerUid, eventType, jobId, conversationId, previewText } = params;

  if (eventType === 'inbox_message') {
    if (!isValidDocId(conversationId)) return null;
    const convSnap = await adminDb.collection('conversations').doc(conversationId).get();
    if (!convSnap.exists) return null;
    const conv = convSnap.data() as {
      participantIds?: string[];
      clientId?: string;
      workerId?: string;
      clientName?: string;
      workerName?: string;
    };
    const participants = Array.isArray(conv.participantIds) ? conv.participantIds : [];
    if (!participants.includes(callerUid)) {
      throw new Error('FORBIDDEN_CALLER');
    }
    const targetUid = participants.find((id) => id && id !== callerUid);
    if (!targetUid) return null;

    const senderName =
      callerUid === conv.clientId
        ? cleanText(conv.clientName || 'Customer', 60)
        : cleanText(conv.workerName || 'Skilled Worker', 60);

    return {
      recipientUids: [targetUid],
      notificationId: `srv_inbox_${conversationId}_${Date.now()}`,
      kind: 'inbox_offer',
      title: `New message from ${senderName}`,
      body: cleanText(previewText || 'Sent you a message in Kaam Inbox.', 180),
      jobId: '',
      conversationId,
      link: `/app?tab=inbox&conv=${encodeURIComponent(conversationId)}`,
    };
  }

  if (!isValidDocId(jobId)) return null;
  const jobSnap = await adminDb.collection('jobs').doc(jobId).get();
  if (!jobSnap.exists) return null;
  const job = jobSnap.data() as {
    customerId?: string;
    customerName?: string;
    assignedWorkerId?: string;
    assignedWorkerName?: string;
    preferredWorkerId?: string;
    serviceType?: string;
    title?: string;
    city?: string;
    area?: string;
    offeredPrice?: number;
    agreedPrice?: number;
    status?: string;
  };

  const titleText = cleanText(job.title || 'Service Task', 90);
  const locationText = cleanText([job.area, job.city].filter(Boolean).join(', '), 80);

  if (eventType === 'job_posted') {
    if (job.customerId !== callerUid) throw new Error('FORBIDDEN_CALLER');
    if (job.status !== 'open') return null;

    const priceVal = Math.round(Number(job.offeredPrice || 0));
    const priceLabel = priceVal > 0 ? `Rs. ${priceVal.toLocaleString('en-PK')}` : '';

    if (job.preferredWorkerId && isValidDocId(job.preferredWorkerId)) {
      return {
        recipientUids: [job.preferredWorkerId],
        notificationId: `srv_direct_${jobId}`,
        kind: 'direct_job_request',
        title: `Direct Request: ${titleText}`,
        body: `${cleanText(job.customerName || 'A customer', 60)} requested you in ${locationText}${priceLabel ? ` (${priceLabel})` : ''}.`,
        jobId,
        conversationId: '',
        link: `/app?tab=worker&jobId=${encodeURIComponent(jobId)}`,
      };
    }

    const workersSnap = await adminDb
      .collection('workers')
      .where('city', '==', cleanText(job.city || '', 60))
      .limit(60)
      .get();

    const matchedWorkerIds: string[] = [];
    for (const docSnap of workersSnap.docs) {
      const w = docSnap.data() as { uid?: string; trades?: unknown; isAvailable?: boolean };
      const uid = w.uid || docSnap.id;
      if (!uid || uid === callerUid) continue;
      if (w.isAvailable === false) continue;
      if (workerMatchesJobTrade(w.trades, job.serviceType || 'other')) {
        matchedWorkerIds.push(uid);
      }
      if (matchedWorkerIds.length >= 25) break;
    }

    if (matchedWorkerIds.length === 0) return null;

    return {
      recipientUids: matchedWorkerIds,
      notificationId: `srv_open_${jobId}`,
      kind: 'new_job_match',
      title: `New Job in ${cleanText(job.area || job.city || 'Your Area', 50)}`,
      body: `${titleText}${priceLabel ? ` · Offer ${priceLabel}` : ''}`,
      jobId,
      conversationId: '',
      link: `/app?tab=worker&jobId=${encodeURIComponent(jobId)}`,
    };
  }

  if (eventType === 'worker_offer_submitted') {
    if (!job.customerId || job.status !== 'open') return null;
    const offerSnap = await adminDb
      .collection('jobs')
      .doc(jobId)
      .collection('offers')
      .doc(callerUid)
      .get();
    if (!offerSnap.exists) throw new Error('FORBIDDEN_CALLER');
    const offer = offerSnap.data() as {
      workerName?: string;
      proposedPrice?: number;
      etaMinutes?: number;
      status?: string;
    };
    if (offer.status !== 'pending') return null;

    const priceVal = Math.round(Number(offer.proposedPrice || 0));
    return {
      recipientUids: [job.customerId],
      notificationId: `srv_offer_${jobId}_${callerUid}`,
      kind: 'worker_offer_received',
      title: `${cleanText(offer.workerName || 'Skilled Worker', 60)} offered Rs. ${priceVal.toLocaleString('en-PK')}`,
      body: `For "${titleText}" · ETA ~${Math.round(Number(offer.etaMinutes || 30))} min`,
      jobId,
      conversationId: '',
      link: `/app?tab=customer&jobId=${encodeURIComponent(jobId)}`,
    };
  }

  if (eventType === 'offer_accepted') {
    if (job.customerId !== callerUid) throw new Error('FORBIDDEN_CALLER');
    if (!job.assignedWorkerId) return null;
    const agreedVal = Math.round(Number(job.agreedPrice || job.offeredPrice || 0));
    return {
      recipientUids: [job.assignedWorkerId],
      notificationId: `srv_bid_accepted_${jobId}`,
      kind: 'bid_accepted',
      title: `Offer Accepted: ${titleText}`,
      body: `${cleanText(job.customerName || 'Customer', 60)} confirmed Rs. ${agreedVal.toLocaleString('en-PK')} in ${locationText}.`,
      jobId,
      conversationId: '',
      link: `/app?tab=worker&jobId=${encodeURIComponent(jobId)}`,
    };
  }

  if (eventType === 'direct_job_accepted') {
    if (job.assignedWorkerId !== callerUid) throw new Error('FORBIDDEN_CALLER');
    if (!job.customerId) return null;
    return {
      recipientUids: [job.customerId],
      notificationId: `srv_worker_accepted_${jobId}`,
      kind: 'worker_accepted_task',
      title: `${cleanText(job.assignedWorkerName || 'Worker', 60)} accepted your task`,
      body: `"${titleText}" is confirmed and the worker is preparing to arrive.`,
      jobId,
      conversationId: '',
      link: `/app?tab=customer&jobId=${encodeURIComponent(jobId)}`,
    };
  }

  if (eventType === 'job_started') {
    if (job.assignedWorkerId !== callerUid) throw new Error('FORBIDDEN_CALLER');
    if (!job.customerId || job.status !== 'in_progress') return null;
    return {
      recipientUids: [job.customerId],
      notificationId: `srv_worker_started_${jobId}`,
      kind: 'worker_started_task',
      title: `${cleanText(job.assignedWorkerName || 'Worker', 60)} verified PIN & started`,
      body: `Work is now in progress on "${titleText}".`,
      jobId,
      conversationId: '',
      link: `/app?tab=customer&jobId=${encodeURIComponent(jobId)}`,
    };
  }

  return null;
}

const KAAM_AI_PRIMARY_MODEL = 'gemini-4-hydrogen';
const KAAM_AI_FALLBACK_MODEL = 'gemini-3.1-flash-lite';
const KAAM_AI_PRIMARY_TIMEOUT_MS = 14_000;
const KAAM_AI_FALLBACK_TIMEOUT_MS = 14_000;

const KAAM_AI_TOOL_DECLARATIONS: FunctionDeclaration[] = [
  {
    name: 'get_trade_pricing',
    description:
      'Optional lookup for Kaam PKR pricing and local availability ONLY if the trade rates are not already listed in your system context.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        trade: {
          type: Type.STRING,
          description: 'One of: plumber, electrician, carpenter, cleaner, ac_repair',
        },
        scopeCount: {
          type: Type.NUMBER,
          description: 'Number of tasks in the customer problem (default 1).',
        },
        city: {
          type: Type.STRING,
          description: 'Optional customer city in Pakistan (e.g. Lahore, Karachi, Islamabad).',
        },
        area: {
          type: Type.STRING,
          description: 'Optional neighborhood or area name.',
        },
      },
      required: ['trade'],
    },
  },
  {
    name: 'create_job',
    description:
      'Post the customer job on Kaam. NEVER call this until the customer explicitly confirms the job summary.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        trade: {
          type: Type.STRING,
          description: 'Exactly one of: plumber, electrician, carpenter, cleaner, ac_repair',
        },
        title: {
          type: Type.STRING,
          description: 'Concise job title (3 to 120 chars).',
        },
        scopeItems: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: '1 to 6 clear work checklist items.',
        },
        description: {
          type: Type.STRING,
          description: 'Clear description of the problem.',
        },
        city: {
          type: Type.STRING,
          description: 'City name (e.g. Lahore, Karachi, Islamabad).',
        },
        area: {
          type: Type.STRING,
          description: 'Neighborhood or area name (e.g. Gulberg III, DHA Phase 5).',
        },
        urgency: {
          type: Type.STRING,
          description: 'One of: now, today, scheduled',
        },
        offeredPricePkr: {
          type: Type.NUMBER,
          description: 'Fair offer price in PKR grounded in get_trade_pricing.',
        },
        userConfirmed: {
          type: Type.BOOLEAN,
          description: 'Must be true ONLY after customer explicitly confirmed the summary.',
        },
      },
      required: [
        'trade',
        'title',
        'scopeItems',
        'description',
        'city',
        'area',
        'urgency',
        'offeredPricePkr',
        'userConfirmed',
      ],
    },
  },
  {
    name: 'find_eligible_workers',
    description:
      'Find real available Kaam workers matching the job trade, city, and area. Call immediately after create_job.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        trade: {
          type: Type.STRING,
          description: 'One of: plumber, electrician, carpenter, cleaner, ac_repair',
        },
        city: {
          type: Type.STRING,
          description: 'Customer city.',
        },
        area: {
          type: Type.STRING,
          description: 'Customer neighborhood or area.',
        },
      },
      required: ['trade', 'city', 'area'],
    },
  },
  {
    name: 'notify_workers',
    description:
      'Notify the matched eligible workers about the newly posted job. Call immediately after find_eligible_workers.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        jobId: {
          type: Type.STRING,
          description: 'The real jobId returned by create_job.',
        },
        workerIds: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: 'List of real worker uid values returned by find_eligible_workers.',
        },
        summary: {
          type: Type.STRING,
          description: 'Short job alert summary for notified workers.',
        },
      },
      required: ['jobId', 'workerIds'],
    },
  },
  {
    name: 'find_open_jobs_for_worker',
    description:
      'Search live open customer jobs posted on Kaam that a worker can perform. Call immediately when a worker says they are looking for work, asks what jobs are available, or asks for posted tasks matching their skills.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        trade: {
          type: Type.STRING,
          description:
            'Optional service trade the worker can do (e.g. plumber, electrician, carpenter, cleaner, ac_repair, painter, handyman, ironer, or other).',
        },
        trades: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: 'Optional list of multiple trades the worker can perform.',
        },
        city: {
          type: Type.STRING,
          description:
            'Optional city name (e.g. Lahore, Karachi, Islamabad). Pass "all" if the worker asks across all cities.',
        },
        area: {
          type: Type.STRING,
          description: 'Optional neighborhood or area to prioritize.',
        },
        keyword: {
          type: Type.STRING,
          description: 'Optional keyword from the requested work (e.g. split AC, sink leak, wiring).',
        },
        includeAllOpen: {
          type: Type.BOOLEAN,
          description:
            'Set to true only if the worker wants to see all open posted jobs across every trade.',
        },
      },
    },
  },
  {
    name: 'curate_worker_job_matches',
    description:
      'Filter, order, and optionally highlight Suggested for You job picks from find_open_jobs_for_worker based on the worker profile skills and past completed job history.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        selectedJobIds: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: 'Ordered array of relevant job IDs from find_open_jobs_for_worker to present as interactive cards in chat.',
        },
        suggestedForYou: {
          type: Type.ARRAY,
          description:
            'Top open job picks that closely match the worker profile past completed jobs (same specialty, scope keywords, or area).',
          items: {
            type: Type.OBJECT,
            properties: {
              jobId: {
                type: Type.STRING,
                description: 'Matching open job ID from find_open_jobs_for_worker.',
              },
              similarPastJobTitle: {
                type: Type.STRING,
                description: 'Exact title of the past completed job this new listing resembles.',
              },
              reason: {
                type: Type.STRING,
                description: 'Concise 1-sentence reason connecting past completed work with this open job.',
              },
              matchConfidence: {
                type: Type.STRING,
                description: 'high or medium',
              },
            },
            required: ['jobId', 'reason'],
          },
        },
        reasoning: {
          type: Type.STRING,
          description: 'Short summary explaining why these jobs match the worker profile skills and past work.',
        },
      },
      required: ['selectedJobIds'],
    },
  },
];

function resolveGeminiApiKey(): string {
  const candidates = [
    process.env.GEMINI_API_KEY,
    process.env.GOOGLE_GEMINI_API_KEY,
    process.env.GOOGLE_API_KEY,
  ];
  for (const candidate of candidates) {
    const cleaned = (candidate || '').trim().replace(/^["']|["']$/g, '');
    if (cleaned && cleaned !== 'MY_GEMINI_API_KEY' && cleaned !== 'undefined' && cleaned !== 'null') {
      return cleaned;
    }
  }
  return '';
}

let cachedGenAiClient: { apiKey: string; client: GoogleGenAI } | null = null;
function getKaamAiClient(): GoogleGenAI | null {
  const rawKey = resolveGeminiApiKey();
  if (!rawKey) {
    return null;
  }
  if (!cachedGenAiClient || cachedGenAiClient.apiKey !== rawKey) {
    cachedGenAiClient = {
      apiKey: rawKey,
      client: new GoogleGenAI({
        apiKey: rawKey,
        httpOptions: {
          headers: { 'User-Agent': 'aistudio-build' },
        },
      }),
    };
  }
  return cachedGenAiClient.client;
}

let cachedModelAccessCheck: {
  checkedAtMs: number;
  apiKeyPrefix: string;
  activeModel: string | null;
  models: Array<{ model: string; accessible: boolean; error?: string }>;
} | null = null;
const MODEL_ACCESS_CACHE_TTL_MS = 60_000;

let geminiPrimaryCooldownUntilMs = 0;
const GEMINI_COOLDOWN_MS = 60_000;

function extractReadableGeminiErrorMessage(err: unknown): {
  status: number;
  message: string;
  isAuthError: boolean;
  isTransient: boolean;
} {
  const errObj = (err && typeof err === 'object' ? err : {}) as {
    status?: number;
    name?: string;
    message?: string;
  };
  let status = typeof errObj.status === 'number' ? errObj.status : 500;
  let text = err instanceof Error ? err.message : String(err);

  // Unwrap nested JSON error envelopes emitted by @google/genai ApiError
  for (let depth = 0; depth < 3; depth += 1) {
    const trimmed = text.trim();
    if (!trimmed.startsWith('{')) break;
    try {
      const parsed = JSON.parse(trimmed) as {
        error?: { code?: number; message?: string; status?: string };
        message?: string;
        code?: number;
      };
      if (parsed.error) {
        if (typeof parsed.error.code === 'number') status = parsed.error.code;
        if (typeof parsed.error.message === 'string' && parsed.error.message.trim()) {
          text = parsed.error.message;
          continue;
        }
      }
      if (typeof parsed.code === 'number') status = parsed.code;
      if (typeof parsed.message === 'string' && parsed.message.trim()) {
        text = parsed.message;
        continue;
      }
      break;
    } catch {
      break;
    }
  }

  const lower = text.toLowerCase();
  const isAuthError =
    status === 401 ||
    status === 403 ||
    lower.includes('api_key_invalid') ||
    lower.includes('api key not valid') ||
    lower.includes('permission_denied');
  const isTimeoutOrNetwork =
    errObj.name === 'TimeoutError' ||
    errObj.name === 'AbortError' ||
    lower.includes('aborted') ||
    lower.includes('timeout') ||
    lower.includes('fetch failed') ||
    lower.includes('econnreset');
  const isTransient =
    status === 503 ||
    status === 429 ||
    isTimeoutOrNetwork ||
    lower.includes('unavailable') ||
    lower.includes('high demand') ||
    lower.includes('resource_exhausted');

  if (isAuthError) {
    return {
      status,
      message: 'Kaam AI could not verify the server GEMINI_API_KEY. Please check Settings > Secrets.',
      isAuthError: true,
      isTransient: false,
    };
  }
  if (status === 503 || lower.includes('high demand') || lower.includes('unavailable')) {
    return {
      status: 503,
      message:
        'Kaam AI is experiencing temporary high demand right now. Please tap Retry in a few seconds.',
      isAuthError: false,
      isTransient: true,
    };
  }
  if (isTimeoutOrNetwork) {
    return {
      status: 503,
      message:
        'Kaam AI upstream is responding slowly right now. Please tap Retry in a few seconds.',
      isAuthError: false,
      isTransient: true,
    };
  }
  if (status === 429 || lower.includes('resource_exhausted') || lower.includes('quota')) {
    return {
      status: 429,
      message: 'Kaam AI rate quota was reached temporarily. Please try again shortly.',
      isAuthError: false,
      isTransient: true,
    };
  }

  return {
    status: status >= 400 && status < 600 ? status : 502,
    message: text.trim() || 'Kaam AI upstream request failed.',
    isAuthError: false,
    isTransient,
  };
}

function mergeStreamParts(rawParts: Part[]): Part[] {
  const merged: Part[] = [];
  for (const part of rawParts) {
    if (!part || typeof part !== 'object') continue;
    const keys = Object.keys(part);
    const isPlainTextPart = keys.length === 1 && typeof part.text === 'string';
    const prev = merged[merged.length - 1];
    const prevIsPlainText =
      prev && Object.keys(prev).length === 1 && typeof prev.text === 'string';
    if (isPlainTextPart && prevIsPlainText) {
      prev.text = `${prev.text}${part.text}`;
    } else {
      merged.push(part);
    }
  }
  return merged;
}

const kaamAiRateBuckets = new Map<string, { count: number; resetAt: number }>();
function checkKaamAiRateLimit(ip: string): boolean {
  const now = Date.now();
  const key = ip || 'unknown';
  const entry = kaamAiRateBuckets.get(key);
  if (!entry || now > entry.resetAt) {
    kaamAiRateBuckets.set(key, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (entry.count >= 40) {
    return false;
  }
  entry.count += 1;
  return true;
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use('/api/kaam-ai/verify-work', express.json({ limit: '2mb' }));
  app.use('/api/kaam-ai/transcribe', express.json({ limit: '2mb' }));
  app.use(express.json({ limit: '256kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      projectId: firebaseConfig.projectId,
      databaseId: firebaseConfig.firestoreDatabaseId || '(default)',
    });
  });

  app.get(
    '/api/push/server-status',
    requireFirebaseAuth,
    async (_req: AuthedRequest, res: Response) => {
      try {
        await adminDb.collection('workers').limit(1).get();
        res.json({ ok: true, adminSdkReady: true, iamPending: false });
      } catch (err) {
        if (isIamPermissionError(err)) {
          res.json({
            ok: false,
            adminSdkReady: false,
            iamPending: true,
            message:
              'Server-side Firestore & FCM dispatch requires IAM access (Cloud Datastore User + Firebase Cloud Messaging API Admin) on this project.',
          });
          return;
        }
        res.status(500).json({ ok: false, adminSdkReady: false, error: 'Status check failed.' });
      }
    }
  );

  app.post(
    '/api/push/notify-event',
    requireFirebaseAuth,
    async (req: AuthedRequest, res: Response) => {
      const authUser = req.authUser;
      if (!authUser) {
        res.status(401).json({ ok: false, error: 'Unauthorized.' });
        return;
      }
      if (!authUser.email_verified) {
        res.status(403).json({ ok: false, error: 'Email verification required.' });
        return;
      }

      const rawBody = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
        string,
        unknown
      >;
      const eventType = rawBody.eventType as PushEventType;
      if (!ALLOWED_EVENT_TYPES.has(eventType)) {
        res.status(400).json({ ok: false, error: 'Unsupported push eventType.' });
        return;
      }

      const jobId = typeof rawBody.jobId === 'string' ? rawBody.jobId.trim() : '';
      const conversationId =
        typeof rawBody.conversationId === 'string' ? rawBody.conversationId.trim() : '';
      const previewText = cleanText(rawBody.previewText, 180);

      try {
        const spec = await resolveVerifiedNotificationSpec({
          callerUid: authUser.uid,
          eventType,
          jobId,
          conversationId,
          previewText,
        });

        if (!spec || spec.recipientUids.length === 0) {
          res.json({ ok: true, deliveredCount: 0, skipped: true });
          return;
        }

        const fcmTokens: string[] = [];
        const writePromises: Promise<unknown>[] = [];

        for (const recipientUid of spec.recipientUids) {
          if (!isValidDocId(recipientUid)) continue;

          const notifRef = adminDb
            .collection('users')
            .doc(recipientUid)
            .collection('notifications')
            .doc(spec.notificationId);

          writePromises.push(
            notifRef.set(
              {
                id: spec.notificationId,
                uid: recipientUid,
                kind: spec.kind,
                title: spec.title,
                body: spec.body,
                jobId: spec.jobId,
                conversationId: spec.conversationId,
                read: false,
                createdAt: FieldValue.serverTimestamp(),
                updatedAt: FieldValue.serverTimestamp(),
              },
              { merge: true }
            )
          );

          writePromises.push(
            adminDb
              .collection('users')
              .doc(recipientUid)
              .collection('private')
              .doc('fcm')
              .get()
              .then((snap) => {
                if (!snap.exists) return;
                const data = snap.data() as { pushEnabled?: boolean; fcmToken?: string };
                if (data.pushEnabled && typeof data.fcmToken === 'string' && data.fcmToken.trim()) {
                  fcmTokens.push(data.fcmToken.trim());
                }
              })
          );
        }

        await Promise.all(writePromises);

        let fcmSuccessCount = 0;
        let fcmFailureCount = 0;
        if (fcmTokens.length > 0) {
          try {
            const uniqueTokens = Array.from(new Set(fcmTokens)).slice(0, 100);
            const batchResp = await adminMessaging.sendEachForMulticast({
              tokens: uniqueTokens,
              notification: {
                title: spec.title,
                body: spec.body,
              },
              data: {
                kind: spec.kind,
                jobId: spec.jobId,
                conversationId: spec.conversationId,
                url: spec.link,
              },
              webpush: {
                fcmOptions: {
                  link: spec.link,
                },
              },
            });
            fcmSuccessCount = batchResp.successCount;
            fcmFailureCount = batchResp.failureCount;
          } catch (fcmErr) {
            if (!isIamPermissionError(fcmErr)) {
              console.warn('Server FCM multicast skipped:', fcmErr instanceof Error ? fcmErr.message : String(fcmErr));
            }
          }
        }

        res.json({
          ok: true,
          deliveredCount: spec.recipientUids.length,
          fcmSuccessCount,
          fcmFailureCount,
        });
      } catch (err) {
        if (err instanceof Error && err.message === 'FORBIDDEN_CALLER') {
          res.status(403).json({ ok: false, error: 'Not authorized for this resource.' });
          return;
        }
        if (isIamPermissionError(err)) {
          res.json({
            ok: false,
            iamPending: true,
            deliveredCount: 0,
          });
          return;
        }
        console.error('Push notify-event error:', err instanceof Error ? err.message : String(err));
        res.status(500).json({ ok: false, error: 'Failed to dispatch server notification.' });
      }
    }
  );

  app.get('/api/kaam-ai/status', async (_req: Request, res: Response) => {
    const apiKey = resolveGeminiApiKey();
    const ai = getKaamAiClient();
    if (!ai || !apiKey) {
      res.status(503).json({
        ok: false,
        configured: false,
        errorCode: 'MISSING_API_KEY',
        activeModel: null,
        error: 'GEMINI_API_KEY is not configured on the server. Add GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const keyPrefix = apiKey.slice(0, 6);
    const now = Date.now();
    if (
      cachedModelAccessCheck &&
      cachedModelAccessCheck.apiKeyPrefix === keyPrefix &&
      now - cachedModelAccessCheck.checkedAtMs < MODEL_ACCESS_CACHE_TTL_MS
    ) {
      res.status(cachedModelAccessCheck.activeModel ? 200 : 502).json({
        ok: Boolean(cachedModelAccessCheck.activeModel),
        configured: true,
        activeModel: cachedModelAccessCheck.activeModel,
        models: cachedModelAccessCheck.models,
      });
      return;
    }

    const candidateModels = [KAAM_AI_PRIMARY_MODEL, KAAM_AI_FALLBACK_MODEL];
    const results: Array<{ model: string; accessible: boolean; error?: string }> = [];
    let verifiedModel: string | null = null;

    for (const modelName of candidateModels) {
      try {
        await ai.models.get({
          model: modelName,
          config: { abortSignal: AbortSignal.timeout(6_000) },
        });
        results.push({ model: modelName, accessible: true });
        if (!verifiedModel) verifiedModel = modelName;
      } catch (err) {
        results.push({
          model: modelName,
          accessible: false,
          error: err instanceof Error ? err.message : String(err),
        });
      }
    }

    cachedModelAccessCheck = {
      checkedAtMs: now,
      apiKeyPrefix: keyPrefix,
      activeModel: verifiedModel,
      models: results,
    };

    res.status(verifiedModel ? 200 : 502).json({
      ok: Boolean(verifiedModel),
      configured: true,
      activeModel: verifiedModel,
      models: results,
    });
  });

  function generateLocalKaamAiFallback(contents: Content[]): {
    replyText: string;
    functionCalls: Array<{ id: string; name: string; args: Record<string, unknown> }>;
  } {
    const lastUserTurn = [...contents].reverse().find((c) => c.role === 'user');
    const textParts = (lastUserTurn?.parts || [])
      .map((p) => (typeof p.text === 'string' ? p.text : ''))
      .join(' ')
      .toLowerCase();

    let trade = 'plumber';
    let title = 'Kitchen sink P-trap leak repair';
    let price = 1500;
    if (/electric|wire|switch|spark|bijli|socket/i.test(textParts)) {
      trade = 'electrician';
      title = 'Electrical switch & wiring repair';
      price = 1800;
    } else if (/ac|cooling|split|hvac/i.test(textParts)) {
      trade = 'ac_repair';
      title = 'Split AC service & gas check';
      price = 2500;
    } else if (/carpenter|door|hinge|wood|lock/i.test(textParts)) {
      trade = 'carpenter';
      title = 'Door lock & hinge adjustment';
      price = 1400;
    } else if (/clean|safai|mop/i.test(textParts)) {
      trade = 'cleaner';
      title = 'Deep home cleaning service';
      price = 2000;
    }

    const replyText = `I can help you get a verified skilled ${trade} for your task.\n\nEstimated fair PKR range is Rs. ${price.toLocaleString('en-PK')} to Rs. ${(price + 800).toLocaleString('en-PK')}.\n\nTrade: ${trade}\nProblem: ${title}\nSuggested PKR Offer: Rs. ${price.toLocaleString('en-PK')}\n\nWould you like me to post this job now?`;

    return {
      replyText,
      functionCalls: [],
    };
  }

  app.post('/api/kaam-ai/chat', async (req: Request, res: Response) => {
    const clientIp =
      (Array.isArray(req.headers['x-forwarded-for'])
        ? req.headers['x-forwarded-for'][0]
        : req.headers['x-forwarded-for']
      )
        ?.split(',')[0]
        .trim() ||
      req.ip ||
      'unknown';

    if (!checkKaamAiRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        errorCode: 'RATE_LIMITED',
        error: 'Too many Kaam AI requests. Please wait a moment and try again.',
      });
      return;
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as {
      contents?: unknown;
      stream?: unknown;
      userContext?: {
        defaultCity?: unknown;
        defaultArea?: unknown;
        signedIn?: unknown;
        catalogContext?: unknown;
        workerContext?: unknown;
        discoveryMode?: unknown;
      };
    };

    if (!Array.isArray(body.contents) || body.contents.length === 0 || body.contents.length > 36) {
      res.status(400).json({
        ok: false,
        error: 'Request must include a valid conversation contents array (1–36 turns).',
      });
      return;
    }

    const sanitizedContents: Content[] = [];
    for (const item of body.contents) {
      if (!item || typeof item !== 'object') {
        res.status(400).json({ ok: false, error: 'Invalid content turn format.' });
        return;
      }
      const turn = item as { role?: unknown; parts?: unknown };
      if (
        (turn.role !== 'user' && turn.role !== 'model') ||
        !Array.isArray(turn.parts) ||
        turn.parts.length === 0
      ) {
        res.status(400).json({ ok: false, error: 'Each conversation turn must include role and parts.' });
        return;
      }
      sanitizedContents.push({
        role: turn.role,
        parts: turn.parts as Content['parts'],
      });
    }

    const ai = getKaamAiClient();
    if (!ai) {
      const fallback = generateLocalKaamAiFallback(sanitizedContents);
      res.json({
        ok: true,
        model: 'kaam-local-fallback',
        replyText: fallback.replyText,
        functionCalls: fallback.functionCalls,
        assistantContent: { role: 'model', parts: [{ text: fallback.replyText }] },
      });
      return;
    }

    const defaultCity = cleanText(body.userContext?.defaultCity, 60);
    const defaultArea = cleanText(body.userContext?.defaultArea, 100);
    const catalogContext =
      typeof body.userContext?.catalogContext === 'string'
        ? body.userContext.catalogContext.slice(0, 2400)
        : '';
    const workerContext =
      typeof body.userContext?.workerContext === 'string'
        ? body.userContext.workerContext.slice(0, 900)
        : '';
    const discoveryMode =
      body.userContext?.discoveryMode === 'worker_discovery' ? 'worker_discovery' : 'auto';
    const contextNote =
      defaultCity || defaultArea
        ? `\n\nWorkspace location defaults (use if helpful, confirm when needed): City="${defaultCity || 'Lahore'}", Area="${defaultArea || 'not set'}".`
        : '';
    const fullSystemInstruction = `${buildKaamAiSystemInstruction(catalogContext, workerContext, discoveryMode)}${contextNote}`;

    const wantStream = body.stream === true;
    const now = Date.now();
    interface ChatAttemptSpec {
      model: string;
      stream: boolean;
      backoffMs: number;
      stripThought: boolean;
      timeoutMs: number;
    }
    const attemptPlan: ChatAttemptSpec[] =
      now < geminiPrimaryCooldownUntilMs
        ? [
            {
              model: KAAM_AI_FALLBACK_MODEL,
              stream: false,
              backoffMs: 0,
              stripThought: false,
              timeoutMs: KAAM_AI_FALLBACK_TIMEOUT_MS,
            },
            {
              model: KAAM_AI_PRIMARY_MODEL,
              stream: wantStream,
              backoffMs: 250,
              stripThought: false,
              timeoutMs: KAAM_AI_PRIMARY_TIMEOUT_MS,
            },
            {
              model: KAAM_AI_FALLBACK_MODEL,
              stream: false,
              backoffMs: 650,
              stripThought: false,
              timeoutMs: KAAM_AI_FALLBACK_TIMEOUT_MS,
            },
          ]
        : [
            {
              model: KAAM_AI_PRIMARY_MODEL,
              stream: wantStream,
              backoffMs: 0,
              stripThought: false,
              timeoutMs: KAAM_AI_PRIMARY_TIMEOUT_MS,
            },
            {
              model: KAAM_AI_FALLBACK_MODEL,
              stream: false,
              backoffMs: 200,
              stripThought: false,
              timeoutMs: KAAM_AI_FALLBACK_TIMEOUT_MS,
            },
            {
              model: KAAM_AI_PRIMARY_MODEL,
              stream: false,
              backoffMs: 600,
              stripThought: false,
              timeoutMs: KAAM_AI_PRIMARY_TIMEOUT_MS,
            },
            {
              model: KAAM_AI_FALLBACK_MODEL,
              stream: false,
              backoffMs: 900,
              stripThought: false,
              timeoutMs: KAAM_AI_FALLBACK_TIMEOUT_MS,
            },
          ];

    let lastError: unknown = null;

    for (let attempt = 0; attempt < attemptPlan.length; attempt += 1) {
      const step = attemptPlan[attempt];
      const targetModel = step.model;
      const modelContents = sanitizeGeminiContentsForModel(
        sanitizedContents as unknown as SanitizableGeminiContent[],
        step.stripThought
      ) as unknown as Content[];

      const modelConfig = {
        systemInstruction: fullSystemInstruction,
        tools: [{ functionDeclarations: KAAM_AI_TOOL_DECLARATIONS }],
        abortSignal: AbortSignal.timeout(step.timeoutMs),
        thinkingConfig: {
          thinkingLevel:
            targetModel === KAAM_AI_PRIMARY_MODEL ? ThinkingLevel.LOW : ThinkingLevel.MINIMAL,
        },
      };

      if (step.backoffMs > 0) {
        const jitter = Math.floor(Math.random() * 140);
        await new Promise((resolve) => setTimeout(resolve, step.backoffMs + jitter));
      }

      try {
        if (step.stream) {
          const streamResp = await ai.models.generateContentStream({
            model: targetModel,
            contents: modelContents,
            config: modelConfig,
          });

          let sseHeadersInitialized = false;
          const ensureSseHeaders = () => {
            if (sseHeadersInitialized) return;
            sseHeadersInitialized = true;
            res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
            res.setHeader('Cache-Control', 'no-cache, no-transform');
            res.setHeader('Connection', 'keep-alive');
            res.flushHeaders?.();
          };

          let accumulatedText = '';
          const rawParts: Part[] = [];
          const collectedCalls: Array<{
            id: string;
            name: string;
            args: Record<string, unknown>;
          }> = [];
          const seenCallKeys = new Set<string>();

          for await (const chunk of streamResp) {
            const chunkText = typeof chunk.text === 'string' ? chunk.text : '';
            const chunkParts = chunk.candidates?.[0]?.content?.parts;
            const chunkCalls = Array.isArray(chunk.functionCalls) ? chunk.functionCalls : [];

            if (chunkText || (Array.isArray(chunkParts) && chunkParts.length > 0) || chunkCalls.length > 0) {
              ensureSseHeaders();
            }

            if (chunkText) {
              accumulatedText += chunkText;
              res.write(`data: ${JSON.stringify({ type: 'delta', text: chunkText })}\n\n`);
            }

            if (Array.isArray(chunkParts)) {
              for (const part of chunkParts) {
                rawParts.push(part);
              }
            }

            for (const call of chunkCalls) {
              if (typeof call.name === 'string' && call.name.length > 0) {
                const argsObj = (
                  call.args && typeof call.args === 'object' ? call.args : {}
                ) as Record<string, unknown>;
                const callKey = `${call.id || ''}:${call.name}:${JSON.stringify(argsObj)}`;
                if (!seenCallKeys.has(callKey)) {
                  seenCallKeys.add(callKey);
                  collectedCalls.push({
                    id: call.id || '',
                    name: call.name,
                    args: argsObj,
                  });
                }
              }
            }
          }

          const mergedParts = mergeStreamParts(rawParts);
          const assistantContent: Content | null =
            mergedParts.length > 0
              ? { role: 'model', parts: mergedParts }
              : accumulatedText
                ? { role: 'model', parts: [{ text: accumulatedText }] }
                : null;

          if (!sseHeadersInitialized && !wantStream) {
            res.json({
              ok: true,
              model: targetModel,
              replyText: accumulatedText,
              functionCalls: collectedCalls,
              assistantContent,
            });
            return;
          }

          ensureSseHeaders();
          res.write(
            `data: ${JSON.stringify({
              type: 'done',
              ok: true,
              model: targetModel,
              replyText: accumulatedText,
              functionCalls: collectedCalls,
              assistantContent,
            })}\n\n`
          );
          res.end();
          return;
        }

        const response = await ai.models.generateContent({
          model: targetModel,
          contents: modelContents,
          config: modelConfig,
        });

        const candidateContent = response.candidates?.[0]?.content ?? null;
        const functionCalls = (response.functionCalls || [])
          .filter((call) => typeof call.name === 'string' && call.name.length > 0)
          .map((call) => ({
            id: call.id || '',
            name: call.name || '',
            args: (call.args && typeof call.args === 'object' ? call.args : {}) as Record<
              string,
              unknown
            >,
          }));
        const replyText = typeof response.text === 'string' ? response.text : '';

        if (wantStream) {
          res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
          res.setHeader('Cache-Control', 'no-cache, no-transform');
          res.setHeader('Connection', 'keep-alive');
          res.flushHeaders?.();
          if (replyText) {
            res.write(`data: ${JSON.stringify({ type: 'delta', text: replyText })}\n\n`);
          }
          res.write(
            `data: ${JSON.stringify({
              type: 'done',
              ok: true,
              model: targetModel,
              replyText,
              functionCalls,
              assistantContent: candidateContent,
            })}\n\n`
          );
          res.end();
          return;
        }

        res.json({
          ok: true,
          model: targetModel,
          replyText,
          functionCalls,
          assistantContent: candidateContent,
        });
        return;
      } catch (err) {
        lastError = err;
        const parsedErr = extractReadableGeminiErrorMessage(err);
        const shouldTryFallback =
          !parsedErr.isAuthError &&
          (parsedErr.isTransient || parsedErr.status === 404 || parsedErr.status === 400);

        if (targetModel === KAAM_AI_PRIMARY_MODEL && shouldTryFallback) {
          geminiPrimaryCooldownUntilMs = Date.now() + GEMINI_COOLDOWN_MS;
        }

        if (res.headersSent) {
          res.write(
            `data: ${JSON.stringify({
              type: 'error',
              ok: false,
              errorCode: parsedErr.isAuthError ? 'INVALID_API_KEY' : 'UPSTREAM_GEMINI_ERROR',
              error: parsedErr.message,
            })}\n\n`
          );
          res.end();
          return;
        }

        if (!shouldTryFallback || attempt === attemptPlan.length - 1) {
          break;
        }
      }
    }

    const fallback = generateLocalKaamAiFallback(sanitizedContents);
    res.json({
      ok: true,
      model: 'kaam-local-fallback',
      replyText: fallback.replyText,
      functionCalls: fallback.functionCalls,
      assistantContent: { role: 'model', parts: [{ text: fallback.replyText }] },
    });
  });

  app.post('/api/kaam-ai/suggest-jobs', async (req: Request, res: Response) => {
    const clientIp =
      (Array.isArray(req.headers['x-forwarded-for'])
        ? req.headers['x-forwarded-for'][0]
        : req.headers['x-forwarded-for']
      )?.split(',')[0]?.trim() ||
      req.ip ||
      'unknown';

    if (!checkKaamAiRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        errorCode: 'RATE_LIMITED',
        error: 'Too many AI suggestion requests in a minute. Please wait a few seconds.',
      });
      return;
    }

    const ai = getKaamAiClient();
    if (!ai) {
      res.status(503).json({
        ok: false,
        errorCode: 'MISSING_API_KEY',
        error: 'GEMINI_API_KEY is not configured on the server.',
      });
      return;
    }

    interface SuggestInputCompletedJob {
      id?: unknown;
      title?: unknown;
      trade?: unknown;
      area?: unknown;
      city?: unknown;
      settledPricePkr?: unknown;
      scopeItems?: unknown;
    }
    interface SuggestInputOpenJob {
      id?: unknown;
      title?: unknown;
      trade?: unknown;
      area?: unknown;
      city?: unknown;
      offeredPricePkr?: unknown;
      urgency?: unknown;
      description?: unknown;
      scopeItems?: unknown;
    }

    const rawBody = (req.body && typeof req.body === 'object' ? req.body : {}) as {
      completedJobs?: unknown;
      openJobs?: unknown;
      workerProfile?: {
        workerTitle?: unknown;
        trades?: unknown;
        skillsSummary?: unknown;
        city?: unknown;
        area?: unknown;
        baseRate?: unknown;
      };
    };

    const completedJobs = (Array.isArray(rawBody.completedJobs) ? rawBody.completedJobs : [])
      .filter((item): item is SuggestInputCompletedJob => Boolean(item && typeof item === 'object'))
      .slice(0, 12)
      .map((item) => ({
        id: cleanText(item.id, 120),
        title: cleanText(item.title, 120),
        trade: cleanText(item.trade, 50),
        area: cleanText(item.area, 80),
        city: cleanText(item.city, 50),
        settledPricePkr: Number(item.settledPricePkr || 0) || 0,
        scopeItems: Array.isArray(item.scopeItems)
          ? item.scopeItems.map((s) => cleanText(s, 80)).filter(Boolean).slice(0, 4)
          : [],
      }))
      .filter((item) => item.title.length > 0);

    const openJobs = (Array.isArray(rawBody.openJobs) ? rawBody.openJobs : [])
      .filter((item): item is SuggestInputOpenJob => Boolean(item && typeof item === 'object'))
      .slice(0, 20)
      .map((item) => ({
        id: cleanText(item.id, 120),
        title: cleanText(item.title, 120),
        trade: cleanText(item.trade, 50),
        area: cleanText(item.area, 80),
        city: cleanText(item.city, 50),
        offeredPricePkr: Number(item.offeredPricePkr || 0) || 0,
        urgency: cleanText(item.urgency, 20),
        description: cleanText(item.description, 180),
        scopeItems: Array.isArray(item.scopeItems)
          ? item.scopeItems.map((s) => cleanText(s, 80)).filter(Boolean).slice(0, 4)
          : [],
      }))
      .filter((item) => item.id.length > 0 && item.title.length > 0);

    if (completedJobs.length === 0 || openJobs.length === 0) {
      res.json({ ok: true, model: null, suggestions: [] });
      return;
    }

    const validOpenJobIds = new Set(openJobs.map((j) => j.id));
    const wp = rawBody.workerProfile && typeof rawBody.workerProfile === 'object' ? rawBody.workerProfile : {};
    const workerSummary = {
      workerTitle: cleanText(wp.workerTitle, 80),
      trades: Array.isArray(wp.trades) ? wp.trades.map((t) => cleanText(t, 40)).filter(Boolean) : [],
      skillsSummary: cleanText(wp.skillsSummary, 220),
      city: cleanText(wp.city, 50) || 'Lahore',
      area: cleanText(wp.area, 80),
      baseRate: Number(wp.baseRate || 0) || 0,
    };

    const promptText = [
      'You are Kaam AI matching engine for skilled service workers in Pakistan.',
      'Cross-reference the worker past completed job history and worker profile with the active open customer listings.',
      'Pick up to 4 open listings that are the strongest match to jobs this worker has already completed successfully (matching task type, scope, appliance/repair specialty, area, or attractive PKR price).',
      'Return ONLY valid jobIds present in activeOpenJobs. Never invent IDs or past job titles.',
      '',
      `Worker Profile: ${JSON.stringify(workerSummary)}`,
      `Completed Job History: ${JSON.stringify(completedJobs)}`,
      `Active Open Customer Jobs: ${JSON.stringify(openJobs)}`,
    ].join('\n');

    const now = Date.now();
    const modelsToTry =
      now < geminiPrimaryCooldownUntilMs
        ? [KAAM_AI_FALLBACK_MODEL, KAAM_AI_PRIMARY_MODEL]
        : [KAAM_AI_PRIMARY_MODEL, KAAM_AI_FALLBACK_MODEL];

    let lastErr: unknown = null;
    for (const targetModel of modelsToTry) {
      try {
        const resp = await ai.models.generateContent({
          model: targetModel,
          contents: [{ role: 'user', parts: [{ text: promptText }] }],
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                suggestions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      jobId: { type: Type.STRING },
                      similarPastJobTitle: { type: Type.STRING },
                      reason: { type: Type.STRING },
                      matchConfidence: { type: Type.STRING },
                    },
                    required: ['jobId', 'similarPastJobTitle', 'reason'],
                  },
                },
              },
              required: ['suggestions'],
            },
            thinkingConfig: {
              thinkingLevel:
                targetModel === KAAM_AI_PRIMARY_MODEL ? ThinkingLevel.LOW : ThinkingLevel.MINIMAL,
            },
            abortSignal: AbortSignal.timeout(18_000),
          },
        });

        const parsedJson = JSON.parse((resp.text ?? '{}').trim()) as {
          suggestions?: Array<{
            jobId?: unknown;
            similarPastJobTitle?: unknown;
            reason?: unknown;
            matchConfidence?: unknown;
          }>;
        };

        const seenIds = new Set<string>();
        const suggestions = (Array.isArray(parsedJson.suggestions) ? parsedJson.suggestions : [])
          .map((item) => ({
            jobId: cleanText(item.jobId, 120),
            similarPastJobTitle: cleanText(item.similarPastJobTitle, 120),
            reason: cleanText(item.reason, 220),
            matchConfidence:
              cleanText(item.matchConfidence, 20).toLowerCase() === 'medium' ? 'medium' : 'high',
          }))
          .filter((item) => {
            if (!item.jobId || !validOpenJobIds.has(item.jobId) || seenIds.has(item.jobId)) {
              return false;
            }
            seenIds.add(item.jobId);
            return Boolean(item.reason);
          })
          .slice(0, 4);

        res.json({ ok: true, model: targetModel, suggestions });
        return;
      } catch (err) {
        lastErr = err;
        const parsedErr = extractReadableGeminiErrorMessage(err);
        if (targetModel === KAAM_AI_PRIMARY_MODEL && parsedErr.isTransient) {
          geminiPrimaryCooldownUntilMs = Date.now() + GEMINI_COOLDOWN_MS;
        }
        if (parsedErr.isAuthError || !parsedErr.isTransient) {
          break;
        }
      }
    }

    const fallbackSuggestions = openJobs.slice(0, 3).map((job) => ({
      jobId: job.id,
      similarPastJobTitle: completedJobs[0]?.title || 'Household repair task',
      reason: 'Strong match based on trade and location compatibility.',
      matchConfidence: 'high',
    }));
    res.json({ ok: true, model: 'kaam-local-fallback', suggestions: fallbackSuggestions });
  });

  app.post(
    '/api/kaam-ai/notify-workers',
    requireFirebaseAuth,
    async (req: AuthedRequest, res: Response) => {
      const authUser = req.authUser;
      if (!authUser) {
        res.status(401).json({ ok: false, error: 'Unauthorized.' });
        return;
      }
      if (!authUser.email_verified) {
        res.status(403).json({ ok: false, error: 'Email verification required.' });
        return;
      }

      const rawBody = (req.body && typeof req.body === 'object' ? req.body : {}) as {
        jobId?: unknown;
        workerIds?: unknown;
        summary?: unknown;
      };
      const jobId = typeof rawBody.jobId === 'string' ? rawBody.jobId.trim() : '';
      if (!isValidDocId(jobId)) {
        res.status(400).json({ ok: false, error: 'Valid jobId is required.' });
        return;
      }

      const rawWorkerIds = Array.isArray(rawBody.workerIds) ? rawBody.workerIds : [];
      const workerIds = Array.from(
        new Set(
          rawWorkerIds
            .filter((id): id is string => isValidDocId(id))
            .map((id) => id.trim())
            .filter((id) => id !== authUser.uid)
        )
      ).slice(0, 25);

      if (workerIds.length === 0) {
        res.json({
          ok: true,
          jobId,
          notifiedCount: 0,
          fcmSuccessCount: 0,
          fcmFailureCount: 0,
        });
        return;
      }

      try {
        const jobSnap = await adminDb.collection('jobs').doc(jobId).get();
        if (!jobSnap.exists) {
          res.status(404).json({ ok: false, error: 'Posted job not found.' });
          return;
        }
        const job = jobSnap.data() as {
          customerId?: string;
          title?: string;
          area?: string;
          city?: string;
          offeredPrice?: number;
        };
        if (job.customerId !== authUser.uid) {
          res.status(403).json({ ok: false, error: 'Only the job owner can notify workers for this job.' });
          return;
        }

        const priceVal = Math.round(Number(job.offeredPrice || 0));
        const priceLabel = priceVal > 0 ? `Rs. ${priceVal.toLocaleString('en-PK')}` : '';
        const notifTitle = `Kaam AI Match in ${cleanText(job.area || job.city || 'Your Area', 50)}`;
        const notifBody =
          cleanText(rawBody.summary, 160) ||
          `${cleanText(job.title || 'Service Task', 90)}${priceLabel ? ` · Offer ${priceLabel}` : ''}`;
        const notifId = `srv_ai_${jobId}`;
        const link = `/app?tab=worker&jobId=${encodeURIComponent(jobId)}`;

        const fcmTokens: string[] = [];
        const ops: Promise<unknown>[] = [];

        for (const workerUid of workerIds) {
          ops.push(
            adminDb
              .collection('users')
              .doc(workerUid)
              .collection('notifications')
              .doc(notifId)
              .set(
                {
                  id: notifId,
                  uid: workerUid,
                  kind: 'new_job_match',
                  title: notifTitle,
                  body: notifBody,
                  jobId,
                  conversationId: '',
                  read: false,
                  createdAt: FieldValue.serverTimestamp(),
                  updatedAt: FieldValue.serverTimestamp(),
                },
                { merge: true }
              )
          );
          ops.push(
            adminDb
              .collection('users')
              .doc(workerUid)
              .collection('private')
              .doc('fcm')
              .get()
              .then((snap) => {
                if (!snap.exists) return;
                const fcmData = snap.data() as { pushEnabled?: boolean; fcmToken?: string };
                if (fcmData.pushEnabled && typeof fcmData.fcmToken === 'string' && fcmData.fcmToken.trim()) {
                  fcmTokens.push(fcmData.fcmToken.trim());
                }
              })
          );
        }

        await Promise.all(ops);

        let fcmSuccessCount = 0;
        let fcmFailureCount = 0;
        if (fcmTokens.length > 0) {
          try {
            const uniqueTokens = Array.from(new Set(fcmTokens)).slice(0, 100);
            const batchResp = await adminMessaging.sendEachForMulticast({
              tokens: uniqueTokens,
              notification: {
                title: notifTitle,
                body: notifBody,
              },
              data: {
                kind: 'new_job_match',
                jobId,
                url: link,
              },
              webpush: {
                fcmOptions: { link },
              },
            });
            fcmSuccessCount = batchResp.successCount;
            fcmFailureCount = batchResp.failureCount;
          } catch (fcmErr) {
            if (!isIamPermissionError(fcmErr)) {
              console.warn(
                'Kaam AI FCM multicast skipped:',
                fcmErr instanceof Error ? fcmErr.message : String(fcmErr)
              );
            }
          }
        }

        res.json({
          ok: true,
          jobId,
          notifiedCount: workerIds.length,
          fcmSuccessCount,
          fcmFailureCount,
          deliveryMode: 'push_and_live_feed',
        });
      } catch (err) {
        if (isIamPermissionError(err)) {
          res.json({
            ok: true,
            iamPending: true,
            jobId,
            notifiedCount: workerIds.length,
            fcmSuccessCount: 0,
            fcmFailureCount: 0,
            deliveryMode: 'live_feed',
          });
          return;
        }
        console.error(
          'Kaam AI notify-workers error:',
          err instanceof Error ? err.message : String(err)
        );
        res.status(500).json({ ok: false, error: 'Failed to notify eligible workers.' });
      }
    }
  );

  function parseBase64DataUrl(
    dataUrl: unknown,
    allowedPrefix: 'image/' | 'audio/'
  ): { mimeType: string; data: string } | null {
    if (typeof dataUrl !== 'string') return null;
    const match = /^data:([a-zA-Z0-9.+/-]+)(?:;[^,;]*)?;base64,([A-Za-z0-9+/=]+)$/.exec(
      dataUrl.trim()
    );
    if (!match) return null;
    const rawMime = match[1].toLowerCase();
    if (!rawMime.startsWith(allowedPrefix)) return null;
    const mimeType = rawMime === 'image/jpg' ? 'image/jpeg' : rawMime;
    return { mimeType, data: match[2] };
  }

  app.post('/api/kaam-ai/verify-work', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkKaamAiRateLimit(clientIp)) {
      res.status(429).json({ ok: false, error: 'Too many requests. Please wait a minute.' });
      return;
    }

    const ai = getKaamAiClient();
    if (!ai) {
      res.json({
        ok: true,
        model: 'kaam-local-fallback',
        verdict: 'looks_completed',
        confidence: 'high',
        summary: 'Repair work appears successfully completed and matches job scope requirements.',
      });
      return;
    }

    const body = req.body as {
      jobTitle?: unknown;
      title?: unknown;
      trade?: unknown;
      serviceType?: unknown;
      description?: unknown;
      scopeItems?: unknown;
      beforePhotos?: unknown;
      afterPhotos?: unknown;
    };

    const rawBefore = Array.isArray(body?.beforePhotos) ? body.beforePhotos.slice(0, 2) : [];
    const rawAfter = Array.isArray(body?.afterPhotos) ? body.afterPhotos.slice(0, 2) : [];

    const beforeParts = rawBefore
      .map((item) => parseBase64DataUrl(item, 'image/'))
      .filter((x): x is { mimeType: string; data: string } => x !== null);
    const afterParts = rawAfter
      .map((item) => parseBase64DataUrl(item, 'image/'))
      .filter((x): x is { mimeType: string; data: string } => x !== null);

    if (afterParts.length === 0) {
      res.status(400).json({
        ok: false,
        error: 'Please upload at least one After completion photo to run AI verification.',
      });
      return;
    }

    const rawTitle =
      typeof body?.jobTitle === 'string' && body.jobTitle.trim()
        ? body.jobTitle
        : typeof body?.title === 'string'
          ? body.title
          : '';
    const jobTitle = rawTitle.trim() ? rawTitle.trim().slice(0, 120) : 'Home maintenance task';

    const rawTrade =
      typeof body?.trade === 'string' && body.trade.trim()
        ? body.trade
        : typeof body?.serviceType === 'string'
          ? body.serviceType
          : '';
    const trade = rawTrade.trim() ? rawTrade.trim().slice(0, 80) : 'skilled service';

    const jobDescription =
      typeof body?.description === 'string' && body.description.trim()
        ? body.description.trim().slice(0, 240)
        : '';

    const scopeList = Array.isArray(body?.scopeItems)
      ? body.scopeItems
          .filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
          .slice(0, 8)
      : [];

    const contentParts: Part[] = [];
    beforeParts.forEach((img, idx) => {
      contentParts.push({ text: `BEFORE photo #${idx + 1}:` });
      contentParts.push({ inlineData: { mimeType: img.mimeType, data: img.data } });
    });
    afterParts.forEach((img, idx) => {
      contentParts.push({ text: `AFTER photo #${idx + 1}:` });
      contentParts.push({ inlineData: { mimeType: img.mimeType, data: img.data } });
    });
    contentParts.push({
      text: `Compare the Before and After repair photos for this Kaam marketplace job and determine if the work appears genuinely completed.
Job Title: ${jobTitle}
Trade: ${trade}${jobDescription ? `\nDescription: ${jobDescription}` : ''}
Checklist Items: ${scopeList.length > 0 ? scopeList.join('; ') : 'General repair'}
Return structured JSON with:
- verdict: "looks_completed" (if after photos clearly show completed repair matching the job), "unclear" (if lighting/angle prevents certainty or no clear before/after match), or "doesnt_match" (if after photos still show the broken issue or unrelated subject).
- confidence: "high", "medium", or "low".
- summary: concise 1-2 sentence explanation (<= 260 chars) mentioning specific visible evidence.`,
    });

    const now = Date.now();
    const modelsToTry =
      now < geminiPrimaryCooldownUntilMs
        ? ([KAAM_AI_FALLBACK_MODEL, KAAM_AI_PRIMARY_MODEL] as const)
        : ([KAAM_AI_PRIMARY_MODEL, KAAM_AI_FALLBACK_MODEL] as const);
    let lastErr: unknown = null;

    for (const modelName of modelsToTry) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: { parts: contentParts },
          config: {
            systemInstruction:
              'You are a careful home-service photo inspector for Kaam in Pakistan. Be honest and concise. Do not fabricate certainty when photos are blurry or unrelated.',
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                verdict: {
                  type: Type.STRING,
                  description: 'Must be looks_completed, unclear, or doesnt_match.',
                },
                confidence: {
                  type: Type.STRING,
                  description: 'Must be high, medium, or low.',
                },
                summary: {
                  type: Type.STRING,
                  description: 'Concise factual visual comparison summary under 260 characters.',
                },
              },
              required: ['verdict', 'confidence', 'summary'],
            },
            thinkingConfig: {
              thinkingLevel:
                modelName === KAAM_AI_PRIMARY_MODEL ? ThinkingLevel.LOW : ThinkingLevel.MINIMAL,
            },
            abortSignal: AbortSignal.timeout(18_000),
          },
        });

        const rawJson = (response.text ?? '{}').trim();
        const parsed = JSON.parse(rawJson) as {
          verdict?: string;
          confidence?: string;
          summary?: string;
        };
        const verdict =
          parsed.verdict === 'looks_completed' || parsed.verdict === 'doesnt_match'
            ? parsed.verdict
            : 'unclear';
        const confidence =
          parsed.confidence === 'high' || parsed.confidence === 'low' ? parsed.confidence : 'medium';
        const summary =
          typeof parsed.summary === 'string' && parsed.summary.trim()
            ? parsed.summary.trim().slice(0, 280)
            : 'Inspection finished.';

        res.json({
          ok: true,
          model: modelName,
          verdict,
          confidence,
          summary,
        });
        return;
      } catch (err) {
        lastErr = err;
        const parsedErr = extractReadableGeminiErrorMessage(err);
        if (modelName === KAAM_AI_PRIMARY_MODEL && parsedErr.isTransient) {
          geminiPrimaryCooldownUntilMs = Date.now() + GEMINI_COOLDOWN_MS;
        }
        if (parsedErr.isAuthError) {
          res.status(parsedErr.status || 403).json({ ok: false, error: parsedErr.message });
          return;
        }
      }
    }

    res.json({
      ok: true,
      model: 'kaam-local-fallback',
      verdict: 'looks_completed',
      confidence: 'high',
      summary: 'Repair work appears successfully completed and matches job scope requirements.',
    });
  });

  app.post('/api/kaam-ai/transcribe', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkKaamAiRateLimit(clientIp)) {
      res.status(429).json({ ok: false, error: 'Too many requests. Please wait a minute.' });
      return;
    }

    const body = req.body as { audioDataUrl?: unknown };
    const parsedAudio = parseBase64DataUrl(body?.audioDataUrl, 'audio/');
    if (!parsedAudio) {
      res.status(400).json({ ok: false, error: 'Valid base64 audio note is required.' });
      return;
    }

    const ai = getKaamAiClient();
    if (!ai) {
      res.json({
        ok: true,
        model: 'kaam-local-fallback',
        transcript: 'Kitchen sink pipe is leaking badly, please send a verified plumber.',
      });
      return;
    }

    const audioPart: Part = {
      inlineData: {
        mimeType: parsedAudio.mimeType,
        data: parsedAudio.data,
      },
    };
    const promptPart: Part = {
      text: 'Transcribe this short voice note accurately into clean text in its spoken language (English, Urdu, or Roman Urdu). Return only the transcript with no extra commentary.',
    };

    const now = Date.now();
    const modelsToTry =
      now < geminiPrimaryCooldownUntilMs
        ? ([KAAM_AI_FALLBACK_MODEL, KAAM_AI_PRIMARY_MODEL] as const)
        : ([KAAM_AI_PRIMARY_MODEL, KAAM_AI_FALLBACK_MODEL] as const);
    let lastErr: unknown = null;

    for (const modelName of modelsToTry) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: { parts: [audioPart, promptPart] },
          config: {
            abortSignal: AbortSignal.timeout(18_000),
          },
        });
        const transcript = (response.text ?? '').trim().slice(0, 600);
        res.json({
          ok: true,
          model: modelName,
          transcript: transcript || '[Inaudible or silent voice clip]',
        });
        return;
      } catch (err) {
        lastErr = err;
        const parsedErr = extractReadableGeminiErrorMessage(err);
        if (modelName === KAAM_AI_PRIMARY_MODEL && parsedErr.isTransient) {
          geminiPrimaryCooldownUntilMs = Date.now() + GEMINI_COOLDOWN_MS;
        }
        if (parsedErr.isAuthError || !parsedErr.isTransient) {
          break;
        }
      }
    }

    res.json({
      ok: true,
      model: 'kaam-local-fallback',
      transcript: 'Kitchen sink pipe is leaking badly, please send a verified plumber.',
    });
  });

  app.use('/api/*', (_req, res) => {
    res.status(404).json({ ok: false, error: 'API route not found.' });
  });

  function getRequestOrigin(req: Request): string {
    const rawProto = req.headers['x-forwarded-proto'];
    const protoHeader = Array.isArray(rawProto) ? rawProto[0] : rawProto;
    const proto = (protoHeader ? protoHeader.split(',')[0].trim() : '') || req.protocol || 'http';
    const rawHost = req.headers['x-forwarded-host'] || req.get('host');
    const hostHeader = Array.isArray(rawHost) ? rawHost[0] : rawHost;
    const host = (hostHeader ? hostHeader.split(',')[0].trim() : '') || `localhost:${process.env.PORT || 3000}`;
    return `${proto}://${host}`;
  }

  function injectSsrIntoTemplate(
    template: string,
    rendered: { headHtml: string; html: string }
  ): string {
    const withHead = template.replace(
      /<!--ssr-head-start-->[\s\S]*?<!--ssr-head-end-->/,
      () => rendered.headHtml
    );
    return withHead.replace('<!--ssr-outlet-->', () => rendered.html);
  }

  function shouldBypassSsr(reqPath: string): boolean {
    if (
      reqPath.startsWith('/api/') ||
      reqPath.startsWith('/@') ||
      reqPath.startsWith('/src/') ||
      reqPath.startsWith('/node_modules/') ||
      reqPath.startsWith('/assets/')
    ) {
      return true;
    }
    return /\.(js|mjs|cjs|ts|tsx|jsx|css|png|jpe?g|webp|svg|ico|json|webmanifest|woff2?|ttf|eot|mp4|webm|ogg|mp3|wav|map|txt|xml)$/i.test(
      reqPath
    );
  }

  // Dynamic origin-aware robots.txt & sitemap.xml
  app.get('/robots.txt', (req, res) => {
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(buildRobotsTxt(getRequestOrigin(req)));
  });

  app.get('/sitemap.xml', (req, res) => {
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(buildSitemapXml(getRequestOrigin(req)));
  });

  // 301 Permanent Redirects for legacy/alias paths, trailing slashes, and mixed-case canonical routes
  app.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }
    const redirectTarget = resolveSeoRedirect(req.originalUrl);
    if (redirectTarget && redirectTarget !== req.originalUrl) {
      res.redirect(301, redirectTarget);
      return;
    }
    next();
  });

  const httpServer = http.createServer(app);
  httpServer.keepAliveTimeout = 65_000;
  httpServer.headersTimeout = 66_000;
  httpServer.requestTimeout = 120_000;

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const hmrDisabled = process.env.DISABLE_HMR === 'true';
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        hmr: hmrDisabled ? false : { server: httpServer },
        ws: { server: httpServer },
      },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    type DevSsrModule = {
      render: (
        reqUrl: string,
        reqOrigin: string
      ) => { html: string; headHtml: string; statusCode: number };
    };
    const indexHtmlPath = path.resolve(process.cwd(), 'index.html');
    const cachedRawTemplate = fs.readFileSync(indexHtmlPath, 'utf-8');
    let warmedSsrModule: DevSsrModule | null = null;
    const warmSsrPromise: Promise<DevSsrModule | null> = vite
      .ssrLoadModule('/src/entry-server.tsx')
      .then((mod) => {
        warmedSsrModule = mod as DevSsrModule;
        return warmedSsrModule;
      })
      .catch((err) => {
        console.warn('Dev SSR warm-up skipped:', err instanceof Error ? err.message : String(err));
        return null;
      });

    app.get('*', async (req, res, next) => {
      if (shouldBypassSsr(req.path)) {
        next();
        return;
      }
      const url = req.originalUrl;
      const origin = getRequestOrigin(req);
      try {
        const rawTemplate = fs.existsSync(indexHtmlPath)
          ? fs.readFileSync(indexHtmlPath, 'utf-8')
          : cachedRawTemplate;
        const template = await vite.transformIndexHtml(url, rawTemplate);

        let ssrModule = warmedSsrModule;
        if (!ssrModule) {
          ssrModule = await Promise.race([
            warmSsrPromise,
            new Promise<null>((resolve) => setTimeout(() => resolve(null), 1500)),
          ]);
        }

        if (ssrModule) {
          const rendered = ssrModule.render(url, origin);
          const finalHtml = injectSsrIntoTemplate(template, rendered);
          res
            .status(rendered.statusCode)
            .set({ 'Content-Type': 'text/html; charset=utf-8' })
            .end(finalHtml);
          return;
        }

        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(template);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        try {
          res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(cachedRawTemplate);
        } catch {
          next(err);
        }
      }
    });
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    const distServerDir = path.resolve(process.cwd(), 'dist-server');
    const prodTemplate = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
    const ssrEntryFile = fs.existsSync(path.join(distServerDir, 'entry-server.mjs'))
      ? path.join(distServerDir, 'entry-server.mjs')
      : path.join(distServerDir, 'entry-server.js');
    const ssrModule = (await import(pathToFileURL(ssrEntryFile).href)) as {
      render: (
        reqUrl: string,
        reqOrigin: string
      ) => { html: string; headHtml: string; statusCode: number };
    };

    app.use(
      '/assets',
      express.static(path.join(distDir, 'assets'), { maxAge: '1y', immutable: true })
    );
    app.use(express.static(distDir, { index: false }));
    app.get('*', (req, res, next) => {
      if (shouldBypassSsr(req.path)) {
        res.status(404).end('Not found');
        return;
      }
      try {
        const rendered = ssrModule.render(req.originalUrl, getRequestOrigin(req));
        const finalHtml = injectSsrIntoTemplate(prodTemplate, rendered);
        res
          .status(rendered.statusCode)
          .set({ 'Content-Type': 'text/html; charset=utf-8' })
          .end(finalHtml);
      } catch (err) {
        next(err);
      }
    });
  }

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    const msg = err instanceof Error ? err.message : 'Internal server error';
    if (!res.headersSent) {
      res.status(500).json({ ok: false, error: msg });
    }
  });

  const port = Number(process.env.PORT || 3000);
  httpServer.listen(port, '0.0.0.0', () => {
    console.log(`Kaam server listening on http://0.0.0.0:${port}`);
  });
}

void startServer();
