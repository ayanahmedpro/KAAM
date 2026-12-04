import { $t as isVerifiedStaffMember, dn as pruneExpiredLiveToasts, et as detectNewCustomerPushEvents, it as enqueueLiveToastItems, nt as dismissLiveToastItem, on as normalizeReferralCode, q as computePendingBidNotifications, tt as detectNewWorkerPushEvents } from "./kaamLogic-CZR4QLYr.js";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { jsxDEV } from "react/jsx-dev-runtime";
// src/context/AuthContext.tsx
var _jsxFileName = "/app/applet/src/context/AuthContext.tsx";
function readBrowserNotificationPermission() {
	if (typeof window === "undefined" || typeof Notification === "undefined") return "default";
	if (Notification.permission === "granted") return "granted";
	if (Notification.permission === "denied") return "denied";
	return "default";
}
function readTimestampMs(ts) {
	if (!ts) return 0;
	if (typeof ts === "object" && ts !== null && "toMillis" in ts) {
		const fn = ts.toMillis;
		if (typeof fn === "function") return fn.call(ts);
	}
	return 0;
}
var EMPTY_BID_NOTIFICATIONS = {
	totalPendingBids: 0,
	unseenBidCount: 0,
	unseenKeys: [],
	allPendingKeys: [],
	jobIdsWithNewBids: [],
	pendingOffersByJobId: {}
};
function pendingSignupStorageKey(uid) {
	return `kaam_pending_signup_${uid}`;
}
function savePendingSignup(uid, payload) {
	try {
		localStorage.setItem(pendingSignupStorageKey(uid), JSON.stringify(payload));
	} catch {}
}
function loadPendingSignup(uid) {
	try {
		const raw = localStorage.getItem(pendingSignupStorageKey(uid));
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (!parsed || typeof parsed !== "object") return null;
		return {
			displayName: typeof parsed.displayName === "string" ? parsed.displayName : "",
			accountType: parsed.accountType === "worker" || parsed.accountType === "both" ? parsed.accountType : "customer",
			defaultArea: typeof parsed.defaultArea === "string" ? parsed.defaultArea : "",
			phone: typeof parsed.phone === "string" ? parsed.phone : "",
			address: typeof parsed.address === "string" ? parsed.address : "",
			cnicFrontDataUrl: typeof parsed.cnicFrontDataUrl === "string" ? parsed.cnicFrontDataUrl : "",
			cnicBackDataUrl: typeof parsed.cnicBackDataUrl === "string" ? parsed.cnicBackDataUrl : ""
		};
	} catch {
		return null;
	}
}
var PENDING_REFERRAL_CODE_KEY = "kaam_pending_referral_code";
function savePendingReferralCode(code) {
	const normalized = normalizeReferralCode(code);
	if (!normalized) return;
	try {
		localStorage.setItem(PENDING_REFERRAL_CODE_KEY, normalized);
	} catch {}
}
function loadPendingReferralCode() {
	try {
		return normalizeReferralCode(localStorage.getItem(PENDING_REFERRAL_CODE_KEY) || "");
	} catch {
		return "";
	}
}
function clearPendingReferralCode() {
	try {
		localStorage.removeItem(PENDING_REFERRAL_CODE_KEY);
	} catch {}
}
function clearPendingSignup(uid) {
	try {
		localStorage.removeItem(pendingSignupStorageKey(uid));
	} catch {}
}
function seenBidsStorageKey(uid) {
	return `kaam_seen_bid_keys_${uid}`;
}
function loadSeenBidKeys(uid) {
	try {
		const raw = localStorage.getItem(seenBidsStorageKey(uid));
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed.filter((v) => typeof v === "string") : [];
	} catch {
		return [];
	}
}
function saveSeenBidKeys(uid, keys) {
	try {
		localStorage.setItem(seenBidsStorageKey(uid), JSON.stringify(keys.slice(-250)));
	} catch {}
}
var AuthContext = createContext(null);
function AuthProvider({ children }) {
	const [user, setUser] = useState(null);
	const [userAccount, setUserAccount] = useState(null);
	const [userKyc, setUserKyc] = useState(null);
	const [workerProfile, setWorkerProfile] = useState(null);
	const [workerCredentials, setWorkerCredentials] = useState(null);
	const [fcmRegistration, setFcmRegistration] = useState(null);
	const [pushPermission, setPushPermission] = useState("default");
	useEffect(() => {
		setPushPermission(readBrowserNotificationPermission());
	}, []);
	const [workerNotifications, setWorkerNotifications] = useState([]);
	const [liveWorkerPushBanner, setLiveWorkerPushBanner] = useState(null);
	const [liveToastQueue, setLiveToastQueue] = useState([]);
	useEffect(() => {
		if (liveToastQueue.length === 0) return;
		const timer = window.setInterval(() => {
			setLiveToastQueue((prev) => {
				const next = pruneExpiredLiveToasts(prev);
				return next.length === prev.length ? prev : next;
			});
		}, 2e3);
		return () => window.clearInterval(timer);
	}, [liveToastQueue.length]);
	const [authReady, setAuthReady] = useState(false);
	const [staffRecord, setStaffRecord] = useState(null);
	const [staffCheckReady, setStaffCheckReady] = useState(false);
	const [customerJobs, setCustomerJobs] = useState([]);
	const [workerAssignedJobs, setWorkerAssignedJobs] = useState([]);
	const [workerOpenJobs, setWorkerOpenJobs] = useState([]);
	const [offersByJobId, setOffersByJobId] = useState({});
	const [seenBidKeys, setSeenBidKeys] = useState([]);
	const [referralsEarned, setReferralsEarned] = useState([]);
	const ensuredReferralUidRef = useRef("");
	const attemptedPendingReferralUidRef = useRef("");
	const latestOpenJobsRef = useRef([]);
	const latestAssignedJobsRef = useRef([]);
	const latestConversationsRef = useRef([]);
	const knownOpenJobIdsRef = useRef(/* @__PURE__ */ new Set());
	const knownAssignedJobIdsRef = useRef(/* @__PURE__ */ new Set());
	const knownConvActivityRef = useRef(/* @__PURE__ */ new Map());
	const openBaselineReadyRef = useRef(false);
	const assignedBaselineReadyRef = useRef(false);
	const convBaselineReadyRef = useRef(false);
	const [customerConvs, setCustomerConvs] = useState([]);
	const knownCustomerJobStatesRef = useRef(/* @__PURE__ */ new Map());
	const knownCustomerOfferKeysRef = useRef(/* @__PURE__ */ new Set());
	const initializedCustomerOfferJobsRef = useRef(/* @__PURE__ */ new Set());
	const knownCustomerConvActivityRef = useRef(/* @__PURE__ */ new Map());
	const customerJobsBaselineReadyRef = useRef(false);
	const customerConvBaselineReadyRef = useRef(false);
	const customerBaselineUidRef = useRef("");
	const syncVerifiedUserAccount = useCallback(async (firebaseUser) => {
		if (!firebaseUser.emailVerified || !firebaseUser.email) return;
		const { ensureUserAccount, claimReferralReward } = await import("./firestoreService-Bi8PbcV-.js");
		const pending = loadPendingSignup(firebaseUser.uid);
		const ensured = await ensureUserAccount({
			uid: firebaseUser.uid,
			displayName: pending?.displayName || firebaseUser.displayName || "Kaam Member",
			email: firebaseUser.email,
			accountType: pending?.accountType,
			defaultArea: pending?.defaultArea,
			phone: pending?.phone,
			address: pending?.address,
			cnicFrontDataUrl: pending?.cnicFrontDataUrl,
			cnicBackDataUrl: pending?.cnicBackDataUrl
		});
		if (pending) clearPendingSignup(firebaseUser.uid);
		const pendingRef = loadPendingReferralCode();
		if (pendingRef && !ensured.referredByCode && attemptedPendingReferralUidRef.current !== firebaseUser.uid) {
			attemptedPendingReferralUidRef.current = firebaseUser.uid;
			try {
				await claimReferralReward({
					uid: firebaseUser.uid,
					displayName: ensured.displayName || firebaseUser.displayName || "Kaam Member",
					alreadyReferredBy: ensured.referredByCode,
					currentCreditPkr: ensured.referralCreditPkr,
					code: pendingRef
				});
				clearPendingReferralCode();
			} catch (err) {
				console.warn("Auto referral claim skipped:", err instanceof Error ? err.message : err);
			}
		}
	}, []);
	useEffect(() => {
		let disposed = false;
		let unsubAuth = () => {};
		Promise.all([import("firebase/auth"), import("./firebaseAuth-CI3iREhj.js").then((n) => n.r)]).then(([{ onAuthStateChanged }, { auth }]) => {
			if (disposed) return;
			unsubAuth = onAuthStateChanged(auth, async (firebaseUser) => {
				setUser(firebaseUser);
				setAuthReady(true);
				if (firebaseUser && firebaseUser.emailVerified && firebaseUser.email) try {
					await syncVerifiedUserAccount(firebaseUser);
				} catch (err) {
					console.error("Failed to ensure user account on auth change:", err);
				}
			});
		});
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
			ensuredReferralUidRef.current = "";
			return;
		}
		setStaffCheckReady(false);
		setSeenBidKeys(loadSeenBidKeys(user.uid));
		setPushPermission(readBrowserNotificationPermission());
		let disposed = false;
		const unsubs = [];
		Promise.all([
			import("firebase/firestore"),
			import("./firebase-udFV_ouz.js").then((n) => n.r),
			import("./firestoreService-Bi8PbcV-.js")
		]).then(([firestoreSdk, firebaseMod, fsService]) => {
			if (disposed) return;
			const { doc, onSnapshot } = firestoreSdk;
			const { db, handleFirestoreError, OperationType, testConnection } = firebaseMod;
			testConnection();
			unsubs.push(fsService.subscribeStaffRecord(user.uid, (record) => {
				setStaffRecord(record);
				setStaffCheckReady(true);
			}, () => {
				setStaffRecord(null);
				setStaffCheckReady(true);
			}));
			const userPath = `users/${user.uid}`;
			unsubs.push(onSnapshot(doc(db, "users", user.uid), (snap) => {
				setUserAccount(snap.exists() ? snap.data() : null);
			}, (error) => {
				handleFirestoreError(error, OperationType.GET, userPath);
			}));
			unsubs.push(fsService.subscribeUserKycDocuments(user.uid, (kyc) => setUserKyc(kyc), (err) => console.warn("KYC listener warning:", err.message)));
			unsubs.push(fsService.subscribeWorkerCredentials(user.uid, (creds) => setWorkerCredentials(creds), (err) => console.warn("Worker credentials listener warning:", err.message)));
			unsubs.push(fsService.subscribeWorkerFcmRegistration(user.uid, (fcm) => setFcmRegistration(fcm), (err) => console.warn("FCM registration listener warning:", err.message)));
			unsubs.push(fsService.subscribeWorkerNotifications(user.uid, (list) => setWorkerNotifications(list), (err) => console.warn("Worker notifications listener warning:", err.message)));
			const workerPath = `workers/${user.uid}`;
			unsubs.push(onSnapshot(doc(db, "workers", user.uid), (snap) => {
				setWorkerProfile(snap.exists() ? snap.data() : null);
			}, (error) => {
				handleFirestoreError(error, OperationType.GET, workerPath);
			}));
			unsubs.push(fsService.subscribeCustomerJobs(user.uid, (jobs) => setCustomerJobs(jobs), (err) => console.warn("Bid notification job listener error:", err.message)));
			unsubs.push(fsService.subscribeReferralsForReferrer(user.uid, (claims) => setReferralsEarned(claims), (err) => console.warn("Referrals listener warning:", err.message)));
		});
		return () => {
			disposed = true;
			unsubs.forEach((u) => u());
		};
	}, [authReady, user]);
	useEffect(() => {
		if (!user || !user.emailVerified || !userAccount) return;
		if (userAccount.referralCode && userAccount.referralCode.length >= 4) return;
		if (ensuredReferralUidRef.current === user.uid) return;
		ensuredReferralUidRef.current = user.uid;
		import("./firestoreService-Bi8PbcV-.js").then(({ ensureUserReferralCode }) => ensureUserReferralCode({
			uid: user.uid,
			displayName: userAccount.displayName || user.displayName || "Kaam Member",
			existingCode: userAccount.referralCode
		})).catch((err) => {
			ensuredReferralUidRef.current = "";
			console.warn("Referral code initialization warning:", err);
		});
	}, [user, userAccount]);
	useEffect(() => {
		if (!user || !user.emailVerified || !userAccount) return;
		const pendingRef = loadPendingReferralCode();
		if (!pendingRef || userAccount.referredByCode) return;
		if (attemptedPendingReferralUidRef.current === user.uid) return;
		attemptedPendingReferralUidRef.current = user.uid;
		import("./firestoreService-Bi8PbcV-.js").then(({ claimReferralReward }) => claimReferralReward({
			uid: user.uid,
			displayName: userAccount.displayName || user.displayName || "Kaam Member",
			alreadyReferredBy: userAccount.referredByCode,
			currentCreditPkr: userAccount.referralCreditPkr,
			code: pendingRef
		})).then(() => {
			clearPendingReferralCode();
		}).catch((err) => {
			console.warn("Auto referral claim skipped:", err instanceof Error ? err.message : err);
		});
	}, [user, userAccount]);
	useEffect(() => {
		setCustomerConvs([]);
		knownCustomerJobStatesRef.current = /* @__PURE__ */ new Map();
		knownCustomerOfferKeysRef.current = /* @__PURE__ */ new Set();
		initializedCustomerOfferJobsRef.current = /* @__PURE__ */ new Set();
		knownCustomerConvActivityRef.current = /* @__PURE__ */ new Map();
		customerJobsBaselineReadyRef.current = false;
		customerConvBaselineReadyRef.current = false;
		customerBaselineUidRef.current = user?.uid || "";
		if (!authReady || !user) return;
		const activeUid = user.uid;
		const isVerifiedUser = Boolean(user.emailVerified);
		let unsubCustomerConvs = () => {};
		let unsubForegroundFcm = () => {};
		let disposed = false;
		Promise.all([import("./firestoreService-Bi8PbcV-.js"), ...isVerifiedUser ? [import("./fcmService-DTkAGsXO.js")] : []]).then(async ([fsService, fcmService]) => {
			if (disposed) return;
			unsubCustomerConvs = fsService.subscribeUserConversations(activeUid, (convs) => {
				latestConversationsRef.current = convs;
				if (isVerifiedUser && !customerConvBaselineReadyRef.current) {
					const map = /* @__PURE__ */ new Map();
					for (const c of convs) {
						const ms = readTimestampMs(c.lastMessageAt) || readTimestampMs(c.updatedAt);
						map.set(c.id, ms);
					}
					knownCustomerConvActivityRef.current = map;
					customerConvBaselineReadyRef.current = true;
				}
				setCustomerConvs(convs);
			}, (err) => console.warn("User conversation listener:", err.message));
			if (!isVerifiedUser || !fcmService) return;
			const unsub = await fcmService.subscribeForegroundFcmMessages((payload) => {
				const kind = payload.data?.kind || "new_job_match";
				const title = payload.notification?.title || payload.data?.title || (kind.startsWith("worker_") ? "Task Update on Kaam" : "New Job Offer on Kaam");
				const body = payload.notification?.body || payload.data?.body || "Open Kaam Marketplace to inspect the latest update.";
				const synthetic = {
					id: payload.data?.notificationId || `fcm_${Date.now()}`,
					kind,
					title,
					body,
					jobId: payload.data?.jobId || "",
					conversationId: payload.data?.conversationId || ""
				};
				setLiveWorkerPushBanner(synthetic);
				setLiveToastQueue((prev) => enqueueLiveToastItems(prev, [synthetic]));
				fcmService.dispatchPushNotification(synthetic);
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
	useEffect(() => {
		if (!authReady || !user || !user.emailVerified) return;
		if (customerBaselineUidRef.current !== user.uid) return;
		const activeUid = user.uid;
		if (!customerJobsBaselineReadyRef.current) {
			const stateMap = /* @__PURE__ */ new Map();
			for (const job of customerJobs) stateMap.set(job.id, `${job.status}:${job.assignedWorkerId || ""}`);
			knownCustomerJobStatesRef.current = stateMap;
			customerJobsBaselineReadyRef.current = true;
		}
		for (const [jobId, offers] of Object.entries(offersByJobId)) if (!initializedCustomerOfferJobsRef.current.has(jobId)) {
			for (const offer of offers) knownCustomerOfferKeysRef.current.add(`${jobId}::${offer.workerId}::${offer.proposedPrice}`);
			initializedCustomerOfferJobsRef.current.add(jobId);
		}
		const events = detectNewCustomerPushEvents({
			currentUserId: activeUid,
			customerJobs,
			offersByJobId,
			conversations: customerConvBaselineReadyRef.current ? customerConvs : [],
			knownJobStates: knownCustomerJobStatesRef.current,
			knownOfferKeys: knownCustomerOfferKeysRef.current,
			knownConversationActivity: knownCustomerConvActivityRef.current
		});
		for (const job of customerJobs) knownCustomerJobStatesRef.current.set(job.id, `${job.status}:${job.assignedWorkerId || ""}`);
		for (const [jobId, offers] of Object.entries(offersByJobId)) for (const offer of offers) knownCustomerOfferKeysRef.current.add(`${jobId}::${offer.workerId}::${offer.proposedPrice}`);
		if (customerConvBaselineReadyRef.current) for (const conv of customerConvs) {
			const ms = readTimestampMs(conv.lastMessageAt) || readTimestampMs(conv.updatedAt);
			if (ms > 0) {
				if (ms > (knownCustomerConvActivityRef.current.get(conv.id) ?? 0)) knownCustomerConvActivityRef.current.set(conv.id, ms);
			}
		}
		if (events.length === 0) return;
		setLiveWorkerPushBanner(events[0]);
		setLiveToastQueue((prev) => enqueueLiveToastItems(prev, events));
		Promise.all([import("./firestoreService-Bi8PbcV-.js"), import("./fcmService-DTkAGsXO.js")]).then(([fsService, fcmService]) => {
			for (const ev of events) {
				fsService.createWorkerNotification({
					uid: activeUid,
					id: ev.id,
					kind: ev.kind,
					title: ev.title,
					body: ev.body,
					jobId: ev.jobId,
					conversationId: ev.conversationId
				}).catch((err) => console.warn("Customer notification save warning:", err));
				fcmService.dispatchPushNotification({
					id: ev.id,
					kind: ev.kind,
					title: ev.title,
					body: ev.body,
					jobId: ev.jobId,
					conversationId: ev.conversationId
				});
			}
		});
	}, [
		authReady,
		user,
		customerJobs,
		offersByJobId,
		customerConvs
	]);
	const workerProcessEventsRef = useRef(null);
	useEffect(() => {
		latestOpenJobsRef.current = [];
		latestAssignedJobsRef.current = [];
		setWorkerOpenJobs([]);
		setWorkerAssignedJobs([]);
		knownOpenJobIdsRef.current = /* @__PURE__ */ new Set();
		knownAssignedJobIdsRef.current = /* @__PURE__ */ new Set();
		knownConvActivityRef.current = /* @__PURE__ */ new Map();
		openBaselineReadyRef.current = false;
		assignedBaselineReadyRef.current = false;
		convBaselineReadyRef.current = false;
		workerProcessEventsRef.current = null;
		if (!authReady || !user || !user.emailVerified || !workerProfile) return;
		const activeUid = user.uid;
		const activeWorker = workerProfile;
		let disposed = false;
		const unsubs = [];
		if (customerConvs.length > 0) {
			const map = /* @__PURE__ */ new Map();
			for (const c of customerConvs) {
				const ms = readTimestampMs(c.lastMessageAt) || readTimestampMs(c.updatedAt);
				map.set(c.id, ms);
			}
			knownConvActivityRef.current = map;
			convBaselineReadyRef.current = true;
		}
		Promise.all([import("./firestoreService-Bi8PbcV-.js"), import("./fcmService-DTkAGsXO.js")]).then(([fsService, fcmService]) => {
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
						lng: activeWorker.lng
					},
					openJobs: openBaselineReadyRef.current ? latestOpenJobsRef.current : [],
					assignedJobs: assignedBaselineReadyRef.current ? latestAssignedJobsRef.current : [],
					conversations: convBaselineReadyRef.current ? latestConversationsRef.current : [],
					knownOpenJobIds: knownOpenJobIdsRef.current,
					knownAssignedJobIds: knownAssignedJobIdsRef.current,
					knownConversationActivity: knownConvActivityRef.current
				});
				if (events.length === 0) return;
				for (const ev of events) if (ev.kind === "new_job_match" || ev.kind === "direct_job_request") knownOpenJobIdsRef.current.add(ev.jobId);
				else if (ev.kind === "bid_accepted") knownAssignedJobIdsRef.current.add(ev.jobId);
				else if (ev.kind === "inbox_offer") {
					const matchedConv = latestConversationsRef.current.find((c) => c.id === ev.conversationId);
					if (matchedConv) {
						const ms = readTimestampMs(matchedConv.lastMessageAt) || readTimestampMs(matchedConv.updatedAt);
						if (ms > 0) knownConvActivityRef.current.set(matchedConv.id, ms);
					}
				}
				const newest = events[0];
				setLiveWorkerPushBanner(newest);
				setLiveToastQueue((prev) => enqueueLiveToastItems(prev, events));
				for (const ev of events) {
					fsService.createWorkerNotification({
						uid: activeUid,
						id: ev.id,
						kind: ev.kind,
						title: ev.title,
						body: ev.body,
						jobId: ev.jobId,
						conversationId: ev.conversationId
					}).catch((err) => console.warn("Worker notification save warning:", err));
					fcmService.dispatchPushNotification({
						id: ev.id,
						kind: ev.kind,
						title: ev.title,
						body: ev.body,
						jobId: ev.jobId,
						conversationId: ev.conversationId
					});
				}
			};
			workerProcessEventsRef.current = processEvents;
			unsubs.push(fsService.subscribeOpenJobs((jobs) => {
				latestOpenJobsRef.current = jobs;
				setWorkerOpenJobs(jobs);
				if (!openBaselineReadyRef.current) {
					knownOpenJobIdsRef.current = new Set(jobs.map((j) => j.id));
					openBaselineReadyRef.current = true;
					return;
				}
				processEvents();
			}, (err) => console.warn("Worker open-job trigger listener:", err.message)));
			unsubs.push(fsService.subscribeAssignedWorkerJobs(activeUid, (jobs) => {
				latestAssignedJobsRef.current = jobs;
				setWorkerAssignedJobs(jobs);
				if (!assignedBaselineReadyRef.current) {
					knownAssignedJobIdsRef.current = new Set(jobs.map((j) => j.id));
					assignedBaselineReadyRef.current = true;
					return;
				}
				processEvents();
			}, (err) => console.warn("Worker assigned-job trigger listener:", err.message)));
		});
		return () => {
			disposed = true;
			workerProcessEventsRef.current = null;
			unsubs.forEach((u) => u());
		};
	}, [
		authReady,
		user,
		workerProfile
	]);
	useEffect(() => {
		latestConversationsRef.current = customerConvs;
		if (!authReady || !user || !user.emailVerified || !workerProfile) return;
		if (!convBaselineReadyRef.current) {
			const map = /* @__PURE__ */ new Map();
			for (const c of customerConvs) {
				const ms = readTimestampMs(c.lastMessageAt) || readTimestampMs(c.updatedAt);
				map.set(c.id, ms);
			}
			knownConvActivityRef.current = map;
			convBaselineReadyRef.current = true;
			return;
		}
		workerProcessEventsRef.current?.();
	}, [
		customerConvs,
		authReady,
		user,
		workerProfile
	]);
	const openJobIdsKey = useMemo(() => customerJobs.filter((j) => j.status === "open").map((j) => j.id).sort().join(","), [customerJobs]);
	useEffect(() => {
		if (!authReady || !user || !openJobIdsKey) {
			setOffersByJobId({});
			return;
		}
		const openIds = openJobIdsKey.split(",").filter(Boolean);
		let disposed = false;
		const unsubs = [];
		import("./firestoreService-Bi8PbcV-.js").then(({ subscribeJobOffersForCustomer }) => {
			if (disposed) return;
			for (const jobId of openIds) unsubs.push(subscribeJobOffersForCustomer(jobId, user.uid, (offers) => {
				setOffersByJobId((prev) => ({
					...prev,
					[jobId]: offers
				}));
			}, (err) => console.warn(`Offer listener for job ${jobId}:`, err.message)));
		});
		return () => {
			disposed = true;
			unsubs.forEach((u) => u());
		};
	}, [
		authReady,
		user,
		openJobIdsKey
	]);
	const bidNotifications = useMemo(() => {
		if (!user) return EMPTY_BID_NOTIFICATIONS;
		return computePendingBidNotifications(customerJobs, offersByJobId, seenBidKeys);
	}, [
		user,
		customerJobs,
		offersByJobId,
		seenBidKeys
	]);
	const markBidNotificationsRead = useCallback((jobId) => {
		if (!user) return;
		const keysToMark = jobId ? bidNotifications.unseenKeys.filter((k) => k.startsWith(`${jobId}__`)) : bidNotifications.allPendingKeys;
		if (keysToMark.length === 0) return;
		setSeenBidKeys((prev) => {
			const merged = Array.from(/* @__PURE__ */ new Set([...prev, ...keysToMark]));
			saveSeenBidKeys(user.uid, merged);
			return merged;
		});
	}, [user, bidNotifications]);
	const customerNotifications = useMemo(() => workerNotifications.filter((n) => n.kind === "worker_accepted_task" || n.kind === "worker_offer_received" || n.kind === "worker_started_task" || n.kind === "inbox_offer"), [workerNotifications]);
	const unreadWorkerNotificationCount = useMemo(() => workerNotifications.filter((n) => !n.read).length, [workerNotifications]);
	const unreadCustomerNotificationCount = useMemo(() => customerNotifications.filter((n) => !n.read).length, [customerNotifications]);
	const dismissLiveToast = useCallback((toastId) => {
		setLiveToastQueue((prev) => dismissLiveToastItem(prev, toastId));
		setLiveWorkerPushBanner((prev) => prev?.id === toastId ? null : prev);
	}, []);
	const clearLiveToasts = useCallback(() => {
		setLiveToastQueue([]);
		setLiveWorkerPushBanner(null);
	}, []);
	const dismissLiveWorkerPushBanner = useCallback(() => {
		setLiveWorkerPushBanner((prev) => {
			if (prev?.id) setLiveToastQueue((queue) => dismissLiveToastItem(queue, prev.id));
			return null;
		});
	}, []);
	const enableWorkerPushAlerts = useCallback(async () => {
		if (!user) return {
			ok: false,
			message: "Sign in first to enable real-time push alerts."
		};
		if (!user.emailVerified) return {
			ok: false,
			message: "Verify your email address first so we can save your FCM registration in Firestore."
		};
		const [{ requestPushAccess }, { saveWorkerFcmRegistration }] = await Promise.all([import("./fcmService-DTkAGsXO.js"), import("./firestoreService-Bi8PbcV-.js")]);
		const result = await requestPushAccess();
		setPushPermission(result.permission);
		try {
			await saveWorkerFcmRegistration({
				uid: user.uid,
				token: result.token,
				permission: result.permission,
				pushEnabled: result.pushEnabled,
				subscribedTrades: workerProfile?.trades || ["plumber"],
				roleMode: userAccount?.accountType || (workerProfile ? "both" : "customer"),
				subscribedCity: workerProfile?.city || "",
				subscribedArea: workerProfile?.area || userAccount?.defaultArea || "",
				userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "web"
			});
		} catch (err) {
			return {
				ok: false,
				message: err instanceof Error ? err.message : "Unable to save FCM registration."
			};
		}
		return {
			ok: result.pushEnabled,
			message: result.statusNote
		};
	}, [
		user,
		workerProfile,
		userAccount
	]);
	const sendTestWorkerPush = useCallback(async () => {
		if (!user || !user.emailVerified) return {
			ok: false,
			message: "Sign in with a verified account first."
		};
		const [{ createWorkerNotification }, { dispatchPushNotification }] = await Promise.all([import("./firestoreService-Bi8PbcV-.js"), import("./fcmService-DTkAGsXO.js")]);
		const testEvent = {
			id: `notif_test_${Date.now()}`,
			kind: "new_job_match",
			title: "Test Area Job Offer · Rs. 2,500",
			body: `Real-time Firestore -> FCM notification pipeline is active for offers in ${workerProfile?.area ? `${workerProfile.area}, ${workerProfile.city}` : "your registered area"}.`,
			jobId: "",
			conversationId: ""
		};
		await createWorkerNotification({
			uid: user.uid,
			id: testEvent.id,
			kind: testEvent.kind,
			title: testEvent.title,
			body: testEvent.body
		});
		setLiveWorkerPushBanner(testEvent);
		setLiveToastQueue((prev) => enqueueLiveToastItems(prev, [testEvent]));
		return {
			ok: true,
			message: await dispatchPushNotification(testEvent) ? "Push notification delivered via Service Worker and saved to Firestore alerts." : "Alert saved in Firestore & live banner (grant browser Notification permission for OS tray push)."
		};
	}, [user, workerProfile]);
	const sendTestCustomerPush = useCallback(async () => {
		if (!user || !user.emailVerified) return {
			ok: false,
			message: "Sign in with a verified account first."
		};
		const [{ createWorkerNotification }, { dispatchPushNotification }] = await Promise.all([import("./firestoreService-Bi8PbcV-.js"), import("./fcmService-DTkAGsXO.js")]);
		const testEvent = {
			id: `notif_cust_test_${Date.now()}`,
			kind: "worker_accepted_task",
			title: "Test Alert · Worker Accepted Your Task",
			body: "Real-time FCM task acceptance & offer alerts are active on your customer account.",
			jobId: "",
			conversationId: ""
		};
		await createWorkerNotification({
			uid: user.uid,
			id: testEvent.id,
			kind: testEvent.kind,
			title: testEvent.title,
			body: testEvent.body
		});
		setLiveWorkerPushBanner(testEvent);
		setLiveToastQueue((prev) => enqueueLiveToastItems(prev, [testEvent]));
		return {
			ok: true,
			message: await dispatchPushNotification(testEvent) ? "Customer push notification delivered via Service Worker and saved to Firestore alerts." : "Customer alert saved in Firestore & live banner (grant browser Notification permission for OS tray push)."
		};
	}, [user]);
	const markWorkerAlertRead = useCallback(async (notificationId) => {
		if (!user) return;
		const { markWorkerNotificationRead } = await import("./firestoreService-Bi8PbcV-.js");
		await markWorkerNotificationRead(user.uid, notificationId);
	}, [user]);
	const markAllWorkerAlertsRead = useCallback(async () => {
		if (!user) return;
		const unreadIds = workerNotifications.filter((n) => !n.read).map((n) => n.id);
		if (unreadIds.length === 0) return;
		const { markAllWorkerNotificationsRead } = await import("./firestoreService-Bi8PbcV-.js");
		await markAllWorkerNotificationsRead(user.uid, unreadIds);
	}, [user, workerNotifications]);
	const markAllCustomerAlertsRead = useCallback(async () => {
		if (!user) return;
		const unreadIds = customerNotifications.filter((n) => !n.read).map((n) => n.id);
		if (unreadIds.length === 0) return;
		const { markAllWorkerNotificationsRead } = await import("./firestoreService-Bi8PbcV-.js");
		await markAllWorkerNotificationsRead(user.uid, unreadIds);
	}, [user, customerNotifications]);
	const claimReferralCode = useCallback(async (code) => {
		if (!user || !user.emailVerified) throw new Error("Verify your email address first to claim a referral bonus.");
		const { claimReferralReward } = await import("./firestoreService-Bi8PbcV-.js");
		const res = await claimReferralReward({
			uid: user.uid,
			displayName: userAccount?.displayName || user.displayName || "Kaam Member",
			alreadyReferredBy: userAccount?.referredByCode,
			currentCreditPkr: userAccount?.referralCreditPkr,
			code
		});
		clearPendingReferralCode();
		return res;
	}, [user, userAccount]);
	const toggleFavoriteWorkerById = useCallback(async (workerId) => {
		if (!user || !user.emailVerified) throw new Error("Sign in with a verified account to save favorite workers.");
		const { toggleFavoriteWorker } = await import("./firestoreService-Bi8PbcV-.js");
		return toggleFavoriteWorker({
			uid: user.uid,
			currentFavoriteIds: userAccount?.favoriteWorkerIds || [],
			workerId
		});
	}, [user, userAccount]);
	const saveTrustedContacts = useCallback(async (contacts) => {
		if (!user || !user.emailVerified) throw new Error("Verify your email first to save trusted contacts.");
		const { saveUserTrustedContacts } = await import("./firestoreService-Bi8PbcV-.js");
		const saved = await saveUserTrustedContacts(user.uid, contacts);
		setUserAccount((prev) => prev ? {
			...prev,
			trustedContacts: saved
		} : prev);
		return saved;
	}, [user]);
	const saveSavedPlaces = useCallback(async (places) => {
		if (!user || !user.emailVerified) throw new Error("Verify your email first to save places.");
		const { saveUserSavedPlaces } = await import("./firestoreService-Bi8PbcV-.js");
		const saved = await saveUserSavedPlaces(user.uid, places);
		setUserAccount((prev) => prev ? {
			...prev,
			savedPlaces: saved
		} : prev);
		return saved;
	}, [user]);
	const loginWithGoogle = async (defaults) => {
		if (defaults?.referralCode) savePendingReferralCode(defaults.referralCode);
		const [{ signInWithPopup }, { auth, googleProvider }] = await Promise.all([import("firebase/auth"), import("./firebaseAuth-CI3iREhj.js").then((n) => n.r)]);
		const signedUser = (await signInWithPopup(auth, googleProvider)).user;
		if (signedUser.email && signedUser.emailVerified) {
			const { ensureUserAccount, claimReferralReward } = await import("./firestoreService-Bi8PbcV-.js");
			const ensured = await ensureUserAccount({
				uid: signedUser.uid,
				displayName: defaults?.displayName?.trim() || signedUser.displayName || "Kaam Member",
				email: signedUser.email,
				accountType: defaults?.accountType,
				defaultArea: defaults?.defaultArea,
				phone: defaults?.phone,
				address: defaults?.address,
				cnicFrontDataUrl: defaults?.cnicFrontDataUrl,
				cnicBackDataUrl: defaults?.cnicBackDataUrl
			});
			const pendingRef = loadPendingReferralCode();
			if (pendingRef && !ensured.referredByCode) try {
				await claimReferralReward({
					uid: signedUser.uid,
					displayName: ensured.displayName || signedUser.displayName || "Kaam Member",
					alreadyReferredBy: ensured.referredByCode,
					currentCreditPkr: ensured.referralCreditPkr,
					code: pendingRef
				});
				clearPendingReferralCode();
			} catch {}
		}
	};
	const loginWithEmail = async (email, password) => {
		const [{ signInWithEmailAndPassword }, { auth }] = await Promise.all([import("firebase/auth"), import("./firebaseAuth-CI3iREhj.js").then((n) => n.r)]);
		await signInWithEmailAndPassword(auth, email.trim(), password);
	};
	const signupWithEmail = async (params) => {
		if (params.referralCode) savePendingReferralCode(params.referralCode);
		const [{ createUserWithEmailAndPassword, updateProfile, sendEmailVerification }, { auth }] = await Promise.all([import("firebase/auth"), import("./firebaseAuth-CI3iREhj.js").then((n) => n.r)]);
		const credential = await createUserWithEmailAndPassword(auth, params.email.trim(), params.password);
		await updateProfile(credential.user, { displayName: params.displayName.trim() });
		savePendingSignup(credential.user.uid, {
			displayName: params.displayName.trim(),
			accountType: params.accountType,
			defaultArea: params.defaultArea,
			phone: params.phone,
			address: params.address,
			cnicFrontDataUrl: params.cnicFrontDataUrl,
			cnicBackDataUrl: params.cnicBackDataUrl
		});
		await sendEmailVerification(credential.user);
		if (credential.user.emailVerified && credential.user.email) {
			const { ensureUserAccount } = await import("./firestoreService-Bi8PbcV-.js");
			await ensureUserAccount({
				uid: credential.user.uid,
				displayName: params.displayName,
				email: credential.user.email,
				accountType: params.accountType,
				defaultArea: params.defaultArea,
				phone: params.phone,
				address: params.address,
				cnicFrontDataUrl: params.cnicFrontDataUrl,
				cnicBackDataUrl: params.cnicBackDataUrl
			});
			clearPendingSignup(credential.user.uid);
		}
	};
	const resendVerificationEmail = async () => {
		const [{ sendEmailVerification }, { auth }] = await Promise.all([import("firebase/auth"), import("./firebaseAuth-CI3iREhj.js").then((n) => n.r)]);
		if (auth.currentUser) await sendEmailVerification(auth.currentUser);
	};
	const [, setRefreshTick] = useState(0);
	const refreshAuthUser = async () => {
		const [{ reload }, { auth }] = await Promise.all([import("firebase/auth"), import("./firebaseAuth-CI3iREhj.js").then((n) => n.r)]);
		if (auth.currentUser) {
			await reload(auth.currentUser);
			setUser(auth.currentUser);
			setRefreshTick((t) => t + 1);
			await syncVerifiedUserAccount(auth.currentUser);
		}
	};
	const logout = async () => {
		const [{ signOut }, { auth }] = await Promise.all([import("firebase/auth"), import("./firebaseAuth-CI3iREhj.js").then((n) => n.r)]);
		await signOut(auth);
	};
	const isStaff = useMemo(() => isVerifiedStaffMember({
		email: user?.email,
		emailVerified: user?.emailVerified,
		staffRecord
	}), [user, staffRecord]);
	return /* @__PURE__ */ jsxDEV(AuthContext.Provider, {
		value: {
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
			logout
		},
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 1369,
		columnNumber: 5
	}, this);
}
function useAuth() {
	const ctx = useContext(AuthContext);
	if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
	return ctx;
}
export { useAuth as i, loadPendingReferralCode as n, savePendingReferralCode as r, AuthProvider as t };
