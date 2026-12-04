import { C as Search, I as CircleCheck, O as MapPin, W as ArrowRight, h as User, m as Wrench, o as SafetyTips, p as X, x as ShieldCheck, z as Briefcase } from "../entry-server.js";
import { t as createLucideIcon } from "./createLucideIcon-EzTpDrp8.js";
import { a as Navigation, n as CustomerOrdersPanel, t as SuccessCheckmarkAnimation } from "./SuccessCheckmarkAnimation-SOEZpwkE.js";
import { AssignedJobCard } from "./WorkerPortalPanel-cyitS62j.js";
import { i as useAuth } from "./AuthContext-Dvs2Bg5l.js";
import { subscribeMarketplaceWorkers, subscribePublicReviews } from "./firestoreService-Bi8PbcV-.js";
import { C as buildConversationId, W as computeNearbyMapPins, _t as formatCurrencyRs, cn as partitionHiredJobs, f as PAYMENT_METHOD_LABELS, gn as resolveLocationCoordinates, pt as filterTasksByKeyword } from "./kaamLogic-CZR4QLYr.js";
import { Suspense, lazy, useEffect, useMemo, useState } from "react";
import { jsxDEV } from "react/jsx-dev-runtime";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ClipboardCheck = createLucideIcon("clipboard-check", [
	["rect", {
		width: "8",
		height: "4",
		x: "8",
		y: "2",
		rx: "1",
		ry: "1",
		key: "tgr4d6"
	}],
	["path", {
		d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
		key: "116196"
	}],
	["path", {
		d: "m9 14 2 2 4-4",
		key: "df797q"
	}]
]);
// src/pages/HiredJobsPage.tsx
var _jsxFileName = "/app/applet/src/pages/HiredJobsPage.tsx";
var LiveTrackingMap = lazy(() => import("./LiveTrackingMap-CWWd3Ye5.js").then((m) => ({ default: m.LiveTrackingMap })));
var CancelJobModal = lazy(() => import("./CancelJobModal-Dvgnm_HS.js").then((m) => ({ default: m.CancelJobModal })));
var DisputeReportModal = lazy(() => import("./DisputeReportModal-C0khK6Sz.js").then((m) => ({ default: m.DisputeReportModal })));
var JobReceiptModal = lazy(() => import("./JobReceiptModal-81a5cGG7.js").then((n) => n.n).then((m) => ({ default: m.JobReceiptModal })));
var SafetyShieldModal = lazy(() => import("./SafetyShieldModal-0oEcSyWd.js").then((m) => ({ default: m.SafetyShieldModal })));
var JobCompletionSuccessAnimation = lazy(() => import("./JobCompletionSuccessAnimation-vhgLQKax.js").then((m) => ({ default: m.JobCompletionSuccessAnimation })));
var JobReviewForm = lazy(() => import("./AcceptedJobChatPanel-DcBta3v5.js").then((n) => n.a).then((m) => ({ default: m.JobReviewForm })));
function HiredJobsPage({ initialJobId = "", initialView = "client", navigate }) {
	const { user, userAccount, workerProfile, authReady, customerJobs, workerAssignedJobs: assignedWorkerJobs } = useAuth();
	const [workers, setWorkers] = useState([]);
	const [reviews, setReviews] = useState([]);
	const [view, setView] = useState(initialView);
	const [showLiveTracking, setShowLiveTracking] = useState(true);
	const [activePinWorkerId, setActivePinWorkerId] = useState(null);
	const [workerActiveOnly, setWorkerActiveOnly] = useState(false);
	const [workerSearchQuery, setWorkerSearchQuery] = useState("");
	const [safetyTipsOpen, setSafetyTipsOpen] = useState(false);
	const [disputeJob, setDisputeJob] = useState(null);
	const [safetyJob, setSafetyJob] = useState(null);
	const [cancelModalJob, setCancelModalJob] = useState(null);
	const [completedJobCelebration, setCompletedJobCelebration] = useState(null);
	const [celebrationReceiptJob, setCelebrationReceiptJob] = useState(null);
	useEffect(() => {
		setView(initialView);
	}, [initialView]);
	useEffect(() => {
		if (!authReady || !user) return;
		const unsubWorkers = subscribeMarketplaceWorkers((list) => setWorkers(list), () => setWorkers([]));
		const unsubReviews = subscribePublicReviews((list) => setReviews(list), () => setReviews([]));
		return () => {
			unsubWorkers();
			unsubReviews();
		};
	}, [authReady, user]);
	useEffect(() => {
		if (!completedJobCelebration) return;
		const onKeyDown = (e) => {
			if (e.key === "Escape") setCompletedJobCelebration(null);
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [completedJobCelebration]);
	const { openCustomerJobs, hiredCustomerJobs, hiredWorkerJobs, activeHiredCount, completedHiredCount } = useMemo(() => partitionHiredJobs(customerJobs, assignedWorkerJobs), [customerJobs, assignedWorkerJobs]);
	useEffect(() => {
		if (initialJobId) {
			if (hiredWorkerJobs.some((j) => j.id === initialJobId)) {
				setView("worker");
				return;
			}
			if (hiredCustomerJobs.some((j) => j.id === initialJobId)) {
				setView("client");
				return;
			}
		}
		if (initialView === "client" && userAccount?.accountType === "worker" && hiredCustomerJobs.length === 0 && hiredWorkerJobs.length > 0) setView("worker");
	}, [
		initialJobId,
		initialView,
		userAccount?.accountType,
		hiredCustomerJobs,
		hiredWorkerJobs
	]);
	const activeTrackedJob = hiredCustomerJobs.find((j) => j.status === "in_progress" || j.status === "accepted") || null;
	const trackedCustomerCoords = useMemo(() => {
		if (activeTrackedJob) return resolveLocationCoordinates({
			city: activeTrackedJob.city || "Lahore",
			area: activeTrackedJob.area || "Gulberg III",
			explicitLat: activeTrackedJob.lat,
			explicitLng: activeTrackedJob.lng,
			locationName: activeTrackedJob.locationName,
			seed: activeTrackedJob.id
		});
		return resolveLocationCoordinates({
			city: "Lahore",
			area: userAccount?.defaultArea || "Gulberg III"
		});
	}, [activeTrackedJob, userAccount?.defaultArea]);
	const trackedPins = useMemo(() => {
		if (!activeTrackedJob?.assignedWorkerId) return [];
		const assigned = workers.filter((w) => w.uid === activeTrackedJob.assignedWorkerId).map((w) => ({
			...w,
			areaMatchScore: 2
		}));
		return computeNearbyMapPins(assigned, trackedCustomerCoords);
	}, [
		activeTrackedJob,
		workers,
		trackedCustomerCoords
	]);
	const visibleWorkerHiredJobs = useMemo(() => filterTasksByKeyword(hiredWorkerJobs, workerSearchQuery, { activeOnly: workerActiveOnly }), [
		hiredWorkerJobs,
		workerSearchQuery,
		workerActiveOnly
	]);
	if (!authReady) return /* @__PURE__ */ jsxDEV("div", {
		className: "min-h-[calc(100vh-12rem)] kaam-page-canvas py-12 px-6 flex items-center justify-center",
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-2",
			children: [/* @__PURE__ */ jsxDEV("h1", {
				className: "text-xl font-bold text-slate-900",
				children: "Hired & Active Jobs"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 204,
				columnNumber: 11
			}, this), /* @__PURE__ */ jsxDEV("p", {
				className: "text-sm text-slate-600",
				children: "Loading your hired jobs workspace..."
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 205,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 203,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 202,
		columnNumber: 7
	}, this);
	if (!user) return /* @__PURE__ */ jsxDEV("div", {
		className: "min-h-[calc(100vh-12rem)] kaam-page-canvas py-12 px-6 flex items-center justify-center",
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-4",
			children: [
				/* @__PURE__ */ jsxDEV("div", {
					className: "w-11 h-11 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center mx-auto",
					children: /* @__PURE__ */ jsxDEV(ClipboardCheck, { className: "w-5 h-5" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 216,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 215,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("h1", {
					className: "text-xl font-bold text-slate-900",
					children: "Sign in to view Hired Jobs"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 218,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("p", {
					className: "text-sm text-slate-600 leading-relaxed",
					children: "Track accepted workers, live arrival distance & ETA, shared 4-digit PINs, Before & After photo verification, and completed service ratings in one dedicated workspace."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 219,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "flex flex-wrap items-center justify-center gap-3 pt-2",
					children: [/* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => navigate("/login", "redirect=/hired-jobs"),
						className: "px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold",
						children: "Sign In"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 224,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => navigate("/app"),
						className: "px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-slate-800 text-sm font-semibold",
						children: "Back to Marketplace"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 231,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 223,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 214,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 213,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ jsxDEV("div", {
		className: "min-h-[calc(100vh-12rem)] kaam-page-canvas py-8 px-6",
		children: [
			/* @__PURE__ */ jsxDEV("div", {
				className: "max-w-6xl mx-auto space-y-6",
				children: [
					/* @__PURE__ */ jsxDEV("header", {
						className: "bg-white border border-slate-200 rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1",
							children: [
								/* @__PURE__ */ jsxDEV("p", {
									className: "text-xs font-semibold text-teal-700",
									children: "Dedicated Active & Completed Workspace · ہائرڈ کام"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 250,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("h1", {
									className: "text-2xl sm:text-3xl font-bold tracking-tight text-slate-900",
									children: "Hired & Active Jobs"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 253,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("p", {
									className: "text-xs sm:text-sm text-slate-600 max-w-2xl",
									children: "Manage confirmed bookings, shared 4-digit arrival codes, Before & After AI photo verification, live chat, and ratings cleanly away from the open task board."
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 256,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 249,
							columnNumber: 11
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap items-center gap-2.5 shrink-0",
							children: [
								/* @__PURE__ */ jsxDEV("div", {
									role: "tablist",
									"aria-label": "Hired jobs perspective",
									className: "inline-flex p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl gap-1",
									children: [/* @__PURE__ */ jsxDEV("button", {
										type: "button",
										role: "tab",
										"data-testid": "hired-jobs-client-tab",
										"aria-selected": view === "client",
										onClick: () => setView("client"),
										className: `inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${view === "client" ? "bg-white text-teal-800 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
										children: [/* @__PURE__ */ jsxDEV(User, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 280,
											columnNumber: 17
										}, this), /* @__PURE__ */ jsxDEV("span", { children: [
											"Hired by You (",
											hiredCustomerJobs.length,
											")"
										] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 281,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 268,
										columnNumber: 15
									}, this), /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										role: "tab",
										"data-testid": "hired-jobs-worker-tab",
										"aria-selected": view === "worker",
										onClick: () => setView("worker"),
										className: `inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${view === "worker" ? "bg-white text-amber-800 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
										children: [/* @__PURE__ */ jsxDEV(Briefcase, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 295,
											columnNumber: 17
										}, this), /* @__PURE__ */ jsxDEV("span", { children: [
											"Assigned to You (",
											hiredWorkerJobs.length,
											")"
										] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 296,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 283,
										columnNumber: 15
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 263,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									"data-testid": "hired-jobs-safety-btn",
									onClick: () => setSafetyTipsOpen(true),
									className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-[#FAFAF9] hover:border-teal-700 text-slate-800 text-xs font-semibold whitespace-nowrap",
									children: [/* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3.5 h-3.5 text-teal-700" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 306,
										columnNumber: 15
									}, this), /* @__PURE__ */ jsxDEV("span", { children: "Safety & Conduct" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 307,
										columnNumber: 15
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 300,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => navigate("/app", view === "worker" ? "tab=worker" : "post=1"),
									className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap",
									children: [/* @__PURE__ */ jsxDEV("span", { children: view === "worker" ? "Browse Open Jobs" : "Post Task on Marketplace" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 315,
										columnNumber: 15
									}, this), /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-3.5 h-3.5" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 316,
										columnNumber: 15
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 310,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 262,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 248,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between",
								children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
									className: "text-xs text-slate-500",
									children: "Active Hired Jobs"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 325,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("p", {
									className: "text-2xl font-bold font-mono-tabular text-teal-800 mt-0.5",
									children: activeHiredCount
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 326,
									columnNumber: 15
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 324,
									columnNumber: 13
								}, this), /* @__PURE__ */ jsxDEV(Navigation, { className: "w-5 h-5 text-teal-700" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 330,
									columnNumber: 13
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 323,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between",
								children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
									className: "text-xs text-slate-500",
									children: "Completed Works"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 335,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("p", {
									className: "text-2xl font-bold font-mono-tabular text-slate-900 mt-0.5",
									children: completedHiredCount
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 336,
									columnNumber: 15
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 334,
									columnNumber: 13
								}, this), /* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-5 h-5 text-teal-700" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 340,
									columnNumber: 13
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 333,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
									className: "text-xs text-slate-500",
									children: "Open Requests (Awaiting Bids)"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 345,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("p", {
									className: "text-2xl font-bold font-mono-tabular text-amber-700 mt-0.5",
									children: openCustomerJobs.length
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 346,
									columnNumber: 15
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 344,
									columnNumber: 13
								}, this), /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => navigate("/app"),
									className: "px-3 py-1.5 rounded-lg bg-[#FAFAF9] border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800 whitespace-nowrap",
									children: "Open Board"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 350,
									columnNumber: 13
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 343,
								columnNumber: 11
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 322,
						columnNumber: 9
					}, this),
					view === "client" && /* @__PURE__ */ jsxDEV("div", {
						className: "space-y-6",
						children: [activeTrackedJob && /* @__PURE__ */ jsxDEV("section", {
							"aria-label": "Live worker distance and arrival tracking",
							className: "bg-white border border-slate-200 rounded-2xl p-5 space-y-4",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "space-y-0.5",
									children: [/* @__PURE__ */ jsxDEV("div", {
										className: "flex items-center gap-2 text-sm font-bold text-slate-900",
										children: [/* @__PURE__ */ jsxDEV(MapPin, { className: "w-4 h-4 text-teal-700 shrink-0" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 371,
											columnNumber: 23
										}, this), /* @__PURE__ */ jsxDEV("span", { children: ["Live Worker Location & ETA · ", activeTrackedJob.title] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 372,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 370,
										columnNumber: 21
									}, this), /* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-slate-600",
										children: [
											"Assigned worker: ",
											activeTrackedJob.assignedWorkerName || "Assigned Worker",
											" ·",
											" ",
											activeTrackedJob.area,
											", ",
											activeTrackedJob.city
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 376,
										columnNumber: 21
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 369,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => setShowLiveTracking((prev) => !prev),
									className: "px-3 py-1.5 rounded-lg border border-slate-300 bg-[#FAFAF9] hover:border-teal-700 text-xs font-semibold text-slate-800 whitespace-nowrap",
									children: showLiveTracking ? "Hide Live Map" : "Show Live Map"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 381,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 368,
								columnNumber: 17
							}, this), showLiveTracking && /* @__PURE__ */ jsxDEV(Suspense, {
								fallback: /* @__PURE__ */ jsxDEV("div", { className: "h-72 rounded-xl bg-slate-100 border border-slate-200 animate-pulse" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 393,
									columnNumber: 23
								}, this),
								children: /* @__PURE__ */ jsxDEV(LiveTrackingMap, {
									isAuthenticated: true,
									city: activeTrackedJob.city || "Lahore",
									area: activeTrackedJob.area || "Gulberg III",
									customerCoords: trackedCustomerCoords,
									mapPins: trackedPins,
									reviews,
									activeTrackedJob,
									allWorkers: workers,
									preferredWorkerId: activeTrackedJob.assignedWorkerId || "",
									activePinWorkerId,
									onSelectPinWorker: (id) => setActivePinWorkerId(id),
									onRequestWorker: () => void 0,
									onViewProfile: () => void 0,
									onMessageWorker: (w) => {
										const convId = buildConversationId(user.uid, w.uid);
										navigate("/app", `tab=inbox&conv=${encodeURIComponent(convId)}`);
									}
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 396,
									columnNumber: 21
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 391,
								columnNumber: 19
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 364,
							columnNumber: 15
						}, this), hiredCustomerJobs.length === 0 ? /* @__PURE__ */ jsxDEV("section", {
							className: "bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-3",
							children: [
								/* @__PURE__ */ jsxDEV(Wrench, { className: "w-7 h-7 text-slate-400 mx-auto" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 422,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ jsxDEV("h2", {
									className: "text-base font-bold text-slate-900",
									children: "No hired or completed customer jobs yet"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 423,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ jsxDEV("p", {
									className: "text-xs text-slate-600 max-w-md mx-auto leading-relaxed",
									children: openCustomerJobs.length > 0 ? `You currently have ${openCustomerJobs.length} open request${openCustomerJobs.length === 1 ? "" : "s"} receiving worker bids on the Marketplace. Once you accept an offer, the hired job moves cleanly here.` : "Post a household repair request on the Marketplace and accept a worker offer to track your hired work here."
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 426,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ jsxDEV("div", {
									className: "flex flex-wrap items-center justify-center gap-3 pt-1",
									children: /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => navigate("/app", openCustomerJobs.length > 0 ? void 0 : "post=1"),
										className: "px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold",
										children: openCustomerJobs.length > 0 ? "Review Open Requests on Marketplace" : "Post a Task"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 432,
										columnNumber: 19
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 431,
									columnNumber: 17
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 421,
							columnNumber: 15
						}, this) : /* @__PURE__ */ jsxDEV(CustomerOrdersPanel, {
							jobs: hiredCustomerJobs,
							reviews,
							customerId: user.uid,
							emailVerified: user.emailVerified,
							userAccount,
							focusedJobId: initialJobId,
							panelTitle: "Your Hired & Completed Jobs",
							panelSubtitle: "Open any job to view full scope details, arrival PIN, Before & After AI verification, live chat, and ratings.",
							emptyMessage: "No hired or completed jobs match the selected filter.",
							onMessageWorker: (workerId) => {
								const convId = buildConversationId(user.uid, workerId);
								navigate("/app", `tab=inbox&conv=${encodeURIComponent(convId)}`);
							},
							onJobCompleted: (job, details) => setCompletedJobCelebration({
								job,
								...details
							})
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 442,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 362,
						columnNumber: 11
					}, this),
					view === "worker" && /* @__PURE__ */ jsxDEV("section", {
						className: "bg-white border border-slate-200 rounded-2xl p-6 space-y-5",
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4",
								children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h2", {
									className: "text-lg font-bold text-slate-900",
									children: [
										"Jobs Assigned to You (",
										visibleWorkerHiredJobs.length,
										")"
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 467,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("p", {
									className: "text-xs text-slate-500 mt-0.5",
									children: "Verify the 4-digit arrival PIN, unlock customer street address, upload After-Work photos for AI verification, and view customer feedback."
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 470,
									columnNumber: 17
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 466,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => setWorkerActiveOnly((v) => !v),
									className: `px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 self-start sm:self-auto ${workerActiveOnly ? "bg-teal-700 text-white border-teal-700" : "bg-[#FAFAF9] text-slate-700 border-slate-300"}`,
									children: "Active Only"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 475,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 465,
								columnNumber: 13
							}, this),
							hiredWorkerJobs.length > 0 && /* @__PURE__ */ jsxDEV("div", {
								className: "relative flex items-center",
								children: [
									/* @__PURE__ */ jsxDEV(Search, { className: "w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 490,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ jsxDEV("input", {
										type: "search",
										"aria-label": "Search assigned hired jobs",
										value: workerSearchQuery,
										onChange: (e) => setWorkerSearchQuery(e.target.value),
										placeholder: "Search assigned jobs by title, neighborhood, or customer name...",
										className: "w-full pl-10 pr-20 py-2.5 text-sm bg-[#FAFAF9] border border-slate-300 rounded-xl text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-teal-700"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 491,
										columnNumber: 17
									}, this),
									workerSearchQuery.trim() && /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => setWorkerSearchQuery(""),
										className: "absolute right-2.5 inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 rounded-lg",
										children: [/* @__PURE__ */ jsxDEV(X, { className: "w-3 h-3" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 505,
											columnNumber: 21
										}, this), "Clear"]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 500,
										columnNumber: 19
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 489,
								columnNumber: 15
							}, this),
							visibleWorkerHiredJobs.length === 0 ? /* @__PURE__ */ jsxDEV("div", {
								className: "py-8 text-center space-y-3",
								children: [
									/* @__PURE__ */ jsxDEV(Briefcase, { className: "w-7 h-7 text-slate-400 mx-auto" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 514,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-sm font-semibold text-slate-900",
										children: hiredWorkerJobs.length === 0 ? "No assigned worker jobs yet" : "No assigned jobs match this filter"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 515,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-slate-600 max-w-md mx-auto",
										children: "Browse open neighborhood requests in Worker Mode and submit a fair Rupee bid to get hired."
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 520,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => navigate("/app", "tab=worker"),
										className: "px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold",
										children: "Open Worker Job Feed"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 524,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 513,
								columnNumber: 15
							}, this) : /* @__PURE__ */ jsxDEV("div", {
								className: "space-y-4",
								children: visibleWorkerHiredJobs.map((job, idx) => /* @__PURE__ */ jsxDEV(AssignedJobCard, {
									job,
									jobReview: reviews.find((r) => r.jobId === job.id),
									currentUserId: user.uid,
									currentUserName: workerProfile?.displayName || userAccount?.displayName || user.displayName || "Worker",
									emailVerified: Boolean(user.emailVerified),
									highlighted: initialJobId === job.id,
									defaultChatOpen: initialJobId === job.id || idx === 0 && (job.status === "accepted" || job.status === "in_progress"),
									onMessageClient: (targetJob) => {
										const convId = buildConversationId(targetJob.customerId, user.uid);
										navigate("/app", `tab=inbox&conv=${encodeURIComponent(convId)}`);
									},
									onReportDispute: (selected) => setDisputeJob(selected),
									onOpenSafetyShield: (selected) => setSafetyJob(selected),
									onCancelJob: (selected) => setCancelModalJob(selected),
									onJobCompleted: (completed, details) => setCompletedJobCelebration({
										job: completed,
										...details
									})
								}, job.id, false, {
									fileName: _jsxFileName,
									lineNumber: 535,
									columnNumber: 19
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 533,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 464,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 246,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV(SafetyTips, {
				open: safetyTipsOpen,
				onClose: () => setSafetyTipsOpen(false),
				navigate
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 567,
				columnNumber: 7
			}, this),
			disputeJob && /* @__PURE__ */ jsxDEV(Suspense, {
				fallback: null,
				children: /* @__PURE__ */ jsxDEV(DisputeReportModal, {
					open: true,
					onClose: () => setDisputeJob(null),
					job: disputeJob,
					reporterId: user.uid,
					reporterName: workerProfile?.displayName || userAccount?.displayName || "Worker",
					reporterRole: "worker"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 571,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 570,
				columnNumber: 9
			}, this),
			cancelModalJob && /* @__PURE__ */ jsxDEV(Suspense, {
				fallback: null,
				children: /* @__PURE__ */ jsxDEV(CancelJobModal, {
					open: true,
					onClose: () => setCancelModalJob(null),
					job: cancelModalJob,
					actorRole: "worker"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 584,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 583,
				columnNumber: 9
			}, this),
			safetyJob && /* @__PURE__ */ jsxDEV(Suspense, {
				fallback: null,
				children: /* @__PURE__ */ jsxDEV(SafetyShieldModal, {
					open: true,
					onClose: () => setSafetyJob(null),
					job: safetyJob,
					actorRole: "worker"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 595,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 594,
				columnNumber: 9
			}, this),
			completedJobCelebration && /* @__PURE__ */ jsxDEV("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-labelledby": "hired-job-completion-title",
				className: "fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4",
				onClick: () => setCompletedJobCelebration(null),
				children: /* @__PURE__ */ jsxDEV("div", {
					className: "w-full max-w-md max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 text-center space-y-4 shadow-xl",
					onClick: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "flex justify-center pt-1",
							children: /* @__PURE__ */ jsxDEV(Suspense, {
								fallback: /* @__PURE__ */ jsxDEV(SuccessCheckmarkAnimation, { size: "lg" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 617,
									columnNumber: 35
								}, this),
								children: /* @__PURE__ */ jsxDEV(JobCompletionSuccessAnimation, { size: "lg" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 618,
									columnNumber: 17
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 617,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 616,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1.5",
							children: [
								/* @__PURE__ */ jsxDEV("p", {
									className: "text-xs font-semibold text-teal-700",
									children: completedJobCelebration.paid ? "Job Completed · Payment Confirmed" : "Job Marked Completed"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 622,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("h2", {
									id: "hired-job-completion-title",
									className: "text-xl font-bold text-slate-900",
									children: completedJobCelebration.job.title
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 627,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("p", {
									className: "text-xs text-slate-600",
									children: [
										completedJobCelebration.actor === "worker" ? `Customer: ${completedJobCelebration.job.customerName || "Customer"}` : `Worker: ${completedJobCelebration.job.assignedWorkerName || "Assigned Worker"}`,
										" ",
										"· ",
										completedJobCelebration.job.area,
										", ",
										completedJobCelebration.job.city
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 630,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 621,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 flex items-center justify-between gap-3 text-left",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "text-xs space-y-0.5",
								children: [/* @__PURE__ */ jsxDEV("span", {
									className: "block text-slate-500",
									children: completedJobCelebration.paid ? "Paid via" : "Payment Status"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 639,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("span", {
									className: "font-semibold text-slate-900",
									children: completedJobCelebration.paid ? PAYMENT_METHOD_LABELS[completedJobCelebration.paymentMethod] || "Cash in Hand" : "Awaiting Payment Confirmation"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 642,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 638,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("span", {
								className: "text-lg font-extrabold font-mono-tabular text-teal-800",
								children: formatCurrencyRs(completedJobCelebration.job.agreedPrice > 0 ? completedJobCelebration.job.agreedPrice : completedJobCelebration.job.offeredPrice)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 648,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 637,
							columnNumber: 13
						}, this),
						completedJobCelebration.actor === "customer" && completedJobCelebration.job.assignedWorkerId && !reviews.some((r) => r.jobId === completedJobCelebration.job.id) && /* @__PURE__ */ jsxDEV("div", {
							className: "text-left",
							children: /* @__PURE__ */ jsxDEV(Suspense, {
								fallback: null,
								children: /* @__PURE__ */ jsxDEV(JobReviewForm, {
									job: {
										...completedJobCelebration.job,
										status: "completed"
									},
									showJobContext: true
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 662,
									columnNumber: 21
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 661,
								columnNumber: 19
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 660,
							columnNumber: 17
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap items-center justify-center gap-2.5",
							children: [/* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => {
									const job = completedJobCelebration.job;
									setCompletedJobCelebration(null);
									setCelebrationReceiptJob(job);
								},
								className: "px-4 py-2.5 text-xs font-semibold text-teal-900 bg-teal-50 border border-teal-200 hover:bg-teal-100 rounded-xl",
								children: "View Receipt"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 671,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => setCompletedJobCelebration(null),
								className: "px-5 py-2.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl",
								children: "Done"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 682,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 670,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 612,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 605,
				columnNumber: 9
			}, this),
			celebrationReceiptJob && /* @__PURE__ */ jsxDEV(Suspense, {
				fallback: null,
				children: /* @__PURE__ */ jsxDEV(JobReceiptModal, {
					job: celebrationReceiptJob,
					onClose: () => setCelebrationReceiptJob(null)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 696,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 695,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 245,
		columnNumber: 5
	}, this);
}
export { HiredJobsPage };
