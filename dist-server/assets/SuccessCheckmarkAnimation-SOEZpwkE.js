import { t as createLucideIcon } from "./createLucideIcon-EzTpDrp8.js";
import { f as ChevronUp, g as Bell, h as CalendarClock, i as JobReviewForm, l as Wallet, m as Camera, n as PhotoGalleryStrip, p as Check, t as AcceptedJobChatPanel, u as Receipt } from "./AcceptedJobChatPanel-DcBta3v5.js";
import { t as CircleX } from "./circle-x-C-4x5nMe.js";
import { r as Flag } from "./VerifiedWorkerBadge-DcvVv_eQ.js";
import { t as LoaderCircle } from "./loader-circle-l0t0Pchd.js";
import { t as Lock } from "./lock-DESDQBHZ.js";
import { t as ShieldAlert } from "./shield-alert-CsaLtTpr.js";
import { At as getCancellationReasonLabel, En as sortJobOffers, F as canAcceptOffer, I as canChatOnAcceptedJob, It as getJobReadinessInfo, Jt as isTaskActive, K as computeOfferRemainingSeconds, L as canRateCompletedJob, Lt as getJobServiceDisplayName, Ut as getStatusStepIndex, Xn as SERVICE_BY_ID, _t as formatCurrencyRs, an as normalizePhotoVerificationResult, b as adjustOfferPrice, bt as formatNeighborhoodLabel, f as PAYMENT_METHOD_LABELS, gt as formatCountdownMmSs, n as BOOST_PRICE_INCREMENTS, pt as filterTasksByKeyword, vt as formatJobScheduleSummary, z as compareOfferToTarget } from "./kaamLogic-CZR4QLYr.js";
import { i as useAuth } from "./AuthContext-Dvs2Bg5l.js";
import { C as Search, F as CircleQuestionMark, I as CircleCheck, L as CircleAlert, O as MapPin, P as Clock, R as ChevronDown, V as BellRing, d as useLanguage, m as Wrench, p as X, v as Star, x as ShieldCheck, y as Sparkles } from "../entry-server.js";
import { acceptWorkerOffer, boostOpenJobOfferPrice, completeJobWithPayment, confirmJobPaid, declineWorkerOffer, ensureJobArrivalPin, saveJobPhotoVerification, saveJobPrivateContact, subscribeJobArrivalPin, updateOpenJobOfferPrice } from "./firestoreService-Bi8PbcV-.js";
import { t as parseApiJsonResponse } from "./apiClient-BQAFSXmA.js";
import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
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
var Navigation = createLucideIcon("navigation", [["polygon", {
	points: "3 11 22 2 13 21 11 13 3 11",
	key: "1ltx0t"
}]]);
// src/components/JobStatusTracker.tsx
var _jsxFileName$3 = "/app/applet/src/components/JobStatusTracker.tsx";
function JobStatusTracker({ status }) {
	const { t } = useLanguage();
	if (status === "cancelled") return /* @__PURE__ */ jsxDEV("div", {
		"aria-label": "Job status: Cancelled",
		className: "flex items-center gap-2 px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-800",
		children: [/* @__PURE__ */ jsxDEV(CircleX, { className: "w-4 h-4 shrink-0" }, void 0, false, {
			fileName: _jsxFileName$3,
			lineNumber: 19,
			columnNumber: 9
		}, this), /* @__PURE__ */ jsxDEV("span", { children: t.statusCancelled }, void 0, false, {
			fileName: _jsxFileName$3,
			lineNumber: 20,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$3,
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
							fileName: _jsxFileName$3,
							lineNumber: 45,
							columnNumber: 17
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: `relative z-10 w-7 h-7 rounded-full flex items-center justify-center border text-xs font-bold transition-colors ${isCompleted ? "bg-teal-700 border-teal-700 text-white" : isCurrent ? "bg-amber-50 border-amber-500 text-amber-800 ring-2 ring-amber-200" : "bg-[#FAFAF9] border-slate-300 text-slate-400"}`,
							children: /* @__PURE__ */ jsxDEV(Icon, { className: "w-3.5 h-3.5" }, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 62,
								columnNumber: 17
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 53,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ jsxDEV("span", {
							className: `text-[11px] leading-tight font-semibold ${isCompleted ? "text-teal-800" : isCurrent ? "text-amber-800" : "text-slate-400"}`,
							children: step.label
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 65,
							columnNumber: 15
						}, this)
					]
				}, step.key, true, {
					fileName: _jsxFileName$3,
					lineNumber: 42,
					columnNumber: 13
				}, this);
			})
		}, void 0, false, {
			fileName: _jsxFileName$3,
			lineNumber: 35,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$3,
		lineNumber: 34,
		columnNumber: 5
	}, this);
}
// src/components/PhotoVerificationCard.tsx
var _jsxFileName$2 = "/app/applet/src/components/PhotoVerificationCard.tsx";
function PhotoVerificationCard({ job, afterPhotos, emailVerified = true }) {
	const [verifying, setVerifying] = useState(false);
	const [error, setError] = useState("");
	const [localResult, setLocalResult] = useState(null);
	const beforePhotos = Array.isArray(job.issuePhotoDataUrls) ? job.issuePhotoDataUrls.filter((u) => typeof u === "string" && u.startsWith("data:image/")) : [];
	const rawAfter = afterPhotos && afterPhotos.length > 0 ? afterPhotos : job.completionPhotoDataUrls || [];
	const effectiveAfterPhotos = Array.isArray(rawAfter) ? rawAfter.filter((u) => typeof u === "string" && u.startsWith("data:image/")) : [];
	const activeVerdict = localResult?.verdict || job.photoVerificationVerdict;
	const activeSummary = localResult?.summary || job.photoVerificationSummary;
	const hasBothPhotoSets = beforePhotos.length > 0 && effectiveAfterPhotos.length > 0;
	const handleVerifyPhotos = async () => {
		if (!hasBothPhotoSets || verifying) return;
		if (!emailVerified) {
			setError("Verify your email first to run and save AI photo verification.");
			return;
		}
		setError("");
		setVerifying(true);
		try {
			const response = await fetch("/api/kaam-ai/verify-work", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					jobId: job.id,
					title: job.title,
					serviceType: job.serviceType,
					description: job.description || "",
					scopeItems: job.scopeItems || [],
					beforePhotos: beforePhotos.slice(0, 2),
					afterPhotos: effectiveAfterPhotos.slice(0, 2)
				})
			});
			const parsed = await parseApiJsonResponse(response, "Kaam AI Photo Verification");
			if (!parsed.ok || !parsed.data) throw new Error(parsed.errorMessage || "Could not verify Before & After photos right now.");
			const json = parsed.data;
			const normalized = normalizePhotoVerificationResult(json.verdict, json.summary);
			setLocalResult(normalized);
			await saveJobPhotoVerification({
				jobId: job.id,
				verdict: normalized.verdict,
				summary: normalized.summary
			});
		} catch (err) {
			setError(err instanceof Error ? err.message : "Unable to run Kaam AI Before & After photo verification.");
		} finally {
			setVerifying(false);
		}
	};
	const verdictStyle = activeVerdict === "looks_completed" ? {
		box: "bg-teal-50/80 border-teal-200 text-teal-950",
		label: "Looks Completed",
		icon: /* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-4 h-4 text-teal-700 shrink-0 mt-0.5" }, void 0, false, {
			fileName: _jsxFileName$2,
			lineNumber: 97,
			columnNumber: 17
		}, this)
	} : activeVerdict === "doesnt_match" ? {
		box: "bg-rose-50/80 border-rose-200 text-rose-950",
		label: "Does Not Match Task",
		icon: /* @__PURE__ */ jsxDEV(CircleAlert, { className: "w-4 h-4 text-rose-700 shrink-0 mt-0.5" }, void 0, false, {
			fileName: _jsxFileName$2,
			lineNumber: 103,
			columnNumber: 19
		}, this)
	} : {
		box: "bg-amber-50/80 border-amber-200 text-amber-950",
		label: "Unclear · Needs Closer Photo",
		icon: /* @__PURE__ */ jsxDEV(CircleQuestionMark, { className: "w-4 h-4 text-amber-700 shrink-0 mt-0.5" }, void 0, false, {
			fileName: _jsxFileName$2,
			lineNumber: 108,
			columnNumber: 19
		}, this)
	};
	return /* @__PURE__ */ jsxDEV("div", {
		"data-testid": `photo-verification-card-${job.id}`,
		className: "p-3.5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-2.5",
		children: [
			/* @__PURE__ */ jsxDEV("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "flex items-center gap-2 text-xs font-bold text-slate-900",
					children: [/* @__PURE__ */ jsxDEV(Camera, { className: "w-4 h-4 text-teal-700 shrink-0" }, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 118,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("span", { children: "Before & After Photo Verification (Kaam AI)" }, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 119,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 117,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("span", {
					className: "text-[11px] font-mono-tabular text-slate-600",
					children: [
						"Before: ",
						beforePhotos.length,
						" · After: ",
						effectiveAfterPhotos.length
					]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 121,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$2,
				lineNumber: 116,
				columnNumber: 7
			}, this),
			activeVerdict && /* @__PURE__ */ jsxDEV("div", {
				"data-testid": `photo-verification-result-${job.id}`,
				className: `p-3 rounded-lg border text-xs flex items-start gap-2 ${verdictStyle.box}`,
				children: [verdictStyle.icon, /* @__PURE__ */ jsxDEV("div", {
					className: "space-y-0.5",
					children: [/* @__PURE__ */ jsxDEV("span", {
						className: "block font-bold",
						children: verdictStyle.label
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 133,
						columnNumber: 13
					}, this), activeSummary && /* @__PURE__ */ jsxDEV("p", {
						className: "leading-relaxed",
						children: activeSummary
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 134,
						columnNumber: 31
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 132,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$2,
				lineNumber: 127,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ jsxDEV("p", {
					className: "text-[11px] text-slate-600",
					children: hasBothPhotoSets ? "Compare starting Before photo against After completion photo using Kaam AI." : "Requires at least 1 Before issue photo and 1 After completion photo to verify."
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 140,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("button", {
					type: "button",
					"data-testid": `verify-photos-btn-${job.id}`,
					disabled: !hasBothPhotoSets || verifying,
					onClick: () => void handleVerifyPhotos(),
					className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 disabled:opacity-50 transition-colors",
					children: verifying ? /* @__PURE__ */ jsxDEV(Fragment, { children: [/* @__PURE__ */ jsxDEV(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 155,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("span", { children: "Verifying Photos..." }, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 156,
						columnNumber: 15
					}, this)] }, void 0, true, {
						fileName: _jsxFileName$2,
						lineNumber: 154,
						columnNumber: 13
					}, this) : /* @__PURE__ */ jsxDEV(Fragment, { children: [/* @__PURE__ */ jsxDEV(Sparkles, { className: "w-3.5 h-3.5" }, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 160,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("span", { children: activeVerdict ? "Re-Verify Before & After" : "Verify Before & After Photos" }, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 161,
						columnNumber: 15
					}, this)] }, void 0, true, {
						fileName: _jsxFileName$2,
						lineNumber: 159,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 146,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$2,
				lineNumber: 139,
				columnNumber: 7
			}, this),
			error && /* @__PURE__ */ jsxDEV("div", {
				role: "alert",
				className: "p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2",
				children: [/* @__PURE__ */ jsxDEV(CircleAlert, { className: "w-3.5 h-3.5 shrink-0 mt-0.5" }, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 172,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("span", { children: error }, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 173,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$2,
				lineNumber: 168,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$2,
		lineNumber: 112,
		columnNumber: 5
	}, this);
}
// src/components/CustomerOrdersPanel.tsx
var _jsxFileName$1 = "/app/applet/src/components/CustomerOrdersPanel.tsx";
var CancelJobModal = lazy(() => import("./CancelJobModal-Dvgnm_HS.js").then((m) => ({ default: m.CancelJobModal })));
var DisputeReportModal = lazy(() => import("./DisputeReportModal-C0khK6Sz.js").then((m) => ({ default: m.DisputeReportModal })));
var JobReceiptModal = lazy(() => import("./JobReceiptModal-81a5cGG7.js").then((n) => n.n).then((m) => ({ default: m.JobReceiptModal })));
var SafetyShieldModal = lazy(() => import("./SafetyShieldModal-0oEcSyWd.js").then((m) => ({ default: m.SafetyShieldModal })));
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
					fileName: _jsxFileName$1,
					lineNumber: 154,
					columnNumber: 9
				}, this), pendingOffers.length > 1 ? /* @__PURE__ */ jsxDEV("div", {
					className: "inline-flex p-0.5 bg-[#FAFAF9] border border-slate-200 rounded-lg gap-0.5 text-[11px]",
					children: [/* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => setSortBy("price"),
						className: `px-2 py-0.5 rounded-md font-semibold transition-colors ${sortBy === "price" ? "bg-white text-teal-800 border border-slate-200" : "text-slate-600"}`,
						children: "Lowest Price"
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 159,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => setSortBy("eta"),
						className: `px-2 py-0.5 rounded-md font-semibold transition-colors ${sortBy === "eta" ? "bg-white text-teal-800 border border-slate-200" : "text-slate-600"}`,
						children: "Fastest ETA"
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 168,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 158,
					columnNumber: 11
				}, this) : /* @__PURE__ */ jsxDEV("span", {
					className: "text-xs text-slate-500",
					children: "Compare price & arrival time"
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 179,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 153,
				columnNumber: 7
			}, this),
			actionError && /* @__PURE__ */ jsxDEV("p", {
				className: "text-xs text-rose-600",
				children: actionError
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 183,
				columnNumber: 23
			}, this),
			sortedOffers.length === 0 ? /* @__PURE__ */ jsxDEV("p", {
				className: "text-xs text-slate-500 py-2",
				children: "Waiting for nearby workers to review your checklist and send offers..."
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 186,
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
											fileName: _jsxFileName$1,
											lineNumber: 202,
											columnNumber: 21
										}, this),
										/* @__PURE__ */ jsxDEV("span", {
											className: "text-xs text-slate-500",
											children: ["· ", SERVICE_BY_ID[offer.workerTrade]?.nameEn]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 203,
											columnNumber: 21
										}, this),
										/* @__PURE__ */ jsxDEV("span", {
											className: "text-xs text-slate-600 inline-flex items-center gap-1",
											children: [
												/* @__PURE__ */ jsxDEV(Clock, { className: "w-3 h-3 text-slate-400" }, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 207,
													columnNumber: 23
												}, this),
												offer.etaMinutes,
												" min ETA"
											]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 206,
											columnNumber: 21
										}, this),
										remainingSec !== null && /* @__PURE__ */ jsxDEV("span", {
											className: `text-xs font-mono-tabular font-semibold ${isExpired ? "text-rose-700" : remainingSec <= 120 ? "text-amber-700" : "text-slate-600"}`,
											children: ["· ", isExpired ? "Offer expired" : `Valid ${formatCountdownMmSs(remainingSec)}`]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 211,
											columnNumber: 23
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 201,
									columnNumber: 19
								}, this),
								/* @__PURE__ */ jsxDEV("div", {
									className: "flex flex-wrap items-center gap-2 text-xs",
									children: [/* @__PURE__ */ jsxDEV("span", {
										className: "font-mono-tabular font-bold text-base text-slate-900",
										children: formatCurrencyRs(offer.proposedPrice)
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 226,
										columnNumber: 21
									}, this), /* @__PURE__ */ jsxDEV("span", {
										className: cmp.tone === "lower" ? "text-teal-700 font-medium" : cmp.tone === "higher" ? "text-amber-700 font-medium" : "text-slate-600 font-medium",
										children: ["· ", cmp.label]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 229,
										columnNumber: 21
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 225,
									columnNumber: 19
								}, this),
								offer.note && /* @__PURE__ */ jsxDEV("p", {
									className: "text-xs text-slate-600",
									children: offer.note
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 242,
									columnNumber: 34
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 200,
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
								fileName: _jsxFileName$1,
								lineNumber: 246,
								columnNumber: 19
							}, this), /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								disabled: busyId === offer.workerId || isExpired,
								onClick: () => handleAccept(offer),
								className: "px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg disabled:opacity-50",
								children: busyId === offer.workerId ? "Accepting..." : isExpired ? "Expired" : "Accept Offer"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 254,
								columnNumber: 19
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 245,
							columnNumber: 17
						}, this)]
					}, offer.workerId, true, {
						fileName: _jsxFileName$1,
						lineNumber: 196,
						columnNumber: 15
					}, this);
				})
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 190,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 152,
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
				fileName: _jsxFileName$1,
				lineNumber: 332,
				columnNumber: 9
			}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
				className: "font-bold text-teal-950",
				children: status === "in_progress" ? "Arrival PIN Verified · Work Started" : "4-Digit Worker Arrival Verification PIN"
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 334,
				columnNumber: 11
			}, this), /* @__PURE__ */ jsxDEV("p", {
				className: "text-teal-800",
				children: status === "in_progress" ? "The worker entered this PIN upon arrival." : "Share this 4-digit PIN with your worker only when they arrive at your door to start the job."
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 339,
				columnNumber: 11
			}, this)] }, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 333,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$1,
			lineNumber: 331,
			columnNumber: 7
		}, this), /* @__PURE__ */ jsxDEV("span", {
			className: "px-3.5 py-1.5 rounded-lg bg-white border border-teal-300 font-mono-tabular text-lg font-extrabold tracking-[0.25em] text-teal-900",
			children: pinCode
		}, void 0, false, {
			fileName: _jsxFileName$1,
			lineNumber: 346,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 327,
		columnNumber: 5
	}, this);
}
function CustomerOrdersPanel({ jobs, reviews, customerId, emailVerified = true, userAccount, focusedJobId = "", panelTitle, panelSubtitle, emptyMessage, searchQuery, onSearchQueryChange, onMessageWorker, onJobCompleted }) {
	const { language, t } = useLanguage();
	const { fcmRegistration, pushPermission, customerNotifications, unreadCustomerNotificationCount, enablePushAlerts, sendTestCustomerPush, markWorkerAlertRead, markAllCustomerAlertsRead } = useAuth();
	const [pushLoading, setPushLoading] = useState(false);
	const [pushFeedback, setPushFeedback] = useState("");
	const [updatingJobId, setUpdatingJobId] = useState(null);
	const [filterTab, setFilterTab] = useState("all");
	const [localSearchQuery, setLocalSearchQuery] = useState("");
	const [highlightedJobId, setHighlightedJobId] = useState(focusedJobId);
	const [expandedJobIds, setExpandedJobIds] = useState({});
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
		if (focusedJobId) {
			setHighlightedJobId(focusedJobId);
			setExpandedJobIds((prev) => ({
				...prev,
				[focusedJobId]: true
			}));
		}
	}, [focusedJobId]);
	useEffect(() => {
		if (!highlightedJobId) return;
		if (!jobs.find((j) => j.id === highlightedJobId)) return;
		setExpandedJobIds((prev) => prev[highlightedJobId] ? prev : {
			...prev,
			[highlightedJobId]: true
		});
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
					children: panelTitle || "Your Posted Jobs & Live Status"
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 544,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("p", {
					className: "text-xs text-slate-500 mt-0.5",
					children: panelSubtitle || "Track real-time progress from Pending to Completed, search requirements, and message workers."
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 547,
					columnNumber: 11
				}, this)] }, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 543,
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
						fileName: _jsxFileName$1,
						lineNumber: 564,
						columnNumber: 15
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 554,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 542,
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
										fileName: _jsxFileName$1,
										lineNumber: 586,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("h3", {
										className: "text-xs sm:text-sm font-bold text-slate-900",
										children: "Real-Time Task Push Notifications (FCM)"
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 587,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("span", {
										className: `px-2 py-0.5 rounded-md text-[11px] font-semibold border ${fcmRegistration?.pushEnabled && pushPermission === "granted" ? "bg-teal-50 border-teal-200 text-teal-800" : "bg-white border-slate-200 text-slate-600"}`,
										children: fcmRegistration?.pushEnabled && pushPermission === "granted" ? fcmRegistration.token ? "FCM Token Active" : "Live SW Push Active" : pushPermission === "denied" ? "Blocked in Browser" : "Off"
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 590,
										columnNumber: 15
									}, this),
									unreadCustomerNotificationCount > 0 && /* @__PURE__ */ jsxDEV("span", {
										className: "px-2 py-0.5 rounded-full bg-amber-600 text-white text-[10px] font-bold font-mono-tabular",
										children: [unreadCustomerNotificationCount, " unread"]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 606,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 585,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-600",
								children: "Receive instant push alerts when a worker accepts your task, sends a price offer, starts work, or messages you in Inbox."
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 611,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 584,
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
									fileName: _jsxFileName$1,
									lineNumber: 632,
									columnNumber: 15
								}, this), pushLoading ? "Enabling..." : fcmRegistration?.pushEnabled && pushPermission === "granted" ? "Refresh Push Token" : "Enable Task Push Alerts"]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 618,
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
								fileName: _jsxFileName$1,
								lineNumber: 639,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 617,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 583,
						columnNumber: 9
					}, this),
					pushFeedback && /* @__PURE__ */ jsxDEV("p", {
						className: "text-xs text-teal-900 bg-teal-50 border border-teal-200 rounded-lg px-3 py-1.5",
						children: pushFeedback
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 659,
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
								fileName: _jsxFileName$1,
								lineNumber: 667,
								columnNumber: 15
							}, this), unreadCustomerNotificationCount > 0 && /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => void markAllCustomerAlertsRead(),
								className: "text-[11px] font-semibold text-teal-800 hover:underline",
								children: "Mark all read"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 671,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 666,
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
										fileName: _jsxFileName$1,
										lineNumber: 691,
										columnNumber: 21
									}, this), /* @__PURE__ */ jsxDEV("p", {
										className: "text-[11px] text-slate-600 line-clamp-2",
										children: alert.body
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 692,
										columnNumber: 21
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 690,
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
										fileName: _jsxFileName$1,
										lineNumber: 696,
										columnNumber: 23
									}, this), !alert.read && /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => void markWorkerAlertRead(alert.id),
										className: "text-[11px] font-semibold text-teal-800 hover:underline shrink-0",
										children: "Mark read"
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 708,
										columnNumber: 23
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 694,
									columnNumber: 19
								}, this)]
							}, alert.id, true, {
								fileName: _jsxFileName$1,
								lineNumber: 682,
								columnNumber: 17
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 680,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 665,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 582,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "relative flex items-center",
					children: [
						/* @__PURE__ */ jsxDEV(Search, { className: "w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" }, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 727,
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
							fileName: _jsxFileName$1,
							lineNumber: 728,
							columnNumber: 11
						}, this),
						effectiveQuery.trim() && /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => setEffectiveQuery(""),
							className: "absolute right-2.5 inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 rounded-lg",
							children: [/* @__PURE__ */ jsxDEV(X, { className: "w-3 h-3" }, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 743,
								columnNumber: 15
							}, this), "Clear"]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 738,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 726,
					columnNumber: 9
				}, this), (effectiveQuery.trim() || filterTab === "active") && jobs.length > 0 && /* @__PURE__ */ jsxDEV("p", {
					className: "text-xs text-slate-500",
					children: [
						"Showing ",
						/* @__PURE__ */ jsxDEV("span", {
							className: "font-semibold text-slate-800",
							children: filteredJobs.length
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 750,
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
					fileName: _jsxFileName$1,
					lineNumber: 749,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 725,
				columnNumber: 7
			}, this),
			filteredJobs.length === 0 ? /* @__PURE__ */ jsxDEV("div", {
				className: "py-4 space-y-2",
				children: [/* @__PURE__ */ jsxDEV("p", {
					className: "text-sm text-slate-600",
					children: jobs.length === 0 ? emptyMessage || "You have not posted any work requests yet. Use the form on the left to post your first job." : effectiveQuery.trim() ? `No tasks match "${effectiveQuery.trim()}" in the selected filter.` : "No requests in this status filter yet."
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 759,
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
					fileName: _jsxFileName$1,
					lineNumber: 768,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 758,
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
					const isExpanded = Boolean(expandedJobIds[job.id]);
					return /* @__PURE__ */ jsxDEV("article", {
						id: `job-${job.id}`,
						"data-highlighted": isHighlighted ? "true" : void 0,
						className: `border rounded-xl p-5 space-y-3 transition-colors ${isHighlighted ? "border-teal-600 ring-2 ring-teal-500/25 bg-teal-50/20" : "border-slate-200 bg-white"}`,
						children: [
							isHighlighted && /* @__PURE__ */ jsxDEV("div", {
								className: "text-[11px] font-bold text-teal-800 flex items-center justify-between gap-2 pb-1 border-b border-teal-200/70",
								children: [/* @__PURE__ */ jsxDEV("span", { children: "Opened from notification" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 810,
									columnNumber: 21
								}, this), /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => setHighlightedJobId(""),
									className: "text-slate-500 hover:text-slate-900 font-semibold",
									children: "Clear highlight"
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 811,
									columnNumber: 21
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 809,
								columnNumber: 19
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-wrap items-start justify-between gap-3",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "space-y-1 min-w-0",
									children: [/* @__PURE__ */ jsxDEV("h3", {
										className: "text-base font-bold text-slate-900",
										children: job.title
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 822,
										columnNumber: 21
									}, this), /* @__PURE__ */ jsxDEV("div", {
										className: "text-xs text-slate-600 flex flex-wrap items-center gap-1.5",
										children: [
											/* @__PURE__ */ jsxDEV("span", {
												className: "inline-flex items-center gap-1 font-semibold text-teal-800",
												children: [/* @__PURE__ */ jsxDEV(MapPin, { className: "w-3.5 h-3.5 text-teal-700 shrink-0" }, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 825,
													columnNumber: 25
												}, this), formatNeighborhoodLabel(job)]
											}, void 0, true, {
												fileName: _jsxFileName$1,
												lineNumber: 824,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("span", {
												"aria-hidden": "true",
												children: "·"
											}, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 828,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("span", {
												className: "font-semibold text-slate-700",
												children: getJobServiceDisplayName(job)
											}, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 829,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("span", {
												"aria-hidden": "true",
												children: "·"
											}, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 832,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("span", { children: statusLabel[job.status] }, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 833,
												columnNumber: 23
											}, this),
											job.assignedWorkerName && /* @__PURE__ */ jsxDEV(Fragment, { children: [/* @__PURE__ */ jsxDEV("span", {
												"aria-hidden": "true",
												children: "·"
											}, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 836,
												columnNumber: 27
											}, this), /* @__PURE__ */ jsxDEV("span", { children: ["Worker: ", job.assignedWorkerName] }, void 0, true, {
												fileName: _jsxFileName$1,
												lineNumber: 837,
												columnNumber: 27
											}, this)] }, void 0, true, {
												fileName: _jsxFileName$1,
												lineNumber: 835,
												columnNumber: 25
											}, this),
											job.status === "completed" && /* @__PURE__ */ jsxDEV(Fragment, { children: [/* @__PURE__ */ jsxDEV("span", {
												"aria-hidden": "true",
												children: "·"
											}, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 842,
												columnNumber: 27
											}, this), /* @__PURE__ */ jsxDEV("span", {
												className: isPaid ? "font-semibold text-teal-700" : "font-semibold text-amber-700",
												children: isPaid ? "Paid" : "Unpaid"
											}, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 843,
												columnNumber: 27
											}, this)] }, void 0, true, {
												fileName: _jsxFileName$1,
												lineNumber: 841,
												columnNumber: 25
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 823,
										columnNumber: 21
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 821,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("div", {
									className: "flex items-center gap-3 shrink-0",
									children: [/* @__PURE__ */ jsxDEV("div", {
										className: "text-right",
										children: [/* @__PURE__ */ jsxDEV("div", {
											className: "text-[11px] text-slate-500",
											children: job.agreedPrice > 0 ? "Agreed Price" : "Your Offer"
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 859,
											columnNumber: 23
										}, this), /* @__PURE__ */ jsxDEV("div", {
											className: "text-base font-bold font-mono-tabular text-slate-900",
											children: formatCurrencyRs(job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice)
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 862,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 858,
										columnNumber: 21
									}, this), /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										"aria-expanded": isExpanded,
										"data-testid": `customer-job-toggle-${job.id}`,
										onClick: () => setExpandedJobIds((prev) => ({
											...prev,
											[job.id]: !prev[job.id]
										})),
										className: "inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FAFAF9] border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800 whitespace-nowrap",
										children: [/* @__PURE__ */ jsxDEV("span", { children: isExpanded ? "Hide Details" : "View Details" }, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 875,
											columnNumber: 23
										}, this), isExpanded ? /* @__PURE__ */ jsxDEV(ChevronUp, { className: "w-3.5 h-3.5" }, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 877,
											columnNumber: 25
										}, this) : /* @__PURE__ */ jsxDEV(ChevronDown, { className: "w-3.5 h-3.5" }, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 879,
											columnNumber: 25
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 866,
										columnNumber: 21
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 857,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 820,
								columnNumber: 17
							}, this),
							isExpanded && /* @__PURE__ */ jsxDEV("div", {
								className: "pt-3 border-t border-slate-100 space-y-3",
								children: [
									/* @__PURE__ */ jsxDEV(JobStatusTracker, { status: job.status }, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 888,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ jsxDEV("div", {
										className: "text-xs text-slate-600",
										children: ["Tasks: ", job.scopeItems.join(" · ")]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 890,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-slate-600 inline-flex items-center gap-1.5",
										children: [/* @__PURE__ */ jsxDEV(CalendarClock, { className: "w-3.5 h-3.5 text-teal-700 shrink-0" }, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 895,
											columnNumber: 19
										}, this), /* @__PURE__ */ jsxDEV("span", { children: formatJobScheduleSummary(job) }, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 896,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 894,
										columnNumber: 17
									}, this),
									(() => {
										const readiness = getJobReadinessInfo(job);
										return /* @__PURE__ */ jsxDEV("div", {
											className: `px-3 py-2 rounded-lg border text-xs flex items-start gap-2 ${readiness.isVerified ? "bg-teal-50/60 border-teal-200 text-teal-900" : "bg-[#FAFAF9] border-slate-200 text-slate-600"}`,
											children: [/* @__PURE__ */ jsxDEV(ShieldCheck, { className: `w-3.5 h-3.5 shrink-0 mt-0.5 ${readiness.isVerified ? "text-teal-700" : "text-slate-400"}` }, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 909,
												columnNumber: 23
											}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("span", {
												className: "font-semibold",
												children: readiness.statusLabel
											}, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 915,
												columnNumber: 25
											}, this), readiness.note ? /* @__PURE__ */ jsxDEV("span", { children: [" · ", readiness.note] }, void 0, true, {
												fileName: _jsxFileName$1,
												lineNumber: 916,
												columnNumber: 43
											}, this) : null] }, void 0, true, {
												fileName: _jsxFileName$1,
												lineNumber: 914,
												columnNumber: 23
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 902,
											columnNumber: 21
										}, this);
									})(),
									job.description && /* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-slate-600 bg-[#FAFAF9] p-3 rounded-lg border border-slate-200",
										children: job.description
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 923,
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
											fileName: _jsxFileName$1,
											lineNumber: 930,
											columnNumber: 21
										}, this), /* @__PURE__ */ jsxDEV("audio", {
											controls: true,
											src: job.voiceNoteDataUrl,
											className: "h-8 w-full max-w-sm"
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 934,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 929,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ jsxDEV(PhotoGalleryStrip, {
										photos: job.issuePhotoDataUrls,
										label: "Issue Photos"
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 938,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ jsxDEV(PhotoGalleryStrip, {
										photos: job.completionPhotoDataUrls,
										label: "Completion Photos"
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 939,
										columnNumber: 17
									}, this),
									(job.status === "in_progress" || job.status === "completed") && /* @__PURE__ */ jsxDEV(PhotoVerificationCard, {
										job,
										emailVerified
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 942,
										columnNumber: 19
									}, this),
									canShareInboxContact && /* @__PURE__ */ jsxDEV("div", {
										className: "p-3 rounded-xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-2 text-xs",
										children: [/* @__PURE__ */ jsxDEV("span", {
											className: "text-amber-900 inline-flex items-center gap-1.5",
											children: [
												/* @__PURE__ */ jsxDEV(Lock, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 948,
													columnNumber: 23
												}, this),
												"Started from Inbox offer — share your saved street address & phone with",
												" ",
												job.assignedWorkerName,
												"?"
											]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 947,
											columnNumber: 21
										}, this), /* @__PURE__ */ jsxDEV("button", {
											type: "button",
											disabled: updatingJobId === job.id,
											onClick: () => handleShareProfileContact(job),
											className: "px-3 py-1 rounded-lg bg-amber-700 hover:bg-amber-800 text-white font-semibold",
											children: "Share Street Address & Phone"
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 952,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 946,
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
													fileName: _jsxFileName$1,
													lineNumber: 966,
													columnNumber: 23
												}, this),
												/* @__PURE__ */ jsxDEV("button", {
													type: "button",
													disabled: updatingJobId === job.id,
													onClick: () => handlePriceAdjust(job, -200),
													className: "px-2 py-1 text-xs font-semibold font-mono-tabular border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50",
													children: "-200"
												}, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 967,
													columnNumber: 23
												}, this),
												BOOST_PRICE_INCREMENTS.map((delta) => /* @__PURE__ */ jsxDEV("button", {
													type: "button",
													disabled: updatingJobId === job.id,
													onClick: () => handleBoostPrice(job, delta),
													className: "px-2.5 py-1 text-xs font-semibold font-mono-tabular border border-teal-300 bg-teal-50/70 text-teal-900 rounded-lg hover:bg-teal-100 disabled:opacity-50",
													children: ["+Rs. ", delta]
												}, delta, true, {
													fileName: _jsxFileName$1,
													lineNumber: 976,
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
													fileName: _jsxFileName$1,
													lineNumber: 987,
													columnNumber: 25
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 965,
											columnNumber: 21
										}, this), /* @__PURE__ */ jsxDEV("button", {
											type: "button",
											disabled: updatingJobId === job.id,
											onClick: () => setCancelModalJob(job),
											className: "inline-flex items-center gap-1 text-xs font-semibold text-rose-700 hover:underline",
											children: [/* @__PURE__ */ jsxDEV(CircleX, { className: "w-3.5 h-3.5" }, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 999,
												columnNumber: 23
											}, this), "Cancel Request"]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 993,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 964,
										columnNumber: 19
									}, this),
									job.status === "open" && /* @__PURE__ */ jsxDEV(JobOffersFeed, { job }, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 1005,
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
											fileName: _jsxFileName$1,
											lineNumber: 1009,
											columnNumber: 21
										}, this), job.cancellationNote && /* @__PURE__ */ jsxDEV("p", {
											className: "text-rose-800",
											children: job.cancellationNote
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 1016,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 1008,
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
											fileName: _jsxFileName$1,
											lineNumber: 1023,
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
														fileName: _jsxFileName$1,
														lineNumber: 1038,
														columnNumber: 25
													}, this)
												]
											}, void 0, true, {
												fileName: _jsxFileName$1,
												lineNumber: 1036,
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
															fileName: _jsxFileName$1,
															lineNumber: 1053,
															columnNumber: 29
														}, this))
													}, void 0, false, {
														fileName: _jsxFileName$1,
														lineNumber: 1041,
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
														fileName: _jsxFileName$1,
														lineNumber: 1059,
														columnNumber: 27
													}, this),
													/* @__PURE__ */ jsxDEV("button", {
														type: "button",
														onClick: () => setSafetyJob(job),
														className: "inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-rose-800 bg-rose-50 border border-rose-200 hover:bg-rose-100 rounded-lg",
														children: [/* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-3.5 h-3.5" }, void 0, false, {
															fileName: _jsxFileName$1,
															lineNumber: 1079,
															columnNumber: 27
														}, this), "Safety Shield"]
													}, void 0, true, {
														fileName: _jsxFileName$1,
														lineNumber: 1074,
														columnNumber: 25
													}, this),
													job.status === "accepted" && /* @__PURE__ */ jsxDEV("button", {
														type: "button",
														disabled: updatingJobId === job.id,
														onClick: () => setCancelModalJob(job),
														className: "text-xs font-semibold text-rose-700 hover:underline px-1",
														children: "Cancel"
													}, void 0, false, {
														fileName: _jsxFileName$1,
														lineNumber: 1083,
														columnNumber: 27
													}, this),
													/* @__PURE__ */ jsxDEV("button", {
														type: "button",
														disabled: updatingJobId === job.id,
														onClick: () => handleCompleteAndPaid(job),
														className: "inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg",
														children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-3.5 h-3.5" }, void 0, false, {
															fileName: _jsxFileName$1,
															lineNumber: 1098,
															columnNumber: 27
														}, this), "Complete & Confirm Paid"]
													}, void 0, true, {
														fileName: _jsxFileName$1,
														lineNumber: 1092,
														columnNumber: 25
													}, this)
												]
											}, void 0, true, {
												fileName: _jsxFileName$1,
												lineNumber: 1040,
												columnNumber: 23
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 1035,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 1022,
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
										fileName: _jsxFileName$1,
										lineNumber: 1107,
										columnNumber: 19
									}, this),
									job.status === "completed" && !isPaid && /* @__PURE__ */ jsxDEV("div", {
										className: "mt-3 pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3",
										children: [/* @__PURE__ */ jsxDEV("span", {
											className: "text-xs text-amber-700 font-medium",
											children: "Work completed — confirm once you have paid the worker"
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 1125,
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
														fileName: _jsxFileName$1,
														lineNumber: 1141,
														columnNumber: 27
													}, this))
												}, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 1129,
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
													fileName: _jsxFileName$1,
													lineNumber: 1147,
													columnNumber: 25
												}, this),
												/* @__PURE__ */ jsxDEV("button", {
													type: "button",
													disabled: updatingJobId === job.id,
													onClick: () => handleConfirmPaid(job),
													className: "inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg",
													children: [/* @__PURE__ */ jsxDEV(Wallet, { className: "w-3.5 h-3.5" }, void 0, false, {
														fileName: _jsxFileName$1,
														lineNumber: 1168,
														columnNumber: 25
													}, this), "Confirm Paid"]
												}, void 0, true, {
													fileName: _jsxFileName$1,
													lineNumber: 1162,
													columnNumber: 23
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 1128,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 1124,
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
										fileName: _jsxFileName$1,
										lineNumber: 1176,
										columnNumber: 19
									}, this),
									canRate && /* @__PURE__ */ jsxDEV("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ jsxDEV("div", {
											className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-[11px] font-bold text-amber-900",
											children: [/* @__PURE__ */ jsxDEV(Star, { className: "w-3.5 h-3.5 fill-amber-500 text-amber-500 shrink-0" }, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 1185,
												columnNumber: 23
											}, this), /* @__PURE__ */ jsxDEV("span", { children: [
												"Completed · Rate ",
												job.assignedWorkerName || "Worker",
												" (1–5★)"
											] }, void 0, true, {
												fileName: _jsxFileName$1,
												lineNumber: 1186,
												columnNumber: 23
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 1184,
											columnNumber: 21
										}, this), /* @__PURE__ */ jsxDEV(JobReviewForm, { job }, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 1188,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 1183,
										columnNumber: 19
									}, this),
									job.status === "completed" && existingReview && /* @__PURE__ */ jsxDEV("div", {
										className: "mt-3 pt-3 border-t border-slate-200 text-xs text-slate-700 space-y-1",
										children: [/* @__PURE__ */ jsxDEV("div", {
											className: "flex items-start gap-2",
											children: [/* @__PURE__ */ jsxDEV(Star, { className: "w-3.5 h-3.5 fill-amber-500 text-amber-500 shrink-0 mt-0.5" }, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 1195,
												columnNumber: 23
											}, this), /* @__PURE__ */ jsxDEV("span", { children: [
												"Work Quality: ",
												/* @__PURE__ */ jsxDEV("strong", { children: [existingReview.rating, "/5"] }, void 0, true, {
													fileName: _jsxFileName$1,
													lineNumber: 1197,
													columnNumber: 39
												}, this),
												existingReview.comment ? ` — "${existingReview.comment}"` : ""
											] }, void 0, true, {
												fileName: _jsxFileName$1,
												lineNumber: 1196,
												columnNumber: 23
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 1194,
											columnNumber: 21
										}, this), (typeof existingReview.behaviorRating === "number" || existingReview.behaviorComment) && /* @__PURE__ */ jsxDEV("div", {
											className: "pl-5 text-teal-800",
											children: [
												"Behavior & Courtesy:",
												" ",
												/* @__PURE__ */ jsxDEV("strong", { children: typeof existingReview.behaviorRating === "number" ? `${existingReview.behaviorRating}/5` : "Noted" }, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 1205,
													columnNumber: 25
												}, this),
												existingReview.behaviorComment ? ` — "${existingReview.behaviorComment}"` : ""
											]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 1203,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 1193,
										columnNumber: 19
									}, this),
									(job.assignedWorkerId || job.status === "completed") && /* @__PURE__ */ jsxDEV("div", {
										className: "pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3",
										children: [job.status === "completed" ? /* @__PURE__ */ jsxDEV("button", {
											type: "button",
											onClick: () => setReceiptJob(job),
											className: "inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 hover:underline",
											children: [/* @__PURE__ */ jsxDEV(Receipt, { className: "w-3.5 h-3.5" }, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 1226,
												columnNumber: 25
											}, this), "View / Download Receipt"]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 1221,
											columnNumber: 23
										}, this) : /* @__PURE__ */ jsxDEV("span", {}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 1230,
											columnNumber: 23
										}, this), job.assignedWorkerId && /* @__PURE__ */ jsxDEV("button", {
											type: "button",
											onClick: () => setDisputeJob(job),
											className: "inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-rose-700",
											children: [/* @__PURE__ */ jsxDEV(Flag, { className: "w-3.5 h-3.5" }, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 1238,
												columnNumber: 25
											}, this), "Report Dispute"]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 1233,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 1219,
										columnNumber: 19
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 886,
								columnNumber: 19
							}, this)
						]
					}, job.id, true, {
						fileName: _jsxFileName$1,
						lineNumber: 798,
						columnNumber: 15
					}, this);
				})
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 781,
				columnNumber: 9
			}, this),
			receiptJob && /* @__PURE__ */ jsxDEV(Suspense, {
				fallback: null,
				children: /* @__PURE__ */ jsxDEV(JobReceiptModal, {
					job: receiptJob,
					onClose: () => setReceiptJob(null)
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 1254,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 1253,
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
					fileName: _jsxFileName$1,
					lineNumber: 1260,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 1259,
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
					fileName: _jsxFileName$1,
					lineNumber: 1273,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 1272,
				columnNumber: 9
			}, this),
			safetyJob && /* @__PURE__ */ jsxDEV(Suspense, {
				fallback: null,
				children: /* @__PURE__ */ jsxDEV(SafetyShieldModal, {
					open: true,
					onClose: () => setSafetyJob(null),
					job: safetyJob,
					actorRole: "customer",
					pinCode: pinByJobId[safetyJob.id] || safetyJob.verifiedArrivalPin
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 1284,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 1283,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 541,
		columnNumber: 5
	}, this);
}
// src/components/SuccessCheckmarkAnimation.tsx
var _jsxFileName = "/app/applet/src/components/SuccessCheckmarkAnimation.tsx";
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
				fileName: _jsxFileName,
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
				fileName: _jsxFileName,
				lineNumber: 32,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 22,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 18,
		columnNumber: 5
	}, this);
}
export { Navigation as a, JobStatusTracker as i, CustomerOrdersPanel as n, KeyRound as o, PhotoVerificationCard as r, SuccessCheckmarkAnimation as t };
