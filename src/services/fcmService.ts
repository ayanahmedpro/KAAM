import { getMessaging, getToken, isSupported, onMessage, type MessagePayload } from 'firebase/messaging';
import { app, auth, firebaseClientConfig } from '../firebase';
import type { PushPermissionState, WorkerNotificationKind } from '../types/kaam';
import { parseApiJsonResponse } from '../utils/apiClient';

export type ServerPushEventType =
  | 'job_posted'
  | 'worker_offer_submitted'
  | 'offer_accepted'
  | 'direct_job_accepted'
  | 'job_started'
  | 'inbox_message';

export interface ServerPushDispatchResult {
  ok: boolean;
  iamPending?: boolean;
  deliveredCount?: number;
  fcmSuccessCount?: number;
  skipped?: boolean;
}

export interface ServerPushStatusResult {
  ok: boolean;
  adminSdkReady: boolean;
  iamPending?: boolean;
  message?: string;
}

let cachedSwRegistration: ServiceWorkerRegistration | null = null;

export function getBrowserNotificationPermission(): PushPermissionState {
  if (typeof window === 'undefined' || typeof Notification === 'undefined') {
    return 'default';
  }
  if (Notification.permission === 'granted') return 'granted';
  if (Notification.permission === 'denied') return 'denied';
  return 'default';
}

export function resolveNotificationTargetUrl(params: {
  kind?: WorkerNotificationKind | string;
  jobId?: string;
  conversationId?: string;
}): string {
  if (params.conversationId) {
    return `/app?tab=inbox&conv=${encodeURIComponent(params.conversationId)}`;
  }
  const kind = params.kind || '';
  const jobSuffix = params.jobId ? `&jobId=${encodeURIComponent(params.jobId)}` : '';
  if (kind.startsWith('worker_')) {
    return `/app?tab=customer${jobSuffix}`;
  }
  if (
    kind === 'new_job_match' ||
    kind === 'direct_job_request' ||
    kind === 'bid_accepted'
  ) {
    return `/app?tab=worker${jobSuffix}`;
  }
  return '/app';
}

export function buildFcmServiceWorkerUrl(): string {
  const params = new URLSearchParams({
    apiKey: firebaseClientConfig.apiKey || '',
    authDomain: firebaseClientConfig.authDomain || '',
    projectId: firebaseClientConfig.projectId || '',
    storageBucket: firebaseClientConfig.storageBucket || '',
    messagingSenderId: firebaseClientConfig.messagingSenderId || '',
    appId: firebaseClientConfig.appId || '',
  });
  return `/firebase-messaging-sw.js?${params.toString()}`;
}

export async function registerFcmServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return null;
  }
  if (cachedSwRegistration) {
    return cachedSwRegistration;
  }
  try {
    const registration = await navigator.serviceWorker.register(buildFcmServiceWorkerUrl(), {
      scope: '/',
    });
    cachedSwRegistration = registration;
    return registration;
  } catch (err) {
    console.warn('Unable to register FCM service worker:', err);
    return null;
  }
}

export interface FcmActivationResult {
  permission: PushPermissionState;
  token: string;
  pushEnabled: boolean;
  fcmSupported: boolean;
  statusNote: string;
}

export async function requestPushAccess(): Promise<FcmActivationResult> {
  if (typeof window === 'undefined' || typeof Notification === 'undefined') {
    return {
      permission: 'default',
      token: '',
      pushEnabled: false,
      fcmSupported: false,
      statusNote: 'Browser notifications are unavailable in this environment.',
    };
  }

  let permission: PushPermissionState = getBrowserNotificationPermission();
  if (permission === 'default') {
    const requested = await Notification.requestPermission();
    permission =
      requested === 'granted' ? 'granted' : requested === 'denied' ? 'denied' : 'default';
  }

  if (permission === 'denied') {
    return {
      permission: 'denied',
      token: '',
      pushEnabled: false,
      fcmSupported: false,
      statusNote:
        'Browser notification permission is blocked. Enable notifications for this site in browser settings.',
    };
  }

  if (permission !== 'granted') {
    return {
      permission,
      token: '',
      pushEnabled: false,
      fcmSupported: false,
      statusNote: 'Notification permission was dismissed.',
    };
  }

  const swReg = await registerFcmServiceWorker();
  let supported = false;
  try {
    supported = await isSupported();
  } catch {
    supported = false;
  }

  let fcmToken = '';
  let statusNote = 'Real-time Firestore & browser push alerts enabled.';

  if (supported && swReg) {
    try {
      const messaging = getMessaging(app);
      const vapidKey = import.meta.env.VITE_FIREBASE_VAPID_KEY?.trim() || undefined;
      fcmToken = await getToken(messaging, {
        serviceWorkerRegistration: swReg,
        ...(vapidKey ? { vapidKey } : {}),
      });
      if (fcmToken) {
        statusNote = 'FCM Web Push token registered and synced to Firestore.';
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      statusNote =
        message.includes('vapid') || message.includes('applicationServerKey')
          ? 'Live Service Worker push active (add VITE_FIREBASE_VAPID_KEY for closed-tab FCM token).'
          : 'Live Service Worker push alerts enabled in active session.';
    }
  }

  return {
    permission: 'granted',
    token: fcmToken,
    pushEnabled: true,
    fcmSupported: supported,
    statusNote,
  };
}

export const requestWorkerPushAccess = requestPushAccess;

export async function subscribeForegroundFcmMessages(
  onPayload: (payload: MessagePayload) => void
): Promise<() => void> {
  try {
    const supported = await isSupported();
    if (!supported) return () => {};
    const messaging = getMessaging(app);
    return onMessage(messaging, onPayload);
  } catch {
    return () => {};
  }
}

export async function dispatchPushNotification(params: {
  id: string;
  kind?: WorkerNotificationKind;
  title: string;
  body: string;
  jobId?: string;
  conversationId?: string;
}): Promise<boolean> {
  if (typeof window === 'undefined' || typeof Notification === 'undefined') {
    return false;
  }
  if (Notification.permission !== 'granted') {
    return false;
  }

  const url = resolveNotificationTargetUrl({
    kind: params.kind,
    jobId: params.jobId,
    conversationId: params.conversationId,
  });
  const options: NotificationOptions = {
    body: params.body,
    tag: params.id,
    data: {
      url,
      kind: params.kind || '',
      jobId: params.jobId || '',
      conversationId: params.conversationId || '',
    },
  };

  try {
    const swReg = await registerFcmServiceWorker();
    if (swReg && typeof swReg.showNotification === 'function') {
      await swReg.showNotification(params.title, options);
      return true;
    }
  } catch {
    // Fallback to Notification constructor below
  }

  try {
    const notif = new Notification(params.title, options);
    notif.onclick = () => {
      window.focus();
      notif.close();
    };
    return true;
  } catch {
    return false;
  }
}

export const dispatchWorkerPushNotification = dispatchPushNotification;

export async function dispatchServerPushEvent(params: {
  eventType: ServerPushEventType;
  jobId?: string;
  conversationId?: string;
  previewText?: string;
}): Promise<ServerPushDispatchResult> {
  if (typeof window === 'undefined') {
    return { ok: false, skipped: true };
  }
  const currentUser = auth.currentUser;
  if (!currentUser || !currentUser.emailVerified) {
    return { ok: false, skipped: true };
  }
  try {
    const idToken = await currentUser.getIdToken();
    const res = await fetch('/api/push/notify-event', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
      },
      body: JSON.stringify({
        eventType: params.eventType,
        jobId: params.jobId || '',
        conversationId: params.conversationId || '',
        previewText: params.previewText || '',
      }),
    });
    const parsed = await parseApiJsonResponse<ServerPushDispatchResult & Record<string, unknown>>(
      res,
      'Push Notification Dispatch'
    );
    return parsed.data || { ok: false, skipped: true };
  } catch {
    return { ok: false, skipped: true };
  }
}

export async function fetchServerPushStatus(): Promise<ServerPushStatusResult> {
  if (typeof window === 'undefined' || !auth.currentUser) {
    return { ok: false, adminSdkReady: false };
  }
  try {
    const idToken = await auth.currentUser.getIdToken();
    const res = await fetch('/api/push/server-status', {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    });
    const parsed = await parseApiJsonResponse<ServerPushStatusResult & Record<string, unknown>>(
      res,
      'Push Server Status'
    );
    return parsed.data || { ok: false, adminSdkReady: false };
  } catch {
    return { ok: false, adminSdkReady: false };
  }
}

