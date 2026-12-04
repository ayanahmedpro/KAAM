import { C as Search, D as MessageSquare, I as CircleCheck, O as MapPin, P as Clock, S as Send, V as BellRing, W as ArrowRight, d as useLanguage, g as UserCheck, z as Briefcase } from "../entry-server.js";
import { d as Mic, g as Bell, m as Camera, o as InboxMessageBubble, s as ChatMediaToolbar } from "./AcceptedJobChatPanel-DcBta3v5.js";
import { t as createLucideIcon } from "./createLucideIcon-EzTpDrp8.js";
import { t as CircleX } from "./circle-x-C-4x5nMe.js";
import { i as useAuth } from "./AuthContext-Dvs2Bg5l.js";
import { Et as generateSampleVoiceNoteDataUrl, Mt as getConversationJobPartnersForWorker, P as canAcceptInboxCustomOffer, Rt as getMatchingJobsForConversation, T as buildHeroJobNotificationItems, Xn as SERVICE_BY_ID, Yn as POPULAR_CITIES, Zn as SERVICE_CATALOG, _t as formatCurrencyRs, mt as formatChatTimestamp, vn as resolveNotificationJobDetails, vt as formatJobScheduleSummary } from "./kaamLogic-CZR4QLYr.js";
import { acceptInboxCustomOfferAndStartJob, declineInboxCustomOffer, getOrCreateConversation, sendInboxArrivalUpdate, sendInboxCustomOffer, sendInboxPhotoMessage, sendInboxTextMessage, sendInboxVoiceMessage, subscribeConversationMessages, updateInboxVoiceTranscript } from "./firestoreService-Bi8PbcV-.js";
import { n as transcribeVoiceNoteAudio } from "./apiClient-BQAFSXmA.js";
import { useEffect, useMemo, useRef, useState } from "react";
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FileText = createLucideIcon("file-text", [
	["path", {
		d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
		key: "1rqfz7"
	}],
	["path", {
		d: "M14 2v4a2 2 0 0 0 2 2h4",
		key: "tnqrlb"
	}],
	["path", {
		d: "M10 9H8",
		key: "b1mrlr"
	}],
	["path", {
		d: "M16 13H8",
		key: "t4e002"
	}],
	["path", {
		d: "M16 17H8",
		key: "z1uh3a"
	}]
]);
// src/components/InboxPanel.tsx
var _jsxFileName = "/app/applet/src/components/InboxPanel.tsx";
function formatAlertRelativeTime(timestampMs) {
	if (!timestampMs || timestampMs <= 0) return "Recent";
	const diffSec = Math.max(0, Math.round((Date.now() - timestampMs) / 1e3));
	if (diffSec < 60) return "Just now";
	if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
	if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
	return `${Math.floor(diffSec / 86400)}d ago`;
}
function InboxPanel({ currentUserId, currentUserName, userAccount, emailVerified, conversations, workers, customerJobs = [], assignedWorkerJobs = [], workerProfile = null, selectedConversationId, onSelectConversation, onJobStarted, onOpenJobFromNotification }) {
	const { t } = useLanguage();
	const { workerNotifications, workerOpenJobs, bidNotifications, fcmRegistration, pushPermission, unreadWorkerNotificationCount, unreadCustomerNotificationCount, enablePushAlerts, enableWorkerPushAlerts, sendTestWorkerPush, markWorkerAlertRead, markAllWorkerAlertsRead, markAllCustomerAlertsRead, markBidNotificationsRead } = useAuth();
	const [messages, setMessages] = useState([]);
	const [workerSearch, setWorkerSearch] = useState("");
	const [messageText, setMessageText] = useState("");
	const [sendingText, setSendingText] = useState(false);
	const [openPhotoSignal, setOpenPhotoSignal] = useState(0);
	const [notificationFilter, setNotificationFilter] = useState("all");
	const [selectedNotificationId, setSelectedNotificationId] = useState(null);
	const [pushBusy, setPushBusy] = useState(false);
	const [pushFeedback, setPushFeedback] = useState("");
	const streamEndRef = useRef(null);
	const [showOfferForm, setShowOfferForm] = useState(false);
	const [offerServiceType, setOfferServiceType] = useState("carpenter");
	const [offerCustomServiceName, setOfferCustomServiceName] = useState("");
	const [offerWorkTitle, setOfferWorkTitle] = useState("");
	const [offerWorkDetails, setOfferWorkDetails] = useState("");
	const [offerPrice, setOfferPrice] = useState(1500);
	const [offerCity, setOfferCity] = useState("Lahore");
	const [offerArea, setOfferArea] = useState(userAccount?.defaultArea || "Gulberg III");
	const [sendingOffer, setSendingOffer] = useState(false);
	const [busyOfferId, setBusyOfferId] = useState(null);
	const [startingChatWorkerId, setStartingChatWorkerId] = useState(null);
	const [inboxError, setInboxError] = useState("");
	const [voiceTranscriptionState, setVoiceTranscriptionState] = useState({ status: "idle" });
	const [acceptAddress, setAcceptAddress] = useState(userAccount?.address || "");
	const [acceptPhone, setAcceptPhone] = useState(userAccount?.phone || "");
	const lastAutoAddressRef = useRef(userAccount?.address || "");
	const lastAutoPhoneRef = useRef(userAccount?.phone || "");
	const lastAutoAreaRef = useRef(userAccount?.defaultArea || "");
	useEffect(() => {
		if (!userAccount) return;
		if (userAccount.address && userAccount.address !== lastAutoAddressRef.current) {
			lastAutoAddressRef.current = userAccount.address;
			setAcceptAddress((prev) => prev || userAccount.address || "");
		}
		if (userAccount.phone && userAccount.phone !== lastAutoPhoneRef.current) {
			lastAutoPhoneRef.current = userAccount.phone;
			setAcceptPhone((prev) => prev || userAccount.phone || "");
		}
		if (userAccount.defaultArea && userAccount.defaultArea !== lastAutoAreaRef.current) {
			lastAutoAreaRef.current = userAccount.defaultArea;
			setOfferArea((prev) => prev || userAccount.defaultArea || "");
		}
	}, [userAccount]);
	const activeConversation = conversations.find((c) => c.id === selectedConversationId) || conversations[0] || null;
	useEffect(() => {
		if (!activeConversation) {
			setMessages([]);
			return;
		}
		const partnerWorker = workers.find((w) => w.uid === activeConversation.workerId);
		if (partnerWorker) {
			setOfferServiceType(partnerWorker.primaryTrade);
			setOfferPrice(partnerWorker.baseRate);
			setOfferCity(partnerWorker.city || "Lahore");
			if (!offerArea) setOfferArea(partnerWorker.area || "Gulberg III");
		}
		const unsub = subscribeConversationMessages(activeConversation, currentUserId, setMessages, (err) => setInboxError(err.message));
		return () => unsub();
	}, [activeConversation?.id, currentUserId]);
	useEffect(() => {
		if (!activeConversation) return;
		streamEndRef.current?.scrollIntoView({
			behavior: "smooth",
			block: "end"
		});
	}, [activeConversation, messages.length]);
	const allCombinedJobs = [...customerJobs, ...assignedWorkerJobs];
	const primaryLinkedJob = getMatchingJobsForConversation(activeConversation, allCombinedJobs)[0] || null;
	const workerJobCustomers = workerProfile ? getConversationJobPartnersForWorker(currentUserId, assignedWorkerJobs) : [];
	const allNotificationItems = useMemo(() => buildHeroJobNotificationItems({
		workerNotifications,
		customerJobs,
		assignedWorkerJobs,
		openJobs: workerOpenJobs,
		pendingOffersByJobId: bidNotifications.pendingOffersByJobId,
		unseenBidKeys: bidNotifications.unseenKeys,
		maxItems: 25
	}), [
		workerNotifications,
		customerJobs,
		assignedWorkerJobs,
		workerOpenJobs,
		bidNotifications.pendingOffersByJobId,
		bidNotifications.unseenKeys
	]);
	const visibleNotificationItems = notificationFilter === "unread" ? allNotificationItems.filter((item) => item.unread) : allNotificationItems;
	const totalUnreadAlerts = unreadWorkerNotificationCount + unreadCustomerNotificationCount + bidNotifications.unseenBidCount;
	const selectedNotification = visibleNotificationItems.find((item) => item.id === selectedNotificationId) || allNotificationItems.find((item) => item.id === selectedNotificationId) || visibleNotificationItems[0] || allNotificationItems[0] || null;
	const combinedAllJobsForDetails = useMemo(() => [
		...customerJobs,
		...assignedWorkerJobs,
		...workerOpenJobs
	], [
		customerJobs,
		assignedWorkerJobs,
		workerOpenJobs
	]);
	const selectedNotificationDetails = useMemo(() => resolveNotificationJobDetails({
		notification: selectedNotification,
		fallbackJob: primaryLinkedJob,
		jobs: combinedAllJobsForDetails,
		currentUserId
	}), [
		selectedNotification,
		primaryLinkedJob,
		combinedAllJobsForDetails,
		currentUserId
	]);
	const handleMarkItemRead = (item) => {
		if (item.source === "worker_alert" && item.unread) markWorkerAlertRead(item.id);
		else if (item.source === "pending_bid" && item.jobId) markBidNotificationsRead(item.jobId);
	};
	const handleSelectNotification = (item) => {
		setSelectedNotificationId(item.id);
		handleMarkItemRead(item);
	};
	const handleOpenNotification = (item) => {
		setSelectedNotificationId(item.id);
		handleMarkItemRead(item);
		if (item.targetTab === "inbox" && item.conversationId) {
			onSelectConversation(item.conversationId);
			return;
		}
		if (onOpenJobFromNotification) onOpenJobFromNotification(item.targetTab === "worker" ? "worker" : "customer", item.jobId);
	};
	const handleMarkAllRead = async () => {
		await Promise.all([markAllWorkerAlertsRead(), markAllCustomerAlertsRead()]);
		markBidNotificationsRead();
	};
	const filteredWorkers = workers.filter((w) => w.uid !== currentUserId).filter((w) => {
		const q = workerSearch.trim().toLowerCase();
		if (!q) return true;
		const tradeName = SERVICE_BY_ID[w.primaryTrade]?.nameEn.toLowerCase() || "";
		return w.displayName.toLowerCase().includes(q) || w.workerTitle.toLowerCase().includes(q) || w.area.toLowerCase().includes(q) || w.city.toLowerCase().includes(q) || tradeName.includes(q);
	}).slice(0, 8);
	const handleStartConversation = async (worker) => {
		if (!emailVerified) {
			setInboxError("Please verify your email address before messaging workers.");
			return;
		}
		setInboxError("");
		setStartingChatWorkerId(worker.uid);
		try {
			onSelectConversation((await getOrCreateConversation({
				clientId: currentUserId,
				clientName: currentUserName,
				worker
			})).id);
		} catch (err) {
			setInboxError(err instanceof Error ? err.message : "Unable to start conversation.");
		} finally {
			setStartingChatWorkerId(null);
		}
	};
	const handleStartConversationWithCustomer = async (clientId, clientName) => {
		if (!workerProfile) return;
		if (!emailVerified) {
			setInboxError("Please verify your email address before messaging customers.");
			return;
		}
		setInboxError("");
		setStartingChatWorkerId(clientId);
		try {
			onSelectConversation((await getOrCreateConversation({
				clientId,
				clientName,
				worker: workerProfile
			})).id);
		} catch (err) {
			setInboxError(err instanceof Error ? err.message : "Unable to open customer conversation.");
		} finally {
			setStartingChatWorkerId(null);
		}
	};
	const handleSendVoice = async (voiceDataUrl, voiceDurationSec) => {
		if (!activeConversation || !voiceDataUrl) return;
		if (!emailVerified) {
			setInboxError("Please verify your email address before sending voice notes.");
			return;
		}
		setInboxError("");
		setVoiceTranscriptionState({ status: "transcribing" });
		setSendingText(true);
		try {
			const txResult = await transcribeVoiceNoteAudio(voiceDataUrl, voiceDurationSec);
			await sendInboxVoiceMessage({
				conversation: activeConversation,
				senderId: currentUserId,
				senderName: currentUserName,
				voiceDataUrl,
				voiceDurationSec,
				voiceTranscript: txResult.ok && txResult.transcript ? txResult.transcript : void 0
			});
			if (txResult.ok) setVoiceTranscriptionState({ status: "done" });
			else setVoiceTranscriptionState({
				status: "error",
				error: txResult.errorMessage || "Could not transcribe voice note automatically."
			});
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Could not send voice note.";
			setInboxError(msg);
			setVoiceTranscriptionState({
				status: "error",
				error: msg
			});
		} finally {
			setSendingText(false);
		}
	};
	const handleTranscribeVoiceMessage = async (msg) => {
		if (!activeConversation || !msg.voiceDataUrl) return;
		setInboxError("");
		const txResult = await transcribeVoiceNoteAudio(msg.voiceDataUrl, msg.voiceDurationSec);
		if (!txResult.ok || !txResult.transcript) {
			const errMsg = txResult.errorMessage || "Could not transcribe this audio clip right now.";
			setInboxError(errMsg);
			throw new Error(errMsg);
		}
		await updateInboxVoiceTranscript({
			conversationId: activeConversation.id,
			messageId: msg.id,
			voiceTranscript: txResult.transcript
		});
	};
	const handleSendPhoto = async (params) => {
		if (!activeConversation) return;
		if (!emailVerified) {
			setInboxError("Please verify your email address before sending repair photos.");
			return;
		}
		setInboxError("");
		setSendingText(true);
		try {
			await sendInboxPhotoMessage({
				conversation: activeConversation,
				senderId: currentUserId,
				senderName: currentUserName,
				photoDataUrl: params.photoDataUrl,
				photoTag: params.photoTag,
				caption: params.caption
			});
		} finally {
			setSendingText(false);
		}
	};
	const handleSendArrivalUpdate = async (params) => {
		if (!activeConversation) return;
		if (!emailVerified) {
			setInboxError("Please verify your email address before sharing arrival updates.");
			return;
		}
		setInboxError("");
		setSendingText(true);
		try {
			await sendInboxArrivalUpdate({
				conversation: activeConversation,
				senderId: currentUserId,
				senderName: currentUserName,
				status: params.status,
				timeLabel: params.timeLabel,
				etaMinutes: params.etaMinutes,
				note: params.note
			});
		} finally {
			setSendingText(false);
		}
	};
	const handleSendQuickReply = async (text) => {
		const clean = text.trim();
		if (!activeConversation || !clean) return;
		if (!emailVerified) {
			setInboxError("Please verify your email address before sending messages.");
			return;
		}
		setInboxError("");
		setSendingText(true);
		try {
			await sendInboxTextMessage({
				conversation: activeConversation,
				senderId: currentUserId,
				senderName: currentUserName,
				text: clean
			});
		} catch (err) {
			setInboxError(err instanceof Error ? err.message : "Could not send quick reply.");
		} finally {
			setSendingText(false);
		}
	};
	const handleSendText = async (e) => {
		e.preventDefault();
		if (!activeConversation || !messageText.trim()) return;
		if (!emailVerified) {
			setInboxError("Please verify your email address before sending messages.");
			return;
		}
		setInboxError("");
		setSendingText(true);
		try {
			const text = messageText;
			setMessageText("");
			await sendInboxTextMessage({
				conversation: activeConversation,
				senderId: currentUserId,
				senderName: currentUserName,
				text
			});
		} catch (err) {
			setInboxError(err instanceof Error ? err.message : "Could not send message.");
		} finally {
			setSendingText(false);
		}
	};
	const handleSendCustomOffer = async (e) => {
		e.preventDefault();
		if (!activeConversation) return;
		if (!emailVerified) {
			setInboxError("Please verify your email address before sending offers.");
			return;
		}
		if (offerWorkTitle.trim().length < 3) {
			setInboxError("Enter a clear work title (at least 3 characters).");
			return;
		}
		if (!Number.isFinite(offerPrice) || offerPrice < 100 || offerPrice > 1e6) {
			setInboxError("Offer price must be between Rs. 100 and Rs. 1,000,000.");
			return;
		}
		if (offerCity.trim().length < 2 || offerArea.trim().length < 2) {
			setInboxError("Enter both city and neighborhood area for the custom offer.");
			return;
		}
		setInboxError("");
		setSendingOffer(true);
		try {
			await sendInboxCustomOffer({
				conversation: activeConversation,
				senderId: currentUserId,
				senderName: currentUserName,
				serviceType: offerServiceType,
				customServiceName: offerServiceType === "other" ? offerCustomServiceName.trim() || offerWorkTitle.trim() : "",
				workTitle: offerWorkTitle.trim(),
				workDetails: offerWorkDetails.trim(),
				offerPrice,
				city: offerCity.trim(),
				area: offerArea.trim()
			});
			setOfferWorkTitle("");
			setOfferWorkDetails("");
			setShowOfferForm(false);
		} catch (err) {
			setInboxError(err instanceof Error ? err.message : "Unable to send custom offer.");
		} finally {
			setSendingOffer(false);
		}
	};
	const handleAcceptCustomOffer = async (msg) => {
		if (!activeConversation || !canAcceptInboxCustomOffer(msg, currentUserId)) return;
		if (!emailVerified) {
			setInboxError("Please verify your email address before accepting offers.");
			return;
		}
		setInboxError("");
		setBusyOfferId(msg.id);
		const isClient = currentUserId === activeConversation.clientId;
		try {
			onJobStarted(await acceptInboxCustomOfferAndStartJob({
				conversation: activeConversation,
				message: msg,
				actorUid: currentUserId,
				customerContact: isClient && acceptAddress.trim().length >= 2 && acceptPhone.trim().length >= 5 ? {
					address: acceptAddress.trim(),
					phone: acceptPhone.trim(),
					notes: "Confirmed from Inbox Custom Offer"
				} : void 0
			}), isClient ? "client" : "worker");
		} catch (err) {
			setInboxError(err instanceof Error ? err.message : "Could not accept offer & start work.");
		} finally {
			setBusyOfferId(null);
		}
	};
	const handleDeclineCustomOffer = async (msg) => {
		if (!activeConversation) return;
		setInboxError("");
		setBusyOfferId(msg.id);
		try {
			await declineInboxCustomOffer({
				conversationId: activeConversation.id,
				messageId: msg.id,
				senderId: currentUserId
			});
		} catch (err) {
			setInboxError(err instanceof Error ? err.message : "Could not decline offer.");
		} finally {
			setBusyOfferId(null);
		}
	};
	return /* @__PURE__ */ jsxDEV("section", {
		className: "bg-white border border-slate-200 rounded-2xl overflow-hidden",
		children: [
			/* @__PURE__ */ jsxDEV("div", {
				className: "px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3",
				children: /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ jsxDEV("h2", {
						className: "text-lg font-bold text-slate-900",
						children: t.inboxTitle
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 614,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("span", {
						className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-teal-50 border border-teal-200 text-[11px] font-semibold text-teal-800",
						children: [/* @__PURE__ */ jsxDEV(CircleCheck, {
							className: "w-3 h-3 text-teal-700 shrink-0",
							"aria-hidden": "true"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 616,
							columnNumber: 15
						}, this), "Real-Time Sync"]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 615,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 613,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("p", {
					className: "text-xs text-slate-500 mt-0.5",
					children: "Discuss job details, share repair photos, coordinate arrival times, or negotiate a Custom Offer with any customer or registered worker."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 620,
					columnNumber: 11
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 612,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 611,
				columnNumber: 7
			}, this),
			inboxError && /* @__PURE__ */ jsxDEV("div", {
				role: "alert",
				className: "mx-6 mt-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800",
				children: inboxError
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 628,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				"data-testid": "inbox-split-layout",
				className: "grid grid-cols-1 lg:grid-cols-12 min-h-[600px]",
				children: [/* @__PURE__ */ jsxDEV("div", {
					"data-testid": "inbox-messages-pane",
					className: "lg:col-span-7 xl:col-span-8 order-1 flex flex-col min-w-0",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "px-5 py-3 border-b border-slate-200 bg-white flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ jsxDEV(MessageSquare, { className: "w-4 h-4 text-teal-700 shrink-0" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 647,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("h3", {
									className: "text-sm font-bold text-slate-900",
									children: "Messages"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 648,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("span", {
									className: "text-xs font-mono-tabular text-slate-500",
									children: [
										"(",
										conversations.length,
										")"
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 649,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 646,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("span", {
							className: "text-[11px] text-slate-500",
							children: "Chats, voice notes & custom offers"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 653,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 645,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "grid grid-cols-1 md:grid-cols-12 flex-1 min-h-0",
						children: [/* @__PURE__ */ jsxDEV("aside", {
							className: "md:col-span-5 border-b md:border-b-0 md:border-r border-slate-200 bg-[#FAFAF9] flex flex-col",
							children: [
								/* @__PURE__ */ jsxDEV("div", {
									className: "p-4 border-b border-slate-200 space-y-2",
									children: [/* @__PURE__ */ jsxDEV("h4", {
										className: "text-xs font-bold text-slate-700",
										children: [
											"Active Conversations (",
											conversations.length,
											")"
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 660,
										columnNumber: 17
									}, this), conversations.length === 0 ? /* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-slate-500 py-1",
										children: "No conversations yet. Pick a customer or worker below to start chatting."
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 664,
										columnNumber: 19
									}, this) : /* @__PURE__ */ jsxDEV("div", {
										className: "space-y-1.5 max-h-60 overflow-y-auto",
										children: conversations.map((conv) => {
											const isClient = conv.clientId === currentUserId;
											const partnerName = isClient ? conv.workerName : conv.clientName;
											const roleTag = isClient ? conv.workerTitle || "Worker" : "Client";
											const isSelected = activeConversation?.id === conv.id;
											const convTimestamp = formatChatTimestamp(conv.lastMessageAt);
											return /* @__PURE__ */ jsxDEV("button", {
												type: "button",
												onClick: () => onSelectConversation(conv.id),
												className: `w-full text-left p-3 rounded-xl border transition-colors ${isSelected ? "bg-white border-teal-700 shadow-xs" : "bg-white/70 border-slate-200 hover:border-slate-300"}`,
												children: [/* @__PURE__ */ jsxDEV("div", {
													className: "flex items-center justify-between gap-2",
													children: [/* @__PURE__ */ jsxDEV("span", {
														className: "text-xs font-bold text-slate-900 truncate",
														children: partnerName
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 687,
														columnNumber: 25
													}, this), /* @__PURE__ */ jsxDEV("span", {
														className: "text-[11px] font-medium text-teal-800 shrink-0",
														children: roleTag
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 690,
														columnNumber: 25
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 686,
													columnNumber: 23
												}, this), /* @__PURE__ */ jsxDEV("div", {
													className: "flex items-center justify-between gap-2 mt-0.5",
													children: [/* @__PURE__ */ jsxDEV("p", {
														className: "text-[11px] text-slate-500 truncate",
														children: conv.lastMessageText || "Conversation opened · Send message or photo"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 695,
														columnNumber: 25
													}, this), convTimestamp && /* @__PURE__ */ jsxDEV("span", {
														className: "text-[10px] text-slate-400 shrink-0",
														children: convTimestamp
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 699,
														columnNumber: 27
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 694,
													columnNumber: 23
												}, this)]
											}, conv.id, true, {
												fileName: _jsxFileName,
												lineNumber: 676,
												columnNumber: 21
											}, this);
										})
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 668,
										columnNumber: 15
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 659,
									columnNumber: 15
								}, this),
								workerJobCustomers.length > 0 && /* @__PURE__ */ jsxDEV("div", {
									className: "p-4 border-b border-slate-200 space-y-2",
									children: [/* @__PURE__ */ jsxDEV("h3", {
										className: "text-xs font-bold uppercase tracking-wide text-amber-800",
										children: [
											"Customers from Your Jobs (",
											workerJobCustomers.length,
											")"
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 713,
										columnNumber: 15
									}, this), /* @__PURE__ */ jsxDEV("div", {
										className: "space-y-1.5 max-h-40 overflow-y-auto",
										children: workerJobCustomers.map((partner) => /* @__PURE__ */ jsxDEV("div", {
											className: "p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ jsxDEV("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ jsxDEV("p", {
													className: "text-xs font-bold text-slate-900 truncate",
													children: partner.clientName
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 723,
													columnNumber: 23
												}, this), /* @__PURE__ */ jsxDEV("p", {
													className: "text-[11px] text-slate-500 truncate",
													children: partner.latestJobTitle
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 726,
													columnNumber: 23
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 722,
												columnNumber: 21
											}, this), /* @__PURE__ */ jsxDEV("button", {
												type: "button",
												disabled: startingChatWorkerId === partner.clientId,
												onClick: () => handleStartConversationWithCustomer(partner.clientId, partner.clientName),
												className: "px-2.5 py-1.5 rounded-lg bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100 text-[11px] font-semibold whitespace-nowrap shrink-0",
												children: startingChatWorkerId === partner.clientId ? "Opening..." : "Message"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 730,
												columnNumber: 21
											}, this)]
										}, partner.clientId, true, {
											fileName: _jsxFileName,
											lineNumber: 718,
											columnNumber: 19
										}, this))
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 716,
										columnNumber: 15
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 712,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("div", {
									className: "p-4 space-y-3 flex-1",
									children: [
										/* @__PURE__ */ jsxDEV("h3", {
											className: "text-xs font-bold uppercase tracking-wide text-slate-500",
											children: "Message Any Worker Anytime"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 748,
											columnNumber: 13
										}, this),
										/* @__PURE__ */ jsxDEV("div", {
											className: "relative",
											children: [/* @__PURE__ */ jsxDEV(Search, { className: "w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 752,
												columnNumber: 15
											}, this), /* @__PURE__ */ jsxDEV("input", {
												type: "text",
												"aria-label": "Search registered workers",
												value: workerSearch,
												onChange: (e) => setWorkerSearch(e.target.value),
												placeholder: "Search worker, trade, or area...",
												className: "w-full pl-8 pr-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 753,
												columnNumber: 15
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 751,
											columnNumber: 13
										}, this),
										filteredWorkers.length === 0 ? /* @__PURE__ */ jsxDEV("p", {
											className: "text-xs text-slate-500 py-2",
											children: [
												"No other registered workers currently online matching “",
												workerSearch,
												"”."
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 764,
											columnNumber: 15
										}, this) : /* @__PURE__ */ jsxDEV("div", {
											className: "space-y-2 max-h-64 overflow-y-auto",
											children: filteredWorkers.map((worker) => /* @__PURE__ */ jsxDEV("div", {
												className: "p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ jsxDEV("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ jsxDEV("p", {
														className: "text-xs font-bold text-slate-900 truncate",
														children: worker.displayName
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 775,
														columnNumber: 23
													}, this), /* @__PURE__ */ jsxDEV("p", {
														className: "text-[11px] text-slate-500 truncate",
														children: [
															worker.workerTitle || SERVICE_BY_ID[worker.primaryTrade]?.nameEn,
															" ·",
															" ",
															worker.area
														]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 778,
														columnNumber: 23
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 774,
													columnNumber: 21
												}, this), /* @__PURE__ */ jsxDEV("button", {
													type: "button",
													disabled: startingChatWorkerId === worker.uid,
													onClick: () => handleStartConversation(worker),
													className: "px-2.5 py-1.5 rounded-lg bg-teal-50 text-teal-800 border border-teal-200 hover:bg-teal-100 text-[11px] font-semibold whitespace-nowrap shrink-0",
													children: startingChatWorkerId === worker.uid ? "Opening..." : "Chat"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 783,
													columnNumber: 21
												}, this)]
											}, worker.uid, true, {
												fileName: _jsxFileName,
												lineNumber: 770,
												columnNumber: 19
											}, this))
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 768,
											columnNumber: 15
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 747,
									columnNumber: 11
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 658,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "md:col-span-7 flex flex-col bg-white min-w-0",
							children: !activeConversation ? /* @__PURE__ */ jsxDEV("div", {
								className: "flex-1 flex flex-col items-center justify-center p-8 text-center space-y-2",
								children: [
									/* @__PURE__ */ jsxDEV(MessageSquare, { className: "w-8 h-8 text-teal-700" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 802,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-sm font-bold text-slate-900",
										children: "Select a conversation to start chatting"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 803,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-slate-600 max-w-md",
										children: "Discuss job requirements in real time, share repair photos, coordinate exact arrival windows, or negotiate a Custom Offer."
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 804,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 801,
								columnNumber: 13
							}, this) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
								/* @__PURE__ */ jsxDEV("div", {
									className: "px-5 py-3.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-[#FAFAF9]",
									children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h3", {
										className: "text-sm font-bold text-slate-900",
										children: activeConversation.clientId === currentUserId ? activeConversation.workerName : activeConversation.clientName
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 814,
										columnNumber: 19
									}, this), /* @__PURE__ */ jsxDEV("p", {
										className: "text-[11px] text-slate-600",
										children: activeConversation.clientId === currentUserId ? `${activeConversation.workerTitle || "Skilled Worker"} · Direct Inbox` : "Customer · Direct Inbox"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 819,
										columnNumber: 19
									}, this)] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 813,
										columnNumber: 17
									}, this), /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => setShowOfferForm((v) => !v),
										className: `inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${showOfferForm ? "bg-amber-600 text-white border-amber-700" : "bg-white text-teal-800 border-teal-300 hover:bg-teal-50"}`,
										children: [/* @__PURE__ */ jsxDEV(FileText, { className: "w-3.5 h-3.5" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 835,
											columnNumber: 19
										}, this), showOfferForm ? "Close Offer Form" : t.sendCustomOffer]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 826,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 812,
									columnNumber: 15
								}, this),
								primaryLinkedJob && /* @__PURE__ */ jsxDEV("div", {
									"data-testid": "inbox-linked-job-bar",
									className: "px-5 py-2.5 bg-teal-50/70 border-b border-teal-200 flex flex-wrap items-center justify-between gap-2 text-xs",
									children: [/* @__PURE__ */ jsxDEV("div", {
										className: "flex flex-wrap items-center gap-2 min-w-0",
										children: [
											/* @__PURE__ */ jsxDEV(Briefcase, { className: "w-3.5 h-3.5 text-teal-700 shrink-0" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 847,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ jsxDEV("span", {
												className: "font-bold text-teal-950 truncate",
												children: primaryLinkedJob.title
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 848,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ jsxDEV("span", {
												className: "px-2 py-0.5 rounded-md bg-white border border-teal-200 text-[10px] font-semibold uppercase text-teal-800",
												children: primaryLinkedJob.status.replace("_", " ")
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 851,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ jsxDEV("span", {
												className: "inline-flex items-center gap-1 text-[11px] text-teal-800",
												children: [/* @__PURE__ */ jsxDEV(Clock, { className: "w-3 h-3" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 855,
													columnNumber: 23
												}, this), formatJobScheduleSummary(primaryLinkedJob)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 854,
												columnNumber: 21
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 846,
										columnNumber: 19
									}, this), /* @__PURE__ */ jsxDEV("span", {
										className: "font-mono-tabular font-bold text-teal-900 shrink-0",
										children: formatCurrencyRs(primaryLinkedJob.agreedPrice > 0 ? primaryLinkedJob.agreedPrice : primaryLinkedJob.offeredPrice)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 859,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 842,
									columnNumber: 17
								}, this),
								showOfferForm && /* @__PURE__ */ jsxDEV("form", {
									onSubmit: handleSendCustomOffer,
									className: "p-5 bg-teal-50/50 border-b border-teal-200 space-y-3",
									children: [
										/* @__PURE__ */ jsxDEV("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ jsxDEV("span", {
												className: "text-xs font-bold text-teal-950",
												children: "Create Custom Work & Price Offer"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 876,
												columnNumber: 21
											}, this), /* @__PURE__ */ jsxDEV("span", {
												className: "text-[11px] text-teal-800",
												children: "Starts work as soon as both parties accept"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 879,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 875,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ jsxDEV("div", {
											className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
											children: [/* @__PURE__ */ jsxDEV("div", {
												className: "space-y-1",
												children: [/* @__PURE__ */ jsxDEV("label", {
													className: "block text-[11px] font-semibold text-slate-700",
													children: "Service Category"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 886,
													columnNumber: 23
												}, this), /* @__PURE__ */ jsxDEV("select", {
													value: offerServiceType,
													onChange: (e) => setOfferServiceType(e.target.value),
													className: "w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700",
													children: SERVICE_CATALOG.map((s) => /* @__PURE__ */ jsxDEV("option", {
														value: s.id,
														children: [
															s.nameEn,
															" (",
															s.nameUr,
															")"
														]
													}, s.id, true, {
														fileName: _jsxFileName,
														lineNumber: 895,
														columnNumber: 27
													}, this))
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 889,
													columnNumber: 23
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 885,
												columnNumber: 21
											}, this), /* @__PURE__ */ jsxDEV("div", {
												className: "space-y-1",
												children: [/* @__PURE__ */ jsxDEV("label", {
													className: "block text-[11px] font-semibold text-slate-700",
													children: "Agreed Price (Rs.)"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 903,
													columnNumber: 23
												}, this), /* @__PURE__ */ jsxDEV("input", {
													type: "number",
													min: 100,
													max: 1e6,
													value: offerPrice,
													onChange: (e) => setOfferPrice(Number(e.target.value) || 0),
													className: "w-full px-3 py-2 text-xs font-mono-tabular font-bold bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 906,
													columnNumber: 23
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 902,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 884,
											columnNumber: 19
										}, this),
										offerServiceType === "other" && /* @__PURE__ */ jsxDEV("input", {
											type: "text",
											maxLength: 80,
											value: offerCustomServiceName,
											onChange: (e) => setOfferCustomServiceName(e.target.value),
											placeholder: "Write custom service name (e.g. RO Filter Installation)",
											className: "w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 918,
											columnNumber: 21
										}, this),
										/* @__PURE__ */ jsxDEV("input", {
											type: "text",
											maxLength: 120,
											value: offerWorkTitle,
											onChange: (e) => setOfferWorkTitle(e.target.value),
											placeholder: "Work title (e.g. Fix 2 bedroom door locks & cabinet hinges)",
											className: "w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 928,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ jsxDEV("textarea", {
											rows: 2,
											maxLength: 500,
											value: offerWorkDetails,
											onChange: (e) => setOfferWorkDetails(e.target.value),
											placeholder: "Describe scope items, timing, and materials included...",
											className: "w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 937,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ jsxDEV("div", {
											className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
											children: [
												/* @__PURE__ */ jsxDEV("input", {
													list: "inbox-offer-cities",
													value: offerCity,
													onChange: (e) => setOfferCity(e.target.value),
													placeholder: "City (e.g. Lahore)",
													className: "w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 947,
													columnNumber: 21
												}, this),
												/* @__PURE__ */ jsxDEV("datalist", {
													id: "inbox-offer-cities",
													children: POPULAR_CITIES.map((c) => /* @__PURE__ */ jsxDEV("option", { value: c }, c, false, {
														fileName: _jsxFileName,
														lineNumber: 956,
														columnNumber: 25
													}, this))
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 954,
													columnNumber: 21
												}, this),
												/* @__PURE__ */ jsxDEV("input", {
													type: "text",
													maxLength: 100,
													value: offerArea,
													onChange: (e) => setOfferArea(e.target.value),
													placeholder: "Neighborhood / Area (e.g. Gulberg III)",
													className: "w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 959,
													columnNumber: 21
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 946,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ jsxDEV("div", {
											className: "flex justify-end gap-2",
											children: [/* @__PURE__ */ jsxDEV("button", {
												type: "button",
												onClick: () => setShowOfferForm(false),
												className: "px-3 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900",
												children: "Cancel"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 970,
												columnNumber: 21
											}, this), /* @__PURE__ */ jsxDEV("button", {
												type: "submit",
												disabled: sendingOffer,
												className: "inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl disabled:opacity-60",
												children: [/* @__PURE__ */ jsxDEV(Briefcase, { className: "w-3.5 h-3.5" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 982,
													columnNumber: 23
												}, this), sendingOffer ? "Sending Offer..." : t.sendCustomOffer]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 977,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 969,
											columnNumber: 19
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 871,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ jsxDEV("div", {
									className: "flex-1 p-5 space-y-3 max-h-[430px] overflow-y-auto bg-[#FAFAF9]/60",
									children: [messages.length === 0 ? /* @__PURE__ */ jsxDEV("div", {
										"data-testid": "inbox-stream-placeholders",
										className: "py-4 max-w-lg mx-auto space-y-3 text-center",
										children: [/* @__PURE__ */ jsxDEV("p", {
											className: "text-xs text-slate-600",
											children: [
												"Discuss job details, upload repair photos, send a voice note, or click “",
												t.sendCustomOffer,
												"” to propose exact work and price."
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 996,
											columnNumber: 21
										}, this), /* @__PURE__ */ jsxDEV("div", {
											className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left",
											children: [/* @__PURE__ */ jsxDEV("button", {
												type: "button",
												disabled: !emailVerified,
												onClick: () => setOpenPhotoSignal((n) => n + 1),
												className: "p-3 rounded-xl border border-dashed border-teal-300 bg-white hover:bg-teal-50/60 transition-colors flex items-start gap-2.5 disabled:opacity-50",
												children: [/* @__PURE__ */ jsxDEV(Camera, { className: "w-4 h-4 text-teal-700 shrink-0 mt-0.5" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1007,
													columnNumber: 25
												}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("span", {
													className: "block text-xs font-bold text-slate-900",
													children: "Image Attachment Placeholder"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1009,
													columnNumber: 27
												}, this), /* @__PURE__ */ jsxDEV("span", {
													className: "block text-[11px] text-slate-500 mt-0.5",
													children: "Share an issue or repair photo directly in this stream."
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1012,
													columnNumber: 27
												}, this)] }, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1008,
													columnNumber: 25
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1001,
												columnNumber: 23
											}, this), /* @__PURE__ */ jsxDEV("button", {
												type: "button",
												disabled: !emailVerified || sendingText,
												onClick: async () => {
													await handleSendVoice(generateSampleVoiceNoteDataUrl(1), 1);
												},
												className: "p-3 rounded-xl border border-dashed border-amber-300 bg-white hover:bg-amber-50/60 transition-colors flex items-start gap-2.5 disabled:opacity-50",
												children: [/* @__PURE__ */ jsxDEV(Mic, { className: "w-4 h-4 text-amber-700 shrink-0 mt-0.5" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1025,
													columnNumber: 25
												}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("span", {
													className: "block text-xs font-bold text-slate-900",
													children: "Voice Note Placeholder"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1027,
													columnNumber: 27
												}, this), /* @__PURE__ */ jsxDEV("span", {
													className: "block text-[11px] text-slate-500 mt-0.5",
													children: "Record audio below or send a quick voice clip update."
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1030,
													columnNumber: 27
												}, this)] }, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1026,
													columnNumber: 25
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1017,
												columnNumber: 23
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1e3,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 992,
										columnNumber: 19
									}, this) : messages.map((msg) => {
										const isMine = msg.senderId === currentUserId;
										if (msg.kind === "custom_offer") {
											const canAccept = canAcceptInboxCustomOffer(msg, currentUserId);
											const isClientViewer = currentUserId === msg.clientId;
											return /* @__PURE__ */ jsxDEV("div", {
												className: "mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-3",
												children: [
													/* @__PURE__ */ jsxDEV("div", {
														className: "flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-2.5",
														children: [/* @__PURE__ */ jsxDEV("div", { children: [
															/* @__PURE__ */ jsxDEV("span", {
																className: "text-[11px] font-bold uppercase tracking-wide text-teal-800",
																children: ["Custom Offer · ", SERVICE_BY_ID[msg.offerServiceType]?.nameEn]
															}, void 0, true, {
																fileName: _jsxFileName,
																lineNumber: 1051,
																columnNumber: 31
															}, this),
															/* @__PURE__ */ jsxDEV("h4", {
																className: "text-sm font-bold text-slate-900 mt-0.5",
																children: msg.offerWorkTitle
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 1054,
																columnNumber: 31
															}, this),
															/* @__PURE__ */ jsxDEV("p", {
																className: "text-[11px] text-slate-500",
																children: [
																	"Proposed by ",
																	msg.senderName,
																	" ·",
																	" ",
																	/* @__PURE__ */ jsxDEV(MapPin, { className: "w-3 h-3 inline -mt-0.5 mr-0.5" }, void 0, false, {
																		fileName: _jsxFileName,
																		lineNumber: 1059,
																		columnNumber: 33
																	}, this),
																	msg.offerArea,
																	", ",
																	msg.offerCity
																]
															}, void 0, true, {
																fileName: _jsxFileName,
																lineNumber: 1057,
																columnNumber: 31
															}, this)
														] }, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 1050,
															columnNumber: 29
														}, this), /* @__PURE__ */ jsxDEV("span", {
															className: "text-base font-extrabold font-mono-tabular text-teal-800",
															children: formatCurrencyRs(msg.offerPrice)
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1063,
															columnNumber: 29
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1049,
														columnNumber: 27
													}, this),
													msg.offerWorkDetails && /* @__PURE__ */ jsxDEV("p", {
														className: "text-xs text-slate-700 leading-relaxed",
														children: msg.offerWorkDetails
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1069,
														columnNumber: 29
													}, this),
													/* @__PURE__ */ jsxDEV("div", {
														className: "flex flex-wrap items-center gap-3 text-[11px]",
														children: [/* @__PURE__ */ jsxDEV("span", {
															className: `inline-flex items-center gap-1 font-semibold ${msg.clientAccepted ? "text-teal-700" : "text-amber-700"}`,
															children: [
																/* @__PURE__ */ jsxDEV(UserCheck, { className: "w-3.5 h-3.5" }, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 1081,
																	columnNumber: 31
																}, this),
																"Client: ",
																msg.clientAccepted ? "Accepted" : "Awaiting"
															]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 1076,
															columnNumber: 29
														}, this), /* @__PURE__ */ jsxDEV("span", {
															className: `inline-flex items-center gap-1 font-semibold ${msg.workerAccepted ? "text-teal-700" : "text-amber-700"}`,
															children: [
																/* @__PURE__ */ jsxDEV(UserCheck, { className: "w-3.5 h-3.5" }, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 1089,
																	columnNumber: 31
																}, this),
																"Worker: ",
																msg.workerAccepted ? "Accepted" : "Awaiting"
															]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 1084,
															columnNumber: 29
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1075,
														columnNumber: 27
													}, this),
													msg.offerStatus === "active" && /* @__PURE__ */ jsxDEV("div", {
														className: "p-2.5 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-between gap-2 text-xs text-teal-900 font-semibold",
														children: [/* @__PURE__ */ jsxDEV("span", {
															className: "inline-flex items-center gap-1.5",
															children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-4 h-4 text-teal-700 shrink-0" }, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 1097,
																columnNumber: 33
															}, this), "Accepted by Both · Work In Progress"]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 1096,
															columnNumber: 31
														}, this), msg.linkedJobId && /* @__PURE__ */ jsxDEV("button", {
															type: "button",
															onClick: () => onJobStarted(msg.linkedJobId, isClientViewer ? "client" : "worker"),
															className: "underline text-teal-800 hover:text-teal-950",
															children: "View Job"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1101,
															columnNumber: 33
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1095,
														columnNumber: 29
													}, this),
													msg.offerStatus === "declined" && /* @__PURE__ */ jsxDEV("div", {
														className: "p-2.5 rounded-xl bg-rose-50 border border-rose-200 flex items-center gap-1.5 text-xs font-semibold text-rose-800",
														children: [/* @__PURE__ */ jsxDEV(CircleX, { className: "w-4 h-4 shrink-0" }, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1119,
															columnNumber: 31
														}, this), "Offer Declined"]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1118,
														columnNumber: 29
													}, this),
													canAccept && /* @__PURE__ */ jsxDEV("div", {
														className: "space-y-2 pt-1 border-t border-slate-100",
														children: [isClientViewer && /* @__PURE__ */ jsxDEV("div", {
															className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
															children: [/* @__PURE__ */ jsxDEV("input", {
																type: "text",
																value: acceptAddress,
																onChange: (e) => setAcceptAddress(e.target.value),
																placeholder: "Street address to share on start (optional)",
																className: "px-2.5 py-1.5 text-[11px] bg-[#FAFAF9] border border-slate-200 rounded-lg"
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 1128,
																columnNumber: 35
															}, this), /* @__PURE__ */ jsxDEV("input", {
																type: "tel",
																value: acceptPhone,
																onChange: (e) => setAcceptPhone(e.target.value),
																placeholder: "Phone number to share on start",
																className: "px-2.5 py-1.5 text-[11px] bg-[#FAFAF9] border border-slate-200 rounded-lg"
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 1135,
																columnNumber: 35
															}, this)]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 1127,
															columnNumber: 33
														}, this), /* @__PURE__ */ jsxDEV("div", {
															className: "flex flex-wrap items-center justify-end gap-2",
															children: [/* @__PURE__ */ jsxDEV("button", {
																type: "button",
																disabled: busyOfferId === msg.id,
																onClick: () => handleDeclineCustomOffer(msg),
																className: "px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50",
																children: "Decline"
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 1145,
																columnNumber: 33
															}, this), /* @__PURE__ */ jsxDEV("button", {
																type: "button",
																disabled: busyOfferId === msg.id,
																onClick: () => handleAcceptCustomOffer(msg),
																className: "inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold",
																children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-3.5 h-3.5" }, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 1159,
																	columnNumber: 35
																}, this), busyOfferId === msg.id ? "Starting Work..." : t.acceptAndStartWork]
															}, void 0, true, {
																fileName: _jsxFileName,
																lineNumber: 1153,
																columnNumber: 33
															}, this)]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 1144,
															columnNumber: 31
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1125,
														columnNumber: 29
													}, this)
												]
											}, msg.id, true, {
												fileName: _jsxFileName,
												lineNumber: 1045,
												columnNumber: 25
											}, this);
										}
										return /* @__PURE__ */ jsxDEV(InboxMessageBubble, {
											message: msg,
											isMine,
											onTranscribeVoice: handleTranscribeVoiceMessage
										}, msg.id, false, {
											fileName: _jsxFileName,
											lineNumber: 1172,
											columnNumber: 23
										}, this);
									}), /* @__PURE__ */ jsxDEV("div", { ref: streamEndRef }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1181,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 990,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("div", {
									className: "p-4 border-t border-slate-200 bg-white space-y-2.5",
									children: [/* @__PURE__ */ jsxDEV("form", {
										onSubmit: handleSendText,
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ jsxDEV("input", {
											type: "text",
											maxLength: 800,
											"aria-label": "Write a direct message",
											value: messageText,
											onChange: (e) => setMessageText(e.target.value),
											placeholder: "Write a message about repair details, arrival time, or tools...",
											className: "flex-1 px-3.5 py-2.5 text-xs bg-[#FAFAF9] border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1187,
											columnNumber: 19
										}, this), /* @__PURE__ */ jsxDEV("button", {
											type: "submit",
											disabled: sendingText || !messageText.trim(),
											className: "inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-50 whitespace-nowrap",
											children: [/* @__PURE__ */ jsxDEV(Send, { className: "w-3.5 h-3.5" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1201,
												columnNumber: 21
											}, this), "Send"]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1196,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1186,
										columnNumber: 17
									}, this), /* @__PURE__ */ jsxDEV(ChatMediaToolbar, {
										role: activeConversation.clientId === currentUserId ? "customer" : "worker",
										disabled: !emailVerified,
										sending: sendingText,
										openPhotoDrawerSignal: openPhotoSignal,
										voiceTranscriptionState,
										onSelectQuickPrompt: (txt) => setMessageText(txt),
										onSendQuickReply: handleSendQuickReply,
										onSendVoiceNote: handleSendVoice,
										onSendPhoto: handleSendPhoto,
										onSendArrivalUpdate: handleSendArrivalUpdate,
										onError: setInboxError
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1205,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1185,
									columnNumber: 15
								}, this)
							] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 810,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 799,
							columnNumber: 9
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 656,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 641,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("aside", {
					"data-testid": "inbox-notifications-pane",
					"aria-label": "Notifications and details panel",
					className: "lg:col-span-5 xl:col-span-4 order-2 border-t lg:border-t-0 lg:border-l border-slate-200 bg-[#FAFAF9] flex flex-col min-w-0",
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "px-4 py-3 border-b border-slate-200 bg-white flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "flex items-center gap-2 min-w-0",
								children: [
									/* @__PURE__ */ jsxDEV(Bell, { className: "w-4 h-4 text-teal-700 shrink-0" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1233,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("h3", {
										className: "text-sm font-bold text-slate-900",
										children: "Notifications & Details"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1234,
										columnNumber: 15
									}, this),
									totalUnreadAlerts > 0 && /* @__PURE__ */ jsxDEV("span", {
										className: "font-mono-tabular text-xs font-bold text-amber-700",
										children: [
											"· ",
											totalUnreadAlerts,
											" new"
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1236,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1232,
								columnNumber: 13
							}, this), totalUnreadAlerts > 0 && /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => void handleMarkAllRead(),
								className: "text-xs font-semibold text-teal-700 hover:underline whitespace-nowrap shrink-0",
								children: "Mark all read"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1242,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1231,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "p-4 border-b border-slate-200 space-y-2.5 bg-white/60",
							children: [
								/* @__PURE__ */ jsxDEV("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ jsxDEV("div", {
										role: "tablist",
										"aria-label": "Notification filter",
										className: "inline-flex p-0.5 bg-slate-100 rounded-lg gap-0.5",
										children: [/* @__PURE__ */ jsxDEV("button", {
											type: "button",
											role: "tab",
											"aria-selected": notificationFilter === "all",
											onClick: () => setNotificationFilter("all"),
											className: `px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${notificationFilter === "all" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
											children: [
												"All (",
												allNotificationItems.length,
												")"
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1259,
											columnNumber: 17
										}, this), /* @__PURE__ */ jsxDEV("button", {
											type: "button",
											role: "tab",
											"aria-selected": notificationFilter === "unread",
											onClick: () => setNotificationFilter("unread"),
											className: `px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${notificationFilter === "unread" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
											children: [
												"Unread (",
												allNotificationItems.filter((i) => i.unread).length,
												")"
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1272,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1254,
										columnNumber: 15
									}, this), /* @__PURE__ */ jsxDEV("span", {
										className: "text-[11px] font-medium text-slate-600",
										children: fcmRegistration?.pushEnabled && pushPermission === "granted" ? "Push active" : pushPermission === "denied" ? "Push blocked" : "Push off"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1287,
										columnNumber: 15
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1253,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ jsxDEV("button", {
										type: "button",
										disabled: pushBusy,
										onClick: async () => {
											setPushBusy(true);
											try {
												const res = workerProfile ? await enableWorkerPushAlerts() : await enablePushAlerts();
												setPushFeedback(res.message);
											} finally {
												setPushBusy(false);
											}
										},
										className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap disabled:opacity-60",
										children: [/* @__PURE__ */ jsxDEV(BellRing, { className: "w-3.5 h-3.5" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1313,
											columnNumber: 17
										}, this), pushBusy ? "Enabling..." : fcmRegistration?.pushEnabled && pushPermission === "granted" ? "Refresh Push" : "Enable Push Alerts"]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1297,
										columnNumber: 15
									}, this), /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										disabled: pushBusy,
										onClick: async () => {
											setPushBusy(true);
											try {
												const res = await sendTestWorkerPush();
												setPushFeedback(res.message);
											} finally {
												setPushBusy(false);
											}
										},
										className: "px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-700 text-slate-700 text-xs font-semibold whitespace-nowrap disabled:opacity-60",
										children: "Test Alert"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1320,
										columnNumber: 15
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1296,
									columnNumber: 13
								}, this),
								pushFeedback && /* @__PURE__ */ jsxDEV("p", {
									className: "text-[11px] text-teal-900 bg-teal-50 border border-teal-200 rounded-lg px-2.5 py-1.5",
									children: pushFeedback
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1339,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1252,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							"data-testid": "inbox-details-panel",
							className: "p-4 border-b border-slate-200 bg-white space-y-2.5",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ jsxDEV("span", {
									className: "text-[11px] font-bold uppercase tracking-wider text-teal-800",
									children: selectedNotification ? "Selected Notification Details" : "Active Task Details"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1351,
									columnNumber: 15
								}, this), selectedNotification && /* @__PURE__ */ jsxDEV("span", {
									className: "text-[11px] font-mono-tabular text-slate-500",
									children: formatAlertRelativeTime(selectedNotification.timestampMs)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1355,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1350,
								columnNumber: 13
							}, this), selectedNotification || selectedNotificationDetails ? /* @__PURE__ */ jsxDEV("div", {
								className: "space-y-2.5",
								children: [
									selectedNotification && /* @__PURE__ */ jsxDEV("div", {
										className: "space-y-1",
										children: [
											/* @__PURE__ */ jsxDEV("div", {
												className: "flex flex-wrap items-center gap-1.5 text-[11px]",
												children: [/* @__PURE__ */ jsxDEV("span", {
													className: "px-2 py-0.5 rounded-md bg-teal-50 border border-teal-200 font-semibold text-teal-800",
													children: selectedNotification.badgeLabel
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1366,
													columnNumber: 23
												}, this), selectedNotification.unread && /* @__PURE__ */ jsxDEV("span", {
													className: "px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200 font-semibold text-amber-800",
													children: "Unread"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1370,
													columnNumber: 25
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1365,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ jsxDEV("h4", {
												className: "text-xs font-bold text-slate-900 leading-snug",
												children: selectedNotification.title
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1375,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ jsxDEV("p", {
												className: "text-[11px] text-slate-600 leading-relaxed",
												children: selectedNotification.body
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1378,
												columnNumber: 21
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1364,
										columnNumber: 19
									}, this),
									selectedNotificationDetails && /* @__PURE__ */ jsxDEV("div", {
										className: "p-3 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-2 text-[11px]",
										children: [
											/* @__PURE__ */ jsxDEV("div", {
												className: "flex items-start justify-between gap-2",
												children: [/* @__PURE__ */ jsxDEV("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ jsxDEV("span", {
														className: "block font-bold text-slate-900 truncate",
														children: selectedNotificationDetails.job.title
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1388,
														columnNumber: 25
													}, this), /* @__PURE__ */ jsxDEV("span", {
														className: "text-slate-600",
														children: [
															selectedNotificationDetails.serviceLabel,
															" ·",
															" ",
															selectedNotificationDetails.statusLabel
														]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1391,
														columnNumber: 25
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1387,
													columnNumber: 23
												}, this), /* @__PURE__ */ jsxDEV("span", {
													className: "font-mono-tabular font-bold text-teal-800 shrink-0",
													children: selectedNotificationDetails.priceLabel
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1396,
													columnNumber: 23
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1386,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ jsxDEV("div", {
												className: "space-y-1 text-slate-600",
												children: [
													/* @__PURE__ */ jsxDEV("p", {
														className: "flex items-center gap-1",
														children: [/* @__PURE__ */ jsxDEV(MapPin, { className: "w-3 h-3 text-teal-700 shrink-0" }, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1403,
															columnNumber: 25
														}, this), /* @__PURE__ */ jsxDEV("span", {
															className: "truncate",
															children: selectedNotificationDetails.locationLabel
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1404,
															columnNumber: 25
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1402,
														columnNumber: 23
													}, this),
													/* @__PURE__ */ jsxDEV("p", {
														className: "flex items-center gap-1",
														children: [/* @__PURE__ */ jsxDEV(Clock, { className: "w-3 h-3 text-teal-700 shrink-0" }, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1407,
															columnNumber: 25
														}, this), /* @__PURE__ */ jsxDEV("span", {
															className: "truncate",
															children: selectedNotificationDetails.scheduleLabel
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1408,
															columnNumber: 25
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1406,
														columnNumber: 23
													}, this),
													/* @__PURE__ */ jsxDEV("p", {
														className: "flex items-center gap-1",
														children: [/* @__PURE__ */ jsxDEV(UserCheck, { className: "w-3 h-3 text-teal-700 shrink-0" }, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1411,
															columnNumber: 25
														}, this), /* @__PURE__ */ jsxDEV("span", {
															className: "truncate",
															children: selectedNotificationDetails.counterpartLabel
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1412,
															columnNumber: 25
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1410,
														columnNumber: 23
													}, this)
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1401,
												columnNumber: 21
											}, this),
											selectedNotificationDetails.checklistLabels.length > 0 && /* @__PURE__ */ jsxDEV("div", {
												className: "flex flex-wrap gap-1 pt-0.5",
												children: [selectedNotificationDetails.checklistLabels.slice(0, 4).map((label) => /* @__PURE__ */ jsxDEV("span", {
													className: "px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] font-medium text-slate-700",
													children: label
												}, label, false, {
													fileName: _jsxFileName,
													lineNumber: 1421,
													columnNumber: 27
												}, this)), selectedNotificationDetails.checklistLabels.length > 4 && /* @__PURE__ */ jsxDEV("span", {
													className: "px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] font-medium text-slate-500",
													children: [
														"+",
														selectedNotificationDetails.checklistLabels.length - 4,
														" more"
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1429,
													columnNumber: 27
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1419,
												columnNumber: 23
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1385,
										columnNumber: 19
									}, this),
									selectedNotification && /* @__PURE__ */ jsxDEV("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [/* @__PURE__ */ jsxDEV("button", {
											type: "button",
											onClick: () => handleOpenNotification(selectedNotification),
											className: "inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-[11px] font-semibold whitespace-nowrap",
											children: [/* @__PURE__ */ jsxDEV("span", { children: selectedNotification.targetTab === "inbox" && selectedNotification.conversationId ? "Open Chat" : selectedNotification.targetTab === "worker" ? "Open in Worker Mode" : "Open in Post Task" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1445,
												columnNumber: 23
											}, this), /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-3 h-3" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1453,
												columnNumber: 23
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1440,
											columnNumber: 21
										}, this), selectedNotification.unread && /* @__PURE__ */ jsxDEV("button", {
											type: "button",
											onClick: () => handleMarkItemRead(selectedNotification),
											className: "px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-[11px] font-semibold text-slate-700 hover:border-teal-700",
											children: "Mark read"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1456,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1439,
										columnNumber: 19
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1362,
								columnNumber: 15
							}, this) : /* @__PURE__ */ jsxDEV("p", {
								className: "text-[11px] text-slate-500 leading-relaxed",
								children: "Select any notification below or open a linked job conversation to inspect pricing, neighborhood, schedule, and task checklist details here."
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1468,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1346,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "flex-1 p-4 space-y-2.5 max-h-[380px] overflow-y-auto",
							children: visibleNotificationItems.length === 0 ? /* @__PURE__ */ jsxDEV("div", {
								className: "py-8 px-4 text-center space-y-2 bg-white border border-slate-200 rounded-xl",
								children: [
									/* @__PURE__ */ jsxDEV(Bell, { className: "w-6 h-6 text-slate-400 mx-auto" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1478,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-xs font-semibold text-slate-800",
										children: notificationFilter === "unread" ? "No unread notifications" : "No job or bid notifications yet"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1479,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-[11px] text-slate-500 leading-relaxed",
										children: "New worker bids, accepted jobs, custom offers, and direct requests appear here in real time."
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1484,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1477,
								columnNumber: 15
							}, this) : visibleNotificationItems.map((item) => {
								const isSelected = selectedNotification?.id === item.id;
								return /* @__PURE__ */ jsxDEV("article", {
									className: `p-3 rounded-xl border transition-colors space-y-1.5 ${isSelected ? "bg-teal-50/70 border-teal-700" : item.unread ? "bg-amber-50/70 border-amber-300" : "bg-white border-slate-200 hover:border-slate-300"}`,
									children: [
										/* @__PURE__ */ jsxDEV("div", {
											className: "flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500",
											children: [
												/* @__PURE__ */ jsxDEV("span", {
													className: "font-semibold text-teal-800",
													children: item.badgeLabel
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1504,
													columnNumber: 23
												}, this),
												item.unread && /* @__PURE__ */ jsxDEV(Fragment, { children: [/* @__PURE__ */ jsxDEV("span", {
													"aria-hidden": "true",
													children: "·"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1507,
													columnNumber: 27
												}, this), /* @__PURE__ */ jsxDEV("span", {
													className: "font-semibold text-amber-800",
													children: "Unread"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1508,
													columnNumber: 27
												}, this)] }, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1506,
													columnNumber: 25
												}, this),
												item.priceLabel && /* @__PURE__ */ jsxDEV(Fragment, { children: [/* @__PURE__ */ jsxDEV("span", {
													"aria-hidden": "true",
													children: "·"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1513,
													columnNumber: 27
												}, this), /* @__PURE__ */ jsxDEV("span", {
													className: "font-mono-tabular font-semibold text-slate-800",
													children: item.priceLabel
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1514,
													columnNumber: 27
												}, this)] }, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1512,
													columnNumber: 25
												}, this),
												/* @__PURE__ */ jsxDEV("span", {
													"aria-hidden": "true",
													children: "·"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1519,
													columnNumber: 23
												}, this),
												/* @__PURE__ */ jsxDEV("span", {
													className: "font-mono-tabular",
													children: formatAlertRelativeTime(item.timestampMs)
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1520,
													columnNumber: 23
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1503,
											columnNumber: 21
										}, this),
										/* @__PURE__ */ jsxDEV("div", {
											className: "space-y-0.5",
											children: [/* @__PURE__ */ jsxDEV("h4", {
												className: "text-xs font-bold text-slate-900 leading-snug",
												children: item.title
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1526,
												columnNumber: 23
											}, this), /* @__PURE__ */ jsxDEV("p", {
												className: "text-[11px] text-slate-600 leading-relaxed line-clamp-2",
												children: item.body
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1529,
												columnNumber: 23
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1525,
											columnNumber: 21
										}, this),
										/* @__PURE__ */ jsxDEV("div", {
											className: "flex flex-wrap items-center justify-between gap-2 pt-0.5",
											children: [/* @__PURE__ */ jsxDEV("button", {
												type: "button",
												onClick: () => handleSelectNotification(item),
												className: "text-[11px] font-semibold text-teal-800 hover:underline whitespace-nowrap",
												children: isSelected ? "Viewing Details" : "View Details"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1535,
												columnNumber: 23
											}, this), /* @__PURE__ */ jsxDEV("button", {
												type: "button",
												onClick: () => handleOpenNotification(item),
												className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-[11px] font-semibold whitespace-nowrap",
												children: [/* @__PURE__ */ jsxDEV("span", { children: item.targetTab === "inbox" && item.conversationId ? "Open Chat" : "Open Job" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1548,
													columnNumber: 25
												}, this), /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-3 h-3" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1553,
													columnNumber: 25
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1543,
												columnNumber: 23
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1534,
											columnNumber: 21
										}, this)
									]
								}, item.id, true, {
									fileName: _jsxFileName,
									lineNumber: 1493,
									columnNumber: 19
								}, this);
							})
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1475,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 1226,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 636,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 610,
		columnNumber: 5
	}, this);
}
export { InboxPanel };
