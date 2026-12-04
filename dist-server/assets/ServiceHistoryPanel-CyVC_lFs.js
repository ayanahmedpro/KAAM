import { I as CircleCheck, P as Clock, d as useLanguage, j as History, v as Star } from "../entry-server.js";
import { i as JobReviewForm, l as Wallet, n as PhotoGalleryStrip, u as Receipt } from "./AcceptedJobChatPanel-DcBta3v5.js";
import { t as Repeat } from "./repeat-CP6ziCVd.js";
import { confirmJobPaid } from "./firestoreService-Bi8PbcV-.js";
import { L as canRateCompletedJob, Lt as getJobServiceDisplayName, Q as computeWorkerEarningsSummary, V as computeCustomerHistorySummary, _t as formatCurrencyRs, f as PAYMENT_METHOD_LABELS } from "./kaamLogic-CZR4QLYr.js";
import { t as JobReceiptModal } from "./JobReceiptModal-81a5cGG7.js";
import { i as JobStatusTracker } from "./SuccessCheckmarkAnimation-SOEZpwkE.js";
import { t as WorkerReviewsPanel } from "./WorkerReviewsPanel-CFqduWMe.js";
import { useState } from "react";
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
// src/components/ServiceHistoryPanel.tsx
var _jsxFileName = "/app/applet/src/components/ServiceHistoryPanel.tsx";
function ServiceHistoryPanel({ customerJobs, assignedWorkerJobs, workerProfile, reviews = [] }) {
	const { t } = useLanguage();
	const workerSummary = computeWorkerEarningsSummary(assignedWorkerJobs);
	const customerSummary = computeCustomerHistorySummary(customerJobs);
	const hasWorkerContext = Boolean(workerProfile) || assignedWorkerJobs.length > 0;
	const [historyScope, setHistoryScope] = useState(hasWorkerContext && assignedWorkerJobs.length > 0 ? "worker" : "customer");
	const [payingId, setPayingId] = useState(null);
	const [receiptJob, setReceiptJob] = useState(null);
	const handleConfirmPaid = async (jobId) => {
		setPayingId(jobId);
		try {
			await confirmJobPaid(jobId);
		} finally {
			setPayingId(null);
		}
	};
	const statusText = {
		open: t.statusPending,
		accepted: t.statusAccepted,
		in_progress: t.statusInProgress,
		completed: t.statusCompleted,
		cancelled: t.statusCancelled
	};
	const completedCustomerJobs = customerJobs.filter((j) => j.status === "completed");
	return /* @__PURE__ */ jsxDEV("section", {
		className: "bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6",
		children: [
			/* @__PURE__ */ jsxDEV("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ jsxDEV(History, { className: "w-5 h-5 text-teal-700 shrink-0" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 68,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("h2", {
							className: "text-xl font-bold text-slate-900",
							children: [
								"Service History, ",
								t.completedWorksTitle,
								" & Earnings"
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 69,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 67,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-xs text-slate-500",
						children: "Real completed services recorded in Firestore, confirmed paid earnings, and verified star reviews."
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 73,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 66,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("div", {
					role: "tablist",
					"aria-label": "Service history view",
					className: "inline-flex p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl gap-1 self-start sm:self-auto",
					children: [/* @__PURE__ */ jsxDEV("button", {
						type: "button",
						role: "tab",
						"aria-selected": historyScope === "customer",
						onClick: () => setHistoryScope("customer"),
						className: `px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${historyScope === "customer" ? "bg-white text-teal-800 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
						children: [
							"Customer Requests (",
							customerJobs.length,
							")"
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 84,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						role: "tab",
						"aria-selected": historyScope === "worker",
						onClick: () => setHistoryScope("worker"),
						className: `px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${historyScope === "worker" ? "bg-white text-amber-800 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
						children: [
							"Worker Works & Earnings (",
							assignedWorkerJobs.length,
							")"
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 97,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 79,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 65,
				columnNumber: 7
			}, this),
			historyScope === "worker" ? /* @__PURE__ */ jsxDEV("div", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ jsxDEV("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "p-4 rounded-xl bg-teal-50/70 border border-teal-200 space-y-1",
								children: [
									/* @__PURE__ */ jsxDEV("div", {
										className: "flex items-center justify-between text-xs font-medium text-teal-800",
										children: [/* @__PURE__ */ jsxDEV("span", { children: "Total Confirmed Earnings" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 119,
											columnNumber: 17
										}, this), /* @__PURE__ */ jsxDEV(Wallet, { className: "w-4 h-4 text-teal-700" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 120,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 118,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-2xl font-bold font-mono-tabular text-teal-950",
										children: formatCurrencyRs(workerSummary.totalEarnings)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 122,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-teal-800",
										children: [
											"From ",
											workerSummary.paidJobsCount,
											" paid completed",
											" ",
											workerSummary.paidJobsCount === 1 ? "service" : "services"
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 125,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 117,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1",
								children: [
									/* @__PURE__ */ jsxDEV("div", {
										className: "flex items-center justify-between text-xs font-medium text-slate-600",
										children: [/* @__PURE__ */ jsxDEV("span", { children: t.completedWorksTitle }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 133,
											columnNumber: 17
										}, this), /* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-4 h-4 text-slate-500" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 134,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 132,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-2xl font-bold font-mono-tabular text-slate-900",
										children: workerSummary.completedJobs.length
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 136,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-slate-500",
										children: [workerSummary.unpaidCompletedCount, " awaiting payment confirmation"]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 139,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 131,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1",
								children: [
									/* @__PURE__ */ jsxDEV("div", {
										className: "flex items-center justify-between text-xs font-medium text-slate-600",
										children: [/* @__PURE__ */ jsxDEV("span", { children: "Pending Payment / Active" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 146,
											columnNumber: 17
										}, this), /* @__PURE__ */ jsxDEV(Clock, { className: "w-4 h-4 text-amber-600" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 147,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 145,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-2xl font-bold font-mono-tabular text-slate-900",
										children: formatCurrencyRs(workerSummary.pendingPaymentTotal)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 149,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-slate-500",
										children: [workerSummary.activeJobsCount, " currently in progress"]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 152,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 144,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 116,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ jsxDEV("h3", {
							className: "text-sm font-bold text-slate-900",
							children: [
								t.completedWorksTitle,
								" (",
								workerSummary.completedJobs.length,
								")"
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 160,
							columnNumber: 13
						}, this), workerSummary.completedJobs.length === 0 ? /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-slate-500 bg-[#FAFAF9] border border-slate-200 rounded-xl p-4",
							children: "No completed works yet. Finished jobs will appear here automatically once marked Completed."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 164,
							columnNumber: 15
						}, this) : /* @__PURE__ */ jsxDEV("div", {
							className: "grid grid-cols-1 md:grid-cols-2 gap-3",
							children: workerSummary.completedJobs.map((job) => {
								const amount = job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice;
								const isPaid = (job.paymentStatus || "unpaid") === "paid";
								return /* @__PURE__ */ jsxDEV("div", {
									className: "p-4 rounded-xl border border-slate-200 bg-[#FAFAF9] space-y-2",
									children: [/* @__PURE__ */ jsxDEV("div", {
										className: "flex items-start justify-between gap-2",
										children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("span", {
											className: "text-[11px] font-semibold text-teal-800",
											children: [
												getJobServiceDisplayName(job),
												" ·",
												" ",
												job.locationName || `${job.area}, ${job.city}`
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 180,
											columnNumber: 27
										}, this), /* @__PURE__ */ jsxDEV("h4", {
											className: "text-xs font-bold text-slate-900 mt-0.5",
											children: job.title
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 184,
											columnNumber: 27
										}, this)] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 179,
											columnNumber: 25
										}, this), /* @__PURE__ */ jsxDEV("span", {
											className: "text-xs font-bold font-mono-tabular text-slate-900",
											children: formatCurrencyRs(amount)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 186,
											columnNumber: 25
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 178,
										columnNumber: 23
									}, this), /* @__PURE__ */ jsxDEV("div", {
										className: "flex items-center justify-between text-[11px] text-slate-600",
										children: [/* @__PURE__ */ jsxDEV("span", { children: ["Client: ", job.customerName] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 191,
											columnNumber: 25
										}, this), /* @__PURE__ */ jsxDEV("span", {
											className: isPaid ? "font-semibold text-teal-700" : "font-semibold text-amber-700",
											children: isPaid ? "Paid & Verified" : "Unpaid"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 192,
											columnNumber: 25
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 190,
										columnNumber: 23
									}, this)]
								}, job.id, true, {
									fileName: _jsxFileName,
									lineNumber: 174,
									columnNumber: 21
								}, this);
							})
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 169,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 159,
						columnNumber: 11
					}, this),
					workerSummary.historyJobs.length === 0 ? /* @__PURE__ */ jsxDEV("div", {
						className: "p-6 rounded-xl bg-[#FAFAF9] border border-slate-200 text-center space-y-1.5",
						children: [/* @__PURE__ */ jsxDEV("p", {
							className: "text-sm font-semibold text-slate-900",
							children: "No worker job history yet"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 210,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-slate-600",
							children: "When customers accept your offers and pay for completed work, click “Complete & Service Paid” to record your earnings here."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 211,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 209,
						columnNumber: 13
					}, this) : /* @__PURE__ */ jsxDEV("div", {
						className: "divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden",
						children: workerSummary.historyJobs.map((job) => {
							const amount = job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice;
							const isPaid = (job.paymentStatus || "unpaid") === "paid";
							return /* @__PURE__ */ jsxDEV("div", {
								className: "p-4 bg-white space-y-3",
								children: [
									/* @__PURE__ */ jsxDEV("div", {
										className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
										children: [/* @__PURE__ */ jsxDEV("div", {
											className: "space-y-1",
											children: [
												/* @__PURE__ */ jsxDEV("div", {
													className: "text-xs text-slate-500 flex flex-wrap items-center gap-1.5",
													children: [
														/* @__PURE__ */ jsxDEV("span", {
															className: "font-semibold text-teal-800",
															children: getJobServiceDisplayName(job)
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 226,
															columnNumber: 27
														}, this),
														/* @__PURE__ */ jsxDEV("span", {
															"aria-hidden": "true",
															children: "·"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 229,
															columnNumber: 27
														}, this),
														/* @__PURE__ */ jsxDEV("span", { children: job.locationName || `${job.area}, ${job.city}` }, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 230,
															columnNumber: 27
														}, this),
														/* @__PURE__ */ jsxDEV("span", {
															"aria-hidden": "true",
															children: "·"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 231,
															columnNumber: 27
														}, this),
														/* @__PURE__ */ jsxDEV("span", { children: ["Customer: ", job.customerName] }, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 232,
															columnNumber: 27
														}, this)
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 225,
													columnNumber: 25
												}, this),
												/* @__PURE__ */ jsxDEV("h3", {
													className: "text-sm font-bold text-slate-900",
													children: job.title
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 234,
													columnNumber: 25
												}, this),
												/* @__PURE__ */ jsxDEV("p", {
													className: "text-xs text-slate-500",
													children: [
														"Status:",
														" ",
														/* @__PURE__ */ jsxDEV("span", {
															className: "font-medium text-slate-800",
															children: statusText[job.status]
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 237,
															columnNumber: 27
														}, this),
														/* @__PURE__ */ jsxDEV("span", {
															"aria-hidden": "true",
															children: " · "
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 238,
															columnNumber: 27
														}, this),
														"Payment:",
														" ",
														/* @__PURE__ */ jsxDEV("span", {
															className: isPaid ? "font-semibold text-teal-700" : "font-semibold text-amber-700",
															children: isPaid ? "Paid" : "Unpaid"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 240,
															columnNumber: 27
														}, this)
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 235,
													columnNumber: 25
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 224,
											columnNumber: 23
										}, this), /* @__PURE__ */ jsxDEV("div", {
											className: "flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0",
											children: [/* @__PURE__ */ jsxDEV("span", {
												className: "text-base font-bold font-mono-tabular text-slate-900",
												children: formatCurrencyRs(amount)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 253,
												columnNumber: 25
											}, this), /* @__PURE__ */ jsxDEV("div", {
												className: "flex flex-wrap items-center gap-2",
												children: [job.status === "completed" && !isPaid && /* @__PURE__ */ jsxDEV("button", {
													type: "button",
													disabled: payingId === job.id,
													onClick: () => handleConfirmPaid(job.id),
													className: "px-3 py-1.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg disabled:opacity-60 whitespace-nowrap",
													children: payingId === job.id ? "Updating..." : "Confirm Service Paid"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 258,
													columnNumber: 29
												}, this), job.status === "completed" && /* @__PURE__ */ jsxDEV("button", {
													type: "button",
													onClick: () => setReceiptJob(job),
													className: "inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg hover:bg-teal-100 whitespace-nowrap",
													children: [/* @__PURE__ */ jsxDEV(Receipt, { className: "w-3.5 h-3.5" }, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 273,
														columnNumber: 31
													}, this), "Receipt"]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 268,
													columnNumber: 29
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 256,
												columnNumber: 25
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 252,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 223,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ jsxDEV(JobStatusTracker, { status: job.status }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 280,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ jsxDEV(PhotoGalleryStrip, {
										photos: job.completionPhotoDataUrls,
										label: "Completion Photos"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 281,
										columnNumber: 21
									}, this)
								]
							}, job.id, true, {
								fileName: _jsxFileName,
								lineNumber: 222,
								columnNumber: 19
							}, this);
						})
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 217,
						columnNumber: 13
					}, this),
					workerProfile && /* @__PURE__ */ jsxDEV("div", {
						className: "pt-4 border-t border-slate-200",
						children: /* @__PURE__ */ jsxDEV(WorkerReviewsPanel, {
							workerId: workerProfile.uid,
							reviews
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 291,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 290,
						columnNumber: 13
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 114,
				columnNumber: 9
			}, this) : /* @__PURE__ */ jsxDEV("div", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ jsxDEV("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "p-4 rounded-xl bg-teal-50/70 border border-teal-200 space-y-1",
								children: [
									/* @__PURE__ */ jsxDEV("span", {
										className: "block text-xs font-medium text-teal-800",
										children: "Total Paid for Services"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 300,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-2xl font-bold font-mono-tabular text-teal-950",
										children: formatCurrencyRs(customerSummary.totalSpent)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 301,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-teal-800",
										children: [
											"Across ",
											customerSummary.paidCount,
											" paid",
											" ",
											customerSummary.paidCount === 1 ? "request" : "requests"
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 304,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 299,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1",
								children: [
									/* @__PURE__ */ jsxDEV("span", {
										className: "block text-xs font-medium text-slate-600",
										children: t.completedWorksTitle
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 311,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-2xl font-bold font-mono-tabular text-slate-900",
										children: customerSummary.completedCount
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 314,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-slate-500",
										children: "Finished by Kaam workers"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 317,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 310,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1",
								children: [
									/* @__PURE__ */ jsxDEV("span", {
										className: "block text-xs font-medium text-slate-600",
										children: "Active / Open Requests"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 321,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-2xl font-bold font-mono-tabular text-slate-900",
										children: customerSummary.activeOrOpenCount
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 322,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-slate-500",
										children: "Currently open or assigned"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 325,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 320,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 298,
						columnNumber: 11
					}, this),
					completedCustomerJobs.length > 0 && /* @__PURE__ */ jsxDEV("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ jsxDEV("h3", {
							className: "text-sm font-bold text-slate-900",
							children: [
								t.completedWorksTitle,
								" (",
								completedCustomerJobs.length,
								")"
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 331,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "grid grid-cols-1 md:grid-cols-2 gap-3",
							children: completedCustomerJobs.map((job) => {
								const amount = job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice;
								return /* @__PURE__ */ jsxDEV("div", {
									className: "p-4 rounded-xl border border-slate-200 bg-[#FAFAF9] space-y-1.5",
									children: [/* @__PURE__ */ jsxDEV("div", {
										className: "flex items-start justify-between gap-2",
										children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("span", {
											className: "text-[11px] font-semibold text-teal-800",
											children: [
												getJobServiceDisplayName(job),
												" ·",
												" ",
												job.locationName || `${job.area}, ${job.city}`
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 344,
											columnNumber: 27
										}, this), /* @__PURE__ */ jsxDEV("h4", {
											className: "text-xs font-bold text-slate-900",
											children: job.title
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 348,
											columnNumber: 27
										}, this)] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 343,
											columnNumber: 25
										}, this), /* @__PURE__ */ jsxDEV("span", {
											className: "text-xs font-bold font-mono-tabular text-slate-900",
											children: formatCurrencyRs(amount)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 350,
											columnNumber: 25
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 342,
										columnNumber: 23
									}, this), /* @__PURE__ */ jsxDEV("p", {
										className: "text-[11px] text-slate-600",
										children: [
											"Worker: ",
											job.assignedWorkerName || "Assigned Worker",
											" ·",
											" ",
											(job.paymentStatus || "unpaid") === "paid" ? "Paid" : "Unpaid"
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 354,
										columnNumber: 23
									}, this)]
								}, job.id, true, {
									fileName: _jsxFileName,
									lineNumber: 338,
									columnNumber: 21
								}, this);
							})
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 334,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 330,
						columnNumber: 13
					}, this),
					customerSummary.historyJobs.length === 0 ? /* @__PURE__ */ jsxDEV("div", {
						className: "p-6 rounded-xl bg-[#FAFAF9] border border-slate-200 text-center space-y-1.5",
						children: [/* @__PURE__ */ jsxDEV("p", {
							className: "text-sm font-semibold text-slate-900",
							children: "No previous service requests yet"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 367,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-slate-600",
							children: "Requests you post from the marketplace will appear here along with assigned workers and payment status."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 368,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 366,
						columnNumber: 13
					}, this) : /* @__PURE__ */ jsxDEV("div", {
						className: "divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden",
						children: customerSummary.historyJobs.map((job) => {
							const amount = job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice;
							const isPaid = (job.paymentStatus || "unpaid") === "paid";
							const existingReview = reviews.find((r) => r.jobId === job.id);
							const canRate = canRateCompletedJob(job, reviews, job.customerId);
							return /* @__PURE__ */ jsxDEV("div", {
								className: "p-4 bg-white space-y-3",
								children: [
									/* @__PURE__ */ jsxDEV("div", {
										className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
										children: [/* @__PURE__ */ jsxDEV("div", {
											className: "space-y-1",
											children: [
												/* @__PURE__ */ jsxDEV("div", {
													className: "text-xs text-slate-500 flex flex-wrap items-center gap-1.5",
													children: [
														/* @__PURE__ */ jsxDEV("span", {
															className: "font-semibold text-teal-800",
															children: getJobServiceDisplayName(job)
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 385,
															columnNumber: 27
														}, this),
														/* @__PURE__ */ jsxDEV("span", {
															"aria-hidden": "true",
															children: "·"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 388,
															columnNumber: 27
														}, this),
														/* @__PURE__ */ jsxDEV("span", { children: job.locationName || `${job.area}, ${job.city}` }, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 389,
															columnNumber: 27
														}, this),
														job.assignedWorkerName && /* @__PURE__ */ jsxDEV(Fragment, { children: [/* @__PURE__ */ jsxDEV("span", {
															"aria-hidden": "true",
															children: "·"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 392,
															columnNumber: 31
														}, this), /* @__PURE__ */ jsxDEV("span", { children: ["Worker: ", job.assignedWorkerName] }, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 393,
															columnNumber: 31
														}, this)] }, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 391,
															columnNumber: 29
														}, this)
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 384,
													columnNumber: 25
												}, this),
												/* @__PURE__ */ jsxDEV("h3", {
													className: "text-sm font-bold text-slate-900",
													children: job.title
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 397,
													columnNumber: 25
												}, this),
												/* @__PURE__ */ jsxDEV("p", {
													className: "text-xs text-slate-500",
													children: [
														"Status:",
														" ",
														/* @__PURE__ */ jsxDEV("span", {
															className: "font-medium text-slate-800",
															children: statusText[job.status]
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 400,
															columnNumber: 27
														}, this),
														/* @__PURE__ */ jsxDEV("span", {
															"aria-hidden": "true",
															children: " · "
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 401,
															columnNumber: 27
														}, this),
														"Payment:",
														" ",
														/* @__PURE__ */ jsxDEV("span", {
															className: isPaid ? "font-semibold text-teal-700" : "font-semibold text-amber-700",
															children: isPaid ? `Paid (${PAYMENT_METHOD_LABELS[job.paymentMethod || "cash"]})` : "Unpaid"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 403,
															columnNumber: 27
														}, this)
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 398,
													columnNumber: 25
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 383,
											columnNumber: 23
										}, this), /* @__PURE__ */ jsxDEV("div", {
											className: "flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0",
											children: [/* @__PURE__ */ jsxDEV("span", {
												className: "text-base font-bold font-mono-tabular text-slate-900",
												children: formatCurrencyRs(amount)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 418,
												columnNumber: 25
											}, this), /* @__PURE__ */ jsxDEV("div", {
												className: "flex flex-wrap items-center gap-2",
												children: [
													job.status === "completed" && !isPaid && /* @__PURE__ */ jsxDEV("button", {
														type: "button",
														disabled: payingId === job.id,
														onClick: () => handleConfirmPaid(job.id),
														className: "px-3 py-1.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg disabled:opacity-60 whitespace-nowrap",
														children: payingId === job.id ? "Confirming..." : "Confirm Paid"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 423,
														columnNumber: 29
													}, this),
													job.status === "completed" && /* @__PURE__ */ jsxDEV("button", {
														type: "button",
														onClick: () => setReceiptJob(job),
														className: "inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg hover:bg-teal-100 whitespace-nowrap",
														children: [/* @__PURE__ */ jsxDEV(Receipt, { className: "w-3.5 h-3.5" }, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 438,
															columnNumber: 31
														}, this), "Receipt"]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 433,
														columnNumber: 29
													}, this),
													job.assignedWorkerId && job.status === "completed" && /* @__PURE__ */ jsxDEV("a", {
														href: `/app?post=1&worker=${encodeURIComponent(job.assignedWorkerId)}`,
														className: "inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-800 bg-[#FAFAF9] border border-slate-300 rounded-lg hover:border-teal-700 whitespace-nowrap",
														children: [/* @__PURE__ */ jsxDEV(Repeat, { className: "w-3 h-3 text-teal-700" }, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 447,
															columnNumber: 31
														}, this), "Book Again"]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 443,
														columnNumber: 29
													}, this)
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 421,
												columnNumber: 25
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 417,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 382,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ jsxDEV(JobStatusTracker, { status: job.status }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 454,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ jsxDEV(PhotoGalleryStrip, {
										photos: job.completionPhotoDataUrls,
										label: "Completion Photos"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 455,
										columnNumber: 21
									}, this),
									canRate && /* @__PURE__ */ jsxDEV(JobReviewForm, { job }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 457,
										columnNumber: 33
									}, this),
									job.status === "completed" && existingReview && /* @__PURE__ */ jsxDEV("div", {
										className: "pt-2.5 border-t border-slate-200 text-xs text-slate-700 space-y-1",
										children: [/* @__PURE__ */ jsxDEV("div", {
											className: "flex items-start gap-2",
											children: [/* @__PURE__ */ jsxDEV(Star, { className: "w-3.5 h-3.5 fill-amber-500 text-amber-500 shrink-0 mt-0.5" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 462,
												columnNumber: 27
											}, this), /* @__PURE__ */ jsxDEV("span", { children: [
												"Work Quality: ",
												/* @__PURE__ */ jsxDEV("strong", { children: [existingReview.rating, "/5"] }, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 464,
													columnNumber: 43
												}, this),
												existingReview.comment ? ` — "${existingReview.comment}"` : ""
											] }, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 463,
												columnNumber: 27
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 461,
											columnNumber: 25
										}, this), (typeof existingReview.behaviorRating === "number" || existingReview.behaviorComment) && /* @__PURE__ */ jsxDEV("div", {
											className: "pl-5 text-teal-800",
											children: [
												"Behavior & Courtesy:",
												" ",
												/* @__PURE__ */ jsxDEV("strong", { children: typeof existingReview.behaviorRating === "number" ? `${existingReview.behaviorRating}/5` : "Noted" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 472,
													columnNumber: 29
												}, this),
												existingReview.behaviorComment ? ` — "${existingReview.behaviorComment}"` : ""
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 470,
											columnNumber: 27
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 460,
										columnNumber: 23
									}, this)
								]
							}, job.id, true, {
								fileName: _jsxFileName,
								lineNumber: 381,
								columnNumber: 19
							}, this);
						})
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 374,
						columnNumber: 13
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 296,
				columnNumber: 9
			}, this),
			receiptJob && /* @__PURE__ */ jsxDEV(JobReceiptModal, {
				job: receiptJob,
				onClose: () => setReceiptJob(null)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 492,
				columnNumber: 22
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 64,
		columnNumber: 5
	}, this);
}
export { ServiceHistoryPanel };
