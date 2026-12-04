import { D as MessageSquare, H as BadgeCheck, I as CircleCheck, O as MapPin, g as UserCheck, p as X, z as Briefcase } from "../entry-server.js";
import { t as Heart } from "./heart-bVwqoP5M.js";
import { i as useAuth } from "./AuthContext-Dvs2Bg5l.js";
import { Bt as getRatedJobsByCustomerForWorker, Ct as formatWorkerAverageRating, Kt as getWorkerVerificationBadgeInfo, Wt as getUnratedCompletedJobsForWorker, Xn as SERVICE_BY_ID, Z as computeWorkerCompletionSummary, _t as formatCurrencyRs } from "./kaamLogic-CZR4QLYr.js";
import { i as JobReviewForm, r as StarRating } from "./AcceptedJobChatPanel-DcBta3v5.js";
import { t as VerifiedWorkerBadge } from "./VerifiedWorkerBadge-DcvVv_eQ.js";
import { t as WorkerReviewsPanel } from "./WorkerReviewsPanel-CFqduWMe.js";
import { useEffect, useState } from "react";
import { jsxDEV } from "react/jsx-dev-runtime";
// src/components/WorkerProfileModal.tsx
var _jsxFileName = "/app/applet/src/components/WorkerProfileModal.tsx";
function WorkerProfileModal({ worker, reviews, customerJobs = [], isPreferred, onClose, onRequestWorker, onMessageWorker }) {
	const { user, userAccount, toggleFavoriteWorkerById } = useAuth();
	const [savingFav, setSavingFav] = useState(false);
	const verifiedJobsCount = reviews.filter((r) => r.workerId === worker.uid).length;
	const completionSummary = computeWorkerCompletionSummary({
		completedJobsCount: worker.completedJobsCount,
		cancelledJobsCount: worker.cancelledJobsCount
	});
	const ratingInfo = formatWorkerAverageRating(worker.uid, reviews);
	const isFavorite = (userAccount?.favoriteWorkerIds || []).includes(worker.uid);
	const unratedCompletedJobs = getUnratedCompletedJobsForWorker(customerJobs, worker.uid, reviews, user?.uid);
	const ratedCompletedJobs = getRatedJobsByCustomerForWorker(customerJobs, worker.uid, reviews, user?.uid);
	useEffect(() => {
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [onClose]);
	const handleToggleFav = async () => {
		if (!user?.emailVerified) return;
		setSavingFav(true);
		try {
			await toggleFavoriteWorkerById(worker.uid);
		} finally {
			setSavingFav(false);
		}
	};
	return /* @__PURE__ */ jsxDEV("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": `${worker.displayName} profile and reviews`,
		className: "fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4",
		onClick: onClose,
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ jsxDEV("div", {
					className: "flex items-start justify-between gap-4 border-b border-slate-200 pb-4",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1",
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ jsxDEV("h2", {
										className: "text-xl font-bold text-slate-900",
										children: worker.displayName
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 102,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV(VerifiedWorkerBadge, {
										worker,
										size: "sm"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 103,
										columnNumber: 15
									}, this),
									worker.workerTitle && /* @__PURE__ */ jsxDEV("span", {
										className: "text-sm font-semibold text-teal-800",
										children: ["· ", worker.workerTitle]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 105,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ jsxDEV("span", {
										className: `text-xs font-semibold ${worker.isAvailable ? "text-teal-700" : "text-slate-500"}`,
										children: ["· ", worker.isAvailable ? "Available Now" : "Currently Busy"]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 107,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 101,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-wrap items-center gap-2 pt-0.5",
								children: /* @__PURE__ */ jsxDEV(StarRating, {
									rating: ratingInfo.averageRating,
									reviewCount: ratingInfo.reviewCount,
									size: "sm",
									emptyLabel: "New worker · No reviews yet"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 116,
									columnNumber: 15
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 115,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-600 flex flex-wrap items-center gap-1.5",
								children: [
									/* @__PURE__ */ jsxDEV(Briefcase, { className: "w-3.5 h-3.5 text-teal-700" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 124,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("span", { children: SERVICE_BY_ID[worker.primaryTrade]?.nameEn }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 125,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("span", {
										"aria-hidden": "true",
										children: "·"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 126,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("span", { children: [worker.experienceYears, " yrs experience"] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 127,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("span", {
										"aria-hidden": "true",
										children: "·"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 128,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV(MapPin, { className: "w-3.5 h-3.5 text-slate-400" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 129,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("span", { children: worker.locationName || `${worker.area}, ${worker.city}` }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 130,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 123,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 100,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close worker profile",
						className: "p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50",
						children: /* @__PURE__ */ jsxDEV(X, { className: "w-4 h-4" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 140,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 134,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 99,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs",
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "p-3.5 rounded-xl bg-amber-50/60 border border-amber-200 space-y-1",
							children: [/* @__PURE__ */ jsxDEV("span", {
								className: "block text-amber-900 font-medium",
								children: "Average Rating"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 146,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV(StarRating, {
								rating: ratingInfo.averageRating,
								reviewCount: ratingInfo.reviewCount,
								size: "xs",
								showCount: false,
								emptyLabel: "New"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 147,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 145,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "p-3.5 rounded-xl bg-[#FAFAF9] border border-slate-200",
							children: [/* @__PURE__ */ jsxDEV("span", {
								className: "block text-slate-500",
								children: "Typical Base Rate"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 156,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("span", {
								className: "text-base font-bold font-mono-tabular text-slate-900 block mt-0.5",
								children: formatCurrencyRs(worker.baseRate)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 157,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 155,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "p-3.5 rounded-xl bg-[#FAFAF9] border border-slate-200",
							children: [/* @__PURE__ */ jsxDEV("span", {
								className: "block text-slate-500",
								children: "Trades Offered"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 162,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("span", {
								className: "font-semibold text-slate-900 block mt-0.5",
								children: worker.trades.map((id) => SERVICE_BY_ID[id]?.nameEn || id).join(", ")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 163,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 161,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "p-3.5 rounded-xl bg-[#FAFAF9] border border-slate-200",
							children: [
								/* @__PURE__ */ jsxDEV("span", {
									className: "block text-slate-500",
									children: "Completion Rate"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 168,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("span", {
									className: "font-bold font-mono-tabular text-teal-800 inline-flex items-center gap-1 mt-0.5",
									children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-3.5 h-3.5" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 170,
										columnNumber: 15
									}, this), completionSummary.label]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 169,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("span", {
									className: "block text-[11px] font-mono-tabular text-slate-500 mt-0.5",
									children: [Math.max(verifiedJobsCount, completionSummary.completedCount), " completed"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 173,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 167,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 144,
					columnNumber: 9
				}, this),
				(() => {
					const badgeInfo = getWorkerVerificationBadgeInfo(worker);
					if (!badgeInfo.isVerified) return null;
					return /* @__PURE__ */ jsxDEV("div", {
						className: "p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5 text-xs text-emerald-900",
						children: [/* @__PURE__ */ jsxDEV(BadgeCheck, { className: "w-4 h-4 text-emerald-700 shrink-0 mt-0.5" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 184,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
							className: "font-bold",
							children: "Staff-Verified Worker Credentials"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 186,
							columnNumber: 17
						}, this), /* @__PURE__ */ jsxDEV("p", {
							className: "mt-0.5",
							children: badgeInfo.detailText
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 187,
							columnNumber: 17
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 185,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 183,
						columnNumber: 13
					}, this);
				})(),
				worker.bio && /* @__PURE__ */ jsxDEV("div", {
					className: "p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 text-xs text-slate-700 leading-relaxed",
					children: worker.bio
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 194,
					columnNumber: 11
				}, this),
				unratedCompletedJobs.length > 0 && /* @__PURE__ */ jsxDEV("section", {
					"data-testid": "worker-profile-review-section",
					"aria-label": "Leave rating and review for completed work",
					className: "space-y-2.5",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ jsxDEV("h3", {
							className: "text-sm font-bold text-slate-900",
							children: "Leave a Rating & Review for Your Completed Work"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 206,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("span", {
							className: "text-[11px] font-semibold text-teal-800",
							children: [
								unratedCompletedJobs.length,
								" ",
								unratedCompletedJobs.length === 1 ? "job ready to rate" : "jobs ready to rate"
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 209,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 205,
						columnNumber: 13
					}, this), unratedCompletedJobs.map((job) => /* @__PURE__ */ jsxDEV(JobReviewForm, {
						job,
						showJobContext: true
					}, job.id, false, {
						fileName: _jsxFileName,
						lineNumber: 215,
						columnNumber: 15
					}, this))]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 200,
					columnNumber: 11
				}, this),
				ratedCompletedJobs.length > 0 && /* @__PURE__ */ jsxDEV("div", {
					className: "p-3.5 rounded-xl bg-teal-50/70 border border-teal-200 space-y-1.5 text-xs",
					children: [/* @__PURE__ */ jsxDEV("p", {
						className: "font-bold text-teal-900",
						children: ["Your Published Feedback for ", worker.displayName]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 222,
						columnNumber: 13
					}, this), ratedCompletedJobs.map(({ job, review }) => /* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center gap-2 text-teal-900",
						children: [
							/* @__PURE__ */ jsxDEV(StarRating, {
								rating: review.rating,
								size: "xs",
								showScore: false
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 225,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("span", {
								className: "font-semibold",
								children: [job.title, ":"]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 226,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("span", {
								className: "font-bold font-mono-tabular",
								children: [review.rating, "/5"]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 227,
								columnNumber: 17
							}, this),
							review.comment && /* @__PURE__ */ jsxDEV("span", {
								className: "text-teal-800",
								children: [
									"— “",
									review.comment,
									"”"
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 228,
								columnNumber: 36
							}, this)
						]
					}, job.id, true, {
						fileName: _jsxFileName,
						lineNumber: 224,
						columnNumber: 15
					}, this))]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 221,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV(WorkerReviewsPanel, {
					workerId: worker.uid,
					reviews
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 234,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "pt-4 border-t border-slate-200 flex flex-wrap items-center justify-end gap-3",
					children: [
						user?.emailVerified && user.uid !== worker.uid && /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							disabled: savingFav,
							"aria-pressed": isFavorite,
							onClick: () => void handleToggleFav(),
							className: `inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-xl border ${isFavorite ? "bg-rose-50 border-rose-200 text-rose-800" : "bg-[#FAFAF9] border-slate-300 text-slate-700 hover:border-rose-300"}`,
							children: [/* @__PURE__ */ jsxDEV(Heart, { className: `w-3.5 h-3.5 ${isFavorite ? "fill-rose-600 text-rose-600" : ""}` }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 249,
								columnNumber: 15
							}, this), isFavorite ? "Saved Favorite" : "Save Worker"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 238,
							columnNumber: 13
						}, this),
						onMessageWorker && /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => {
								onMessageWorker(worker);
								onClose();
							},
							className: "inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-teal-900 bg-teal-50 border border-teal-200 hover:bg-teal-100 rounded-xl",
							children: [/* @__PURE__ */ jsxDEV(MessageSquare, { className: "w-3.5 h-3.5" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 262,
								columnNumber: 15
							}, this), "Message in Inbox"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 254,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => {
								onRequestWorker(worker);
								onClose();
							},
							className: "inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl",
							children: [/* @__PURE__ */ jsxDEV(UserCheck, { className: "w-3.5 h-3.5" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 274,
								columnNumber: 13
							}, this), isPreferred ? "Selected Worker" : "Request Worker"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 266,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 236,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 95,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 88,
		columnNumber: 5
	}, this);
}
export { WorkerProfileModal };
