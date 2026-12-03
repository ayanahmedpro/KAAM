import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { User } from 'firebase/auth';
import type { Unsubscribe } from 'firebase/firestore';
import type {
  AccountType,
  Conversation,
  PushPermissionState,
  ReferralClaim,
  SavedPlace,
  ServiceJob,
  StaffMember,
  TrustedContact,
  UserAccount,
  UserKycDocument,
  WorkerCredentialsRecord,
  WorkerFcmRegistration,
  WorkerNotificationRecord,
  WorkerOffer,
  WorkerProfile,
} from '../types/kaam';
import {
  computePendingBidNotifications,
  detectNewCustomerPushEvents,
  detectNewWorkerPushEvents,
  dismissLiveToastItem,
  enqueueLiveToastItems,
  isVerifiedStaffMember,
  normalizeReferralCode,
  pruneExpiredLiveToasts,
  type DetectedWorkerPushEvent,
  type LiveToastItem,
  type PendingBidNotificationSummary,
} from '../utils/kaamLogic';

function readBrowserNotificationPermission(): PushPermissionState {
  if (typeof window === 'undefined' || typeof Notification === 'undefined') {
    return 'default';
  }
  if (Notification.permission === 'granted') return 'granted';
  if (Notification.permission === 'denied') return 'denied';
  return 'default';
}

function readTimestampMs(ts: unknown): number {
  if (!ts) return 0;
  if (typeof ts === 'object' && ts !== null && 'toMillis' in ts) {
    const fn = (ts as { toMillis?: () => number }).toMillis;
    if (typeof fn === 'function') return fn.call(ts);
  }
  return 0;
}

const EMPTY_BID_NOTIFICATIONS: PendingBidNotificationSummary = {
  totalPendingBids: 0,
  unseenBidCount: 0,
  unseenKeys: [],
  allPendingKeys: [],
  jobIdsWithNewBids: [],
  pendingOffersByJobId: {},
};

interface PendingSignupPayload {
  displayName: string;
  accountType: AccountType;
  defaultArea: string;
  phone: string;
  address?: string;
  cnicFrontDataUrl: string;
  cnicBackDataUrl: string;
}

function pendingSignupStorageKey(uid: string): string {
  return `kaam_pending_signup_${uid}`;
}

function savePendingSignup(uid: string, payload: PendingSignupPayload): void {
  try {
    localStorage.setItem(pendingSignupStorageKey(uid), JSON.stringify(payload));
  } catch {
    // ignore quota errors
  }
}

function loadPendingSignup(uid: string): PendingSignupPayload | null {
  try {
    const raw = localStorage.getItem(pendingSignupStorageKey(uid));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PendingSignupPayload>;
    if (!parsed || typeof parsed !== 'object') return null;
    return {
      displayName: typeof parsed.displayName === 'string' ? parsed.displayName : '',
      accountType:
        parsed.accountType === 'worker' || parsed.accountType === 'both'
          ? parsed.accountType
          : 'customer',
      defaultArea: typeof parsed.defaultArea === 'string' ? parsed.defaultArea : '',
      phone: typeof parsed.phone === 'string' ? parsed.phone : '',
      address: typeof parsed.address === 'string' ? parsed.address : '',
      cnicFrontDataUrl:
        typeof parsed.cnicFrontDataUrl === 'string' ? parsed.cnicFrontDataUrl : '',
      cnicBackDataUrl: typeof parsed.cnicBackDataUrl === 'string' ? parsed.cnicBackDataUrl : '',
    };
  } catch {
    return null;
  }
}

const PENDING_REFERRAL_CODE_KEY = 'kaam_pending_referral_code';

export function savePendingReferralCode(code: string): void {
  const normalized = normalizeReferralCode(code);
  if (!normalized) return;
  try {
    localStorage.setItem(PENDING_REFERRAL_CODE_KEY, normalized);
  } catch {
    // ignore storage errors
  }
}

export function loadPendingReferralCode(): string {
  try {
    return normalizeReferralCode(localStorage.getItem(PENDING_REFERRAL_CODE_KEY) || '');
  } catch {
    return '';
  }
}

function clearPendingReferralCode(): void {
  try {
    localStorage.removeItem(PENDING_REFERRAL_CODE_KEY);
  } catch {
    // ignore storage errors
  }
}

function clearPendingSignup(uid: string): void {
  try {
    localStorage.removeItem(pendingSignupStorageKey(uid));
  } catch {
    // ignore storage errors
  }
}

function seenBidsStorageKey(uid: string): string {
  return `kaam_seen_bid_keys_${uid}`;
}

function loadSeenBidKeys(uid: string): string[] {
  try {
    const raw = localStorage.getItem(seenBidsStorageKey(uid));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

function saveSeenBidKeys(uid: string, keys: string[]): void {
  try {
    localStorage.setItem(seenBidsStorageKey(uid), JSON.stringify(keys.slice(-250)));
  } catch {
    // ignore storage errors
  }
}

interface AuthContextValue {
  user: User | null;
  userAccount: UserAccount | null;
  userKyc: UserKycDocument | null;
  workerProfile: WorkerProfile | null;
  workerCredentials: WorkerCredentialsRecord | null;
  fcmRegistration: WorkerFcmRegistration | null;
  pushPermission: PushPermissionState;
  workerNotifications: WorkerNotificationRecord[];
  customerNotifications: WorkerNotificationRecord[];
  unreadWorkerNotificationCount: number;
  unreadCustomerNotificationCount: number;
  liveWorkerPushBanner: DetectedWorkerPushEvent | null;
  dismissLiveWorkerPushBanner: () => void;
  liveToastQueue: LiveToastItem[];
  dismissLiveToast: (toastId: string) => void;
  clearLiveToasts: () => void;
  enableWorkerPushAlerts: () => Promise<{ ok: boolean; message: string }>;
  enablePushAlerts: () => Promise<{ ok: boolean; message: string }>;
  sendTestWorkerPush: () => Promise<{ ok: boolean; message: string }>;
  sendTestCustomerPush: () => Promise<{ ok: boolean; message: string }>;
  markWorkerAlertRead: (notificationId: string) => Promise<void>;
  markAllWorkerAlertsRead: () => Promise<void>;
  markAllCustomerAlertsRead: () => Promise<void>;
  authReady: boolean;
  staffRecord: StaffMember | null;
  staffCheckReady: boolean;
  isStaff: boolean;
  customerJobs: ServiceJob[];
  workerAssignedJobs: ServiceJob[];
  workerOpenJobs: ServiceJob[];
  userConversations: Conversation[];
  offersByJobId: Record<string, WorkerOffer[]>;
  bidNotifications: PendingBidNotificationSummary;
  markBidNotificationsRead: (jobId?: string) => void;
  referralsEarned: ReferralClaim[];
  claimReferralCode: (code: string) => Promise<{ code: string; bonusPkr: number }>;
  toggleFavoriteWorkerById: (workerId: string) => Promise<string[]>;
  saveTrustedContacts: (contacts: TrustedContact[]) => Promise<TrustedContact[]>;
  saveSavedPlaces: (places: SavedPlace[]) => Promise<SavedPlace[]>;
  loginWithGoogle: (defaults?: {
    displayName?: string;
    accountType?: AccountType;
    defaultArea?: string;
    phone?: string;
    address?: string;
    cnicFrontDataUrl?: string;
    cnicBackDataUrl?: string;
    referralCode?: string;
  }) => Promise<void>;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  signupWithEmail: (params: {
    displayName: string;
    email: string;
    password: string;
    accountType: AccountType;
    defaultArea: string;
    phone: string;
    address?: string;
    cnicFrontDataUrl: string;
    cnicBackDataUrl: string;
    referralCode?: string;
  }) => Promise<void>;
  resendVerificationEmail: () => Promise<void>;
  refreshAuthUser: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [userAccount, setUserAccount] = useState<UserAccount | null>(null);
  const [userKyc, setUserKyc] = useState<UserKycDocument | null>(null);
  const [workerProfile, setWorkerProfile] = useState<WorkerProfile | null>(null);
  const [workerCredentials, setWorkerCredentials] = useState<WorkerCredentialsRecord | null>(null);
  const [fcmRegistration, setFcmRegistration] = useState<WorkerFcmRegistration | null>(null);
  const [pushPermission, setPushPermission] = useState<PushPermissionState>('default');

  useEffect(() => {
    setPushPermission(readBrowserNotificationPermission());
  }, []);
  const [workerNotifications, setWorkerNotifications] = useState<WorkerNotificationRecord[]>([]);
  const [liveWorkerPushBanner, setLiveWorkerPushBanner] =
    useState<DetectedWorkerPushEvent | null>(null);
  const [liveToastQueue, setLiveToastQueue] = useState<LiveToastItem[]>([]);

  useEffect(() => {
    if (liveToastQueue.length === 0) return;
    const timer = window.setInterval(() => {
      setLiveToastQueue((prev) => {
        const next = pruneExpiredLiveToasts(prev);
        return next.length === prev.length ? prev : next;
      });
    }, 2000);
    return () => window.clearInterval(timer);
  }, [liveToastQueue.length]);

  const [authReady, setAuthReady] = useState(false);
  const [staffRecord, setStaffRecord] = useState<StaffMember | null>(null);
  const [staffCheckReady, setStaffCheckReady] = useState(false);
  const [customerJobs, setCustomerJobs] = useState<ServiceJob[]>([]);
  const [workerAssignedJobs, setWorkerAssignedJobs] = useState<ServiceJob[]>([]);
  const [workerOpenJobs, setWorkerOpenJobs] = useState<ServiceJob[]>([]);
  const [offersByJobId, setOffersByJobId] = useState<Record<string, WorkerOffer[]>>({});
  const [seenBidKeys, setSeenBidKeys] = useState<string[]>([]);
  const [referralsEarned, setReferralsEarned] = useState<ReferralClaim[]>([]);
  const ensuredReferralUidRef = useRef<string>('');
  const attemptedPendingReferralUidRef = useRef<string>('');

  // Real-time Firestore worker trigger baselines so initial load does not emit stale alerts
  const latestOpenJobsRef = useRef<ServiceJob[]>([]);
  const latestAssignedJobsRef = useRef<ServiceJob[]>([]);
  const latestConversationsRef = useRef<Conversation[]>([]);
  const knownOpenJobIdsRef = useRef<Set<string>>(new Set());
  const knownAssignedJobIdsRef = useRef<Set<string>>(new Set());
  const knownConvActivityRef = useRef<Map<string, number>>(new Map());
  const openBaselineReadyRef = useRef(false);
  const assignedBaselineReadyRef = useRef(false);
  const convBaselineReadyRef = useRef(false);

  // Real-time Firestore customer push trigger baselines
  const [customerConvs, setCustomerConvs] = useState<Conversation[]>([]);
  const knownCustomerJobStatesRef = useRef<Map<string, string>>(new Map());
  const knownCustomerOfferKeysRef = useRef<Set<string>>(new Set());
  const initializedCustomerOfferJobsRef = useRef<Set<string>>(new Set());
  const knownCustomerConvActivityRef = useRef<Map<string, number>>(new Map());
  const customerJobsBaselineReadyRef = useRef(false);
  const customerConvBaselineReadyRef = useRef(false);
  const customerBaselineUidRef = useRef<string>('');

  const syncVerifiedUserAccount = useCallback(async (firebaseUser: User) => {
    if (!firebaseUser.emailVerified || !firebaseUser.email) return;
    const { ensureUserAccount, claimReferralReward } = await import('../services/firestoreService');
    const pending = loadPendingSignup(firebaseUser.uid);
    const ensured = await ensureUserAccount({
      uid: firebaseUser.uid,
      displayName: pending?.displayName || firebaseUser.displayName || 'Kaam Member',
      email: firebaseUser.email,
      accountType: pending?.accountType,
      defaultArea: pending?.defaultArea,
      phone: pending?.phone,
      address: pending?.address,
      cnicFrontDataUrl: pending?.cnicFrontDataUrl,
      cnicBackDataUrl: pending?.cnicBackDataUrl,
    });
    if (pending) {
      clearPendingSignup(firebaseUser.uid);
    }
    const pendingRef = loadPendingReferralCode();
    if (pendingRef && !ensured.referredByCode && attemptedPendingReferralUidRef.current !== firebaseUser.uid) {
      attemptedPendingReferralUidRef.current = firebaseUser.uid;
      try {
        await claimReferralReward({
          uid: firebaseUser.uid,
          displayName: ensured.displayName || firebaseUser.displayName || 'Kaam Member',
          alreadyReferredBy: ensured.referredByCode,
          currentCreditPkr: ensured.referralCreditPkr,
          code: pendingRef,
        });
        clearPendingReferralCode();
      } catch (err) {
        console.warn('Auto referral claim skipped:', err instanceof Error ? err.message : err);
      }
    }
  }, []);

  useEffect(() => {
    let disposed = false;
    let unsubAuth: () => void = () => {};

    void Promise.all([import('firebase/auth'), import('../firebaseAuth')]).then(
      ([{ onAuthStateChanged }, { auth }]) => {
        if (disposed) return;
        unsubAuth = onAuthStateChanged(auth, async (firebaseUser) => {
          setUser(firebaseUser);
          setAuthReady(true);

          if (firebaseUser && firebaseUser.emailVerified && firebaseUser.email) {
            try {
              await syncVerifiedUserAccount(firebaseUser);
            } catch (err) {
              console.error('Failed to ensure user account on auth change:', err);
            }
          }
        });
      }
    );

    return () => {
      disposed = true;
      unsubAuth();
    };
  }, [syncVerifiedUserAccount]);

  useEffect(() => {
    if (!authReady || !user) {
      setUserAccount(null);
      setUserKyc(null);
      setWorkerProfile(null);
      setWorkerCredentials(null);
      setFcmRegistration(null);
      setWorkerNotifications([]);
      setLiveWorkerPushBanner(null);
      setLiveToastQueue([]);
      setStaffRecord(null);
      setStaffCheckReady(authReady);
      setCustomerJobs([]);
      setWorkerAssignedJobs([]);
      setWorkerOpenJobs([]);
      setOffersByJobId({});
      setSeenBidKeys([]);
      setReferralsEarned([]);
      ensuredReferralUidRef.current = '';
      return;
    }

    setStaffCheckReady(false);
    setSeenBidKeys(loadSeenBidKeys(user.uid));
    setPushPermission(readBrowserNotificationPermission());

    let disposed = false;
    const unsubs: Unsubscribe[] = [];

    void Promise.all([
      import('firebase/firestore'),
      import('../firebase'),
      import('../services/firestoreService'),
    ]).then(([firestoreSdk, firebaseMod, fsService]) => {
      if (disposed) return;
      const { doc, onSnapshot } = firestoreSdk;
      const { db, handleFirestoreError, OperationType, testConnection } = firebaseMod;

      void testConnection();

      unsubs.push(
        fsService.subscribeStaffRecord(
          user.uid,
          (record) => {
            setStaffRecord(record);
            setStaffCheckReady(true);
          },
          () => {
            setStaffRecord(null);
            setStaffCheckReady(true);
          }
        )
      );

      const userPath = `users/${user.uid}`;
      unsubs.push(
        onSnapshot(
          doc(db, 'users', user.uid),
          (snap) => {
            setUserAccount(snap.exists() ? (snap.data() as UserAccount) : null);
          },
          (error) => {
            handleFirestoreError(error, OperationType.GET, userPath);
          }
        )
      );

      unsubs.push(
        fsService.subscribeUserKycDocuments(
          user.uid,
          (kyc) => setUserKyc(kyc),
          (err) => console.warn('KYC listener warning:', err.message)
        )
      );

      unsubs.push(
        fsService.subscribeWorkerCredentials(
          user.uid,
          (creds) => setWorkerCredentials(creds),
          (err) => console.warn('Worker credentials listener warning:', err.message)
        )
      );

      unsubs.push(
        fsService.subscribeWorkerFcmRegistration(
          user.uid,
          (fcm) => setFcmRegistration(fcm),
          (err) => console.warn('FCM registration listener warning:', err.message)
        )
      );

      unsubs.push(
        fsService.subscribeWorkerNotifications(
          user.uid,
          (list) => setWorkerNotifications(list),
          (err) => console.warn('Worker notifications listener warning:', err.message)
        )
      );

      const workerPath = `workers/${user.uid}`;
      unsubs.push(
        onSnapshot(
          doc(db, 'workers', user.uid),
          (snap) => {
            setWorkerProfile(snap.exists() ? (snap.data() as WorkerProfile) : null);
          },
          (error) => {
            handleFirestoreError(error, OperationType.GET, workerPath);
          }
        )
      );

      unsubs.push(
        fsService.subscribeCustomerJobs(
          user.uid,
          (jobs) => setCustomerJobs(jobs),
          (err) => console.warn('Bid notification job listener error:', err.message)
        )
      );

      unsubs.push(
        fsService.subscribeReferralsForReferrer(
          user.uid,
          (claims) => setReferralsEarned(claims),
          (err) => console.warn('Referrals listener warning:', err.message)
        )
      );
    });

    return () => {
      disposed = true;
      unsubs.forEach((u) => u());
    };
  }, [authReady, user]);

  // Automatically generate user's personal referral code once verified account exists
  useEffect(() => {
    if (!user || !user.emailVerified || !userAccount) return;
    if (userAccount.referralCode && userAccount.referralCode.length >= 4) return;
    if (ensuredReferralUidRef.current === user.uid) return;
    ensuredReferralUidRef.current = user.uid;

    void import('../services/firestoreService')
      .then(({ ensureUserReferralCode }) =>
        ensureUserReferralCode({
          uid: user.uid,
          displayName: userAccount.displayName || user.displayName || 'Kaam Member',
          existingCode: userAccount.referralCode,
        })
      )
      .catch((err) => {
        ensuredReferralUidRef.current = '';
        console.warn('Referral code initialization warning:', err);
      });
  }, [user, userAccount]);

  // Auto-claim pending referral code once verified account is loaded
  useEffect(() => {
    if (!user || !user.emailVerified || !userAccount) return;
    const pendingRef = loadPendingReferralCode();
    if (!pendingRef || userAccount.referredByCode) return;
    if (attemptedPendingReferralUidRef.current === user.uid) return;
    attemptedPendingReferralUidRef.current = user.uid;

    void import('../services/firestoreService')
      .then(({ claimReferralReward }) =>
        claimReferralReward({
          uid: user.uid,
          displayName: userAccount.displayName || user.displayName || 'Kaam Member',
          alreadyReferredBy: userAccount.referredByCode,
          currentCreditPkr: userAccount.referralCreditPkr,
          code: pendingRef,
        })
      )
      .then(() => {
        clearPendingReferralCode();
      })
      .catch((err) => {
        console.warn('Auto referral claim skipped:', err instanceof Error ? err.message : err);
      });
  }, [user, userAccount]);

  // Foreground FCM message listener & shared user conversation listener
  useEffect(() => {
    setCustomerConvs([]);
    knownCustomerJobStatesRef.current = new Map();
    knownCustomerOfferKeysRef.current = new Set();
    initializedCustomerOfferJobsRef.current = new Set();
    knownCustomerConvActivityRef.current = new Map();
    customerJobsBaselineReadyRef.current = false;
    customerConvBaselineReadyRef.current = false;
    customerBaselineUidRef.current = user?.uid || '';

    if (!authReady || !user) {
      return;
    }

    const activeUid = user.uid;
    const isVerifiedUser = Boolean(user.emailVerified);
    let unsubCustomerConvs = () => {};
    let unsubForegroundFcm = () => {};
    let disposed = false;

    void Promise.all([
      import('../services/firestoreService'),
      ...(isVerifiedUser ? [import('../services/fcmService')] : []),
    ]).then(async ([fsService, fcmService]) => {
      if (disposed) return;

      unsubCustomerConvs = fsService.subscribeUserConversations(
        activeUid,
        (convs) => {
          latestConversationsRef.current = convs;
          if (isVerifiedUser && !customerConvBaselineReadyRef.current) {
            const map = new Map<string, number>();
            for (const c of convs) {
              const ms = readTimestampMs(c.lastMessageAt) || readTimestampMs(c.updatedAt);
              map.set(c.id, ms);
            }
            knownCustomerConvActivityRef.current = map;
            customerConvBaselineReadyRef.current = true;
          }
          setCustomerConvs(convs);
        },
        (err) => console.warn('User conversation listener:', err.message)
      );

      if (!isVerifiedUser || !fcmService) return;

      const unsub = await fcmService.subscribeForegroundFcmMessages((payload) => {
        const kind =
          (payload.data?.kind as DetectedWorkerPushEvent['kind'] | undefined) || 'new_job_match';
        const title =
          payload.notification?.title ||
          payload.data?.title ||
          (kind.startsWith('worker_') ? 'Task Update on Kaam' : 'New Job Offer on Kaam');
        const body =
          payload.notification?.body ||
          payload.data?.body ||
          'Open Kaam Marketplace to inspect the latest update.';
        const synthetic: DetectedWorkerPushEvent = {
          id: payload.data?.notificationId || `fcm_${Date.now()}`,
          kind,
          title,
          body,
          jobId: payload.data?.jobId || '',
          conversationId: payload.data?.conversationId || '',
        };
        setLiveWorkerPushBanner(synthetic);
        setLiveToastQueue((prev) => enqueueLiveToastItems(prev, [synthetic]));
        void fcmService.dispatchPushNotification(synthetic);
      });

      if (disposed) unsub();
      else unsubForegroundFcm = unsub;
    });

    return () => {
      disposed = true;
      unsubCustomerConvs();
      unsubForegroundFcm();
    };
  }, [authReady, user]);

  // Firestore-triggered real-time customer push notification engine (task accepted, bids, start, inbox)
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) return;
    if (customerBaselineUidRef.current !== user.uid) return;

    const activeUid = user.uid;

    if (!customerJobsBaselineReadyRef.current) {
      const stateMap = new Map<string, string>();
      for (const job of customerJobs) {
        stateMap.set(job.id, `${job.status}:${job.assignedWorkerId || ''}`);
      }
      knownCustomerJobStatesRef.current = stateMap;
      customerJobsBaselineReadyRef.current = true;
    }

    for (const [jobId, offers] of Object.entries(offersByJobId)) {
      if (!initializedCustomerOfferJobsRef.current.has(jobId)) {
        for (const offer of offers) {
          knownCustomerOfferKeysRef.current.add(
            `${jobId}::${offer.workerId}::${offer.proposedPrice}`
          );
        }
        initializedCustomerOfferJobsRef.current.add(jobId);
      }
    }

    const events = detectNewCustomerPushEvents({
      currentUserId: activeUid,
      customerJobs,
      offersByJobId,
      conversations: customerConvBaselineReadyRef.current ? customerConvs : [],
      knownJobStates: knownCustomerJobStatesRef.current,
      knownOfferKeys: knownCustomerOfferKeysRef.current,
      knownConversationActivity: knownCustomerConvActivityRef.current,
    });

    for (const job of customerJobs) {
      knownCustomerJobStatesRef.current.set(job.id, `${job.status}:${job.assignedWorkerId || ''}`);
    }
    for (const [jobId, offers] of Object.entries(offersByJobId)) {
      for (const offer of offers) {
        knownCustomerOfferKeysRef.current.add(
          `${jobId}::${offer.workerId}::${offer.proposedPrice}`
        );
      }
    }
    if (customerConvBaselineReadyRef.current) {
      for (const conv of customerConvs) {
        const ms = readTimestampMs(conv.lastMessageAt) || readTimestampMs(conv.updatedAt);
        if (ms > 0) {
          const prev = knownCustomerConvActivityRef.current.get(conv.id) ?? 0;
          if (ms > prev) knownCustomerConvActivityRef.current.set(conv.id, ms);
        }
      }
    }

    if (events.length === 0) return;

    setLiveWorkerPushBanner(events[0]);
    setLiveToastQueue((prev) => enqueueLiveToastItems(prev, events));
    void Promise.all([
      import('../services/firestoreService'),
      import('../services/fcmService'),
    ]).then(([fsService, fcmService]) => {
      for (const ev of events) {
        void fsService
          .createWorkerNotification({
            uid: activeUid,
            id: ev.id,
            kind: ev.kind,
            title: ev.title,
            body: ev.body,
            jobId: ev.jobId,
            conversationId: ev.conversationId,
          })
          .catch((err) => console.warn('Customer notification save warning:', err));

        void fcmService.dispatchPushNotification({
          id: ev.id,
          kind: ev.kind,
          title: ev.title,
          body: ev.body,
          jobId: ev.jobId,
          conversationId: ev.conversationId,
        });
      }
    });
  }, [authReady, user, customerJobs, offersByJobId, customerConvs]);

  const workerProcessEventsRef = useRef<(() => void) | null>(null);

  // Firestore-triggered real-time worker push notification engine (area & trade matched)
  useEffect(() => {
    latestOpenJobsRef.current = [];
    latestAssignedJobsRef.current = [];
    setWorkerOpenJobs([]);
    setWorkerAssignedJobs([]);
    knownOpenJobIdsRef.current = new Set();
    knownAssignedJobIdsRef.current = new Set();
    knownConvActivityRef.current = new Map();
    openBaselineReadyRef.current = false;
    assignedBaselineReadyRef.current = false;
    convBaselineReadyRef.current = false;
    workerProcessEventsRef.current = null;

    if (!authReady || !user || !user.emailVerified || !workerProfile) {
      return;
    }

    const activeUid = user.uid;
    const activeWorker = workerProfile;
    let disposed = false;
    const unsubs: Unsubscribe[] = [];

    if (customerConvs.length > 0) {
      const map = new Map<string, number>();
      for (const c of customerConvs) {
        const ms = readTimestampMs(c.lastMessageAt) || readTimestampMs(c.updatedAt);
        map.set(c.id, ms);
      }
      knownConvActivityRef.current = map;
      convBaselineReadyRef.current = true;
    }

    void Promise.all([
      import('../services/firestoreService'),
      import('../services/fcmService'),
    ]).then(([fsService, fcmService]) => {
      if (disposed) return;

      const processEvents = () => {
        const events = detectNewWorkerPushEvents({
          currentUserId: activeUid,
          workerProfile: {
            uid: activeWorker.uid,
            trades: activeWorker.trades,
            isAvailable: activeWorker.isAvailable,
            city: activeWorker.city,
            area: activeWorker.area,
            lat: activeWorker.lat,
            lng: activeWorker.lng,
          },
          openJobs: openBaselineReadyRef.current ? latestOpenJobsRef.current : [],
          assignedJobs: assignedBaselineReadyRef.current ? latestAssignedJobsRef.current : [],
          conversations: convBaselineReadyRef.current ? latestConversationsRef.current : [],
          knownOpenJobIds: knownOpenJobIdsRef.current,
          knownAssignedJobIds: knownAssignedJobIdsRef.current,
          knownConversationActivity: knownConvActivityRef.current,
        });

        if (events.length === 0) return;

        for (const ev of events) {
          if (ev.kind === 'new_job_match' || ev.kind === 'direct_job_request') {
            knownOpenJobIdsRef.current.add(ev.jobId);
          } else if (ev.kind === 'bid_accepted') {
            knownAssignedJobIdsRef.current.add(ev.jobId);
          } else if (ev.kind === 'inbox_offer') {
            const matchedConv = latestConversationsRef.current.find((c) => c.id === ev.conversationId);
            if (matchedConv) {
              const ms =
                readTimestampMs(matchedConv.lastMessageAt) ||
                readTimestampMs(matchedConv.updatedAt);
              if (ms > 0) knownConvActivityRef.current.set(matchedConv.id, ms);
            }
          }
        }

        const newest = events[0];
        setLiveWorkerPushBanner(newest);
        setLiveToastQueue((prev) => enqueueLiveToastItems(prev, events));

        for (const ev of events) {
          void fsService
            .createWorkerNotification({
              uid: activeUid,
              id: ev.id,
              kind: ev.kind,
              title: ev.title,
              body: ev.body,
              jobId: ev.jobId,
              conversationId: ev.conversationId,
            })
            .catch((err) => console.warn('Worker notification save warning:', err));

          void fcmService.dispatchPushNotification({
            id: ev.id,
            kind: ev.kind,
            title: ev.title,
            body: ev.body,
            jobId: ev.jobId,
            conversationId: ev.conversationId,
          });
        }
      };

      workerProcessEventsRef.current = processEvents;

      unsubs.push(
        fsService.subscribeOpenJobs(
          (jobs) => {
            latestOpenJobsRef.current = jobs;
            setWorkerOpenJobs(jobs);
            if (!openBaselineReadyRef.current) {
              knownOpenJobIdsRef.current = new Set(jobs.map((j) => j.id));
              openBaselineReadyRef.current = true;
              return;
            }
            processEvents();
          },
          (err) => console.warn('Worker open-job trigger listener:', err.message)
        )
      );

      unsubs.push(
        fsService.subscribeAssignedWorkerJobs(
          activeUid,
          (jobs) => {
            latestAssignedJobsRef.current = jobs;
            setWorkerAssignedJobs(jobs);
            if (!assignedBaselineReadyRef.current) {
              knownAssignedJobIdsRef.current = new Set(jobs.map((j) => j.id));
              assignedBaselineReadyRef.current = true;
              return;
            }
            processEvents();
          },
          (err) => console.warn('Worker assigned-job trigger listener:', err.message)
        )
      );
    });

    return () => {
      disposed = true;
      workerProcessEventsRef.current = null;
      unsubs.forEach((u) => u());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authReady, user, workerProfile]);

  // Feed shared conversation updates into worker push event engine without opening a second listener
  useEffect(() => {
    latestConversationsRef.current = customerConvs;
    if (!authReady || !user || !user.emailVerified || !workerProfile) return;
    if (!convBaselineReadyRef.current) {
      const map = new Map<string, number>();
      for (const c of customerConvs) {
        const ms = readTimestampMs(c.lastMessageAt) || readTimestampMs(c.updatedAt);
        map.set(c.id, ms);
      }
      knownConvActivityRef.current = map;
      convBaselineReadyRef.current = true;
      return;
    }
    workerProcessEventsRef.current?.();
  }, [customerConvs, authReady, user, workerProfile]);

  const openJobIdsKey = useMemo(
    () =>
      customerJobs
        .filter((j) => j.status === 'open')
        .map((j) => j.id)
        .sort()
        .join(','),
    [customerJobs]
  );

  useEffect(() => {
    if (!authReady || !user || !openJobIdsKey) {
      setOffersByJobId({});
      return;
    }

    const openIds = openJobIdsKey.split(',').filter(Boolean);
    let disposed = false;
    const unsubs: Unsubscribe[] = [];

    void import('../services/firestoreService').then(({ subscribeJobOffersForCustomer }) => {
      if (disposed) return;
      for (const jobId of openIds) {
        unsubs.push(
          subscribeJobOffersForCustomer(
            jobId,
            user.uid,
            (offers) => {
              setOffersByJobId((prev) => ({
                ...prev,
                [jobId]: offers,
              }));
            },
            (err) => console.warn(`Offer listener for job ${jobId}:`, err.message)
          )
        );
      }
    });

    return () => {
      disposed = true;
      unsubs.forEach((u) => u());
    };
  }, [authReady, user, openJobIdsKey]);

  const bidNotifications = useMemo(() => {
    if (!user) return EMPTY_BID_NOTIFICATIONS;
    return computePendingBidNotifications(customerJobs, offersByJobId, seenBidKeys);
  }, [user, customerJobs, offersByJobId, seenBidKeys]);

  const markBidNotificationsRead = useCallback(
    (jobId?: string) => {
      if (!user) return;
      const keysToMark = jobId
        ? bidNotifications.unseenKeys.filter((k) => k.startsWith(`${jobId}__`))
        : bidNotifications.allPendingKeys;

      if (keysToMark.length === 0) return;

      setSeenBidKeys((prev) => {
        const merged = Array.from(new Set([...prev, ...keysToMark]));
        saveSeenBidKeys(user.uid, merged);
        return merged;
      });
    },
    [user, bidNotifications]
  );

  const customerNotifications = useMemo(
    () =>
      workerNotifications.filter(
        (n) =>
          n.kind === 'worker_accepted_task' ||
          n.kind === 'worker_offer_received' ||
          n.kind === 'worker_started_task' ||
          n.kind === 'inbox_offer'
      ),
    [workerNotifications]
  );

  const unreadWorkerNotificationCount = useMemo(
    () => workerNotifications.filter((n) => !n.read).length,
    [workerNotifications]
  );

  const unreadCustomerNotificationCount = useMemo(
    () => customerNotifications.filter((n) => !n.read).length,
    [customerNotifications]
  );

  const dismissLiveToast = useCallback((toastId: string) => {
    setLiveToastQueue((prev) => dismissLiveToastItem(prev, toastId));
    setLiveWorkerPushBanner((prev) => (prev?.id === toastId ? null : prev));
  }, []);

  const clearLiveToasts = useCallback(() => {
    setLiveToastQueue([]);
    setLiveWorkerPushBanner(null);
  }, []);

  const dismissLiveWorkerPushBanner = useCallback(() => {
    setLiveWorkerPushBanner((prev) => {
      if (prev?.id) {
        setLiveToastQueue((queue) => dismissLiveToastItem(queue, prev.id));
      }
      return null;
    });
  }, []);

  const enableWorkerPushAlerts = useCallback(async (): Promise<{
    ok: boolean;
    message: string;
  }> => {
    if (!user) {
      return { ok: false, message: 'Sign in first to enable real-time push alerts.' };
    }
    if (!user.emailVerified) {
      return {
        ok: false,
        message: 'Verify your email address first so we can save your FCM registration in Firestore.',
      };
    }

    const [{ requestPushAccess }, { saveWorkerFcmRegistration }] = await Promise.all([
      import('../services/fcmService'),
      import('../services/firestoreService'),
    ]);

    const result = await requestPushAccess();
    setPushPermission(result.permission);

    try {
      await saveWorkerFcmRegistration({
        uid: user.uid,
        token: result.token,
        permission: result.permission,
        pushEnabled: result.pushEnabled,
        subscribedTrades: workerProfile?.trades || ['plumber'],
        roleMode: userAccount?.accountType || (workerProfile ? 'both' : 'customer'),
        subscribedCity: workerProfile?.city || '',
        subscribedArea: workerProfile?.area || userAccount?.defaultArea || '',
        userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'web',
      });
    } catch (err) {
      return {
        ok: false,
        message: err instanceof Error ? err.message : 'Unable to save FCM registration.',
      };
    }

    return { ok: result.pushEnabled, message: result.statusNote };
  }, [user, workerProfile, userAccount]);

  const sendTestWorkerPush = useCallback(async (): Promise<{
    ok: boolean;
    message: string;
  }> => {
    if (!user || !user.emailVerified) {
      return { ok: false, message: 'Sign in with a verified account first.' };
    }
    const [{ createWorkerNotification }, { dispatchPushNotification }] = await Promise.all([
      import('../services/firestoreService'),
      import('../services/fcmService'),
    ]);
    const testId = `notif_test_${Date.now()}`;
    const areaNote = workerProfile?.area
      ? `${workerProfile.area}, ${workerProfile.city}`
      : 'your registered area';
    const testEvent: DetectedWorkerPushEvent = {
      id: testId,
      kind: 'new_job_match',
      title: 'Test Area Job Offer · Rs. 2,500',
      body: `Real-time Firestore -> FCM notification pipeline is active for offers in ${areaNote}.`,
      jobId: '',
      conversationId: '',
    };

    await createWorkerNotification({
      uid: user.uid,
      id: testEvent.id,
      kind: testEvent.kind,
      title: testEvent.title,
      body: testEvent.body,
    });
    setLiveWorkerPushBanner(testEvent);
    setLiveToastQueue((prev) => enqueueLiveToastItems(prev, [testEvent]));

    const deliveredOsPush = await dispatchPushNotification(testEvent);
    return {
      ok: true,
      message: deliveredOsPush
        ? 'Push notification delivered via Service Worker and saved to Firestore alerts.'
        : 'Alert saved in Firestore & live banner (grant browser Notification permission for OS tray push).',
    };
  }, [user, workerProfile]);

  const sendTestCustomerPush = useCallback(async (): Promise<{
    ok: boolean;
    message: string;
  }> => {
    if (!user || !user.emailVerified) {
      return { ok: false, message: 'Sign in with a verified account first.' };
    }
    const [{ createWorkerNotification }, { dispatchPushNotification }] = await Promise.all([
      import('../services/firestoreService'),
      import('../services/fcmService'),
    ]);
    const testId = `notif_cust_test_${Date.now()}`;
    const testEvent: DetectedWorkerPushEvent = {
      id: testId,
      kind: 'worker_accepted_task',
      title: 'Test Alert · Worker Accepted Your Task',
      body: 'Real-time FCM task acceptance & offer alerts are active on your customer account.',
      jobId: '',
      conversationId: '',
    };

    await createWorkerNotification({
      uid: user.uid,
      id: testEvent.id,
      kind: testEvent.kind,
      title: testEvent.title,
      body: testEvent.body,
    });
    setLiveWorkerPushBanner(testEvent);
    setLiveToastQueue((prev) => enqueueLiveToastItems(prev, [testEvent]));

    const deliveredOsPush = await dispatchPushNotification(testEvent);
    return {
      ok: true,
      message: deliveredOsPush
        ? 'Customer push notification delivered via Service Worker and saved to Firestore alerts.'
        : 'Customer alert saved in Firestore & live banner (grant browser Notification permission for OS tray push).',
    };
  }, [user]);

  const markWorkerAlertRead = useCallback(
    async (notificationId: string) => {
      if (!user) return;
      const { markWorkerNotificationRead } = await import('../services/firestoreService');
      await markWorkerNotificationRead(user.uid, notificationId);
    },
    [user]
  );

  const markAllWorkerAlertsRead = useCallback(async () => {
    if (!user) return;
    const unreadIds = workerNotifications.filter((n) => !n.read).map((n) => n.id);
    if (unreadIds.length === 0) return;
    const { markAllWorkerNotificationsRead } = await import('../services/firestoreService');
    await markAllWorkerNotificationsRead(user.uid, unreadIds);
  }, [user, workerNotifications]);

  const markAllCustomerAlertsRead = useCallback(async () => {
    if (!user) return;
    const unreadIds = customerNotifications.filter((n) => !n.read).map((n) => n.id);
    if (unreadIds.length === 0) return;
    const { markAllWorkerNotificationsRead } = await import('../services/firestoreService');
    await markAllWorkerNotificationsRead(user.uid, unreadIds);
  }, [user, customerNotifications]);

  const claimReferralCode = useCallback(
    async (code: string) => {
      if (!user || !user.emailVerified) {
        throw new Error('Verify your email address first to claim a referral bonus.');
      }
      const { claimReferralReward } = await import('../services/firestoreService');
      const res = await claimReferralReward({
        uid: user.uid,
        displayName: userAccount?.displayName || user.displayName || 'Kaam Member',
        alreadyReferredBy: userAccount?.referredByCode,
        currentCreditPkr: userAccount?.referralCreditPkr,
        code,
      });
      clearPendingReferralCode();
      return res;
    },
    [user, userAccount]
  );

  const toggleFavoriteWorkerById = useCallback(
    async (workerId: string): Promise<string[]> => {
      if (!user || !user.emailVerified) {
        throw new Error('Sign in with a verified account to save favorite workers.');
      }
      const { toggleFavoriteWorker } = await import('../services/firestoreService');
      return toggleFavoriteWorker({
        uid: user.uid,
        currentFavoriteIds: userAccount?.favoriteWorkerIds || [],
        workerId,
      });
    },
    [user, userAccount]
  );

  const saveTrustedContacts = useCallback(
    async (contacts: TrustedContact[]) => {
      if (!user || !user.emailVerified) {
        throw new Error('Verify your email first to save trusted contacts.');
      }
      const { saveUserTrustedContacts } = await import('../services/firestoreService');
      const saved = await saveUserTrustedContacts(user.uid, contacts);
      setUserAccount((prev) => (prev ? { ...prev, trustedContacts: saved } : prev));
      return saved;
    },
    [user]
  );

  const saveSavedPlaces = useCallback(
    async (places: SavedPlace[]) => {
      if (!user || !user.emailVerified) {
        throw new Error('Verify your email first to save places.');
      }
      const { saveUserSavedPlaces } = await import('../services/firestoreService');
      const saved = await saveUserSavedPlaces(user.uid, places);
      setUserAccount((prev) => (prev ? { ...prev, savedPlaces: saved } : prev));
      return saved;
    },
    [user]
  );

  const loginWithGoogle = async (defaults?: {
    displayName?: string;
    accountType?: AccountType;
    defaultArea?: string;
    phone?: string;
    address?: string;
    cnicFrontDataUrl?: string;
    cnicBackDataUrl?: string;
    referralCode?: string;
  }) => {
    if (defaults?.referralCode) {
      savePendingReferralCode(defaults.referralCode);
    }
    const [{ signInWithPopup }, { auth, googleProvider }] = await Promise.all([
      import('firebase/auth'),
      import('../firebaseAuth'),
    ]);
    const credential = await signInWithPopup(auth, googleProvider);
    const signedUser = credential.user;
    if (signedUser.email && signedUser.emailVerified) {
      const { ensureUserAccount, claimReferralReward } = await import('../services/firestoreService');
      const ensured = await ensureUserAccount({
        uid: signedUser.uid,
        displayName: defaults?.displayName?.trim() || signedUser.displayName || 'Kaam Member',
        email: signedUser.email,
        accountType: defaults?.accountType,
        defaultArea: defaults?.defaultArea,
        phone: defaults?.phone,
        address: defaults?.address,
        cnicFrontDataUrl: defaults?.cnicFrontDataUrl,
        cnicBackDataUrl: defaults?.cnicBackDataUrl,
      });
      const pendingRef = loadPendingReferralCode();
      if (pendingRef && !ensured.referredByCode) {
        try {
          await claimReferralReward({
            uid: signedUser.uid,
            displayName: ensured.displayName || signedUser.displayName || 'Kaam Member',
            alreadyReferredBy: ensured.referredByCode,
            currentCreditPkr: ensured.referralCreditPkr,
            code: pendingRef,
          });
          clearPendingReferralCode();
        } catch {
          // ignore invalid or self referral codes silently during Google sign-in
        }
      }
    }
  };

  const loginWithEmail = async (email: string, password: string) => {
    const [{ signInWithEmailAndPassword }, { auth }] = await Promise.all([
      import('firebase/auth'),
      import('../firebaseAuth'),
    ]);
    await signInWithEmailAndPassword(auth, email.trim(), password);
  };

  const signupWithEmail = async (params: {
    displayName: string;
    email: string;
    password: string;
    accountType: AccountType;
    defaultArea: string;
    phone: string;
    address?: string;
    cnicFrontDataUrl: string;
    cnicBackDataUrl: string;
    referralCode?: string;
  }) => {
    if (params.referralCode) {
      savePendingReferralCode(params.referralCode);
    }
    const [
      { createUserWithEmailAndPassword, updateProfile, sendEmailVerification },
      { auth },
    ] = await Promise.all([import('firebase/auth'), import('../firebaseAuth')]);
    const credential = await createUserWithEmailAndPassword(
      auth,
      params.email.trim(),
      params.password
    );
    await updateProfile(credential.user, {
      displayName: params.displayName.trim(),
    });
    savePendingSignup(credential.user.uid, {
      displayName: params.displayName.trim(),
      accountType: params.accountType,
      defaultArea: params.defaultArea,
      phone: params.phone,
      address: params.address,
      cnicFrontDataUrl: params.cnicFrontDataUrl,
      cnicBackDataUrl: params.cnicBackDataUrl,
    });
    await sendEmailVerification(credential.user);
    if (credential.user.emailVerified && credential.user.email) {
      const { ensureUserAccount } = await import('../services/firestoreService');
      await ensureUserAccount({
        uid: credential.user.uid,
        displayName: params.displayName,
        email: credential.user.email,
        accountType: params.accountType,
        defaultArea: params.defaultArea,
        phone: params.phone,
        address: params.address,
        cnicFrontDataUrl: params.cnicFrontDataUrl,
        cnicBackDataUrl: params.cnicBackDataUrl,
      });
      clearPendingSignup(credential.user.uid);
    }
  };

  const resendVerificationEmail = async () => {
    const [{ sendEmailVerification }, { auth }] = await Promise.all([
      import('firebase/auth'),
      import('../firebaseAuth'),
    ]);
    if (auth.currentUser) {
      await sendEmailVerification(auth.currentUser);
    }
  };

  const [, setRefreshTick] = useState(0);

  const refreshAuthUser = async () => {
    const [{ reload }, { auth }] = await Promise.all([
      import('firebase/auth'),
      import('../firebaseAuth'),
    ]);
    if (auth.currentUser) {
      await reload(auth.currentUser);
      setUser(auth.currentUser);
      setRefreshTick((t) => t + 1);
      await syncVerifiedUserAccount(auth.currentUser);
    }
  };

  const logout = async () => {
    const [{ signOut }, { auth }] = await Promise.all([
      import('firebase/auth'),
      import('../firebaseAuth'),
    ]);
    await signOut(auth);
  };

  const isStaff = useMemo(
    () =>
      isVerifiedStaffMember({
        email: user?.email,
        emailVerified: user?.emailVerified,
        staffRecord,
      }),
    [user, staffRecord]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        userAccount,
        userKyc,
        workerProfile,
        workerCredentials,
        fcmRegistration,
        pushPermission,
        workerNotifications,
        customerNotifications,
        unreadWorkerNotificationCount,
        unreadCustomerNotificationCount,
        liveWorkerPushBanner,
        dismissLiveWorkerPushBanner,
        liveToastQueue,
        dismissLiveToast,
        clearLiveToasts,
        enableWorkerPushAlerts,
        enablePushAlerts: enableWorkerPushAlerts,
        sendTestWorkerPush,
        sendTestCustomerPush,
        markWorkerAlertRead,
        markAllWorkerAlertsRead,
        markAllCustomerAlertsRead,
        authReady,
        staffRecord,
        staffCheckReady,
        isStaff,
        customerJobs,
        workerAssignedJobs,
        workerOpenJobs,
        userConversations: customerConvs,
        offersByJobId,
        bidNotifications,
        markBidNotificationsRead,
        referralsEarned,
        claimReferralCode,
        toggleFavoriteWorkerById,
        saveTrustedContacts,
        saveSavedPlaces,
        loginWithGoogle,
        loginWithEmail,
        signupWithEmail,
        resendVerificationEmail,
        refreshAuthUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
