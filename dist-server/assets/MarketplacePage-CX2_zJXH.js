import { F as Briefcase, I as BellRing, L as BadgeCheck, M as CircleCheck, N as CircleAlert, O as History, P as ChevronDown, S as Plus, T as MapPin, _ as SlidersHorizontal, b as Search, d as Wrench, f as User, h as Star, i as service_carpentry_craft_1795509896355_default, j as Clock, l as useLanguage, m as TriangleAlert, n as service_plumbing_craft_1795509895343_default, p as UserCheck, r as service_home_cleaning_1795509896433_default, t as TradeIcon, u as X, v as ShieldCheck, w as MessageSquare, x as RefreshCw, y as Send, z as ArrowRight } from "../entry-server.js";
import { _ as Bell, c as VoiceRecorderControl, f as Heart, g as CalendarClock, h as Camera, i as JobReviewForm$1, l as Wallet, m as Check, n as PhotoGalleryStrip, p as ChevronUp, r as StarRating, t as AcceptedJobChatPanel, u as Receipt } from "./AcceptedJobChatPanel-Si-837LJ.js";
import { t as createLucideIcon } from "./createLucideIcon-EzTpDrp8.js";
import { i as CircleX, n as UserPlus, r as ShieldAlert, t as Users } from "./users-CCnh4fMH.js";
import { a as Upload, i as formatDataUrlSizeKb, n as compressTaskPhotoFile, o as Trash2, s as Gift } from "./imageUpload-BdpvPuGZ.js";
import { i as Flag, r as RotateCcw, t as VerifiedWorkerBadge } from "./VerifiedWorkerBadge-BCKTyN9b.js";
import { i as useAuth } from "./AuthContext-DRhFwz0D.js";
import { $t as loadMarketplaceSearchHistory, A as buildTaskSubmissionConfirmation, Bt as getStatusStepIndex, Cn as upsertMarketplaceSearchHistory, Dt as getCancellationReasonLabel, F as canChatOnAcceptedJob, Gn as SERVICE_CATALOG, Gt as isTaskActive, H as computeNearbyMapPins, Hn as OTHER_PRESET_SERVICES, Ht as getWorkerRecentReviews, I as canRateCompletedJob, Ln as validateSavedPlaceInput, Mn as validateJobDraft, Nt as getJobReadinessInfo, P as canAcceptOffer, Pt as getJobServiceDisplayName, R as compareOfferToTarget, Rt as getSamplePreviewRequests, Tt as getAreasForCity, Un as POPULAR_CITIES, V as computeFairPriceHint, Vn as CORE_SERVICES, W as computeOfferRemainingSeconds, Wn as SERVICE_BY_ID, X as computeWorkerEarningsSummary, Y as computeWorkerCompletionSummary, Z as computeWorkerStats, Zt as isWorkerVerifiedBadge, _n as saveMarketplaceSearchHistory, at as filterAndRankWorkers, bn as sortJobOffers, bt as formatWorkerAverageRating, c as JOB_RECURRENCE_LABELS, ct as filterMarketplaceWorkers, dn as resolveMarketplaceQuickQuery, dt as filterTasksByKeyword, f as PAYMENT_METHOD_LABELS, gt as formatJobScheduleSummary, ht as formatCurrencyRs, k as buildStructuredJobTitle, l as JOB_TIME_WINDOW_LABELS, mn as sanitizeText, mt as formatCountdownMmSs, n as BOOST_PRICE_INCREMENTS, on as removeMarketplaceSearchHistoryItem, rn as parseJobDraftFromStorage, sn as removeSavedPlace, un as resolveLocationCoordinates, wn as upsertSavedPlace, y as adjustOfferPrice, yn as serializeJobDraftForStorage, yt as formatReviewDateLabel } from "./kaamLogic-C7VI75V4.js";
import { t as Lock } from "./lock-DESDQBHZ.js";
import { acceptWorkerOffer, boostOpenJobOfferPrice, completeJobWithPayment, confirmJobPaid, createServiceJob, declineWorkerOffer, ensureJobArrivalPin, fetchAvailableWorkersSnapshot, getOrCreateConversation, saveJobPrivateContact, subscribeJobArrivalPin, subscribeMarketplaceWorkers, subscribePublicReviews, updateOpenJobOfferPrice, updateUserAccount } from "./firestoreService-DPHwMBz9.js";
import { t as Phone } from "./phone-DxlPJKab.js";
import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Bookmark = createLucideIcon("bookmark", [["path", {
	d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z",
	key: "1fy3hk"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Bot = createLucideIcon("bot", [
	["path", {
		d: "M12 8V4H8",
		key: "hb8ula"
	}],
	["rect", {
		width: "16",
		height: "12",
		x: "4",
		y: "8",
		rx: "2",
		key: "enze0r"
	}],
	["path", {
		d: "M2 14h2",
		key: "vft8re"
	}],
	["path", {
		d: "M20 14h2",
		key: "4cs60a"
	}],
	["path", {
		d: "M15 13v2",
		key: "1xurst"
	}],
	["path", {
		d: "M9 13v2",
		key: "rq6x2g"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var KeyRound = createLucideIcon("key-round", [["path", {
	d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
	key: "1s6t7t"
}], ["circle", {
	cx: "16.5",
	cy: "7.5",
	r: ".5",
	fill: "currentColor",
	key: "w0ekpg"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LoaderCircle = createLucideIcon("loader-circle", [["path", {
	d: "M21 12a9 9 0 1 1-6.219-8.56",
	key: "13zald"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LogIn = createLucideIcon("log-in", [
	["path", {
		d: "m10 17 5-5-5-5",
		key: "1bsop3"
	}],
	["path", {
		d: "M15 12H3",
		key: "6jk70r"
	}],
	["path", {
		d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4",
		key: "u53s6r"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Map = createLucideIcon("map", [
	["path", {
		d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",
		key: "169xi5"
	}],
	["path", {
		d: "M15 5.764v15",
		key: "1pn4in"
	}],
	["path", {
		d: "M9 3.236v15",
		key: "1uimfh"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Navigation = createLucideIcon("navigation", [["polygon", {
	points: "3 11 22 2 13 21 11 13 3 11",
	key: "1ltx0t"
}]]);
// src/components/JobStatusTracker.tsx
var _jsxFileName$6 = "/app/applet/src/components/JobStatusTracker.tsx";
function JobStatusTracker({ status }) {
	const { t } = useLanguage();
	if (status === "cancelled") return /* @__PURE__ */ jsxDEV("div", {
		"aria-label": "Job status: Cancelled",
		className: "flex items-center gap-2 px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-800",
		children: [/* @__PURE__ */ jsxDEV(CircleX, { className: "w-4 h-4 shrink-0" }, void 0, false, {
			fileName: _jsxFileName$6,
			lineNumber: 19,
			columnNumber: 9
		}, this), /* @__PURE__ */ jsxDEV("span", { children: t.statusCancelled }, void 0, false, {
			fileName: _jsxFileName$6,
			lineNumber: 20,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$6,
		lineNumber: 15,
		columnNumber: 7
	}, this);
	const activeStep = getStatusStepIndex(status);
	const steps = [
		{
			key: "open",
			label: t.statusPending,
			icon: Clock
		},
		{
			key: "accepted",
			label: t.statusAccepted,
			icon: Check
		},
		{
			key: "in_progress",
			label: t.statusInProgress,
			icon: Wrench
		},
		{
			key: "completed",
			label: t.statusCompleted,
			icon: Check
		}
	];
	return /* @__PURE__ */ jsxDEV("div", {
		"aria-label": `Service progress: ${steps[activeStep]?.label || "Pending"}`,
		className: "py-2",
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "grid grid-cols-4 gap-1.5 items-start",
			children: steps.map((step, index) => {
				const isCompleted = index < activeStep || status === "completed" && index === 3;
				const isCurrent = index === activeStep && status !== "completed";
				const Icon = step.icon;
				return /* @__PURE__ */ jsxDEV("div", {
					className: "relative flex flex-col items-center text-center gap-1.5",
					children: [
						index < steps.length - 1 && /* @__PURE__ */ jsxDEV("div", {
							"aria-hidden": "true",
							className: `hidden sm:block absolute top-3.5 left-[55%] w-[90%] h-0.5 ${index < activeStep ? "bg-teal-600" : "bg-slate-200"}`
						}, void 0, false, {
							fileName: _jsxFileName$6,
							lineNumber: 45,
							columnNumber: 17
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: `relative z-10 w-7 h-7 rounded-full flex items-center justify-center border text-xs font-bold transition-colors ${isCompleted ? "bg-teal-700 border-teal-700 text-white" : isCurrent ? "bg-amber-50 border-amber-500 text-amber-800 ring-2 ring-amber-200" : "bg-[#FAFAF9] border-slate-300 text-slate-400"}`,
							children: /* @__PURE__ */ jsxDEV(Icon, { className: "w-3.5 h-3.5" }, void 0, false, {
								fileName: _jsxFileName$6,
								lineNumber: 62,
								columnNumber: 17
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$6,
							lineNumber: 53,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ jsxDEV("span", {
							className: `text-[11px] leading-tight font-semibold ${isCompleted ? "text-teal-800" : isCurrent ? "text-amber-800" : "text-slate-400"}`,
							children: step.label
						}, void 0, false, {
							fileName: _jsxFileName$6,
							lineNumber: 65,
							columnNumber: 15
						}, this)
					]
				}, step.key, true, {
					fileName: _jsxFileName$6,
					lineNumber: 42,
					columnNumber: 13
				}, this);
			})
		}, void 0, false, {
			fileName: _jsxFileName$6,
			lineNumber: 35,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$6,
		lineNumber: 34,
		columnNumber: 5
	}, this);
}
// src/components/AreaWorkersPanel.tsx
var _jsxFileName$5 = "/app/applet/src/components/AreaWorkersPanel.tsx";
var LiveTrackingMap = lazy(() => import("./LiveTrackingMap-CtkmuavU.js").then((m) => ({ default: m.LiveTrackingMap })));
var WorkerProfileModal = lazy(() => import("./WorkerProfileModal-B0XprEuV.js").then((m) => ({ default: m.WorkerProfileModal })));
function AreaWorkersPanel({ isAuthenticated, selectedService, city, area, workers, reviews, customerJobs = [], activeTrackedJob, loading, preferredWorkerId, onSelectPreferredWorker, onSelectLocation, onMessageWorker, onPromptSignIn, onSwitchToWorkerSetup }) {
	const { user, userAccount, toggleFavoriteWorkerById } = useAuth();
	const [categoryFilter, setCategoryFilter] = useState(selectedService);
	const [availabilityFilter, setAvailabilityFilter] = useState("all");
	const [priceRange, setPriceRange] = useState("all");
	const [minRating, setMinRating] = useState(0);
	const [onlyMatchingArea, setOnlyMatchingArea] = useState(true);
	const [verifiedOnly, setVerifiedOnly] = useState(false);
	const [sortBy, setSortBy] = useState("match");
	const [showMap, setShowMap] = useState(true);
	const [activePinWorkerId, setActivePinWorkerId] = useState(null);
	const [inspectWorker, setInspectWorker] = useState(null);
	const [togglingFavoriteId, setTogglingFavoriteId] = useState(null);
	const [expandedReviewsIds, setExpandedReviewsIds] = useState({});
	useEffect(() => {
		setCategoryFilter(selectedService);
	}, [selectedService]);
	const activeServiceDef = categoryFilter === "all" ? null : SERVICE_BY_ID[categoryFilter];
	const headingLabel = activeServiceDef ? `Nearby ${activeServiceDef.nameEn}s (${activeServiceDef.nameUr})` : "Skilled Workers Directory";
	const favoriteIds = userAccount?.favoriteWorkerIds || [];
	const handleToggleFavorite = async (workerId) => {
		if (!user?.emailVerified) return;
		setTogglingFavoriteId(workerId);
		try {
			await toggleFavoriteWorkerById(workerId);
		} finally {
			setTogglingFavoriteId(null);
		}
	};
	const toggleInlineReviews = (workerId) => {
		setExpandedReviewsIds((prev) => ({
			...prev,
			[workerId]: !prev[workerId]
		}));
	};
	const hasExtraFilters = categoryFilter !== "all" || availabilityFilter !== "all" || priceRange !== "all" || minRating > 0 || verifiedOnly || !onlyMatchingArea;
	const handleResetFilters = () => {
		setCategoryFilter("all");
		setAvailabilityFilter("all");
		setPriceRange("all");
		setMinRating(0);
		setVerifiedOnly(false);
		setOnlyMatchingArea(false);
		setSortBy("match");
	};
	const customerCoords = resolveLocationCoordinates({
		city: city || "Lahore",
		area: area || "Gulberg III"
	});
	const rankedWorkers = filterMarketplaceWorkers(workers, {
		serviceCategory: categoryFilter,
		cityFilter: city,
		areaFilter: area,
		onlyMatchingArea,
		availability: availabilityFilter,
		priceRange,
		minRating,
		verifiedOnly,
		sortBy,
		reviews
	});
	const mapPins = computeNearbyMapPins(rankedWorkers, customerCoords);
	return /* @__PURE__ */ jsxDEV("section", {
		className: "bg-white border border-slate-200 rounded-2xl p-6 space-y-5",
		children: [
			/* @__PURE__ */ jsxDEV("div", {
				className: "flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4",
				children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h2", {
					className: "text-lg font-bold text-slate-900",
					children: headingLabel
				}, void 0, false, {
					fileName: _jsxFileName$5,
					lineNumber: 156,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("p", {
					className: "text-xs text-slate-500 mt-0.5",
					children: ["Live Google Map, verified profiles, star ratings & neighborhood availability", area ? ` around ${area}` : city ? ` in ${city}` : ""]
				}, void 0, true, {
					fileName: _jsxFileName$5,
					lineNumber: 157,
					columnNumber: 11
				}, this)] }, void 0, true, {
					fileName: _jsxFileName$5,
					lineNumber: 155,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => setShowMap((v) => !v),
						className: `inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${showMap ? "bg-teal-50 text-teal-800 border-teal-200" : "bg-[#FAFAF9] text-slate-600 border-slate-200 hover:text-slate-900"}`,
						children: [/* @__PURE__ */ jsxDEV(Map, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 173,
							columnNumber: 13
						}, this), showMap ? "Hide Map" : "Live Map"]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 164,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "inline-flex p-1 bg-[#FAFAF9] border border-slate-200 rounded-lg gap-1 shrink-0",
						children: [/* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => setOnlyMatchingArea(true),
							className: `px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${onlyMatchingArea ? "bg-white text-slate-900 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
							children: "Nearby Area"
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 178,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => setOnlyMatchingArea(false),
							className: `px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${!onlyMatchingArea ? "bg-white text-slate-900 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
							children: "All Areas"
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 189,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 177,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$5,
					lineNumber: 163,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$5,
				lineNumber: 154,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				"data-testid": "marketplace-worker-filters",
				className: "p-3.5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-3",
				children: [
					/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ jsxDEV("span", {
							className: "inline-flex items-center gap-1.5 text-xs font-bold text-slate-800",
							children: [/* @__PURE__ */ jsxDEV(SlidersHorizontal, { className: "w-3.5 h-3.5 text-teal-700 shrink-0" }, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 211,
								columnNumber: 15
							}, this), "Filter Workers"]
						}, void 0, true, {
							fileName: _jsxFileName$5,
							lineNumber: 210,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "flex items-center gap-3 text-xs",
							children: [/* @__PURE__ */ jsxDEV("span", {
								className: "font-mono-tabular text-slate-600 font-semibold",
								children: [
									rankedWorkers.length,
									" ",
									rankedWorkers.length === 1 ? "worker" : "workers",
									" shown"
								]
							}, void 0, true, {
								fileName: _jsxFileName$5,
								lineNumber: 215,
								columnNumber: 15
							}, this), hasExtraFilters && /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: handleResetFilters,
								className: "inline-flex items-center gap-1 text-teal-700 font-semibold hover:underline whitespace-nowrap shrink-0",
								children: [/* @__PURE__ */ jsxDEV(RotateCcw, { className: "w-3 h-3" }, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 224,
									columnNumber: 19
								}, this), "Reset Filters"]
							}, void 0, true, {
								fileName: _jsxFileName$5,
								lineNumber: 219,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$5,
							lineNumber: 214,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 209,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
						children: [
							/* @__PURE__ */ jsxDEV("label", {
								className: "block space-y-1",
								children: [/* @__PURE__ */ jsxDEV("span", {
									className: "block text-[11px] font-semibold text-slate-600",
									children: "Trade Category"
								}, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 233,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("select", {
									"aria-label": "Filter by trade category",
									value: categoryFilter,
									onChange: (e) => setCategoryFilter(e.target.value),
									className: "w-full px-2.5 py-1.5 text-xs font-medium bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-teal-700",
									children: [/* @__PURE__ */ jsxDEV("option", {
										value: "all",
										children: "All Trades"
									}, void 0, false, {
										fileName: _jsxFileName$5,
										lineNumber: 240,
										columnNumber: 17
									}, this), SERVICE_CATALOG.map((srv) => /* @__PURE__ */ jsxDEV("option", {
										value: srv.id,
										children: [
											srv.nameEn,
											" (",
											srv.nameUr,
											")"
										]
									}, srv.id, true, {
										fileName: _jsxFileName$5,
										lineNumber: 242,
										columnNumber: 19
									}, this))]
								}, void 0, true, {
									fileName: _jsxFileName$5,
									lineNumber: 234,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$5,
								lineNumber: 232,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("label", {
								className: "block space-y-1",
								children: [/* @__PURE__ */ jsxDEV("span", {
									className: "block text-[11px] font-semibold text-slate-600",
									children: "Price Range"
								}, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 250,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("select", {
									"aria-label": "Filter by price range",
									value: priceRange,
									onChange: (e) => setPriceRange(e.target.value),
									className: "w-full px-2.5 py-1.5 text-xs font-medium bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-teal-700",
									children: [
										/* @__PURE__ */ jsxDEV("option", {
											value: "all",
											children: "Any Base Rate"
										}, void 0, false, {
											fileName: _jsxFileName$5,
											lineNumber: 257,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ jsxDEV("option", {
											value: "budget",
											children: "Budget (Up to Rs. 1,500)"
										}, void 0, false, {
											fileName: _jsxFileName$5,
											lineNumber: 258,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ jsxDEV("option", {
											value: "standard",
											children: "Standard (Rs. 1,500 – 3,000)"
										}, void 0, false, {
											fileName: _jsxFileName$5,
											lineNumber: 259,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ jsxDEV("option", {
											value: "premium",
											children: "Specialist (Above Rs. 3,000)"
										}, void 0, false, {
											fileName: _jsxFileName$5,
											lineNumber: 260,
											columnNumber: 17
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$5,
									lineNumber: 251,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$5,
								lineNumber: 249,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("label", {
								className: "block space-y-1",
								children: [/* @__PURE__ */ jsxDEV("span", {
									className: "block text-[11px] font-semibold text-slate-600",
									children: "Minimum Rating"
								}, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 265,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("select", {
									"aria-label": "Filter by minimum rating",
									value: String(minRating),
									onChange: (e) => setMinRating(Number(e.target.value)),
									className: "w-full px-2.5 py-1.5 text-xs font-medium bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-teal-700",
									children: [
										/* @__PURE__ */ jsxDEV("option", {
											value: "0",
											children: "Any Rating"
										}, void 0, false, {
											fileName: _jsxFileName$5,
											lineNumber: 272,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ jsxDEV("option", {
											value: "4",
											children: "4.0★ & Above"
										}, void 0, false, {
											fileName: _jsxFileName$5,
											lineNumber: 273,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ jsxDEV("option", {
											value: "4.5",
											children: "4.5★ & Above"
										}, void 0, false, {
											fileName: _jsxFileName$5,
											lineNumber: 274,
											columnNumber: 17
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$5,
									lineNumber: 266,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$5,
								lineNumber: 264,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("label", {
								className: "block space-y-1",
								children: [/* @__PURE__ */ jsxDEV("span", {
									className: "block text-[11px] font-semibold text-slate-600",
									children: "Sort By"
								}, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 279,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("select", {
									"aria-label": "Sort workers by",
									value: sortBy,
									onChange: (e) => setSortBy(e.target.value),
									className: "w-full px-2.5 py-1.5 text-xs font-medium bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-teal-700",
									children: [
										/* @__PURE__ */ jsxDEV("option", {
											value: "match",
											children: "Best Area Match"
										}, void 0, false, {
											fileName: _jsxFileName$5,
											lineNumber: 286,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ jsxDEV("option", {
											value: "rating",
											children: "Highest Rated"
										}, void 0, false, {
											fileName: _jsxFileName$5,
											lineNumber: 287,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ jsxDEV("option", {
											value: "reviews",
											children: "Most Reviewed"
										}, void 0, false, {
											fileName: _jsxFileName$5,
											lineNumber: 288,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ jsxDEV("option", {
											value: "rate",
											children: "Lowest Base Rate"
										}, void 0, false, {
											fileName: _jsxFileName$5,
											lineNumber: 289,
											columnNumber: 17
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$5,
									lineNumber: 280,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$5,
								lineNumber: 278,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 231,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center justify-between gap-2 pt-1",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "inline-flex flex-wrap items-center gap-1.5",
							role: "group",
							"aria-label": "Availability filter",
							children: [/* @__PURE__ */ jsxDEV("span", {
								className: "text-[11px] font-semibold text-slate-600 mr-0.5",
								children: "Availability:"
							}, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 296,
								columnNumber: 15
							}, this), [
								{
									id: "all",
									label: "All"
								},
								{
									id: "available",
									label: "Available Now"
								},
								{
									id: "busy",
									label: "Busy"
								}
							].map((opt) => /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								"aria-pressed": availabilityFilter === opt.id,
								onClick: () => setAvailabilityFilter(opt.id),
								className: `px-2.5 py-1 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${availabilityFilter === opt.id ? "bg-teal-700 text-white border-teal-700" : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"}`,
								children: opt.label
							}, opt.id, false, {
								fileName: _jsxFileName$5,
								lineNumber: 304,
								columnNumber: 17
							}, this))]
						}, void 0, true, {
							fileName: _jsxFileName$5,
							lineNumber: 295,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							"aria-pressed": verifiedOnly,
							onClick: () => setVerifiedOnly((v) => !v),
							className: `inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${verifiedOnly ? "bg-emerald-700 text-white border-emerald-700" : "bg-white text-slate-700 border-slate-200 hover:border-emerald-600"}`,
							children: [/* @__PURE__ */ jsxDEV(BadgeCheck, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 330,
								columnNumber: 15
							}, this), "Verified Only"]
						}, void 0, true, {
							fileName: _jsxFileName$5,
							lineNumber: 320,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 294,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$5,
				lineNumber: 205,
				columnNumber: 7
			}, this),
			showMap && /* @__PURE__ */ jsxDEV(Suspense, {
				fallback: /* @__PURE__ */ jsxDEV("div", { className: "h-[340px] rounded-2xl bg-slate-100 border border-slate-200 animate-pulse" }, void 0, false, {
					fileName: _jsxFileName$5,
					lineNumber: 340,
					columnNumber: 13
				}, this),
				children: /* @__PURE__ */ jsxDEV(LiveTrackingMap, {
					isAuthenticated,
					city,
					area,
					customerCoords,
					mapPins,
					reviews,
					activeTrackedJob,
					allWorkers: workers,
					preferredWorkerId,
					activePinWorkerId,
					onSelectPinWorker: (id) => setActivePinWorkerId(id),
					onSelectLocation,
					onRequestWorker: onSelectPreferredWorker,
					onViewProfile: (w) => setInspectWorker(w),
					onMessageWorker
				}, void 0, false, {
					fileName: _jsxFileName$5,
					lineNumber: 343,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$5,
				lineNumber: 338,
				columnNumber: 9
			}, this),
			!isAuthenticated && /* @__PURE__ */ jsxDEV("div", {
				className: "px-3.5 py-2.5 rounded-xl bg-teal-50/70 border border-teal-200 flex flex-wrap items-center justify-between gap-2 text-xs text-teal-950",
				children: [/* @__PURE__ */ jsxDEV("span", { children: "Exploring live registered workers and verified customer ratings in real time. Sign in only when publishing a request or messaging directly." }, void 0, false, {
					fileName: _jsxFileName$5,
					lineNumber: 365,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("button", {
					type: "button",
					onClick: onPromptSignIn,
					className: "font-semibold text-teal-800 hover:underline whitespace-nowrap shrink-0",
					children: "Sign In / Create Account"
				}, void 0, false, {
					fileName: _jsxFileName$5,
					lineNumber: 369,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$5,
				lineNumber: 364,
				columnNumber: 9
			}, this),
			loading ? /* @__PURE__ */ jsxDEV("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ jsxDEV("div", { className: "h-20 rounded-xl bg-slate-100 animate-pulse" }, void 0, false, {
					fileName: _jsxFileName$5,
					lineNumber: 381,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("div", { className: "h-20 rounded-xl bg-slate-100 animate-pulse" }, void 0, false, {
					fileName: _jsxFileName$5,
					lineNumber: 382,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$5,
				lineNumber: 380,
				columnNumber: 9
			}, this) : rankedWorkers.length === 0 ? /* @__PURE__ */ jsxDEV("div", {
				className: "py-4 text-center space-y-3",
				children: [
					/* @__PURE__ */ jsxDEV(MapPin, { className: "w-6 h-6 text-slate-400 mx-auto" }, void 0, false, {
						fileName: _jsxFileName$5,
						lineNumber: 386,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ jsxDEV("p", {
							className: "text-sm font-semibold text-slate-900",
							children: workers.length === 0 ? "No registered workers in live Firestore yet" : `No matching ${verifiedOnly ? "verified " : ""}${activeServiceDef ? activeServiceDef.nameEn.toLowerCase() : "skilled worker"} profiles${onlyMatchingArea && (area || city) ? ` in ${area || city}` : ""}`
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 388,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-slate-600 max-w-md mx-auto",
							children: workers.length === 0 ? "You can still build your task, attach repair photos, preview sample requests below, or register as a skilled worker." : "Try widening your area, resetting your filters, or post your work request so nearby workers can send offers directly."
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 395,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 387,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center justify-center gap-2",
						children: [workers.length > 0 && hasExtraFilters && /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: handleResetFilters,
							className: "px-3.5 py-2 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg hover:bg-teal-100",
							children: "Show All Workers"
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 403,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: onSwitchToWorkerSetup,
							className: "px-3.5 py-2 text-xs font-semibold text-slate-700 bg-[#FAFAF9] border border-slate-300 rounded-lg hover:bg-white",
							children: "Register as a Worker"
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 411,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 401,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$5,
				lineNumber: 385,
				columnNumber: 9
			}, this) : /* @__PURE__ */ jsxDEV("div", {
				className: "divide-y divide-slate-200",
				children: rankedWorkers.map((worker) => {
					const stats = computeWorkerStats(worker.uid, reviews);
					const completionSummary = computeWorkerCompletionSummary({
						completedJobsCount: worker.completedJobsCount,
						cancelledJobsCount: worker.cancelledJobsCount
					});
					const recentReviews = getWorkerRecentReviews(worker.uid, reviews);
					const isSelected = preferredWorkerId === worker.uid;
					const latestWithComment = recentReviews.find((r) => Boolean(r.comment));
					const isReviewsExpanded = Boolean(expandedReviewsIds[worker.uid]);
					return /* @__PURE__ */ jsxDEV("article", {
						className: "py-4 first:pt-0 last:pb-0 space-y-3",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "space-y-1.5 min-w-0",
								children: [
									/* @__PURE__ */ jsxDEV("div", {
										className: "flex flex-wrap items-center gap-x-2 gap-y-1",
										children: [
											/* @__PURE__ */ jsxDEV("h3", {
												className: "text-sm font-bold text-slate-900",
												children: worker.displayName
											}, void 0, false, {
												fileName: _jsxFileName$5,
												lineNumber: 438,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV(VerifiedWorkerBadge, {
												worker,
												size: "sm"
											}, void 0, false, {
												fileName: _jsxFileName$5,
												lineNumber: 439,
												columnNumber: 23
											}, this),
											worker.workerTitle && /* @__PURE__ */ jsxDEV("span", {
												className: "text-xs font-medium text-teal-800",
												children: ["· ", worker.workerTitle]
											}, void 0, true, {
												fileName: _jsxFileName$5,
												lineNumber: 441,
												columnNumber: 25
											}, this),
											/* @__PURE__ */ jsxDEV("span", {
												className: "text-xs text-slate-500",
												children: [
													"· ",
													SERVICE_BY_ID[worker.primaryTrade]?.nameEn,
													" · ",
													worker.experienceYears,
													" yrs exp"
												]
											}, void 0, true, {
												fileName: _jsxFileName$5,
												lineNumber: 445,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("span", {
												className: `text-xs font-semibold ${worker.isAvailable ? "text-teal-700" : "text-slate-500"}`,
												children: ["· ", worker.isAvailable ? "Available Now" : "Busy"]
											}, void 0, true, {
												fileName: _jsxFileName$5,
												lineNumber: 449,
												columnNumber: 23
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName$5,
										lineNumber: 437,
										columnNumber: 21
									}, this),
									isWorkerVerifiedBadge(worker) && worker.certificationTitle ? /* @__PURE__ */ jsxDEV("p", {
										className: "text-[11px] font-medium text-emerald-800",
										children: ["Credentials Verified: ", worker.certificationTitle]
									}, void 0, true, {
										fileName: _jsxFileName$5,
										lineNumber: 459,
										columnNumber: 23
									}, this) : null,
									/* @__PURE__ */ jsxDEV("div", {
										className: "flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-slate-600",
										children: [
											/* @__PURE__ */ jsxDEV("span", {
												"data-testid": `worker-card-rating-${worker.uid}`,
												className: "inline-flex items-center px-2 py-0.5 rounded-lg bg-amber-50/80 border border-amber-200/80",
												children: /* @__PURE__ */ jsxDEV(StarRating, {
													rating: stats.averageRating,
													reviewCount: stats.reviewCount,
													size: "sm",
													emptyLabel: "New worker",
													onClick: () => setInspectWorker(worker)
												}, void 0, false, {
													fileName: _jsxFileName$5,
													lineNumber: 469,
													columnNumber: 25
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName$5,
												lineNumber: 465,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("span", { children: worker.locationName || `${worker.area}, ${worker.city}` }, void 0, false, {
												fileName: _jsxFileName$5,
												lineNumber: 477,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("span", {
												"aria-hidden": "true",
												children: "·"
											}, void 0, false, {
												fileName: _jsxFileName$5,
												lineNumber: 478,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("span", {
												className: "font-mono-tabular font-semibold text-slate-800",
												children: ["Base ", formatCurrencyRs(worker.baseRate)]
											}, void 0, true, {
												fileName: _jsxFileName$5,
												lineNumber: 479,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("span", {
												"aria-hidden": "true",
												children: "·"
											}, void 0, false, {
												fileName: _jsxFileName$5,
												lineNumber: 482,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("span", {
												className: "font-mono-tabular font-medium text-slate-700",
												children: completionSummary.label
											}, void 0, false, {
												fileName: _jsxFileName$5,
												lineNumber: 483,
												columnNumber: 23
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName$5,
										lineNumber: 464,
										columnNumber: 21
									}, this),
									latestWithComment?.comment && !isReviewsExpanded && /* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-slate-600 italic line-clamp-1",
										children: [
											"“",
											latestWithComment.comment,
											"” — ",
											latestWithComment.customerName
										]
									}, void 0, true, {
										fileName: _jsxFileName$5,
										lineNumber: 489,
										columnNumber: 23
									}, this),
									worker.bio && /* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-slate-500 line-clamp-2",
										children: worker.bio
									}, void 0, false, {
										fileName: _jsxFileName$5,
										lineNumber: 495,
										columnNumber: 23
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$5,
								lineNumber: 436,
								columnNumber: 19
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-wrap items-center gap-2 shrink-0",
								children: [
									user?.emailVerified && user.uid !== worker.uid && /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										disabled: togglingFavoriteId === worker.uid,
										"aria-pressed": favoriteIds.includes(worker.uid),
										"aria-label": favoriteIds.includes(worker.uid) ? `Remove ${worker.displayName} from favorites` : `Save ${worker.displayName} to favorites`,
										onClick: () => void handleToggleFavorite(worker.uid),
										className: `p-2 rounded-xl border transition-colors ${favoriteIds.includes(worker.uid) ? "bg-rose-50 border-rose-200 text-rose-700" : "bg-[#FAFAF9] border-slate-300 text-slate-500 hover:text-rose-700 hover:border-rose-300"}`,
										children: /* @__PURE__ */ jsxDEV(Heart, { className: `w-4 h-4 ${favoriteIds.includes(worker.uid) ? "fill-rose-600 text-rose-600" : ""}` }, void 0, false, {
											fileName: _jsxFileName$5,
											lineNumber: 517,
											columnNumber: 25
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName$5,
										lineNumber: 501,
										columnNumber: 23
									}, this),
									/* @__PURE__ */ jsxDEV("button", {
										type: "button",
										"aria-expanded": isReviewsExpanded,
										onClick: () => toggleInlineReviews(worker.uid),
										className: "inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-[#FAFAF9] border border-slate-300 hover:border-teal-700 whitespace-nowrap shrink-0",
										children: [/* @__PURE__ */ jsxDEV("span", { children: [
											"Reviews (",
											stats.reviewCount,
											")"
										] }, void 0, true, {
											fileName: _jsxFileName$5,
											lineNumber: 531,
											columnNumber: 23
										}, this), isReviewsExpanded ? /* @__PURE__ */ jsxDEV(ChevronUp, { className: "w-3.5 h-3.5" }, void 0, false, {
											fileName: _jsxFileName$5,
											lineNumber: 533,
											columnNumber: 25
										}, this) : /* @__PURE__ */ jsxDEV(ChevronDown, { className: "w-3.5 h-3.5" }, void 0, false, {
											fileName: _jsxFileName$5,
											lineNumber: 535,
											columnNumber: 25
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$5,
										lineNumber: 525,
										columnNumber: 21
									}, this),
									onMessageWorker && /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => onMessageWorker(worker),
										className: "inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 hover:bg-teal-100 whitespace-nowrap shrink-0",
										children: [/* @__PURE__ */ jsxDEV(MessageSquare, { className: "w-3.5 h-3.5" }, void 0, false, {
											fileName: _jsxFileName$5,
											lineNumber: 545,
											columnNumber: 25
										}, this), "Message"]
									}, void 0, true, {
										fileName: _jsxFileName$5,
										lineNumber: 540,
										columnNumber: 23
									}, this),
									/* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => {
											setActivePinWorkerId(worker.uid);
											onSelectPreferredWorker(worker);
										},
										className: `inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${isSelected ? "bg-teal-700 text-white" : "bg-teal-700 text-white hover:bg-teal-800"}`,
										children: [/* @__PURE__ */ jsxDEV(UserCheck, { className: "w-3.5 h-3.5" }, void 0, false, {
											fileName: _jsxFileName$5,
											lineNumber: 562,
											columnNumber: 23
										}, this), isSelected ? "Selected" : "Request Worker"]
									}, void 0, true, {
										fileName: _jsxFileName$5,
										lineNumber: 550,
										columnNumber: 21
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$5,
								lineNumber: 499,
								columnNumber: 19
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$5,
							lineNumber: 435,
							columnNumber: 17
						}, this), isReviewsExpanded && /* @__PURE__ */ jsxDEV("div", {
							className: "p-3.5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-3",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ jsxDEV("span", {
										className: "text-xs font-bold text-slate-900",
										children: ["Customer Reviews for ", worker.displayName]
									}, void 0, true, {
										fileName: _jsxFileName$5,
										lineNumber: 573,
										columnNumber: 25
									}, this), /* @__PURE__ */ jsxDEV(StarRating, {
										rating: stats.averageRating,
										reviewCount: stats.reviewCount,
										size: "xs",
										emptyLabel: "No reviews yet"
									}, void 0, false, {
										fileName: _jsxFileName$5,
										lineNumber: 576,
										columnNumber: 25
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$5,
									lineNumber: 572,
									columnNumber: 23
								}, this), /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => setInspectWorker(worker),
									className: "text-xs font-semibold text-teal-700 hover:underline whitespace-nowrap",
									children: "Open Full Profile & All Reviews"
								}, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 583,
									columnNumber: 23
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$5,
								lineNumber: 571,
								columnNumber: 21
							}, this), recentReviews.length === 0 ? /* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-500",
								children: "No reviews yet. Verified customer reviews appear here once completed jobs are rated."
							}, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 593,
								columnNumber: 23
							}, this) : /* @__PURE__ */ jsxDEV("div", {
								className: "space-y-2",
								children: recentReviews.slice(0, 3).map((review) => /* @__PURE__ */ jsxDEV("div", {
									className: "p-3 rounded-lg bg-white border border-slate-200 space-y-1",
									children: [/* @__PURE__ */ jsxDEV("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ jsxDEV("div", {
											className: "flex flex-wrap items-center gap-1.5 text-xs",
											children: [
												/* @__PURE__ */ jsxDEV("span", {
													className: "font-bold text-slate-900",
													children: review.customerName
												}, void 0, false, {
													fileName: _jsxFileName$5,
													lineNumber: 606,
													columnNumber: 33
												}, this),
												/* @__PURE__ */ jsxDEV("span", {
													className: "text-slate-400",
													"aria-hidden": "true",
													children: "·"
												}, void 0, false, {
													fileName: _jsxFileName$5,
													lineNumber: 609,
													columnNumber: 33
												}, this),
												/* @__PURE__ */ jsxDEV("span", {
													className: "text-slate-600",
													children: SERVICE_BY_ID[review.serviceType]?.nameEn || "Service"
												}, void 0, false, {
													fileName: _jsxFileName$5,
													lineNumber: 612,
													columnNumber: 33
												}, this),
												/* @__PURE__ */ jsxDEV("span", {
													className: "text-slate-400",
													"aria-hidden": "true",
													children: "·"
												}, void 0, false, {
													fileName: _jsxFileName$5,
													lineNumber: 615,
													columnNumber: 33
												}, this),
												/* @__PURE__ */ jsxDEV("span", {
													className: "text-[11px] text-slate-500",
													children: formatReviewDateLabel(review.createdAt)
												}, void 0, false, {
													fileName: _jsxFileName$5,
													lineNumber: 618,
													columnNumber: 33
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName$5,
											lineNumber: 605,
											columnNumber: 31
										}, this), /* @__PURE__ */ jsxDEV(StarRating, {
											rating: review.rating,
											size: "xs",
											showCount: false
										}, void 0, false, {
											fileName: _jsxFileName$5,
											lineNumber: 622,
											columnNumber: 31
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$5,
										lineNumber: 604,
										columnNumber: 29
									}, this), review.comment ? /* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-slate-700 leading-relaxed",
										children: review.comment
									}, void 0, false, {
										fileName: _jsxFileName$5,
										lineNumber: 625,
										columnNumber: 31
									}, this) : /* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-slate-400 italic",
										children: "Rated without written comment."
									}, void 0, false, {
										fileName: _jsxFileName$5,
										lineNumber: 629,
										columnNumber: 31
									}, this)]
								}, review.jobId, true, {
									fileName: _jsxFileName$5,
									lineNumber: 600,
									columnNumber: 27
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 598,
								columnNumber: 23
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$5,
							lineNumber: 570,
							columnNumber: 19
						}, this)]
					}, worker.uid, true, {
						fileName: _jsxFileName$5,
						lineNumber: 434,
						columnNumber: 15
					}, this);
				})
			}, void 0, false, {
				fileName: _jsxFileName$5,
				lineNumber: 421,
				columnNumber: 9
			}, this),
			inspectWorker && /* @__PURE__ */ jsxDEV(Suspense, {
				fallback: null,
				children: /* @__PURE__ */ jsxDEV(WorkerProfileModal, {
					worker: inspectWorker,
					reviews,
					customerJobs,
					isPreferred: preferredWorkerId === inspectWorker.uid,
					onClose: () => setInspectWorker(null),
					onRequestWorker: (w) => {
						setActivePinWorkerId(w.uid);
						onSelectPreferredWorker(w);
					},
					onMessageWorker
				}, void 0, false, {
					fileName: _jsxFileName$5,
					lineNumber: 647,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$5,
				lineNumber: 646,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$5,
		lineNumber: 153,
		columnNumber: 5
	}, this);
}
// src/components/SuccessCheckmarkAnimation.tsx
var _jsxFileName$4 = "/app/applet/src/components/SuccessCheckmarkAnimation.tsx";
var SIZE_CLASSES = {
	sm: "w-7 h-7",
	md: "w-11 h-11",
	lg: "w-14 h-14"
};
function SuccessCheckmarkAnimation({ size = "md", className = "" }) {
	const sizeCls = SIZE_CLASSES[size];
	return /* @__PURE__ */ jsxDEV("span", {
		className: `inline-flex items-center justify-center rounded-full bg-emerald-50 text-teal-700 shrink-0 animate-kaam-success-pop ${sizeCls} ${className}`,
		"aria-hidden": "true",
		children: /* @__PURE__ */ jsxDEV("svg", {
			viewBox: "0 0 56 56",
			fill: "none",
			className: "w-full h-full",
			children: [/* @__PURE__ */ jsxDEV("circle", {
				cx: "28",
				cy: "28",
				r: "25",
				stroke: "currentColor",
				strokeWidth: "3",
				strokeLinecap: "round",
				className: "text-teal-600 animate-kaam-check-circle"
			}, void 0, false, {
				fileName: _jsxFileName$4,
				lineNumber: 23,
				columnNumber: 9
			}, this), /* @__PURE__ */ jsxDEV("path", {
				d: "M17.5 28.5L24.5 35.5L39 21",
				stroke: "currentColor",
				strokeWidth: "3.5",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				className: "text-teal-700 animate-kaam-check-mark"
			}, void 0, false, {
				fileName: _jsxFileName$4,
				lineNumber: 32,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$4,
			lineNumber: 22,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$4,
		lineNumber: 18,
		columnNumber: 5
	}, this);
}
// src/components/CustomerJobBuilder.tsx
var _jsxFileName$3 = "/app/applet/src/components/CustomerJobBuilder.tsx";
var DRAFT_STORAGE_KEY = "kaam_pending_job_draft_v1";
function CustomerJobBuilder({ selectedService, onSelectService, city, onCityChange, area, onAreaChange, preferredWorker, onClearPreferredWorker, prefillDraft = null, prefillTick = 0, onRequireLogin, onRequireSignup, onJobCreated }) {
	const { user, userAccount, saveSavedPlaces } = useAuth();
	const serviceDef = SERVICE_BY_ID[selectedService] || SERVICE_CATALOG[0];
	const cityNeighborhoods = getAreasForCity(city || "Lahore");
	const savedPlaces = userAccount?.savedPlaces || [];
	const [customServiceName, setCustomServiceName] = useState("");
	const [scopeItems, setScopeItems] = useState([serviceDef.quickTasks[0]]);
	const [customTask, setCustomTask] = useState("");
	const [description, setDescription] = useState("");
	const [urgency, setUrgency] = useState("now");
	const [scheduledFor, setScheduledFor] = useState("");
	const [timeWindow, setTimeWindow] = useState("morning");
	const [recurrence, setRecurrence] = useState("once");
	const [issuePhotoDataUrls, setIssuePhotoDataUrls] = useState([]);
	const [photoDragActive, setPhotoDragActive] = useState(false);
	const [photoUploadError, setPhotoUploadError] = useState("");
	const [uploadingPhoto, setUploadingPhoto] = useState(false);
	const [voiceNoteDataUrl, setVoiceNoteDataUrl] = useState("");
	const [voiceNoteDurationSec, setVoiceNoteDurationSec] = useState(0);
	const [offeredPrice, setOfferedPrice] = useState(serviceDef.suggestedStartPrice);
	const [address, setAddress] = useState("");
	const [phone, setPhone] = useState("");
	const [contactNotes, setContactNotes] = useState("");
	const [siteAccessConfirmed, setSiteAccessConfirmed] = useState(false);
	const [equipmentReadyConfirmed, setEquipmentReadyConfirmed] = useState(false);
	const [readinessNote, setReadinessNote] = useState("");
	const [geoMessage, setGeoMessage] = useState("");
	const [detectedCoords, setDetectedCoords] = useState(null);
	const [selectedPlaceId, setSelectedPlaceId] = useState("");
	const [showSavePlaceForm, setShowSavePlaceForm] = useState(false);
	const [savePlaceLabel, setSavePlaceLabel] = useState("");
	const [savePlaceError, setSavePlaceError] = useState("");
	const [savingPlace, setSavingPlace] = useState(false);
	const [errors, setErrors] = useState({});
	const [submitError, setSubmitError] = useState("");
	const [submitting, setSubmitting] = useState(false);
	const [lastSubmission, setLastSubmission] = useState(null);
	const [showPostedCheck, setShowPostedCheck] = useState(false);
	const lastAutoPhoneRef = useRef("");
	const lastAutoAddressRef = useRef("");
	const lastAutoAreaRef = useRef("");
	const activePreset = selectedService === "other" ? OTHER_PRESET_SERVICES.find((p) => p.name.toLowerCase() === customServiceName.trim().toLowerCase()) : void 0;
	const quickTaskSuggestions = activePreset ? activePreset.quickTasks : serviceDef.quickTasks;
	useEffect(() => {
		try {
			const saved = parseJobDraftFromStorage(sessionStorage.getItem(DRAFT_STORAGE_KEY));
			if (saved) {
				if (saved.serviceType && SERVICE_BY_ID[saved.serviceType]) onSelectService(saved.serviceType);
				if (typeof saved.customServiceName === "string") setCustomServiceName(saved.customServiceName);
				if (Array.isArray(saved.scopeItems) && saved.scopeItems.length > 0) setScopeItems(saved.scopeItems);
				if (typeof saved.description === "string") setDescription(saved.description);
				if (typeof saved.city === "string" && saved.city) onCityChange(saved.city);
				if (typeof saved.area === "string" && saved.area) onAreaChange(saved.area);
				if (saved.urgency) setUrgency(saved.urgency);
				if (typeof saved.scheduledFor === "string") setScheduledFor(saved.scheduledFor);
				if (saved.timeWindow) setTimeWindow(saved.timeWindow);
				if (saved.recurrence) setRecurrence(saved.recurrence);
				if (typeof saved.offeredPrice === "number") setOfferedPrice(saved.offeredPrice);
				if (typeof saved.address === "string") setAddress(saved.address);
				if (typeof saved.phone === "string") setPhone(saved.phone);
				if (typeof saved.contactNotes === "string") setContactNotes(saved.contactNotes);
				if (typeof saved.siteAccessConfirmed === "boolean") setSiteAccessConfirmed(saved.siteAccessConfirmed);
				if (typeof saved.equipmentReadyConfirmed === "boolean") setEquipmentReadyConfirmed(saved.equipmentReadyConfirmed);
				if (typeof saved.readinessNote === "string") setReadinessNote(saved.readinessNote);
				if (Array.isArray(saved.issuePhotoDataUrls) && saved.issuePhotoDataUrls.length > 0) setIssuePhotoDataUrls(saved.issuePhotoDataUrls);
			}
		} catch {}
	}, []);
	useEffect(() => {
		if (!prefillTick || !prefillDraft) return;
		if (prefillDraft.serviceType && SERVICE_BY_ID[prefillDraft.serviceType]) onSelectService(prefillDraft.serviceType);
		if (typeof prefillDraft.customServiceName === "string") setCustomServiceName(prefillDraft.customServiceName);
		if (Array.isArray(prefillDraft.scopeItems) && prefillDraft.scopeItems.length > 0) setScopeItems(prefillDraft.scopeItems);
		if (typeof prefillDraft.description === "string") setDescription(prefillDraft.description);
		if (typeof prefillDraft.city === "string" && prefillDraft.city) onCityChange(prefillDraft.city);
		if (typeof prefillDraft.area === "string" && prefillDraft.area) onAreaChange(prefillDraft.area);
		if (prefillDraft.urgency) setUrgency(prefillDraft.urgency);
		if (typeof prefillDraft.offeredPrice === "number") setOfferedPrice(prefillDraft.offeredPrice);
		if (typeof prefillDraft.siteAccessConfirmed === "boolean") setSiteAccessConfirmed(prefillDraft.siteAccessConfirmed);
		if (typeof prefillDraft.equipmentReadyConfirmed === "boolean") setEquipmentReadyConfirmed(prefillDraft.equipmentReadyConfirmed);
		if (typeof prefillDraft.readinessNote === "string") setReadinessNote(prefillDraft.readinessNote);
		setErrors({});
	}, [prefillTick]);
	useEffect(() => {
		if (!userAccount) return;
		if (userAccount.phone && userAccount.phone !== lastAutoPhoneRef.current) {
			lastAutoPhoneRef.current = userAccount.phone;
			setPhone((prev) => prev || userAccount.phone || "");
		}
		if (userAccount.address && userAccount.address !== lastAutoAddressRef.current) {
			lastAutoAddressRef.current = userAccount.address;
			setAddress((prev) => prev || userAccount.address || "");
		}
		if (userAccount.defaultArea && userAccount.defaultArea !== lastAutoAreaRef.current) {
			lastAutoAreaRef.current = userAccount.defaultArea;
			if (!area) onAreaChange(userAccount.defaultArea);
		}
	}, [
		userAccount,
		area,
		onAreaChange
	]);
	useEffect(() => {
		if (!showPostedCheck) return;
		const timer = window.setTimeout(() => setShowPostedCheck(false), 3200);
		return () => window.clearTimeout(timer);
	}, [showPostedCheck]);
	const handleServicePick = (tradeId) => {
		onSelectService(tradeId);
		const nextService = SERVICE_BY_ID[tradeId] || SERVICE_CATALOG[0];
		if (tradeId !== "other") setCustomServiceName("");
		setScopeItems([nextService.quickTasks[0]]);
		setOfferedPrice(nextService.suggestedStartPrice);
		setErrors({});
	};
	const handleOtherPresetPick = (presetName) => {
		const preset = OTHER_PRESET_SERVICES.find((p) => p.name === presetName);
		setCustomServiceName(presetName);
		if (preset) {
			setScopeItems([preset.quickTasks[0]]);
			setOfferedPrice(preset.suggestedStartPrice);
		}
		setErrors((prev) => {
			const next = { ...prev };
			delete next.customServiceName;
			return next;
		});
	};
	const toggleQuickTask = (task) => {
		setScopeItems((prev) => {
			if (prev.includes(task)) return prev.filter((item) => item !== task);
			if (prev.length >= 10) return prev;
			return [...prev, task];
		});
	};
	const handleAddCustomTask = () => {
		const clean = customTask.trim();
		if (!clean) return;
		if (scopeItems.length >= 10) return;
		if (!scopeItems.includes(clean)) setScopeItems((prev) => [...prev, clean]);
		setCustomTask("");
	};
	const handleApplySavedPlace = (place) => {
		onCityChange(place.city);
		onAreaChange(place.area);
		if (place.address) setAddress(place.address);
		if (typeof place.lat === "number" && typeof place.lng === "number") setDetectedCoords({
			lat: place.lat,
			lng: place.lng
		});
		setSelectedPlaceId(place.id);
		setGeoMessage(`Loaded saved place "${place.label}" (${place.area}, ${place.city}).`);
	};
	const handleSaveCurrentPlace = async () => {
		setSavePlaceError("");
		if (!user?.emailVerified) {
			setSavePlaceError("Please verify your email before saving favorite places.");
			return;
		}
		if (savedPlaces.length >= 6) {
			setSavePlaceError(`You can save up to 6 places on your account.`);
			return;
		}
		const check = validateSavedPlaceInput({
			label: savePlaceLabel,
			city,
			area,
			address
		});
		if (!check.valid || !check.sanitized) {
			setSavePlaceError(check.error || "Enter a place label, city, and neighborhood.");
			return;
		}
		setSavingPlace(true);
		try {
			const next = upsertSavedPlace(savedPlaces, {
				id: `pl_${Date.now().toString(36)}`,
				...check.sanitized,
				...detectedCoords ? {
					lat: detectedCoords.lat,
					lng: detectedCoords.lng
				} : {}
			});
			await saveSavedPlaces(next);
			setSavePlaceLabel("");
			setShowSavePlaceForm(false);
			setGeoMessage(`Saved "${check.sanitized.label}" to your quick-pick places.`);
		} catch (err) {
			setSavePlaceError(err instanceof Error ? err.message : "Unable to save this place.");
		} finally {
			setSavingPlace(false);
		}
	};
	const handleDetectLocation = () => {
		if (!navigator.geolocation) {
			setGeoMessage("Browser location is not supported on this device. Please type your area.");
			return;
		}
		setGeoMessage("Checking location coordinates...");
		navigator.geolocation.getCurrentPosition((pos) => {
			const rawLat = Number(pos.coords.latitude.toFixed(5));
			const rawLng = Number(pos.coords.longitude.toFixed(5));
			setDetectedCoords({
				lat: rawLat,
				lng: rawLng
			});
			if (!area.trim()) onAreaChange(`GPS Area (${rawLat.toFixed(3)}, ${rawLng.toFixed(3)})`);
			setGeoMessage(`GPS coordinates attached (${rawLat.toFixed(4)}, ${rawLng.toFixed(4)}). Confirm your neighborhood name above.`);
		}, () => {
			setGeoMessage("Location permission declined. Please enter your city and area manually.");
		}, { timeout: 8e3 });
	};
	const processIssuePhotoFiles = async (files) => {
		if (files.length === 0) return;
		setPhotoUploadError("");
		setUploadingPhoto(true);
		try {
			const remainingSlots = Math.max(0, 2 - issuePhotoDataUrls.length);
			const nextPhotos = [];
			for (const file of files.slice(0, remainingSlots)) {
				const compressed = await compressTaskPhotoFile(file);
				nextPhotos.push(compressed);
			}
			if (nextPhotos.length > 0) setIssuePhotoDataUrls((prev) => [...prev, ...nextPhotos].slice(0, 2));
		} catch (err) {
			setPhotoUploadError(err instanceof Error ? err.message : "Unable to attach issue photo.");
		} finally {
			setUploadingPhoto(false);
		}
	};
	const handleIssuePhotoChange = async (e) => {
		const files = Array.from(e.target.files || []);
		e.target.value = "";
		await processIssuePhotoFiles(files);
	};
	const handlePhotoDrop = async (e) => {
		e.preventDefault();
		setPhotoDragActive(false);
		if (issuePhotoDataUrls.length >= 2 || uploadingPhoto) return;
		const files = Array.from(e.dataTransfer.files || []).filter((f) => f.type.startsWith("image/"));
		await processIssuePhotoFiles(files);
	};
	const persistSelectionDraft = () => {
		const draftPayload = {
			serviceType: selectedService,
			customServiceName,
			scopeItems,
			description,
			city,
			area,
			urgency,
			scheduledFor,
			timeWindow,
			recurrence,
			offeredPrice,
			address,
			phone,
			contactNotes,
			siteAccessConfirmed,
			equipmentReadyConfirmed,
			readinessNote,
			issuePhotoDataUrls
		};
		try {
			sessionStorage.setItem(DRAFT_STORAGE_KEY, serializeJobDraftForStorage(draftPayload));
		} catch {
			try {
				sessionStorage.setItem(DRAFT_STORAGE_KEY, serializeJobDraftForStorage({
					...draftPayload,
					issuePhotoDataUrls: []
				}));
			} catch {}
		}
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		setSubmitError("");
		if (!user) {
			persistSelectionDraft();
			onRequireLogin();
			return;
		}
		const validation = validateJobDraft({
			serviceType: selectedService,
			customServiceName,
			scopeItems,
			description,
			city,
			area,
			offeredPrice,
			address,
			phone,
			siteAccessConfirmed,
			equipmentReadyConfirmed,
			readinessNote
		});
		if (!validation.valid) {
			setErrors(validation.errors);
			return;
		}
		setErrors({});
		if (!user.emailVerified) {
			setSubmitError("Please verify your email address (or sign in with Google) before posting a work request.");
			return;
		}
		setSubmitting(true);
		try {
			const title = buildStructuredJobTitle(selectedService, scopeItems, customServiceName);
			const jobId = await createServiceJob({
				customerId: user.uid,
				customerName: userAccount?.displayName || user.displayName || "Customer",
				serviceType: selectedService,
				customServiceName,
				title,
				scopeItems,
				description,
				city,
				area,
				lat: detectedCoords?.lat,
				lng: detectedCoords?.lng,
				locationName: area.trim() ? `${area.trim()}, ${city.trim()}` : city.trim(),
				urgency,
				scheduledFor: urgency === "scheduled" ? scheduledFor : "",
				timeWindow,
				recurrence,
				issuePhotoDataUrls,
				voiceNoteDataUrl,
				voiceNoteDurationSec,
				offeredPrice,
				preferredWorkerId: preferredWorker?.uid || "",
				address,
				phone,
				contactNotes,
				siteAccessConfirmed,
				equipmentReadyConfirmed,
				readinessNote
			});
			try {
				sessionStorage.removeItem(DRAFT_STORAGE_KEY);
			} catch {}
			const confirmation = buildTaskSubmissionConfirmation({
				jobId,
				title,
				city,
				area,
				offeredPrice,
				targetWorkerName: preferredWorker?.displayName
			});
			setDescription("");
			setContactNotes("");
			setIssuePhotoDataUrls([]);
			setVoiceNoteDataUrl("");
			setVoiceNoteDurationSec(0);
			setSiteAccessConfirmed(false);
			setEquipmentReadyConfirmed(false);
			setReadinessNote("");
			setLastSubmission(confirmation);
			setShowPostedCheck(true);
			onClearPreferredWorker();
			onJobCreated(jobId);
		} catch (err) {
			setSubmitError(err instanceof Error ? err.message : "Could not publish your request. Please try again.");
		} finally {
			setSubmitting(false);
		}
	};
	const activeServiceLabel = selectedService === "other" ? customServiceName.trim() || "Other Service" : serviceDef.nameEn;
	const fairPriceHint = computeFairPriceHint(selectedService, scopeItems.length, offeredPrice, customServiceName);
	const shortLabel = {
		plumber: "Plumber",
		carpenter: "Carpenter",
		cleaner: "Cleaning",
		ironer: "Ironman",
		electrician: "Electrician",
		painter: "Painter",
		ac_repair: "AC Repair",
		handyman: "Handyman",
		other: "Other"
	};
	return /* @__PURE__ */ jsxDEV("form", {
		id: "task-creation-form",
		onSubmit: handleSubmit,
		noValidate: true,
		className: "bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-7 scroll-mt-24",
		children: [
			/* @__PURE__ */ jsxDEV("div", {
				className: "space-y-1.5 border-b border-slate-200 pb-5",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4",
					children: [/* @__PURE__ */ jsxDEV("h2", {
						className: "text-xl font-bold text-slate-900",
						children: "Post a Service Request"
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 581,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("span", {
						className: "font-urdu text-lg font-bold text-teal-700 whitespace-nowrap shrink-0",
						children: "کام پوسٹ کریں"
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 582,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 580,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("p", {
					className: "text-sm text-slate-600",
					children: user ? "Select your trade, tick required tasks, attach photos, and set your Rupee budget." : "Build your task request, attach repair photos, and review fair pricing before signing in to publish."
				}, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 586,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$3,
				lineNumber: 579,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ jsxDEV("span", {
					className: "block text-sm font-semibold text-slate-800",
					children: "Selected Service Category"
				}, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 595,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5",
					children: SERVICE_CATALOG.map((service) => {
						const active = selectedService === service.id;
						return /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => handleServicePick(service.id),
							className: `p-2.5 sm:p-3 rounded-xl border text-left transition-colors flex flex-col gap-1.5 ${active ? "border-teal-700 bg-teal-50 text-teal-950" : "border-slate-200 bg-[#FAFAF9] text-slate-700 hover:bg-white hover:border-slate-300"}`,
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ jsxDEV(TradeIcon, {
									trade: service.id,
									className: `w-4 h-4 shrink-0 ${active ? "text-teal-700" : "text-slate-500"}`
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 611,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("span", {
									className: "font-urdu text-xs font-semibold text-slate-600 whitespace-nowrap",
									children: service.nameUr
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 615,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 610,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("span", {
								className: "text-xs font-bold whitespace-nowrap",
								children: shortLabel[service.id]
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 619,
								columnNumber: 17
							}, this)]
						}, service.id, true, {
							fileName: _jsxFileName$3,
							lineNumber: 600,
							columnNumber: 15
						}, this);
					})
				}, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 596,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$3,
				lineNumber: 594,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", { children: [
				selectedService === "other" && /* @__PURE__ */ jsxDEV("div", {
					className: "p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-3",
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ jsxDEV("span", {
								className: "text-xs font-bold text-slate-800",
								children: "More Services — pick one or write your own below"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 631,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("span", {
								className: "font-urdu text-xs font-semibold text-teal-700",
								children: "مزید خدمات"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 634,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 630,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap gap-2",
							children: OTHER_PRESET_SERVICES.map((preset) => {
								const isPicked = customServiceName.trim().toLowerCase() === preset.name.toLowerCase();
								return /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => handleOtherPresetPick(preset.name),
									className: `px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${isPicked ? "bg-teal-700 text-white border-teal-700" : "bg-white text-slate-700 border-slate-200 hover:border-teal-600"}`,
									children: preset.name
								}, preset.name, false, {
									fileName: _jsxFileName$3,
									lineNumber: 642,
									columnNumber: 21
								}, this);
							})
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 637,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1.5",
							children: [
								/* @__PURE__ */ jsxDEV("label", {
									htmlFor: "custom-service-name",
									className: "block text-xs font-semibold text-slate-700",
									children: "Your Service Name (write any service if not listed above)"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 659,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ jsxDEV("input", {
									id: "custom-service-name",
									type: "text",
									maxLength: 80,
									"aria-invalid": Boolean(errors.customServiceName),
									"aria-describedby": errors.customServiceName ? "err-custom-service" : void 0,
									value: customServiceName,
									onChange: (e) => setCustomServiceName(e.target.value),
									placeholder: "e.g. RO Water Filter Technician, Sofa Upholstery, Locksmith...",
									className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 665,
									columnNumber: 17
								}, this),
								errors.customServiceName && /* @__PURE__ */ jsxDEV("p", {
									id: "err-custom-service",
									role: "alert",
									className: "text-xs text-rose-700",
									children: errors.customServiceName
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 677,
									columnNumber: 19
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 658,
							columnNumber: 15
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 629,
					columnNumber: 13
				}, this),
				preferredWorker && /* @__PURE__ */ jsxDEV("div", {
					className: "p-3.5 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-between gap-3 text-sm",
					children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("span", {
						className: "font-semibold text-teal-900",
						children: ["Requesting offer from ", preferredWorker.displayName]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 688,
						columnNumber: 17
					}, this), /* @__PURE__ */ jsxDEV("span", {
						className: "text-teal-700 ml-2",
						children: [
							"· ",
							preferredWorker.area,
							", ",
							preferredWorker.city
						]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 691,
						columnNumber: 17
					}, this)] }, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 687,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: onClearPreferredWorker,
						"aria-label": "Clear selected worker",
						className: "p-1 text-teal-800 hover:text-teal-950 rounded",
						children: /* @__PURE__ */ jsxDEV(X, { className: "w-4 h-4" }, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 701,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 695,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 686,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ jsxDEV("span", {
								className: "block text-sm font-bold text-slate-900",
								children: "Task Checklist"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 709,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-500",
								children: [
									"Select required work items (",
									scopeItems.length,
									"/10 selected) to help workers quote accurately"
								]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 710,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 708,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap gap-2",
							children: quickTaskSuggestions.map((task) => {
								const selected = scopeItems.includes(task);
								return /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => toggleQuickTask(task),
									className: `inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium transition-colors ${selected ? "border-teal-700 bg-teal-700 text-white" : "border-slate-200 bg-[#FAFAF9] text-slate-700 hover:border-slate-300"}`,
									children: [selected && /* @__PURE__ */ jsxDEV(Check, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
										fileName: _jsxFileName$3,
										lineNumber: 729,
										columnNumber: 34
									}, this), /* @__PURE__ */ jsxDEV("span", { children: task }, void 0, false, {
										fileName: _jsxFileName$3,
										lineNumber: 730,
										columnNumber: 21
									}, this)]
								}, task, true, {
									fileName: _jsxFileName$3,
									lineNumber: 719,
									columnNumber: 19
								}, this);
							})
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 715,
							columnNumber: 13
						}, this),
						scopeItems.filter((tItem) => !quickTaskSuggestions.includes(tItem)).length > 0 && /* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap gap-2 pt-1",
							children: scopeItems.filter((tItem) => !quickTaskSuggestions.includes(tItem)).map((custom) => /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => toggleQuickTask(custom),
								className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-teal-700 bg-teal-50 text-teal-900 text-xs font-medium",
								children: [/* @__PURE__ */ jsxDEV("span", { children: custom }, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 747,
									columnNumber: 23
								}, this), /* @__PURE__ */ jsxDEV(X, { className: "w-3 h-3" }, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 748,
									columnNumber: 23
								}, this)]
							}, custom, true, {
								fileName: _jsxFileName$3,
								lineNumber: 741,
								columnNumber: 21
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 737,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ jsxDEV("input", {
								type: "text",
								"aria-label": "Add custom work task",
								value: customTask,
								onChange: (e) => setCustomTask(e.target.value),
								onKeyDown: (e) => {
									if (e.key === "Enter") {
										e.preventDefault();
										handleAddCustomTask();
									}
								},
								placeholder: `Add another ${activeServiceLabel.toLowerCase()} task...`,
								className: "flex-1 px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 755,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: handleAddCustomTask,
								className: "px-3.5 py-2 rounded-xl border border-slate-300 bg-[#FAFAF9] hover:bg-slate-100 text-slate-800 text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0",
								children: [/* @__PURE__ */ jsxDEV(Plus, { className: "w-3.5 h-3.5" }, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 774,
									columnNumber: 17
								}, this), "Add Task"]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 769,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 754,
							columnNumber: 13
						}, this),
						errors.scopeItems && /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-rose-600",
							children: errors.scopeItems
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 778,
							columnNumber: 35
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ jsxDEV("label", {
								htmlFor: "job-desc",
								className: "block text-sm font-medium text-slate-700",
								children: "Extra work notes (optional)"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 781,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("textarea", {
								id: "job-desc",
								rows: 2,
								maxLength: 600,
								value: description,
								onChange: (e) => setDescription(e.target.value),
								placeholder: "Mention floor number, tools needed, or specific item details...",
								className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 784,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 780,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "grid grid-cols-1 md:grid-cols-2 gap-4 pt-1",
							children: [/* @__PURE__ */ jsxDEV("div", {
								onDragOver: (e) => {
									e.preventDefault();
									if (issuePhotoDataUrls.length < 2 && !uploadingPhoto) setPhotoDragActive(true);
								},
								onDragLeave: () => setPhotoDragActive(false),
								onDrop: handlePhotoDrop,
								className: `rounded-xl border p-4 space-y-2.5 transition-colors ${photoDragActive ? "border-teal-700 bg-teal-50/70" : "border-slate-200 bg-[#FAFAF9]"}`,
								children: [
									/* @__PURE__ */ jsxDEV("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ jsxDEV("span", {
											className: "text-xs font-semibold text-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap",
											children: [
												/* @__PURE__ */ jsxDEV(Camera, { className: "w-3.5 h-3.5 text-teal-700 shrink-0" }, void 0, false, {
													fileName: _jsxFileName$3,
													lineNumber: 814,
													columnNumber: 21
												}, this),
												"Issue Photos (",
												issuePhotoDataUrls.length,
												"/2)"
											]
										}, void 0, true, {
											fileName: _jsxFileName$3,
											lineNumber: 813,
											columnNumber: 19
										}, this), issuePhotoDataUrls.length < 2 && /* @__PURE__ */ jsxDEV("label", {
											htmlFor: "job-issue-photos",
											className: "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800 cursor-pointer whitespace-nowrap shrink-0",
											children: [
												/* @__PURE__ */ jsxDEV(Upload, { className: "w-3.5 h-3.5 text-teal-700" }, void 0, false, {
													fileName: _jsxFileName$3,
													lineNumber: 822,
													columnNumber: 23
												}, this),
												uploadingPhoto ? "Optimizing..." : "Add Photo",
												/* @__PURE__ */ jsxDEV("input", {
													id: "job-issue-photos",
													"data-testid": "task-issue-photo-input",
													type: "file",
													accept: "image/jpeg,image/png,image/webp",
													multiple: true,
													disabled: uploadingPhoto,
													onChange: handleIssuePhotoChange,
													className: "sr-only"
												}, void 0, false, {
													fileName: _jsxFileName$3,
													lineNumber: 824,
													columnNumber: 23
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName$3,
											lineNumber: 818,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$3,
										lineNumber: 812,
										columnNumber: 17
									}, this),
									issuePhotoDataUrls.length > 0 ? /* @__PURE__ */ jsxDEV("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ jsxDEV(PhotoGalleryStrip, {
											photos: issuePhotoDataUrls,
											label: "Attached Issue Photos"
										}, void 0, false, {
											fileName: _jsxFileName$3,
											lineNumber: 839,
											columnNumber: 21
										}, this), /* @__PURE__ */ jsxDEV("div", {
											className: "flex flex-wrap gap-2",
											children: issuePhotoDataUrls.map((url, idx) => /* @__PURE__ */ jsxDEV("button", {
												type: "button",
												onClick: () => setIssuePhotoDataUrls((prev) => prev.filter((__, i) => i !== idx)),
												className: "inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-rose-700 hover:bg-rose-50",
												children: [
													/* @__PURE__ */ jsxDEV(Trash2, { className: "w-3 h-3" }, void 0, false, {
														fileName: _jsxFileName$3,
														lineNumber: 850,
														columnNumber: 27
													}, this),
													"Remove Photo ",
													idx + 1,
													" (",
													formatDataUrlSizeKb(url),
													")"
												]
											}, `remove-issue-photo-${idx}`, true, {
												fileName: _jsxFileName$3,
												lineNumber: 842,
												columnNumber: 25
											}, this))
										}, void 0, false, {
											fileName: _jsxFileName$3,
											lineNumber: 840,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$3,
										lineNumber: 838,
										columnNumber: 19
									}, this) : /* @__PURE__ */ jsxDEV("label", {
										htmlFor: "job-issue-photos",
										className: "block rounded-lg border border-dashed border-slate-300 bg-white/80 hover:border-teal-600 p-3 text-center cursor-pointer transition-colors",
										children: [/* @__PURE__ */ jsxDEV("p", {
											className: "text-xs font-semibold text-slate-700",
											children: "Attach a photo of the repair issue (leak, switchboard, cabinet, AC)"
										}, void 0, false, {
											fileName: _jsxFileName$3,
											lineNumber: 861,
											columnNumber: 21
										}, this), /* @__PURE__ */ jsxDEV("p", {
											className: "text-[11px] text-slate-500 mt-0.5",
											children: "Click or drag JPG / PNG / WebP here · compressed automatically for workers"
										}, void 0, false, {
											fileName: _jsxFileName$3,
											lineNumber: 864,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$3,
										lineNumber: 857,
										columnNumber: 19
									}, this),
									photoUploadError && /* @__PURE__ */ jsxDEV("p", {
										role: "alert",
										className: "text-xs text-rose-700",
										children: photoUploadError
									}, void 0, false, {
										fileName: _jsxFileName$3,
										lineNumber: 870,
										columnNumber: 19
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 797,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV(VoiceRecorderControl, {
								value: voiceNoteDataUrl,
								durationSec: voiceNoteDurationSec,
								onChange: (url, sec) => {
									setVoiceNoteDataUrl(url);
									setVoiceNoteDurationSec(sec);
								}
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 876,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 796,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 707,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ jsxDEV("span", {
							className: "block text-sm font-bold text-slate-900",
							children: "Service Location & Timing"
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 890,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-slate-500",
							children: "Choose your city, neighborhood, and arrival window"
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 891,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 889,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center gap-3",
						children: [user?.emailVerified && savedPlaces.length < 6 && /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => {
								setSavePlaceError("");
								setShowSavePlaceForm((v) => !v);
							},
							className: "inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-teal-800",
							children: [/* @__PURE__ */ jsxDEV(Bookmark, { className: "w-3.5 h-3.5 text-teal-700" }, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 903,
								columnNumber: 21
							}, this), showSavePlaceForm ? "Cancel Save" : "Save Current Place"]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 895,
							columnNumber: 19
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: handleDetectLocation,
							className: "inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-800",
							children: [/* @__PURE__ */ jsxDEV(Navigation, { className: "w-3.5 h-3.5" }, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 912,
								columnNumber: 19
							}, this), "Detect Area"]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 907,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 893,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 888,
					columnNumber: 11
				}, this),
				savedPlaces.length > 0 && /* @__PURE__ */ jsxDEV("div", {
					"data-testid": "saved-places-bar",
					className: "space-y-1.5",
					children: [/* @__PURE__ */ jsxDEV("span", {
						className: "block text-[11px] font-medium text-slate-500",
						children: "Saved Places (1-tap autofill):"
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 920,
						columnNumber: 17
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap gap-1.5",
						children: savedPlaces.map((place) => {
							const active = selectedPlaceId === place.id;
							return /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => handleApplySavedPlace(place),
								className: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors ${active ? "bg-teal-700 text-white border-teal-700" : "bg-[#FAFAF9] text-slate-700 border-slate-200 hover:border-teal-700"}`,
								children: [
									/* @__PURE__ */ jsxDEV(Bookmark, { className: "w-3 h-3 shrink-0" }, void 0, false, {
										fileName: _jsxFileName$3,
										lineNumber: 937,
										columnNumber: 25
									}, this),
									/* @__PURE__ */ jsxDEV("span", { children: place.label }, void 0, false, {
										fileName: _jsxFileName$3,
										lineNumber: 938,
										columnNumber: 25
									}, this),
									/* @__PURE__ */ jsxDEV("span", {
										className: active ? "text-teal-100" : "text-slate-500",
										children: ["· ", place.area]
									}, void 0, true, {
										fileName: _jsxFileName$3,
										lineNumber: 939,
										columnNumber: 25
									}, this)
								]
							}, place.id, true, {
								fileName: _jsxFileName$3,
								lineNumber: 927,
								columnNumber: 23
							}, this);
						})
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 923,
						columnNumber: 17
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 919,
					columnNumber: 15
				}, this),
				showSavePlaceForm && /* @__PURE__ */ jsxDEV("div", {
					"data-testid": "inline-save-place-box",
					className: "p-3 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-2",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-col sm:flex-row gap-2",
						children: [/* @__PURE__ */ jsxDEV("input", {
							type: "text",
							maxLength: 40,
							"aria-label": "Saved place label",
							value: savePlaceLabel,
							onChange: (e) => setSavePlaceLabel(e.target.value),
							onKeyDown: (e) => {
								if (e.key === "Enter") {
									e.preventDefault();
									handleSaveCurrentPlace();
								}
							},
							placeholder: "Place label (e.g. Home, Office, Parents House)",
							className: "flex-1 px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-700"
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 955,
							columnNumber: 19
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							disabled: savingPlace,
							onClick: () => void handleSaveCurrentPlace(),
							className: "px-3.5 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap disabled:opacity-60",
							children: savingPlace ? "Saving..." : "Save Place"
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 970,
							columnNumber: 19
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 954,
						columnNumber: 17
					}, this), savePlaceError && /* @__PURE__ */ jsxDEV("p", {
						role: "alert",
						className: "text-xs text-rose-700",
						children: savePlaceError
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 980,
						columnNumber: 19
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 950,
					columnNumber: 15
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1.5",
						children: [
							/* @__PURE__ */ jsxDEV("label", {
								htmlFor: "job-city",
								className: "block text-xs font-medium text-slate-600",
								children: "City"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 989,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("input", {
								id: "job-city",
								list: "kaam-cities",
								"aria-invalid": Boolean(errors.city),
								"aria-describedby": errors.city ? "err-job-city" : void 0,
								value: city,
								onChange: (e) => onCityChange(e.target.value),
								placeholder: "e.g. Lahore",
								className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 992,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("datalist", {
								id: "kaam-cities",
								children: POPULAR_CITIES.map((c) => /* @__PURE__ */ jsxDEV("option", { value: c }, c, false, {
									fileName: _jsxFileName$3,
									lineNumber: 1004,
									columnNumber: 21
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 1002,
								columnNumber: 17
							}, this),
							errors.city && /* @__PURE__ */ jsxDEV("p", {
								id: "err-job-city",
								role: "alert",
								className: "text-xs text-rose-700",
								children: errors.city
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 1008,
								columnNumber: 19
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 988,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1.5",
						children: [
							/* @__PURE__ */ jsxDEV("label", {
								htmlFor: "job-area",
								className: "block text-xs font-medium text-slate-600",
								children: "Neighborhood / Sector / Area"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 1015,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "relative",
								children: [/* @__PURE__ */ jsxDEV(MapPin, { className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 1019,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("input", {
									id: "job-area",
									"aria-invalid": Boolean(errors.area),
									"aria-describedby": errors.area ? "err-job-area" : void 0,
									value: area,
									onChange: (e) => onAreaChange(e.target.value),
									placeholder: "e.g. Gulberg III, DHA Phase 5",
									className: "w-full pl-9 pr-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 1020,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 1018,
								columnNumber: 17
							}, this),
							errors.area && /* @__PURE__ */ jsxDEV("p", {
								id: "err-job-area",
								role: "alert",
								className: "text-xs text-rose-700",
								children: errors.area
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 1031,
								columnNumber: 19
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 1014,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 987,
					columnNumber: 13
				}, this),
				cityNeighborhoods.length > 0 && /* @__PURE__ */ jsxDEV("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ jsxDEV("span", {
						className: "block text-[11px] font-medium text-slate-500",
						children: [
							"Quick neighborhood pick in ",
							city,
							":"
						]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 1040,
						columnNumber: 17
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap gap-1.5",
						children: cityNeighborhoods.map((anchor) => {
							const active = area.trim().toLowerCase() === anchor.area.toLowerCase();
							return /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => {
									onAreaChange(anchor.area);
									setDetectedCoords({
										lat: anchor.lat,
										lng: anchor.lng
									});
								},
								className: `px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors ${active ? "bg-teal-700 text-white border-teal-700" : "bg-[#FAFAF9] text-slate-700 border-slate-200 hover:border-teal-700"}`,
								children: anchor.area
							}, anchor.locationName, false, {
								fileName: _jsxFileName$3,
								lineNumber: 1047,
								columnNumber: 23
							}, this);
						})
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 1043,
						columnNumber: 17
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 1039,
					columnNumber: 15
				}, this),
				geoMessage && /* @__PURE__ */ jsxDEV("p", {
					className: "text-xs text-slate-500",
					children: geoMessage
				}, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 1068,
					columnNumber: 28
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ jsxDEV("span", {
							className: "block text-xs font-medium text-slate-600",
							children: "When do you need the worker?"
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 1071,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "inline-flex p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl gap-1",
							children: [
								{
									id: "now",
									label: "Right Now"
								},
								{
									id: "today",
									label: "Later Today"
								},
								{
									id: "scheduled",
									label: "Schedule Date"
								}
							].map((opt) => /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => setUrgency(opt.id),
								className: `px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${urgency === opt.id ? "bg-white text-slate-900 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
								children: opt.label
							}, opt.id, false, {
								fileName: _jsxFileName$3,
								lineNumber: 1082,
								columnNumber: 19
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 1074,
							columnNumber: 15
						}, this),
						urgency === "scheduled" && /* @__PURE__ */ jsxDEV("input", {
							type: "text",
							"aria-label": "Preferred date and time",
							value: scheduledFor,
							onChange: (e) => setScheduledFor(e.target.value),
							placeholder: "e.g. Tomorrow at 11:00 AM",
							className: "mt-2 w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 1098,
							columnNumber: 17
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 1070,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ jsxDEV("label", {
							htmlFor: "job-time-window",
							className: "block text-xs font-medium text-slate-600",
							children: "Preferred Arrival Time Slot"
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 1111,
							columnNumber: 17
						}, this), /* @__PURE__ */ jsxDEV("select", {
							id: "job-time-window",
							value: timeWindow,
							onChange: (e) => setTimeWindow(e.target.value),
							className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700",
							children: Object.keys(JOB_TIME_WINDOW_LABELS).map((key) => /* @__PURE__ */ jsxDEV("option", {
								value: key,
								children: JOB_TIME_WINDOW_LABELS[key]
							}, key, false, {
								fileName: _jsxFileName$3,
								lineNumber: 1121,
								columnNumber: 21
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 1114,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 1110,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ jsxDEV("label", {
							htmlFor: "job-recurrence",
							className: "block text-xs font-medium text-slate-600",
							children: "Booking Frequency"
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 1129,
							columnNumber: 17
						}, this), /* @__PURE__ */ jsxDEV("select", {
							id: "job-recurrence",
							value: recurrence,
							onChange: (e) => setRecurrence(e.target.value),
							className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700",
							children: Object.keys(JOB_RECURRENCE_LABELS).map((key) => /* @__PURE__ */ jsxDEV("option", {
								value: key,
								children: JOB_RECURRENCE_LABELS[key]
							}, key, false, {
								fileName: _jsxFileName$3,
								lineNumber: 1139,
								columnNumber: 21
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 1132,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 1128,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 1109,
					columnNumber: 13
				}, this)
			] }, void 0, true, {
				fileName: _jsxFileName$3,
				lineNumber: 626,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				className: "p-5 rounded-2xl bg-[#FAFAF9] border border-slate-200 space-y-3",
				children: [
					/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ jsxDEV("label", {
								htmlFor: "job-price",
								className: "text-sm font-bold text-slate-900",
								children: "Proposed Rupee Budget (PKR)"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 1152,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("span", {
								className: "text-xs text-slate-500 font-mono-tabular",
								children: ["Typical: ", serviceDef.typicalRangeLabel]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 1155,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 1151,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-slate-500",
							children: "Set your starting price; nearby workers can accept or send counter-offers"
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 1159,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 1150,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center gap-3",
						children: [
							/* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => setOfferedPrice((p) => adjustOfferPrice(p, -200)),
								className: "px-3 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 font-mono-tabular",
								children: "-200"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 1165,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => setOfferedPrice((p) => adjustOfferPrice(p, -100)),
								className: "px-3 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 font-mono-tabular",
								children: "-100"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 1172,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "relative flex-1 min-w-[140px]",
								children: [/* @__PURE__ */ jsxDEV("span", {
									className: "absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-500",
									children: "Rs."
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 1181,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("input", {
									id: "job-price",
									type: "number",
									min: 100,
									max: 1e6,
									step: 50,
									value: offeredPrice,
									onChange: (e) => setOfferedPrice(Number(e.target.value) || 0),
									className: "w-full pl-11 pr-3.5 py-2.5 text-lg font-bold font-mono-tabular text-slate-900 bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 1184,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 1180,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => setOfferedPrice((p) => adjustOfferPrice(p, 100)),
								className: "px-3 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 font-mono-tabular",
								children: "+100"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 1196,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => setOfferedPrice((p) => adjustOfferPrice(p, 500)),
								className: "px-3 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 font-mono-tabular",
								children: "+500"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 1203,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 1164,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						"data-testid": "fair-price-guidance",
						className: `p-3 rounded-xl border text-xs flex flex-wrap items-center justify-between gap-2.5 ${fairPriceHint.status === "low" ? "bg-amber-50/70 border-amber-200 text-amber-950" : fairPriceHint.status === "generous" ? "bg-teal-50/60 border-teal-200 text-teal-950" : "bg-white border-slate-200 text-slate-700"}`,
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "space-y-0.5 min-w-0",
							children: [/* @__PURE__ */ jsxDEV("p", {
								className: "font-semibold",
								children: [
									fairPriceHint.headline,
									" ",
									/* @__PURE__ */ jsxDEV("span", {
										className: "font-mono-tabular text-slate-500 font-normal",
										children: [
											"· Fair range ",
											formatCurrencyRs(fairPriceHint.minFairPrice),
											"–",
											formatCurrencyRs(fairPriceHint.maxFairPrice)
										]
									}, void 0, true, {
										fileName: _jsxFileName$3,
										lineNumber: 1225,
										columnNumber: 19
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 1223,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("p", {
								className: "text-[11px] opacity-90",
								children: fairPriceHint.guidance
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 1230,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 1222,
							columnNumber: 15
						}, this), offeredPrice !== fairPriceHint.recommendedPrice && /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => setOfferedPrice(fairPriceHint.recommendedPrice),
							className: "px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-700 text-[11px] font-semibold text-teal-800 font-mono-tabular whitespace-nowrap shrink-0",
							children: ["Apply Recommended ", formatCurrencyRs(fairPriceHint.recommendedPrice)]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 1233,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 1212,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ jsxDEV("p", {
						className: "text-xs text-slate-600",
						children: [
							"Workers in your area will see",
							" ",
							/* @__PURE__ */ jsxDEV("span", {
								className: "font-semibold",
								children: formatCurrencyRs(offeredPrice)
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 1245,
								columnNumber: 15
							}, this),
							" and can accept it or send a counter-offer."
						]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 1243,
						columnNumber: 13
					}, this),
					(userAccount?.referralCreditPkr || 0) > 0 && /* @__PURE__ */ jsxDEV("p", {
						className: "text-xs font-semibold text-teal-800 inline-flex items-center gap-1.5 bg-white border border-teal-200 rounded-lg px-3 py-1.5",
						children: [/* @__PURE__ */ jsxDEV(Gift, { className: "w-3.5 h-3.5 text-teal-700 shrink-0" }, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 1250,
							columnNumber: 17
						}, this), /* @__PURE__ */ jsxDEV("span", { children: [
							"You have ",
							formatCurrencyRs(userAccount?.referralCreditPkr || 0),
							" in Kaam referral bonus credits recorded on your account."
						] }, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 1251,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 1249,
						columnNumber: 15
					}, this),
					errors.offeredPrice && /* @__PURE__ */ jsxDEV("p", {
						role: "alert",
						className: "text-xs text-rose-700",
						children: errors.offeredPrice
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 1258,
						columnNumber: 15
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$3,
				lineNumber: 1149,
				columnNumber: 11
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				className: "space-y-3 pt-2 border-t border-slate-200",
				children: [
					/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-700",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ jsxDEV(Lock, { className: "w-3.5 h-3.5 text-teal-700 shrink-0" }, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 1269,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("span", {
									className: "text-sm font-bold text-slate-900",
									children: "Private Contact Info"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 1270,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 1268,
								columnNumber: 17
							}, this), !user && /* @__PURE__ */ jsxDEV("span", {
								className: "text-[11px] font-medium text-teal-800",
								children: "Saved locally until sign-in"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 1273,
								columnNumber: 19
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 1267,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-slate-500",
							children: "Kept strictly secure until you accept a worker offer"
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 1278,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 1266,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1.5",
							children: [
								/* @__PURE__ */ jsxDEV("label", {
									htmlFor: "job-address",
									className: "block text-xs font-medium text-slate-600",
									children: "House / Street / Flat reference"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 1285,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ jsxDEV("input", {
									id: "job-address",
									"aria-invalid": Boolean(errors.address),
									"aria-describedby": errors.address ? "err-job-address" : void 0,
									value: address,
									onChange: (e) => setAddress(e.target.value),
									placeholder: "e.g. House 18, Street 4, Block C",
									className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 1288,
									columnNumber: 17
								}, this),
								errors.address && /* @__PURE__ */ jsxDEV("p", {
									id: "err-job-address",
									role: "alert",
									className: "text-xs text-rose-700",
									children: errors.address
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 1298,
									columnNumber: 19
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 1284,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1.5",
							children: [
								/* @__PURE__ */ jsxDEV("label", {
									htmlFor: "job-phone",
									className: "block text-xs font-medium text-slate-600",
									children: "Contact phone number"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 1305,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ jsxDEV("input", {
									id: "job-phone",
									type: "tel",
									"aria-invalid": Boolean(errors.phone),
									"aria-describedby": errors.phone ? "err-job-phone" : void 0,
									value: phone,
									onChange: (e) => setPhone(e.target.value),
									placeholder: "e.g. 0300-1234567",
									className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 1308,
									columnNumber: 17
								}, this),
								errors.phone && /* @__PURE__ */ jsxDEV("p", {
									id: "err-job-phone",
									role: "alert",
									className: "text-xs text-rose-700",
									children: errors.phone
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 1319,
									columnNumber: 19
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 1304,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 1283,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ jsxDEV("input", {
						type: "text",
						"aria-label": "Gate or arrival instructions",
						value: contactNotes,
						onChange: (e) => setContactNotes(e.target.value),
						placeholder: "Optional arrival note (e.g. Ring bell #2, parking near main gate)",
						className: "w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 1326,
						columnNumber: 13
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$3,
				lineNumber: 1265,
				columnNumber: 11
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				"data-testid": "task-readiness-verification-step",
				className: "p-5 rounded-2xl bg-teal-50/60 border border-teal-200 space-y-3.5",
				children: [
					/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 text-teal-700 shrink-0" }, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 1344,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("span", {
									className: "text-sm font-bold text-slate-900",
									children: "Site Access & Tools"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 1345,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 1343,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("span", {
								className: "text-[11px] font-semibold text-teal-800",
								children: "Required for Bids"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 1347,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 1342,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-slate-600",
							children: "Confirm workspace access and basic utilities so nearby workers can bid with confidence"
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 1349,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 1341,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-2.5",
						children: [
							/* @__PURE__ */ jsxDEV("label", {
								htmlFor: "verify-site-access",
								className: `flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${siteAccessConfirmed ? "bg-white border-teal-600" : "bg-white/80 border-slate-200 hover:border-teal-400"}`,
								children: [/* @__PURE__ */ jsxDEV("input", {
									id: "verify-site-access",
									type: "checkbox",
									checked: siteAccessConfirmed,
									onChange: (e) => {
										const checked = e.target.checked;
										setSiteAccessConfirmed(checked);
										if (checked) setErrors((prev) => {
											const next = { ...prev };
											delete next.siteAccessConfirmed;
											return next;
										});
									},
									className: "mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-700 shrink-0"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 1363,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("span", {
									className: "text-xs text-slate-800 leading-relaxed",
									children: [
										/* @__PURE__ */ jsxDEV("strong", {
											className: "font-semibold text-slate-900",
											children: "Site & Workspace Access:"
										}, void 0, false, {
											fileName: _jsxFileName$3,
											lineNumber: 1381,
											columnNumber: 19
										}, this),
										" ",
										"I confirm the work area is safe and accessible (gate/building entry, parking or lift permissions arranged for the scheduled arrival time)."
									]
								}, void 0, true, {
									fileName: _jsxFileName$3,
									lineNumber: 1380,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 1355,
								columnNumber: 15
							}, this),
							errors.siteAccessConfirmed && /* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-rose-600 font-medium",
								children: errors.siteAccessConfirmed
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 1387,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("label", {
								htmlFor: "verify-equipment-ready",
								className: `flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${equipmentReadyConfirmed ? "bg-white border-teal-600" : "bg-white/80 border-slate-200 hover:border-teal-400"}`,
								children: [/* @__PURE__ */ jsxDEV("input", {
									id: "verify-equipment-ready",
									type: "checkbox",
									checked: equipmentReadyConfirmed,
									onChange: (e) => {
										const checked = e.target.checked;
										setEquipmentReadyConfirmed(checked);
										if (checked) setErrors((prev) => {
											const next = { ...prev };
											delete next.equipmentReadyConfirmed;
											return next;
										});
									},
									className: "mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-700 shrink-0"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 1398,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("span", {
									className: "text-xs text-slate-800 leading-relaxed",
									children: [
										/* @__PURE__ */ jsxDEV("strong", {
											className: "font-semibold text-slate-900",
											children: "Equipment, Utilities & Materials:"
										}, void 0, false, {
											fileName: _jsxFileName$3,
											lineNumber: 1416,
											columnNumber: 19
										}, this),
										" ",
										"I confirm basic utilities (water/electricity) and any customer-supplied parts or access gear (like ladders, replacement taps, paint, or gas) are ready—or will be aligned with the worker before arrival."
									]
								}, void 0, true, {
									fileName: _jsxFileName$3,
									lineNumber: 1415,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 1390,
								columnNumber: 15
							}, this),
							errors.equipmentReadyConfirmed && /* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-rose-600 font-medium",
								children: errors.equipmentReadyConfirmed
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 1425,
								columnNumber: 17
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 1354,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1.5",
						children: [
							/* @__PURE__ */ jsxDEV("label", {
								htmlFor: "job-readiness-note",
								className: "block text-xs font-medium text-slate-700",
								children: "On-site equipment or access note for workers (optional)"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 1430,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("input", {
								id: "job-readiness-note",
								type: "text",
								maxLength: 200,
								value: readinessNote,
								onChange: (e) => setReadinessNote(e.target.value),
								placeholder: "e.g. 6ft ladder available on site; replacement mixer tap already bought",
								className: "w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 1433,
								columnNumber: 15
							}, this),
							errors.readinessNote && /* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-rose-600",
								children: errors.readinessNote
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 1443,
								columnNumber: 17
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 1429,
						columnNumber: 13
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$3,
				lineNumber: 1337,
				columnNumber: 11
			}, this),
			submitError && /* @__PURE__ */ jsxDEV("div", {
				role: "alert",
				className: "p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-2.5",
				children: [/* @__PURE__ */ jsxDEV(CircleAlert, { className: "w-4 h-4 shrink-0 mt-0.5" }, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 1453,
					columnNumber: 15
				}, this), /* @__PURE__ */ jsxDEV("span", { children: submitError }, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 1454,
					columnNumber: 15
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$3,
				lineNumber: 1449,
				columnNumber: 13
			}, this),
			lastSubmission && /* @__PURE__ */ jsxDEV("div", {
				"data-testid": "task-submit-success-card",
				role: "status",
				"aria-live": "polite",
				className: "p-4 rounded-2xl bg-emerald-50/75 border border-emerald-200 flex items-start justify-between gap-3 animate-kaam-fade-slide-up",
				children: /* @__PURE__ */ jsxDEV("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ jsxDEV(SuccessCheckmarkAnimation, { size: "md" }, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 1467,
						columnNumber: 17
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1",
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ jsxDEV("p", {
									className: "text-sm font-bold text-slate-900",
									children: "Task Published Successfully!"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 1470,
									columnNumber: 21
								}, this), /* @__PURE__ */ jsxDEV("span", {
									className: "font-urdu text-xs font-semibold text-teal-800",
									children: "درخواست پوسٹ ہو گئی ہے"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 1471,
									columnNumber: 21
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 1469,
								columnNumber: 19
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-700",
								children: [
									/* @__PURE__ */ jsxDEV("span", {
										className: "font-semibold text-slate-900",
										children: lastSubmission.title
									}, void 0, false, {
										fileName: _jsxFileName$3,
										lineNumber: 1476,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ jsxDEV("span", {
										"aria-hidden": "true",
										children: " · "
									}, void 0, false, {
										fileName: _jsxFileName$3,
										lineNumber: 1477,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ jsxDEV("span", { children: lastSubmission.locationName }, void 0, false, {
										fileName: _jsxFileName$3,
										lineNumber: 1478,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ jsxDEV("span", {
										"aria-hidden": "true",
										children: " · "
									}, void 0, false, {
										fileName: _jsxFileName$3,
										lineNumber: 1479,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ jsxDEV("span", {
										className: "font-mono-tabular font-semibold text-teal-800",
										children: lastSubmission.priceLabel
									}, void 0, false, {
										fileName: _jsxFileName$3,
										lineNumber: 1480,
										columnNumber: 21
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 1475,
								columnNumber: 19
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-[11px] text-slate-600",
								children: lastSubmission.targetWorkerName ? `Sent directly for ${lastSubmission.targetWorkerName} and open to nearby verified workers.` : "Nearby verified workers can now review your details and send offers."
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 1484,
								columnNumber: 19
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "pt-1 flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => {
										document.getElementById("customer-orders-section")?.scrollIntoView({
											behavior: "smooth",
											block: "start"
										});
									},
									className: "px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors whitespace-nowrap",
									children: "View Live Task"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 1490,
									columnNumber: 21
								}, this), /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => setLastSubmission(null),
									className: "px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900",
									children: "Dismiss"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 1501,
									columnNumber: 21
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 1489,
								columnNumber: 19
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 1468,
						columnNumber: 17
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 1466,
					columnNumber: 15
				}, this)
			}, lastSubmission.jobId, false, {
				fileName: _jsxFileName$3,
				lineNumber: 1459,
				columnNumber: 13
			}, this),
			user ? /* @__PURE__ */ jsxDEV("button", {
				type: "submit",
				disabled: submitting,
				className: `w-full py-3.5 px-6 rounded-xl text-white text-sm font-bold transition-all duration-200 disabled:opacity-60 inline-flex items-center justify-center gap-2 ${showPostedCheck ? "bg-emerald-700 hover:bg-emerald-800" : "bg-teal-700 hover:bg-teal-800"}`,
				children: showPostedCheck ? /* @__PURE__ */ jsxDEV(Fragment, { children: [/* @__PURE__ */ jsxDEV(Check, { className: "w-4 h-4 animate-kaam-success-pop shrink-0" }, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 1526,
					columnNumber: 19
				}, this), /* @__PURE__ */ jsxDEV("span", { children: "Task Published · Post Another Request" }, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 1527,
					columnNumber: 19
				}, this)] }, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 1525,
					columnNumber: 17
				}, this) : submitting ? "Publishing Work Request..." : `Publish ${activeServiceLabel} Request · ${formatCurrencyRs(offeredPrice)}`
			}, void 0, false, {
				fileName: _jsxFileName$3,
				lineNumber: 1515,
				columnNumber: 13
			}, this) : /* @__PURE__ */ jsxDEV("div", {
				"data-testid": "post-task-publish-cta-bar",
				className: "rounded-2xl border border-teal-200 bg-teal-50/60 p-4 space-y-3",
				children: [/* @__PURE__ */ jsxDEV("p", {
					className: "text-xs text-slate-700 leading-relaxed",
					children: [
						/* @__PURE__ */ jsxDEV("strong", {
							className: "font-semibold text-slate-900",
							children: "Your draft is ready:"
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 1541,
							columnNumber: 17
						}, this),
						" Sign in or create a free verified account to publish this",
						" ",
						/* @__PURE__ */ jsxDEV("span", {
							className: "font-semibold",
							children: activeServiceLabel
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 1543,
							columnNumber: 17
						}, this),
						" request for",
						" ",
						/* @__PURE__ */ jsxDEV("span", {
							className: "font-mono-tabular font-semibold text-teal-900",
							children: formatCurrencyRs(offeredPrice)
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 1544,
							columnNumber: 17
						}, this),
						" ",
						"with your selected checklist and ",
						issuePhotoDataUrls.length,
						" attached photo",
						issuePhotoDataUrls.length === 1 ? "" : "s",
						" preserved automatically."
					]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 1540,
					columnNumber: 15
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
					children: [/* @__PURE__ */ jsxDEV("button", {
						type: "submit",
						className: "w-full py-3 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap",
						children: [/* @__PURE__ */ jsxDEV(LogIn, { className: "w-4 h-4 shrink-0" }, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 1555,
							columnNumber: 19
						}, this), /* @__PURE__ */ jsxDEV("span", { children: ["Sign In & Publish · ", formatCurrencyRs(offeredPrice)] }, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 1556,
							columnNumber: 19
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 1551,
						columnNumber: 17
					}, this), /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => {
							persistSelectionDraft();
							onRequireSignup();
						},
						className: "w-full py-3 px-4 rounded-xl bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 hover:border-teal-700 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap",
						children: [/* @__PURE__ */ jsxDEV(UserPlus, { className: "w-4 h-4 shrink-0" }, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 1566,
							columnNumber: 19
						}, this), /* @__PURE__ */ jsxDEV("span", { children: "Create Free Account" }, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 1567,
							columnNumber: 19
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 1558,
						columnNumber: 17
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 1550,
					columnNumber: 15
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$3,
				lineNumber: 1536,
				columnNumber: 13
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$3,
		lineNumber: 573,
		columnNumber: 5
	}, this);
}
// src/components/CustomerOrdersPanel.tsx
var _jsxFileName$2 = "/app/applet/src/components/CustomerOrdersPanel.tsx";
var CancelJobModal = lazy(() => import("./CancelJobModal-jxPw31dK.js").then((m) => ({ default: m.CancelJobModal })));
var DisputeReportModal = lazy(() => import("./DisputeReportModal-ColhDFVr.js").then((m) => ({ default: m.DisputeReportModal })));
var JobReceiptModal$1 = lazy(() => import("./JobReceiptModal-BYKZWyGP.js").then((n) => n.n).then((m) => ({ default: m.JobReceiptModal })));
var SafetyShieldModal$1 = lazy(() => import("./SafetyShieldModal-BAZQ32SQ.js").then((m) => ({ default: m.SafetyShieldModal })));
function JobOffersFeed({ job }) {
	const { offersByJobId } = useAuth();
	const offers = offersByJobId[job.id] || [];
	const [busyId, setBusyId] = useState(null);
	const [sortBy, setSortBy] = useState("price");
	const [nowMs, setNowMs] = useState(() => Date.now());
	const [actionError, setActionError] = useState("");
	const pendingOffers = offers.filter((o) => o.status === "pending");
	const hasTimedOffer = pendingOffers.some((o) => typeof o.expiresAtMs === "number" && o.expiresAtMs > 0);
	useEffect(() => {
		if (!hasTimedOffer) return;
		setNowMs(Date.now());
		const timer = window.setInterval(() => setNowMs(Date.now()), 1e3);
		return () => window.clearInterval(timer);
	}, [hasTimedOffer]);
	const sortedOffers = sortJobOffers(pendingOffers, sortBy, nowMs);
	const handleAccept = async (offer) => {
		if (computeOfferRemainingSeconds(offer.expiresAtMs, nowMs) === 0 || !canAcceptOffer(job, offer)) return;
		setActionError("");
		setBusyId(offer.workerId);
		try {
			await acceptWorkerOffer(job, offer, offers);
		} catch (err) {
			setActionError(err instanceof Error ? err.message : "Failed to accept offer.");
		} finally {
			setBusyId(null);
		}
	};
	const handleDecline = async (offer) => {
		setActionError("");
		setBusyId(offer.workerId);
		try {
			await declineWorkerOffer(job.id, offer.workerId);
		} catch (err) {
			setActionError(err instanceof Error ? err.message : "Failed to decline offer.");
		} finally {
			setBusyId(null);
		}
	};
	return /* @__PURE__ */ jsxDEV("div", {
		className: "mt-4 pt-4 border-t border-slate-200 space-y-3",
		children: [
			/* @__PURE__ */ jsxDEV("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ jsxDEV("span", {
					className: "text-xs font-bold text-slate-800",
					children: [
						"Live Worker Offers (",
						pendingOffers.length,
						")"
					]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 146,
					columnNumber: 9
				}, this), pendingOffers.length > 1 ? /* @__PURE__ */ jsxDEV("div", {
					className: "inline-flex p-0.5 bg-[#FAFAF9] border border-slate-200 rounded-lg gap-0.5 text-[11px]",
					children: [/* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => setSortBy("price"),
						className: `px-2 py-0.5 rounded-md font-semibold transition-colors ${sortBy === "price" ? "bg-white text-teal-800 border border-slate-200" : "text-slate-600"}`,
						children: "Lowest Price"
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 151,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => setSortBy("eta"),
						className: `px-2 py-0.5 rounded-md font-semibold transition-colors ${sortBy === "eta" ? "bg-white text-teal-800 border border-slate-200" : "text-slate-600"}`,
						children: "Fastest ETA"
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 160,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 150,
					columnNumber: 11
				}, this) : /* @__PURE__ */ jsxDEV("span", {
					className: "text-xs text-slate-500",
					children: "Compare price & arrival time"
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 171,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$2,
				lineNumber: 145,
				columnNumber: 7
			}, this),
			actionError && /* @__PURE__ */ jsxDEV("p", {
				className: "text-xs text-rose-600",
				children: actionError
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 175,
				columnNumber: 23
			}, this),
			sortedOffers.length === 0 ? /* @__PURE__ */ jsxDEV("p", {
				className: "text-xs text-slate-500 py-2",
				children: "Waiting for nearby workers to review your checklist and send offers..."
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 178,
				columnNumber: 9
			}, this) : /* @__PURE__ */ jsxDEV("div", {
				className: "space-y-2.5",
				children: sortedOffers.map((offer) => {
					const cmp = compareOfferToTarget(offer.proposedPrice, job.offeredPrice);
					const remainingSec = computeOfferRemainingSeconds(offer.expiresAtMs, nowMs);
					const isExpired = remainingSec === 0;
					return /* @__PURE__ */ jsxDEV("div", {
						className: "p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1",
							children: [
								/* @__PURE__ */ jsxDEV("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ jsxDEV("span", {
											className: "text-sm font-bold text-slate-900",
											children: offer.workerName
										}, void 0, false, {
											fileName: _jsxFileName$2,
											lineNumber: 194,
											columnNumber: 21
										}, this),
										/* @__PURE__ */ jsxDEV("span", {
											className: "text-xs text-slate-500",
											children: ["· ", SERVICE_BY_ID[offer.workerTrade]?.nameEn]
										}, void 0, true, {
											fileName: _jsxFileName$2,
											lineNumber: 195,
											columnNumber: 21
										}, this),
										/* @__PURE__ */ jsxDEV("span", {
											className: "text-xs text-slate-600 inline-flex items-center gap-1",
											children: [
												/* @__PURE__ */ jsxDEV(Clock, { className: "w-3 h-3 text-slate-400" }, void 0, false, {
													fileName: _jsxFileName$2,
													lineNumber: 199,
													columnNumber: 23
												}, this),
												offer.etaMinutes,
												" min ETA"
											]
										}, void 0, true, {
											fileName: _jsxFileName$2,
											lineNumber: 198,
											columnNumber: 21
										}, this),
										remainingSec !== null && /* @__PURE__ */ jsxDEV("span", {
											className: `text-xs font-mono-tabular font-semibold ${isExpired ? "text-rose-700" : remainingSec <= 120 ? "text-amber-700" : "text-slate-600"}`,
											children: ["· ", isExpired ? "Offer expired" : `Valid ${formatCountdownMmSs(remainingSec)}`]
										}, void 0, true, {
											fileName: _jsxFileName$2,
											lineNumber: 203,
											columnNumber: 23
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$2,
									lineNumber: 193,
									columnNumber: 19
								}, this),
								/* @__PURE__ */ jsxDEV("div", {
									className: "flex flex-wrap items-center gap-2 text-xs",
									children: [/* @__PURE__ */ jsxDEV("span", {
										className: "font-mono-tabular font-bold text-base text-slate-900",
										children: formatCurrencyRs(offer.proposedPrice)
									}, void 0, false, {
										fileName: _jsxFileName$2,
										lineNumber: 218,
										columnNumber: 21
									}, this), /* @__PURE__ */ jsxDEV("span", {
										className: cmp.tone === "lower" ? "text-teal-700 font-medium" : cmp.tone === "higher" ? "text-amber-700 font-medium" : "text-slate-600 font-medium",
										children: ["· ", cmp.label]
									}, void 0, true, {
										fileName: _jsxFileName$2,
										lineNumber: 221,
										columnNumber: 21
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$2,
									lineNumber: 217,
									columnNumber: 19
								}, this),
								offer.note && /* @__PURE__ */ jsxDEV("p", {
									className: "text-xs text-slate-600",
									children: offer.note
								}, void 0, false, {
									fileName: _jsxFileName$2,
									lineNumber: 234,
									columnNumber: 34
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$2,
							lineNumber: 192,
							columnNumber: 17
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "flex items-center gap-2 shrink-0",
							children: [/* @__PURE__ */ jsxDEV("button", {
								type: "button",
								disabled: busyId === offer.workerId,
								onClick: () => handleDecline(offer),
								className: "px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg disabled:opacity-50",
								children: "Decline"
							}, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 238,
								columnNumber: 19
							}, this), /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								disabled: busyId === offer.workerId || isExpired,
								onClick: () => handleAccept(offer),
								className: "px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg disabled:opacity-50",
								children: busyId === offer.workerId ? "Accepting..." : isExpired ? "Expired" : "Accept Offer"
							}, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 246,
								columnNumber: 19
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$2,
							lineNumber: 237,
							columnNumber: 17
						}, this)]
					}, offer.workerId, true, {
						fileName: _jsxFileName$2,
						lineNumber: 188,
						columnNumber: 15
					}, this);
				})
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 182,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$2,
		lineNumber: 144,
		columnNumber: 5
	}, this);
}
function CustomerArrivalPinCard({ jobId, customerId, assignedWorkerId, status, verifiedPin, onPinLoaded }) {
	const [pinRecord, setPinRecord] = useState(null);
	const ensuredRef = useRef(false);
	useEffect(() => {
		ensuredRef.current = false;
		const unsub = subscribeJobArrivalPin(jobId, (record) => {
			setPinRecord(record);
			if (record?.pin && onPinLoaded) onPinLoaded(record.pin);
			if (!record && !ensuredRef.current && status === "accepted" && customerId && assignedWorkerId) {
				ensuredRef.current = true;
				ensureJobArrivalPin({
					jobId,
					customerId,
					assignedWorkerId
				}).catch((err) => console.warn("Ensure arrival PIN warning:", err));
			}
		}, () => setPinRecord(null));
		return () => unsub();
	}, [
		jobId,
		customerId,
		assignedWorkerId,
		status,
		onPinLoaded
	]);
	const pinCode = verifiedPin || pinRecord?.pin;
	if (!pinCode) return null;
	return /* @__PURE__ */ jsxDEV("div", {
		"data-testid": `customer-arrival-pin-${jobId}`,
		className: "px-4 py-3 rounded-xl bg-teal-50 border border-teal-200 flex flex-wrap items-center justify-between gap-3",
		children: [/* @__PURE__ */ jsxDEV("div", {
			className: "flex items-start gap-2.5 text-xs",
			children: [/* @__PURE__ */ jsxDEV(KeyRound, { className: "w-4 h-4 text-teal-700 shrink-0 mt-0.5" }, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 324,
				columnNumber: 9
			}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
				className: "font-bold text-teal-950",
				children: status === "in_progress" ? "Arrival PIN Verified · Work Started" : "4-Digit Worker Arrival Verification PIN"
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 326,
				columnNumber: 11
			}, this), /* @__PURE__ */ jsxDEV("p", {
				className: "text-teal-800",
				children: status === "in_progress" ? "The worker entered this PIN upon arrival." : "Share this 4-digit PIN with your worker only when they arrive at your door to start the job."
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 331,
				columnNumber: 11
			}, this)] }, void 0, true, {
				fileName: _jsxFileName$2,
				lineNumber: 325,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$2,
			lineNumber: 323,
			columnNumber: 7
		}, this), /* @__PURE__ */ jsxDEV("span", {
			className: "px-3.5 py-1.5 rounded-lg bg-white border border-teal-300 font-mono-tabular text-lg font-extrabold tracking-[0.25em] text-teal-900",
			children: pinCode
		}, void 0, false, {
			fileName: _jsxFileName$2,
			lineNumber: 338,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$2,
		lineNumber: 319,
		columnNumber: 5
	}, this);
}
function CustomerOrdersPanel({ jobs, reviews, customerId, emailVerified = true, userAccount, focusedJobId = "", searchQuery, onSearchQueryChange, onMessageWorker, onJobCompleted }) {
	const { language, t } = useLanguage();
	const { fcmRegistration, pushPermission, customerNotifications, unreadCustomerNotificationCount, enablePushAlerts, sendTestCustomerPush, markWorkerAlertRead, markAllCustomerAlertsRead } = useAuth();
	const [pushLoading, setPushLoading] = useState(false);
	const [pushFeedback, setPushFeedback] = useState("");
	const [updatingJobId, setUpdatingJobId] = useState(null);
	const [filterTab, setFilterTab] = useState("all");
	const [localSearchQuery, setLocalSearchQuery] = useState("");
	const [highlightedJobId, setHighlightedJobId] = useState(focusedJobId);
	const [sharedContactJobs, setSharedContactJobs] = useState({});
	const [disputeJob, setDisputeJob] = useState(null);
	const [receiptJob, setReceiptJob] = useState(null);
	const [cancelModalJob, setCancelModalJob] = useState(null);
	const [safetyJob, setSafetyJob] = useState(null);
	const [pinByJobId, setPinByJobId] = useState({});
	const [paymentMethodByJob, setPaymentMethodByJob] = useState({});
	const [paymentRefByJob, setPaymentRefByJob] = useState({});
	const effectiveQuery = searchQuery ?? localSearchQuery;
	const setEffectiveQuery = onSearchQueryChange ?? setLocalSearchQuery;
	useEffect(() => {
		if (focusedJobId) setHighlightedJobId(focusedJobId);
	}, [focusedJobId]);
	useEffect(() => {
		if (!highlightedJobId) return;
		if (!jobs.find((j) => j.id === highlightedJobId)) return;
		if (filterTab !== "all") setFilterTab("all");
		if (effectiveQuery.trim()) setEffectiveQuery("");
		const timer = window.setTimeout(() => {
			document.getElementById(`job-${highlightedJobId}`)?.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
		}, 90);
		return () => window.clearTimeout(timer);
	}, [
		highlightedJobId,
		jobs,
		filterTab,
		effectiveQuery,
		setEffectiveQuery
	]);
	const handlePriceAdjust = async (job, delta) => {
		setUpdatingJobId(job.id);
		try {
			await updateOpenJobOfferPrice(job.id, adjustOfferPrice(job.offeredPrice, delta));
		} finally {
			setUpdatingJobId(null);
		}
	};
	const handleBoostPrice = async (job, boostDelta) => {
		setUpdatingJobId(job.id);
		try {
			await boostOpenJobOfferPrice({
				jobId: job.id,
				currentOfferedPrice: job.offeredPrice,
				boostDelta,
				currentBoostCount: job.boostCount
			});
		} finally {
			setUpdatingJobId(null);
		}
	};
	const handleCompleteAndPaid = async (job) => {
		const method = paymentMethodByJob[job.id] || "cash";
		const ref = paymentRefByJob[job.id] || "";
		setUpdatingJobId(job.id);
		try {
			await completeJobWithPayment(job.id, true, {
				paymentMethod: method,
				paymentReference: ref
			});
			onJobCompleted?.({
				...job,
				status: "completed",
				paymentStatus: "paid",
				paymentMethod: method,
				paymentReference: ref
			}, {
				paid: true,
				paymentMethod: method,
				actor: "customer"
			});
		} finally {
			setUpdatingJobId(null);
		}
	};
	const handleConfirmPaid = async (job) => {
		const method = paymentMethodByJob[job.id] || job.paymentMethod || "cash";
		const ref = paymentRefByJob[job.id] || job.paymentReference || "";
		setUpdatingJobId(job.id);
		try {
			await confirmJobPaid(job.id, {
				paymentMethod: method,
				paymentReference: ref
			});
			onJobCompleted?.({
				...job,
				status: "completed",
				paymentStatus: "paid",
				paymentMethod: method,
				paymentReference: ref
			}, {
				paid: true,
				paymentMethod: method,
				actor: "customer"
			});
		} finally {
			setUpdatingJobId(null);
		}
	};
	const handleShareProfileContact = async (job) => {
		if (!userAccount?.address || !userAccount?.phone) return;
		setUpdatingJobId(job.id);
		try {
			await saveJobPrivateContact({
				jobId: job.id,
				customerId,
				address: userAccount.address,
				phone: userAccount.phone,
				notes: "Shared from profile contact"
			});
			setSharedContactJobs((prev) => ({
				...prev,
				[job.id]: true
			}));
		} finally {
			setUpdatingJobId(null);
		}
	};
	const activeTotalCount = jobs.filter((j) => isTaskActive(j)).length;
	const pendingCount = jobs.filter((j) => j.status === "open").length;
	const inProgressCount = jobs.filter((j) => j.status === "accepted" || j.status === "in_progress").length;
	const completedCount = jobs.filter((j) => j.status === "completed").length;
	const statusFilteredJobs = jobs.filter((job) => {
		if (filterTab === "active") return isTaskActive(job);
		if (filterTab === "pending") return job.status === "open";
		if (filterTab === "in_progress") return job.status === "accepted" || job.status === "in_progress";
		if (filterTab === "completed") return job.status === "completed";
		return true;
	});
	const filteredJobs = filterTasksByKeyword(statusFilteredJobs, effectiveQuery);
	const statusLabel = {
		open: `${t.statusPending} · Receiving Offers`,
		accepted: `${t.statusAccepted} · Worker Assigned`,
		in_progress: t.statusInProgress,
		completed: t.statusCompleted,
		cancelled: t.statusCancelled
	};
	return /* @__PURE__ */ jsxDEV("section", {
		className: "bg-white border border-slate-200 rounded-2xl p-6 space-y-5",
		children: [
			/* @__PURE__ */ jsxDEV("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4",
				children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h2", {
					className: "text-lg font-bold text-slate-900",
					children: "Your Posted Jobs & Live Status"
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 528,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("p", {
					className: "text-xs text-slate-500 mt-0.5",
					children: "Track real-time progress from Pending to Completed, search requirements, and message workers."
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 529,
					columnNumber: 11
				}, this)] }, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 527,
					columnNumber: 9
				}, this), jobs.length > 0 && /* @__PURE__ */ jsxDEV("div", {
					className: "inline-flex flex-wrap p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl gap-1",
					children: [
						{
							id: "all",
							label: `All (${jobs.length})`
						},
						{
							id: "active",
							label: `Active (${activeTotalCount})`
						},
						{
							id: "pending",
							label: `${t.statusPending} (${pendingCount})`
						},
						{
							id: "in_progress",
							label: `${t.statusInProgress} (${inProgressCount})`
						},
						{
							id: "completed",
							label: `${t.statusCompleted} (${completedCount})`
						}
					].map((tabItem) => /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => setFilterTab(tabItem.id),
						className: `px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${filterTab === tabItem.id ? "bg-white text-teal-800 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
						children: tabItem.label
					}, tabItem.id, false, {
						fileName: _jsxFileName$2,
						lineNumber: 546,
						columnNumber: 15
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 536,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$2,
				lineNumber: 526,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				className: "rounded-xl bg-[#FAFAF9] border border-slate-200 p-4 space-y-3",
				children: [
					/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-col md:flex-row md:items-center justify-between gap-3",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ jsxDEV(BellRing, { className: "w-4 h-4 text-teal-700 shrink-0" }, void 0, false, {
										fileName: _jsxFileName$2,
										lineNumber: 568,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("h3", {
										className: "text-xs sm:text-sm font-bold text-slate-900",
										children: "Real-Time Task Push Notifications (FCM)"
									}, void 0, false, {
										fileName: _jsxFileName$2,
										lineNumber: 569,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("span", {
										className: `px-2 py-0.5 rounded-md text-[11px] font-semibold border ${fcmRegistration?.pushEnabled && pushPermission === "granted" ? "bg-teal-50 border-teal-200 text-teal-800" : "bg-white border-slate-200 text-slate-600"}`,
										children: fcmRegistration?.pushEnabled && pushPermission === "granted" ? fcmRegistration.token ? "FCM Token Active" : "Live SW Push Active" : pushPermission === "denied" ? "Blocked in Browser" : "Off"
									}, void 0, false, {
										fileName: _jsxFileName$2,
										lineNumber: 572,
										columnNumber: 15
									}, this),
									unreadCustomerNotificationCount > 0 && /* @__PURE__ */ jsxDEV("span", {
										className: "px-2 py-0.5 rounded-full bg-amber-600 text-white text-[10px] font-bold font-mono-tabular",
										children: [unreadCustomerNotificationCount, " unread"]
									}, void 0, true, {
										fileName: _jsxFileName$2,
										lineNumber: 588,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$2,
								lineNumber: 567,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-600",
								children: "Receive instant push alerts when a worker accepts your task, sends a price offer, starts work, or messages you in Inbox."
							}, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 593,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$2,
							lineNumber: 566,
							columnNumber: 11
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap items-center gap-2 shrink-0",
							children: [/* @__PURE__ */ jsxDEV("button", {
								type: "button",
								disabled: pushLoading,
								onClick: async () => {
									setPushLoading(true);
									try {
										const res = await enablePushAlerts();
										setPushFeedback(res.message);
									} finally {
										setPushLoading(false);
									}
								},
								className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-teal-700 hover:bg-teal-800 text-white whitespace-nowrap disabled:opacity-60",
								children: [/* @__PURE__ */ jsxDEV(Bell, { className: "w-3.5 h-3.5" }, void 0, false, {
									fileName: _jsxFileName$2,
									lineNumber: 614,
									columnNumber: 15
								}, this), pushLoading ? "Enabling..." : fcmRegistration?.pushEnabled && pushPermission === "granted" ? "Refresh Push Token" : "Enable Task Push Alerts"]
							}, void 0, true, {
								fileName: _jsxFileName$2,
								lineNumber: 600,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								disabled: pushLoading,
								onClick: async () => {
									setPushLoading(true);
									try {
										const res = await sendTestCustomerPush();
										setPushFeedback(res.message);
									} finally {
										setPushLoading(false);
									}
								},
								className: "px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 whitespace-nowrap disabled:opacity-60",
								children: "Send Test Push"
							}, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 621,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$2,
							lineNumber: 599,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$2,
						lineNumber: 565,
						columnNumber: 9
					}, this),
					pushFeedback && /* @__PURE__ */ jsxDEV("p", {
						className: "text-xs text-teal-900 bg-teal-50 border border-teal-200 rounded-lg px-3 py-1.5",
						children: pushFeedback
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 641,
						columnNumber: 11
					}, this),
					customerNotifications.length > 0 && /* @__PURE__ */ jsxDEV("div", {
						className: "pt-2.5 border-t border-slate-200 space-y-2",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ jsxDEV("span", {
								className: "text-[11px] font-bold text-slate-700",
								children: [
									"Recent Task Push Alerts (",
									customerNotifications.length,
									")"
								]
							}, void 0, true, {
								fileName: _jsxFileName$2,
								lineNumber: 649,
								columnNumber: 15
							}, this), unreadCustomerNotificationCount > 0 && /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => void markAllCustomerAlertsRead(),
								className: "text-[11px] font-semibold text-teal-800 hover:underline",
								children: "Mark all read"
							}, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 653,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$2,
							lineNumber: 648,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1.5 max-h-40 overflow-y-auto pr-1",
							children: customerNotifications.slice(0, 6).map((alert) => /* @__PURE__ */ jsxDEV("div", {
								className: `p-2.5 rounded-lg border flex items-start justify-between gap-3 text-xs ${alert.read ? "bg-white border-slate-200 text-slate-600" : "bg-amber-50/70 border-amber-200 text-slate-900"}`,
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ jsxDEV("p", {
										className: "font-semibold truncate",
										children: alert.title
									}, void 0, false, {
										fileName: _jsxFileName$2,
										lineNumber: 673,
										columnNumber: 21
									}, this), /* @__PURE__ */ jsxDEV("p", {
										className: "text-[11px] text-slate-600 line-clamp-2",
										children: alert.body
									}, void 0, false, {
										fileName: _jsxFileName$2,
										lineNumber: 674,
										columnNumber: 21
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$2,
									lineNumber: 672,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("div", {
									className: "flex items-center gap-2 shrink-0",
									children: [alert.jobId && /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => {
											setHighlightedJobId(alert.jobId);
											if (!alert.read) markWorkerAlertRead(alert.id);
										},
										className: "px-2 py-1 rounded-md bg-white border border-teal-200 text-[11px] font-semibold text-teal-800 hover:bg-teal-50 whitespace-nowrap",
										children: "Open Job"
									}, void 0, false, {
										fileName: _jsxFileName$2,
										lineNumber: 678,
										columnNumber: 23
									}, this), !alert.read && /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => void markWorkerAlertRead(alert.id),
										className: "text-[11px] font-semibold text-teal-800 hover:underline shrink-0",
										children: "Mark read"
									}, void 0, false, {
										fileName: _jsxFileName$2,
										lineNumber: 690,
										columnNumber: 23
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$2,
									lineNumber: 676,
									columnNumber: 19
								}, this)]
							}, alert.id, true, {
								fileName: _jsxFileName$2,
								lineNumber: 664,
								columnNumber: 17
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 662,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$2,
						lineNumber: 647,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$2,
				lineNumber: 564,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "relative flex items-center",
					children: [
						/* @__PURE__ */ jsxDEV(Search, { className: "w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" }, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 709,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("input", {
							id: "customer-task-keyword-search",
							type: "search",
							"aria-label": "Search posted tasks by description or service requirement",
							value: effectiveQuery,
							onChange: (e) => setEffectiveQuery(e.target.value),
							placeholder: "Filter tasks by keyword, description, or service requirement (e.g. sink tap, R32 gas, hinge)...",
							className: "w-full pl-10 pr-20 py-2.5 text-sm bg-[#FAFAF9] border border-slate-300 rounded-xl text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-teal-700"
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 710,
							columnNumber: 11
						}, this),
						effectiveQuery.trim() && /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => setEffectiveQuery(""),
							className: "absolute right-2.5 inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 rounded-lg",
							children: [/* @__PURE__ */ jsxDEV(X, { className: "w-3 h-3" }, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 725,
								columnNumber: 15
							}, this), "Clear"]
						}, void 0, true, {
							fileName: _jsxFileName$2,
							lineNumber: 720,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 708,
					columnNumber: 9
				}, this), (effectiveQuery.trim() || filterTab === "active") && jobs.length > 0 && /* @__PURE__ */ jsxDEV("p", {
					className: "text-xs text-slate-500",
					children: [
						"Showing ",
						/* @__PURE__ */ jsxDEV("span", {
							className: "font-semibold text-slate-800",
							children: filteredJobs.length
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 732,
							columnNumber: 21
						}, this),
						" of",
						" ",
						jobs.length,
						" tasks",
						effectiveQuery.trim() ? ` matching “${effectiveQuery.trim()}”` : "",
						"."
					]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 731,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$2,
				lineNumber: 707,
				columnNumber: 7
			}, this),
			filteredJobs.length === 0 ? /* @__PURE__ */ jsxDEV("div", {
				className: "py-4 space-y-2",
				children: [/* @__PURE__ */ jsxDEV("p", {
					className: "text-sm text-slate-600",
					children: jobs.length === 0 ? "You have not posted any work requests yet. Use the form on the left to post your first job." : effectiveQuery.trim() ? `No tasks match "${effectiveQuery.trim()}" in the selected filter.` : "No requests in this status filter yet."
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 741,
					columnNumber: 11
				}, this), jobs.length > 0 && effectiveQuery.trim() && /* @__PURE__ */ jsxDEV("button", {
					type: "button",
					onClick: () => {
						setEffectiveQuery("");
						setFilterTab("all");
					},
					className: "px-3 py-1.5 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg hover:bg-teal-100",
					children: "Reset search & filters"
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 749,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$2,
				lineNumber: 740,
				columnNumber: 9
			}, this) : /* @__PURE__ */ jsxDEV("div", {
				className: "space-y-5",
				children: filteredJobs.map((job, idx) => {
					const existingReview = reviews.find((r) => r.jobId === job.id);
					const isPaid = (job.paymentStatus || "unpaid") === "paid";
					const showChat = canChatOnAcceptedJob(job, customerId);
					const canRate = canRateCompletedJob(job, reviews, customerId);
					const canShareInboxContact = Boolean(job.sourceOfferId) && !sharedContactJobs[job.id] && (job.status === "accepted" || job.status === "in_progress") && Boolean(userAccount?.address) && Boolean(userAccount?.phone);
					const isHighlighted = highlightedJobId === job.id;
					return /* @__PURE__ */ jsxDEV("article", {
						id: `job-${job.id}`,
						"data-highlighted": isHighlighted ? "true" : void 0,
						className: `border rounded-xl p-5 space-y-3 transition-colors ${isHighlighted ? "border-teal-600 ring-2 ring-teal-500/25 bg-teal-50/20" : "border-slate-200 bg-white"}`,
						children: [
							isHighlighted && /* @__PURE__ */ jsxDEV("div", {
								className: "text-[11px] font-bold text-teal-800 flex items-center justify-between gap-2 pb-1 border-b border-teal-200/70",
								children: [/* @__PURE__ */ jsxDEV("span", { children: "Opened from notification" }, void 0, false, {
									fileName: _jsxFileName$2,
									lineNumber: 790,
									columnNumber: 21
								}, this), /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => setHighlightedJobId(""),
									className: "text-slate-500 hover:text-slate-900 font-semibold",
									children: "Clear highlight"
								}, void 0, false, {
									fileName: _jsxFileName$2,
									lineNumber: 791,
									columnNumber: 21
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$2,
								lineNumber: 789,
								columnNumber: 19
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-wrap items-start justify-between gap-3",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ jsxDEV("div", {
										className: "text-xs text-slate-500 flex flex-wrap items-center gap-1.5",
										children: [
											/* @__PURE__ */ jsxDEV("span", {
												className: "font-semibold text-teal-800",
												children: getJobServiceDisplayName(job)
											}, void 0, false, {
												fileName: _jsxFileName$2,
												lineNumber: 803,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("span", {
												"aria-hidden": "true",
												children: "·"
											}, void 0, false, {
												fileName: _jsxFileName$2,
												lineNumber: 806,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("span", { children: job.locationName || `${job.area}, ${job.city}` }, void 0, false, {
												fileName: _jsxFileName$2,
												lineNumber: 807,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("span", {
												"aria-hidden": "true",
												children: "·"
											}, void 0, false, {
												fileName: _jsxFileName$2,
												lineNumber: 808,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("span", { children: statusLabel[job.status] }, void 0, false, {
												fileName: _jsxFileName$2,
												lineNumber: 809,
												columnNumber: 23
											}, this),
											job.status === "completed" && /* @__PURE__ */ jsxDEV(Fragment, { children: [/* @__PURE__ */ jsxDEV("span", {
												"aria-hidden": "true",
												children: "·"
											}, void 0, false, {
												fileName: _jsxFileName$2,
												lineNumber: 812,
												columnNumber: 27
											}, this), /* @__PURE__ */ jsxDEV("span", {
												className: isPaid ? "font-semibold text-teal-700" : "font-semibold text-amber-700",
												children: isPaid ? "Paid" : "Unpaid"
											}, void 0, false, {
												fileName: _jsxFileName$2,
												lineNumber: 813,
												columnNumber: 27
											}, this)] }, void 0, true, {
												fileName: _jsxFileName$2,
												lineNumber: 811,
												columnNumber: 25
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName$2,
										lineNumber: 802,
										columnNumber: 21
									}, this), /* @__PURE__ */ jsxDEV("h3", {
										className: "text-base font-bold text-slate-900",
										children: job.title
									}, void 0, false, {
										fileName: _jsxFileName$2,
										lineNumber: 825,
										columnNumber: 21
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$2,
									lineNumber: 801,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("div", {
									className: "text-right",
									children: [/* @__PURE__ */ jsxDEV("div", {
										className: "text-xs text-slate-500",
										children: job.agreedPrice > 0 ? "Agreed Price" : "Your Offer"
									}, void 0, false, {
										fileName: _jsxFileName$2,
										lineNumber: 829,
										columnNumber: 21
									}, this), /* @__PURE__ */ jsxDEV("div", {
										className: "text-base font-bold font-mono-tabular text-slate-900",
										children: formatCurrencyRs(job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice)
									}, void 0, false, {
										fileName: _jsxFileName$2,
										lineNumber: 832,
										columnNumber: 21
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$2,
									lineNumber: 828,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$2,
								lineNumber: 800,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV(JobStatusTracker, { status: job.status }, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 839,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "text-xs text-slate-600",
								children: ["Tasks: ", job.scopeItems.join(" · ")]
							}, void 0, true, {
								fileName: _jsxFileName$2,
								lineNumber: 841,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-600 inline-flex items-center gap-1.5",
								children: [/* @__PURE__ */ jsxDEV(CalendarClock, { className: "w-3.5 h-3.5 text-teal-700 shrink-0" }, void 0, false, {
									fileName: _jsxFileName$2,
									lineNumber: 846,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("span", { children: formatJobScheduleSummary(job) }, void 0, false, {
									fileName: _jsxFileName$2,
									lineNumber: 847,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$2,
								lineNumber: 845,
								columnNumber: 17
							}, this),
							(() => {
								const readiness = getJobReadinessInfo(job);
								return /* @__PURE__ */ jsxDEV("div", {
									className: `px-3 py-2 rounded-lg border text-xs flex items-start gap-2 ${readiness.isVerified ? "bg-teal-50/60 border-teal-200 text-teal-900" : "bg-[#FAFAF9] border-slate-200 text-slate-600"}`,
									children: [/* @__PURE__ */ jsxDEV(ShieldCheck, { className: `w-3.5 h-3.5 shrink-0 mt-0.5 ${readiness.isVerified ? "text-teal-700" : "text-slate-400"}` }, void 0, false, {
										fileName: _jsxFileName$2,
										lineNumber: 860,
										columnNumber: 23
									}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("span", {
										className: "font-semibold",
										children: readiness.statusLabel
									}, void 0, false, {
										fileName: _jsxFileName$2,
										lineNumber: 866,
										columnNumber: 25
									}, this), readiness.note ? /* @__PURE__ */ jsxDEV("span", { children: [" · ", readiness.note] }, void 0, true, {
										fileName: _jsxFileName$2,
										lineNumber: 867,
										columnNumber: 43
									}, this) : null] }, void 0, true, {
										fileName: _jsxFileName$2,
										lineNumber: 865,
										columnNumber: 23
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$2,
									lineNumber: 853,
									columnNumber: 21
								}, this);
							})(),
							job.description && /* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-600 bg-[#FAFAF9] p-3 rounded-lg border border-slate-200",
								children: job.description
							}, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 874,
								columnNumber: 19
							}, this),
							job.voiceNoteDataUrl && /* @__PURE__ */ jsxDEV("div", {
								className: "p-3 rounded-lg bg-[#FAFAF9] border border-slate-200 space-y-1",
								children: [/* @__PURE__ */ jsxDEV("span", {
									className: "block text-[11px] font-semibold text-slate-700",
									children: [
										"Customer Voice Note",
										" ",
										job.voiceNoteDurationSec ? `(${job.voiceNoteDurationSec}s)` : ""
									]
								}, void 0, true, {
									fileName: _jsxFileName$2,
									lineNumber: 881,
									columnNumber: 21
								}, this), /* @__PURE__ */ jsxDEV("audio", {
									controls: true,
									src: job.voiceNoteDataUrl,
									className: "h-8 w-full max-w-sm"
								}, void 0, false, {
									fileName: _jsxFileName$2,
									lineNumber: 885,
									columnNumber: 21
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$2,
								lineNumber: 880,
								columnNumber: 19
							}, this),
							/* @__PURE__ */ jsxDEV(PhotoGalleryStrip, {
								photos: job.issuePhotoDataUrls,
								label: "Issue Photos"
							}, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 889,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV(PhotoGalleryStrip, {
								photos: job.completionPhotoDataUrls,
								label: "Completion Photos"
							}, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 890,
								columnNumber: 17
							}, this),
							canShareInboxContact && /* @__PURE__ */ jsxDEV("div", {
								className: "p-3 rounded-xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-2 text-xs",
								children: [/* @__PURE__ */ jsxDEV("span", {
									className: "text-amber-900 inline-flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ jsxDEV(Lock, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
											fileName: _jsxFileName$2,
											lineNumber: 895,
											columnNumber: 23
										}, this),
										"Started from Inbox offer — share your saved street address & phone with",
										" ",
										job.assignedWorkerName,
										"?"
									]
								}, void 0, true, {
									fileName: _jsxFileName$2,
									lineNumber: 894,
									columnNumber: 21
								}, this), /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									disabled: updatingJobId === job.id,
									onClick: () => handleShareProfileContact(job),
									className: "px-3 py-1 rounded-lg bg-amber-700 hover:bg-amber-800 text-white font-semibold",
									children: "Share Street Address & Phone"
								}, void 0, false, {
									fileName: _jsxFileName$2,
									lineNumber: 899,
									columnNumber: 21
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$2,
								lineNumber: 893,
								columnNumber: 19
							}, this),
							job.status === "open" && /* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-wrap items-center justify-between gap-3 pt-1",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "flex flex-wrap items-center gap-1.5",
									children: [
										/* @__PURE__ */ jsxDEV("span", {
											className: "text-xs text-slate-500 mr-0.5",
											children: "Boost price:"
										}, void 0, false, {
											fileName: _jsxFileName$2,
											lineNumber: 913,
											columnNumber: 23
										}, this),
										/* @__PURE__ */ jsxDEV("button", {
											type: "button",
											disabled: updatingJobId === job.id,
											onClick: () => handlePriceAdjust(job, -200),
											className: "px-2 py-1 text-xs font-semibold font-mono-tabular border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50",
											children: "-200"
										}, void 0, false, {
											fileName: _jsxFileName$2,
											lineNumber: 914,
											columnNumber: 23
										}, this),
										BOOST_PRICE_INCREMENTS.map((delta) => /* @__PURE__ */ jsxDEV("button", {
											type: "button",
											disabled: updatingJobId === job.id,
											onClick: () => handleBoostPrice(job, delta),
											className: "px-2.5 py-1 text-xs font-semibold font-mono-tabular border border-teal-300 bg-teal-50/70 text-teal-900 rounded-lg hover:bg-teal-100 disabled:opacity-50",
											children: ["+Rs. ", delta]
										}, delta, true, {
											fileName: _jsxFileName$2,
											lineNumber: 923,
											columnNumber: 25
										}, this)),
										(job.boostCount || 0) > 0 && /* @__PURE__ */ jsxDEV("span", {
											className: "text-[11px] font-mono-tabular font-semibold text-teal-800 ml-1",
											children: [
												"· Boosted ",
												job.boostCount,
												"×"
											]
										}, void 0, true, {
											fileName: _jsxFileName$2,
											lineNumber: 934,
											columnNumber: 25
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$2,
									lineNumber: 912,
									columnNumber: 21
								}, this), /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									disabled: updatingJobId === job.id,
									onClick: () => setCancelModalJob(job),
									className: "inline-flex items-center gap-1 text-xs font-semibold text-rose-700 hover:underline",
									children: [/* @__PURE__ */ jsxDEV(CircleX, { className: "w-3.5 h-3.5" }, void 0, false, {
										fileName: _jsxFileName$2,
										lineNumber: 946,
										columnNumber: 23
									}, this), "Cancel Request"]
								}, void 0, true, {
									fileName: _jsxFileName$2,
									lineNumber: 940,
									columnNumber: 21
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$2,
								lineNumber: 911,
								columnNumber: 19
							}, this),
							job.status === "open" && /* @__PURE__ */ jsxDEV(JobOffersFeed, { job }, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 952,
								columnNumber: 43
							}, this),
							job.status === "cancelled" && (job.cancellationReason || job.cancellationNote) && /* @__PURE__ */ jsxDEV("div", {
								className: "px-3.5 py-2.5 rounded-xl bg-rose-50/70 border border-rose-200 text-xs text-rose-900 space-y-0.5",
								children: [/* @__PURE__ */ jsxDEV("p", {
									className: "font-semibold",
									children: [
										job.cancelledByRole === "worker" ? "Cancelled by Worker" : "Cancelled by Customer",
										" ",
										"· ",
										getCancellationReasonLabel(job.cancellationReason, language)
									]
								}, void 0, true, {
									fileName: _jsxFileName$2,
									lineNumber: 956,
									columnNumber: 21
								}, this), job.cancellationNote && /* @__PURE__ */ jsxDEV("p", {
									className: "text-rose-800",
									children: job.cancellationNote
								}, void 0, false, {
									fileName: _jsxFileName$2,
									lineNumber: 963,
									columnNumber: 23
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$2,
								lineNumber: 955,
								columnNumber: 19
							}, this),
							(job.status === "accepted" || job.status === "in_progress") && /* @__PURE__ */ jsxDEV("div", {
								className: "mt-3 pt-3 border-t border-slate-200 space-y-3",
								children: [/* @__PURE__ */ jsxDEV(CustomerArrivalPinCard, {
									jobId: job.id,
									customerId,
									assignedWorkerId: job.assignedWorkerId,
									status: job.status,
									verifiedPin: job.verifiedArrivalPin,
									onPinLoaded: (pin) => setPinByJobId((prev) => prev[job.id] === pin ? prev : {
										...prev,
										[job.id]: pin
									})
								}, void 0, false, {
									fileName: _jsxFileName$2,
									lineNumber: 970,
									columnNumber: 21
								}, this), /* @__PURE__ */ jsxDEV("div", {
									className: "flex flex-wrap items-center justify-between gap-3",
									children: [/* @__PURE__ */ jsxDEV("div", {
										className: "text-xs text-slate-700",
										children: [
											"Assigned Worker:",
											" ",
											/* @__PURE__ */ jsxDEV("span", {
												className: "font-bold text-slate-900",
												children: job.assignedWorkerName
											}, void 0, false, {
												fileName: _jsxFileName$2,
												lineNumber: 985,
												columnNumber: 25
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName$2,
										lineNumber: 983,
										columnNumber: 23
									}, this), /* @__PURE__ */ jsxDEV("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [
											/* @__PURE__ */ jsxDEV("select", {
												"aria-label": `Payment method for ${job.title}`,
												value: paymentMethodByJob[job.id] || "cash",
												onChange: (e) => setPaymentMethodByJob((prev) => ({
													...prev,
													[job.id]: e.target.value
												})),
												className: "px-2.5 py-1.5 text-xs bg-[#FAFAF9] border border-slate-300 rounded-lg",
												children: Object.keys(PAYMENT_METHOD_LABELS).map((method) => /* @__PURE__ */ jsxDEV("option", {
													value: method,
													children: PAYMENT_METHOD_LABELS[method]
												}, method, false, {
													fileName: _jsxFileName$2,
													lineNumber: 1e3,
													columnNumber: 29
												}, this))
											}, void 0, false, {
												fileName: _jsxFileName$2,
												lineNumber: 988,
												columnNumber: 25
											}, this),
											(paymentMethodByJob[job.id] || "cash") !== "cash" && /* @__PURE__ */ jsxDEV("input", {
												type: "text",
												maxLength: 80,
												"aria-label": "Optional payment transaction reference",
												value: paymentRefByJob[job.id] || "",
												onChange: (e) => setPaymentRefByJob((prev) => ({
													...prev,
													[job.id]: e.target.value
												})),
												placeholder: "Ref # (optional)",
												className: "w-32 px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
											}, void 0, false, {
												fileName: _jsxFileName$2,
												lineNumber: 1006,
												columnNumber: 27
											}, this),
											/* @__PURE__ */ jsxDEV("button", {
												type: "button",
												onClick: () => setSafetyJob(job),
												className: "inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-rose-800 bg-rose-50 border border-rose-200 hover:bg-rose-100 rounded-lg",
												children: [/* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-3.5 h-3.5" }, void 0, false, {
													fileName: _jsxFileName$2,
													lineNumber: 1026,
													columnNumber: 27
												}, this), "Safety Shield"]
											}, void 0, true, {
												fileName: _jsxFileName$2,
												lineNumber: 1021,
												columnNumber: 25
											}, this),
											job.status === "accepted" && /* @__PURE__ */ jsxDEV("button", {
												type: "button",
												disabled: updatingJobId === job.id,
												onClick: () => setCancelModalJob(job),
												className: "text-xs font-semibold text-rose-700 hover:underline px-1",
												children: "Cancel"
											}, void 0, false, {
												fileName: _jsxFileName$2,
												lineNumber: 1030,
												columnNumber: 27
											}, this),
											/* @__PURE__ */ jsxDEV("button", {
												type: "button",
												disabled: updatingJobId === job.id,
												onClick: () => handleCompleteAndPaid(job),
												className: "inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg",
												children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-3.5 h-3.5" }, void 0, false, {
													fileName: _jsxFileName$2,
													lineNumber: 1045,
													columnNumber: 27
												}, this), "Complete & Confirm Paid"]
											}, void 0, true, {
												fileName: _jsxFileName$2,
												lineNumber: 1039,
												columnNumber: 25
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName$2,
										lineNumber: 987,
										columnNumber: 23
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$2,
									lineNumber: 982,
									columnNumber: 21
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$2,
								lineNumber: 969,
								columnNumber: 19
							}, this),
							showChat && /* @__PURE__ */ jsxDEV(AcceptedJobChatPanel, {
								job,
								currentUserId: customerId,
								currentUserName: userAccount?.displayName || job.customerName || "Customer",
								emailVerified,
								defaultOpen: idx === 0 && (job.status === "accepted" || job.status === "in_progress"),
								onOpenFullInbox: onMessageWorker ? (j) => onMessageWorker(j.assignedWorkerId, j.assignedWorkerName) : void 0
							}, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 1054,
								columnNumber: 19
							}, this),
							job.status === "completed" && !isPaid && /* @__PURE__ */ jsxDEV("div", {
								className: "mt-3 pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ jsxDEV("span", {
									className: "text-xs text-amber-700 font-medium",
									children: "Work completed — confirm once you have paid the worker"
								}, void 0, false, {
									fileName: _jsxFileName$2,
									lineNumber: 1072,
									columnNumber: 21
								}, this), /* @__PURE__ */ jsxDEV("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ jsxDEV("select", {
											"aria-label": `Payment method for ${job.title}`,
											value: paymentMethodByJob[job.id] || job.paymentMethod || "cash",
											onChange: (e) => setPaymentMethodByJob((prev) => ({
												...prev,
												[job.id]: e.target.value
											})),
											className: "px-2.5 py-1.5 text-xs bg-[#FAFAF9] border border-slate-300 rounded-lg",
											children: Object.keys(PAYMENT_METHOD_LABELS).map((method) => /* @__PURE__ */ jsxDEV("option", {
												value: method,
												children: PAYMENT_METHOD_LABELS[method]
											}, method, false, {
												fileName: _jsxFileName$2,
												lineNumber: 1088,
												columnNumber: 27
											}, this))
										}, void 0, false, {
											fileName: _jsxFileName$2,
											lineNumber: 1076,
											columnNumber: 23
										}, this),
										(paymentMethodByJob[job.id] || "cash") !== "cash" && /* @__PURE__ */ jsxDEV("input", {
											type: "text",
											maxLength: 80,
											"aria-label": "Optional payment transaction reference",
											value: paymentRefByJob[job.id] || "",
											onChange: (e) => setPaymentRefByJob((prev) => ({
												...prev,
												[job.id]: e.target.value
											})),
											placeholder: "Ref # (optional)",
											className: "w-32 px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
										}, void 0, false, {
											fileName: _jsxFileName$2,
											lineNumber: 1094,
											columnNumber: 25
										}, this),
										/* @__PURE__ */ jsxDEV("button", {
											type: "button",
											disabled: updatingJobId === job.id,
											onClick: () => handleConfirmPaid(job),
											className: "inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg",
											children: [/* @__PURE__ */ jsxDEV(Wallet, { className: "w-3.5 h-3.5" }, void 0, false, {
												fileName: _jsxFileName$2,
												lineNumber: 1115,
												columnNumber: 25
											}, this), "Confirm Paid"]
										}, void 0, true, {
											fileName: _jsxFileName$2,
											lineNumber: 1109,
											columnNumber: 23
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$2,
									lineNumber: 1075,
									columnNumber: 21
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$2,
								lineNumber: 1071,
								columnNumber: 19
							}, this),
							job.status === "completed" && isPaid && job.paymentMethod && /* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-teal-800 font-medium",
								children: [
									"Paid via ",
									PAYMENT_METHOD_LABELS[job.paymentMethod],
									job.paymentReference ? ` · Ref: ${job.paymentReference}` : ""
								]
							}, void 0, true, {
								fileName: _jsxFileName$2,
								lineNumber: 1123,
								columnNumber: 19
							}, this),
							canRate && /* @__PURE__ */ jsxDEV("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-[11px] font-bold text-amber-900",
									children: [/* @__PURE__ */ jsxDEV(Star, { className: "w-3.5 h-3.5 fill-amber-500 text-amber-500 shrink-0" }, void 0, false, {
										fileName: _jsxFileName$2,
										lineNumber: 1132,
										columnNumber: 23
									}, this), /* @__PURE__ */ jsxDEV("span", { children: [
										"Completed · Rate ",
										job.assignedWorkerName || "Worker",
										" (1–5★)"
									] }, void 0, true, {
										fileName: _jsxFileName$2,
										lineNumber: 1133,
										columnNumber: 23
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$2,
									lineNumber: 1131,
									columnNumber: 21
								}, this), /* @__PURE__ */ jsxDEV(JobReviewForm$1, { job }, void 0, false, {
									fileName: _jsxFileName$2,
									lineNumber: 1135,
									columnNumber: 21
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$2,
								lineNumber: 1130,
								columnNumber: 19
							}, this),
							job.status === "completed" && existingReview && /* @__PURE__ */ jsxDEV("div", {
								className: "mt-3 pt-3 border-t border-slate-200 text-xs text-slate-600 flex items-center gap-2",
								children: [/* @__PURE__ */ jsxDEV(Star, { className: "w-3.5 h-3.5 fill-amber-500 text-amber-500 shrink-0" }, void 0, false, {
									fileName: _jsxFileName$2,
									lineNumber: 1141,
									columnNumber: 21
								}, this), /* @__PURE__ */ jsxDEV("span", { children: [
									"Your rating: ",
									existingReview.rating,
									"/5",
									existingReview.comment ? ` — "${existingReview.comment}"` : ""
								] }, void 0, true, {
									fileName: _jsxFileName$2,
									lineNumber: 1142,
									columnNumber: 21
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$2,
								lineNumber: 1140,
								columnNumber: 19
							}, this),
							(job.assignedWorkerId || job.status === "completed") && /* @__PURE__ */ jsxDEV("div", {
								className: "pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3",
								children: [job.status === "completed" ? /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => setReceiptJob(job),
									className: "inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 hover:underline",
									children: [/* @__PURE__ */ jsxDEV(Receipt, { className: "w-3.5 h-3.5" }, void 0, false, {
										fileName: _jsxFileName$2,
										lineNumber: 1157,
										columnNumber: 25
									}, this), "View / Download Receipt"]
								}, void 0, true, {
									fileName: _jsxFileName$2,
									lineNumber: 1152,
									columnNumber: 23
								}, this) : /* @__PURE__ */ jsxDEV("span", {}, void 0, false, {
									fileName: _jsxFileName$2,
									lineNumber: 1161,
									columnNumber: 23
								}, this), job.assignedWorkerId && /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => setDisputeJob(job),
									className: "inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-rose-700",
									children: [/* @__PURE__ */ jsxDEV(Flag, { className: "w-3.5 h-3.5" }, void 0, false, {
										fileName: _jsxFileName$2,
										lineNumber: 1169,
										columnNumber: 25
									}, this), "Report Dispute"]
								}, void 0, true, {
									fileName: _jsxFileName$2,
									lineNumber: 1164,
									columnNumber: 23
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$2,
								lineNumber: 1150,
								columnNumber: 19
							}, this)
						]
					}, job.id, true, {
						fileName: _jsxFileName$2,
						lineNumber: 778,
						columnNumber: 15
					}, this);
				})
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 762,
				columnNumber: 9
			}, this),
			receiptJob && /* @__PURE__ */ jsxDEV(Suspense, {
				fallback: null,
				children: /* @__PURE__ */ jsxDEV(JobReceiptModal$1, {
					job: receiptJob,
					onClose: () => setReceiptJob(null)
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 1183,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 1182,
				columnNumber: 9
			}, this),
			disputeJob && /* @__PURE__ */ jsxDEV(Suspense, {
				fallback: null,
				children: /* @__PURE__ */ jsxDEV(DisputeReportModal, {
					open: true,
					onClose: () => setDisputeJob(null),
					job: disputeJob,
					reporterId: customerId,
					reporterName: userAccount?.displayName || disputeJob.customerName || "Customer",
					reporterRole: "customer"
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 1189,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 1188,
				columnNumber: 9
			}, this),
			cancelModalJob && /* @__PURE__ */ jsxDEV(Suspense, {
				fallback: null,
				children: /* @__PURE__ */ jsxDEV(CancelJobModal, {
					open: true,
					onClose: () => setCancelModalJob(null),
					job: cancelModalJob,
					actorRole: "customer"
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 1202,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 1201,
				columnNumber: 9
			}, this),
			safetyJob && /* @__PURE__ */ jsxDEV(Suspense, {
				fallback: null,
				children: /* @__PURE__ */ jsxDEV(SafetyShieldModal$1, {
					open: true,
					onClose: () => setSafetyJob(null),
					job: safetyJob,
					actorRole: "customer",
					pinCode: pinByJobId[safetyJob.id] || safetyJob.verifiedArrivalPin
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 1213,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 1212,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$2,
		lineNumber: 525,
		columnNumber: 5
	}, this);
}
// src/utils/kaamAi.ts
var KAAM_AI_SUPPORTED_TRADES = [
	"plumber",
	"electrician",
	"carpenter",
	"cleaner",
	"ac_repair"
];
var KAAM_AI_TRADE_LABELS = {
	plumber: {
		en: "Plumber",
		ur: "پلمبر"
	},
	electrician: {
		en: "Electrician",
		ur: "الیکٹریشن"
	},
	carpenter: {
		en: "Carpenter",
		ur: "بڑھئی"
	},
	cleaner: {
		en: "House Cleaning",
		ur: "گھر کی صفائی"
	},
	ac_repair: {
		en: "AC Technician",
		ur: "اے سی ٹیکنیشن"
	}
};
var TRADE_ALIAS_MAP = [
	{
		trade: "ac_repair",
		patterns: [
			/^ac_repair$/i,
			/\bac\b/i,
			/a\.c\./i,
			/air\s*condition/i,
			/\bsplit\b/i,
			/\bhvac\b/i,
			/\bcooling\b/i,
			/اے\s*سی/
		]
	},
	{
		trade: "plumber",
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
			/پائپ/
		]
	},
	{
		trade: "electrician",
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
			/سوئچ/
		]
	},
	{
		trade: "carpenter",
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
			/دروازہ/
		]
	},
	{
		trade: "cleaner",
		patterns: [
			/^cleaner$/i,
			/\bclean/i,
			/\bsafai\b/i,
			/\bmop\b/i,
			/\bwashing\b/i,
			/\bdeep\s*clean/i,
			/\bhouse\s*keep/i,
			/صفائی/
		]
	}
];
function normalizeKaamAiTrade(raw) {
	if (typeof raw !== "string") return null;
	const trimmed = raw.trim();
	if (!trimmed) return null;
	if (KAAM_AI_SUPPORTED_TRADES.includes(trimmed)) return trimmed;
	const lower = trimmed.toLowerCase();
	for (const entry of TRADE_ALIAS_MAP) if (entry.patterns.some((rx) => rx.test(lower) || rx.test(trimmed))) return entry.trade;
	return null;
}
function getKaamAiTradePricing(trade, scopeCount = 1, customOfferPkr) {
	const def = SERVICE_BY_ID[trade] || CORE_SERVICES[0];
	const hint = computeFairPriceHint(trade, Math.max(1, Math.min(10, Math.round(scopeCount || 1))), customOfferPkr && Number.isFinite(customOfferPkr) ? customOfferPkr : def.suggestedStartPrice);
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
		oneLineExplanation: `${label.en} visits typically start at ${formatCurrencyRs(hint.minFairPrice)}–${formatCurrencyRs(hint.maxFairPrice)} (${def.typicalRangeLabel} overall depending on parts and job size).`
	};
}
function detectKaamAiSafetyHazard(text) {
	const raw = (text || "").trim();
	const lower = raw.toLowerCase();
	if (/gas\s*leak|sui\s*gas|gas\s*smell|gas\s*ki\s*boo|گیس\s*لیک|گیس\s*کی\s*بو/.test(lower) || /گیس\s*لیک|گیس\s*کی\s*بو/.test(raw)) return {
		hasHazard: true,
		hazardType: "gas_leak",
		oneLineTipEn: "Safety first: turn off the main gas valve, open windows, and avoid switches or flames right now.",
		oneLineTipUr: "حفاظتی ہدایت: فوراً گیس کا مین والو بند کریں، کھڑکیاں کھولیں، اور ماچس یا بجلی کے سوئچ نہ چلائیں۔"
	};
	if (/exposed\s*wir|live\s*wire|bare\s*wire|spark|short\s*circuit|electric\s*shock|current\s*(aa|lag)|nangi\s*taar|chingari|کرنٹ|چنگاری|ننگی\s*تار/.test(lower) || /کرنٹ|چنگاری|ننگی\s*تار/.test(raw)) return {
		hasHazard: true,
		hazardType: "exposed_wiring",
		oneLineTipEn: "Safety first: switch off the main breaker immediately and do not touch any exposed or sparking wires.",
		oneLineTipUr: "حفاظتی ہدایت: فوراً مین بریکر بند کر دیں اور کھلی یا چنگاری والی تاروں کو ہاتھ نہ لگائیں۔"
	};
	if (/(water|geyser|motor|tank).*(shock|current|spark)|(shock|current|spark).*(water|geyser|motor|tap)/.test(lower)) return {
		hasHazard: true,
		hazardType: "water_electric",
		oneLineTipEn: "Safety first: turn off the power supply to the wet appliance or motor before going near it.",
		oneLineTipUr: "حفاظتی ہدایت: گیلے آلات یا واٹر موٹر کے قریب جانے سے پہلے اس کی بجلی بند کر دیں۔"
	};
	return {
		hasHazard: false,
		hazardType: null,
		oneLineTipEn: "",
		oneLineTipUr: ""
	};
}
function findEligibleWorkersForKaamAi(workers, params) {
	const cleanCity = sanitizeText(params.city || "", 60).toLowerCase();
	const cleanArea = sanitizeText(params.area || "", 100);
	const limit = Math.min(25, Math.max(1, Math.round(params.limit || 10)));
	const eligiblePool = workers.filter((w) => {
		if (!w || !w.uid || !w.isAvailable) return false;
		if (params.excludeUserId && w.uid === params.excludeUserId) return false;
		if (cleanCity && (w.city || "").trim().toLowerCase() !== cleanCity) return false;
		return true;
	});
	return filterAndRankWorkers(eligiblePool, params.trade, params.city || "", cleanArea, false, "match", params.reviews || [], false).slice(0, limit).map((w) => ({
		uid: w.uid,
		displayName: sanitizeText(w.displayName || "Skilled Worker", 80),
		workerTitle: sanitizeText(w.workerTitle || KAAM_AI_TRADE_LABELS[params.trade].en, 80),
		city: sanitizeText(w.city || "", 60),
		area: sanitizeText(w.area || "", 100),
		baseRate: Math.round(Number(w.baseRate || 0)),
		isVerified: isWorkerVerifiedBadge(w),
		isAvailable: Boolean(w.isAvailable),
		areaMatchScore: w.areaMatchScore
	}));
}
function normalizeKaamAiUrgency(raw) {
	if (typeof raw !== "string") return "today";
	const lower = raw.trim().toLowerCase();
	if (lower === "now" || lower === "urgent" || lower === "asap" || lower === "emergency" || lower === "abhi" || lower === "foran") return "now";
	if (lower === "scheduled" || lower === "later" || lower === "tomorrow" || lower === "kal") return "scheduled";
	return "today";
}
function sanitizeCreateJobArgs(rawArgs, defaults) {
	const trade = normalizeKaamAiTrade(rawArgs.trade);
	if (!trade) return {
		ok: false,
		error: "Unsupported or unclear trade. Kaam AI supports plumber, electrician, carpenter, cleaner, and AC technician (ac_repair)."
	};
	const city = sanitizeText(typeof rawArgs.city === "string" && rawArgs.city.trim() ? rawArgs.city : defaults?.defaultCity || "Lahore", 60);
	const area = sanitizeText(typeof rawArgs.area === "string" && rawArgs.area.trim() ? rawArgs.area : defaults?.defaultArea || "", 100);
	if (city.length < 2 || area.length < 2) return {
		ok: false,
		error: "A valid city and neighborhood/area are required before posting the job."
	};
	const rawScope = Array.isArray(rawArgs.scopeItems) ? rawArgs.scopeItems.filter((item) => typeof item === "string").map((item) => sanitizeText(item, 120)).filter(Boolean).slice(0, 8) : [];
	const description = sanitizeText(typeof rawArgs.description === "string" ? rawArgs.description : "", 600);
	const scopeItems = rawScope.length > 0 ? rawScope : [sanitizeText(typeof rawArgs.title === "string" && rawArgs.title.trim() ? rawArgs.title : description || `${KAAM_AI_TRADE_LABELS[trade].en} inspection & repair`, 120)];
	const title = typeof rawArgs.title === "string" && rawArgs.title.trim().length >= 3 ? sanitizeText(rawArgs.title, 120) : buildStructuredJobTitle(trade, scopeItems);
	const urgency = normalizeKaamAiUrgency(rawArgs.urgency);
	const scheduledFor = urgency === "now" ? "Within 1–2 hours" : urgency === "scheduled" ? sanitizeText(typeof rawArgs.scheduledFor === "string" ? rawArgs.scheduledFor : "Scheduled visit", 40) || "Scheduled visit" : "Today";
	const pricing = getKaamAiTradePricing(trade, scopeItems.length);
	const parsedPrice = Number(rawArgs.offeredPricePkr);
	const offeredPricePkr = Number.isFinite(parsedPrice) ? Math.min(1e6, Math.max(100, Math.round(parsedPrice))) : pricing.recommendedPricePkr;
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
			userConfirmed
		}
	};
}
function buildKaamAiCatalogPricingSnapshot(workers, options) {
	const targetCity = sanitizeText(options?.city || "Lahore", 60);
	const targetArea = sanitizeText(options?.area || "", 100);
	const lines = KAAM_AI_SUPPORTED_TRADES.map((trade) => {
		const pricing = getKaamAiTradePricing(trade, 1);
		const localCount = findEligibleWorkersForKaamAi(workers, {
			trade,
			city: targetCity,
			area: targetArea,
			excludeUserId: options?.excludeUserId,
			reviews: options?.reviews,
			limit: 25
		}).length;
		const anyCityCount = localCount > 0 ? localCount : findEligibleWorkersForKaamAi(workers, {
			trade,
			city: "",
			area: "",
			excludeUserId: options?.excludeUserId,
			reviews: options?.reviews,
			limit: 25
		}).length;
		return `- ${trade} (${pricing.tradeNameEn}): range ${pricing.typicalRangeLabel}, standard visit Rs. ${pricing.recommendedPricePkr.toLocaleString("en-PK")} (${localCount} online in ${targetCity || "your city"}${localCount === 0 && anyCityCount > 0 ? `, ${anyCityCount} across Pakistan` : ""})`;
	});
	return `Verified Kaam Catalog Rates & Live Availability (${targetCity || "Pakistan"}${targetArea ? ` · ${targetArea}` : ""}):\n${lines.join("\n")}`;
}
function pickQuickReplySuggestions(params) {
	if (params.sending || params.hasPostedOutcome || !params.lastAssistantText.trim()) return [];
	const text = params.lastAssistantText.trim();
	const isUrduScript = /[\u0600-\u06FF]/.test(text);
	const isRomanUrdu = !isUrduScript && /\b(aap|kya|chahiye|hai|hain|mein|kar|dein|confirm|pkr|rs|area|masla|kab|abhi|aaj)\b/i.test(text) && /\b(mein|chahiye|kar|aaj|abhi|kaun|kahan|masla)\b/i.test(text);
	const hasSummaryCard = /(Urgency:|Suggested Offer:|Suggested PKR Offer:|Shall I post|Kya main ye job post|خلاصہ:)/i.test(text);
	const asksConfirmation = /\b(confirm|post|proceed|go ahead|summary)\b/i.test(text) || /(پوسٹ|کنفرم|تصدیق)/.test(text) || /(Rs\.?|PKR)\s*[\d,]+/i.test(text);
	const asksUrgency = !hasSummaryCard && (/\b(when|urgent|urgency|today|now|schedule|kab)\b/i.test(text) || /(کب|فوری|آج)/.test(text));
	if (isUrduScript) {
		const replies = [];
		if (asksConfirmation) replies.push({
			label: "جی ہاں، جاب پوسٹ کریں",
			text: "جی ہاں، تفصیل درست ہے، ابھی جاب پوسٹ کر دیں۔",
			isConfirm: true
		});
		if (asksUrgency) {
			replies.push({
				label: "ابھی (فوری)",
				text: "مجھے ابھی فوری کاریگر چاہیے۔"
			});
			replies.push({
				label: "آج کسی وقت",
				text: "آج کسی بھی وقت کام ہو جائے۔"
			});
		}
		if (replies.length === 0) replies.push({
			label: "جی ہاں، پوسٹ کریں",
			text: "جی ہاں، پوسٹ کر دیں۔",
			isConfirm: true
		});
		return replies.slice(0, 3);
	}
	if (isRomanUrdu) {
		const replies = [];
		if (asksConfirmation) replies.push({
			label: "Haan, Post Kar Dein",
			text: "Haan, summary theek hai, please job post kar dein.",
			isConfirm: true
		});
		if (asksUrgency) {
			replies.push({
				label: "Abhi (Urgent)",
				text: "Abhi urgent chahiye."
			});
			replies.push({
				label: "Aaj hi",
				text: "Aaj kisi bhi waqt."
			});
		}
		if (replies.length === 0) replies.push({
			label: "Haan Confirm",
			text: "Haan, post kar dein.",
			isConfirm: true
		});
		return replies.slice(0, 3);
	}
	const replies = [];
	if (asksConfirmation) replies.push({
		label: "Yes, Post Job Now",
		text: "Yes, I confirm this summary. Please post the job and notify eligible workers.",
		isConfirm: true
	});
	if (asksUrgency) {
		replies.push({
			label: "Urgent (Now)",
			text: "Urgent, I need a worker right now."
		});
		replies.push({
			label: "Today",
			text: "Today is fine."
		});
	}
	if (replies.length === 0) replies.push({
		label: "Confirm & Post",
		text: "Yes, confirm and post this job.",
		isConfirm: true
	});
	return replies.slice(0, 3);
}
function isExplicitUserConfirmation(text) {
	const raw = (text || "").trim();
	if (!raw) return false;
	const lower = raw.toLowerCase();
	if (/^(yes|yeah|yep|yup|ok|okay|sure|confirm|confirmed|go ahead|post it|post job|book it|haan|han|hanji|ji|ji haan|theek hai|thik hai|kar dein|post kar dein|bilkul)[\s!.,؟۔]*$/i.test(lower)) return true;
	if (/\b(yes,?\s*(please\s*)?(post|confirm|go ahead)|confirm(ed)?\s*(and\s*)?post|haan\s*post|post\s*kar\s*d(o|ein)|theek\s*hai\s*post)\b/i.test(lower)) return true;
	if (/^(ہاں|جی\s*ہاں|جی|ٹھیک\s*ہے|پوسٹ\s*کریں|پوسٹ\s*کر\s*دیں|کنفرم)[\s!.,؟۔]*$/.test(raw)) return true;
	return /(پوسٹ\s*کر|کنفرم\s*ہے|ہاں\s*پوسٹ)/.test(raw);
}
// src/components/KaamAiAssistant.tsx
var _jsxFileName$1 = "/app/applet/src/components/KaamAiAssistant.tsx";
function renderCleanMessageText(text) {
	return text.split("\n").map((line, lineIdx) => {
		const segments = line.replace(/(^|\s)\*([^*\n]+)\*(\s|$|[.,!?])/g, "$1$2$3").split(/(\*\*[^*\n]+\*\*)/g);
		return /* @__PURE__ */ jsxDEV("span", {
			className: "block min-h-[1.25em]",
			children: segments.map((seg, segIdx) => {
				if (seg.startsWith("**") && seg.endsWith("**") && seg.length > 4) return /* @__PURE__ */ jsxDEV("strong", {
					className: "font-bold",
					children: seg.slice(2, -2)
				}, segIdx, false, {
					fileName: _jsxFileName$1,
					lineNumber: 112,
					columnNumber: 15
				}, this);
				return /* @__PURE__ */ jsxDEV("span", { children: seg }, segIdx, false, {
					fileName: _jsxFileName$1,
					lineNumber: 117,
					columnNumber: 18
				}, this);
			})
		}, lineIdx, false, {
			fileName: _jsxFileName$1,
			lineNumber: 108,
			columnNumber: 7
		}, this);
	});
}
async function fetchKaamAiTurn(params) {
	const controller = new AbortController();
	const timeoutId = window.setTimeout(() => controller.abort(), 22e3);
	let res;
	try {
		res = await fetch("/api/kaam-ai/chat", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			signal: controller.signal,
			body: JSON.stringify({
				contents: params.contents,
				stream: true,
				userContext: params.userContext
			})
		});
	} catch (err) {
		window.clearTimeout(timeoutId);
		if (err instanceof DOMException && err.name === "AbortError") throw new Error("Kaam AI took too long to respond. Please tap Send to retry.");
		throw err;
	}
	try {
		if (!(res.headers.get("content-type") || "").includes("text/event-stream") || !res.body) {
			const json = await res.json();
			if (!res.ok || !json.ok) throw new Error(json.error || "Kaam AI could not process your request right now.");
			return json;
		}
		const reader = res.body.getReader();
		const decoder = new TextDecoder();
		let buffer = "";
		let streamedText = "";
		let finalPayload = null;
		while (true) {
			const { value, done } = await reader.read();
			if (done) break;
			buffer += decoder.decode(value, { stream: true });
			let boundary = buffer.indexOf("\n\n");
			while (boundary !== -1) {
				const rawEvent = buffer.slice(0, boundary).trim();
				buffer = buffer.slice(boundary + 2);
				boundary = buffer.indexOf("\n\n");
				for (const line of rawEvent.split("\n")) {
					if (!line.startsWith("data:")) continue;
					const jsonStr = line.slice(5).trim();
					if (!jsonStr) continue;
					let parsed;
					try {
						parsed = JSON.parse(jsonStr);
					} catch {
						continue;
					}
					if (parsed.type === "delta" && typeof parsed.text === "string") {
						streamedText += parsed.text;
						params.onDelta(streamedText);
					} else if (parsed.type === "error") throw new Error(typeof parsed.error === "string" ? parsed.error : "Kaam AI upstream stream encountered an error.");
					else if (parsed.type === "done") finalPayload = parsed;
				}
			}
		}
		if (!finalPayload || !finalPayload.ok) {
			if (streamedText.trim()) return {
				ok: true,
				replyText: streamedText,
				functionCalls: [],
				assistantContent: {
					role: "model",
					parts: [{ text: streamedText }]
				}
			};
			throw new Error(finalPayload?.error || "Kaam AI stream closed unexpectedly.");
		}
		return finalPayload;
	} catch (err) {
		if (err instanceof DOMException && err.name === "AbortError") throw new Error("Kaam AI took too long to respond. Please tap Send to retry.");
		throw err;
	} finally {
		window.clearTimeout(timeoutId);
	}
}
var STARTER_PROMPTS = [
	{
		label: "English · Kitchen Leak",
		prompt: "My kitchen sink pipe is leaking badly in Gulberg III Lahore, urgent."
	},
	{
		label: "Roman Urdu · AC Service",
		prompt: "DHA Phase 5 Lahore mein split AC cooling nahi kar raha, aaj service chahiye."
	},
	{
		label: "اردو · بجلی کی تار",
		prompt: "جوہر ٹاؤن لاہور میں سوئچ بورڈ سے چنگاری نکل رہی ہے، ابھی الیکٹریشن چاہیے۔"
	}
];
function KaamAiAssistant({ city, area, workers, reviews, onRequireLogin, onRequireSignup, onJobCreated, onFocusJob }) {
	const { user, userAccount } = useAuth();
	const [expanded, setExpanded] = useState(true);
	const [messages, setMessages] = useState([]);
	const [streamingText, setStreamingText] = useState("");
	const [inputText, setInputText] = useState("");
	const [sending, setSending] = useState(false);
	const [statusStep, setStatusStep] = useState("");
	const [dispatchPhase, setDispatchPhase] = useState("idle");
	const [errorText, setErrorText] = useState("");
	const [authNeededPrompt, setAuthNeededPrompt] = useState(false);
	const [contactNeededPrompt, setContactNeededPrompt] = useState(false);
	const [safetyAlert, setSafetyAlert] = useState(null);
	const [postedOutcome, setPostedOutcome] = useState(null);
	const [contactPhone, setContactPhone] = useState("");
	const [contactAddress, setContactAddress] = useState("");
	const geminiHistoryRef = useRef([]);
	const confirmedForSessionRef = useRef(false);
	const scrollContainerRef = useRef(null);
	const lastAutoPhoneRef = useRef("");
	const lastAutoAddressRef = useRef("");
	const catalogSnapshot = useMemo(() => buildKaamAiCatalogPricingSnapshot(workers, {
		city: city || "Lahore",
		area: area || userAccount?.defaultArea || "",
		excludeUserId: user?.uid,
		reviews
	}), [
		workers,
		city,
		area,
		userAccount?.defaultArea,
		user?.uid,
		reviews
	]);
	useEffect(() => {
		if (!userAccount) return;
		if (userAccount.phone && userAccount.phone !== lastAutoPhoneRef.current) {
			lastAutoPhoneRef.current = userAccount.phone;
			setContactPhone((prev) => prev || userAccount.phone || "");
		}
		const fallbackAddr = userAccount.address || userAccount.defaultArea || "";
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
	}, [
		messages,
		streamingText,
		sending,
		statusStep,
		dispatchPhase
	]);
	const handleReset = () => {
		geminiHistoryRef.current = [];
		confirmedForSessionRef.current = false;
		setMessages([]);
		setStreamingText("");
		setInputText("");
		setErrorText("");
		setStatusStep("");
		setDispatchPhase("idle");
		setAuthNeededPrompt(false);
		setContactNeededPrompt(false);
		setSafetyAlert(null);
		setPostedOutcome(null);
	};
	const executeToolCall = async (call, latestActionLog, stateTracker) => {
		if (call.name === "get_trade_pricing") {
			const trade = normalizeKaamAiTrade(call.args.trade);
			if (!trade) return {
				ok: false,
				supported: false,
				supportedTrades: [
					"plumber",
					"electrician",
					"carpenter",
					"cleaner",
					"ac_repair"
				],
				message: "Requested service does not fit plumber, electrician, carpenter, cleaner, or AC technician."
			};
			const pricing = getKaamAiTradePricing(trade, Number(call.args.scopeCount || 1));
			const queryCity = sanitizeText(typeof call.args.city === "string" && call.args.city.trim() ? call.args.city : city || "", 60);
			const queryArea = sanitizeText(typeof call.args.area === "string" && call.args.area.trim() ? call.args.area : area || "", 100);
			const currentMatches = findEligibleWorkersForKaamAi(workers, {
				trade,
				city: queryCity,
				area: queryArea,
				excludeUserId: user?.uid,
				reviews
			});
			return {
				ok: true,
				supported: true,
				...pricing,
				checkedCity: queryCity || "All cities",
				checkedArea: queryArea || "All areas",
				availableWorkersMatchingCount: currentMatches.length
			};
		}
		if (call.name === "create_job") {
			if (!confirmedForSessionRef.current || call.args.userConfirmed !== true) return {
				ok: false,
				error: "Customer confirmation is required before posting. Present a concise job summary with PKR offer and ask the customer to confirm first."
			};
			if (!user || !user.emailVerified) {
				setAuthNeededPrompt(true);
				return {
					ok: false,
					authRequired: true,
					error: "Customer is not signed in with a verified account. Ask them to sign in using the button below, then confirm again."
				};
			}
			const cleanPhone = sanitizeText(contactPhone || userAccount?.phone || "", 30);
			const cleanAddress = sanitizeText(contactAddress || userAccount?.address || userAccount?.defaultArea || "", 200);
			if (cleanPhone.length < 5 || cleanAddress.length < 2) {
				setContactNeededPrompt(true);
				return {
					ok: false,
					contactRequired: true,
					error: "Customer phone number (min 5 digits) and house/street address (min 2 chars) are needed for private worker dispatch after bid acceptance. Ask customer to fill the contact box below and click Confirm & Post."
				};
			}
			const parsedArgs = sanitizeCreateJobArgs(call.args, {
				defaultCity: city || "Lahore",
				defaultArea: area || userAccount?.defaultArea || ""
			});
			if (!parsedArgs.ok) return {
				ok: false,
				error: parsedArgs.error
			};
			setDispatchPhase("creating");
			setStatusStep("Posting your confirmed job...");
			const jobId = await createServiceJob({
				customerId: user.uid,
				customerName: userAccount?.displayName || user.displayName || user.email?.split("@")[0] || "Customer",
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
				contactNotes: "Posted via Kaam AI assistant",
				siteAccessConfirmed: true,
				equipmentReadyConfirmed: true,
				readinessNote: "Confirmed with Kaam AI assistant"
			});
			stateTracker.lastCreatedJobId = jobId;
			setContactNeededPrompt(false);
			setAuthNeededPrompt(false);
			onJobCreated(jobId);
			latestActionLog.push(`Posted job (${parsedArgs.value.title} · ${formatCurrencyRs(parsedArgs.value.offeredPricePkr)})`);
			setPostedOutcome({
				jobId,
				title: parsedArgs.value.title,
				city: parsedArgs.value.city,
				area: parsedArgs.value.area,
				offeredPricePkr: parsedArgs.value.offeredPricePkr,
				notifiedCount: 0,
				matchedWorkers: [],
				deliveryMode: "live_feed"
			});
			return {
				ok: true,
				jobId,
				trade: parsedArgs.value.trade,
				title: parsedArgs.value.title,
				city: parsedArgs.value.city,
				area: parsedArgs.value.area,
				urgency: parsedArgs.value.urgency,
				offeredPricePkr: parsedArgs.value.offeredPricePkr
			};
		}
		if (call.name === "find_eligible_workers") {
			const trade = normalizeKaamAiTrade(call.args.trade);
			if (!trade) return {
				ok: false,
				count: 0,
				workers: [],
				error: "Unsupported trade for worker matching."
			};
			const queryCity = sanitizeText(typeof call.args.city === "string" && call.args.city.trim() ? call.args.city : city || "Lahore", 60);
			const queryArea = sanitizeText(typeof call.args.area === "string" && call.args.area.trim() ? call.args.area : area || "", 100);
			setDispatchPhase("matching");
			setStatusStep("Matching nearby eligible workers...");
			let liveWorkers = workers;
			if (liveWorkers.length === 0) try {
				const fetched = await fetchAvailableWorkersSnapshot();
				if (fetched.length > 0) liveWorkers = fetched;
			} catch {}
			const matched = findEligibleWorkersForKaamAi(liveWorkers, {
				trade,
				city: queryCity,
				area: queryArea,
				excludeUserId: user?.uid,
				reviews,
				limit: 20
			});
			stateTracker.lastMatchedWorkers = matched;
			latestActionLog.push(`Found ${matched.length} eligible worker${matched.length === 1 ? "" : "s"}`);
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
					isVerified: w.isVerified
				}))
			};
		}
		if (call.name === "notify_workers") {
			const rawJobId = typeof call.args.jobId === "string" && call.args.jobId.trim() ? call.args.jobId.trim() : stateTracker.lastCreatedJobId;
			if (!rawJobId) return {
				ok: false,
				notifiedCount: 0,
				error: "Cannot notify workers before create_job returns a valid jobId."
			};
			if (!user || !user.emailVerified) return {
				ok: false,
				notifiedCount: 0,
				error: "Sign in with a verified account to notify workers."
			};
			const rawWorkerIds = Array.isArray(call.args.workerIds) ? call.args.workerIds.filter((id) => typeof id === "string" && id.trim().length > 0) : [];
			const fallbackMatchedIds = stateTracker.lastMatchedWorkers.map((w) => w.uid);
			const validIds = (rawWorkerIds.length > 0 ? rawWorkerIds : fallbackMatchedIds).slice(0, 25);
			setDispatchPhase("notifying");
			if (validIds.length === 0) {
				latestActionLog.push("0 matching workers online right now — listed on open board");
				setPostedOutcome((prev) => prev ? {
					...prev,
					notifiedCount: 0,
					matchedWorkers: stateTracker.lastMatchedWorkers
				} : prev);
				setDispatchPhase("done");
				return {
					ok: true,
					jobId: rawJobId,
					notifiedCount: 0,
					deliveryMode: "open_board_only",
					message: "No matching workers were online in that trade/city right now. Job is live on the open marketplace board for incoming workers."
				};
			}
			setStatusStep(`Notifying ${validIds.length} matched worker${validIds.length === 1 ? "" : "s"}...`);
			const idToken = await user.getIdToken();
			const resp = await fetch("/api/kaam-ai/notify-workers", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${idToken}`
				},
				body: JSON.stringify({
					jobId: rawJobId,
					workerIds: validIds,
					summary: typeof call.args.summary === "string" ? call.args.summary : ""
				})
			});
			const data = await resp.json();
			if (!resp.ok || !data.ok) return {
				ok: false,
				jobId: rawJobId,
				notifiedCount: 0,
				error: data.error || "Worker notification dispatch failed."
			};
			const count = typeof data.notifiedCount === "number" ? data.notifiedCount : validIds.length;
			latestActionLog.push(`Notified ${count} worker${count === 1 ? "" : "s"}${data.fcmSuccessCount ? ` (${data.fcmSuccessCount} push alerts)` : ""}`);
			setPostedOutcome((prev) => prev ? {
				...prev,
				notifiedCount: count,
				matchedWorkers: stateTracker.lastMatchedWorkers,
				deliveryMode: data.deliveryMode || "live_feed"
			} : prev);
			setDispatchPhase("done");
			return {
				ok: true,
				jobId: rawJobId,
				notifiedCount: count,
				fcmSuccessCount: data.fcmSuccessCount || 0,
				deliveryMode: data.deliveryMode || "live_feed"
			};
		}
		return {
			ok: false,
			error: `Unknown tool: ${call.name}`
		};
	};
	const sendMessageToKaamAi = async (rawMessage, options) => {
		const cleanMsg = sanitizeText(rawMessage, 600);
		if (!cleanMsg || sending) return;
		setErrorText("");
		setExpanded(true);
		setStreamingText("");
		const hazard = detectKaamAiSafetyHazard(cleanMsg);
		if (hazard.hasHazard) setSafetyAlert(hazard);
		const hadAssistantSummary = messages.some((m) => m.role === "assistant");
		if (options?.explicitConfirmClick || hadAssistantSummary && isExplicitUserConfirmation(cleanMsg)) confirmedForSessionRef.current = true;
		const userMsg = {
			id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
			role: "user",
			text: cleanMsg
		};
		setMessages((prev) => [...prev, userMsg]);
		setInputText("");
		setSending(true);
		setStatusStep("Understanding your request...");
		const workingHistory = [...geminiHistoryRef.current, {
			role: "user",
			parts: [{ text: cleanMsg }]
		}];
		const actionLog = [];
		const stateTracker = {
			lastCreatedJobId: postedOutcome?.jobId || "",
			lastMatchedWorkers: []
		};
		try {
			for (let step = 0; step < 6; step += 1) {
				setStreamingText("");
				const payload = await fetchKaamAiTurn({
					contents: workingHistory,
					userContext: {
						defaultCity: city || "Lahore",
						defaultArea: area || userAccount?.defaultArea || "",
						signedIn: Boolean(user && user.emailVerified),
						catalogContext: catalogSnapshot
					},
					onDelta: (partialText) => {
						setStreamingText(partialText);
					}
				});
				setStreamingText("");
				if (payload.assistantContent) workingHistory.push(payload.assistantContent);
				else if (payload.replyText) workingHistory.push({
					role: "model",
					parts: [{ text: payload.replyText }]
				});
				const calls = payload.functionCalls || [];
				if (calls.length === 0) {
					geminiHistoryRef.current = workingHistory;
					const finalText = (payload.replyText || "").trim();
					if (finalText || actionLog.length > 0) setMessages((prev) => [...prev, {
						id: `a_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
						role: "assistant",
						text: finalText || "Done.",
						actions: actionLog.length > 0 ? [...actionLog] : void 0
					}]);
					setSending(false);
					setStatusStep("");
					return;
				}
				const responseParts = [];
				for (const call of calls) {
					const toolResult = await executeToolCall(call, actionLog, stateTracker);
					responseParts.push({ functionResponse: {
						id: call.id || void 0,
						name: call.name,
						response: toolResult
					} });
				}
				workingHistory.push({
					role: "user",
					parts: responseParts
				});
			}
			geminiHistoryRef.current = workingHistory;
			setStreamingText("");
			setSending(false);
			setStatusStep("");
		} catch (err) {
			setErrorText(err instanceof Error ? err.message : "Unable to reach Kaam AI right now. Please try again.");
			setStreamingText("");
			setSending(false);
			setStatusStep("");
		}
	};
	const handleFormSubmit = (e) => {
		e.preventDefault();
		sendMessageToKaamAi(inputText);
	};
	const lastAssistantMsg = useMemo(() => {
		for (let i = messages.length - 1; i >= 0; i -= 1) if (messages[i].role === "assistant") return messages[i].text;
		return "";
	}, [messages]);
	const quickReplies = useMemo(() => pickQuickReplySuggestions({
		lastAssistantText: lastAssistantMsg,
		hasPostedOutcome: Boolean(postedOutcome),
		sending
	}), [
		lastAssistantMsg,
		postedOutcome,
		sending
	]);
	const canShowConfirmButton = messages.some((m) => m.role === "assistant") && !postedOutcome && !sending;
	return /* @__PURE__ */ jsxDEV("section", {
		id: "kaam-ai-assistant",
		"data-testid": "kaam-ai-assistant",
		"aria-label": "Kaam AI Job Assistant",
		className: "scroll-mt-20 bg-white border border-slate-200 rounded-2xl overflow-hidden",
		children: [/* @__PURE__ */ jsxDEV("div", {
			className: "px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-[#FAFAF9]",
			children: [/* @__PURE__ */ jsxDEV("div", {
				className: "flex items-start gap-3",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "w-10 h-10 rounded-xl bg-teal-700 text-white flex items-center justify-center shrink-0",
					children: /* @__PURE__ */ jsxDEV(Bot, { className: "w-5 h-5" }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 817,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 816,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h2", {
					className: "text-base font-bold text-slate-900 flex flex-wrap items-baseline gap-2",
					children: [
						/* @__PURE__ */ jsxDEV("span", { children: "Kaam AI" }, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 821,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ jsxDEV("span", {
							className: "font-urdu text-teal-800",
							children: "کام اے آئی"
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 822,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ jsxDEV("span", {
							className: "text-xs font-medium text-slate-500",
							children: "· Job Assistant"
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 823,
							columnNumber: 15
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 820,
					columnNumber: 13
				}, this), /* @__PURE__ */ jsxDEV("p", {
					className: "text-xs text-slate-600 mt-0.5",
					children: "Describe your issue in English, Roman Urdu, or Urdu — get a fair PKR quote, confirm, and alert nearby workers instantly."
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 825,
					columnNumber: 13
				}, this)] }, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 819,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 815,
				columnNumber: 9
			}, this), /* @__PURE__ */ jsxDEV("div", {
				className: "flex items-center gap-2 shrink-0",
				children: [messages.length > 0 && /* @__PURE__ */ jsxDEV("button", {
					type: "button",
					onClick: handleReset,
					disabled: sending,
					className: "inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 disabled:opacity-50",
					children: [/* @__PURE__ */ jsxDEV(RotateCcw, { className: "w-3.5 h-3.5" }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 840,
						columnNumber: 15
					}, this), "New Chat"]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 834,
					columnNumber: 13
				}, this), /* @__PURE__ */ jsxDEV("button", {
					type: "button",
					onClick: () => setExpanded((prev) => !prev),
					className: "px-3 py-2 min-h-[38px] rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0",
					children: expanded ? "Collapse" : "Open Kaam AI"
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 844,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 832,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$1,
			lineNumber: 814,
			columnNumber: 7
		}, this), expanded && /* @__PURE__ */ jsxDEV("div", {
			className: "p-4 sm:p-5 space-y-4",
			children: [
				messages.length === 0 && /* @__PURE__ */ jsxDEV("div", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ jsxDEV("p", {
						className: "text-xs font-semibold text-slate-600",
						children: "Try a sample request (Plumber, Electrician, Carpenter, Cleaner, or AC Technician):"
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 859,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "grid grid-cols-1 md:grid-cols-3 gap-2.5",
						children: STARTER_PROMPTS.map((item) => /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => void sendMessageToKaamAi(item.prompt),
							disabled: sending,
							className: "text-left p-3 rounded-xl bg-[#FAFAF9] hover:bg-teal-50/60 border border-slate-200 hover:border-teal-700 text-xs transition-colors",
							children: [/* @__PURE__ */ jsxDEV("span", {
								className: "block font-bold text-teal-800",
								children: item.label
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 871,
								columnNumber: 21
							}, this), /* @__PURE__ */ jsxDEV("span", {
								dir: "auto",
								className: "block text-slate-700 mt-1 line-clamp-2 leading-relaxed",
								children: item.prompt
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 872,
								columnNumber: 21
							}, this)]
						}, item.label, true, {
							fileName: _jsxFileName$1,
							lineNumber: 864,
							columnNumber: 19
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 862,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 858,
					columnNumber: 13
				}, this),
				dispatchPhase !== "idle" && /* @__PURE__ */ jsxDEV("div", {
					"data-testid": "kaam-ai-dispatch-stepper",
					className: "grid grid-cols-3 gap-2 p-3 rounded-xl bg-[#FAFAF9] border border-slate-200 text-xs",
					children: [
						{
							key: "creating",
							num: "1",
							label: "Posting Job"
						},
						{
							key: "matching",
							num: "2",
							label: "Matching Workers"
						},
						{
							key: "notifying",
							num: "3",
							label: "Notifying Workers"
						}
					].map((stepItem, idx) => {
						const currentIdx = [
							"idle",
							"creating",
							"matching",
							"notifying",
							"done"
						].indexOf(dispatchPhase);
						const stepIdx = idx + 1;
						const isDone = currentIdx > stepIdx || dispatchPhase === "done";
						const isActive = currentIdx === stepIdx;
						return /* @__PURE__ */ jsxDEV("div", {
							className: `flex items-center gap-2 px-2.5 py-1.5 rounded-lg ${isDone ? "bg-emerald-50 text-emerald-900 font-semibold" : isActive ? "bg-teal-50 text-teal-900 font-semibold" : "text-slate-500"}`,
							children: [isDone ? /* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-3.5 h-3.5 text-emerald-700 shrink-0" }, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 909,
								columnNumber: 23
							}, this) : isActive ? /* @__PURE__ */ jsxDEV(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin text-teal-700 shrink-0" }, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 911,
								columnNumber: 23
							}, this) : /* @__PURE__ */ jsxDEV("span", {
								className: "w-4 h-4 rounded-full border border-slate-300 text-[10px] flex items-center justify-center shrink-0 font-mono",
								children: stepItem.num
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 913,
								columnNumber: 23
							}, this), /* @__PURE__ */ jsxDEV("span", {
								className: "truncate",
								children: stepItem.label
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 917,
								columnNumber: 21
							}, this)]
						}, stepItem.key, true, {
							fileName: _jsxFileName$1,
							lineNumber: 898,
							columnNumber: 19
						}, this);
					})
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 883,
					columnNumber: 13
				}, this),
				safetyAlert?.hasHazard && /* @__PURE__ */ jsxDEV("div", {
					role: "alert",
					className: "p-3.5 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-2.5 text-xs text-rose-950",
					children: [/* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-4 h-4 text-rose-700 shrink-0 mt-0.5" }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 930,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1",
						children: [
							/* @__PURE__ */ jsxDEV("p", {
								className: "font-bold",
								children: "Urgent Safety Reminder"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 932,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("p", { children: safetyAlert.oneLineTipEn }, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 933,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								dir: "rtl",
								className: "font-urdu text-rose-900",
								children: safetyAlert.oneLineTipUr
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 934,
								columnNumber: 17
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 931,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 926,
					columnNumber: 13
				}, this),
				(messages.length > 0 || streamingText) && /* @__PURE__ */ jsxDEV("div", {
					ref: scrollContainerRef,
					"data-testid": "kaam-ai-messages",
					className: "max-h-[420px] overflow-y-auto space-y-3 pr-1",
					children: [
						messages.map((msg) => /* @__PURE__ */ jsxDEV("div", {
							className: `flex ${msg.role === "user" ? "justify-end" : "justify-start"}`,
							children: /* @__PURE__ */ jsxDEV("div", {
								className: `max-w-[90%] sm:max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed space-y-2 ${msg.role === "user" ? "bg-teal-700 text-white" : "bg-[#FAFAF9] border border-slate-200 text-slate-800"}`,
								children: [/* @__PURE__ */ jsxDEV("div", {
									dir: "auto",
									className: "break-words font-normal space-y-1",
									children: renderCleanMessageText(msg.text)
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 960,
									columnNumber: 21
								}, this), msg.actions && msg.actions.length > 0 && /* @__PURE__ */ jsxDEV("div", {
									className: "pt-2 border-t border-slate-200/80 space-y-1",
									children: msg.actions.map((stepText, idx) => /* @__PURE__ */ jsxDEV("div", {
										className: "flex items-center gap-1.5 text-[11px] font-semibold text-teal-800",
										children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 970,
											columnNumber: 29
										}, this), /* @__PURE__ */ jsxDEV("span", { children: stepText }, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 971,
											columnNumber: 29
										}, this)]
									}, `${msg.id}-act-${idx}`, true, {
										fileName: _jsxFileName$1,
										lineNumber: 966,
										columnNumber: 27
									}, this))
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 964,
									columnNumber: 23
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 953,
								columnNumber: 19
							}, this)
						}, msg.id, false, {
							fileName: _jsxFileName$1,
							lineNumber: 949,
							columnNumber: 17
						}, this)),
						sending && streamingText && /* @__PURE__ */ jsxDEV("div", {
							className: "flex justify-start",
							children: /* @__PURE__ */ jsxDEV("div", {
								"data-testid": "kaam-ai-streaming-bubble",
								className: "max-w-[90%] sm:max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed bg-[#FAFAF9] border border-slate-200 text-slate-800",
								children: /* @__PURE__ */ jsxDEV("div", {
									dir: "auto",
									className: "break-words font-normal space-y-1",
									children: renderCleanMessageText(streamingText)
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 987,
									columnNumber: 21
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 983,
								columnNumber: 19
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 982,
							columnNumber: 17
						}, this),
						sending && !streamingText && /* @__PURE__ */ jsxDEV("div", {
							className: "flex justify-start",
							children: /* @__PURE__ */ jsxDEV("div", {
								className: "inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#FAFAF9] border border-slate-200 text-xs font-semibold text-slate-700",
								children: [/* @__PURE__ */ jsxDEV(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin text-teal-700" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 997,
									columnNumber: 21
								}, this), /* @__PURE__ */ jsxDEV("span", { children: statusStep || "Kaam AI is thinking..." }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 998,
									columnNumber: 21
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 996,
								columnNumber: 19
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 995,
							columnNumber: 17
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 943,
					columnNumber: 13
				}, this),
				quickReplies.length > 0 && /* @__PURE__ */ jsxDEV("div", {
					className: "flex flex-wrap items-center gap-2 pt-0.5",
					children: quickReplies.map((chip) => /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => void sendMessageToKaamAi(chip.text, { explicitConfirmClick: Boolean(chip.isConfirm) }),
						className: `px-3.5 py-2 min-h-[38px] rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${chip.isConfirm ? "bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900" : "bg-[#FAFAF9] hover:bg-slate-100 border border-slate-300 text-slate-800"}`,
						children: chip.label
					}, chip.label, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1009,
						columnNumber: 17
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 1007,
					columnNumber: 13
				}, this),
				authNeededPrompt && (!user || !user.emailVerified) && /* @__PURE__ */ jsxDEV("div", {
					className: "p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-950",
					children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
						className: "font-bold",
						children: user && !user.emailVerified ? "Email verification required before posting" : "Sign in required to post your confirmed job"
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1033,
						columnNumber: 17
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-amber-900 mt-0.5",
						children: "Your conversation is ready — sign in with a verified account so nearby workers can send real Rupee bids."
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1038,
						columnNumber: 17
					}, this)] }, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1032,
						columnNumber: 15
					}, this), !user && /* @__PURE__ */ jsxDEV("div", {
						className: "flex items-center gap-2 shrink-0",
						children: [/* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: onRequireLogin,
							className: "px-3.5 py-2 min-h-[38px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold whitespace-nowrap",
							children: "Sign In"
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1045,
							columnNumber: 19
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: onRequireSignup,
							className: "px-3.5 py-2 min-h-[38px] rounded-xl bg-white border border-amber-300 text-amber-950 font-semibold whitespace-nowrap",
							children: "Create Account"
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1052,
							columnNumber: 19
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1044,
						columnNumber: 17
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 1031,
					columnNumber: 13
				}, this),
				contactNeededPrompt && user && /* @__PURE__ */ jsxDEV("div", {
					className: "p-3.5 rounded-xl bg-teal-50/60 border border-teal-200 space-y-3 text-xs",
					children: [/* @__PURE__ */ jsxDEV("p", {
						className: "font-bold text-teal-950",
						children: "Private Contact Details (shared only after you accept a worker offer)"
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1067,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
						children: [/* @__PURE__ */ jsxDEV("label", {
							className: "space-y-1 block",
							children: [/* @__PURE__ */ jsxDEV("span", {
								className: "inline-flex items-center gap-1 font-semibold text-slate-700",
								children: [/* @__PURE__ */ jsxDEV(Phone, { className: "w-3.5 h-3.5 text-teal-700" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1073,
									columnNumber: 21
								}, this), "Phone Number"]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1072,
								columnNumber: 19
							}, this), /* @__PURE__ */ jsxDEV("input", {
								type: "tel",
								value: contactPhone,
								onChange: (e) => setContactPhone(e.target.value),
								placeholder: "0300-1234567",
								className: "w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-sm focus:outline-none focus:border-teal-700"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1076,
								columnNumber: 19
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 1071,
							columnNumber: 17
						}, this), /* @__PURE__ */ jsxDEV("label", {
							className: "space-y-1 block",
							children: [/* @__PURE__ */ jsxDEV("span", {
								className: "inline-flex items-center gap-1 font-semibold text-slate-700",
								children: [/* @__PURE__ */ jsxDEV(MapPin, { className: "w-3.5 h-3.5 text-teal-700" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1086,
									columnNumber: 21
								}, this), "House / Street Reference"]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1085,
								columnNumber: 19
							}, this), /* @__PURE__ */ jsxDEV("input", {
								type: "text",
								value: contactAddress,
								onChange: (e) => setContactAddress(e.target.value),
								placeholder: "e.g. House 14, Street 3, Block K",
								className: "w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-sm focus:outline-none focus:border-teal-700"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1089,
								columnNumber: 19
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 1084,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1070,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 1066,
					columnNumber: 13
				}, this),
				postedOutcome && /* @__PURE__ */ jsxDEV("div", {
					"data-testid": "kaam-ai-posted-outcome",
					className: "p-4 rounded-xl bg-emerald-50/80 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1",
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-wrap items-center gap-2 text-xs font-bold text-emerald-900 font-mono tabular-nums",
								children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-4 h-4 text-emerald-700 shrink-0" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1109,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("span", { children: ["Job Posted Live · ", formatCurrencyRs(postedOutcome.offeredPricePkr)] }, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 1110,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1108,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-sm font-bold text-slate-900",
								children: postedOutcome.title
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1112,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-700 inline-flex items-center gap-1.5",
								children: [/* @__PURE__ */ jsxDEV(Users, { className: "w-3.5 h-3.5 text-teal-700 shrink-0" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1114,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("span", { children: [
									postedOutcome.area,
									", ",
									postedOutcome.city,
									" ·",
									" ",
									/* @__PURE__ */ jsxDEV("strong", { children: postedOutcome.notifiedCount }, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 1117,
										columnNumber: 21
									}, this),
									" eligible worker",
									postedOutcome.notifiedCount === 1 ? "" : "s",
									" notified"
								] }, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 1115,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1113,
								columnNumber: 17
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1107,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => onFocusJob(postedOutcome.jobId),
						className: "inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[40px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap shrink-0",
						children: ["Track Bids Below", /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-3.5 h-3.5" }, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1128,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1122,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 1103,
					columnNumber: 13
				}, this),
				errorText && /* @__PURE__ */ jsxDEV("div", {
					role: "alert",
					"data-testid": "kaam-ai-error",
					className: "p-3 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-2 text-xs text-rose-900",
					children: [/* @__PURE__ */ jsxDEV(TriangleAlert, { className: "w-4 h-4 text-rose-700 shrink-0 mt-0.5" }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1140,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("span", { children: errorText }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1141,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 1135,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ jsxDEV("form", {
					onSubmit: handleFormSubmit,
					className: "flex flex-col sm:flex-row gap-2.5",
					children: [/* @__PURE__ */ jsxDEV("input", {
						type: "text",
						dir: "auto",
						value: inputText,
						onChange: (e) => setInputText(e.target.value),
						disabled: sending,
						placeholder: "Write in Urdu, Roman Urdu, or English (e.g. 'Sink tap leaking in DHA Lahore, urgent')...",
						"aria-label": "Message Kaam AI assistant",
						className: "flex-1 min-h-[44px] px-4 py-2.5 text-sm bg-[#FAFAF9] border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:border-teal-700 disabled:opacity-60"
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1147,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "flex items-center gap-2 shrink-0",
						children: [canShowConfirmButton && /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							"data-testid": "kaam-ai-confirm-post",
							onClick: () => void sendMessageToKaamAi("Yes, I confirm this summary. Please post the job and notify eligible workers.", { explicitConfirmClick: true }),
							className: "inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors",
							children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-4 h-4" }, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1170,
								columnNumber: 19
							}, this), "Confirm & Post Job"]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 1159,
							columnNumber: 17
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "submit",
							disabled: sending || inputText.trim().length < 2,
							className: "inline-flex items-center justify-center gap-1.5 px-5 min-h-[44px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 disabled:opacity-50 transition-colors",
							children: [/* @__PURE__ */ jsxDEV(Send, { className: "w-3.5 h-3.5" }, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1179,
								columnNumber: 17
							}, this), "Send"]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 1174,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1157,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 1146,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$1,
			lineNumber: 855,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 807,
		columnNumber: 5
	}, this);
}
// src/pages/MarketplacePage.tsx
var _jsxFileName = "/app/applet/src/pages/MarketplacePage.tsx";
var InboxPanel = lazy(() => import("./InboxPanel-hJU2LHqM.js").then((m) => ({ default: m.InboxPanel })));
var WorkerPortalPanel = lazy(() => import("./WorkerPortalPanel-CYkzWsJR.js").then((m) => ({ default: m.WorkerPortalPanel })));
var WorkerMyEarningsTab = lazy(() => import("./WorkerMyEarningsTab-DgGkR58k.js").then((m) => ({ default: m.WorkerMyEarningsTab })));
var ServiceHistoryPanel = lazy(() => import("./ServiceHistoryPanel-CbNYAome.js").then((m) => ({ default: m.ServiceHistoryPanel })));
var WorkerReviewsPanel = lazy(() => import("./WorkerReviewsPanel-DBG49goD.js").then((m) => ({ default: m.WorkerReviewsPanel })));
var WorkerVerificationPanel = lazy(() => import("./WorkerVerificationPanel-JP2oOOXO.js").then((m) => ({ default: m.WorkerVerificationPanel })));
var CnicKycPanel = lazy(() => import("./CnicKycPanel-D-DMfGMx.js").then((m) => ({ default: m.CnicKycPanel })));
var SafetyShieldModal = lazy(() => import("./SafetyShieldModal-BAZQ32SQ.js").then((m) => ({ default: m.SafetyShieldModal })));
var JobReceiptModal = lazy(() => import("./JobReceiptModal-BYKZWyGP.js").then((n) => n.n).then((m) => ({ default: m.JobReceiptModal })));
var JobCompletionSuccessAnimation = lazy(() => import("./JobCompletionSuccessAnimation-vhgLQKax.js").then((m) => ({ default: m.JobCompletionSuccessAnimation })));
var JobReviewForm = lazy(() => import("./AcceptedJobChatPanel-Si-837LJ.js").then((n) => n.a).then((m) => ({ default: m.JobReviewForm })));
function PanelLoadingFallback() {
	return /* @__PURE__ */ jsxDEV("div", {
		className: "bg-white border border-slate-200 rounded-2xl p-6 space-y-4 animate-pulse",
		children: [
			/* @__PURE__ */ jsxDEV("div", { className: "h-6 w-52 rounded-lg bg-slate-200" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 96,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", { className: "h-4 w-80 max-w-full rounded bg-slate-100" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 97,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", { className: "h-48 rounded-xl bg-slate-100" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 98,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 95,
		columnNumber: 5
	}, this);
}
function MarketplacePage({ initialService, initialCity = "Lahore", initialArea = "", focusTaskForm = false, initialWorkerId = "", initialTab = "customer", navTick = 0, onTabChange, initialConversationId = "", initialJobId = "", navigate }) {
	const { user, userAccount, workerProfile, authReady, customerJobs, workerAssignedJobs: assignedWorkerJobs, userConversations: conversations, unreadWorkerNotificationCount, resendVerificationEmail, refreshAuthUser, saveSavedPlaces } = useAuth();
	const { t } = useLanguage();
	const [tab, setTab] = useState(initialTab);
	const [profileSubView, setProfileSubView] = useState("history");
	const [selectedService, setSelectedService] = useState(initialService);
	const [city, setCity] = useState(initialCity || "Lahore");
	const [area, setArea] = useState(initialArea || "");
	const [preferredWorker, setPreferredWorker] = useState(null);
	const [workers, setWorkers] = useState([]);
	const [reviews, setReviews] = useState([]);
	const [selectedConversationId, setSelectedConversationId] = useState(initialConversationId || null);
	const [focusedJobId, setFocusedJobId] = useState(initialJobId || "");
	const [loadingMarketplace, setLoadingMarketplace] = useState(false);
	const [justPostedJobId, setJustPostedJobId] = useState(null);
	const [completedJobCelebration, setCompletedJobCelebration] = useState(null);
	const [celebrationReceiptJob, setCelebrationReceiptJob] = useState(null);
	const [taskSearchQuery, setTaskSearchQuery] = useState("");
	const [quickSearchInput, setQuickSearchInput] = useState("");
	const [searchHistory, setSearchHistory] = useState([]);
	useEffect(() => {
		setSearchHistory(loadMarketplaceSearchHistory());
	}, []);
	const [profileName, setProfileName] = useState("");
	const [profilePhone, setProfilePhone] = useState("");
	const [profileArea, setProfileArea] = useState("");
	const [profileAddress, setProfileAddress] = useState("");
	const [profileAccountType, setProfileAccountType] = useState("customer");
	const [savingProfile, setSavingProfile] = useState(false);
	const [profileSaved, setProfileSaved] = useState(false);
	const [verifyNotice, setVerifyNotice] = useState("");
	const [profileSafetyOpen, setProfileSafetyOpen] = useState(false);
	const [removingPlaceId, setRemovingPlaceId] = useState(null);
	const [prefillDraft, setPrefillDraft] = useState(null);
	const [prefillTick, setPrefillTick] = useState(0);
	useEffect(() => {
		setSelectedService(initialService);
	}, [initialService]);
	useEffect(() => {
		if (initialCity) setCity(initialCity);
		if (initialArea !== void 0 && initialArea !== "") setArea(initialArea);
	}, [initialCity, initialArea]);
	const recordSearchHistory = (entry) => {
		setSearchHistory((prev) => {
			const next = upsertMarketplaceSearchHistory(prev, entry);
			saveMarketplaceSearchHistory(next);
			return next;
		});
	};
	const handleQuickSearchSubmit = (e) => {
		e.preventDefault();
		const trimmed = quickSearchInput.trim();
		if (trimmed.length < 2) return;
		const resolved = resolveMarketplaceQuickQuery(trimmed, city || "Lahore");
		if (!resolved) return;
		if (resolved.serviceType) setSelectedService(resolved.serviceType);
		if (resolved.city) setCity(resolved.city);
		if (resolved.area) setArea(resolved.area);
		if (resolved.keyword) setTaskSearchQuery(resolved.keyword);
		recordSearchHistory(resolved);
		setQuickSearchInput("");
	};
	const handleApplyHistoryEntry = (entry) => {
		if (entry.serviceType) setSelectedService(entry.serviceType);
		if (entry.city) setCity(entry.city);
		if (entry.area) setArea(entry.area);
		if (entry.keyword !== void 0) setTaskSearchQuery(entry.keyword);
		setTab("customer");
		recordSearchHistory({
			label: entry.label,
			serviceType: entry.serviceType,
			city: entry.city,
			area: entry.area,
			keyword: entry.keyword
		});
	};
	const handleRemoveHistoryItem = (id) => {
		setSearchHistory((prev) => {
			const next = removeMarketplaceSearchHistoryItem(prev, id);
			saveMarketplaceSearchHistory(next);
			return next;
		});
	};
	const handleClearSearchHistory = () => {
		setSearchHistory([]);
		saveMarketplaceSearchHistory([]);
	};
	const buildPostAuthQuery = () => {
		const params = new URLSearchParams();
		params.set("redirect", "post");
		params.set("service", selectedService);
		if (city.trim()) params.set("city", city.trim());
		if (area.trim()) params.set("area", area.trim());
		return params.toString();
	};
	useEffect(() => {
		if (focusTaskForm) {
			setTab("customer");
			window.setTimeout(() => {
				const el = document.getElementById("task-creation-form");
				if (el) el.scrollIntoView({
					behavior: "auto",
					block: "start"
				});
			}, 40);
		}
	}, [focusTaskForm]);
	useEffect(() => {
		if (initialTab && (initialTab !== "customer" || !focusTaskForm)) setTab(initialTab);
	}, [
		initialTab,
		focusTaskForm,
		navTick
	]);
	useEffect(() => {
		onTabChange?.(tab);
	}, [tab, onTabChange]);
	useEffect(() => {
		if (!completedJobCelebration) return;
		const onKeyDown = (e) => {
			if (e.key === "Escape") setCompletedJobCelebration(null);
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [completedJobCelebration]);
	useEffect(() => {
		if (initialConversationId) {
			setSelectedConversationId(initialConversationId);
			setTab("inbox");
		}
	}, [initialConversationId]);
	useEffect(() => {
		if (initialJobId) {
			setFocusedJobId(initialJobId);
			if (initialTab === "worker" || initialTab === "customer") setTab(initialTab);
			window.setTimeout(() => {
				(document.getElementById(`job-${initialJobId}`) || document.getElementById("customer-orders-section"))?.scrollIntoView({
					behavior: "smooth",
					block: "start"
				});
			}, 90);
		}
	}, [
		initialJobId,
		initialTab,
		navTick
	]);
	useEffect(() => {
		if (userAccount) {
			setProfileName(userAccount.displayName || "");
			setProfilePhone(userAccount.phone || "");
			setProfileArea(userAccount.defaultArea || "");
			setProfileAddress(userAccount.address || "");
			setProfileAccountType(userAccount.accountType || "customer");
			if (userAccount.accountType === "worker" && workerProfile && !focusTaskForm && initialTab === "customer" && !initialJobId) setTab((prev) => prev === "customer" ? "worker" : prev);
		}
	}, [
		userAccount,
		workerProfile,
		focusTaskForm,
		initialTab,
		initialJobId
	]);
	useEffect(() => {
		if (!authReady) return;
		setLoadingMarketplace(true);
		const unsubWorkers = subscribeMarketplaceWorkers((list) => {
			setWorkers(list);
			setLoadingMarketplace(false);
		}, (err) => {
			console.warn("Public worker directory subscription unavailable:", err.message);
			setLoadingMarketplace(false);
		});
		const unsubReviews = subscribePublicReviews(setReviews, (err) => {
			console.warn("Public review subscription unavailable:", err.message);
		});
		if (!user) setSelectedConversationId(null);
		return () => {
			unsubWorkers();
			unsubReviews();
		};
	}, [authReady, user]);
	useEffect(() => {
		if (!initialWorkerId || workers.length === 0) return;
		const match = workers.find((w) => w.uid === initialWorkerId);
		if (match) {
			setPreferredWorker(match);
			setSelectedService(match.primaryTrade);
			if (match.city) setCity(match.city);
			if (match.area) setArea(match.area);
			setTab("customer");
		}
	}, [initialWorkerId, workers]);
	const handleOpenInboxWithWorker = async (worker) => {
		if (!user) {
			navigate("/login", buildPostAuthQuery());
			return;
		}
		if (!user.emailVerified || worker.uid === user.uid) {
			setTab("inbox");
			return;
		}
		try {
			const conv = await getOrCreateConversation({
				clientId: user.uid,
				clientName: userAccount?.displayName || user.displayName || "Customer",
				worker
			});
			setSelectedConversationId(conv.id);
			setTab("inbox");
		} catch {
			setTab("inbox");
		}
	};
	const handleOpenInboxWithAssignedWorker = async (workerId, workerName) => {
		const matched = workers.find((w) => w.uid === workerId);
		await handleOpenInboxWithWorker(matched || {
			uid: workerId,
			displayName: workerName || "Worker",
			workerTitle: ""
		});
	};
	const handleOpenInboxWithClient = async (job) => {
		if (!user || !workerProfile || !user.emailVerified) {
			setTab("inbox");
			return;
		}
		try {
			const conv = await getOrCreateConversation({
				clientId: job.customerId,
				clientName: job.customerName,
				worker: workerProfile
			});
			setSelectedConversationId(conv.id);
			setTab("inbox");
		} catch {
			setTab("inbox");
		}
	};
	const handleSaveAccount = async (e) => {
		e.preventDefault();
		if (!user || !user.emailVerified) return;
		setSavingProfile(true);
		setProfileSaved(false);
		try {
			await updateUserAccount(user.uid, {
				displayName: profileName,
				phone: profilePhone,
				defaultArea: profileArea,
				address: profileAddress,
				accountType: profileAccountType
			});
			setProfileSaved(true);
		} finally {
			setSavingProfile(false);
		}
	};
	const activeTrackedJob = customerJobs.find((j) => j.status === "in_progress" || j.status === "accepted") || null;
	const workerSummary = computeWorkerEarningsSummary(assignedWorkerJobs);
	const myWorkerRating = workerProfile ? formatWorkerAverageRating(workerProfile.uid, reviews) : null;
	return /* @__PURE__ */ jsxDEV("div", {
		className: "min-h-[calc(100vh-10rem)] kaam-page-canvas py-8 px-6",
		children: [
			/* @__PURE__ */ jsxDEV("div", {
				className: "max-w-7xl mx-auto space-y-6",
				children: [
					/* @__PURE__ */ jsxDEV("div", {
						className: "bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4",
						children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h1", {
							className: "text-2xl font-bold tracking-tight text-slate-900",
							children: [
								t.workspaceTitle,
								" ",
								/* @__PURE__ */ jsxDEV("span", {
									className: "font-urdu text-teal-700 ml-1",
									children: "کام"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 500,
									columnNumber: 34
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 499,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-slate-600 mt-0.5",
							children: user ? `Signed in as ${userAccount?.displayName || user.displayName || user.email}` : "Explore live service areas on the map—sign in or sign up to post a task and receive offers"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 502,
							columnNumber: 13
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 498,
							columnNumber: 11
						}, this), /* @__PURE__ */ jsxDEV("div", {
							role: "tablist",
							"aria-label": "Marketplace workspace mode",
							className: "flex flex-wrap sm:flex-nowrap p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl gap-1 w-full md:w-auto",
							children: [
								/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									role: "tab",
									"aria-selected": tab === "customer",
									onClick: () => setTab("customer"),
									className: `flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${tab === "customer" ? "bg-white text-teal-800 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
									children: [/* @__PURE__ */ jsxDEV(Wrench, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 525,
										columnNumber: 15
									}, this), t.tabRequestWork]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 514,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									role: "tab",
									"aria-selected": tab === "inbox",
									onClick: () => setTab("inbox"),
									className: `flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${tab === "inbox" ? "bg-white text-teal-800 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
									children: [
										/* @__PURE__ */ jsxDEV(MessageSquare, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 539,
											columnNumber: 15
										}, this),
										t.tabInbox,
										conversations.length > 0 && /* @__PURE__ */ jsxDEV("span", {
											className: "px-1.5 py-0.5 rounded-md bg-teal-50 text-teal-800 font-mono-tabular text-[10px]",
											children: conversations.length
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 542,
											columnNumber: 17
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 528,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									role: "tab",
									"aria-selected": tab === "worker",
									onClick: () => {
										if (!user) {
											navigate("/login", buildPostAuthQuery());
											return;
										}
										setTab("worker");
									},
									className: `flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${tab === "worker" ? "bg-white text-amber-800 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
									children: [
										/* @__PURE__ */ jsxDEV(Briefcase, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 564,
											columnNumber: 15
										}, this),
										t.tabWorkerMode,
										unreadWorkerNotificationCount > 0 && /* @__PURE__ */ jsxDEV("span", {
											className: "px-1.5 py-0.5 rounded-full bg-amber-600 text-white font-mono-tabular text-[10px]",
											children: unreadWorkerNotificationCount > 99 ? "99+" : unreadWorkerNotificationCount
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 567,
											columnNumber: 17
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 547,
									columnNumber: 13
								}, this),
								user && (workerProfile || userAccount?.accountType === "worker" || userAccount?.accountType === "both" || tab === "earnings") && /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									role: "tab",
									"data-testid": "tab-my-earnings",
									"aria-selected": tab === "earnings",
									onClick: () => setTab("earnings"),
									className: `flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${tab === "earnings" ? "bg-white text-teal-800 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
									children: [
										/* @__PURE__ */ jsxDEV(Wallet, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 589,
											columnNumber: 19
										}, this),
										t.tabMyEarnings,
										workerSummary.unpaidCompletedCount > 0 && /* @__PURE__ */ jsxDEV("span", {
											className: "px-1.5 py-0.5 rounded-md bg-amber-100 text-amber-900 font-mono-tabular text-[10px]",
											children: workerSummary.unpaidCompletedCount
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 592,
											columnNumber: 21
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 577,
									columnNumber: 17
								}, this),
								user && /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									role: "tab",
									"aria-selected": tab === "profile",
									onClick: () => setTab("profile"),
									className: `flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${tab === "profile" ? "bg-white text-slate-900 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
									children: [/* @__PURE__ */ jsxDEV(User, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 610,
										columnNumber: 17
									}, this), t.tabProfileHistory]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 599,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 509,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 497,
						columnNumber: 9
					}, this),
					user && !user.emailVerified && /* @__PURE__ */ jsxDEV("div", {
						className: "bg-amber-50 border border-amber-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "flex items-start gap-2.5 text-sm text-amber-900",
							children: [/* @__PURE__ */ jsxDEV(TriangleAlert, { className: "w-5 h-5 shrink-0 mt-0.5 text-amber-700" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 621,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
								className: "font-semibold",
								children: "Email verification required before posting or bidding"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 623,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-amber-800 mt-0.5",
								children: [
									"Check your inbox (",
									user.email,
									") for the verification link, or sign in with Google.",
									verifyNotice ? ` ${verifyNotice}` : ""
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 624,
								columnNumber: 17
							}, this)] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 622,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 620,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "flex items-center gap-2 shrink-0",
							children: [/* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: async () => {
									await resendVerificationEmail();
									setVerifyNotice("Verification email re-sent.");
								},
								className: "px-3 py-1.5 text-xs font-semibold bg-white border border-amber-300 text-amber-900 rounded-lg hover:bg-amber-100",
								children: "Resend Link"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 631,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: refreshAuthUser,
								className: "inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-amber-700 text-white rounded-lg hover:bg-amber-800",
								children: [/* @__PURE__ */ jsxDEV(RefreshCw, { className: "w-3.5 h-3.5" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 646,
									columnNumber: 17
								}, this), "I've Verified"]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 641,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 630,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 619,
						columnNumber: 11
					}, this),
					justPostedJobId && /* @__PURE__ */ jsxDEV("div", {
						role: "status",
						"aria-live": "polite",
						className: "bg-emerald-50/80 border border-emerald-200 rounded-2xl p-4 flex items-center justify-between gap-3 text-sm text-teal-950 animate-kaam-fade-slide-up",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ jsxDEV(SuccessCheckmarkAnimation, { size: "sm" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 660,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("span", { children: [/* @__PURE__ */ jsxDEV("strong", {
								className: "font-bold",
								children: "Your service request is live!"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 662,
								columnNumber: 17
							}, this), " Track its real-time progress below or talk to workers directly in Inbox."] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 661,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 659,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => setJustPostedJobId(null),
							className: "text-xs font-semibold text-teal-800 hover:underline shrink-0",
							children: "Dismiss"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 666,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 654,
						columnNumber: 11
					}, this),
					(tab === "customer" || tab === "worker") && /* @__PURE__ */ jsxDEV("section", {
						"aria-label": "Service and location quick search with history",
						className: "bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3",
						children: [/* @__PURE__ */ jsxDEV("form", {
							onSubmit: handleQuickSearchSubmit,
							className: "flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "relative flex-1 flex items-center",
								children: [/* @__PURE__ */ jsxDEV(Search, { className: "w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 687,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("input", {
									id: "marketplace-quick-search",
									type: "search",
									value: quickSearchInput,
									onChange: (e) => setQuickSearchInput(e.target.value),
									placeholder: "Quick search a service (e.g. Plumber, AC Repair) or area (e.g. Lake City, Bagbanpura, Gulberg)...",
									"aria-label": "Quick search service or location",
									className: "w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#FAFAF9] border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:border-teal-700"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 688,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 686,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("button", {
								type: "submit",
								className: "px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap transition-colors",
								children: "Search & Save"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 698,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 682,
							columnNumber: 13
						}, this), searchHistory.length > 0 && /* @__PURE__ */ jsxDEV("div", {
							"data-testid": "marketplace-search-history",
							className: "flex flex-wrap items-center gap-2 pt-1",
							children: [
								/* @__PURE__ */ jsxDEV("span", {
									className: "inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 mr-1",
									children: [/* @__PURE__ */ jsxDEV(Clock, { className: "w-3.5 h-3.5 text-teal-700" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 712,
										columnNumber: 19
									}, this), "Recent Searches:"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 711,
									columnNumber: 17
								}, this),
								searchHistory.map((item) => /* @__PURE__ */ jsxDEV("div", {
									className: "inline-flex items-center bg-[#FAFAF9] border border-slate-200 hover:border-teal-700 rounded-lg overflow-hidden",
									children: [/* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => handleApplyHistoryEntry(item),
										className: "px-2.5 py-1 text-xs font-medium text-slate-700 hover:text-teal-800 whitespace-nowrap",
										children: item.label
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 720,
										columnNumber: 21
									}, this), /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										"aria-label": `Remove ${item.label} from search history`,
										onClick: () => handleRemoveHistoryItem(item.id),
										className: "px-1.5 py-1 text-slate-400 hover:text-rose-700 hover:bg-rose-50 transition-colors",
										children: /* @__PURE__ */ jsxDEV(X, { className: "w-3 h-3" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 733,
											columnNumber: 23
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 727,
										columnNumber: 21
									}, this)]
								}, item.id, true, {
									fileName: _jsxFileName,
									lineNumber: 716,
									columnNumber: 19
								}, this)),
								/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: handleClearSearchHistory,
									className: "text-[11px] font-semibold text-slate-500 hover:text-rose-700 ml-auto px-2 py-1",
									children: "Clear History"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 737,
									columnNumber: 17
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 707,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 678,
						columnNumber: 11
					}, this),
					tab === "customer" && /* @__PURE__ */ jsxDEV("div", {
						className: "space-y-5",
						children: [
							userAccount?.favoriteWorkerIds && userAccount.favoriteWorkerIds.length > 0 && workers.some((w) => userAccount.favoriteWorkerIds?.includes(w.uid)) && /* @__PURE__ */ jsxDEV("section", {
								"aria-label": "Favorite workers for quick booking",
								className: "bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center gap-2.5",
								children: [/* @__PURE__ */ jsxDEV("span", {
									className: "inline-flex items-center gap-1.5 text-xs font-bold text-slate-800 mr-1",
									children: [/* @__PURE__ */ jsxDEV(Star, { className: "w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 760,
										columnNumber: 21
									}, this), "Book Again (Favorites):"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 759,
									columnNumber: 19
								}, this), workers.filter((w) => userAccount.favoriteWorkerIds?.includes(w.uid)).slice(0, 6).map((fav) => {
									const isSelected = preferredWorker?.uid === fav.uid;
									return /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => {
											setPreferredWorker(fav);
											setSelectedService(fav.primaryTrade);
											if (fav.city) setCity(fav.city);
											if (fav.area) setArea(fav.area);
										},
										className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${isSelected ? "bg-teal-700 text-white border-teal-700" : "bg-[#FAFAF9] text-slate-800 border-slate-300 hover:border-teal-700"}`,
										children: [/* @__PURE__ */ jsxDEV("span", { children: fav.displayName }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 784,
											columnNumber: 27
										}, this), /* @__PURE__ */ jsxDEV("span", {
											className: isSelected ? "text-teal-100" : "text-slate-500",
											children: ["· ", fav.area]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 785,
											columnNumber: 27
										}, this)]
									}, fav.uid, true, {
										fileName: _jsxFileName,
										lineNumber: 769,
										columnNumber: 25
									}, this);
								})]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 755,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV(KaamAiAssistant, {
								city,
								area,
								workers,
								reviews,
								onRequireLogin: () => navigate("/login", buildPostAuthQuery()),
								onRequireSignup: () => navigate("/signup", buildPostAuthQuery()),
								onJobCreated: (id) => {
									setJustPostedJobId(id);
									setFocusedJobId(id);
								},
								onFocusJob: (jobId) => {
									setFocusedJobId(jobId);
									window.setTimeout(() => {
										(document.getElementById(`job-${jobId}`) || document.getElementById("customer-orders-section"))?.scrollIntoView({
											behavior: "smooth",
											block: "start"
										});
									}, 80);
								}
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 794,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-start",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "lg:col-span-6",
									children: /* @__PURE__ */ jsxDEV(CustomerJobBuilder, {
										selectedService,
										onSelectService: (svc) => {
											setSelectedService(svc);
											recordSearchHistory({
												serviceType: svc,
												city: city || "Lahore",
												area
											});
										},
										city,
										onCityChange: setCity,
										area,
										onAreaChange: setArea,
										preferredWorker,
										onClearPreferredWorker: () => setPreferredWorker(null),
										prefillDraft,
										prefillTick,
										onRequireLogin: () => navigate("/login", buildPostAuthQuery()),
										onRequireSignup: () => navigate("/signup", buildPostAuthQuery()),
										onJobCreated: (id) => setJustPostedJobId(id)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 818,
										columnNumber: 17
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 817,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("div", {
									className: "lg:col-span-6 space-y-6",
									children: [/* @__PURE__ */ jsxDEV(AreaWorkersPanel, {
										isAuthenticated: Boolean(user),
										selectedService,
										city,
										area,
										workers,
										reviews,
										customerJobs,
										activeTrackedJob,
										loading: loadingMarketplace,
										preferredWorkerId: preferredWorker?.uid || "",
										onSelectPreferredWorker: (w) => setPreferredWorker(w),
										onSelectLocation: (loc) => {
											if (loc.city) setCity(loc.city);
											if (loc.area) setArea(loc.area);
											if (loc.city || loc.area) recordSearchHistory({
												serviceType: selectedService,
												city: loc.city || city || "Lahore",
												area: loc.area || area
											});
										},
										onMessageWorker: handleOpenInboxWithWorker,
										onPromptSignIn: () => navigate("/login", buildPostAuthQuery()),
										onSwitchToWorkerSetup: () => {
											if (!user) navigate("/signup", buildPostAuthQuery());
											else setTab("worker");
										}
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 843,
										columnNumber: 15
									}, this), user ? /* @__PURE__ */ jsxDEV("div", {
										id: "customer-orders-section",
										className: "scroll-mt-24",
										children: /* @__PURE__ */ jsxDEV(CustomerOrdersPanel, {
											jobs: customerJobs,
											reviews,
											customerId: user.uid,
											emailVerified: user.emailVerified,
											userAccount,
											focusedJobId,
											searchQuery: taskSearchQuery,
											onSearchQueryChange: setTaskSearchQuery,
											onMessageWorker: handleOpenInboxWithAssignedWorker,
											onJobCompleted: (job, details) => setCompletedJobCelebration({
												job,
												...details
											})
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 876,
											columnNumber: 19
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 875,
										columnNumber: 17
									}, this) : /* @__PURE__ */ jsxDEV("section", {
										"data-testid": "live-sample-requests-preview",
										className: "bg-white border border-slate-200 rounded-2xl p-6 space-y-4",
										children: [
											/* @__PURE__ */ jsxDEV("div", {
												className: "flex flex-wrap items-start justify-between gap-2 border-b border-slate-200 pb-3",
												children: /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("div", {
													className: "flex flex-wrap items-center gap-2",
													children: [/* @__PURE__ */ jsxDEV("h2", {
														className: "text-base font-bold text-slate-900",
														children: "Live Sample Service Requests & Worker Bids"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 899,
														columnNumber: 25
													}, this), /* @__PURE__ */ jsxDEV("span", {
														className: "px-2 py-0.5 rounded-md bg-teal-50 border border-teal-200 text-[11px] font-semibold text-teal-800",
														children: "Interactive Preview"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 902,
														columnNumber: 25
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 898,
													columnNumber: 23
												}, this), /* @__PURE__ */ jsxDEV("p", {
													className: "text-xs text-slate-500 mt-0.5",
													children: "See how direct InDrive-style offers, repair photos, and readiness checks work before signing in"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 906,
													columnNumber: 23
												}, this)] }, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 897,
													columnNumber: 21
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 896,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ jsxDEV("div", {
												className: "space-y-3",
												children: getSamplePreviewRequests(selectedService).slice(0, 3).map((sample) => {
													const sampleImg = sample.serviceType === "carpenter" ? service_carpentry_craft_1795509896355_default : sample.serviceType === "cleaner" ? service_home_cleaning_1795509896433_default : service_plumbing_craft_1795509895343_default;
													const tradeName = SERVICE_BY_ID[sample.serviceType]?.nameEn || "Service";
													return /* @__PURE__ */ jsxDEV("article", {
														className: "p-4 rounded-xl border border-slate-200 bg-[#FAFAF9] space-y-3",
														children: [
															/* @__PURE__ */ jsxDEV("div", {
																className: "flex items-start gap-3",
																children: [/* @__PURE__ */ jsxDEV("img", {
																	src: sampleImg,
																	alt: `${tradeName} sample issue preview`,
																	width: 64,
																	height: 64,
																	loading: "lazy",
																	decoding: "async",
																	className: "w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0"
																}, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 931,
																	columnNumber: 31
																}, this), /* @__PURE__ */ jsxDEV("div", {
																	className: "min-w-0 flex-1 space-y-1",
																	children: [
																		/* @__PURE__ */ jsxDEV("div", {
																			className: "flex flex-wrap items-center justify-between gap-2",
																			children: [/* @__PURE__ */ jsxDEV("span", {
																				className: "text-[11px] font-semibold text-teal-800",
																				children: [
																					tradeName,
																					" · ",
																					sample.area,
																					", ",
																					sample.city,
																					" ·",
																					" ",
																					sample.urgencyLabel
																				]
																			}, void 0, true, {
																				fileName: _jsxFileName,
																				lineNumber: 942,
																				columnNumber: 35
																			}, this), /* @__PURE__ */ jsxDEV("span", {
																				className: "font-mono-tabular text-sm font-extrabold text-slate-900",
																				children: ["Offer ", formatCurrencyRs(sample.offeredPrice)]
																			}, void 0, true, {
																				fileName: _jsxFileName,
																				lineNumber: 946,
																				columnNumber: 35
																			}, this)]
																		}, void 0, true, {
																			fileName: _jsxFileName,
																			lineNumber: 941,
																			columnNumber: 33
																		}, this),
																		/* @__PURE__ */ jsxDEV("h3", {
																			className: "text-sm font-bold text-slate-900",
																			children: sample.title
																		}, void 0, false, {
																			fileName: _jsxFileName,
																			lineNumber: 950,
																			columnNumber: 33
																		}, this),
																		/* @__PURE__ */ jsxDEV("p", {
																			className: "text-xs text-slate-600 line-clamp-2",
																			children: sample.description
																		}, void 0, false, {
																			fileName: _jsxFileName,
																			lineNumber: 951,
																			columnNumber: 33
																		}, this)
																	]
																}, void 0, true, {
																	fileName: _jsxFileName,
																	lineNumber: 940,
																	columnNumber: 31
																}, this)]
															}, void 0, true, {
																fileName: _jsxFileName,
																lineNumber: 930,
																columnNumber: 29
															}, this),
															/* @__PURE__ */ jsxDEV("div", {
																className: "flex flex-wrap items-center gap-1.5 text-[11px]",
																children: [/* @__PURE__ */ jsxDEV("span", {
																	className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700",
																	children: [/* @__PURE__ */ jsxDEV(Camera, { className: "w-3 h-3 text-teal-700" }, void 0, false, {
																		fileName: _jsxFileName,
																		lineNumber: 959,
																		columnNumber: 33
																	}, this), sample.photoHintLabel]
																}, void 0, true, {
																	fileName: _jsxFileName,
																	lineNumber: 958,
																	columnNumber: 31
																}, this), /* @__PURE__ */ jsxDEV("span", {
																	className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 font-medium",
																	children: [/* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3 h-3" }, void 0, false, {
																		fileName: _jsxFileName,
																		lineNumber: 963,
																		columnNumber: 33
																	}, this), "Site & Tools Ready"]
																}, void 0, true, {
																	fileName: _jsxFileName,
																	lineNumber: 962,
																	columnNumber: 31
																}, this)]
															}, void 0, true, {
																fileName: _jsxFileName,
																lineNumber: 957,
																columnNumber: 29
															}, this),
															/* @__PURE__ */ jsxDEV("div", {
																className: "space-y-1.5",
																children: sample.sampleBids.map((bid, bIdx) => /* @__PURE__ */ jsxDEV("div", {
																	className: "px-3 py-2 rounded-lg bg-white border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs",
																	children: [/* @__PURE__ */ jsxDEV("div", {
																		className: "min-w-0 space-y-0.5",
																		children: [/* @__PURE__ */ jsxDEV("div", {
																			className: "flex flex-wrap items-center gap-2",
																			children: [/* @__PURE__ */ jsxDEV("span", {
																				className: "font-semibold text-slate-800",
																				children: bid.workerLabel
																			}, void 0, false, {
																				fileName: _jsxFileName,
																				lineNumber: 976,
																				columnNumber: 39
																			}, this), /* @__PURE__ */ jsxDEV(StarRating, {
																				rating: bid.rating,
																				reviewCount: bid.reviewCount,
																				size: "xs"
																			}, void 0, false, {
																				fileName: _jsxFileName,
																				lineNumber: 979,
																				columnNumber: 39
																			}, this)]
																		}, void 0, true, {
																			fileName: _jsxFileName,
																			lineNumber: 975,
																			columnNumber: 37
																		}, this), /* @__PURE__ */ jsxDEV("p", {
																			className: "text-[11px] text-slate-500",
																			children: bid.note
																		}, void 0, false, {
																			fileName: _jsxFileName,
																			lineNumber: 985,
																			columnNumber: 37
																		}, this)]
																	}, void 0, true, {
																		fileName: _jsxFileName,
																		lineNumber: 974,
																		columnNumber: 35
																	}, this), /* @__PURE__ */ jsxDEV("div", {
																		className: "text-right shrink-0",
																		children: [/* @__PURE__ */ jsxDEV("span", {
																			className: "block font-mono-tabular font-bold text-teal-800",
																			children: formatCurrencyRs(bid.pricePkr)
																		}, void 0, false, {
																			fileName: _jsxFileName,
																			lineNumber: 988,
																			columnNumber: 37
																		}, this), /* @__PURE__ */ jsxDEV("span", {
																			className: "text-[11px] text-slate-500",
																			children: [
																				"~",
																				bid.etaMinutes,
																				" min ETA"
																			]
																		}, void 0, true, {
																			fileName: _jsxFileName,
																			lineNumber: 991,
																			columnNumber: 37
																		}, this)]
																	}, void 0, true, {
																		fileName: _jsxFileName,
																		lineNumber: 987,
																		columnNumber: 35
																	}, this)]
																}, `${sample.id}-bid-${bIdx}`, true, {
																	fileName: _jsxFileName,
																	lineNumber: 970,
																	columnNumber: 33
																}, this))
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 968,
																columnNumber: 29
															}, this),
															/* @__PURE__ */ jsxDEV("div", {
																className: "flex flex-wrap items-center justify-between gap-2 pt-1",
																children: [/* @__PURE__ */ jsxDEV("button", {
																	type: "button",
																	onClick: () => {
																		setPrefillDraft({
																			serviceType: sample.serviceType,
																			scopeItems: sample.scopeItems,
																			description: sample.description,
																			city: sample.city,
																			area: sample.area,
																			urgency: sample.urgency,
																			offeredPrice: sample.offeredPrice,
																			siteAccessConfirmed: true,
																			equipmentReadyConfirmed: true,
																			readinessNote: sample.readinessNote
																		});
																		setPrefillTick((n) => n + 1);
																		document.getElementById("task-creation-form")?.scrollIntoView({
																			behavior: "smooth",
																			block: "start"
																		});
																	},
																	className: "px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800 transition-colors",
																	children: "Try This in Task Builder"
																}, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 1e3,
																	columnNumber: 31
																}, this), /* @__PURE__ */ jsxDEV("button", {
																	type: "button",
																	onClick: () => navigate("/signup", buildPostAuthQuery()),
																	className: "text-xs font-semibold text-teal-700 hover:underline",
																	children: "Sign In to Bid / Post"
																}, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 1024,
																	columnNumber: 31
																}, this)]
															}, void 0, true, {
																fileName: _jsxFileName,
																lineNumber: 999,
																columnNumber: 29
															}, this)
														]
													}, sample.id, true, {
														fileName: _jsxFileName,
														lineNumber: 926,
														columnNumber: 27
													}, this);
												})
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 913,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ jsxDEV("div", {
												className: "pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3",
												children: [/* @__PURE__ */ jsxDEV("span", {
													className: "text-[11px] text-slate-500",
													children: "Street addresses & phone numbers stay private until an offer is accepted."
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1038,
													columnNumber: 21
												}, this), /* @__PURE__ */ jsxDEV("button", {
													type: "button",
													onClick: () => navigate("/signup", buildPostAuthQuery()),
													className: "px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors whitespace-nowrap",
													children: "Create Free Account"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1041,
													columnNumber: 21
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1037,
												columnNumber: 19
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 892,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 842,
									columnNumber: 13
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 816,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 750,
						columnNumber: 11
					}, this),
					!user && tab === "inbox" && /* @__PURE__ */ jsxDEV("section", {
						"aria-label": "Inbox split-pane messages and notifications workspace",
						className: "bg-white border border-slate-200 rounded-2xl overflow-hidden",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h2", {
								className: "text-lg font-bold text-slate-900",
								children: t.inboxTitle
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1063,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-500 mt-0.5",
								children: "Messages and Custom Offers on the left · Live job notifications and task details on the right"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1064,
								columnNumber: 17
							}, this)] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1062,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => navigate("/login", buildPostAuthQuery()),
									className: "px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors",
									children: "Sign In to Load Inbox"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1070,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => navigate("/signup", buildPostAuthQuery()),
									className: "px-4 py-2 rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-slate-800 text-xs font-semibold transition-colors",
									children: "Create Free Account"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1077,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1069,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1061,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("div", {
							"data-testid": "inbox-split-layout",
							className: "grid grid-cols-1 lg:grid-cols-12 min-h-[460px]",
							children: [/* @__PURE__ */ jsxDEV("div", {
								"data-testid": "inbox-messages-pane",
								className: "lg:col-span-7 xl:col-span-8 order-1 flex flex-col min-w-0 bg-white",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "px-5 py-3 border-b border-slate-200 flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ jsxDEV("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ jsxDEV(MessageSquare, { className: "w-4 h-4 text-teal-700 shrink-0" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1098,
											columnNumber: 21
										}, this), /* @__PURE__ */ jsxDEV("h3", {
											className: "text-sm font-bold text-slate-900",
											children: "Messages"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1099,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1097,
										columnNumber: 19
									}, this), /* @__PURE__ */ jsxDEV("span", {
										className: "text-[11px] text-slate-500",
										children: "Chats, voice notes & custom offers"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1101,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1096,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("div", {
									className: "flex-1 p-6 sm:p-8 flex flex-col items-center justify-center text-center space-y-4 bg-[#FAFAF9]/60",
									children: [
										/* @__PURE__ */ jsxDEV("div", {
											className: "w-11 h-11 rounded-2xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center",
											children: /* @__PURE__ */ jsxDEV(MessageSquare, { className: "w-5 h-5" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1108,
												columnNumber: 21
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1107,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ jsxDEV("div", {
											className: "space-y-1.5 max-w-md",
											children: [/* @__PURE__ */ jsxDEV("h4", {
												className: "text-base font-bold text-slate-900",
												children: "Sign in to view your active message list"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1111,
												columnNumber: 21
											}, this), /* @__PURE__ */ jsxDEV("p", {
												className: "text-xs text-slate-600 leading-relaxed",
												children: "Once signed in, your active customer and worker conversations appear on the left so you can share voice clips, repair photos, arrival updates, and Custom Offers in real time."
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1114,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1110,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ jsxDEV("div", {
											className: "flex flex-wrap items-center justify-center gap-2.5",
											children: [/* @__PURE__ */ jsxDEV("button", {
												type: "button",
												onClick: () => navigate("/login", buildPostAuthQuery()),
												className: "px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors",
												children: "Sign In"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1121,
												columnNumber: 21
											}, this), /* @__PURE__ */ jsxDEV("button", {
												type: "button",
												onClick: () => setTab("customer"),
												className: "px-4 py-2 rounded-xl border border-slate-300 bg-white hover:border-teal-700 text-slate-700 text-xs font-semibold transition-colors",
												children: "Back to Post Task"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1128,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1120,
											columnNumber: 19
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1106,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1092,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("aside", {
								"data-testid": "inbox-notifications-pane",
								"aria-label": "Notifications and details panel",
								className: "lg:col-span-5 xl:col-span-4 order-2 border-t lg:border-t-0 lg:border-l border-slate-200 bg-[#FAFAF9] flex flex-col min-w-0",
								children: [
									/* @__PURE__ */ jsxDEV("div", {
										className: "px-4 py-3 border-b border-slate-200 bg-white flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ jsxDEV("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ jsxDEV(Bell, { className: "w-4 h-4 text-teal-700 shrink-0" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1147,
												columnNumber: 21
											}, this), /* @__PURE__ */ jsxDEV("h3", {
												className: "text-sm font-bold text-slate-900",
												children: "Notifications & Details"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1148,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1146,
											columnNumber: 19
										}, this), /* @__PURE__ */ jsxDEV("span", {
											className: "text-[11px] font-medium text-slate-500",
											children: "Sign in required"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1150,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1145,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ jsxDEV("div", {
										"data-testid": "inbox-details-panel",
										className: "p-4 border-b border-slate-200 bg-white space-y-2",
										children: [/* @__PURE__ */ jsxDEV("span", {
											className: "block text-[11px] font-bold uppercase tracking-wider text-teal-800",
											children: "Notification & Job Details"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1157,
											columnNumber: 19
										}, this), /* @__PURE__ */ jsxDEV("p", {
											className: "text-xs text-slate-600 leading-relaxed",
											children: "Select any live bid, job request, or offer notification to inspect its Rupee budget, neighborhood, checklist, and jump straight to chat or job tracking."
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1160,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1153,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ jsxDEV("div", {
										className: "p-4 space-y-2.5 text-xs text-slate-600",
										children: [
											/* @__PURE__ */ jsxDEV("div", {
												className: "p-3 rounded-xl bg-white border border-slate-200 flex items-start gap-2.5",
												children: [/* @__PURE__ */ jsxDEV(BellRing, { className: "w-4 h-4 text-amber-600 shrink-0 mt-0.5" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1168,
													columnNumber: 21
												}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
													className: "font-semibold text-slate-900",
													children: "Real-Time Bid & Offer Alerts"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1170,
													columnNumber: 23
												}, this), /* @__PURE__ */ jsxDEV("p", {
													className: "text-[11px] text-slate-500 mt-0.5",
													children: "Track new worker bids, accepted jobs, and arrival PIN updates without leaving Inbox."
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1171,
													columnNumber: 23
												}, this)] }, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1169,
													columnNumber: 21
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1167,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ jsxDEV("div", {
												className: "p-3 rounded-xl bg-white border border-slate-200 flex items-start gap-2.5",
												children: [/* @__PURE__ */ jsxDEV(MapPin, { className: "w-4 h-4 text-teal-700 shrink-0 mt-0.5" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1178,
													columnNumber: 21
												}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
													className: "font-semibold text-slate-900",
													children: "Full Task Context"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1180,
													columnNumber: 23
												}, this), /* @__PURE__ */ jsxDEV("p", {
													className: "text-[11px] text-slate-500 mt-0.5",
													children: "Review neighborhood location, agreed Rupee amount, and task checklist side by side with your messages."
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1181,
													columnNumber: 23
												}, this)] }, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1179,
													columnNumber: 21
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1177,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ jsxDEV("div", {
												className: "p-3 rounded-xl bg-white border border-slate-200 flex items-start gap-2.5",
												children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-4 h-4 text-teal-700 shrink-0 mt-0.5" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1188,
													columnNumber: 21
												}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
													className: "font-semibold text-slate-900",
													children: "One-Click Open Chat or Job"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1190,
													columnNumber: 23
												}, this), /* @__PURE__ */ jsxDEV("p", {
													className: "text-[11px] text-slate-500 mt-0.5",
													children: "Switch straight to the linked message stream or job card from any alert."
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1191,
													columnNumber: 23
												}, this)] }, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1189,
													columnNumber: 21
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1187,
												columnNumber: 19
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1166,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1140,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1087,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1057,
						columnNumber: 11
					}, this),
					!user && tab !== "customer" && tab !== "inbox" && /* @__PURE__ */ jsxDEV("section", {
						"aria-label": "Sign in required for workspace tab",
						className: "bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 max-w-2xl mx-auto text-center space-y-4",
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center mx-auto",
								children: tab === "earnings" ? /* @__PURE__ */ jsxDEV(Wallet, { className: "w-6 h-6" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1209,
									columnNumber: 17
								}, this) : /* @__PURE__ */ jsxDEV(Briefcase, { className: "w-6 h-6" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1211,
									columnNumber: 17
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1207,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ jsxDEV("h2", {
									className: "text-xl font-bold text-slate-900",
									children: tab === "earnings" ? "Sign in to view My Earnings & Weekly Payouts" : "Sign in to open Worker Mode & Live Requests"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1215,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("p", {
									className: "text-sm text-slate-600 leading-relaxed max-w-lg mx-auto",
									children: tab === "earnings" ? "Track your daily and weekly earnings charts, total payouts in Rupees, and pending customer payments in one clean dashboard." : "Switch into Worker Mode to browse live neighborhood service requests, send Rupee bids, and chat directly with customers."
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1220,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1214,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-wrap items-center justify-center gap-3 pt-2",
								children: [
									/* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => navigate("/login", buildPostAuthQuery()),
										className: "px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold transition-colors",
										children: "Sign In"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1227,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => navigate("/signup", buildPostAuthQuery()),
										className: "px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-slate-800 text-sm font-semibold transition-colors",
										children: "Create Free Account"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1234,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => setTab("customer"),
										className: "px-4 py-2.5 rounded-xl text-xs font-semibold text-teal-800 hover:underline",
										children: "Back to Marketplace"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1241,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1226,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1203,
						columnNumber: 11
					}, this),
					tab === "inbox" && user && /* @__PURE__ */ jsxDEV(Suspense, {
						fallback: /* @__PURE__ */ jsxDEV(PanelLoadingFallback, {}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1253,
							columnNumber: 31
						}, this),
						children: /* @__PURE__ */ jsxDEV(InboxPanel, {
							currentUserId: user.uid,
							currentUserName: userAccount?.displayName || user.displayName || "Kaam Member",
							userAccount,
							emailVerified: user.emailVerified,
							conversations,
							workers,
							customerJobs,
							assignedWorkerJobs,
							workerProfile,
							selectedConversationId,
							onSelectConversation: setSelectedConversationId,
							onJobStarted: (jobId, actorRole) => {
								setJustPostedJobId(jobId);
								setTab(actorRole === "worker" ? "worker" : "customer");
							},
							onOpenJobFromNotification: (targetTab, jobId) => {
								if (jobId) setFocusedJobId(jobId);
								setTab(targetTab);
							}
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1254,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1253,
						columnNumber: 11
					}, this),
					tab === "worker" && user && /* @__PURE__ */ jsxDEV(Suspense, {
						fallback: /* @__PURE__ */ jsxDEV(PanelLoadingFallback, {}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1279,
							columnNumber: 31
						}, this),
						children: /* @__PURE__ */ jsxDEV(WorkerPortalPanel, {
							reviews,
							focusedJobId,
							searchQuery: taskSearchQuery,
							onSearchQueryChange: setTaskSearchQuery,
							onMessageClient: handleOpenInboxWithClient,
							onJobCompleted: (job, details) => setCompletedJobCelebration({
								job,
								...details
							})
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1280,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1279,
						columnNumber: 11
					}, this),
					tab === "earnings" && user && /* @__PURE__ */ jsxDEV(Suspense, {
						fallback: /* @__PURE__ */ jsxDEV(PanelLoadingFallback, {}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1292,
							columnNumber: 31
						}, this),
						children: /* @__PURE__ */ jsxDEV(WorkerMyEarningsTab, {
							workerProfile,
							currentUserId: user.uid,
							assignedJobs: assignedWorkerJobs,
							onSwitchToWorkerMode: () => setTab("worker")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1293,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1292,
						columnNumber: 11
					}, this),
					tab === "profile" && user && /* @__PURE__ */ jsxDEV("div", {
						className: "space-y-6",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "space-y-1",
								children: [
									/* @__PURE__ */ jsxDEV("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [/* @__PURE__ */ jsxDEV("h2", {
											className: "text-xl font-bold text-slate-900",
											children: userAccount?.displayName || user.displayName || "Kaam Member"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1308,
											columnNumber: 19
										}, this), workerProfile && /* @__PURE__ */ jsxDEV(VerifiedWorkerBadge, {
											worker: workerProfile,
											size: "sm",
											showNonVerifiedStatus: true
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1312,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1307,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-slate-600",
										children: [
											user.email,
											workerProfile?.workerTitle ? ` · ${workerProfile.workerTitle}` : "",
											userAccount?.phone ? ` · ${userAccount.phone}` : "",
											userAccount?.address ? ` · ${userAccount.address}` : ""
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1315,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-xs font-semibold text-teal-800",
										children: [
											t.completedWorksTitle,
											":",
											" ",
											workerProfile ? `${workerSummary.completedJobs.length} completed as worker` : `${customerJobs.filter((j) => j.status === "completed").length} completed requests`
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1321,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1306,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("div", {
								role: "tablist",
								"aria-label": "User profile views",
								className: "inline-flex p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl gap-1 self-start sm:self-auto",
								children: [/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									role: "tab",
									"aria-selected": profileSubView === "history",
									onClick: () => setProfileSubView("history"),
									className: `inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${profileSubView === "history" ? "bg-white text-teal-800 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
									children: [/* @__PURE__ */ jsxDEV(History, { className: "w-3.5 h-3.5" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1345,
										columnNumber: 19
									}, this), "History & Completed Works"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1334,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									role: "tab",
									"aria-selected": profileSubView === "details",
									onClick: () => setProfileSubView("details"),
									className: `inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${profileSubView === "details" ? "bg-white text-slate-900 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
									children: [/* @__PURE__ */ jsxDEV(User, { className: "w-3.5 h-3.5" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1359,
										columnNumber: 19
									}, this), "Profile Details"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1348,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1329,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1305,
							columnNumber: 13
						}, this), profileSubView === "history" ? /* @__PURE__ */ jsxDEV(Suspense, {
							fallback: /* @__PURE__ */ jsxDEV(PanelLoadingFallback, {}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1366,
								columnNumber: 35
							}, this),
							children: /* @__PURE__ */ jsxDEV(ServiceHistoryPanel, {
								customerJobs,
								assignedWorkerJobs,
								workerProfile,
								reviews
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1367,
								columnNumber: 17
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1366,
							columnNumber: 15
						}, this) : /* @__PURE__ */ jsxDEV("div", {
							className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6",
								children: [
									/* @__PURE__ */ jsxDEV("div", {
										className: "border-b border-slate-200 pb-4",
										children: [/* @__PURE__ */ jsxDEV("h3", {
											className: "text-lg font-bold text-slate-900",
											children: "Private Account & Contact Profile"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1378,
											columnNumber: 21
										}, this), /* @__PURE__ */ jsxDEV("p", {
											className: "text-xs text-slate-500 mt-1",
											children: "Only you can read this record. Your phone and address are only shared on jobs you accept or post."
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1381,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1377,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ jsxDEV("form", {
										onSubmit: handleSaveAccount,
										className: "space-y-4",
										children: [
											/* @__PURE__ */ jsxDEV("div", {
												className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
												children: [/* @__PURE__ */ jsxDEV("div", {
													className: "space-y-1.5",
													children: [/* @__PURE__ */ jsxDEV("label", {
														htmlFor: "acc-name",
														className: "block text-sm font-medium text-slate-700",
														children: "Full Name"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1390,
														columnNumber: 25
													}, this), /* @__PURE__ */ jsxDEV("input", {
														id: "acc-name",
														value: profileName,
														onChange: (e) => setProfileName(e.target.value),
														className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1393,
														columnNumber: 25
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1389,
													columnNumber: 23
												}, this), /* @__PURE__ */ jsxDEV("div", {
													className: "space-y-1.5",
													children: [/* @__PURE__ */ jsxDEV("label", {
														htmlFor: "acc-email",
														className: "block text-sm font-medium text-slate-700",
														children: "Email Address"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1402,
														columnNumber: 25
													}, this), /* @__PURE__ */ jsxDEV("input", {
														id: "acc-email",
														type: "email",
														readOnly: true,
														value: user.email || "",
														className: "w-full px-3.5 py-2.5 text-sm bg-[#FAFAF9] text-slate-600 border border-slate-200 rounded-xl"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1405,
														columnNumber: 25
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1401,
													columnNumber: 23
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1388,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ jsxDEV("div", {
												className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
												children: [/* @__PURE__ */ jsxDEV("div", {
													className: "space-y-1.5",
													children: [/* @__PURE__ */ jsxDEV("label", {
														htmlFor: "acc-phone",
														className: "block text-sm font-medium text-slate-700",
														children: "Phone Number"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1417,
														columnNumber: 25
													}, this), /* @__PURE__ */ jsxDEV("input", {
														id: "acc-phone",
														value: profilePhone,
														onChange: (e) => setProfilePhone(e.target.value),
														placeholder: "0300-1234567",
														className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1420,
														columnNumber: 25
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1416,
													columnNumber: 23
												}, this), /* @__PURE__ */ jsxDEV("div", {
													className: "space-y-1.5",
													children: [/* @__PURE__ */ jsxDEV("label", {
														htmlFor: "acc-area",
														className: "block text-sm font-medium text-slate-700",
														children: "Neighborhood / Area"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1430,
														columnNumber: 25
													}, this), /* @__PURE__ */ jsxDEV("input", {
														id: "acc-area",
														value: profileArea,
														onChange: (e) => setProfileArea(e.target.value),
														placeholder: "e.g. Gulberg III, Lahore",
														className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1433,
														columnNumber: 25
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1429,
													columnNumber: 23
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1415,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ jsxDEV("div", {
												className: "space-y-1.5",
												children: [/* @__PURE__ */ jsxDEV("label", {
													htmlFor: "acc-address",
													className: "block text-sm font-medium text-slate-700",
													children: "Full Street / Home / Shop Address"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1444,
													columnNumber: 23
												}, this), /* @__PURE__ */ jsxDEV("input", {
													id: "acc-address",
													maxLength: 200,
													value: profileAddress,
													onChange: (e) => setProfileAddress(e.target.value),
													placeholder: "e.g. House 18, Street 4, Block C, Gulberg III",
													className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1447,
													columnNumber: 23
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1443,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ jsxDEV("div", {
												className: "space-y-1.5",
												children: [/* @__PURE__ */ jsxDEV("label", {
													htmlFor: "acc-type",
													className: "block text-sm font-medium text-slate-700",
													children: "Primary Role"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1458,
													columnNumber: 23
												}, this), /* @__PURE__ */ jsxDEV("select", {
													id: "acc-type",
													value: profileAccountType,
													onChange: (e) => setProfileAccountType(e.target.value),
													className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700",
													children: [
														/* @__PURE__ */ jsxDEV("option", {
															value: "customer",
															children: "Customer (Hire Workers)"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1467,
															columnNumber: 25
														}, this),
														/* @__PURE__ */ jsxDEV("option", {
															value: "worker",
															children: "Worker (Offer Services)"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1468,
															columnNumber: 25
														}, this),
														/* @__PURE__ */ jsxDEV("option", {
															value: "both",
															children: "Both Customer & Worker"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1469,
															columnNumber: 25
														}, this)
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1461,
													columnNumber: 23
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1457,
												columnNumber: 21
											}, this),
											profileSaved && /* @__PURE__ */ jsxDEV("p", {
												className: "text-xs font-semibold text-teal-700",
												children: "Profile & contact details saved."
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1474,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("button", {
												type: "submit",
												disabled: savingProfile || !user.emailVerified,
												className: "px-6 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold disabled:opacity-60",
												children: savingProfile ? "Saving..." : "Save Profile Details"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1479,
												columnNumber: 21
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1387,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ jsxDEV("div", {
										className: "pt-6 border-t border-slate-200 space-y-4",
										children: [/* @__PURE__ */ jsxDEV("div", {
											className: "flex flex-wrap items-center justify-between gap-3",
											children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h4", {
												className: "text-sm font-bold text-slate-900",
												children: "Safety Shield & Saved Places"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1491,
												columnNumber: 25
											}, this), /* @__PURE__ */ jsxDEV("p", {
												className: "text-xs text-slate-500 mt-0.5",
												children: [
													(userAccount?.trustedContacts || []).length,
													"/",
													5,
													" ",
													"trusted contacts · ",
													(userAccount?.savedPlaces || []).length,
													" saved places"
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1494,
												columnNumber: 25
											}, this)] }, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1490,
												columnNumber: 23
											}, this), /* @__PURE__ */ jsxDEV("button", {
												type: "button",
												onClick: () => setProfileSafetyOpen(true),
												className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 border border-rose-200 hover:bg-rose-100 text-xs font-semibold text-rose-800",
												children: [/* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-3.5 h-3.5" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1504,
													columnNumber: 25
												}, this), "Manage Safety Shield"]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1499,
												columnNumber: 23
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1489,
											columnNumber: 21
										}, this), (userAccount?.savedPlaces || []).length > 0 && /* @__PURE__ */ jsxDEV("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ jsxDEV("span", {
												className: "block text-xs font-semibold text-slate-700",
												children: "Your Saved Places"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1511,
												columnNumber: 25
											}, this), /* @__PURE__ */ jsxDEV("div", {
												className: "space-y-1.5",
												children: (userAccount?.savedPlaces || []).map((place) => /* @__PURE__ */ jsxDEV("div", {
													className: "p-2.5 rounded-xl bg-[#FAFAF9] border border-slate-200 flex items-center justify-between gap-3 text-xs",
													children: [/* @__PURE__ */ jsxDEV("div", {
														className: "flex items-center gap-2 min-w-0",
														children: [/* @__PURE__ */ jsxDEV(Bookmark, { className: "w-3.5 h-3.5 text-teal-700 shrink-0" }, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1521,
															columnNumber: 33
														}, this), /* @__PURE__ */ jsxDEV("div", {
															className: "min-w-0",
															children: [/* @__PURE__ */ jsxDEV("p", {
																className: "font-semibold text-slate-900 truncate",
																children: [
																	place.label,
																	" ",
																	/* @__PURE__ */ jsxDEV("span", {
																		className: "font-normal text-slate-600",
																		children: [
																			"· ",
																			place.area,
																			", ",
																			place.city
																		]
																	}, void 0, true, {
																		fileName: _jsxFileName,
																		lineNumber: 1525,
																		columnNumber: 37
																	}, this)
																]
															}, void 0, true, {
																fileName: _jsxFileName,
																lineNumber: 1523,
																columnNumber: 35
															}, this), place.address && /* @__PURE__ */ jsxDEV("p", {
																className: "text-[11px] text-slate-500 truncate",
																children: place.address
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 1530,
																columnNumber: 37
															}, this)]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 1522,
															columnNumber: 33
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1520,
														columnNumber: 31
													}, this), /* @__PURE__ */ jsxDEV("button", {
														type: "button",
														disabled: removingPlaceId === place.id || !user.emailVerified,
														"aria-label": `Remove saved place ${place.label}`,
														onClick: async () => {
															setRemovingPlaceId(place.id);
															try {
																const next = removeSavedPlace(userAccount?.savedPlaces || [], place.id);
																await saveSavedPlaces(next);
															} finally {
																setRemovingPlaceId(null);
															}
														},
														className: "p-1.5 rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-rose-700 hover:border-rose-200 shrink-0",
														children: /* @__PURE__ */ jsxDEV(Trash2, { className: "w-3.5 h-3.5" }, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1554,
															columnNumber: 33
														}, this)
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1536,
														columnNumber: 31
													}, this)]
												}, place.id, true, {
													fileName: _jsxFileName,
													lineNumber: 1516,
													columnNumber: 29
												}, this))
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1514,
												columnNumber: 25
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1510,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1488,
										columnNumber: 19
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1376,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "lg:col-span-5 space-y-6",
								children: [
									/* @__PURE__ */ jsxDEV("div", {
										className: "bg-white border border-slate-200 rounded-2xl p-6 space-y-4",
										children: [/* @__PURE__ */ jsxDEV("div", {
											className: "border-b border-slate-200 pb-3",
											children: [/* @__PURE__ */ jsxDEV("h3", {
												className: "text-lg font-bold text-slate-900",
												children: "Worker Trade Profile"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1567,
												columnNumber: 23
											}, this), /* @__PURE__ */ jsxDEV("p", {
												className: "text-xs text-slate-500 mt-0.5",
												children: "Public title, service categories, completed works & starting rate"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1568,
												columnNumber: 23
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1566,
											columnNumber: 21
										}, this), workerProfile ? /* @__PURE__ */ jsxDEV("div", {
											className: "space-y-3 text-sm",
											children: [
												/* @__PURE__ */ jsxDEV("div", {
													className: "flex flex-wrap items-center justify-between gap-2",
													children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("span", {
														className: "text-xs text-slate-500 block",
														children: "Worker Title"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1577,
														columnNumber: 29
													}, this), /* @__PURE__ */ jsxDEV("span", {
														className: "font-bold text-slate-900",
														children: workerProfile.workerTitle || "Skilled Worker"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1578,
														columnNumber: 29
													}, this)] }, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1576,
														columnNumber: 27
													}, this), /* @__PURE__ */ jsxDEV(VerifiedWorkerBadge, {
														worker: workerProfile,
														size: "sm",
														showNonVerifiedStatus: true
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1582,
														columnNumber: 27
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1575,
													columnNumber: 25
												}, this),
												/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("span", {
													className: "text-xs text-slate-500 block",
													children: "Service Area"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1589,
													columnNumber: 27
												}, this), /* @__PURE__ */ jsxDEV("span", {
													className: "text-slate-800",
													children: workerProfile.locationName || `${workerProfile.area}, ${workerProfile.city}`
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1590,
													columnNumber: 27
												}, this)] }, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1588,
													columnNumber: 25
												}, this),
												/* @__PURE__ */ jsxDEV("div", {
													className: "grid grid-cols-3 gap-2.5 text-xs",
													children: [
														/* @__PURE__ */ jsxDEV("div", {
															className: "p-3 rounded-xl bg-amber-50/60 border border-amber-200 space-y-1",
															children: [/* @__PURE__ */ jsxDEV("span", {
																className: "block text-amber-900",
																children: "Avg. Rating"
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 1597,
																columnNumber: 29
															}, this), /* @__PURE__ */ jsxDEV(StarRating, {
																rating: myWorkerRating?.averageRating,
																reviewCount: myWorkerRating?.reviewCount,
																size: "xs",
																showCount: false,
																emptyLabel: "New"
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 1598,
																columnNumber: 29
															}, this)]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 1596,
															columnNumber: 27
														}, this),
														/* @__PURE__ */ jsxDEV("div", {
															className: "p-3 rounded-xl bg-[#FAFAF9] border border-slate-200",
															children: [/* @__PURE__ */ jsxDEV("span", {
																className: "block text-slate-500",
																children: t.completedWorksTitle
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 1607,
																columnNumber: 29
															}, this), /* @__PURE__ */ jsxDEV("span", {
																className: "text-base font-bold font-mono-tabular text-teal-800 block mt-0.5",
																children: workerSummary.completedJobs.length
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 1608,
																columnNumber: 29
															}, this)]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 1606,
															columnNumber: 27
														}, this),
														/* @__PURE__ */ jsxDEV("div", {
															className: "p-3 rounded-xl bg-[#FAFAF9] border border-slate-200",
															children: [/* @__PURE__ */ jsxDEV("span", {
																className: "block text-slate-500",
																children: "Availability"
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 1613,
																columnNumber: 29
															}, this), /* @__PURE__ */ jsxDEV("span", {
																className: workerProfile.isAvailable ? "text-teal-700 font-semibold block mt-0.5" : "text-slate-600 font-semibold block mt-0.5",
																children: workerProfile.isAvailable ? "Online" : "Offline"
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 1614,
																columnNumber: 29
															}, this)]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 1612,
															columnNumber: 27
														}, this)
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1595,
													columnNumber: 25
												}, this),
												/* @__PURE__ */ jsxDEV("button", {
													type: "button",
													onClick: () => setTab("worker"),
													className: "w-full py-2.5 px-4 rounded-xl bg-[#FAFAF9] border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800",
													children: "Manage Worker Profile & Open Jobs"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1625,
													columnNumber: 25
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1574,
											columnNumber: 23
										}, this) : /* @__PURE__ */ jsxDEV("div", {
											className: "space-y-3",
											children: [/* @__PURE__ */ jsxDEV("p", {
												className: "text-xs text-slate-600 leading-relaxed",
												children: "Want to offer plumbing, carpentry, cleaning, ironing, or custom services? Set up your public worker title, service area, and starting price."
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1635,
												columnNumber: 25
											}, this), /* @__PURE__ */ jsxDEV("button", {
												type: "button",
												onClick: () => setTab("worker"),
												className: "w-full py-2.5 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold",
												children: "Create Worker Profile"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1639,
												columnNumber: 25
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1634,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1565,
										columnNumber: 19
									}, this),
									workerProfile && /* @__PURE__ */ jsxDEV("div", {
										className: "bg-white border border-slate-200 rounded-2xl p-6",
										children: /* @__PURE__ */ jsxDEV(Suspense, {
											fallback: /* @__PURE__ */ jsxDEV(PanelLoadingFallback, {}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1652,
												columnNumber: 43
											}, this),
											children: /* @__PURE__ */ jsxDEV(WorkerReviewsPanel, {
												workerId: workerProfile.uid,
												reviews,
												compact: true
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1653,
												columnNumber: 25
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1652,
											columnNumber: 23
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1651,
										columnNumber: 21
									}, this),
									(workerProfile || userAccount?.accountType !== "customer") && /* @__PURE__ */ jsxDEV(Suspense, {
										fallback: null,
										children: /* @__PURE__ */ jsxDEV(WorkerVerificationPanel, { compact: true }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1660,
											columnNumber: 23
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1659,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ jsxDEV(Suspense, {
										fallback: null,
										children: /* @__PURE__ */ jsxDEV(CnicKycPanel, {}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1665,
											columnNumber: 21
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1664,
										columnNumber: 19
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1564,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1375,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1303,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 495,
				columnNumber: 7
			}, this),
			completedJobCelebration && /* @__PURE__ */ jsxDEV("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-labelledby": "job-completion-celebration-title",
				"data-testid": "job-completion-celebration",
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
									lineNumber: 1688,
									columnNumber: 35
								}, this),
								children: /* @__PURE__ */ jsxDEV(JobCompletionSuccessAnimation, { size: "lg" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1689,
									columnNumber: 17
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1688,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1687,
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
									lineNumber: 1694,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("h2", {
									id: "job-completion-celebration-title",
									className: "text-xl font-bold text-slate-900 text-balance",
									children: completedJobCelebration.job.title
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1699,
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
									lineNumber: 1705,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1693,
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
									lineNumber: 1715,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("span", {
									className: "font-semibold text-slate-900",
									children: completedJobCelebration.paid ? PAYMENT_METHOD_LABELS[completedJobCelebration.paymentMethod] || "Cash in Hand" : "Awaiting Payment Confirmation"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1718,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1714,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("span", {
								className: "text-lg font-extrabold font-mono-tabular text-teal-800",
								children: formatCurrencyRs(completedJobCelebration.job.agreedPrice > 0 ? completedJobCelebration.job.agreedPrice : completedJobCelebration.job.offeredPrice)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1724,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1713,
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
									lineNumber: 1738,
									columnNumber: 21
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1737,
								columnNumber: 19
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1736,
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
								className: "px-4 py-2.5 text-xs font-semibold text-teal-900 bg-teal-50 border border-teal-200 hover:bg-teal-100 rounded-xl transition-colors",
								children: "View Receipt"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1750,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => setCompletedJobCelebration(null),
								className: "px-5 py-2.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors",
								children: "Done"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1761,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1749,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 1683,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1675,
				columnNumber: 9
			}, this),
			celebrationReceiptJob && /* @__PURE__ */ jsxDEV(Suspense, {
				fallback: null,
				children: /* @__PURE__ */ jsxDEV(JobReceiptModal, {
					job: celebrationReceiptJob,
					onClose: () => setCelebrationReceiptJob(null)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1775,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1774,
				columnNumber: 9
			}, this),
			profileSafetyOpen && /* @__PURE__ */ jsxDEV(Suspense, {
				fallback: null,
				children: /* @__PURE__ */ jsxDEV(SafetyShieldModal, {
					open: true,
					onClose: () => setProfileSafetyOpen(false)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1784,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1783,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 494,
		columnNumber: 5
	}, this);
}
export { MarketplacePage, Navigation as n, KeyRound as r, JobStatusTracker as t };
