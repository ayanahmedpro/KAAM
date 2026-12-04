import { I as CircleCheck, N as Download, P as Clock } from "../entry-server.js";
import { t as Lock } from "./lock-DESDQBHZ.js";
import { l as Wallet, u as Receipt } from "./AcceptedJobChatPanel-DcBta3v5.js";
import { confirmJobPaid } from "./firestoreService-Bi8PbcV-.js";
import { Ft as getJobCompletionTimestampMs, Lt as getJobServiceDisplayName, O as buildMonthlyEarningsReport, Q as computeWorkerEarningsSummary, R as canViewPrivateWorkerEarnings, _t as formatCurrencyRs, f as PAYMENT_METHOD_LABELS, kt as getAvailableEarningsMonths, yt as formatMonthlyEarningsCsv } from "./kaamLogic-CZR4QLYr.js";
import { t as JobReceiptModal } from "./JobReceiptModal-81a5cGG7.js";
import { useState } from "react";
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
// src/components/WorkerEarningsSummarySection.tsx
var _jsxFileName = "/app/applet/src/components/WorkerEarningsSummarySection.tsx";
function WorkerEarningsSummarySection({ workerProfile, currentUserId, assignedJobs }) {
	const monthOptions = getAvailableEarningsMonths(assignedJobs);
	const [selectedMonth, setSelectedMonth] = useState(monthOptions[0]?.key || "");
	const [showAllCompleted, setShowAllCompleted] = useState(false);
	const [confirmingJobId, setConfirmingJobId] = useState(null);
	const [paymentMethodByJob, setPaymentMethodByJob] = useState({});
	const [receiptJob, setReceiptJob] = useState(null);
	const [actionError, setActionError] = useState("");
	if (!canViewPrivateWorkerEarnings(workerProfile.uid, currentUserId)) return null;
	const activeMonthKey = monthOptions.some((m) => m.key === selectedMonth) ? selectedMonth : monthOptions[0]?.key || "";
	const earningsSummary = computeWorkerEarningsSummary(assignedJobs);
	const monthlyReport = buildMonthlyEarningsReport(assignedJobs, activeMonthKey);
	const recentCompletedJobs = showAllCompleted ? earningsSummary.completedJobs : earningsSummary.completedJobs.slice(0, 5);
	const handleDownloadMonthlyReport = () => {
		const csvContent = formatMonthlyEarningsCsv(monthlyReport, workerProfile);
		const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `kaam-earnings-${monthlyReport.monthKey}.csv`;
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		URL.revokeObjectURL(url);
	};
	const handleMarkPaid = async (jobId) => {
		setActionError("");
		setConfirmingJobId(jobId);
		try {
			await confirmJobPaid(jobId, { paymentMethod: paymentMethodByJob[jobId] || "cash" });
		} catch (err) {
			setActionError(err instanceof Error ? err.message : "Unable to record payment confirmation.");
		} finally {
			setConfirmingJobId(null);
		}
	};
	return /* @__PURE__ */ jsxDEV("section", {
		"data-testid": "worker-earnings-summary-section",
		"aria-label": "Private worker earnings summary",
		className: "bg-white border border-slate-200 rounded-2xl p-6 space-y-5",
		children: [
			/* @__PURE__ */ jsxDEV("div", {
				className: "flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ jsxDEV(Wallet, { className: "w-4 h-4 text-teal-700 shrink-0" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 98,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("h3", {
								className: "text-lg font-bold text-slate-900",
								children: "Earnings Summary"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 99,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("span", {
								className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-[#FAFAF9] border border-slate-200 text-[11px] font-semibold text-slate-700",
								children: [/* @__PURE__ */ jsxDEV(Lock, { className: "w-3 h-3 text-teal-700" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 101,
									columnNumber: 15
								}, this), "Private · Only visible to you"]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 100,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 97,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-xs text-slate-600",
						children: "Updates automatically when you mark a job Completed & Payment Received. Export any month's statement below."
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 105,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 96,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "flex flex-wrap items-center gap-2.5 shrink-0",
					children: [
						/* @__PURE__ */ jsxDEV("label", {
							htmlFor: "worker-earnings-month",
							className: "sr-only",
							children: "Select month for earnings report"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 112,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("select", {
							id: "worker-earnings-month",
							value: activeMonthKey,
							onChange: (e) => setSelectedMonth(e.target.value),
							className: "px-3 py-2 text-xs font-semibold bg-[#FAFAF9] border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:border-teal-700",
							children: monthOptions.map((m) => /* @__PURE__ */ jsxDEV("option", {
								value: m.key,
								children: [
									m.label,
									" (",
									m.completedCount,
									" jobs)"
								]
							}, m.key, true, {
								fileName: _jsxFileName,
								lineNumber: 122,
								columnNumber: 15
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 115,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: handleDownloadMonthlyReport,
							className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors whitespace-nowrap",
							children: [/* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 133,
								columnNumber: 13
							}, this), "Download Monthly Report (.csv)"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 128,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 111,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 95,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
				children: [
					/* @__PURE__ */ jsxDEV("div", {
						className: "p-4 rounded-xl bg-teal-50/70 border border-teal-200 space-y-1",
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex items-center justify-between text-xs font-medium text-teal-800",
								children: [/* @__PURE__ */ jsxDEV("span", { children: "Total Payments Received" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 143,
									columnNumber: 13
								}, this), /* @__PURE__ */ jsxDEV(Wallet, { className: "w-4 h-4 text-teal-700" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 144,
									columnNumber: 13
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 142,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								"data-testid": "worker-total-payments-received",
								className: "text-2xl font-bold font-mono-tabular text-teal-950",
								children: formatCurrencyRs(earningsSummary.totalEarnings)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 146,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-teal-800",
								children: [
									"From ",
									earningsSummary.paidJobsCount,
									" paid completed",
									" ",
									earningsSummary.paidJobsCount === 1 ? "job" : "jobs"
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 152,
								columnNumber: 11
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 141,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1",
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex items-center justify-between text-xs font-medium text-slate-600",
								children: [/* @__PURE__ */ jsxDEV("span", { children: "Total Completed Jobs" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 160,
									columnNumber: 13
								}, this), /* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-4 h-4 text-teal-700" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 161,
									columnNumber: 13
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 159,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								"data-testid": "worker-total-completed-jobs",
								className: "text-2xl font-bold font-mono-tabular text-slate-900",
								children: earningsSummary.completedJobs.length
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 163,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-500",
								children: [earningsSummary.unpaidCompletedCount, " completed awaiting payment"]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 169,
								columnNumber: 11
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 158,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1",
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex items-center justify-between text-xs font-medium text-slate-600",
								children: [/* @__PURE__ */ jsxDEV("span", { children: [monthlyReport.monthLabel, " Payments"] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 176,
									columnNumber: 13
								}, this), /* @__PURE__ */ jsxDEV(Clock, { className: "w-4 h-4 text-amber-600" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 177,
									columnNumber: 13
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 175,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-2xl font-bold font-mono-tabular text-slate-900",
								children: formatCurrencyRs(monthlyReport.totalPaymentsReceived)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 179,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-500",
								children: [
									monthlyReport.paidCount,
									" paid · ",
									monthlyReport.unpaidCount,
									" unpaid (",
									formatCurrencyRs(monthlyReport.pendingPaymentsAmount),
									")"
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 182,
								columnNumber: 11
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 174,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 140,
				columnNumber: 7
			}, this),
			actionError && /* @__PURE__ */ jsxDEV("p", {
				className: "text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2",
				children: actionError
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 190,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ jsxDEV("h4", {
						className: "text-sm font-bold text-slate-900",
						children: [
							"Recent Completed Jobs (",
							earningsSummary.completedJobs.length,
							")"
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 198,
						columnNumber: 11
					}, this), earningsSummary.completedJobs.length > 5 && /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => setShowAllCompleted((v) => !v),
						className: "text-xs font-semibold text-teal-700 hover:underline",
						children: showAllCompleted ? "Show latest 5" : `View all ${earningsSummary.completedJobs.length} completed jobs`
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 202,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 197,
					columnNumber: 9
				}, this), recentCompletedJobs.length === 0 ? /* @__PURE__ */ jsxDEV("div", {
					className: "p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 text-xs text-slate-600",
					children: [
						"No completed jobs yet. Once you finish an assigned job and click",
						" ",
						/* @__PURE__ */ jsxDEV("strong", {
							className: "font-semibold text-slate-800",
							children: "Completed & Payment Received"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 217,
							columnNumber: 13
						}, this),
						", the job count and Rupees earned will be added here automatically."
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 215,
					columnNumber: 11
				}, this) : /* @__PURE__ */ jsxDEV("div", {
					className: "divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden",
					children: recentCompletedJobs.map((job) => {
						const amount = job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice;
						const isPaid = (job.paymentStatus || "unpaid") === "paid";
						const completedMs = getJobCompletionTimestampMs(job);
						const dateLabel = completedMs ? new Date(completedMs).toLocaleDateString("en-US", {
							month: "short",
							day: "numeric",
							year: "numeric"
						}) : "Completed";
						return /* @__PURE__ */ jsxDEV("div", {
							className: "p-3.5 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "space-y-0.5 min-w-0",
								children: [
									/* @__PURE__ */ jsxDEV("div", {
										className: "text-[11px] text-slate-500 flex flex-wrap items-center gap-1.5",
										children: [
											/* @__PURE__ */ jsxDEV("span", {
												className: "font-semibold text-teal-800",
												children: getJobServiceDisplayName(job)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 243,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("span", {
												"aria-hidden": "true",
												children: "·"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 246,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("span", { children: job.locationName || `${job.area}, ${job.city}` }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 247,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("span", {
												"aria-hidden": "true",
												children: "·"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 248,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("span", { children: dateLabel }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 249,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("span", {
												"aria-hidden": "true",
												children: "·"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 250,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ jsxDEV("span", { children: PAYMENT_METHOD_LABELS[job.paymentMethod || "cash"] }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 251,
												columnNumber: 23
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 242,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-xs font-bold text-slate-900 truncate",
										children: job.title
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 253,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-[11px] text-slate-600",
										children: ["Customer: ", job.customerName]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 254,
										columnNumber: 21
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 241,
								columnNumber: 19
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-wrap items-center gap-2.5 shrink-0",
								children: [
									/* @__PURE__ */ jsxDEV("span", {
										className: "text-sm font-bold font-mono-tabular text-slate-900",
										children: formatCurrencyRs(amount)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 258,
										columnNumber: 21
									}, this),
									isPaid ? /* @__PURE__ */ jsxDEV("span", {
										className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-50 border border-teal-200 text-[11px] font-semibold text-teal-800",
										children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-3 h-3 text-teal-700" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 263,
											columnNumber: 25
										}, this), "Payment Received"]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 262,
										columnNumber: 23
									}, this) : /* @__PURE__ */ jsxDEV(Fragment, { children: [/* @__PURE__ */ jsxDEV("select", {
										"aria-label": `Payment method for ${job.title}`,
										value: paymentMethodByJob[job.id] || job.paymentMethod || "cash",
										onChange: (e) => setPaymentMethodByJob((prev) => ({
											...prev,
											[job.id]: e.target.value
										})),
										className: "px-2 py-1 text-[11px] bg-[#FAFAF9] border border-slate-300 rounded-lg",
										children: Object.keys(PAYMENT_METHOD_LABELS).map((method) => /* @__PURE__ */ jsxDEV("option", {
											value: method,
											children: PAYMENT_METHOD_LABELS[method]
										}, method, false, {
											fileName: _jsxFileName,
											lineNumber: 280,
											columnNumber: 29
										}, this))
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 268,
										columnNumber: 25
									}, this), /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										disabled: confirmingJobId === job.id,
										onClick: () => handleMarkPaid(job.id),
										className: "px-2.5 py-1 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-[11px] font-semibold disabled:opacity-60",
										children: confirmingJobId === job.id ? "Saving..." : "Mark Payment Received"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 285,
										columnNumber: 25
									}, this)] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 267,
										columnNumber: 23
									}, this),
									/* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => setReceiptJob(job),
										"aria-label": `View receipt for ${job.title}`,
										className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAFAF9] border border-slate-200 hover:border-teal-700 text-[11px] font-semibold text-slate-700",
										children: [/* @__PURE__ */ jsxDEV(Receipt, { className: "w-3 h-3 text-teal-700" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 301,
											columnNumber: 23
										}, this), "Receipt"]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 295,
										columnNumber: 21
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 257,
								columnNumber: 19
							}, this)]
						}, job.id, true, {
							fileName: _jsxFileName,
							lineNumber: 237,
							columnNumber: 17
						}, this);
					})
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 223,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 196,
				columnNumber: 7
			}, this),
			receiptJob && /* @__PURE__ */ jsxDEV(JobReceiptModal, {
				job: receiptJob,
				onClose: () => setReceiptJob(null)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 312,
				columnNumber: 22
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 89,
		columnNumber: 5
	}, this);
}
export { WorkerEarningsSummarySection as t };
