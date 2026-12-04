import { I as CircleCheck, N as Download, P as Clock, W as ArrowRight, z as Briefcase } from "../entry-server.js";
import { t as Lock } from "./lock-DESDQBHZ.js";
import { l as Wallet, u as Receipt } from "./AcceptedJobChatPanel-DcBta3v5.js";
import { confirmJobPaid } from "./firestoreService-Bi8PbcV-.js";
import { Ft as getJobCompletionTimestampMs, Lt as getJobServiceDisplayName, R as canViewPrivateWorkerEarnings, X as computeWeeklyWorkerEarnings, _t as formatCurrencyRs, f as PAYMENT_METHOD_LABELS, k as buildPeriodEarningsReport, xt as formatPeriodEarningsCsv } from "./kaamLogic-CZR4QLYr.js";
import { t as JobReceiptModal } from "./JobReceiptModal-81a5cGG7.js";
import { Suspense, lazy, useState } from "react";
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
// src/components/WorkerMyEarningsTab.tsx
var _jsxFileName = "/app/applet/src/components/WorkerMyEarningsTab.tsx";
var WorkerEarningsCharts = lazy(() => import("./WorkerEarningsCharts-VE9iNM49.js").then((m) => ({ default: m.WorkerEarningsCharts })));
function WorkerMyEarningsTab({ workerProfile, currentUserId, assignedJobs, onSwitchToWorkerMode }) {
	const [confirmingJobId, setConfirmingJobId] = useState(null);
	const [paymentMethodByJob, setPaymentMethodByJob] = useState({});
	const [actionError, setActionError] = useState("");
	const [receiptJob, setReceiptJob] = useState(null);
	const [timeframe, setTimeframe] = useState("daily-7");
	if (!workerProfile) return /* @__PURE__ */ jsxDEV("section", {
		"data-testid": "my-earnings-setup-prompt",
		className: "bg-white border border-slate-200 rounded-2xl p-8 max-w-2xl mx-auto text-center space-y-4",
		children: [
			/* @__PURE__ */ jsxDEV("div", {
				className: "w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center mx-auto",
				children: /* @__PURE__ */ jsxDEV(Wallet, { className: "w-6 h-6" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 57,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 56,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				className: "space-y-1.5",
				children: [/* @__PURE__ */ jsxDEV("h2", {
					className: "text-xl font-bold text-slate-900",
					children: "Create Your Worker Profile to Track Earnings"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 60,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("p", {
					className: "text-sm text-slate-600 max-w-md mx-auto leading-relaxed",
					children: "Once your skilled worker profile is set up, this tab displays your weekly earnings chart, completed jobs summary, and pending customer payments."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 63,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 59,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ jsxDEV("button", {
				type: "button",
				onClick: onSwitchToWorkerMode,
				className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold transition-colors",
				children: [/* @__PURE__ */ jsxDEV("span", { children: "Open Worker Mode Setup" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 73,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-4 h-4" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 74,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 68,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 52,
		columnNumber: 7
	}, this);
	if (!canViewPrivateWorkerEarnings(workerProfile.uid, currentUserId)) return null;
	const weekly = computeWeeklyWorkerEarnings(assignedJobs);
	const activePeriodReport = buildPeriodEarningsReport(assignedJobs, timeframe);
	const handleDownloadPeriodReport = () => {
		const csvContent = formatPeriodEarningsCsv(activePeriodReport, workerProfile);
		const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `kaam-earnings-${activePeriodReport.fileSlug}.csv`;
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
			setActionError(err instanceof Error ? err.message : "Unable to confirm payment receipt.");
		} finally {
			setConfirmingJobId(null);
		}
	};
	return /* @__PURE__ */ jsxDEV("div", {
		"data-testid": "worker-my-earnings-tab",
		className: "space-y-6",
		children: [
			/* @__PURE__ */ jsxDEV("div", {
				className: "bg-white border border-slate-200 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ jsxDEV(Wallet, { className: "w-5 h-5 text-teal-700 shrink-0" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 122,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("h2", {
								className: "text-xl font-bold text-slate-900",
								children: "My Earnings"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 123,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("span", {
								className: "inline-flex items-center gap-1 text-xs font-medium text-slate-500",
								children: [
									/* @__PURE__ */ jsxDEV(Lock, { className: "w-3.5 h-3.5 text-teal-700" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 125,
										columnNumber: 15
									}, this),
									"Private to ",
									workerProfile.displayName
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 124,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 121,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-xs text-slate-600",
						children: [
							"Showing ",
							activePeriodReport.periodLabel,
							" · Track completed jobs, weekly payouts, and pending customer payments."
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 129,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 120,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "flex flex-wrap items-center gap-2.5 shrink-0",
					children: [/* @__PURE__ */ jsxDEV("button", {
						type: "button",
						"data-testid": "download-earnings-report-btn",
						"aria-label": `Download Report (${activePeriodReport.periodLabel} CSV)`,
						onClick: handleDownloadPeriodReport,
						className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:border-teal-700 text-xs font-semibold text-slate-800 transition-colors whitespace-nowrap",
						children: [/* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5 text-teal-700" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 143,
							columnNumber: 13
						}, this), "Download Report"]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 136,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: onSwitchToWorkerMode,
						className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors whitespace-nowrap",
						children: [/* @__PURE__ */ jsxDEV(Briefcase, { className: "w-3.5 h-3.5" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 151,
							columnNumber: 13
						}, this), "Browse Open Jobs"]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 146,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 135,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 119,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
				children: [
					/* @__PURE__ */ jsxDEV("div", {
						className: "bg-white border border-teal-200 rounded-2xl p-5 space-y-1.5",
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex items-center justify-between text-xs font-medium text-teal-800",
								children: [/* @__PURE__ */ jsxDEV("span", { children: "Total Earnings This Week" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 161,
									columnNumber: 13
								}, this), /* @__PURE__ */ jsxDEV(Wallet, { className: "w-4 h-4 text-teal-700" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 162,
									columnNumber: 13
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 160,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								"data-testid": "earnings-tab-weekly-total",
								className: "text-2xl sm:text-3xl font-bold font-mono-tabular text-teal-950",
								children: formatCurrencyRs(weekly.weekPaidEarnings)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 164,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-600",
								children: [
									"From ",
									/* @__PURE__ */ jsxDEV("span", {
										className: "font-mono-tabular font-semibold",
										children: weekly.weekPaidJobsCount
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 171,
										columnNumber: 18
									}, this),
									" ",
									"paid ",
									weekly.weekPaidJobsCount === 1 ? "job" : "jobs",
									" · All-time:",
									" ",
									/* @__PURE__ */ jsxDEV("span", {
										className: "font-mono-tabular font-semibold text-teal-800",
										children: formatCurrencyRs(weekly.allTimePaidEarnings)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 173,
										columnNumber: 13
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 170,
								columnNumber: 11
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 159,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "bg-white border border-slate-200 rounded-2xl p-5 space-y-1.5",
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex items-center justify-between text-xs font-medium text-slate-600",
								children: [/* @__PURE__ */ jsxDEV("span", { children: "Completed Jobs (7 Days)" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 181,
									columnNumber: 13
								}, this), /* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-4 h-4 text-teal-700" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 182,
									columnNumber: 13
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 180,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								"data-testid": "earnings-tab-weekly-completed-count",
								className: "text-2xl sm:text-3xl font-bold font-mono-tabular text-slate-900",
								children: weekly.weekCompletedJobsCount
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 184,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-600",
								children: [
									"Total completed:",
									" ",
									/* @__PURE__ */ jsxDEV("span", {
										className: "font-mono-tabular font-semibold text-slate-900",
										children: weekly.allTimeCompletedJobsCount
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 192,
										columnNumber: 13
									}, this),
									" ",
									"· In progress:",
									" ",
									/* @__PURE__ */ jsxDEV("span", {
										className: "font-mono-tabular font-semibold text-slate-900",
										children: weekly.activeJobsCount
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 196,
										columnNumber: 13
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 190,
								columnNumber: 11
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 179,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: `bg-white rounded-2xl p-5 space-y-1.5 border ${weekly.allTimePendingPayments > 0 ? "border-amber-300" : "border-slate-200"}`,
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex items-center justify-between text-xs font-medium text-amber-900",
								children: [/* @__PURE__ */ jsxDEV("span", { children: "Pending Payments" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 208,
									columnNumber: 13
								}, this), /* @__PURE__ */ jsxDEV(Clock, { className: "w-4 h-4 text-amber-600" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 209,
									columnNumber: 13
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 207,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								"data-testid": "earnings-tab-pending-payments",
								className: "text-2xl sm:text-3xl font-bold font-mono-tabular text-amber-900",
								children: formatCurrencyRs(weekly.allTimePendingPayments)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 211,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-600",
								children: [
									/* @__PURE__ */ jsxDEV("span", {
										className: "font-mono-tabular font-semibold",
										children: weekly.allTimeUnpaidJobsCount
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 218,
										columnNumber: 13
									}, this),
									" ",
									"completed ",
									weekly.allTimeUnpaidJobsCount === 1 ? "job" : "jobs",
									" awaiting confirmation",
									weekly.weekPendingPayments > 0 && /* @__PURE__ */ jsxDEV(Fragment, { children: [
										" ",
										"(this week:",
										" ",
										/* @__PURE__ */ jsxDEV("span", {
											className: "font-mono-tabular font-semibold",
											children: formatCurrencyRs(weekly.weekPendingPayments)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 226,
											columnNumber: 17
										}, this),
										")"
									] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 223,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 217,
								columnNumber: 11
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 202,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 158,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV(Suspense, {
				fallback: /* @__PURE__ */ jsxDEV("div", { className: "bg-white border border-slate-200 rounded-2xl p-6 h-80 animate-pulse" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 239,
					columnNumber: 11
				}, this),
				children: /* @__PURE__ */ jsxDEV(WorkerEarningsCharts, {
					assignedJobs,
					timeframe,
					onTimeframeChange: setTimeframe
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 242,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 237,
				columnNumber: 7
			}, this),
			actionError && /* @__PURE__ */ jsxDEV("p", {
				className: "text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5",
				children: actionError
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 250,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ jsxDEV("section", {
					"aria-label": "Pending customer payments",
					className: "lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 space-y-4",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex items-center justify-between border-b border-slate-200 pb-3",
						children: [/* @__PURE__ */ jsxDEV("h3", {
							className: "text-base font-bold text-slate-900",
							children: [
								"Pending Payments (",
								weekly.pendingJobs.length,
								")"
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 262,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("span", {
							className: "font-mono-tabular text-xs font-bold text-amber-800",
							children: formatCurrencyRs(weekly.allTimePendingPayments)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 265,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 261,
						columnNumber: 11
					}, this), weekly.pendingJobs.length === 0 ? /* @__PURE__ */ jsxDEV("div", {
						className: "p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 text-xs text-slate-600",
						children: "All completed jobs have confirmed payments. Any newly completed job awaiting settlement appears here."
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 271,
						columnNumber: 13
					}, this) : /* @__PURE__ */ jsxDEV("div", {
						className: "space-y-3",
						children: weekly.pendingJobs.map((job) => {
							const amount = job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice;
							return /* @__PURE__ */ jsxDEV("div", {
								className: "p-3.5 rounded-xl bg-[#FAFAF9] border border-amber-200 space-y-2.5",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ jsxDEV("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ jsxDEV("p", {
											className: "text-xs font-bold text-slate-900 truncate",
											children: job.title
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 286,
											columnNumber: 25
										}, this), /* @__PURE__ */ jsxDEV("p", {
											className: "text-[11px] text-slate-600",
											children: [
												job.customerName,
												" · ",
												job.area,
												", ",
												job.city
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 287,
											columnNumber: 25
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 285,
										columnNumber: 23
									}, this), /* @__PURE__ */ jsxDEV("span", {
										className: "font-mono-tabular text-sm font-bold text-amber-900 shrink-0",
										children: formatCurrencyRs(amount)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 291,
										columnNumber: 23
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 284,
									columnNumber: 21
								}, this), /* @__PURE__ */ jsxDEV("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ jsxDEV("select", {
										"aria-label": `Payment method for ${job.title}`,
										value: paymentMethodByJob[job.id] || job.paymentMethod || "cash",
										onChange: (e) => setPaymentMethodByJob((prev) => ({
											...prev,
											[job.id]: e.target.value
										})),
										className: "px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg",
										children: Object.keys(PAYMENT_METHOD_LABELS).map((method) => /* @__PURE__ */ jsxDEV("option", {
											value: method,
											children: PAYMENT_METHOD_LABELS[method]
										}, method, false, {
											fileName: _jsxFileName,
											lineNumber: 309,
											columnNumber: 27
										}, this))
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 297,
										columnNumber: 23
									}, this), /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										disabled: confirmingJobId === job.id,
										onClick: () => handleMarkPaid(job.id),
										className: "flex-1 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-60 whitespace-nowrap",
										children: confirmingJobId === job.id ? "Saving..." : "Mark Paid"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 314,
										columnNumber: 23
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 296,
									columnNumber: 21
								}, this)]
							}, job.id, true, {
								fileName: _jsxFileName,
								lineNumber: 280,
								columnNumber: 19
							}, this);
						})
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 276,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 257,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("section", {
					"aria-label": "Recent completed jobs ledger",
					className: "lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 space-y-4",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex items-center justify-between border-b border-slate-200 pb-3",
						children: [/* @__PURE__ */ jsxDEV("h3", {
							className: "text-base font-bold text-slate-900",
							children: [
								"Completed Jobs Ledger (",
								weekly.recentCompletedJobs.length,
								")"
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 335,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("span", {
							className: "text-xs text-slate-500",
							children: "Latest completions"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 338,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 334,
						columnNumber: 11
					}, this), weekly.recentCompletedJobs.length === 0 ? /* @__PURE__ */ jsxDEV("div", {
						className: "p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 text-xs text-slate-600",
						children: "No completed jobs yet. Completed jobs with verified arrival PINs and agreed Rupee totals appear here with downloadable receipts."
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 342,
						columnNumber: 13
					}, this) : /* @__PURE__ */ jsxDEV("div", {
						className: "divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden",
						children: weekly.recentCompletedJobs.slice(0, 8).map((job) => {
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
													lineNumber: 367,
													columnNumber: 25
												}, this),
												/* @__PURE__ */ jsxDEV("span", {
													"aria-hidden": "true",
													children: "·"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 370,
													columnNumber: 25
												}, this),
												/* @__PURE__ */ jsxDEV("span", { children: dateLabel }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 371,
													columnNumber: 25
												}, this),
												/* @__PURE__ */ jsxDEV("span", {
													"aria-hidden": "true",
													children: "·"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 372,
													columnNumber: 25
												}, this),
												/* @__PURE__ */ jsxDEV("span", { children: PAYMENT_METHOD_LABELS[job.paymentMethod || "cash"] }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 373,
													columnNumber: 25
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 366,
											columnNumber: 23
										}, this),
										/* @__PURE__ */ jsxDEV("p", {
											className: "text-xs font-bold text-slate-900 truncate",
											children: job.title
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 375,
											columnNumber: 23
										}, this),
										/* @__PURE__ */ jsxDEV("p", {
											className: "text-[11px] text-slate-600",
											children: [
												job.customerName,
												" · ",
												job.area,
												", ",
												job.city
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 376,
											columnNumber: 23
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 365,
									columnNumber: 21
								}, this), /* @__PURE__ */ jsxDEV("div", {
									className: "flex items-center gap-2.5 shrink-0",
									children: [
										/* @__PURE__ */ jsxDEV("span", {
											className: "text-sm font-bold font-mono-tabular text-slate-900",
											children: formatCurrencyRs(amount)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 382,
											columnNumber: 23
										}, this),
										/* @__PURE__ */ jsxDEV("span", {
											className: `text-[11px] font-semibold px-2 py-0.5 rounded-md border ${isPaid ? "bg-teal-50 border-teal-200 text-teal-800" : "bg-amber-50 border-amber-200 text-amber-900"}`,
											children: isPaid ? "Paid" : "Pending"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 385,
											columnNumber: 23
										}, this),
										/* @__PURE__ */ jsxDEV("button", {
											type: "button",
											onClick: () => setReceiptJob(job),
											"aria-label": `View receipt for ${job.title}`,
											className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAFAF9] border border-slate-200 hover:border-teal-700 text-[11px] font-semibold text-slate-700",
											children: [/* @__PURE__ */ jsxDEV(Receipt, { className: "w-3 h-3 text-teal-700" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 400,
												columnNumber: 25
											}, this), "Receipt"]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 394,
											columnNumber: 23
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 381,
									columnNumber: 21
								}, this)]
							}, job.id, true, {
								fileName: _jsxFileName,
								lineNumber: 361,
								columnNumber: 19
							}, this);
						})
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 347,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 330,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 256,
				columnNumber: 7
			}, this),
			receiptJob && /* @__PURE__ */ jsxDEV(JobReceiptModal, {
				job: receiptJob,
				onClose: () => setReceiptJob(null)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 412,
				columnNumber: 22
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 117,
		columnNumber: 5
	}, this);
}
export { WorkerMyEarningsTab };
