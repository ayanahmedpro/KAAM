import { t as __exportAll } from "./rolldown-runtime-D8jQpDG7.js";
import { d as useLanguage } from "../entry-server.js";
import { Gt as getWorkerRecentReviews, J as computeRatingDistribution, St as formatReviewDateLabel, Xn as SERVICE_BY_ID } from "./kaamLogic-CZR4QLYr.js";
import { r as StarRating } from "./AcceptedJobChatPanel-DcBta3v5.js";
import { useState } from "react";
import { jsxDEV } from "react/jsx-dev-runtime";
// src/components/WorkerReviewsPanel.tsx
var WorkerReviewsPanel_exports = /* @__PURE__ */ __exportAll({ WorkerReviewsPanel: () => WorkerReviewsPanel });
var _jsxFileName = "/app/applet/src/components/WorkerReviewsPanel.tsx";
function WorkerReviewsPanel({ workerId, reviews, compact = false }) {
	const { t } = useLanguage();
	const [starFilter, setStarFilter] = useState(0);
	const { stats, buckets } = computeRatingDistribution(workerId, reviews);
	const filteredReviews = getWorkerRecentReviews(workerId, reviews, starFilter);
	return /* @__PURE__ */ jsxDEV("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ jsxDEV("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#FAFAF9] border border-slate-200",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ jsxDEV("p", {
						className: "text-xs font-semibold text-slate-500",
						children: t.reviewsTitle
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 28,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ jsxDEV("span", {
							className: "text-3xl font-extrabold font-mono-tabular text-slate-900",
							children: stats.averageRating !== null ? stats.averageRating.toFixed(1) : "—"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 30,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ jsxDEV(StarRating, {
								rating: stats.averageRating,
								reviewCount: stats.reviewCount,
								size: "md",
								showScore: false
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 34,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-600",
								children: [
									stats.reviewCount,
									" verified ",
									stats.reviewCount === 1 ? "review" : "reviews"
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 40,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 33,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 29,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 27,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "flex-1 max-w-xs space-y-1",
					children: buckets.map((bucket) => {
						const isSelected = starFilter === bucket.stars;
						return /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							disabled: bucket.count === 0 && !isSelected,
							onClick: () => setStarFilter((prev) => prev === bucket.stars ? 0 : bucket.stars),
							"aria-pressed": isSelected,
							className: `w-full flex items-center gap-2 text-[11px] rounded px-1 py-0.5 transition-colors ${isSelected ? "bg-amber-50 text-amber-900 font-semibold" : bucket.count > 0 ? "text-slate-600 hover:bg-slate-100" : "text-slate-400 cursor-default"}`,
							children: [
								/* @__PURE__ */ jsxDEV("span", {
									className: "w-7 font-mono-tabular text-right",
									children: [bucket.stars, "★"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 69,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ jsxDEV("span", {
									className: "flex-1 h-2 rounded-full bg-slate-200 overflow-hidden",
									children: /* @__PURE__ */ jsxDEV("span", {
										className: "block h-full bg-amber-400 rounded-full",
										style: { width: `${bucket.percent}%` }
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 71,
										columnNumber: 19
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 70,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ jsxDEV("span", {
									className: "w-6 font-mono-tabular text-slate-500 text-right",
									children: bucket.count
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 76,
									columnNumber: 17
								}, this)
							]
						}, bucket.stars, true, {
							fileName: _jsxFileName,
							lineNumber: 51,
							columnNumber: 15
						}, this);
					})
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 47,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 26,
				columnNumber: 7
			}, this),
			stats.reviewCount > 0 && /* @__PURE__ */ jsxDEV("div", {
				className: "flex flex-wrap items-center gap-1.5",
				role: "group",
				"aria-label": "Filter reviews by rating",
				children: [/* @__PURE__ */ jsxDEV("button", {
					type: "button",
					onClick: () => setStarFilter(0),
					"aria-pressed": starFilter === 0,
					className: `px-2.5 py-1 rounded-lg border text-xs font-semibold whitespace-nowrap ${starFilter === 0 ? "bg-teal-700 text-white border-teal-700" : "bg-[#FAFAF9] text-slate-700 border-slate-200 hover:border-slate-300"}`,
					children: [
						"All (",
						stats.reviewCount,
						")"
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 87,
					columnNumber: 11
				}, this), buckets.filter((b) => b.count > 0).map((b) => /* @__PURE__ */ jsxDEV("button", {
					type: "button",
					onClick: () => setStarFilter((prev) => prev === b.stars ? 0 : b.stars),
					"aria-pressed": starFilter === b.stars,
					className: `px-2.5 py-1 rounded-lg border text-xs font-semibold whitespace-nowrap ${starFilter === b.stars ? "bg-amber-600 text-white border-amber-600" : "bg-[#FAFAF9] text-slate-700 border-slate-200 hover:border-amber-400"}`,
					children: [
						b.stars,
						"★ (",
						b.count,
						")"
					]
				}, b.stars, true, {
					fileName: _jsxFileName,
					lineNumber: 102,
					columnNumber: 15
				}, this))]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 86,
				columnNumber: 9
			}, this),
			stats.reviewCount === 0 ? /* @__PURE__ */ jsxDEV("p", {
				className: "text-xs text-slate-500 py-2",
				children: "No customer reviews yet. Verified reviews appear here automatically after completed jobs are rated."
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 124,
				columnNumber: 9
			}, this) : filteredReviews.length === 0 ? /* @__PURE__ */ jsxDEV("div", {
				className: "py-3 flex items-center justify-between gap-2 text-xs text-slate-500",
				children: [/* @__PURE__ */ jsxDEV("span", { children: [
					"No ",
					starFilter,
					"-star reviews yet."
				] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 130,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("button", {
					type: "button",
					onClick: () => setStarFilter(0),
					className: "text-teal-700 font-semibold hover:underline",
					children: "Show all reviews"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 131,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 129,
				columnNumber: 9
			}, this) : /* @__PURE__ */ jsxDEV("div", {
				className: `space-y-3 ${compact ? "max-h-72 overflow-y-auto pr-1" : ""}`,
				children: filteredReviews.map((review) => /* @__PURE__ */ jsxDEV("article", {
					className: "p-3.5 rounded-xl bg-white border border-slate-200 space-y-2",
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-wrap items-center gap-1.5 text-xs",
								children: [
									/* @__PURE__ */ jsxDEV("span", {
										className: "font-bold text-slate-900",
										children: review.customerName
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 148,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ jsxDEV("span", {
										className: "text-slate-400",
										"aria-hidden": "true",
										children: "·"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 149,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ jsxDEV("span", {
										className: "text-slate-600",
										children: SERVICE_BY_ID[review.serviceType]?.nameEn || "Service"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 152,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ jsxDEV("span", {
										className: "text-slate-400",
										"aria-hidden": "true",
										children: "·"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 155,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ jsxDEV("span", {
										className: "text-[11px] text-slate-500",
										children: formatReviewDateLabel(review.createdAt)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 158,
										columnNumber: 19
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 147,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV(StarRating, {
								rating: review.rating,
								size: "xs",
								showCount: false
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 162,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 146,
							columnNumber: 15
						}, this),
						review.comment ? /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-slate-700 leading-relaxed",
							children: review.comment
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 165,
							columnNumber: 17
						}, this) : /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-slate-400 italic",
							children: "Rated without written comment."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 167,
							columnNumber: 17
						}, this),
						(typeof review.behaviorRating === "number" || review.behaviorComment) && /* @__PURE__ */ jsxDEV("div", {
							className: "pt-2 border-t border-slate-100 text-[11px] text-slate-600 space-y-0.5",
							children: [typeof review.behaviorRating === "number" && /* @__PURE__ */ jsxDEV("p", {
								className: "font-semibold text-teal-800 font-mono-tabular",
								children: [
									"Worker Behavior & Courtesy: ",
									review.behaviorRating,
									"/5 ★"
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 172,
								columnNumber: 21
							}, this), review.behaviorComment && /* @__PURE__ */ jsxDEV("p", {
								className: "text-slate-700",
								children: review.behaviorComment
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 177,
								columnNumber: 21
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 170,
							columnNumber: 17
						}, this)
					]
				}, review.jobId, true, {
					fileName: _jsxFileName,
					lineNumber: 142,
					columnNumber: 13
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 140,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 25,
		columnNumber: 5
	}, this);
}
export { WorkerReviewsPanel_exports as n, WorkerReviewsPanel as t };
