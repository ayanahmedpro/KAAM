import { C as Search, I as CircleCheck, L as CircleAlert, O as MapPin, P as Clock, R as ChevronDown, S as Send, V as BellRing, _ as TriangleAlert, d as useLanguage, p as X, v as Star, x as ShieldCheck } from "../entry-server.js";
import { f as ChevronUp, g as Bell, h as CalendarClock, l as Wallet, m as Camera, n as PhotoGalleryStrip, r as StarRating, t as AcceptedJobChatPanel, u as Receipt } from "./AcceptedJobChatPanel-DcBta3v5.js";
import { r as Flag, t as VerifiedWorkerBadge } from "./VerifiedWorkerBadge-DcvVv_eQ.js";
import { a as Navigation, i as JobStatusTracker, o as KeyRound, r as PhotoVerificationCard } from "./SuccessCheckmarkAnimation-SOEZpwkE.js";
import { t as Phone } from "./phone-DxlPJKab.js";
import { t as ShieldAlert } from "./shield-alert-CsaLtTpr.js";
import { n as compressTaskPhotoFile, o as Trash2 } from "./imageUpload-DYt3Hqmc.js";
import { t as CircleX } from "./circle-x-C-4x5nMe.js";
import { At as getCancellationReasonLabel, Ct as formatWorkerAverageRating, G as computeOfferExpiryTimestamp, It as getJobReadinessInfo, K as computeOfferRemainingSeconds, Lt as getJobServiceDisplayName, M as buildWorkerQuickBidPresets, Mn as validateArrivalPinEntry, Q as computeWorkerEarningsSummary, Xn as SERVICE_BY_ID, Yn as POPULAR_CITIES, Z as computeWorkerCompletionSummary, Zn as SERVICE_CATALOG, _t as formatCurrencyRs, bt as formatNeighborhoodLabel, dt as filterOpenJobsForWorker, f as PAYMENT_METHOD_LABELS, gt as formatCountdownMmSs, pt as filterTasksByKeyword, v as WORKER_OFFER_VALIDITY_MINUTES, vt as formatJobScheduleSummary, y as WORKER_QUICK_ETA_OPTIONS } from "./kaamLogic-CZR4QLYr.js";
import { i as useAuth } from "./AuthContext-Dvs2Bg5l.js";
import { t as WorkerVerificationPanel } from "./WorkerVerificationPanel-DnUBaE6a.js";
import { acceptDirectJobRequest, completeJobWithPayment, confirmJobPaid, ensureJobArrivalPin, fetchJobContact, submitOrUpdateWorkerOffer, subscribeJobArrivalPin, subscribeWorkerOfferForJob, syncWorkerCompletionStats, toggleWorkerAvailability, updateUserAccount, updateWorkerLiveLocation, upsertWorkerProfile, verifyArrivalPinAndStartJob, withdrawWorkerOffer } from "./firestoreService-Bi8PbcV-.js";
import { t as WorkerEarningsSummarySection } from "./WorkerEarningsSummarySection-2QrUdOLC.js";
import { t as WorkerReviewsPanel } from "./WorkerReviewsPanel-CFqduWMe.js";
import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { jsxDEV } from "react/jsx-dev-runtime";
// src/components/WorkerPortalPanel.tsx
var _jsxFileName = "/app/applet/src/components/WorkerPortalPanel.tsx";
var CancelJobModal = lazy(() => import("./CancelJobModal-Dvgnm_HS.js").then((m) => ({ default: m.CancelJobModal })));
var DisputeReportModal = lazy(() => import("./DisputeReportModal-C0khK6Sz.js").then((m) => ({ default: m.DisputeReportModal })));
var JobReceiptModal = lazy(() => import("./JobReceiptModal-81a5cGG7.js").then((n) => n.n).then((m) => ({ default: m.JobReceiptModal })));
var SafetyShieldModal = lazy(() => import("./SafetyShieldModal-0oEcSyWd.js").then((m) => ({ default: m.SafetyShieldModal })));
function OpenJobBidCard({ job, worker, highlighted = false }) {
	const [myOffer, setMyOffer] = useState(null);
	const [proposedPrice, setProposedPrice] = useState(job.offeredPrice);
	const [etaMinutes, setEtaMinutes] = useState(30);
	const [validityMinutes, setValidityMinutes] = useState(20);
	const [note, setNote] = useState("");
	const [editing, setEditing] = useState(false);
	const [expanded, setExpanded] = useState(Boolean(highlighted));
	const [saving, setSaving] = useState(false);
	const [acceptingDirect, setAcceptingDirect] = useState(false);
	const [nowMs, setNowMs] = useState(() => Date.now());
	const [error, setError] = useState("");
	useEffect(() => {
		if (highlighted) setExpanded(true);
	}, [highlighted]);
	useEffect(() => {
		const unsub = subscribeWorkerOfferForJob(job.id, worker.uid, (offer) => {
			setMyOffer(offer);
			if (offer) {
				setProposedPrice(offer.proposedPrice);
				setEtaMinutes(offer.etaMinutes);
				setNote(offer.note);
			}
		});
		return () => unsub();
	}, [job.id, worker.uid]);
	const hasTimedPendingOffer = myOffer?.status === "pending" && typeof myOffer.expiresAtMs === "number" && myOffer.expiresAtMs > 0;
	useEffect(() => {
		if (!hasTimedPendingOffer) return;
		setNowMs(Date.now());
		const timer = window.setInterval(() => setNowMs(Date.now()), 1e3);
		return () => window.clearInterval(timer);
	}, [hasTimedPendingOffer]);
	const serviceDisplay = getJobServiceDisplayName(job);
	const readiness = getJobReadinessInfo(job);
	const isDirectRequestToMe = job.preferredWorkerId === worker.uid;
	const quickPresets = buildWorkerQuickBidPresets(job.offeredPrice);
	const myOfferRemainingSec = myOffer?.status === "pending" ? computeOfferRemainingSeconds(myOffer.expiresAtMs, nowMs) : null;
	const handleAcceptDirectTask = async () => {
		setError("");
		setAcceptingDirect(true);
		try {
			await acceptDirectJobRequest({
				job,
				worker
			});
		} catch (err) {
			setError(err instanceof Error ? err.message : "Unable to accept direct request.");
		} finally {
			setAcceptingDirect(false);
		}
	};
	const handleSendOffer = async (e) => {
		e.preventDefault();
		setError("");
		setSaving(true);
		try {
			await submitOrUpdateWorkerOffer({
				job,
				worker,
				proposedPrice,
				etaMinutes,
				note,
				expiresAtMs: computeOfferExpiryTimestamp(validityMinutes)
			});
			setEditing(false);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Unable to send offer.");
		} finally {
			setSaving(false);
		}
	};
	const handleWithdraw = async () => {
		setError("");
		setSaving(true);
		try {
			await withdrawWorkerOffer(job.id, worker.uid);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Unable to withdraw offer.");
		} finally {
			setSaving(false);
		}
	};
	return /* @__PURE__ */ jsxDEV("article", {
		id: `job-${job.id}`,
		"data-highlighted": highlighted ? "true" : void 0,
		className: `border rounded-2xl p-5 space-y-3 transition-colors ${highlighted ? "border-teal-600 ring-2 ring-teal-500/25 bg-teal-50/20" : "border-slate-200 bg-white"}`,
		children: [/* @__PURE__ */ jsxDEV("div", {
			className: "flex flex-wrap items-start justify-between gap-3",
			children: [/* @__PURE__ */ jsxDEV("div", {
				className: "space-y-1 min-w-0 flex-1",
				children: [
					/* @__PURE__ */ jsxDEV("h3", {
						className: "text-base font-bold text-slate-900",
						children: job.title
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 219,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "text-xs text-slate-600 flex flex-wrap items-center gap-1.5",
						children: [
							/* @__PURE__ */ jsxDEV("span", {
								className: "inline-flex items-center gap-1 font-semibold text-teal-800",
								children: [/* @__PURE__ */ jsxDEV(MapPin, { className: "w-3.5 h-3.5 text-teal-700 shrink-0" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 222,
									columnNumber: 15
								}, this), formatNeighborhoodLabel(job)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 221,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("span", {
								className: "text-[11px] text-slate-500",
								children: "(Neighborhood · street & phone unlock after acceptance)"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 225,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("span", {
								"aria-hidden": "true",
								children: "·"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 228,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("span", {
								className: "font-semibold text-slate-700",
								children: serviceDisplay
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 229,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("span", {
								"aria-hidden": "true",
								children: "·"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 230,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("span", { children: formatJobScheduleSummary(job) }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 231,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 220,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("p", {
						className: "text-xs text-slate-500",
						children: [
							"Posted by ",
							job.customerName,
							isDirectRequestToMe && /* @__PURE__ */ jsxDEV("span", {
								className: "ml-2 font-semibold text-amber-800",
								children: "· Direct Request to You"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 236,
								columnNumber: 15
							}, this),
							myOffer && /* @__PURE__ */ jsxDEV("span", {
								className: "ml-2 font-semibold text-teal-700",
								children: [
									"· Your offer: ",
									formatCurrencyRs(myOffer.proposedPrice),
									" (",
									myOffer.status,
									")"
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 239,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 233,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 218,
				columnNumber: 9
			}, this), /* @__PURE__ */ jsxDEV("div", {
				className: "flex items-center gap-3 shrink-0",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "text-right",
					children: [/* @__PURE__ */ jsxDEV("span", {
						className: "block text-[11px] text-slate-500",
						children: "Customer Offer"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 248,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("span", {
						className: "text-lg font-bold font-mono-tabular text-teal-800",
						children: formatCurrencyRs(job.offeredPrice)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 249,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 247,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("button", {
					type: "button",
					"aria-expanded": expanded,
					"data-testid": `open-job-toggle-${job.id}`,
					onClick: () => setExpanded((prev) => !prev),
					className: "inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FAFAF9] border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800 whitespace-nowrap",
					children: [/* @__PURE__ */ jsxDEV("span", { children: expanded ? "Hide Details" : "View Details" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 260,
						columnNumber: 13
					}, this), expanded ? /* @__PURE__ */ jsxDEV(ChevronUp, { className: "w-3.5 h-3.5" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 262,
						columnNumber: 15
					}, this) : /* @__PURE__ */ jsxDEV(ChevronDown, { className: "w-3.5 h-3.5" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 264,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 253,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 246,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 217,
			columnNumber: 7
		}, this), expanded && /* @__PURE__ */ jsxDEV("div", {
			className: "pt-3 border-t border-slate-100 space-y-4",
			children: [
				isDirectRequestToMe && /* @__PURE__ */ jsxDEV("div", {
					className: "p-3.5 rounded-xl bg-amber-50 border border-amber-300 flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-0.5 text-xs",
						children: [/* @__PURE__ */ jsxDEV("p", {
							className: "font-bold text-amber-950",
							children: "Direct Request Sent Specifically to You"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 275,
							columnNumber: 17
						}, this), /* @__PURE__ */ jsxDEV("p", {
							className: "text-amber-900",
							children: [
								job.customerName,
								" requested you directly at ",
								formatCurrencyRs(job.offeredPrice),
								". Accept now to confirm & notify the customer instantly, or send a counter-offer below."
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 276,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 274,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						disabled: acceptingDirect || saving,
						onClick: handleAcceptDirectTask,
						className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap disabled:opacity-60",
						children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-3.5 h-3.5" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 288,
							columnNumber: 17
						}, this), acceptingDirect ? "Accepting..." : `Accept Task (${formatCurrencyRs(job.offeredPrice)})`]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 282,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 273,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "text-xs text-slate-700 bg-[#FAFAF9] border border-slate-200 rounded-xl p-3 space-y-1",
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "font-semibold text-slate-800",
							children: "Work Checklist:"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 297,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("ul", {
							className: "list-disc list-inside space-y-0.5 text-slate-600",
							children: job.scopeItems.map((item) => /* @__PURE__ */ jsxDEV("li", { children: item }, item, false, {
								fileName: _jsxFileName,
								lineNumber: 300,
								columnNumber: 13
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 298,
							columnNumber: 9
						}, this),
						job.description && /* @__PURE__ */ jsxDEV("p", {
							className: "pt-1 text-slate-600",
							children: ["Note: ", job.description]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 303,
							columnNumber: 29
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 296,
					columnNumber: 11
				}, this),
				job.voiceNoteDataUrl && /* @__PURE__ */ jsxDEV("div", {
					className: "p-3 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1",
					children: [/* @__PURE__ */ jsxDEV("span", {
						className: "block text-[11px] font-semibold text-slate-700",
						children: ["Customer Voice Note ", job.voiceNoteDurationSec ? `(${job.voiceNoteDurationSec}s)` : ""]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 308,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("audio", {
						controls: true,
						src: job.voiceNoteDataUrl,
						className: "h-8 w-full"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 311,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 307,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV(PhotoGalleryStrip, {
					photos: job.issuePhotoDataUrls,
					label: "Customer Issue Photos"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 315,
					columnNumber: 7
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					"data-testid": `worker-job-readiness-${job.id}`,
					className: `rounded-xl border p-3 text-xs flex items-start gap-2.5 ${readiness.isVerified ? "bg-teal-50/70 border-teal-200 text-teal-950" : "bg-amber-50/80 border-amber-200 text-amber-950"}`,
					children: [readiness.isVerified ? /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 text-teal-700 shrink-0 mt-0.5" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 327,
						columnNumber: 11
					}, this) : /* @__PURE__ */ jsxDEV(TriangleAlert, { className: "w-4 h-4 text-amber-700 shrink-0 mt-0.5" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 329,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "space-y-0.5 min-w-0",
						children: [
							/* @__PURE__ */ jsxDEV("p", {
								className: "font-bold",
								children: readiness.statusLabel
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 332,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: readiness.isVerified ? "text-teal-900" : "text-amber-900",
								children: readiness.detailLabel
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 333,
								columnNumber: 11
							}, this),
							readiness.note && /* @__PURE__ */ jsxDEV("p", {
								className: "pt-0.5 font-medium text-slate-800",
								children: ["Access / Equipment Note: ", readiness.note]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 337,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 331,
						columnNumber: 9
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 318,
					columnNumber: 7
				}, this),
				myOffer && myOffer.status === "pending" && !editing ? /* @__PURE__ */ jsxDEV("div", {
					className: "p-3.5 rounded-xl bg-teal-50 border border-teal-200 flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "text-xs text-teal-950 space-y-0.5",
						children: [/* @__PURE__ */ jsxDEV("p", {
							className: "font-semibold",
							children: [
								"Your Pending Offer: ",
								/* @__PURE__ */ jsxDEV("span", {
									className: "font-mono-tabular",
									children: formatCurrencyRs(myOffer.proposedPrice)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 348,
									columnNumber: 35
								}, this),
								" · ",
								myOffer.etaMinutes,
								" ",
								"min ETA",
								myOfferRemainingSec !== null && /* @__PURE__ */ jsxDEV("span", {
									className: `font-mono-tabular ml-1.5 ${myOfferRemainingSec === 0 ? "text-rose-700" : "text-teal-800"}`,
									children: ["· ", myOfferRemainingSec === 0 ? "Expired (update offer)" : `Valid ${formatCountdownMmSs(myOfferRemainingSec)}`]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 351,
									columnNumber: 17
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 347,
							columnNumber: 13
						}, this), myOffer.note && /* @__PURE__ */ jsxDEV("p", {
							className: "text-teal-800",
							children: myOffer.note
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 360,
							columnNumber: 30
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 346,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => setEditing(true),
							className: "px-3 py-1.5 text-xs font-semibold text-teal-900 bg-white border border-teal-300 rounded-lg hover:bg-teal-50",
							children: "Edit Offer"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 363,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							disabled: saving,
							onClick: handleWithdraw,
							className: "px-3 py-1.5 text-xs font-semibold text-rose-700 bg-white border border-rose-200 rounded-lg hover:bg-rose-50",
							children: "Withdraw"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 370,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 362,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 345,
					columnNumber: 9
				}, this) : myOffer && myOffer.status === "declined" ? /* @__PURE__ */ jsxDEV("p", {
					className: "text-xs text-slate-500",
					children: "Your earlier offer was declined by the customer."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 381,
					columnNumber: 9
				}, this) : /* @__PURE__ */ jsxDEV("form", {
					onSubmit: handleSendOffer,
					className: "space-y-3 pt-1",
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ jsxDEV("span", {
								className: "block text-xs text-slate-600 font-medium",
								children: "1-tap price preset or custom amount:"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 385,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-wrap gap-1.5",
								children: quickPresets.map((preset) => {
									const active = proposedPrice === preset.price;
									return /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => setProposedPrice(preset.price),
										className: `px-2.5 py-1 rounded-lg border text-xs font-semibold font-mono-tabular transition-colors ${active ? "bg-teal-700 text-white border-teal-700" : "bg-[#FAFAF9] text-slate-700 border-slate-300 hover:border-teal-700"}`,
										children: preset.label
									}, preset.id, false, {
										fileName: _jsxFileName,
										lineNumber: 392,
										columnNumber: 19
									}, this);
								})
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 388,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 384,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap items-center justify-between gap-2 text-xs",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-wrap items-center gap-1.5",
								children: [/* @__PURE__ */ jsxDEV("span", {
									className: "text-slate-600 font-medium",
									children: "ETA:"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 411,
									columnNumber: 15
								}, this), WORKER_QUICK_ETA_OPTIONS.map((mins) => /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => setEtaMinutes(mins),
									className: `px-2 py-1 rounded-lg border text-[11px] font-semibold font-mono-tabular transition-colors ${etaMinutes === mins ? "bg-teal-700 text-white border-teal-700" : "bg-[#FAFAF9] text-slate-700 border-slate-200 hover:border-teal-700"}`,
									children: [mins, "m"]
								}, mins, true, {
									fileName: _jsxFileName,
									lineNumber: 413,
									columnNumber: 17
								}, this))]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 410,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-wrap items-center gap-1.5",
								children: [/* @__PURE__ */ jsxDEV("span", {
									className: "text-slate-600 font-medium",
									children: "Valid for:"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 428,
									columnNumber: 15
								}, this), WORKER_OFFER_VALIDITY_MINUTES.map((mins) => /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => setValidityMinutes(mins),
									className: `px-2 py-1 rounded-lg border text-[11px] font-semibold font-mono-tabular transition-colors ${validityMinutes === mins ? "bg-slate-900 text-white border-slate-900" : "bg-[#FAFAF9] text-slate-700 border-slate-200 hover:border-slate-400"}`,
									children: [mins, "m"]
								}, mins, true, {
									fileName: _jsxFileName,
									lineNumber: 430,
									columnNumber: 17
								}, this))]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 427,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 409,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
							children: [
								/* @__PURE__ */ jsxDEV("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ jsxDEV("label", {
										className: "block text-xs font-medium text-slate-600",
										children: "Your Price (Rs.)"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 448,
										columnNumber: 15
									}, this), /* @__PURE__ */ jsxDEV("input", {
										type: "number",
										min: 100,
										max: 1e6,
										value: proposedPrice,
										onChange: (e) => setProposedPrice(Number(e.target.value) || 0),
										className: "w-full px-3 py-2 text-sm font-mono-tabular font-semibold bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 451,
										columnNumber: 15
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 447,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ jsxDEV("label", {
										className: "block text-xs font-medium text-slate-600",
										children: "Arrival ETA (minutes)"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 461,
										columnNumber: 15
									}, this), /* @__PURE__ */ jsxDEV("input", {
										type: "number",
										min: 5,
										max: 1440,
										value: etaMinutes,
										onChange: (e) => setEtaMinutes(Number(e.target.value) || 15),
										className: "w-full px-3 py-2 text-sm font-mono-tabular bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 464,
										columnNumber: 15
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 460,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ jsxDEV("label", {
										className: "block text-xs font-medium text-slate-600",
										children: "Short Note (optional)"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 474,
										columnNumber: 15
									}, this), /* @__PURE__ */ jsxDEV("input", {
										type: "text",
										maxLength: 250,
										value: note,
										onChange: (e) => setNote(e.target.value),
										placeholder: "Tools ready, nearby...",
										className: "w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 477,
										columnNumber: 15
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 473,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 446,
							columnNumber: 11
						}, this),
						error && /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-rose-600",
							children: error
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 488,
							columnNumber: 21
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ jsxDEV("button", {
								type: "submit",
								disabled: saving,
								className: "inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl disabled:opacity-60",
								children: [/* @__PURE__ */ jsxDEV(Send, { className: "w-3.5 h-3.5" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 496,
									columnNumber: 15
								}, this), saving ? "Sending..." : editing ? "Update Offer" : "Send Your Price Offer"]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 491,
								columnNumber: 13
							}, this), editing && /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => setEditing(false),
								className: "px-3 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900",
								children: "Cancel"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 500,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 490,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 383,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 271,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 208,
		columnNumber: 5
	}, this);
}
function AssignedJobCard({ job, jobReview, currentUserId, currentUserName, emailVerified, defaultChatOpen = false, highlighted = false, onMessageClient, onReportDispute, onOpenSafetyShield, onCancelJob, onJobCompleted }) {
	const { language } = useLanguage();
	const [contact, setContact] = useState(null);
	const [contactChecked, setContactChecked] = useState(false);
	const [loadingContact, setLoadingContact] = useState(false);
	const [arrivalPinInput, setArrivalPinInput] = useState("");
	const [completionPhotoDataUrls, setCompletionPhotoDataUrls] = useState(job.completionPhotoDataUrls || []);
	const [uploadingPhoto, setUploadingPhoto] = useState(false);
	const [paymentMethod, setPaymentMethod] = useState(job.paymentMethod || "cash");
	const [paymentReference, setPaymentReference] = useState(job.paymentReference || "");
	const [showReceipt, setShowReceipt] = useState(false);
	const [expanded, setExpanded] = useState(Boolean(highlighted));
	const [updating, setUpdating] = useState(false);
	const [actionError, setActionError] = useState("");
	const isPaid = (job.paymentStatus || "unpaid") === "paid";
	useEffect(() => {
		if (highlighted) setExpanded(true);
	}, [highlighted]);
	const handleLoadContact = async () => {
		setLoadingContact(true);
		try {
			const data = await fetchJobContact(job.id);
			setContact(data);
			setContactChecked(true);
		} finally {
			setLoadingContact(false);
		}
	};
	const handleCompletionPhotoChange = async (e) => {
		const files = Array.from(e.target.files || []);
		e.target.value = "";
		if (files.length === 0) return;
		setActionError("");
		setUploadingPhoto(true);
		try {
			const remaining = Math.max(0, 2 - completionPhotoDataUrls.length);
			const next = [];
			for (const file of files.slice(0, remaining)) {
				const compressed = await compressTaskPhotoFile(file);
				next.push(compressed);
			}
			if (next.length > 0) setCompletionPhotoDataUrls((prev) => [...prev, ...next].slice(0, 2));
		} catch (err) {
			setActionError(err instanceof Error ? err.message : "Unable to attach completion photo.");
		} finally {
			setUploadingPhoto(false);
		}
	};
	const handleComplete = async (paid) => {
		setActionError("");
		setUpdating(true);
		try {
			await completeJobWithPayment(job.id, paid, {
				paymentMethod,
				paymentReference,
				completionPhotoDataUrls
			});
			onJobCompleted?.({
				...job,
				status: "completed",
				paymentStatus: paid ? "paid" : "unpaid",
				paymentMethod,
				paymentReference,
				completionPhotoDataUrls
			}, {
				paid,
				paymentMethod,
				actor: "worker"
			});
		} catch (err) {
			setActionError(err instanceof Error ? err.message : "Unable to update job completion.");
		} finally {
			setUpdating(false);
		}
	};
	const handleConfirmPaid = async () => {
		setActionError("");
		setUpdating(true);
		try {
			await confirmJobPaid(job.id, {
				paymentMethod,
				paymentReference,
				completionPhotoDataUrls
			});
			onJobCompleted?.({
				...job,
				status: "completed",
				paymentStatus: "paid",
				paymentMethod,
				paymentReference,
				completionPhotoDataUrls
			}, {
				paid: true,
				paymentMethod,
				actor: "worker"
			});
		} catch (err) {
			setActionError(err instanceof Error ? err.message : "Unable to confirm payment.");
		} finally {
			setUpdating(false);
		}
	};
	return /* @__PURE__ */ jsxDEV("article", {
		id: `job-${job.id}`,
		"data-highlighted": highlighted ? "true" : void 0,
		className: `border rounded-2xl p-5 space-y-3 transition-colors ${highlighted ? "border-teal-600 ring-2 ring-teal-500/25 bg-teal-50/20" : "border-slate-200 bg-white"}`,
		children: [
			highlighted && /* @__PURE__ */ jsxDEV("div", {
				className: "text-[11px] font-bold text-teal-800 pb-1 border-b border-teal-200/70",
				children: "Opened from notification"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 691,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				className: "flex flex-wrap items-start justify-between gap-3",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "space-y-1 min-w-0 flex-1",
					children: [/* @__PURE__ */ jsxDEV("h3", {
						className: "text-base font-bold text-slate-900",
						children: job.title
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 697,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "text-xs text-slate-600 flex flex-wrap items-center gap-1.5",
						children: [
							/* @__PURE__ */ jsxDEV("span", {
								className: "inline-flex items-center gap-1 font-semibold text-teal-800",
								children: [/* @__PURE__ */ jsxDEV(MapPin, { className: "w-3.5 h-3.5 text-teal-700 shrink-0" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 700,
									columnNumber: 15
								}, this), formatNeighborhoodLabel(job)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 699,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("span", {
								"aria-hidden": "true",
								children: "·"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 703,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("span", {
								className: "font-semibold text-slate-700",
								children: getJobServiceDisplayName(job)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 704,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("span", {
								"aria-hidden": "true",
								children: "·"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 705,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("span", {
								className: "font-semibold text-teal-800 capitalize",
								children: job.status.replace("_", " ")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 706,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("span", {
								"aria-hidden": "true",
								children: "·"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 709,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("span", { children: ["Client: ", job.customerName] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 710,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 698,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 696,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "flex items-center gap-3 shrink-0",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "text-right",
						children: [/* @__PURE__ */ jsxDEV("span", {
							className: "block text-[11px] text-slate-500",
							children: "Agreed Price"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 715,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("span", {
							className: "text-base font-bold font-mono-tabular text-slate-900",
							children: formatCurrencyRs(job.agreedPrice)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 716,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 714,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						"aria-expanded": expanded,
						"data-testid": `assigned-job-toggle-${job.id}`,
						onClick: () => setExpanded((prev) => !prev),
						className: "inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FAFAF9] border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800 whitespace-nowrap",
						children: [/* @__PURE__ */ jsxDEV("span", { children: expanded ? "Hide Details" : "View Details" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 727,
							columnNumber: 13
						}, this), expanded ? /* @__PURE__ */ jsxDEV(ChevronUp, { className: "w-3.5 h-3.5" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 729,
							columnNumber: 15
						}, this) : /* @__PURE__ */ jsxDEV(ChevronDown, { className: "w-3.5 h-3.5" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 731,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 720,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 713,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 695,
				columnNumber: 7
			}, this),
			expanded && /* @__PURE__ */ jsxDEV("div", {
				className: "pt-3 border-t border-slate-100 space-y-3",
				children: [
					/* @__PURE__ */ jsxDEV(JobStatusTracker, { status: job.status }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 739,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("p", {
						className: "text-xs text-slate-600",
						children: ["Tasks: ", job.scopeItems.join(" · ")]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 741,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("p", {
						className: "text-xs text-slate-600 inline-flex items-center gap-1.5",
						children: [/* @__PURE__ */ jsxDEV(CalendarClock, { className: "w-3.5 h-3.5 text-teal-700 shrink-0" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 744,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("span", { children: formatJobScheduleSummary(job) }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 745,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 743,
						columnNumber: 11
					}, this),
					(() => {
						const readiness = getJobReadinessInfo(job);
						if (!readiness.isVerified && !readiness.note) return null;
						return /* @__PURE__ */ jsxDEV("div", {
							className: "px-3 py-2 rounded-xl bg-teal-50/70 border border-teal-200 text-xs text-teal-900 flex items-start gap-2",
							children: [/* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 753,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("span", {
								className: "font-semibold",
								children: readiness.statusLabel
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 755,
								columnNumber: 19
							}, this), readiness.note ? /* @__PURE__ */ jsxDEV("span", { children: [" · ", readiness.note] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 756,
								columnNumber: 37
							}, this) : null] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 754,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 752,
							columnNumber: 15
						}, this);
					})(),
					job.voiceNoteDataUrl && /* @__PURE__ */ jsxDEV("div", {
						className: "p-3 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1",
						children: [/* @__PURE__ */ jsxDEV("span", {
							className: "block text-[11px] font-semibold text-slate-700",
							children: ["Customer Voice Note ", job.voiceNoteDurationSec ? `(${job.voiceNoteDurationSec}s)` : ""]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 764,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("audio", {
							controls: true,
							src: job.voiceNoteDataUrl,
							className: "h-8 w-full"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 767,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 763,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ jsxDEV(PhotoGalleryStrip, {
						photos: job.issuePhotoDataUrls,
						label: "Issue Photos"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 771,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV(PhotoGalleryStrip, {
						photos: job.completionPhotoDataUrls || completionPhotoDataUrls,
						label: "Completion Photos"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 772,
						columnNumber: 11
					}, this),
					(job.status === "in_progress" || job.status === "completed") && /* @__PURE__ */ jsxDEV(PhotoVerificationCard, {
						job,
						afterPhotos: completionPhotoDataUrls,
						emailVerified
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 778,
						columnNumber: 13
					}, this),
					contact ? /* @__PURE__ */ jsxDEV("div", {
						className: "p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-950 space-y-1",
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex items-center gap-2 font-semibold",
								children: [/* @__PURE__ */ jsxDEV(MapPin, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 788,
									columnNumber: 13
								}, this), /* @__PURE__ */ jsxDEV("span", { children: ["Address: ", contact.address] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 789,
									columnNumber: 13
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 787,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex items-center gap-2 font-semibold",
								children: [/* @__PURE__ */ jsxDEV(Phone, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 792,
									columnNumber: 13
								}, this), /* @__PURE__ */ jsxDEV("span", { children: ["Phone: ", contact.phone] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 793,
									columnNumber: 13
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 791,
								columnNumber: 11
							}, this),
							contact.notes && /* @__PURE__ */ jsxDEV("p", {
								className: "text-teal-800",
								children: ["Notes: ", contact.notes]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 795,
								columnNumber: 29
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 786,
						columnNumber: 9
					}, this) : contactChecked ? /* @__PURE__ */ jsxDEV("p", {
						className: "text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-3",
						children: "Customer hasn't attached street address yet — ask in live chat below."
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 798,
						columnNumber: 9
					}, this) : /* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center gap-2",
						children: /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: handleLoadContact,
							disabled: loadingContact,
							className: "px-3.5 py-2 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-xl hover:bg-teal-100",
							children: loadingContact ? "Loading Customer Contact..." : "View Unlocked Address & Phone"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 803,
							columnNumber: 11
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 802,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ jsxDEV(AcceptedJobChatPanel, {
						job,
						currentUserId,
						currentUserName,
						emailVerified,
						defaultOpen: defaultChatOpen,
						onOpenFullInbox: onMessageClient
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 814,
						columnNumber: 7
					}, this),
					actionError && /* @__PURE__ */ jsxDEV("p", {
						role: "alert",
						className: "text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2",
						children: actionError
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 824,
						columnNumber: 9
					}, this),
					job.status === "accepted" && /* @__PURE__ */ jsxDEV(WorkerArrivalPinBox, {
						jobId: job.id,
						customerId: job.customerId,
						assignedWorkerId: job.assignedWorkerId || currentUserId,
						onVerifyPin: async (pin) => {
							await verifyArrivalPinAndStartJob(job.id, pin);
						},
						updating,
						setActionError
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 830,
						columnNumber: 9
					}, this),
					job.status === "cancelled" && (job.cancellationReason || job.cancellationNote) && /* @__PURE__ */ jsxDEV("div", {
						className: "px-3.5 py-2.5 rounded-xl bg-rose-50/70 border border-rose-200 text-xs text-rose-900 space-y-0.5",
						children: [/* @__PURE__ */ jsxDEV("p", {
							className: "font-semibold",
							children: [
								job.cancelledByRole === "worker" ? "Cancelled by Worker" : "Cancelled by Customer",
								" ·",
								" ",
								getCancellationReasonLabel(job.cancellationReason, language)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 844,
							columnNumber: 11
						}, this), job.cancellationNote && /* @__PURE__ */ jsxDEV("p", {
							className: "text-rose-800",
							children: job.cancellationNote
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 848,
							columnNumber: 36
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 843,
						columnNumber: 9
					}, this),
					(job.status === "accepted" || job.status === "in_progress") && /* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center justify-between gap-2 pt-1",
						children: [onOpenSafetyShield ? /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => onOpenSafetyShield(job),
							className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-50 border border-rose-200 hover:bg-rose-100 text-xs font-semibold text-rose-800",
							children: [/* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-3.5 h-3.5" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 860,
								columnNumber: 15
							}, this), "Safety Shield"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 855,
							columnNumber: 13
						}, this) : /* @__PURE__ */ jsxDEV("span", {}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 864,
							columnNumber: 13
						}, this), job.status === "accepted" && onCancelJob && /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => onCancelJob(job),
							className: "inline-flex items-center gap-1 text-xs font-semibold text-rose-700 hover:underline",
							children: [/* @__PURE__ */ jsxDEV(CircleX, { className: "w-3.5 h-3.5" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 872,
								columnNumber: 15
							}, this), "Cancel Booking"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 867,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 853,
						columnNumber: 9
					}, this),
					job.status !== "completed" && job.status !== "cancelled" && /* @__PURE__ */ jsxDEV("div", {
						className: "p-3.5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-3",
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ jsxDEV("span", {
									className: "text-xs font-semibold text-slate-800",
									children: "After-Work Completion Photos & Payment Details"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 882,
									columnNumber: 13
								}, this), completionPhotoDataUrls.length < 2 && /* @__PURE__ */ jsxDEV("label", {
									htmlFor: `worker-completion-photo-${job.id}`,
									className: "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800 cursor-pointer",
									children: [
										/* @__PURE__ */ jsxDEV(Camera, { className: "w-3.5 h-3.5 text-teal-700" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 890,
											columnNumber: 17
										}, this),
										uploadingPhoto ? "Optimizing..." : "Upload After-Work Photo",
										/* @__PURE__ */ jsxDEV("input", {
											id: `worker-completion-photo-${job.id}`,
											type: "file",
											accept: "image/jpeg,image/png,image/webp",
											multiple: true,
											disabled: uploadingPhoto,
											onChange: handleCompletionPhotoChange,
											className: "sr-only"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 892,
											columnNumber: 17
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 886,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 881,
								columnNumber: 11
							}, this),
							completionPhotoDataUrls.length > 0 && /* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-wrap gap-2",
								children: completionPhotoDataUrls.map((_, idx) => /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => setCompletionPhotoDataUrls((prev) => prev.filter((__, i) => i !== idx)),
									className: "inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-rose-700 hover:bg-rose-50",
									children: [
										/* @__PURE__ */ jsxDEV(Trash2, { className: "w-3 h-3" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 916,
											columnNumber: 19
										}, this),
										"Remove After Photo ",
										idx + 1
									]
								}, `remove-comp-${job.id}-${idx}`, true, {
									fileName: _jsxFileName,
									lineNumber: 908,
									columnNumber: 17
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 906,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
								children: [/* @__PURE__ */ jsxDEV("select", {
									"aria-label": `Payment method received for ${job.title}`,
									value: paymentMethod,
									onChange: (e) => setPaymentMethod(e.target.value),
									className: "px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl",
									children: Object.keys(PAYMENT_METHOD_LABELS).map((method) => /* @__PURE__ */ jsxDEV("option", {
										value: method,
										children: PAYMENT_METHOD_LABELS[method]
									}, method, false, {
										fileName: _jsxFileName,
										lineNumber: 931,
										columnNumber: 17
									}, this))
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 924,
									columnNumber: 13
								}, this), paymentMethod !== "cash" && /* @__PURE__ */ jsxDEV("input", {
									type: "text",
									maxLength: 80,
									"aria-label": "Optional payment reference",
									value: paymentReference,
									onChange: (e) => setPaymentReference(e.target.value),
									placeholder: "Transaction / TID # (optional)",
									className: "px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 937,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 923,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-wrap gap-2",
								children: [/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									disabled: updating,
									onClick: () => handleComplete(true),
									className: "inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl disabled:opacity-60",
									children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-3.5 h-3.5" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 956,
										columnNumber: 15
									}, this), updating ? "Saving..." : "Completed & Payment Received"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 950,
									columnNumber: 13
								}, this), /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									disabled: updating,
									onClick: () => handleComplete(false),
									className: "inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl disabled:opacity-60",
									children: "Mark Completed (Unpaid)"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 959,
									columnNumber: 13
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 949,
								columnNumber: 11
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 880,
						columnNumber: 9
					}, this),
					job.status === "completed" && !isPaid && /* @__PURE__ */ jsxDEV("div", {
						className: "pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200",
						children: [/* @__PURE__ */ jsxDEV("span", {
							className: "text-xs font-medium text-amber-700",
							children: "Completed · Awaiting payment confirmation"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 973,
							columnNumber: 11
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ jsxDEV("select", {
								"aria-label": `Payment method for ${job.title}`,
								value: paymentMethod,
								onChange: (e) => setPaymentMethod(e.target.value),
								className: "px-2.5 py-1.5 text-xs bg-[#FAFAF9] border border-slate-300 rounded-lg",
								children: Object.keys(PAYMENT_METHOD_LABELS).map((method) => /* @__PURE__ */ jsxDEV("option", {
									value: method,
									children: PAYMENT_METHOD_LABELS[method]
								}, method, false, {
									fileName: _jsxFileName,
									lineNumber: 984,
									columnNumber: 17
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 977,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								disabled: updating,
								onClick: handleConfirmPaid,
								className: "inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl disabled:opacity-60",
								children: [/* @__PURE__ */ jsxDEV(Wallet, { className: "w-3.5 h-3.5" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 995,
									columnNumber: 15
								}, this), updating ? "Saving..." : "Payment Received — Add to Earnings"]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 989,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 976,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 972,
						columnNumber: 9
					}, this),
					job.status === "completed" && isPaid && /* @__PURE__ */ jsxDEV("div", {
						className: "pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-teal-700",
						children: /* @__PURE__ */ jsxDEV("span", {
							className: "inline-flex items-center gap-2",
							children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-4 h-4 shrink-0" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1005,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("span", { children: [
								"Completed & Payment Added (",
								PAYMENT_METHOD_LABELS[job.paymentMethod || "cash"],
								")"
							] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1006,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1004,
							columnNumber: 11
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1003,
						columnNumber: 9
					}, this),
					job.status === "completed" && /* @__PURE__ */ jsxDEV("div", {
						className: "p-3 rounded-xl bg-amber-50/50 border border-amber-200 text-xs flex items-start gap-2",
						children: [/* @__PURE__ */ jsxDEV(Star, { className: `w-3.5 h-3.5 shrink-0 mt-0.5 ${jobReview ? "fill-amber-500 text-amber-500" : "text-amber-600"}` }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1015,
							columnNumber: 11
						}, this), jobReview ? /* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1",
							children: [
								/* @__PURE__ */ jsxDEV("div", {
									className: "flex flex-wrap items-center gap-x-3 gap-y-0.5 font-bold text-slate-900",
									children: [/* @__PURE__ */ jsxDEV("span", { children: [
										"Work Quality: ",
										jobReview.rating,
										"/5 ★"
									] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1023,
										columnNumber: 17
									}, this), typeof jobReview.behaviorRating === "number" && jobReview.behaviorRating > 0 && /* @__PURE__ */ jsxDEV("span", {
										className: "text-teal-800",
										children: [
											"Behavior & Courtesy: ",
											jobReview.behaviorRating,
											"/5 ★"
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1025,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1022,
									columnNumber: 15
								}, this),
								jobReview.comment ? /* @__PURE__ */ jsxDEV("p", {
									className: "text-slate-700",
									children: [
										"“",
										jobReview.comment,
										"”"
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1031,
									columnNumber: 17
								}, this) : /* @__PURE__ */ jsxDEV("p", {
									className: "text-slate-500 italic",
									children: "Rated without written comment."
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1033,
									columnNumber: 17
								}, this),
								jobReview.behaviorComment && /* @__PURE__ */ jsxDEV("p", {
									className: "text-teal-900",
									children: [
										"Behavior feedback: “",
										jobReview.behaviorComment,
										"”"
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1036,
									columnNumber: 17
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1021,
							columnNumber: 13
						}, this) : /* @__PURE__ */ jsxDEV("span", {
							className: "text-amber-900",
							children: "Awaiting customer's 1–5 star quality & behavior rating from Hired Jobs or profile."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1042,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1014,
						columnNumber: 9
					}, this),
					(onReportDispute || job.status === "completed") && /* @__PURE__ */ jsxDEV("div", {
						className: "pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2",
						children: [job.status === "completed" ? /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => setShowReceipt(true),
							className: "inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 hover:underline",
							children: [/* @__PURE__ */ jsxDEV(Receipt, { className: "w-3.5 h-3.5" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1057,
								columnNumber: 15
							}, this), "View / Download Receipt"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1052,
							columnNumber: 13
						}, this) : /* @__PURE__ */ jsxDEV("span", {}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1061,
							columnNumber: 13
						}, this), onReportDispute && /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => onReportDispute(job),
							className: "inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-rose-700",
							children: [/* @__PURE__ */ jsxDEV(Flag, { className: "w-3.5 h-3.5" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1069,
								columnNumber: 15
							}, this), "Report Dispute"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1064,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1050,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 738,
				columnNumber: 9
			}, this),
			showReceipt && /* @__PURE__ */ jsxDEV(Suspense, {
				fallback: null,
				children: /* @__PURE__ */ jsxDEV(JobReceiptModal, {
					job,
					onClose: () => setShowReceipt(false)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1080,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1079,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 681,
		columnNumber: 5
	}, this);
}
function WorkerPortalPanel({ reviews = [], focusedJobId = "", searchQuery, onSearchQueryChange, onMessageClient, onOpenHiredJobs, onOpenAssignedJob, onJobCompleted }) {
	const { user, userAccount, workerProfile, workerOpenJobs: openJobs, workerAssignedJobs: assignedJobs, fcmRegistration, pushPermission, workerNotifications, unreadWorkerNotificationCount, enableWorkerPushAlerts, sendTestWorkerPush, markWorkerAlertRead, markAllWorkerAlertsRead } = useAuth();
	const [editingProfile, setEditingProfile] = useState(false);
	const [pushLoading, setPushLoading] = useState(false);
	const [pushFeedback, setPushFeedback] = useState("");
	const [displayName, setDisplayName] = useState(workerProfile?.displayName || userAccount?.displayName || user?.displayName || "");
	const [workerTitle, setWorkerTitle] = useState(workerProfile?.workerTitle || "");
	const [phone, setPhone] = useState(userAccount?.phone || "");
	const [address, setAddress] = useState(userAccount?.address || "");
	const [primaryTrade, setPrimaryTrade] = useState(workerProfile?.primaryTrade || "carpenter");
	const [trades, setTrades] = useState(workerProfile?.trades || ["carpenter"]);
	const [city, setCity] = useState(workerProfile?.city || "Lahore");
	const [area, setArea] = useState(workerProfile?.area || userAccount?.defaultArea || "");
	const [baseRate, setBaseRate] = useState(workerProfile?.baseRate || 1200);
	const [experienceYears, setExperienceYears] = useState(workerProfile?.experienceYears || 2);
	const [bio, setBio] = useState(workerProfile?.bio || "");
	const [isAvailable, setIsAvailable] = useState(workerProfile?.isAvailable ?? true);
	const [profileError, setProfileError] = useState("");
	const [savingProfile, setSavingProfile] = useState(false);
	const [gpsStatus, setGpsStatus] = useState("");
	const [updatingGps, setUpdatingGps] = useState(false);
	const [onlyMyTrades, setOnlyMyTrades] = useState(true);
	const [onlyMyCity, setOnlyMyCity] = useState(false);
	const [onlyActiveAssigned, setOnlyActiveAssigned] = useState(false);
	const [localSearchQuery, setLocalSearchQuery] = useState("");
	const [highlightedJobId, setHighlightedJobId] = useState(focusedJobId);
	const [disputeJob, setDisputeJob] = useState(null);
	const [safetyJob, setSafetyJob] = useState(null);
	const [cancelModalJob, setCancelModalJob] = useState(null);
	const lastSyncedStatsRef = useRef("");
	const lastAutoPhoneRef = useRef("");
	const lastAutoAddressRef = useRef("");
	const effectiveQuery = searchQuery ?? localSearchQuery;
	const setEffectiveQuery = onSearchQueryChange ?? setLocalSearchQuery;
	useEffect(() => {
		if (focusedJobId) setHighlightedJobId(focusedJobId);
	}, [focusedJobId]);
	useEffect(() => {
		if (!highlightedJobId) return;
		const inOpen = openJobs.some((j) => j.id === highlightedJobId);
		const inAssigned = assignedJobs.some((j) => j.id === highlightedJobId);
		if (!inOpen && !inAssigned) return;
		if (inOpen) {
			if (onlyMyTrades) setOnlyMyTrades(false);
			if (onlyMyCity) setOnlyMyCity(false);
		}
		if (inAssigned && onlyActiveAssigned) setOnlyActiveAssigned(false);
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
		openJobs,
		assignedJobs,
		onlyMyTrades,
		onlyMyCity,
		onlyActiveAssigned,
		effectiveQuery,
		setEffectiveQuery
	]);
	const handleShareLiveGps = () => {
		if (!user || !workerProfile) return;
		if (!navigator.geolocation) {
			setGpsStatus("GPS is unavailable on this browser.");
			return;
		}
		setUpdatingGps(true);
		setGpsStatus("Reading GPS coordinates...");
		navigator.geolocation.getCurrentPosition(async (pos) => {
			try {
				const lat = pos.coords.latitude;
				const lng = pos.coords.longitude;
				const locationName = workerProfile.area ? `${workerProfile.area}, ${workerProfile.city}` : workerProfile.city;
				await updateWorkerLiveLocation({
					uid: user.uid,
					lat,
					lng,
					locationName
				});
				setGpsStatus(`Live GPS updated (${lat.toFixed(4)}, ${lng.toFixed(4)}).`);
			} catch (err) {
				setGpsStatus(err instanceof Error ? err.message : "Unable to save GPS coordinates.");
			} finally {
				setUpdatingGps(false);
			}
		}, () => {
			setGpsStatus("Location permission declined.");
			setUpdatingGps(false);
		}, { timeout: 8e3 });
	};
	useEffect(() => {
		if (workerProfile) {
			setDisplayName(workerProfile.displayName);
			setWorkerTitle(workerProfile.workerTitle || "");
			setPrimaryTrade(workerProfile.primaryTrade);
			setTrades(workerProfile.trades);
			setCity(workerProfile.city);
			setArea(workerProfile.area);
			setBaseRate(workerProfile.baseRate);
			setExperienceYears(workerProfile.experienceYears);
			setBio(workerProfile.bio);
			setIsAvailable(workerProfile.isAvailable);
		}
	}, [workerProfile]);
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
	}, [userAccount]);
	useEffect(() => {
		if (!user?.uid || !user.emailVerified || !workerProfile) return;
		const jobStats = computeWorkerCompletionSummary({
			jobs: assignedJobs,
			workerId: user.uid
		});
		const storedCompleted = workerProfile.completedJobsCount || 0;
		const storedCancelled = workerProfile.cancelledJobsCount || 0;
		if (jobStats.completedCount <= storedCompleted && jobStats.cancelledCount <= storedCancelled) return;
		const nextCompleted = Math.max(storedCompleted, jobStats.completedCount);
		const nextCancelled = Math.max(storedCancelled, jobStats.cancelledCount);
		const key = `${user.uid}:${nextCompleted}:${nextCancelled}`;
		if (lastSyncedStatsRef.current === key) return;
		lastSyncedStatsRef.current = key;
		syncWorkerCompletionStats({
			workerId: user.uid,
			completedJobsCount: nextCompleted,
			cancelledJobsCount: nextCancelled
		}).catch(() => {});
	}, [
		user?.uid,
		user?.emailVerified,
		workerProfile,
		assignedJobs
	]);
	const toggleExtraTrade = (id) => {
		setTrades((prev) => {
			if (prev.includes(id)) {
				if (prev.length === 1 || id === primaryTrade) return prev;
				return prev.filter((t) => t !== id);
			}
			if (prev.length >= 4) return prev;
			return [...prev, id];
		});
	};
	const handleSaveWorkerProfile = async (e) => {
		e.preventDefault();
		if (!user) return;
		setProfileError("");
		if (!user.emailVerified) {
			setProfileError("Please verify your email address (or sign in with Google) first.");
			return;
		}
		if (displayName.trim().length < 2) {
			setProfileError("Enter your name (at least 2 characters).");
			return;
		}
		if (workerTitle.trim().length < 2) {
			setProfileError("Enter your worker title (e.g. Senior Carpenter & Lock Specialist).");
			return;
		}
		if (phone.trim().length < 5) {
			setProfileError("Enter your phone number (kept private on your account).");
			return;
		}
		if (address.trim().length < 3) {
			setProfileError("Enter your home or workshop address.");
			return;
		}
		if (city.trim().length < 2 || area.trim().length < 2) {
			setProfileError("Enter both your city and neighborhood area.");
			return;
		}
		setSavingProfile(true);
		try {
			await updateUserAccount(user.uid, {
				displayName: displayName.trim(),
				phone: phone.trim(),
				defaultArea: area.trim(),
				address: address.trim(),
				accountType: userAccount?.accountType === "customer" ? "both" : userAccount?.accountType || "worker"
			});
			await upsertWorkerProfile({
				uid: user.uid,
				displayName: displayName.trim(),
				workerTitle: workerTitle.trim(),
				photoUrl: user.photoURL || "",
				primaryTrade,
				trades: trades.includes(primaryTrade) ? trades : [primaryTrade, ...trades].slice(0, 4),
				city: city.trim(),
				area: area.trim(),
				baseRate,
				experienceYears,
				bio,
				isAvailable
			});
			setEditingProfile(false);
		} catch (err) {
			setProfileError(err instanceof Error ? err.message : "Unable to save worker profile.");
		} finally {
			setSavingProfile(false);
		}
	};
	if (!workerProfile || editingProfile) return /* @__PURE__ */ jsxDEV("div", {
		className: "max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6",
		children: [
			/* @__PURE__ */ jsxDEV("div", {
				className: "space-y-1 border-b border-slate-200 pb-4",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ jsxDEV("h2", {
						className: "text-xl font-bold text-slate-900",
						children: workerProfile ? "Edit Skilled Worker Profile" : "Register as a Skilled Worker"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1378,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("span", {
						className: "font-urdu text-lg font-bold text-amber-700",
						children: "کاریگر پروفائل"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1381,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 1377,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("p", {
					className: "text-sm text-slate-600",
					children: "Add your name, worker title, email, phone number, and address. Your trade title & area appear publicly; phone, email, and street address stay private."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1383,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 1376,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ jsxDEV("form", {
				onSubmit: handleSaveWorkerProfile,
				className: "space-y-4",
				children: [
					/* @__PURE__ */ jsxDEV("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ jsxDEV("label", {
								htmlFor: "w-name",
								className: "block text-sm font-medium text-slate-700",
								children: "Full Name"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1392,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("input", {
								id: "w-name",
								value: displayName,
								onChange: (e) => setDisplayName(e.target.value),
								placeholder: "e.g. Ustad Tariq Mahmood",
								className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1395,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1391,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ jsxDEV("label", {
								htmlFor: "w-title",
								className: "block text-sm font-medium text-slate-700",
								children: "Worker Title (Who You Are)"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1405,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("input", {
								id: "w-title",
								maxLength: 80,
								value: workerTitle,
								onChange: (e) => setWorkerTitle(e.target.value),
								placeholder: "e.g. Senior Carpenter & Lock Specialist",
								className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1408,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1404,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1390,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ jsxDEV("label", {
								htmlFor: "w-email",
								className: "block text-sm font-medium text-slate-700",
								children: "Account Email (Private)"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1421,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("input", {
								id: "w-email",
								type: "email",
								readOnly: true,
								value: user?.email || userAccount?.email || "",
								className: "w-full px-3.5 py-2.5 text-sm bg-[#FAFAF9] text-slate-600 border border-slate-200 rounded-xl"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1424,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1420,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ jsxDEV("label", {
								htmlFor: "w-phone",
								className: "block text-sm font-medium text-slate-700",
								children: "Phone Number (Private)"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1434,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("input", {
								id: "w-phone",
								type: "tel",
								value: phone,
								onChange: (e) => setPhone(e.target.value),
								placeholder: "0300-1234567",
								className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1437,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1433,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1419,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ jsxDEV("label", {
							htmlFor: "w-address",
							className: "block text-sm font-medium text-slate-700",
							children: "Full Street / Shop Address (Private)"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1449,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("input", {
							id: "w-address",
							maxLength: 200,
							value: address,
							onChange: (e) => setAddress(e.target.value),
							placeholder: "e.g. Shop 4, Main Market, Gulberg III",
							className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1452,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1448,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ jsxDEV("label", {
							htmlFor: "w-primary",
							className: "block text-sm font-medium text-slate-700",
							children: "Primary Service Category"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1463,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("select", {
							id: "w-primary",
							value: primaryTrade,
							onChange: (e) => {
								const next = e.target.value;
								setPrimaryTrade(next);
								if (!trades.includes(next)) setTrades((prev) => [next, ...prev].slice(0, 4));
							},
							className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700",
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
								lineNumber: 1479,
								columnNumber: 17
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1466,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1462,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ jsxDEV("span", {
							className: "block text-sm font-medium text-slate-700",
							children: "All Services You Offer (up to 4)"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1487,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap gap-2",
							children: SERVICE_CATALOG.map((s) => {
								const active = trades.includes(s.id);
								return /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => toggleExtraTrade(s.id),
									className: `px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${active ? "bg-teal-700 text-white border-teal-700" : "bg-[#FAFAF9] text-slate-700 border-slate-200 hover:border-slate-300"}`,
									children: s.nameEn
								}, s.id, false, {
									fileName: _jsxFileName,
									lineNumber: 1494,
									columnNumber: 19
								}, this);
							})
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1490,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1486,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1.5",
							children: [
								/* @__PURE__ */ jsxDEV("label", {
									htmlFor: "w-city",
									className: "block text-sm font-medium text-slate-700",
									children: "City"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1513,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("input", {
									id: "w-city",
									list: "kaam-worker-cities",
									value: city,
									onChange: (e) => setCity(e.target.value),
									className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1516,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("datalist", {
									id: "kaam-worker-cities",
									children: POPULAR_CITIES.map((c) => /* @__PURE__ */ jsxDEV("option", { value: c }, c, false, {
										fileName: _jsxFileName,
										lineNumber: 1525,
										columnNumber: 19
									}, this))
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1523,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1512,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ jsxDEV("label", {
								htmlFor: "w-area",
								className: "block text-sm font-medium text-slate-700",
								children: "Service Neighborhood / Area"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1531,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("input", {
								id: "w-area",
								value: area,
								onChange: (e) => setArea(e.target.value),
								placeholder: "e.g. Gulberg III, Model Town",
								className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1534,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1530,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1511,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ jsxDEV("label", {
								htmlFor: "w-rate",
								className: "block text-sm font-medium text-slate-700",
								children: "Typical Starting Rate (Rs.)"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1546,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("input", {
								id: "w-rate",
								type: "number",
								min: 100,
								max: 5e5,
								value: baseRate,
								onChange: (e) => setBaseRate(Number(e.target.value) || 0),
								className: "w-full px-3.5 py-2.5 text-sm font-mono-tabular bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1549,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1545,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ jsxDEV("label", {
								htmlFor: "w-exp",
								className: "block text-sm font-medium text-slate-700",
								children: "Years of Experience"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1561,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("input", {
								id: "w-exp",
								type: "number",
								min: 0,
								max: 60,
								value: experienceYears,
								onChange: (e) => setExperienceYears(Number(e.target.value) || 0),
								className: "w-full px-3.5 py-2.5 text-sm font-mono-tabular bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1564,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1560,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1544,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ jsxDEV("label", {
							htmlFor: "w-bio",
							className: "block text-sm font-medium text-slate-700",
							children: "Short Bio / Tools & Specialties"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1577,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("textarea", {
							id: "w-bio",
							rows: 2,
							maxLength: 300,
							value: bio,
							onChange: (e) => setBio(e.target.value),
							placeholder: "e.g. Complete wood lock, wardrobe & door repair tools on motorbike.",
							className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1580,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1576,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("label", {
						className: "flex items-center gap-3 text-sm font-medium text-slate-700 cursor-pointer",
						children: [/* @__PURE__ */ jsxDEV("input", {
							type: "checkbox",
							checked: isAvailable,
							onChange: (e) => setIsAvailable(e.target.checked),
							className: "h-4 w-4 rounded border-slate-300 text-teal-700"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1592,
							columnNumber: 13
						}, this), "Show me as Available Now to customers in my area"]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1591,
						columnNumber: 11
					}, this),
					profileError && /* @__PURE__ */ jsxDEV("div", {
						className: "p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2",
						children: [/* @__PURE__ */ jsxDEV(CircleAlert, { className: "w-4 h-4 shrink-0 mt-0.5" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1603,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("span", { children: profileError }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1604,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1602,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ jsxDEV("button", {
							type: "submit",
							disabled: savingProfile,
							className: "px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold transition-colors",
							children: savingProfile ? "Saving..." : "Save Worker Profile"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1609,
							columnNumber: 13
						}, this), workerProfile && /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => setEditingProfile(false),
							className: "px-4 py-3 text-sm font-semibold text-slate-600 hover:text-slate-900",
							children: "Cancel"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1617,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1608,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 1389,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				className: "pt-4 border-t border-slate-200",
				children: /* @__PURE__ */ jsxDEV(WorkerVerificationPanel, { compact: true }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1629,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1628,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1375,
		columnNumber: 7
	}, this);
	const matchedOpenJobs = filterOpenJobsForWorker(openJobs.filter((j) => j.customerId !== user?.uid), workerProfile, onlyMyTrades, onlyMyCity);
	const visibleOpenJobs = filterTasksByKeyword(matchedOpenJobs, effectiveQuery, { activeOnly: true });
	const visibleAssignedJobs = filterTasksByKeyword(assignedJobs, effectiveQuery, { activeOnly: onlyActiveAssigned });
	const earningsSummary = computeWorkerEarningsSummary(assignedJobs);
	const completionSummary = computeWorkerCompletionSummary({
		completedJobsCount: workerProfile.completedJobsCount,
		cancelledJobsCount: workerProfile.cancelledJobsCount,
		jobs: assignedJobs,
		workerId: workerProfile.uid
	});
	const ratingInfo = formatWorkerAverageRating(workerProfile.uid, reviews);
	return /* @__PURE__ */ jsxDEV("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ jsxDEV("div", {
				className: "bg-white border border-slate-200 rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ jsxDEV("h2", {
								className: "text-xl font-bold text-slate-900",
								children: workerProfile.displayName
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1662,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV(VerifiedWorkerBadge, {
								worker: workerProfile,
								size: "sm",
								showNonVerifiedStatus: true
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1663,
								columnNumber: 13
							}, this),
							workerProfile.workerTitle && /* @__PURE__ */ jsxDEV("span", {
								className: "text-sm font-semibold text-teal-800",
								children: ["· ", workerProfile.workerTitle]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1665,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV(StarRating, {
								rating: ratingInfo.averageRating,
								reviewCount: ratingInfo.reviewCount,
								size: "sm",
								emptyLabel: "No reviews yet"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1669,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("span", {
								className: "text-xs text-slate-500",
								children: [
									"· ",
									SERVICE_BY_ID[workerProfile.primaryTrade]?.nameEn,
									" · ",
									workerProfile.area,
									",",
									" ",
									workerProfile.city
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1675,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1661,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-xs text-slate-600",
						children: [
							"Starting Rate: ",
							formatCurrencyRs(workerProfile.baseRate),
							" ·",
							" ",
							workerProfile.experienceYears,
							" yrs exp ·",
							" ",
							/* @__PURE__ */ jsxDEV("span", {
								className: "font-mono-tabular font-semibold text-slate-800",
								children: completionSummary.label
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1683,
								columnNumber: 13
							}, this),
							" ",
							"· Confirmed Earnings:",
							" ",
							/* @__PURE__ */ jsxDEV("span", {
								className: "font-mono-tabular font-bold text-teal-800",
								children: formatCurrencyRs(earningsSummary.totalEarnings)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1687,
								columnNumber: 13
							}, this),
							" ",
							"· Status:",
							" ",
							/* @__PURE__ */ jsxDEV("span", {
								className: workerProfile.isAvailable ? "text-teal-700 font-semibold" : "text-slate-600 font-semibold",
								children: workerProfile.isAvailable ? "Online & Visible" : "Offline"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1691,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1680,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 1660,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "flex flex-wrap items-center gap-2.5",
					children: [
						/* @__PURE__ */ jsxDEV("button", {
							type: "button",
							disabled: updatingGps,
							onClick: handleShareLiveGps,
							className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-teal-200 bg-teal-50 text-teal-900 hover:bg-teal-100",
							children: [/* @__PURE__ */ jsxDEV(Navigation, { className: "w-3.5 h-3.5" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1710,
								columnNumber: 13
							}, this), updatingGps ? "Updating GPS..." : "Share Live GPS"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1704,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => user && toggleWorkerAvailability(user.uid, !workerProfile.isAvailable),
							className: `px-4 py-2 rounded-xl text-xs font-semibold border transition-colors ${workerProfile.isAvailable ? "bg-teal-50 border-teal-300 text-teal-900 hover:bg-teal-100" : "bg-[#FAFAF9] border-slate-300 text-slate-800 hover:bg-white"}`,
							children: workerProfile.isAvailable ? "Go Offline" : "Go Online"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1713,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => setEditingProfile(true),
							className: "px-4 py-2 rounded-xl text-xs font-semibold border border-slate-300 bg-white hover:bg-slate-50 text-slate-800",
							children: "Edit Worker Profile"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1726,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 1703,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 1659,
				columnNumber: 7
			}, this),
			gpsStatus && /* @__PURE__ */ jsxDEV("p", {
				className: "text-xs text-teal-800 bg-teal-50 border border-teal-200 rounded-xl px-4 py-2",
				children: gpsStatus
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1737,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ jsxDEV(WorkerEarningsSummarySection, {
				workerProfile,
				currentUserId: user?.uid,
				assignedJobs
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1743,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV(WorkerVerificationPanel, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1750,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("section", {
				className: "bg-white border border-slate-200 rounded-2xl p-5 space-y-4",
				children: [
					/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-col md:flex-row md:items-center justify-between gap-4",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ jsxDEV(BellRing, { className: "w-4 h-4 text-teal-700 shrink-0" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1757,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("h3", {
										className: "text-sm font-bold text-slate-900",
										children: "Real-Time Job & Offer Push Notifications (FCM)"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1758,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("span", {
										className: `px-2 py-0.5 rounded-md text-[11px] font-semibold border ${fcmRegistration?.pushEnabled && pushPermission === "granted" ? "bg-teal-50 border-teal-200 text-teal-800" : "bg-[#FAFAF9] border-slate-200 text-slate-600"}`,
										children: fcmRegistration?.pushEnabled && pushPermission === "granted" ? fcmRegistration.token ? "FCM Token Active" : "Live SW Push Active" : pushPermission === "denied" ? "Blocked in Browser" : "Off"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1761,
										columnNumber: 15
									}, this),
									unreadWorkerNotificationCount > 0 && /* @__PURE__ */ jsxDEV("span", {
										className: "px-2 py-0.5 rounded-full bg-amber-600 text-white text-[10px] font-bold font-mono-tabular",
										children: [unreadWorkerNotificationCount, " unread"]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1777,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1756,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-600",
								children: [
									"Automatically triggers when a customer posts a new matching job in",
									" ",
									/* @__PURE__ */ jsxDEV("span", {
										className: "font-semibold text-slate-800",
										children: [
											workerProfile.area,
											", ",
											workerProfile.city
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1784,
										columnNumber: 15
									}, this),
									" ",
									"(",
									workerProfile.trades.map((tr) => SERVICE_BY_ID[tr]?.nameEn || tr).join(", "),
									"), sends a direct work request, accepts your bid, or messages you in Inbox."
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1782,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1755,
							columnNumber: 11
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap items-center gap-2 shrink-0",
							children: [/* @__PURE__ */ jsxDEV("button", {
								type: "button",
								disabled: pushLoading,
								onClick: async () => {
									setPushLoading(true);
									try {
										const res = await enableWorkerPushAlerts();
										setPushFeedback(res.message);
									} finally {
										setPushLoading(false);
									}
								},
								className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-teal-700 hover:bg-teal-800 text-white whitespace-nowrap disabled:opacity-60",
								children: [/* @__PURE__ */ jsxDEV(Bell, { className: "w-3.5 h-3.5" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1807,
									columnNumber: 15
								}, this), pushLoading ? "Enabling..." : fcmRegistration?.pushEnabled && pushPermission === "granted" ? "Refresh Push Token" : "Enable Job Push Alerts"]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1793,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								disabled: pushLoading,
								onClick: async () => {
									setPushLoading(true);
									try {
										const res = await sendTestWorkerPush();
										setPushFeedback(res.message);
									} finally {
										setPushLoading(false);
									}
								},
								className: "px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-300 bg-[#FAFAF9] hover:bg-white text-slate-800 whitespace-nowrap disabled:opacity-60",
								children: "Send Test Push"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1814,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1792,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1754,
						columnNumber: 9
					}, this),
					pushFeedback && /* @__PURE__ */ jsxDEV("p", {
						className: "text-xs text-teal-900 bg-teal-50 border border-teal-200 rounded-xl px-3.5 py-2",
						children: pushFeedback
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1834,
						columnNumber: 11
					}, this),
					workerNotifications.length > 0 && /* @__PURE__ */ jsxDEV("div", {
						className: "pt-3 border-t border-slate-200 space-y-2.5",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ jsxDEV("span", {
								className: "text-xs font-bold text-slate-800",
								children: [
									"Recent Triggered Alerts (",
									workerNotifications.length,
									")"
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1842,
								columnNumber: 15
							}, this), unreadWorkerNotificationCount > 0 && /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => void markAllWorkerAlertsRead(),
								className: "text-xs font-semibold text-teal-700 hover:underline",
								children: "Mark all read"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1846,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1841,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-56 overflow-y-auto",
							children: workerNotifications.slice(0, 6).map((alert) => /* @__PURE__ */ jsxDEV("div", {
								className: `p-3 rounded-xl border text-xs flex items-start justify-between gap-3 ${alert.read ? "bg-[#FAFAF9] border-slate-200 text-slate-600" : "bg-amber-50/60 border-amber-300 text-slate-900"}`,
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "space-y-0.5 min-w-0",
									children: [/* @__PURE__ */ jsxDEV("p", {
										className: "font-bold truncate",
										children: alert.title
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1867,
										columnNumber: 21
									}, this), /* @__PURE__ */ jsxDEV("p", {
										className: "text-[11px] text-slate-600 line-clamp-2",
										children: alert.body
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1868,
										columnNumber: 21
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1866,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("div", {
									className: "flex items-center gap-1.5 shrink-0",
									children: [alert.jobId && /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => {
											const isAssigned = assignedJobs.some((j) => j.id === alert.jobId);
											if (!alert.read) markWorkerAlertRead(alert.id);
											if (isAssigned && onOpenAssignedJob) {
												onOpenAssignedJob(alert.jobId);
												return;
											}
											setHighlightedJobId(alert.jobId);
										},
										className: "px-2 py-1 rounded-lg bg-white border border-teal-300 hover:border-teal-600 text-[11px] font-semibold text-teal-800 whitespace-nowrap",
										children: "Open Job"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1872,
										columnNumber: 23
									}, this), !alert.read && /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => void markWorkerAlertRead(alert.id),
										className: "px-2 py-1 rounded-lg bg-white border border-amber-300 hover:border-amber-500 text-[11px] font-semibold text-amber-950 whitespace-nowrap",
										children: "Mark read"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1889,
										columnNumber: 23
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1870,
									columnNumber: 19
								}, this)]
							}, alert.id, true, {
								fileName: _jsxFileName,
								lineNumber: 1858,
								columnNumber: 17
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1856,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1840,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 1753,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				className: "bg-white border border-slate-200 rounded-2xl p-4 space-y-2",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "relative flex items-center",
					children: [
						/* @__PURE__ */ jsxDEV(Search, { className: "w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1908,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("input", {
							id: "worker-task-keyword-search",
							type: "search",
							"aria-label": "Search active open and assigned tasks by description or service requirement",
							value: effectiveQuery,
							onChange: (e) => setEffectiveQuery(e.target.value),
							placeholder: "Search active tasks by description, work checklist requirement (e.g. R32 gas, leak, cabinet), or area...",
							className: "w-full pl-10 pr-20 py-2.5 text-sm bg-[#FAFAF9] border border-slate-300 rounded-xl text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-teal-700"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1909,
							columnNumber: 11
						}, this),
						effectiveQuery.trim() && /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => setEffectiveQuery(""),
							className: "absolute right-2.5 inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 rounded-lg",
							children: [/* @__PURE__ */ jsxDEV(X, { className: "w-3 h-3" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1924,
								columnNumber: 15
							}, this), "Clear"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1919,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 1907,
					columnNumber: 9
				}, this), effectiveQuery.trim() && /* @__PURE__ */ jsxDEV("p", {
					className: "text-xs text-slate-500",
					children: [
						"Showing ",
						/* @__PURE__ */ jsxDEV("span", {
							className: "font-semibold text-slate-800",
							children: visibleOpenJobs.length
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1931,
							columnNumber: 21
						}, this),
						" ",
						"open request",
						visibleOpenJobs.length === 1 ? "" : "s",
						" and",
						" ",
						/* @__PURE__ */ jsxDEV("span", {
							className: "font-semibold text-slate-800",
							children: visibleAssignedJobs.length
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1933,
							columnNumber: 13
						}, this),
						" ",
						"assigned job",
						visibleAssignedJobs.length === 1 ? "" : "s",
						" matching “",
						effectiveQuery.trim(),
						"”."
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 1930,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 1906,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-start",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "lg:col-span-7 space-y-4",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ jsxDEV("h3", {
							className: "text-lg font-bold text-slate-900",
							children: [
								"Open Work Requests (",
								visibleOpenJobs.length,
								")"
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1944,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => setOnlyMyTrades((v) => !v),
								className: `px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 ${onlyMyTrades ? "bg-teal-700 text-white border-teal-700" : "bg-white text-slate-700 border-slate-300"}`,
								children: "My Trades Only"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1948,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => setOnlyMyCity((v) => !v),
								className: `px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 ${onlyMyCity ? "bg-teal-700 text-white border-teal-700" : "bg-white text-slate-700 border-slate-300"}`,
								children: [workerProfile.city, " Only"]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1959,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1947,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1943,
						columnNumber: 11
					}, this), visibleOpenJobs.length === 0 ? /* @__PURE__ */ jsxDEV("div", {
						className: "bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-3",
						children: [
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-sm font-semibold text-slate-900",
								children: effectiveQuery.trim() ? `No active open tasks match "${effectiveQuery.trim()}"` : "No matching open jobs right now"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1975,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-600",
								children: effectiveQuery.trim() ? "Try clearing your keyword search or turning off trade/city filters to inspect all live requests." : "When a customer posts a new request in your trade, it will appear here in real time. Try turning off filters if you want to browse all open trades."
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1980,
								columnNumber: 15
							}, this),
							effectiveQuery.trim() && /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => setEffectiveQuery(""),
								className: "px-3.5 py-1.5 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg hover:bg-teal-100",
								children: "Clear search"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1986,
								columnNumber: 17
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1974,
						columnNumber: 13
					}, this) : /* @__PURE__ */ jsxDEV("div", {
						className: "space-y-4",
						children: visibleOpenJobs.map((job) => /* @__PURE__ */ jsxDEV(OpenJobBidCard, {
							job,
							worker: workerProfile,
							highlighted: highlightedJobId === job.id
						}, job.id, false, {
							fileName: _jsxFileName,
							lineNumber: 1998,
							columnNumber: 17
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1996,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 1942,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "lg:col-span-5 space-y-6",
					children: [onOpenHiredJobs ? /* @__PURE__ */ jsxDEV("section", {
						"data-testid": "worker-hired-jobs-summary",
						className: "bg-white border border-slate-200 rounded-2xl p-5 space-y-4",
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-wrap items-start justify-between gap-3",
								children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h3", {
									className: "text-base font-bold text-slate-900",
									children: "Your Hired & Assigned Jobs"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 2018,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("p", {
									className: "text-xs text-slate-600 mt-0.5",
									children: "Manage confirmed bookings, shared 4-digit PINs, Before & After AI photo verification, and completed receipts on Hired Jobs."
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 2021,
									columnNumber: 19
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 2017,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("span", {
									className: "px-2.5 py-1 rounded-lg bg-teal-50 border border-teal-200 text-xs font-bold font-mono-tabular text-teal-800 whitespace-nowrap",
									children: [
										assignedJobs.filter((j) => j.status === "accepted" || j.status === "in_progress").length,
										" ",
										"Active ·",
										" ",
										assignedJobs.filter((j) => j.status === "completed").length,
										" Done"
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 2026,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 2016,
								columnNumber: 15
							}, this),
							assignedJobs.length > 0 && /* @__PURE__ */ jsxDEV("div", {
								className: "space-y-2",
								children: assignedJobs.filter((j) => j.status === "accepted" || j.status === "in_progress").slice(0, 2).map((job) => /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => onOpenAssignedJob ? onOpenAssignedJob(job.id) : onOpenHiredJobs(),
									className: "w-full text-left p-3 rounded-xl bg-[#FAFAF9] border border-slate-200 hover:border-teal-700 flex items-center justify-between gap-3 transition-colors",
									children: [/* @__PURE__ */ jsxDEV("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ jsxDEV("p", {
											className: "text-xs font-bold text-slate-900 truncate",
											children: job.title
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 2048,
											columnNumber: 27
										}, this), /* @__PURE__ */ jsxDEV("p", {
											className: "text-[11px] text-slate-600 truncate",
											children: [
												formatNeighborhoodLabel(job),
												" · Client: ",
												job.customerName
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 2049,
											columnNumber: 27
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 2047,
										columnNumber: 25
									}, this), /* @__PURE__ */ jsxDEV("span", {
										className: "text-xs font-bold font-mono-tabular text-teal-800 shrink-0",
										children: formatCurrencyRs(job.agreedPrice)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 2053,
										columnNumber: 25
									}, this)]
								}, job.id, true, {
									fileName: _jsxFileName,
									lineNumber: 2039,
									columnNumber: 23
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 2034,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("button", {
								type: "button",
								"data-testid": "worker-open-hired-jobs-btn",
								onClick: onOpenHiredJobs,
								className: "w-full px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors",
								children: [
									"Open Hired Jobs Workspace (",
									assignedJobs.length,
									")"
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 2061,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 2012,
						columnNumber: 13
					}, this) : /* @__PURE__ */ jsxDEV("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ jsxDEV("h3", {
								className: "text-lg font-bold text-slate-900",
								children: [
									"My Assigned Jobs (",
									visibleAssignedJobs.length,
									")"
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 2073,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => setOnlyActiveAssigned((v) => !v),
								className: `px-3 py-1 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 ${onlyActiveAssigned ? "bg-teal-700 text-white border-teal-700" : "bg-white text-slate-700 border-slate-300"}`,
								children: "Active Only"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 2076,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 2072,
							columnNumber: 15
						}, this), visibleAssignedJobs.length === 0 ? /* @__PURE__ */ jsxDEV("div", {
							className: "bg-white border border-slate-200 rounded-2xl p-6 text-xs text-slate-600",
							children: effectiveQuery.trim() ? `No assigned jobs match "${effectiveQuery.trim()}".` : "Accepted offers will appear here with the customer's unlocked address and phone number."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 2089,
							columnNumber: 17
						}, this) : /* @__PURE__ */ jsxDEV("div", {
							className: "space-y-4",
							children: visibleAssignedJobs.map((job, idx) => /* @__PURE__ */ jsxDEV(AssignedJobCard, {
								job,
								jobReview: reviews.find((r) => r.jobId === job.id),
								currentUserId: user?.uid || workerProfile.uid,
								currentUserName: workerProfile.displayName || userAccount?.displayName || "Worker",
								emailVerified: Boolean(user?.emailVerified),
								highlighted: highlightedJobId === job.id,
								defaultChatOpen: highlightedJobId === job.id || idx === 0 && (job.status === "accepted" || job.status === "in_progress"),
								onMessageClient,
								onReportDispute: (selected) => setDisputeJob(selected),
								onOpenSafetyShield: (selected) => setSafetyJob(selected),
								onCancelJob: (selected) => setCancelModalJob(selected),
								onJobCompleted
							}, job.id, false, {
								fileName: _jsxFileName,
								lineNumber: 2097,
								columnNumber: 21
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 2095,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 2071,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "bg-white border border-slate-200 rounded-2xl p-5 space-y-3",
						children: /* @__PURE__ */ jsxDEV(WorkerReviewsPanel, {
							workerId: workerProfile.uid,
							reviews,
							compact: true
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 2122,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 2121,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 2010,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 1940,
				columnNumber: 7
			}, this),
			disputeJob && /* @__PURE__ */ jsxDEV(Suspense, {
				fallback: null,
				children: /* @__PURE__ */ jsxDEV(DisputeReportModal, {
					open: true,
					onClose: () => setDisputeJob(null),
					job: disputeJob,
					reporterId: user?.uid || workerProfile.uid,
					reporterName: workerProfile.displayName || userAccount?.displayName || "Worker",
					reporterRole: "worker"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 2129,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 2128,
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
					lineNumber: 2142,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 2141,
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
					lineNumber: 2153,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 2152,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1657,
		columnNumber: 5
	}, this);
}
function WorkerArrivalPinBox({ jobId, customerId, assignedWorkerId, onVerifyPin, updating, setActionError }) {
	const [pinRecord, setPinRecord] = useState(null);
	const [arrivalPinInput, setArrivalPinInput] = useState("");
	const ensuredRef = useRef(false);
	useEffect(() => {
		ensuredRef.current = false;
		const unsub = subscribeJobArrivalPin(jobId, (record) => {
			setPinRecord(record);
			if (!record && !ensuredRef.current && customerId && assignedWorkerId) {
				ensuredRef.current = true;
				ensureJobArrivalPin({
					jobId,
					customerId,
					assignedWorkerId
				}).catch(() => void 0);
			}
		}, () => setPinRecord(null));
		return () => unsub();
	}, [
		jobId,
		customerId,
		assignedWorkerId
	]);
	const activePin = pinRecord?.pin || "----";
	return /* @__PURE__ */ jsxDEV("form", {
		onSubmit: async (e) => {
			e.preventDefault();
			const check = validateArrivalPinEntry(arrivalPinInput, activePin);
			if (!check.valid) {
				setActionError(check.error || "Enter the correct 4-digit arrival PIN.");
				return;
			}
			setActionError("");
			try {
				await onVerifyPin(check.normalizedPin);
				setArrivalPinInput("");
			} catch (err) {
				setActionError(err instanceof Error ? err.message : "Invalid arrival PIN.");
			}
		},
		className: "p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2.5",
		children: [/* @__PURE__ */ jsxDEV("div", {
			className: "flex flex-wrap items-center justify-between gap-2 text-xs text-amber-950",
			children: [/* @__PURE__ */ jsxDEV("div", {
				className: "flex items-start gap-2",
				children: [/* @__PURE__ */ jsxDEV(KeyRound, { className: "w-4 h-4 text-amber-700 shrink-0 mt-0.5" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 2223,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("span", {
					className: "font-bold block",
					children: "Verify 4-Digit Arrival PIN to Start Work"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 2225,
					columnNumber: 13
				}, this), /* @__PURE__ */ jsxDEV("span", {
					className: "text-amber-900",
					children: [
						"Shared verification code with customer is",
						" ",
						/* @__PURE__ */ jsxDEV("strong", {
							className: "font-mono font-bold text-amber-950 bg-amber-100 px-1.5 py-0.5 rounded",
							children: activePin
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 2228,
							columnNumber: 15
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 2226,
					columnNumber: 13
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 2224,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 2222,
				columnNumber: 9
			}, this), /* @__PURE__ */ jsxDEV("span", {
				className: "px-2.5 py-1 bg-white border border-amber-300 rounded font-mono font-extrabold text-amber-900 text-xs tracking-wider",
				children: activePin
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 2234,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 2221,
			columnNumber: 7
		}, this), /* @__PURE__ */ jsxDEV("div", {
			className: "flex flex-wrap items-center gap-2",
			children: [/* @__PURE__ */ jsxDEV("input", {
				type: "text",
				inputMode: "numeric",
				maxLength: 4,
				"aria-label": "4-digit arrival PIN",
				value: arrivalPinInput,
				onChange: (e) => setArrivalPinInput(e.target.value.replace(/\D/g, "").slice(0, 4)),
				placeholder: "Enter PIN",
				className: "w-28 px-3 py-2 text-sm font-mono-tabular font-bold tracking-[0.2em] text-center bg-white border border-amber-300 rounded-xl focus:outline-none focus:border-teal-700"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 2239,
				columnNumber: 9
			}, this), /* @__PURE__ */ jsxDEV("button", {
				type: "submit",
				disabled: updating || arrivalPinInput.length < 4,
				className: "inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-amber-600 hover:bg-amber-700 rounded-xl disabled:opacity-60",
				children: [/* @__PURE__ */ jsxDEV(Clock, { className: "w-3.5 h-3.5" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 2254,
					columnNumber: 11
				}, this), updating ? "Verifying..." : "Verify PIN & Start Work"]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 2249,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 2238,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 2203,
		columnNumber: 5
	}, this);
}
export { AssignedJobCard, WorkerPortalPanel };
