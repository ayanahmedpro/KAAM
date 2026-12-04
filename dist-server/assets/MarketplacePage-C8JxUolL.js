import { B as Bot, C as Search, D as MessageSquare, H as BadgeCheck, I as CircleCheck, L as CircleAlert, O as MapPin, P as Clock, R as ChevronDown, T as Plus, V as BellRing, W as ArrowRight, _ as TriangleAlert, b as SlidersHorizontal, d as useLanguage, g as UserCheck, h as User, i as service_carpentry_craft_1795509896355_default, j as History, m as Wrench, n as service_plumbing_craft_1795509895343_default, p as X, r as service_home_cleaning_1795509896433_default, t as TradeIcon, v as Star, w as RefreshCw, x as ShieldCheck, z as Briefcase } from "../entry-server.js";
import { c as VoiceRecorderControl, f as ChevronUp, g as Bell, l as Wallet, m as Camera, n as PhotoGalleryStrip, p as Check, r as StarRating } from "./AcceptedJobChatPanel-DcBta3v5.js";
import { t as createLucideIcon } from "./createLucideIcon-EzTpDrp8.js";
import { t as ShieldAlert } from "./shield-alert-CsaLtTpr.js";
import { a as Upload, i as formatDataUrlSizeKb, n as compressTaskPhotoFile, o as Trash2 } from "./imageUpload-DYt3Hqmc.js";
import { t as Heart } from "./heart-bVwqoP5M.js";
import { t as RotateCcw } from "./rotate-ccw-ko8nddAw.js";
import { i as useAuth } from "./AuthContext-Dvs2Bg5l.js";
import { $ as computeWorkerStats, A as buildStructuredJobTitle, An as upsertSavedPlace, Cn as saveMarketplaceSearchHistory, Ct as formatWorkerAverageRating, Gt as getWorkerRecentReviews, H as computeFairPriceHint, Jn as OTHER_PRESET_SERVICES, Ot as getAreasForCity, Q as computeWorkerEarningsSummary, Rn as validateJobDraft, St as formatReviewDateLabel, Tn as serializeJobDraftForStorage, Un as validateSavedPlaceInput, Vt as getSamplePreviewRequests, W as computeNearbyMapPins, Xn as SERVICE_BY_ID, Yn as POPULAR_CITIES, Z as computeWorkerCompletionSummary, Zn as SERVICE_CATALOG, _n as resolveMarketplaceQuickQuery, _t as formatCurrencyRs, b as adjustOfferPrice, c as JOB_RECURRENCE_LABELS, cn as partitionHiredJobs, en as isWorkerVerifiedBadge, f as PAYMENT_METHOD_LABELS, fn as removeMarketplaceSearchHistoryItem, gn as resolveLocationCoordinates, j as buildTaskSubmissionConfirmation, kn as upsertMarketplaceSearchHistory, l as JOB_TIME_WINDOW_LABELS, nn as loadMarketplaceSearchHistory, pn as removeSavedPlace, sn as parseJobDraftFromStorage, ut as filterMarketplaceWorkers } from "./kaamLogic-CZR4QLYr.js";
import { t as VerifiedWorkerBadge } from "./VerifiedWorkerBadge-DcvVv_eQ.js";
import { t as Gift } from "./gift-Dx_Dqvt3.js";
import { t as Lock } from "./lock-DESDQBHZ.js";
import { a as Navigation, n as CustomerOrdersPanel, t as SuccessCheckmarkAnimation } from "./SuccessCheckmarkAnimation-SOEZpwkE.js";
import { t as UserPlus } from "./user-plus-CqoT8EtX.js";
import { createServiceJob, getOrCreateConversation, subscribeMarketplaceWorkers, subscribePublicReviews, updateUserAccount } from "./firestoreService-Bi8PbcV-.js";
import { Suspense, lazy, useEffect, useRef, useState } from "react";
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
// src/components/AreaWorkersPanel.tsx
var _jsxFileName$2 = "/app/applet/src/components/AreaWorkersPanel.tsx";
var LiveTrackingMap = lazy(() => import("./LiveTrackingMap-CWWd3Ye5.js").then((m) => ({ default: m.LiveTrackingMap })));
var WorkerProfileModal = lazy(() => import("./WorkerProfileModal-SCFQPoTv.js").then((m) => ({ default: m.WorkerProfileModal })));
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
					fileName: _jsxFileName$2,
					lineNumber: 156,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("p", {
					className: "text-xs text-slate-500 mt-0.5",
					children: ["Live Google Map, verified profiles, star ratings & neighborhood availability", area ? ` around ${area}` : city ? ` in ${city}` : ""]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 157,
					columnNumber: 11
				}, this)] }, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 155,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => setShowMap((v) => !v),
						className: `inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${showMap ? "bg-teal-50 text-teal-800 border-teal-200" : "bg-[#FAFAF9] text-slate-600 border-slate-200 hover:text-slate-900"}`,
						children: [/* @__PURE__ */ jsxDEV(Map, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 173,
							columnNumber: 13
						}, this), showMap ? "Hide Map" : "Live Map"]
					}, void 0, true, {
						fileName: _jsxFileName$2,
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
							fileName: _jsxFileName$2,
							lineNumber: 178,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => setOnlyMatchingArea(false),
							className: `px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${!onlyMatchingArea ? "bg-white text-slate-900 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
							children: "All Areas"
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 189,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$2,
						lineNumber: 177,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 163,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$2,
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
								fileName: _jsxFileName$2,
								lineNumber: 211,
								columnNumber: 15
							}, this), "Filter Workers"]
						}, void 0, true, {
							fileName: _jsxFileName$2,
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
								fileName: _jsxFileName$2,
								lineNumber: 215,
								columnNumber: 15
							}, this), hasExtraFilters && /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: handleResetFilters,
								className: "inline-flex items-center gap-1 text-teal-700 font-semibold hover:underline whitespace-nowrap shrink-0",
								children: [/* @__PURE__ */ jsxDEV(RotateCcw, { className: "w-3 h-3" }, void 0, false, {
									fileName: _jsxFileName$2,
									lineNumber: 224,
									columnNumber: 19
								}, this), "Reset Filters"]
							}, void 0, true, {
								fileName: _jsxFileName$2,
								lineNumber: 219,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$2,
							lineNumber: 214,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$2,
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
									fileName: _jsxFileName$2,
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
										fileName: _jsxFileName$2,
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
										fileName: _jsxFileName$2,
										lineNumber: 242,
										columnNumber: 19
									}, this))]
								}, void 0, true, {
									fileName: _jsxFileName$2,
									lineNumber: 234,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$2,
								lineNumber: 232,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("label", {
								className: "block space-y-1",
								children: [/* @__PURE__ */ jsxDEV("span", {
									className: "block text-[11px] font-semibold text-slate-600",
									children: "Price Range"
								}, void 0, false, {
									fileName: _jsxFileName$2,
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
											fileName: _jsxFileName$2,
											lineNumber: 257,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ jsxDEV("option", {
											value: "budget",
											children: "Budget (Up to Rs. 1,500)"
										}, void 0, false, {
											fileName: _jsxFileName$2,
											lineNumber: 258,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ jsxDEV("option", {
											value: "standard",
											children: "Standard (Rs. 1,500 – 3,000)"
										}, void 0, false, {
											fileName: _jsxFileName$2,
											lineNumber: 259,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ jsxDEV("option", {
											value: "premium",
											children: "Specialist (Above Rs. 3,000)"
										}, void 0, false, {
											fileName: _jsxFileName$2,
											lineNumber: 260,
											columnNumber: 17
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$2,
									lineNumber: 251,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$2,
								lineNumber: 249,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("label", {
								className: "block space-y-1",
								children: [/* @__PURE__ */ jsxDEV("span", {
									className: "block text-[11px] font-semibold text-slate-600",
									children: "Minimum Rating"
								}, void 0, false, {
									fileName: _jsxFileName$2,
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
											fileName: _jsxFileName$2,
											lineNumber: 272,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ jsxDEV("option", {
											value: "4",
											children: "4.0★ & Above"
										}, void 0, false, {
											fileName: _jsxFileName$2,
											lineNumber: 273,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ jsxDEV("option", {
											value: "4.5",
											children: "4.5★ & Above"
										}, void 0, false, {
											fileName: _jsxFileName$2,
											lineNumber: 274,
											columnNumber: 17
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$2,
									lineNumber: 266,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$2,
								lineNumber: 264,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("label", {
								className: "block space-y-1",
								children: [/* @__PURE__ */ jsxDEV("span", {
									className: "block text-[11px] font-semibold text-slate-600",
									children: "Sort By"
								}, void 0, false, {
									fileName: _jsxFileName$2,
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
											fileName: _jsxFileName$2,
											lineNumber: 286,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ jsxDEV("option", {
											value: "rating",
											children: "Highest Rated"
										}, void 0, false, {
											fileName: _jsxFileName$2,
											lineNumber: 287,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ jsxDEV("option", {
											value: "reviews",
											children: "Most Reviewed"
										}, void 0, false, {
											fileName: _jsxFileName$2,
											lineNumber: 288,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ jsxDEV("option", {
											value: "rate",
											children: "Lowest Base Rate"
										}, void 0, false, {
											fileName: _jsxFileName$2,
											lineNumber: 289,
											columnNumber: 17
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$2,
									lineNumber: 280,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$2,
								lineNumber: 278,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$2,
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
								fileName: _jsxFileName$2,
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
								fileName: _jsxFileName$2,
								lineNumber: 304,
								columnNumber: 17
							}, this))]
						}, void 0, true, {
							fileName: _jsxFileName$2,
							lineNumber: 295,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							"aria-pressed": verifiedOnly,
							onClick: () => setVerifiedOnly((v) => !v),
							className: `inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${verifiedOnly ? "bg-emerald-700 text-white border-emerald-700" : "bg-white text-slate-700 border-slate-200 hover:border-emerald-600"}`,
							children: [/* @__PURE__ */ jsxDEV(BadgeCheck, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 330,
								columnNumber: 15
							}, this), "Verified Only"]
						}, void 0, true, {
							fileName: _jsxFileName$2,
							lineNumber: 320,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$2,
						lineNumber: 294,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$2,
				lineNumber: 205,
				columnNumber: 7
			}, this),
			showMap && /* @__PURE__ */ jsxDEV(Suspense, {
				fallback: /* @__PURE__ */ jsxDEV("div", { className: "h-[340px] rounded-2xl bg-slate-100 border border-slate-200 animate-pulse" }, void 0, false, {
					fileName: _jsxFileName$2,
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
					fileName: _jsxFileName$2,
					lineNumber: 343,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 338,
				columnNumber: 9
			}, this),
			!isAuthenticated && /* @__PURE__ */ jsxDEV("div", {
				className: "px-3.5 py-2.5 rounded-xl bg-teal-50/70 border border-teal-200 flex flex-wrap items-center justify-between gap-2 text-xs text-teal-950",
				children: [/* @__PURE__ */ jsxDEV("span", { children: "Exploring live registered workers and verified customer ratings in real time. Sign in only when publishing a request or messaging directly." }, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 365,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("button", {
					type: "button",
					onClick: onPromptSignIn,
					className: "font-semibold text-teal-800 hover:underline whitespace-nowrap shrink-0",
					children: "Sign In / Create Account"
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 369,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$2,
				lineNumber: 364,
				columnNumber: 9
			}, this),
			loading ? /* @__PURE__ */ jsxDEV("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ jsxDEV("div", { className: "h-20 rounded-xl bg-slate-100 animate-pulse" }, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 381,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("div", { className: "h-20 rounded-xl bg-slate-100 animate-pulse" }, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 382,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$2,
				lineNumber: 380,
				columnNumber: 9
			}, this) : rankedWorkers.length === 0 ? /* @__PURE__ */ jsxDEV("div", {
				className: "py-4 text-center space-y-3",
				children: [
					/* @__PURE__ */ jsxDEV(MapPin, { className: "w-6 h-6 text-slate-400 mx-auto" }, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 386,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ jsxDEV("p", {
							className: "text-sm font-semibold text-slate-900",
							children: workers.length === 0 ? "No registered workers in live Firestore yet" : `No matching ${verifiedOnly ? "verified " : ""}${activeServiceDef ? activeServiceDef.nameEn.toLowerCase() : "skilled worker"} profiles${onlyMatchingArea && (area || city) ? ` in ${area || city}` : ""}`
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 388,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-slate-600 max-w-md mx-auto",
							children: workers.length === 0 ? "You can still build your task, attach repair photos, preview sample requests below, or register as a skilled worker." : "Try widening your area, resetting your filters, or post your work request so nearby workers can send offers directly."
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 395,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$2,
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
							fileName: _jsxFileName$2,
							lineNumber: 403,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: onSwitchToWorkerSetup,
							className: "px-3.5 py-2 text-xs font-semibold text-slate-700 bg-[#FAFAF9] border border-slate-300 rounded-lg hover:bg-white",
							children: "Register as a Worker"
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 411,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$2,
						lineNumber: 401,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$2,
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
												fileName: _jsxFileName$2,
												lineNumber: 438,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV(VerifiedWorkerBadge, {
												worker,
												size: "sm"
											}, void 0, false, {
												fileName: _jsxFileName$2,
												lineNumber: 439,
												columnNumber: 23
											}, this),
											worker.workerTitle && /* @__PURE__ */ jsxDEV("span", {
												className: "text-xs font-medium text-teal-800",
												children: ["· ", worker.workerTitle]
											}, void 0, true, {
												fileName: _jsxFileName$2,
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
												fileName: _jsxFileName$2,
												lineNumber: 445,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("span", {
												className: `text-xs font-semibold ${worker.isAvailable ? "text-teal-700" : "text-slate-500"}`,
												children: ["· ", worker.isAvailable ? "Available Now" : "Busy"]
											}, void 0, true, {
												fileName: _jsxFileName$2,
												lineNumber: 449,
												columnNumber: 23
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName$2,
										lineNumber: 437,
										columnNumber: 21
									}, this),
									isWorkerVerifiedBadge(worker) && worker.certificationTitle ? /* @__PURE__ */ jsxDEV("p", {
										className: "text-[11px] font-medium text-emerald-800",
										children: ["Credentials Verified: ", worker.certificationTitle]
									}, void 0, true, {
										fileName: _jsxFileName$2,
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
													fileName: _jsxFileName$2,
													lineNumber: 469,
													columnNumber: 25
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName$2,
												lineNumber: 465,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("span", { children: worker.locationName || `${worker.area}, ${worker.city}` }, void 0, false, {
												fileName: _jsxFileName$2,
												lineNumber: 477,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("span", {
												"aria-hidden": "true",
												children: "·"
											}, void 0, false, {
												fileName: _jsxFileName$2,
												lineNumber: 478,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("span", {
												className: "font-mono-tabular font-semibold text-slate-800",
												children: ["Base ", formatCurrencyRs(worker.baseRate)]
											}, void 0, true, {
												fileName: _jsxFileName$2,
												lineNumber: 479,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("span", {
												"aria-hidden": "true",
												children: "·"
											}, void 0, false, {
												fileName: _jsxFileName$2,
												lineNumber: 482,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("span", {
												className: "font-mono-tabular font-medium text-slate-700",
												children: completionSummary.label
											}, void 0, false, {
												fileName: _jsxFileName$2,
												lineNumber: 483,
												columnNumber: 23
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName$2,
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
										fileName: _jsxFileName$2,
										lineNumber: 489,
										columnNumber: 23
									}, this),
									worker.bio && /* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-slate-500 line-clamp-2",
										children: worker.bio
									}, void 0, false, {
										fileName: _jsxFileName$2,
										lineNumber: 495,
										columnNumber: 23
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$2,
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
											fileName: _jsxFileName$2,
											lineNumber: 517,
											columnNumber: 25
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName$2,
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
											fileName: _jsxFileName$2,
											lineNumber: 531,
											columnNumber: 23
										}, this), isReviewsExpanded ? /* @__PURE__ */ jsxDEV(ChevronUp, { className: "w-3.5 h-3.5" }, void 0, false, {
											fileName: _jsxFileName$2,
											lineNumber: 533,
											columnNumber: 25
										}, this) : /* @__PURE__ */ jsxDEV(ChevronDown, { className: "w-3.5 h-3.5" }, void 0, false, {
											fileName: _jsxFileName$2,
											lineNumber: 535,
											columnNumber: 25
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$2,
										lineNumber: 525,
										columnNumber: 21
									}, this),
									onMessageWorker && /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => onMessageWorker(worker),
										className: "inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 hover:bg-teal-100 whitespace-nowrap shrink-0",
										children: [/* @__PURE__ */ jsxDEV(MessageSquare, { className: "w-3.5 h-3.5" }, void 0, false, {
											fileName: _jsxFileName$2,
											lineNumber: 545,
											columnNumber: 25
										}, this), "Message"]
									}, void 0, true, {
										fileName: _jsxFileName$2,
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
											fileName: _jsxFileName$2,
											lineNumber: 562,
											columnNumber: 23
										}, this), isSelected ? "Selected" : "Request Worker"]
									}, void 0, true, {
										fileName: _jsxFileName$2,
										lineNumber: 550,
										columnNumber: 21
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$2,
								lineNumber: 499,
								columnNumber: 19
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$2,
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
										fileName: _jsxFileName$2,
										lineNumber: 573,
										columnNumber: 25
									}, this), /* @__PURE__ */ jsxDEV(StarRating, {
										rating: stats.averageRating,
										reviewCount: stats.reviewCount,
										size: "xs",
										emptyLabel: "No reviews yet"
									}, void 0, false, {
										fileName: _jsxFileName$2,
										lineNumber: 576,
										columnNumber: 25
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$2,
									lineNumber: 572,
									columnNumber: 23
								}, this), /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => setInspectWorker(worker),
									className: "text-xs font-semibold text-teal-700 hover:underline whitespace-nowrap",
									children: "Open Full Profile & All Reviews"
								}, void 0, false, {
									fileName: _jsxFileName$2,
									lineNumber: 583,
									columnNumber: 23
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$2,
								lineNumber: 571,
								columnNumber: 21
							}, this), recentReviews.length === 0 ? /* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-500",
								children: "No reviews yet. Verified customer reviews appear here once completed jobs are rated."
							}, void 0, false, {
								fileName: _jsxFileName$2,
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
													fileName: _jsxFileName$2,
													lineNumber: 606,
													columnNumber: 33
												}, this),
												/* @__PURE__ */ jsxDEV("span", {
													className: "text-slate-400",
													"aria-hidden": "true",
													children: "·"
												}, void 0, false, {
													fileName: _jsxFileName$2,
													lineNumber: 609,
													columnNumber: 33
												}, this),
												/* @__PURE__ */ jsxDEV("span", {
													className: "text-slate-600",
													children: SERVICE_BY_ID[review.serviceType]?.nameEn || "Service"
												}, void 0, false, {
													fileName: _jsxFileName$2,
													lineNumber: 612,
													columnNumber: 33
												}, this),
												/* @__PURE__ */ jsxDEV("span", {
													className: "text-slate-400",
													"aria-hidden": "true",
													children: "·"
												}, void 0, false, {
													fileName: _jsxFileName$2,
													lineNumber: 615,
													columnNumber: 33
												}, this),
												/* @__PURE__ */ jsxDEV("span", {
													className: "text-[11px] text-slate-500",
													children: formatReviewDateLabel(review.createdAt)
												}, void 0, false, {
													fileName: _jsxFileName$2,
													lineNumber: 618,
													columnNumber: 33
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName$2,
											lineNumber: 605,
											columnNumber: 31
										}, this), /* @__PURE__ */ jsxDEV(StarRating, {
											rating: review.rating,
											size: "xs",
											showCount: false
										}, void 0, false, {
											fileName: _jsxFileName$2,
											lineNumber: 622,
											columnNumber: 31
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$2,
										lineNumber: 604,
										columnNumber: 29
									}, this), review.comment ? /* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-slate-700 leading-relaxed",
										children: review.comment
									}, void 0, false, {
										fileName: _jsxFileName$2,
										lineNumber: 625,
										columnNumber: 31
									}, this) : /* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-slate-400 italic",
										children: "Rated without written comment."
									}, void 0, false, {
										fileName: _jsxFileName$2,
										lineNumber: 629,
										columnNumber: 31
									}, this)]
								}, review.jobId, true, {
									fileName: _jsxFileName$2,
									lineNumber: 600,
									columnNumber: 27
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 598,
								columnNumber: 23
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$2,
							lineNumber: 570,
							columnNumber: 19
						}, this)]
					}, worker.uid, true, {
						fileName: _jsxFileName$2,
						lineNumber: 434,
						columnNumber: 15
					}, this);
				})
			}, void 0, false, {
				fileName: _jsxFileName$2,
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
					fileName: _jsxFileName$2,
					lineNumber: 647,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 646,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$2,
		lineNumber: 153,
		columnNumber: 5
	}, this);
}
// src/components/CustomerJobBuilder.tsx
var _jsxFileName$1 = "/app/applet/src/components/CustomerJobBuilder.tsx";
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
						fileName: _jsxFileName$1,
						lineNumber: 581,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("span", {
						className: "font-urdu text-lg font-bold text-teal-700 whitespace-nowrap shrink-0",
						children: "کام پوسٹ کریں"
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 582,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 580,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("p", {
					className: "text-sm text-slate-600",
					children: user ? "Select your trade, tick required tasks, attach photos, and set your Rupee budget." : "Build your task request, attach repair photos, and review fair pricing before signing in to publish."
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 586,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 579,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ jsxDEV("span", {
					className: "block text-sm font-semibold text-slate-800",
					children: "Selected Service Category"
				}, void 0, false, {
					fileName: _jsxFileName$1,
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
									fileName: _jsxFileName$1,
									lineNumber: 611,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("span", {
									className: "font-urdu text-xs font-semibold text-slate-600 whitespace-nowrap",
									children: service.nameUr
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 615,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 610,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("span", {
								className: "text-xs font-bold whitespace-nowrap",
								children: shortLabel[service.id]
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 619,
								columnNumber: 17
							}, this)]
						}, service.id, true, {
							fileName: _jsxFileName$1,
							lineNumber: 600,
							columnNumber: 15
						}, this);
					})
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 596,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$1,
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
								fileName: _jsxFileName$1,
								lineNumber: 631,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("span", {
								className: "font-urdu text-xs font-semibold text-teal-700",
								children: "مزید خدمات"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 634,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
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
									fileName: _jsxFileName$1,
									lineNumber: 642,
									columnNumber: 21
								}, this);
							})
						}, void 0, false, {
							fileName: _jsxFileName$1,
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
									fileName: _jsxFileName$1,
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
									fileName: _jsxFileName$1,
									lineNumber: 665,
									columnNumber: 17
								}, this),
								errors.customServiceName && /* @__PURE__ */ jsxDEV("p", {
									id: "err-custom-service",
									role: "alert",
									className: "text-xs text-rose-700",
									children: errors.customServiceName
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 677,
									columnNumber: 19
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 658,
							columnNumber: 15
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 629,
					columnNumber: 13
				}, this),
				preferredWorker && /* @__PURE__ */ jsxDEV("div", {
					className: "p-3.5 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-between gap-3 text-sm",
					children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("span", {
						className: "font-semibold text-teal-900",
						children: ["Requesting offer from ", preferredWorker.displayName]
					}, void 0, true, {
						fileName: _jsxFileName$1,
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
						fileName: _jsxFileName$1,
						lineNumber: 691,
						columnNumber: 17
					}, this)] }, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 687,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: onClearPreferredWorker,
						"aria-label": "Clear selected worker",
						className: "p-1 text-teal-800 hover:text-teal-950 rounded",
						children: /* @__PURE__ */ jsxDEV(X, { className: "w-4 h-4" }, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 701,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 695,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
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
								fileName: _jsxFileName$1,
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
								fileName: _jsxFileName$1,
								lineNumber: 710,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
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
										fileName: _jsxFileName$1,
										lineNumber: 729,
										columnNumber: 34
									}, this), /* @__PURE__ */ jsxDEV("span", { children: task }, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 730,
										columnNumber: 21
									}, this)]
								}, task, true, {
									fileName: _jsxFileName$1,
									lineNumber: 719,
									columnNumber: 19
								}, this);
							})
						}, void 0, false, {
							fileName: _jsxFileName$1,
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
									fileName: _jsxFileName$1,
									lineNumber: 747,
									columnNumber: 23
								}, this), /* @__PURE__ */ jsxDEV(X, { className: "w-3 h-3" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 748,
									columnNumber: 23
								}, this)]
							}, custom, true, {
								fileName: _jsxFileName$1,
								lineNumber: 741,
								columnNumber: 21
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName$1,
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
								fileName: _jsxFileName$1,
								lineNumber: 755,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: handleAddCustomTask,
								className: "px-3.5 py-2 rounded-xl border border-slate-300 bg-[#FAFAF9] hover:bg-slate-100 text-slate-800 text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0",
								children: [/* @__PURE__ */ jsxDEV(Plus, { className: "w-3.5 h-3.5" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 774,
									columnNumber: 17
								}, this), "Add Task"]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 769,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 754,
							columnNumber: 13
						}, this),
						errors.scopeItems && /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-rose-600",
							children: errors.scopeItems
						}, void 0, false, {
							fileName: _jsxFileName$1,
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
								fileName: _jsxFileName$1,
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
								fileName: _jsxFileName$1,
								lineNumber: 784,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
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
													fileName: _jsxFileName$1,
													lineNumber: 814,
													columnNumber: 21
												}, this),
												"Issue Photos (",
												issuePhotoDataUrls.length,
												"/2)"
											]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 813,
											columnNumber: 19
										}, this), issuePhotoDataUrls.length < 2 && /* @__PURE__ */ jsxDEV("label", {
											htmlFor: "job-issue-photos",
											className: "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800 cursor-pointer whitespace-nowrap shrink-0",
											children: [
												/* @__PURE__ */ jsxDEV(Upload, { className: "w-3.5 h-3.5 text-teal-700" }, void 0, false, {
													fileName: _jsxFileName$1,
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
													fileName: _jsxFileName$1,
													lineNumber: 824,
													columnNumber: 23
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 818,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 812,
										columnNumber: 17
									}, this),
									issuePhotoDataUrls.length > 0 ? /* @__PURE__ */ jsxDEV("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ jsxDEV(PhotoGalleryStrip, {
											photos: issuePhotoDataUrls,
											label: "Attached Issue Photos"
										}, void 0, false, {
											fileName: _jsxFileName$1,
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
														fileName: _jsxFileName$1,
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
												fileName: _jsxFileName$1,
												lineNumber: 842,
												columnNumber: 25
											}, this))
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 840,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 838,
										columnNumber: 19
									}, this) : /* @__PURE__ */ jsxDEV("label", {
										htmlFor: "job-issue-photos",
										className: "block rounded-lg border border-dashed border-slate-300 bg-white/80 hover:border-teal-600 p-3 text-center cursor-pointer transition-colors",
										children: [/* @__PURE__ */ jsxDEV("p", {
											className: "text-xs font-semibold text-slate-700",
											children: "Attach a photo of the repair issue (leak, switchboard, cabinet, AC)"
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 861,
											columnNumber: 21
										}, this), /* @__PURE__ */ jsxDEV("p", {
											className: "text-[11px] text-slate-500 mt-0.5",
											children: "Click or drag JPG / PNG / WebP here · compressed automatically for workers"
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 864,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 857,
										columnNumber: 19
									}, this),
									photoUploadError && /* @__PURE__ */ jsxDEV("p", {
										role: "alert",
										className: "text-xs text-rose-700",
										children: photoUploadError
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 870,
										columnNumber: 19
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$1,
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
								fileName: _jsxFileName$1,
								lineNumber: 876,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 796,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$1,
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
							fileName: _jsxFileName$1,
							lineNumber: 890,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-slate-500",
							children: "Choose your city, neighborhood, and arrival window"
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 891,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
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
								fileName: _jsxFileName$1,
								lineNumber: 903,
								columnNumber: 21
							}, this), showSavePlaceForm ? "Cancel Save" : "Save Current Place"]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 895,
							columnNumber: 19
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: handleDetectLocation,
							className: "inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-800",
							children: [/* @__PURE__ */ jsxDEV(Navigation, { className: "w-3.5 h-3.5" }, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 912,
								columnNumber: 19
							}, this), "Detect Area"]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 907,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 893,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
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
						fileName: _jsxFileName$1,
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
										fileName: _jsxFileName$1,
										lineNumber: 937,
										columnNumber: 25
									}, this),
									/* @__PURE__ */ jsxDEV("span", { children: place.label }, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 938,
										columnNumber: 25
									}, this),
									/* @__PURE__ */ jsxDEV("span", {
										className: active ? "text-teal-100" : "text-slate-500",
										children: ["· ", place.area]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 939,
										columnNumber: 25
									}, this)
								]
							}, place.id, true, {
								fileName: _jsxFileName$1,
								lineNumber: 927,
								columnNumber: 23
							}, this);
						})
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 923,
						columnNumber: 17
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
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
							fileName: _jsxFileName$1,
							lineNumber: 955,
							columnNumber: 19
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							disabled: savingPlace,
							onClick: () => void handleSaveCurrentPlace(),
							className: "px-3.5 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap disabled:opacity-60",
							children: savingPlace ? "Saving..." : "Save Place"
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 970,
							columnNumber: 19
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 954,
						columnNumber: 17
					}, this), savePlaceError && /* @__PURE__ */ jsxDEV("p", {
						role: "alert",
						className: "text-xs text-rose-700",
						children: savePlaceError
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 980,
						columnNumber: 19
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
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
								fileName: _jsxFileName$1,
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
								fileName: _jsxFileName$1,
								lineNumber: 992,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("datalist", {
								id: "kaam-cities",
								children: POPULAR_CITIES.map((c) => /* @__PURE__ */ jsxDEV("option", { value: c }, c, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1004,
									columnNumber: 21
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1002,
								columnNumber: 17
							}, this),
							errors.city && /* @__PURE__ */ jsxDEV("p", {
								id: "err-job-city",
								role: "alert",
								className: "text-xs text-rose-700",
								children: errors.city
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1008,
								columnNumber: 19
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$1,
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
								fileName: _jsxFileName$1,
								lineNumber: 1015,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "relative",
								children: [/* @__PURE__ */ jsxDEV(MapPin, { className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }, void 0, false, {
									fileName: _jsxFileName$1,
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
									fileName: _jsxFileName$1,
									lineNumber: 1020,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1018,
								columnNumber: 17
							}, this),
							errors.area && /* @__PURE__ */ jsxDEV("p", {
								id: "err-job-area",
								role: "alert",
								className: "text-xs text-rose-700",
								children: errors.area
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1031,
								columnNumber: 19
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1014,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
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
						fileName: _jsxFileName$1,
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
								fileName: _jsxFileName$1,
								lineNumber: 1047,
								columnNumber: 23
							}, this);
						})
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1043,
						columnNumber: 17
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 1039,
					columnNumber: 15
				}, this),
				geoMessage && /* @__PURE__ */ jsxDEV("p", {
					className: "text-xs text-slate-500",
					children: geoMessage
				}, void 0, false, {
					fileName: _jsxFileName$1,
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
							fileName: _jsxFileName$1,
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
								fileName: _jsxFileName$1,
								lineNumber: 1082,
								columnNumber: 19
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName$1,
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
							fileName: _jsxFileName$1,
							lineNumber: 1098,
							columnNumber: 17
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$1,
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
							fileName: _jsxFileName$1,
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
								fileName: _jsxFileName$1,
								lineNumber: 1121,
								columnNumber: 21
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1114,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1110,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ jsxDEV("label", {
							htmlFor: "job-recurrence",
							className: "block text-xs font-medium text-slate-600",
							children: "Booking Frequency"
						}, void 0, false, {
							fileName: _jsxFileName$1,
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
								fileName: _jsxFileName$1,
								lineNumber: 1139,
								columnNumber: 21
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1132,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1128,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 1109,
					columnNumber: 13
				}, this)
			] }, void 0, true, {
				fileName: _jsxFileName$1,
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
								fileName: _jsxFileName$1,
								lineNumber: 1152,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("span", {
								className: "text-xs text-slate-500 font-mono-tabular",
								children: ["Typical: ", serviceDef.typicalRangeLabel]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1155,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 1151,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-slate-500",
							children: "Set your starting price; nearby workers can accept or send counter-offers"
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1159,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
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
								fileName: _jsxFileName$1,
								lineNumber: 1165,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => setOfferedPrice((p) => adjustOfferPrice(p, -100)),
								className: "px-3 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 font-mono-tabular",
								children: "-100"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1172,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "relative flex-1 min-w-[140px]",
								children: [/* @__PURE__ */ jsxDEV("span", {
									className: "absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-500",
									children: "Rs."
								}, void 0, false, {
									fileName: _jsxFileName$1,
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
									fileName: _jsxFileName$1,
									lineNumber: 1184,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1180,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => setOfferedPrice((p) => adjustOfferPrice(p, 100)),
								className: "px-3 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 font-mono-tabular",
								children: "+100"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1196,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => setOfferedPrice((p) => adjustOfferPrice(p, 500)),
								className: "px-3 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 font-mono-tabular",
								children: "+500"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1203,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$1,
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
										fileName: _jsxFileName$1,
										lineNumber: 1225,
										columnNumber: 19
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1223,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("p", {
								className: "text-[11px] opacity-90",
								children: fairPriceHint.guidance
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1230,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 1222,
							columnNumber: 15
						}, this), offeredPrice !== fairPriceHint.recommendedPrice && /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => setOfferedPrice(fairPriceHint.recommendedPrice),
							className: "px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-700 text-[11px] font-semibold text-teal-800 font-mono-tabular whitespace-nowrap shrink-0",
							children: ["Apply Recommended ", formatCurrencyRs(fairPriceHint.recommendedPrice)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 1233,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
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
								fileName: _jsxFileName$1,
								lineNumber: 1245,
								columnNumber: 15
							}, this),
							" and can accept it or send a counter-offer."
						]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1243,
						columnNumber: 13
					}, this),
					(userAccount?.referralCreditPkr || 0) > 0 && /* @__PURE__ */ jsxDEV("p", {
						className: "text-xs font-semibold text-teal-800 inline-flex items-center gap-1.5 bg-white border border-teal-200 rounded-lg px-3 py-1.5",
						children: [/* @__PURE__ */ jsxDEV(Gift, { className: "w-3.5 h-3.5 text-teal-700 shrink-0" }, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1250,
							columnNumber: 17
						}, this), /* @__PURE__ */ jsxDEV("span", { children: [
							"You have ",
							formatCurrencyRs(userAccount?.referralCreditPkr || 0),
							" in Kaam referral bonus credits recorded on your account."
						] }, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 1251,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1249,
						columnNumber: 15
					}, this),
					errors.offeredPrice && /* @__PURE__ */ jsxDEV("p", {
						role: "alert",
						className: "text-xs text-rose-700",
						children: errors.offeredPrice
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1258,
						columnNumber: 15
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$1,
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
									fileName: _jsxFileName$1,
									lineNumber: 1269,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("span", {
									className: "text-sm font-bold text-slate-900",
									children: "Private Contact Info"
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1270,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1268,
								columnNumber: 17
							}, this), !user && /* @__PURE__ */ jsxDEV("span", {
								className: "text-[11px] font-medium text-teal-800",
								children: "Saved locally until sign-in"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1273,
								columnNumber: 19
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 1267,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-slate-500",
							children: "Kept strictly secure until you accept a worker offer"
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1278,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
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
									fileName: _jsxFileName$1,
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
									fileName: _jsxFileName$1,
									lineNumber: 1288,
									columnNumber: 17
								}, this),
								errors.address && /* @__PURE__ */ jsxDEV("p", {
									id: "err-job-address",
									role: "alert",
									className: "text-xs text-rose-700",
									children: errors.address
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1298,
									columnNumber: 19
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$1,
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
									fileName: _jsxFileName$1,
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
									fileName: _jsxFileName$1,
									lineNumber: 1308,
									columnNumber: 17
								}, this),
								errors.phone && /* @__PURE__ */ jsxDEV("p", {
									id: "err-job-phone",
									role: "alert",
									className: "text-xs text-rose-700",
									children: errors.phone
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1319,
									columnNumber: 19
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 1304,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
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
						fileName: _jsxFileName$1,
						lineNumber: 1326,
						columnNumber: 13
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$1,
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
									fileName: _jsxFileName$1,
									lineNumber: 1344,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("span", {
									className: "text-sm font-bold text-slate-900",
									children: "Site Access & Tools"
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1345,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1343,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("span", {
								className: "text-[11px] font-semibold text-teal-800",
								children: "Required for Bids"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1347,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 1342,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-slate-600",
							children: "Confirm workspace access and basic utilities so nearby workers can bid with confidence"
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1349,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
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
									fileName: _jsxFileName$1,
									lineNumber: 1363,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("span", {
									className: "text-xs text-slate-800 leading-relaxed",
									children: [
										/* @__PURE__ */ jsxDEV("strong", {
											className: "font-semibold text-slate-900",
											children: "Site & Workspace Access:"
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 1381,
											columnNumber: 19
										}, this),
										" ",
										"I confirm the work area is safe and accessible (gate/building entry, parking or lift permissions arranged for the scheduled arrival time)."
									]
								}, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 1380,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1355,
								columnNumber: 15
							}, this),
							errors.siteAccessConfirmed && /* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-rose-600 font-medium",
								children: errors.siteAccessConfirmed
							}, void 0, false, {
								fileName: _jsxFileName$1,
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
									fileName: _jsxFileName$1,
									lineNumber: 1398,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("span", {
									className: "text-xs text-slate-800 leading-relaxed",
									children: [
										/* @__PURE__ */ jsxDEV("strong", {
											className: "font-semibold text-slate-900",
											children: "Equipment, Utilities & Materials:"
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 1416,
											columnNumber: 19
										}, this),
										" ",
										"I confirm basic utilities (water/electricity) and any customer-supplied parts or access gear (like ladders, replacement taps, paint, or gas) are ready—or will be aligned with the worker before arrival."
									]
								}, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 1415,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1390,
								columnNumber: 15
							}, this),
							errors.equipmentReadyConfirmed && /* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-rose-600 font-medium",
								children: errors.equipmentReadyConfirmed
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1425,
								columnNumber: 17
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$1,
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
								fileName: _jsxFileName$1,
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
								fileName: _jsxFileName$1,
								lineNumber: 1433,
								columnNumber: 15
							}, this),
							errors.readinessNote && /* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-rose-600",
								children: errors.readinessNote
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1443,
								columnNumber: 17
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1429,
						columnNumber: 13
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 1337,
				columnNumber: 11
			}, this),
			submitError && /* @__PURE__ */ jsxDEV("div", {
				role: "alert",
				className: "p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-2.5",
				children: [/* @__PURE__ */ jsxDEV(CircleAlert, { className: "w-4 h-4 shrink-0 mt-0.5" }, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 1453,
					columnNumber: 15
				}, this), /* @__PURE__ */ jsxDEV("span", { children: submitError }, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 1454,
					columnNumber: 15
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$1,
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
						fileName: _jsxFileName$1,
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
									fileName: _jsxFileName$1,
									lineNumber: 1470,
									columnNumber: 21
								}, this), /* @__PURE__ */ jsxDEV("span", {
									className: "font-urdu text-xs font-semibold text-teal-800",
									children: "درخواست پوسٹ ہو گئی ہے"
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1471,
									columnNumber: 21
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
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
										fileName: _jsxFileName$1,
										lineNumber: 1476,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ jsxDEV("span", {
										"aria-hidden": "true",
										children: " · "
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 1477,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ jsxDEV("span", { children: lastSubmission.locationName }, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 1478,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ jsxDEV("span", {
										"aria-hidden": "true",
										children: " · "
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 1479,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ jsxDEV("span", {
										className: "font-mono-tabular font-semibold text-teal-800",
										children: lastSubmission.priceLabel
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 1480,
										columnNumber: 21
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1475,
								columnNumber: 19
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-[11px] text-slate-600",
								children: lastSubmission.targetWorkerName ? `Sent directly for ${lastSubmission.targetWorkerName} and open to nearby verified workers.` : "Nearby verified workers can now review your details and send offers."
							}, void 0, false, {
								fileName: _jsxFileName$1,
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
									fileName: _jsxFileName$1,
									lineNumber: 1490,
									columnNumber: 21
								}, this), /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => setLastSubmission(null),
									className: "px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900",
									children: "Dismiss"
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1501,
									columnNumber: 21
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1489,
								columnNumber: 19
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1468,
						columnNumber: 17
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 1466,
					columnNumber: 15
				}, this)
			}, lastSubmission.jobId, false, {
				fileName: _jsxFileName$1,
				lineNumber: 1459,
				columnNumber: 13
			}, this),
			user ? /* @__PURE__ */ jsxDEV("button", {
				type: "submit",
				disabled: submitting,
				className: `w-full py-3.5 px-6 rounded-xl text-white text-sm font-bold transition-all duration-200 disabled:opacity-60 inline-flex items-center justify-center gap-2 ${showPostedCheck ? "bg-emerald-700 hover:bg-emerald-800" : "bg-teal-700 hover:bg-teal-800"}`,
				children: showPostedCheck ? /* @__PURE__ */ jsxDEV(Fragment, { children: [/* @__PURE__ */ jsxDEV(Check, { className: "w-4 h-4 animate-kaam-success-pop shrink-0" }, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 1526,
					columnNumber: 19
				}, this), /* @__PURE__ */ jsxDEV("span", { children: "Task Published · Post Another Request" }, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 1527,
					columnNumber: 19
				}, this)] }, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 1525,
					columnNumber: 17
				}, this) : submitting ? "Publishing Work Request..." : `Publish ${activeServiceLabel} Request · ${formatCurrencyRs(offeredPrice)}`
			}, void 0, false, {
				fileName: _jsxFileName$1,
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
							fileName: _jsxFileName$1,
							lineNumber: 1541,
							columnNumber: 17
						}, this),
						" Sign in or create a free verified account to publish this",
						" ",
						/* @__PURE__ */ jsxDEV("span", {
							className: "font-semibold",
							children: activeServiceLabel
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1543,
							columnNumber: 17
						}, this),
						" request for",
						" ",
						/* @__PURE__ */ jsxDEV("span", {
							className: "font-mono-tabular font-semibold text-teal-900",
							children: formatCurrencyRs(offeredPrice)
						}, void 0, false, {
							fileName: _jsxFileName$1,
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
					fileName: _jsxFileName$1,
					lineNumber: 1540,
					columnNumber: 15
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
					children: [/* @__PURE__ */ jsxDEV("button", {
						type: "submit",
						className: "w-full py-3 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap",
						children: [/* @__PURE__ */ jsxDEV(LogIn, { className: "w-4 h-4 shrink-0" }, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1555,
							columnNumber: 19
						}, this), /* @__PURE__ */ jsxDEV("span", { children: ["Sign In & Publish · ", formatCurrencyRs(offeredPrice)] }, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 1556,
							columnNumber: 19
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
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
							fileName: _jsxFileName$1,
							lineNumber: 1566,
							columnNumber: 19
						}, this), /* @__PURE__ */ jsxDEV("span", { children: "Create Free Account" }, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1567,
							columnNumber: 19
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1558,
						columnNumber: 17
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 1550,
					columnNumber: 15
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 1536,
				columnNumber: 13
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 573,
		columnNumber: 5
	}, this);
}
// src/pages/MarketplacePage.tsx
var _jsxFileName = "/app/applet/src/pages/MarketplacePage.tsx";
var InboxPanel = lazy(() => import("./InboxPanel-CMcZzdos.js").then((m) => ({ default: m.InboxPanel })));
var WorkerPortalPanel = lazy(() => import("./WorkerPortalPanel-cyitS62j.js").then((m) => ({ default: m.WorkerPortalPanel })));
var WorkerMyEarningsTab = lazy(() => import("./WorkerMyEarningsTab-5LHPod7S.js").then((m) => ({ default: m.WorkerMyEarningsTab })));
var ServiceHistoryPanel = lazy(() => import("./ServiceHistoryPanel-CyVC_lFs.js").then((m) => ({ default: m.ServiceHistoryPanel })));
var WorkerReviewsPanel = lazy(() => import("./WorkerReviewsPanel-CFqduWMe.js").then((n) => n.n).then((m) => ({ default: m.WorkerReviewsPanel })));
var WorkerVerificationPanel = lazy(() => import("./WorkerVerificationPanel-DnUBaE6a.js").then((n) => n.n).then((m) => ({ default: m.WorkerVerificationPanel })));
var CnicKycPanel = lazy(() => import("./CnicKycPanel-BuGOd1-Q.js").then((m) => ({ default: m.CnicKycPanel })));
var SafetyShieldModal = lazy(() => import("./SafetyShieldModal-0oEcSyWd.js").then((m) => ({ default: m.SafetyShieldModal })));
var JobReceiptModal = lazy(() => import("./JobReceiptModal-81a5cGG7.js").then((n) => n.n).then((m) => ({ default: m.JobReceiptModal })));
var JobCompletionSuccessAnimation = lazy(() => import("./JobCompletionSuccessAnimation-vhgLQKax.js").then((m) => ({ default: m.JobCompletionSuccessAnimation })));
var JobReviewForm = lazy(() => import("./AcceptedJobChatPanel-DcBta3v5.js").then((n) => n.a).then((m) => ({ default: m.JobReviewForm })));
function PanelLoadingFallback() {
	return /* @__PURE__ */ jsxDEV("div", {
		className: "bg-white border border-slate-200 rounded-2xl p-6 space-y-4 animate-pulse",
		children: [
			/* @__PURE__ */ jsxDEV("div", { className: "h-6 w-52 rounded-lg bg-slate-200" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 97,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", { className: "h-4 w-80 max-w-full rounded bg-slate-100" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 98,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", { className: "h-48 rounded-xl bg-slate-100" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 99,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 96,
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
	const { openCustomerJobs, hiredCustomerJobs, hiredWorkerJobs, activeHiredCount, completedHiredCount } = partitionHiredJobs(customerJobs, assignedWorkerJobs);
	const activeTrackedJob = hiredCustomerJobs.find((j) => j.status === "in_progress" || j.status === "accepted") || null;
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
									lineNumber: 509,
									columnNumber: 34
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 508,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-slate-600 mt-0.5",
							children: user ? `Signed in as ${userAccount?.displayName || user.displayName || user.email}` : "Explore live service areas on the map—sign in or sign up to post a task and receive offers"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 511,
							columnNumber: 13
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 507,
							columnNumber: 11
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap sm:items-center p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl gap-1 w-full md:w-auto",
							children: [/* @__PURE__ */ jsxDEV("div", {
								role: "tablist",
								"aria-label": "Marketplace workspace mode",
								className: "grid grid-cols-2 sm:flex sm:flex-wrap lg:flex-nowrap items-center gap-1 w-full sm:w-auto",
								children: [
									/* @__PURE__ */ jsxDEV("button", {
										type: "button",
										role: "tab",
										"aria-selected": tab === "customer",
										onClick: () => setTab("customer"),
										className: `inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${tab === "customer" ? "bg-white text-teal-800 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
										children: [/* @__PURE__ */ jsxDEV(Wrench, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 535,
											columnNumber: 17
										}, this), t.tabRequestWork]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 524,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("button", {
										type: "button",
										role: "tab",
										"aria-selected": tab === "inbox",
										onClick: () => setTab("inbox"),
										className: `inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${tab === "inbox" ? "bg-white text-teal-800 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
										children: [
											/* @__PURE__ */ jsxDEV(MessageSquare, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 549,
												columnNumber: 17
											}, this),
											t.tabInbox,
											conversations.length > 0 && /* @__PURE__ */ jsxDEV("span", {
												className: "px-1.5 py-0.5 rounded-md bg-teal-50 text-teal-800 font-mono-tabular text-[10px]",
												children: conversations.length
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 552,
												columnNumber: 19
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 538,
										columnNumber: 15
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
										className: `inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${tab === "worker" ? "bg-white text-amber-800 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
										children: [
											/* @__PURE__ */ jsxDEV(Briefcase, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 574,
												columnNumber: 17
											}, this),
											t.tabWorkerMode,
											unreadWorkerNotificationCount > 0 && /* @__PURE__ */ jsxDEV("span", {
												className: "px-1.5 py-0.5 rounded-full bg-amber-600 text-white font-mono-tabular text-[10px]",
												children: unreadWorkerNotificationCount > 99 ? "99+" : unreadWorkerNotificationCount
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 577,
												columnNumber: 19
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 557,
										columnNumber: 15
									}, this),
									user && (workerProfile || userAccount?.accountType === "worker" || userAccount?.accountType === "both" || tab === "earnings") && /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										role: "tab",
										"data-testid": "tab-my-earnings",
										"aria-selected": tab === "earnings",
										onClick: () => setTab("earnings"),
										className: `inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${tab === "earnings" ? "bg-white text-teal-800 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
										children: [
											/* @__PURE__ */ jsxDEV(Wallet, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 599,
												columnNumber: 21
											}, this),
											t.tabMyEarnings,
											workerSummary.unpaidCompletedCount > 0 && /* @__PURE__ */ jsxDEV("span", {
												className: "px-1.5 py-0.5 rounded-md bg-amber-100 text-amber-900 font-mono-tabular text-[10px]",
												children: workerSummary.unpaidCompletedCount
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 602,
												columnNumber: 23
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 587,
										columnNumber: 19
									}, this),
									user && /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										role: "tab",
										"aria-selected": tab === "profile",
										onClick: () => setTab("profile"),
										className: `inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${tab === "profile" ? "bg-white text-slate-900 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
										children: [/* @__PURE__ */ jsxDEV(User, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 620,
											columnNumber: 19
										}, this), t.tabProfileHistory]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 609,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 519,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								"data-testid": "marketplace-kaam-ai-btn",
								onClick: () => navigate("/ai", city ? `city=${encodeURIComponent(city)}` : void 0),
								className: "w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap text-teal-800 hover:bg-white hover:text-teal-900 border border-slate-200 sm:border-transparent bg-white sm:bg-transparent",
								children: [/* @__PURE__ */ jsxDEV(Bot, { className: "w-3.5 h-3.5 shrink-0 text-teal-700" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 633,
									columnNumber: 15
								}, this), t.tabKaamAi]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 625,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 518,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 506,
						columnNumber: 9
					}, this),
					user && !user.emailVerified && /* @__PURE__ */ jsxDEV("div", {
						className: "bg-amber-50 border border-amber-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "flex items-start gap-2.5 text-sm text-amber-900",
							children: [/* @__PURE__ */ jsxDEV(TriangleAlert, { className: "w-5 h-5 shrink-0 mt-0.5 text-amber-700" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 643,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
								className: "font-semibold",
								children: "Email verification required before posting or bidding"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 645,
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
								lineNumber: 646,
								columnNumber: 17
							}, this)] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 644,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 642,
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
								lineNumber: 653,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: refreshAuthUser,
								className: "inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-amber-700 text-white rounded-lg hover:bg-amber-800",
								children: [/* @__PURE__ */ jsxDEV(RefreshCw, { className: "w-3.5 h-3.5" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 668,
									columnNumber: 17
								}, this), "I've Verified"]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 663,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 652,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 641,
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
								lineNumber: 682,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("span", { children: [/* @__PURE__ */ jsxDEV("strong", {
								className: "font-bold",
								children: "Your service request is live!"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 684,
								columnNumber: 17
							}, this), " Track its real-time progress below or talk to workers directly in Inbox."] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 683,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 681,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => setJustPostedJobId(null),
							className: "text-xs font-semibold text-teal-800 hover:underline shrink-0",
							children: "Dismiss"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 688,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 676,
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
									lineNumber: 709,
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
									lineNumber: 710,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 708,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("button", {
								type: "submit",
								className: "px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap transition-colors",
								children: "Search & Save"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 720,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 704,
							columnNumber: 13
						}, this), searchHistory.length > 0 && /* @__PURE__ */ jsxDEV("div", {
							"data-testid": "marketplace-search-history",
							className: "flex flex-wrap items-center gap-2 pt-1",
							children: [
								/* @__PURE__ */ jsxDEV("span", {
									className: "inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 mr-1",
									children: [/* @__PURE__ */ jsxDEV(Clock, { className: "w-3.5 h-3.5 text-teal-700" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 734,
										columnNumber: 19
									}, this), "Recent Searches:"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 733,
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
										lineNumber: 742,
										columnNumber: 21
									}, this), /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										"aria-label": `Remove ${item.label} from search history`,
										onClick: () => handleRemoveHistoryItem(item.id),
										className: "px-1.5 py-1 text-slate-400 hover:text-rose-700 hover:bg-rose-50 transition-colors",
										children: /* @__PURE__ */ jsxDEV(X, { className: "w-3 h-3" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 755,
											columnNumber: 23
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 749,
										columnNumber: 21
									}, this)]
								}, item.id, true, {
									fileName: _jsxFileName,
									lineNumber: 738,
									columnNumber: 19
								}, this)),
								/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: handleClearSearchHistory,
									className: "text-[11px] font-semibold text-slate-500 hover:text-rose-700 ml-auto px-2 py-1",
									children: "Clear History"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 759,
									columnNumber: 17
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 729,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 700,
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
										lineNumber: 782,
										columnNumber: 21
									}, this), "Book Again (Favorites):"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 781,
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
											lineNumber: 806,
											columnNumber: 27
										}, this), /* @__PURE__ */ jsxDEV("span", {
											className: isSelected ? "text-teal-100" : "text-slate-500",
											children: ["· ", fav.area]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 807,
											columnNumber: 27
										}, this)]
									}, fav.uid, true, {
										fileName: _jsxFileName,
										lineNumber: 791,
										columnNumber: 25
									}, this);
								})]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 777,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "bg-white border border-slate-200 rounded-2xl px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ jsxDEV("div", {
										className: "w-9 h-9 rounded-xl bg-teal-700 text-white flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ jsxDEV(Bot, { className: "w-4 h-4" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 819,
											columnNumber: 19
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 818,
										columnNumber: 17
									}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
										className: "text-sm font-bold text-slate-900",
										children: "Need help estimating a Rupee price or posting fast?"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 822,
										columnNumber: 19
									}, this), /* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-slate-600",
										children: "Chat with Kaam AI in Urdu, Roman Urdu, or English to scope your repair and notify matching workers."
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 825,
										columnNumber: 19
									}, this)] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 821,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 817,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => navigate("/ai", city ? `city=${encodeURIComponent(city)}` : void 0),
									className: "inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[40px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors",
									children: [/* @__PURE__ */ jsxDEV("span", { children: "Open Kaam AI" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 837,
										columnNumber: 17
									}, this), /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-3.5 h-3.5" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 838,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 830,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 816,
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
										lineNumber: 844,
										columnNumber: 17
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 843,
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
										lineNumber: 869,
										columnNumber: 15
									}, this), user ? /* @__PURE__ */ jsxDEV("div", {
										id: "customer-orders-section",
										className: "scroll-mt-24 space-y-5",
										children: [/* @__PURE__ */ jsxDEV("section", {
											"data-testid": "customer-hired-jobs-banner",
											className: "bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
											children: [/* @__PURE__ */ jsxDEV("div", {
												className: "space-y-1",
												children: [/* @__PURE__ */ jsxDEV("div", {
													className: "flex flex-wrap items-center gap-2",
													children: [/* @__PURE__ */ jsxDEV("h2", {
														className: "text-sm font-bold text-slate-900",
														children: "Hired & Completed Jobs"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 908,
														columnNumber: 25
													}, this), /* @__PURE__ */ jsxDEV("span", {
														className: "px-2 py-0.5 rounded-md bg-teal-50 border border-teal-200 text-[11px] font-bold font-mono-tabular text-teal-800",
														children: [
															activeHiredCount,
															" Active · ",
															completedHiredCount,
															" Completed"
														]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 911,
														columnNumber: 25
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 907,
													columnNumber: 23
												}, this), /* @__PURE__ */ jsxDEV("p", {
													className: "text-xs text-slate-600",
													children: "Confirmed bookings, arrival PINs, Before & After AI photo verification, and behavior ratings live cleanly on your dedicated Hired Jobs page."
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 915,
													columnNumber: 23
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 906,
												columnNumber: 21
											}, this), /* @__PURE__ */ jsxDEV("button", {
												type: "button",
												"data-testid": "marketplace-open-hired-jobs-btn",
												onClick: () => navigate("/hired-jobs"),
												className: "inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors",
												children: [/* @__PURE__ */ jsxDEV("span", { children: [
													"Open Hired Jobs (",
													hiredCustomerJobs.length,
													")"
												] }, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 926,
													columnNumber: 23
												}, this), /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-3.5 h-3.5" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 927,
													columnNumber: 23
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 920,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 902,
											columnNumber: 19
										}, this), /* @__PURE__ */ jsxDEV(CustomerOrdersPanel, {
											jobs: openCustomerJobs,
											reviews,
											customerId: user.uid,
											emailVerified: user.emailVerified,
											userAccount,
											focusedJobId,
											panelTitle: "Your Open Requests (Awaiting Bids)",
											panelSubtitle: "Open posts appear here until you accept an offer. Accepted & completed jobs live on Hired Jobs.",
											emptyMessage: "No open task requests right now. Post a task on the left or manage accepted jobs on Hired Jobs.",
											searchQuery: taskSearchQuery,
											onSearchQueryChange: setTaskSearchQuery,
											onMessageWorker: handleOpenInboxWithAssignedWorker,
											onJobCompleted: (job, details) => setCompletedJobCelebration({
												job,
												...details
											})
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 931,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 901,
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
														lineNumber: 957,
														columnNumber: 25
													}, this), /* @__PURE__ */ jsxDEV("span", {
														className: "px-2 py-0.5 rounded-md bg-teal-50 border border-teal-200 text-[11px] font-semibold text-teal-800",
														children: "Interactive Preview"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 960,
														columnNumber: 25
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 956,
													columnNumber: 23
												}, this), /* @__PURE__ */ jsxDEV("p", {
													className: "text-xs text-slate-500 mt-0.5",
													children: "See how direct InDrive-style offers, repair photos, and readiness checks work before signing in"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 964,
													columnNumber: 23
												}, this)] }, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 955,
													columnNumber: 21
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 954,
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
																	lineNumber: 989,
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
																				lineNumber: 1e3,
																				columnNumber: 35
																			}, this), /* @__PURE__ */ jsxDEV("span", {
																				className: "font-mono-tabular text-sm font-extrabold text-slate-900",
																				children: ["Offer ", formatCurrencyRs(sample.offeredPrice)]
																			}, void 0, true, {
																				fileName: _jsxFileName,
																				lineNumber: 1004,
																				columnNumber: 35
																			}, this)]
																		}, void 0, true, {
																			fileName: _jsxFileName,
																			lineNumber: 999,
																			columnNumber: 33
																		}, this),
																		/* @__PURE__ */ jsxDEV("h3", {
																			className: "text-sm font-bold text-slate-900",
																			children: sample.title
																		}, void 0, false, {
																			fileName: _jsxFileName,
																			lineNumber: 1008,
																			columnNumber: 33
																		}, this),
																		/* @__PURE__ */ jsxDEV("p", {
																			className: "text-xs text-slate-600 line-clamp-2",
																			children: sample.description
																		}, void 0, false, {
																			fileName: _jsxFileName,
																			lineNumber: 1009,
																			columnNumber: 33
																		}, this)
																	]
																}, void 0, true, {
																	fileName: _jsxFileName,
																	lineNumber: 998,
																	columnNumber: 31
																}, this)]
															}, void 0, true, {
																fileName: _jsxFileName,
																lineNumber: 988,
																columnNumber: 29
															}, this),
															/* @__PURE__ */ jsxDEV("div", {
																className: "flex flex-wrap items-center gap-1.5 text-[11px]",
																children: [/* @__PURE__ */ jsxDEV("span", {
																	className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700",
																	children: [/* @__PURE__ */ jsxDEV(Camera, { className: "w-3 h-3 text-teal-700" }, void 0, false, {
																		fileName: _jsxFileName,
																		lineNumber: 1017,
																		columnNumber: 33
																	}, this), sample.photoHintLabel]
																}, void 0, true, {
																	fileName: _jsxFileName,
																	lineNumber: 1016,
																	columnNumber: 31
																}, this), /* @__PURE__ */ jsxDEV("span", {
																	className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 font-medium",
																	children: [/* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3 h-3" }, void 0, false, {
																		fileName: _jsxFileName,
																		lineNumber: 1021,
																		columnNumber: 33
																	}, this), "Site & Tools Ready"]
																}, void 0, true, {
																	fileName: _jsxFileName,
																	lineNumber: 1020,
																	columnNumber: 31
																}, this)]
															}, void 0, true, {
																fileName: _jsxFileName,
																lineNumber: 1015,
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
																				lineNumber: 1034,
																				columnNumber: 39
																			}, this), /* @__PURE__ */ jsxDEV(StarRating, {
																				rating: bid.rating,
																				reviewCount: bid.reviewCount,
																				size: "xs"
																			}, void 0, false, {
																				fileName: _jsxFileName,
																				lineNumber: 1037,
																				columnNumber: 39
																			}, this)]
																		}, void 0, true, {
																			fileName: _jsxFileName,
																			lineNumber: 1033,
																			columnNumber: 37
																		}, this), /* @__PURE__ */ jsxDEV("p", {
																			className: "text-[11px] text-slate-500",
																			children: bid.note
																		}, void 0, false, {
																			fileName: _jsxFileName,
																			lineNumber: 1043,
																			columnNumber: 37
																		}, this)]
																	}, void 0, true, {
																		fileName: _jsxFileName,
																		lineNumber: 1032,
																		columnNumber: 35
																	}, this), /* @__PURE__ */ jsxDEV("div", {
																		className: "text-right shrink-0",
																		children: [/* @__PURE__ */ jsxDEV("span", {
																			className: "block font-mono-tabular font-bold text-teal-800",
																			children: formatCurrencyRs(bid.pricePkr)
																		}, void 0, false, {
																			fileName: _jsxFileName,
																			lineNumber: 1046,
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
																			lineNumber: 1049,
																			columnNumber: 37
																		}, this)]
																	}, void 0, true, {
																		fileName: _jsxFileName,
																		lineNumber: 1045,
																		columnNumber: 35
																	}, this)]
																}, `${sample.id}-bid-${bIdx}`, true, {
																	fileName: _jsxFileName,
																	lineNumber: 1028,
																	columnNumber: 33
																}, this))
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 1026,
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
																	lineNumber: 1058,
																	columnNumber: 31
																}, this), /* @__PURE__ */ jsxDEV("button", {
																	type: "button",
																	onClick: () => navigate("/signup", buildPostAuthQuery()),
																	className: "text-xs font-semibold text-teal-700 hover:underline",
																	children: "Sign In to Bid / Post"
																}, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 1082,
																	columnNumber: 31
																}, this)]
															}, void 0, true, {
																fileName: _jsxFileName,
																lineNumber: 1057,
																columnNumber: 29
															}, this)
														]
													}, sample.id, true, {
														fileName: _jsxFileName,
														lineNumber: 984,
														columnNumber: 27
													}, this);
												})
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 971,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ jsxDEV("div", {
												className: "pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3",
												children: [/* @__PURE__ */ jsxDEV("span", {
													className: "text-[11px] text-slate-500",
													children: "Street addresses & phone numbers stay private until an offer is accepted."
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1096,
													columnNumber: 21
												}, this), /* @__PURE__ */ jsxDEV("button", {
													type: "button",
													onClick: () => navigate("/signup", buildPostAuthQuery()),
													className: "px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors whitespace-nowrap",
													children: "Create Free Account"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1099,
													columnNumber: 21
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1095,
												columnNumber: 19
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 950,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 868,
									columnNumber: 13
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 842,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 772,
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
								lineNumber: 1121,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-500 mt-0.5",
								children: "Messages and Custom Offers on the left · Live job notifications and task details on the right"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1122,
								columnNumber: 17
							}, this)] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1120,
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
									lineNumber: 1128,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => navigate("/signup", buildPostAuthQuery()),
									className: "px-4 py-2 rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-slate-800 text-xs font-semibold transition-colors",
									children: "Create Free Account"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1135,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1127,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1119,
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
											lineNumber: 1156,
											columnNumber: 21
										}, this), /* @__PURE__ */ jsxDEV("h3", {
											className: "text-sm font-bold text-slate-900",
											children: "Messages"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1157,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1155,
										columnNumber: 19
									}, this), /* @__PURE__ */ jsxDEV("span", {
										className: "text-[11px] text-slate-500",
										children: "Chats, voice notes & custom offers"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1159,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1154,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("div", {
									className: "flex-1 p-6 sm:p-8 flex flex-col items-center justify-center text-center space-y-4 bg-[#FAFAF9]/60",
									children: [
										/* @__PURE__ */ jsxDEV("div", {
											className: "w-11 h-11 rounded-2xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center",
											children: /* @__PURE__ */ jsxDEV(MessageSquare, { className: "w-5 h-5" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1166,
												columnNumber: 21
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1165,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ jsxDEV("div", {
											className: "space-y-1.5 max-w-md",
											children: [/* @__PURE__ */ jsxDEV("h4", {
												className: "text-base font-bold text-slate-900",
												children: "Sign in to view your active message list"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1169,
												columnNumber: 21
											}, this), /* @__PURE__ */ jsxDEV("p", {
												className: "text-xs text-slate-600 leading-relaxed",
												children: "Once signed in, your active customer and worker conversations appear on the left so you can share voice clips, repair photos, arrival updates, and Custom Offers in real time."
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1172,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1168,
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
												lineNumber: 1179,
												columnNumber: 21
											}, this), /* @__PURE__ */ jsxDEV("button", {
												type: "button",
												onClick: () => setTab("customer"),
												className: "px-4 py-2 rounded-xl border border-slate-300 bg-white hover:border-teal-700 text-slate-700 text-xs font-semibold transition-colors",
												children: "Back to Post Task"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1186,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1178,
											columnNumber: 19
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1164,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1150,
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
												lineNumber: 1205,
												columnNumber: 21
											}, this), /* @__PURE__ */ jsxDEV("h3", {
												className: "text-sm font-bold text-slate-900",
												children: "Notifications & Details"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1206,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1204,
											columnNumber: 19
										}, this), /* @__PURE__ */ jsxDEV("span", {
											className: "text-[11px] font-medium text-slate-500",
											children: "Sign in required"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1208,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1203,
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
											lineNumber: 1215,
											columnNumber: 19
										}, this), /* @__PURE__ */ jsxDEV("p", {
											className: "text-xs text-slate-600 leading-relaxed",
											children: "Select any live bid, job request, or offer notification to inspect its Rupee budget, neighborhood, checklist, and jump straight to chat or job tracking."
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1218,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1211,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ jsxDEV("div", {
										className: "p-4 space-y-2.5 text-xs text-slate-600",
										children: [
											/* @__PURE__ */ jsxDEV("div", {
												className: "p-3 rounded-xl bg-white border border-slate-200 flex items-start gap-2.5",
												children: [/* @__PURE__ */ jsxDEV(BellRing, { className: "w-4 h-4 text-amber-600 shrink-0 mt-0.5" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1226,
													columnNumber: 21
												}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
													className: "font-semibold text-slate-900",
													children: "Real-Time Bid & Offer Alerts"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1228,
													columnNumber: 23
												}, this), /* @__PURE__ */ jsxDEV("p", {
													className: "text-[11px] text-slate-500 mt-0.5",
													children: "Track new worker bids, accepted jobs, and arrival PIN updates without leaving Inbox."
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1229,
													columnNumber: 23
												}, this)] }, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1227,
													columnNumber: 21
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1225,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ jsxDEV("div", {
												className: "p-3 rounded-xl bg-white border border-slate-200 flex items-start gap-2.5",
												children: [/* @__PURE__ */ jsxDEV(MapPin, { className: "w-4 h-4 text-teal-700 shrink-0 mt-0.5" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1236,
													columnNumber: 21
												}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
													className: "font-semibold text-slate-900",
													children: "Full Task Context"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1238,
													columnNumber: 23
												}, this), /* @__PURE__ */ jsxDEV("p", {
													className: "text-[11px] text-slate-500 mt-0.5",
													children: "Review neighborhood location, agreed Rupee amount, and task checklist side by side with your messages."
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1239,
													columnNumber: 23
												}, this)] }, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1237,
													columnNumber: 21
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1235,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ jsxDEV("div", {
												className: "p-3 rounded-xl bg-white border border-slate-200 flex items-start gap-2.5",
												children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-4 h-4 text-teal-700 shrink-0 mt-0.5" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1246,
													columnNumber: 21
												}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
													className: "font-semibold text-slate-900",
													children: "One-Click Open Chat or Job"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1248,
													columnNumber: 23
												}, this), /* @__PURE__ */ jsxDEV("p", {
													className: "text-[11px] text-slate-500 mt-0.5",
													children: "Switch straight to the linked message stream or job card from any alert."
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1249,
													columnNumber: 23
												}, this)] }, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1247,
													columnNumber: 21
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1245,
												columnNumber: 19
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1224,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1198,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1145,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1115,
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
									lineNumber: 1267,
									columnNumber: 17
								}, this) : /* @__PURE__ */ jsxDEV(Briefcase, { className: "w-6 h-6" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1269,
									columnNumber: 17
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1265,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ jsxDEV("h2", {
									className: "text-xl font-bold text-slate-900",
									children: tab === "earnings" ? "Sign in to view My Earnings & Weekly Payouts" : "Sign in to open Worker Mode & Live Requests"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1273,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("p", {
									className: "text-sm text-slate-600 leading-relaxed max-w-lg mx-auto",
									children: tab === "earnings" ? "Track your daily and weekly earnings charts, total payouts in Rupees, and pending customer payments in one clean dashboard." : "Switch into Worker Mode to browse live neighborhood service requests, send Rupee bids, and chat directly with customers."
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1278,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1272,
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
										lineNumber: 1285,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => navigate("/signup", buildPostAuthQuery()),
										className: "px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-slate-800 text-sm font-semibold transition-colors",
										children: "Create Free Account"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1292,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => setTab("customer"),
										className: "px-4 py-2.5 rounded-xl text-xs font-semibold text-teal-800 hover:underline",
										children: "Back to Marketplace"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1299,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1284,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1261,
						columnNumber: 11
					}, this),
					tab === "inbox" && user && /* @__PURE__ */ jsxDEV(Suspense, {
						fallback: /* @__PURE__ */ jsxDEV(PanelLoadingFallback, {}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1311,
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
								navigate("/hired-jobs", `view=${actorRole === "worker" ? "worker" : "client"}&jobId=${encodeURIComponent(jobId)}`);
							},
							onOpenJobFromNotification: (targetTab, jobId) => {
								if (jobId) {
									if (hiredCustomerJobs.some((j) => j.id === jobId) || hiredWorkerJobs.some((j) => j.id === jobId)) {
										navigate("/hired-jobs", `view=${hiredWorkerJobs.some((j) => j.id === jobId) ? "worker" : "client"}&jobId=${encodeURIComponent(jobId)}`);
										return;
									}
									setFocusedJobId(jobId);
								}
								setTab(targetTab);
							}
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1312,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1311,
						columnNumber: 11
					}, this),
					tab === "worker" && user && /* @__PURE__ */ jsxDEV(Suspense, {
						fallback: /* @__PURE__ */ jsxDEV(PanelLoadingFallback, {}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1355,
							columnNumber: 31
						}, this),
						children: /* @__PURE__ */ jsxDEV(WorkerPortalPanel, {
							reviews,
							focusedJobId,
							searchQuery: taskSearchQuery,
							onSearchQueryChange: setTaskSearchQuery,
							onMessageClient: handleOpenInboxWithClient,
							onOpenHiredJobs: () => navigate("/hired-jobs", "view=worker"),
							onOpenAssignedJob: (jobId) => navigate("/hired-jobs", `view=worker&jobId=${encodeURIComponent(jobId)}`),
							onJobCompleted: (job, details) => setCompletedJobCelebration({
								job,
								...details
							})
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1356,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1355,
						columnNumber: 11
					}, this),
					tab === "earnings" && user && /* @__PURE__ */ jsxDEV(Suspense, {
						fallback: /* @__PURE__ */ jsxDEV(PanelLoadingFallback, {}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1372,
							columnNumber: 31
						}, this),
						children: /* @__PURE__ */ jsxDEV(WorkerMyEarningsTab, {
							workerProfile,
							currentUserId: user.uid,
							assignedJobs: assignedWorkerJobs,
							onSwitchToWorkerMode: () => setTab("worker")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1373,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1372,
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
											lineNumber: 1388,
											columnNumber: 19
										}, this), workerProfile && /* @__PURE__ */ jsxDEV(VerifiedWorkerBadge, {
											worker: workerProfile,
											size: "sm",
											showNonVerifiedStatus: true
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1392,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1387,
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
										lineNumber: 1395,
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
										lineNumber: 1401,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1386,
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
										lineNumber: 1425,
										columnNumber: 19
									}, this), "History & Completed Works"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1414,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									role: "tab",
									"aria-selected": profileSubView === "details",
									onClick: () => setProfileSubView("details"),
									className: `inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${profileSubView === "details" ? "bg-white text-slate-900 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
									children: [/* @__PURE__ */ jsxDEV(User, { className: "w-3.5 h-3.5" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1439,
										columnNumber: 19
									}, this), "Profile Details"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1428,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1409,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1385,
							columnNumber: 13
						}, this), profileSubView === "history" ? /* @__PURE__ */ jsxDEV(Suspense, {
							fallback: /* @__PURE__ */ jsxDEV(PanelLoadingFallback, {}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1446,
								columnNumber: 35
							}, this),
							children: /* @__PURE__ */ jsxDEV(ServiceHistoryPanel, {
								customerJobs,
								assignedWorkerJobs,
								workerProfile,
								reviews
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1447,
								columnNumber: 17
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1446,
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
											lineNumber: 1458,
											columnNumber: 21
										}, this), /* @__PURE__ */ jsxDEV("p", {
											className: "text-xs text-slate-500 mt-1",
											children: "Only you can read this record. Your phone and address are only shared on jobs you accept or post."
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1461,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1457,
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
														lineNumber: 1470,
														columnNumber: 25
													}, this), /* @__PURE__ */ jsxDEV("input", {
														id: "acc-name",
														value: profileName,
														onChange: (e) => setProfileName(e.target.value),
														className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1473,
														columnNumber: 25
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1469,
													columnNumber: 23
												}, this), /* @__PURE__ */ jsxDEV("div", {
													className: "space-y-1.5",
													children: [/* @__PURE__ */ jsxDEV("label", {
														htmlFor: "acc-email",
														className: "block text-sm font-medium text-slate-700",
														children: "Email Address"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1482,
														columnNumber: 25
													}, this), /* @__PURE__ */ jsxDEV("input", {
														id: "acc-email",
														type: "email",
														readOnly: true,
														value: user.email || "",
														className: "w-full px-3.5 py-2.5 text-sm bg-[#FAFAF9] text-slate-600 border border-slate-200 rounded-xl"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1485,
														columnNumber: 25
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1481,
													columnNumber: 23
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1468,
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
														lineNumber: 1497,
														columnNumber: 25
													}, this), /* @__PURE__ */ jsxDEV("input", {
														id: "acc-phone",
														value: profilePhone,
														onChange: (e) => setProfilePhone(e.target.value),
														placeholder: "0300-1234567",
														className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1500,
														columnNumber: 25
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1496,
													columnNumber: 23
												}, this), /* @__PURE__ */ jsxDEV("div", {
													className: "space-y-1.5",
													children: [/* @__PURE__ */ jsxDEV("label", {
														htmlFor: "acc-area",
														className: "block text-sm font-medium text-slate-700",
														children: "Neighborhood / Area"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1510,
														columnNumber: 25
													}, this), /* @__PURE__ */ jsxDEV("input", {
														id: "acc-area",
														value: profileArea,
														onChange: (e) => setProfileArea(e.target.value),
														placeholder: "e.g. Gulberg III, Lahore",
														className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1513,
														columnNumber: 25
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1509,
													columnNumber: 23
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1495,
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
													lineNumber: 1524,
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
													lineNumber: 1527,
													columnNumber: 23
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1523,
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
													lineNumber: 1538,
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
															lineNumber: 1547,
															columnNumber: 25
														}, this),
														/* @__PURE__ */ jsxDEV("option", {
															value: "worker",
															children: "Worker (Offer Services)"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1548,
															columnNumber: 25
														}, this),
														/* @__PURE__ */ jsxDEV("option", {
															value: "both",
															children: "Both Customer & Worker"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1549,
															columnNumber: 25
														}, this)
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1541,
													columnNumber: 23
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1537,
												columnNumber: 21
											}, this),
											profileSaved && /* @__PURE__ */ jsxDEV("p", {
												className: "text-xs font-semibold text-teal-700",
												children: "Profile & contact details saved."
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1554,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("button", {
												type: "submit",
												disabled: savingProfile || !user.emailVerified,
												className: "px-6 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold disabled:opacity-60",
												children: savingProfile ? "Saving..." : "Save Profile Details"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1559,
												columnNumber: 21
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1467,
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
												lineNumber: 1571,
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
												lineNumber: 1574,
												columnNumber: 25
											}, this)] }, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1570,
												columnNumber: 23
											}, this), /* @__PURE__ */ jsxDEV("button", {
												type: "button",
												onClick: () => setProfileSafetyOpen(true),
												className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 border border-rose-200 hover:bg-rose-100 text-xs font-semibold text-rose-800",
												children: [/* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-3.5 h-3.5" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1584,
													columnNumber: 25
												}, this), "Manage Safety Shield"]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1579,
												columnNumber: 23
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1569,
											columnNumber: 21
										}, this), (userAccount?.savedPlaces || []).length > 0 && /* @__PURE__ */ jsxDEV("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ jsxDEV("span", {
												className: "block text-xs font-semibold text-slate-700",
												children: "Your Saved Places"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1591,
												columnNumber: 25
											}, this), /* @__PURE__ */ jsxDEV("div", {
												className: "space-y-1.5",
												children: (userAccount?.savedPlaces || []).map((place) => /* @__PURE__ */ jsxDEV("div", {
													className: "p-2.5 rounded-xl bg-[#FAFAF9] border border-slate-200 flex items-center justify-between gap-3 text-xs",
													children: [/* @__PURE__ */ jsxDEV("div", {
														className: "flex items-center gap-2 min-w-0",
														children: [/* @__PURE__ */ jsxDEV(Bookmark, { className: "w-3.5 h-3.5 text-teal-700 shrink-0" }, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1601,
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
																		lineNumber: 1605,
																		columnNumber: 37
																	}, this)
																]
															}, void 0, true, {
																fileName: _jsxFileName,
																lineNumber: 1603,
																columnNumber: 35
															}, this), place.address && /* @__PURE__ */ jsxDEV("p", {
																className: "text-[11px] text-slate-500 truncate",
																children: place.address
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 1610,
																columnNumber: 37
															}, this)]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 1602,
															columnNumber: 33
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1600,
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
															lineNumber: 1634,
															columnNumber: 33
														}, this)
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1616,
														columnNumber: 31
													}, this)]
												}, place.id, true, {
													fileName: _jsxFileName,
													lineNumber: 1596,
													columnNumber: 29
												}, this))
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1594,
												columnNumber: 25
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1590,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1568,
										columnNumber: 19
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1456,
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
												lineNumber: 1647,
												columnNumber: 23
											}, this), /* @__PURE__ */ jsxDEV("p", {
												className: "text-xs text-slate-500 mt-0.5",
												children: "Public title, service categories, completed works & starting rate"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1648,
												columnNumber: 23
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1646,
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
														lineNumber: 1657,
														columnNumber: 29
													}, this), /* @__PURE__ */ jsxDEV("span", {
														className: "font-bold text-slate-900",
														children: workerProfile.workerTitle || "Skilled Worker"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1658,
														columnNumber: 29
													}, this)] }, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1656,
														columnNumber: 27
													}, this), /* @__PURE__ */ jsxDEV(VerifiedWorkerBadge, {
														worker: workerProfile,
														size: "sm",
														showNonVerifiedStatus: true
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1662,
														columnNumber: 27
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1655,
													columnNumber: 25
												}, this),
												/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("span", {
													className: "text-xs text-slate-500 block",
													children: "Service Area"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1669,
													columnNumber: 27
												}, this), /* @__PURE__ */ jsxDEV("span", {
													className: "text-slate-800",
													children: workerProfile.locationName || `${workerProfile.area}, ${workerProfile.city}`
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1670,
													columnNumber: 27
												}, this)] }, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1668,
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
																lineNumber: 1677,
																columnNumber: 29
															}, this), /* @__PURE__ */ jsxDEV(StarRating, {
																rating: myWorkerRating?.averageRating,
																reviewCount: myWorkerRating?.reviewCount,
																size: "xs",
																showCount: false,
																emptyLabel: "New"
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 1678,
																columnNumber: 29
															}, this)]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 1676,
															columnNumber: 27
														}, this),
														/* @__PURE__ */ jsxDEV("div", {
															className: "p-3 rounded-xl bg-[#FAFAF9] border border-slate-200",
															children: [/* @__PURE__ */ jsxDEV("span", {
																className: "block text-slate-500",
																children: t.completedWorksTitle
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 1687,
																columnNumber: 29
															}, this), /* @__PURE__ */ jsxDEV("span", {
																className: "text-base font-bold font-mono-tabular text-teal-800 block mt-0.5",
																children: workerSummary.completedJobs.length
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 1688,
																columnNumber: 29
															}, this)]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 1686,
															columnNumber: 27
														}, this),
														/* @__PURE__ */ jsxDEV("div", {
															className: "p-3 rounded-xl bg-[#FAFAF9] border border-slate-200",
															children: [/* @__PURE__ */ jsxDEV("span", {
																className: "block text-slate-500",
																children: "Availability"
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 1693,
																columnNumber: 29
															}, this), /* @__PURE__ */ jsxDEV("span", {
																className: workerProfile.isAvailable ? "text-teal-700 font-semibold block mt-0.5" : "text-slate-600 font-semibold block mt-0.5",
																children: workerProfile.isAvailable ? "Online" : "Offline"
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 1694,
																columnNumber: 29
															}, this)]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 1692,
															columnNumber: 27
														}, this)
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1675,
													columnNumber: 25
												}, this),
												/* @__PURE__ */ jsxDEV("button", {
													type: "button",
													onClick: () => setTab("worker"),
													className: "w-full py-2.5 px-4 rounded-xl bg-[#FAFAF9] border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800",
													children: "Manage Worker Profile & Open Jobs"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1705,
													columnNumber: 25
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1654,
											columnNumber: 23
										}, this) : /* @__PURE__ */ jsxDEV("div", {
											className: "space-y-3",
											children: [/* @__PURE__ */ jsxDEV("p", {
												className: "text-xs text-slate-600 leading-relaxed",
												children: "Want to offer plumbing, carpentry, cleaning, ironing, or custom services? Set up your public worker title, service area, and starting price."
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1715,
												columnNumber: 25
											}, this), /* @__PURE__ */ jsxDEV("button", {
												type: "button",
												onClick: () => setTab("worker"),
												className: "w-full py-2.5 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold",
												children: "Create Worker Profile"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1719,
												columnNumber: 25
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1714,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1645,
										columnNumber: 19
									}, this),
									workerProfile && /* @__PURE__ */ jsxDEV("div", {
										className: "bg-white border border-slate-200 rounded-2xl p-6",
										children: /* @__PURE__ */ jsxDEV(Suspense, {
											fallback: /* @__PURE__ */ jsxDEV(PanelLoadingFallback, {}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1732,
												columnNumber: 43
											}, this),
											children: /* @__PURE__ */ jsxDEV(WorkerReviewsPanel, {
												workerId: workerProfile.uid,
												reviews,
												compact: true
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1733,
												columnNumber: 25
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1732,
											columnNumber: 23
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1731,
										columnNumber: 21
									}, this),
									(workerProfile || userAccount?.accountType !== "customer") && /* @__PURE__ */ jsxDEV(Suspense, {
										fallback: null,
										children: /* @__PURE__ */ jsxDEV(WorkerVerificationPanel, { compact: true }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1740,
											columnNumber: 23
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1739,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ jsxDEV(Suspense, {
										fallback: null,
										children: /* @__PURE__ */ jsxDEV(CnicKycPanel, {}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1745,
											columnNumber: 21
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1744,
										columnNumber: 19
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1644,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1455,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1383,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 504,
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
									lineNumber: 1768,
									columnNumber: 35
								}, this),
								children: /* @__PURE__ */ jsxDEV(JobCompletionSuccessAnimation, { size: "lg" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1769,
									columnNumber: 17
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1768,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1767,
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
									lineNumber: 1774,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("h2", {
									id: "job-completion-celebration-title",
									className: "text-xl font-bold text-slate-900 text-balance",
									children: completedJobCelebration.job.title
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1779,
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
									lineNumber: 1785,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1773,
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
									lineNumber: 1795,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("span", {
									className: "font-semibold text-slate-900",
									children: completedJobCelebration.paid ? PAYMENT_METHOD_LABELS[completedJobCelebration.paymentMethod] || "Cash in Hand" : "Awaiting Payment Confirmation"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1798,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1794,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("span", {
								className: "text-lg font-extrabold font-mono-tabular text-teal-800",
								children: formatCurrencyRs(completedJobCelebration.job.agreedPrice > 0 ? completedJobCelebration.job.agreedPrice : completedJobCelebration.job.offeredPrice)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1804,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1793,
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
									lineNumber: 1818,
									columnNumber: 21
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1817,
								columnNumber: 19
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1816,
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
								lineNumber: 1830,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => setCompletedJobCelebration(null),
								className: "px-5 py-2.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors",
								children: "Done"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1841,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1829,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 1763,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1755,
				columnNumber: 9
			}, this),
			celebrationReceiptJob && /* @__PURE__ */ jsxDEV(Suspense, {
				fallback: null,
				children: /* @__PURE__ */ jsxDEV(JobReceiptModal, {
					job: celebrationReceiptJob,
					onClose: () => setCelebrationReceiptJob(null)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1855,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1854,
				columnNumber: 9
			}, this),
			profileSafetyOpen && /* @__PURE__ */ jsxDEV(Suspense, {
				fallback: null,
				children: /* @__PURE__ */ jsxDEV(SafetyShieldModal, {
					open: true,
					onClose: () => setProfileSafetyOpen(false)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1864,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1863,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 503,
		columnNumber: 5
	}, this);
}
export { MarketplacePage };
