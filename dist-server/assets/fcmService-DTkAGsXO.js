import { i as firebaseClientConfig, n as auth, t as app } from "./firebaseAuth-CI3iREhj.js";
import "./firebase-udFV_ouz.js";
import { t as parseApiJsonResponse } from "./apiClient-BQAFSXmA.js";
import { getMessaging, getToken, isSupported, onMessage } from "firebase/messaging";
// src/services/fcmService.ts
var cachedSwRegistration = null;
function getBrowserNotificationPermission() {
	if (typeof window === "undefined" || typeof Notification === "undefined") return "default";
	if (Notification.permission === "granted") return "granted";
	if (Notification.permission === "denied") return "denied";
	return "default";
}
function resolveNotificationTargetUrl(params) {
	if (params.conversationId) return `/app?tab=inbox&conv=${encodeURIComponent(params.conversationId)}`;
	const kind = params.kind || "";
	const jobSuffix = params.jobId ? `&jobId=${encodeURIComponent(params.jobId)}` : "";
	if (kind.startsWith("worker_")) return `/app?tab=customer${jobSuffix}`;
	if (kind === "new_job_match" || kind === "direct_job_request" || kind === "bid_accepted") return `/app?tab=worker${jobSuffix}`;
	return "/app";
}
function buildFcmServiceWorkerUrl() {
	return `/firebase-messaging-sw.js?${new URLSearchParams({
		apiKey: firebaseClientConfig.apiKey || "",
		authDomain: firebaseClientConfig.authDomain || "",
		projectId: firebaseClientConfig.projectId || "",
		storageBucket: firebaseClientConfig.storageBucket || "",
		messagingSenderId: firebaseClientConfig.messagingSenderId || "",
		appId: firebaseClientConfig.appId || ""
	}).toString()}`;
}
async function registerFcmServiceWorker() {
	if (typeof window === "undefined" || !("serviceWorker" in navigator)) return null;
	if (cachedSwRegistration) return cachedSwRegistration;
	try {
		const registration = await navigator.serviceWorker.register(buildFcmServiceWorkerUrl(), { scope: "/" });
		cachedSwRegistration = registration;
		return registration;
	} catch (err) {
		console.warn("Unable to register FCM service worker:", err);
		return null;
	}
}
async function requestPushAccess() {
	if (typeof window === "undefined" || typeof Notification === "undefined") return {
		permission: "default",
		token: "",
		pushEnabled: false,
		fcmSupported: false,
		statusNote: "Browser notifications are unavailable in this environment."
	};
	let permission = getBrowserNotificationPermission();
	if (permission === "default") {
		const requested = await Notification.requestPermission();
		permission = requested === "granted" ? "granted" : requested === "denied" ? "denied" : "default";
	}
	if (permission === "denied") return {
		permission: "denied",
		token: "",
		pushEnabled: false,
		fcmSupported: false,
		statusNote: "Browser notification permission is blocked. Enable notifications for this site in browser settings."
	};
	if (permission !== "granted") return {
		permission,
		token: "",
		pushEnabled: false,
		fcmSupported: false,
		statusNote: "Notification permission was dismissed."
	};
	const swReg = await registerFcmServiceWorker();
	let supported = false;
	try {
		supported = await isSupported();
	} catch {
		supported = false;
	}
	let fcmToken = "";
	let statusNote = "Real-time Firestore & browser push alerts enabled.";
	if (supported && swReg) try {
		const messaging = getMessaging(app);
		fcmToken = await getToken(messaging, { serviceWorkerRegistration: swReg });
		if (fcmToken) statusNote = "FCM Web Push token registered and synced to Firestore.";
	} catch (err) {
		const message = err instanceof Error ? err.message : String(err);
		statusNote = message.includes("vapid") || message.includes("applicationServerKey") ? "Live Service Worker push active (add VITE_FIREBASE_VAPID_KEY for closed-tab FCM token)." : "Live Service Worker push alerts enabled in active session.";
	}
	return {
		permission: "granted",
		token: fcmToken,
		pushEnabled: true,
		fcmSupported: supported,
		statusNote
	};
}
var requestWorkerPushAccess = requestPushAccess;
async function subscribeForegroundFcmMessages(onPayload) {
	try {
		if (!await isSupported()) return () => {};
		const messaging = getMessaging(app);
		return onMessage(messaging, onPayload);
	} catch {
		return () => {};
	}
}
async function dispatchPushNotification(params) {
	if (typeof window === "undefined" || typeof Notification === "undefined") return false;
	if (Notification.permission !== "granted") return false;
	const url = resolveNotificationTargetUrl({
		kind: params.kind,
		jobId: params.jobId,
		conversationId: params.conversationId
	});
	const options = {
		body: params.body,
		tag: params.id,
		data: {
			url,
			kind: params.kind || "",
			jobId: params.jobId || "",
			conversationId: params.conversationId || ""
		}
	};
	try {
		const swReg = await registerFcmServiceWorker();
		if (swReg && typeof swReg.showNotification === "function") {
			await swReg.showNotification(params.title, options);
			return true;
		}
	} catch {}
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
var dispatchWorkerPushNotification = dispatchPushNotification;
async function dispatchServerPushEvent(params) {
	if (typeof window === "undefined") return {
		ok: false,
		skipped: true
	};
	const currentUser = auth.currentUser;
	if (!currentUser || !currentUser.emailVerified) return {
		ok: false,
		skipped: true
	};
	try {
		const idToken = await currentUser.getIdToken();
		const res = await fetch("/api/push/notify-event", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${idToken}`
			},
			body: JSON.stringify({
				eventType: params.eventType,
				jobId: params.jobId || "",
				conversationId: params.conversationId || "",
				previewText: params.previewText || ""
			})
		});
		return (await parseApiJsonResponse(res, "Push Notification Dispatch")).data || {
			ok: false,
			skipped: true
		};
	} catch {
		return {
			ok: false,
			skipped: true
		};
	}
}
async function fetchServerPushStatus() {
	if (typeof window === "undefined" || !auth.currentUser) return {
		ok: false,
		adminSdkReady: false
	};
	try {
		const idToken = await auth.currentUser.getIdToken();
		const res = await fetch("/api/push/server-status", { headers: { Authorization: `Bearer ${idToken}` } });
		return (await parseApiJsonResponse(res, "Push Server Status")).data || {
			ok: false,
			adminSdkReady: false
		};
	} catch {
		return {
			ok: false,
			adminSdkReady: false
		};
	}
}
export { buildFcmServiceWorkerUrl, dispatchPushNotification, dispatchServerPushEvent, dispatchWorkerPushNotification, fetchServerPushStatus, getBrowserNotificationPermission, registerFcmServiceWorker, requestPushAccess, requestWorkerPushAccess, resolveNotificationTargetUrl, subscribeForegroundFcmMessages };
