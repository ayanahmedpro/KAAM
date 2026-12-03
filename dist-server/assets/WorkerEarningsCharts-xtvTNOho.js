import { t as createLucideIcon } from "./createLucideIcon-EzTpDrp8.js";
import { c as useTheme } from "../entry-server.js";
import { J as computeWeeklyWorkerEarnings, ht as formatCurrencyRs, pt as formatCompactRupeeTick, q as computeWeeklyPerformanceSeries } from "./kaamLogic-C7VI75V4.js";
import { useEffect, useState } from "react";
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
import { Area, AreaChart, Bar, CartesianGrid, Cell, ComposedChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChartColumn = createLucideIcon("chart-column", [
	["path", {
		d: "M3 3v16a2 2 0 0 0 2 2h16",
		key: "c24i48"
	}],
	["path", {
		d: "M18 17V9",
		key: "2bz60n"
	}],
	["path", {
		d: "M13 17V5",
		key: "1frdt8"
	}],
	["path", {
		d: "M8 17v-3",
		key: "17ska0"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var TrendingDown = createLucideIcon("trending-down", [["path", {
	d: "M16 17h6v-6",
	key: "t6n2it"
}], ["path", {
	d: "m22 17-8.5-8.5-5 5L2 7",
	key: "x473p"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var TrendingUp = createLucideIcon("trending-up", [["path", {
	d: "M16 7h6v6",
	key: "box55l"
}], ["path", {
	d: "m22 7-8.5 8.5-5-5L2 17",
	key: "1t1m79"
}]]);
// src/components/WorkerEarningsCharts.tsx
var _jsxFileName = "/app/applet/src/components/WorkerEarningsCharts.tsx";
var KAAM_GREEN = "#045a3e";
var KAAM_GREEN_SOFT = "#0d7a55";
var KAAM_AMBER = "#f59e0b";
var SLATE_TEXT = "#475569";
var GRID_STROKE = "#e2e8f0";
function BreakdownTooltip({ active, payload }) {
	if (!active || !payload || payload.length === 0 || !payload[0]?.payload) return null;
	const row = payload[0].payload;
	return /* @__PURE__ */ jsxDEV("div", {
		className: "bg-white border border-slate-200 rounded-xl shadow-lg px-3.5 py-2.5 text-xs space-y-1.5 min-w-[185px]",
		children: [
			/* @__PURE__ */ jsxDEV("p", {
				className: "font-bold text-slate-900 border-b border-slate-100 pb-1",
				children: row.titleLabel
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 68,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				className: "flex items-center justify-between gap-4",
				children: [/* @__PURE__ */ jsxDEV("span", {
					className: "inline-flex items-center gap-1.5 text-slate-600",
					children: [/* @__PURE__ */ jsxDEV("span", { className: "w-2.5 h-2.5 rounded-xs bg-[#045a3e] inline-block" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 73,
						columnNumber: 11
					}, this), "Paid"]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 72,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("span", {
					className: "font-mono-tabular font-bold text-slate-900",
					children: formatCurrencyRs(row.paidEarnings)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 76,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 71,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				className: "flex items-center justify-between gap-4",
				children: [/* @__PURE__ */ jsxDEV("span", {
					className: "inline-flex items-center gap-1.5 text-slate-600",
					children: [/* @__PURE__ */ jsxDEV("span", { className: "w-2.5 h-2.5 rounded-xs bg-amber-500 inline-block" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 82,
						columnNumber: 11
					}, this), "Pending"]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 81,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("span", {
					className: "font-mono-tabular font-semibold text-amber-800",
					children: formatCurrencyRs(row.pendingAmount)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 85,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 80,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				className: "flex items-center justify-between gap-4 border-t border-slate-100 pt-1",
				children: [/* @__PURE__ */ jsxDEV("span", {
					className: "text-slate-600",
					children: "Completed Jobs"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 90,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("span", {
					className: "font-mono-tabular font-bold text-slate-900",
					children: row.completedJobsCount
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 91,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 89,
				columnNumber: 7
			}, this),
			row.completedJobsCount > 0 && /* @__PURE__ */ jsxDEV("div", {
				className: "flex items-center justify-between gap-4 text-[11px] text-slate-500",
				children: [/* @__PURE__ */ jsxDEV("span", { children: "Avg / Job" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 97,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("span", {
					className: "font-mono-tabular font-semibold text-slate-700",
					children: formatCurrencyRs(row.avgPerJob)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 98,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 96,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 67,
		columnNumber: 5
	}, this);
}
function WeeklyTrendTooltip({ active, payload }) {
	if (!active || !payload || payload.length === 0 || !payload[0]?.payload) return null;
	const row = payload[0].payload;
	return /* @__PURE__ */ jsxDEV("div", {
		className: "bg-white border border-slate-200 rounded-xl shadow-lg px-3 py-2 text-xs space-y-1",
		children: [
			/* @__PURE__ */ jsxDEV("p", {
				className: "font-bold text-slate-900",
				children: row.titleLabel
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 120,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("p", {
				className: "font-mono-tabular text-[#045a3e] font-bold",
				children: ["Paid: ", formatCurrencyRs(row.paidEarnings)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 121,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("p", {
				className: "font-mono-tabular text-slate-600",
				children: [
					row.completedJobsCount,
					" completed ",
					row.completedJobsCount === 1 ? "job" : "jobs"
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 124,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 119,
		columnNumber: 5
	}, this);
}
function PaidBarShape(props) {
	const { x = 0, y = 0, width = 0, height = 0, fill = KAAM_GREEN_SOFT, payload } = props;
	if (width <= 0 || height <= 0) return null;
	if ((payload?.pendingAmount ?? 0) > 0) return /* @__PURE__ */ jsxDEV("rect", {
		x,
		y,
		width,
		height,
		fill
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 143,
		columnNumber: 12
	}, this);
	const r = Math.min(6, width / 2, height);
	const d = `M${x},${y + height} L${x},${y + r} Q${x},${y} ${x + r},${y} L${x + width - r},${y} Q${x + width},${y} ${x + width},${y + r} L${x + width},${y + height} Z`;
	return /* @__PURE__ */ jsxDEV("path", {
		d,
		fill
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 147,
		columnNumber: 10
	}, this);
}
function WorkerEarningsCharts({ assignedJobs, timeframe: controlledTimeframe, onTimeframeChange }) {
	const { occasionTheme, themeDef } = useTheme();
	const activeBarPrimary = occasionTheme === "simple" ? KAAM_GREEN : themeDef.primaryHex;
	const activeBarSoft = occasionTheme === "simple" ? KAAM_GREEN_SOFT : themeDef.primaryHex;
	const [internalTimeframe, setInternalTimeframe] = useState("daily-7");
	const timeframe = controlledTimeframe ?? internalTimeframe;
	const handleTimeframeSelect = (next) => {
		setInternalTimeframe(next);
		onTimeframeChange?.(next);
		setSelectedKey("");
	};
	const [metric, setMetric] = useState("earnings");
	const [selectedKey, setSelectedKey] = useState("");
	const [mounted, setMounted] = useState(false);
	useEffect(() => {
		setMounted(true);
	}, []);
	const daily7 = computeWeeklyWorkerEarnings(assignedJobs, Date.now(), 7);
	const daily14 = computeWeeklyWorkerEarnings(assignedJobs, Date.now(), 14);
	const weekly8 = computeWeeklyPerformanceSeries(assignedJobs, Date.now(), 8);
	const chartRows = timeframe === "weekly-8" ? weekly8.weeklyBuckets.map((w) => ({
		key: w.weekKey,
		axisLabel: w.weekLabel,
		titleLabel: w.rangeLabel,
		paidEarnings: w.paidEarnings,
		pendingAmount: w.pendingAmount,
		totalValue: w.totalValue,
		completedJobsCount: w.completedJobsCount,
		avgPerJob: w.avgPerJob
	})) : (timeframe === "daily-14" ? daily14 : daily7).dailyBuckets.map((d) => ({
		key: d.dateKey,
		axisLabel: timeframe === "daily-14" ? d.fullDateLabel : d.dayLabel,
		titleLabel: `${d.dayLabel}, ${d.fullDateLabel}`,
		paidEarnings: d.paidEarnings,
		pendingAmount: d.pendingAmount,
		totalValue: d.totalValue,
		completedJobsCount: d.completedJobsCount,
		avgPerJob: d.completedJobsCount > 0 ? Math.round(d.totalValue / d.completedJobsCount) : 0
	}));
	const weeklyTrendRows = weekly8.weeklyBuckets.map((w) => ({
		key: w.weekKey,
		axisLabel: w.weekLabel,
		titleLabel: w.rangeLabel,
		paidEarnings: w.paidEarnings,
		pendingAmount: w.pendingAmount,
		totalValue: w.totalValue,
		completedJobsCount: w.completedJobsCount,
		avgPerJob: w.avgPerJob
	}));
	const selectedRow = chartRows.find((r) => r.key === selectedKey) || chartRows[chartRows.length - 1];
	const activeWindowJobsCount = chartRows.reduce((sum, r) => sum + r.completedJobsCount, 0);
	const activeWindowTotalValue = chartRows.reduce((sum, r) => sum + r.totalValue, 0);
	const activeWindowPaid = chartRows.reduce((sum, r) => sum + r.paidEarnings, 0);
	const avgPerJob = weekly8.totalPeriodJobs > 0 ? Math.round((weekly8.totalPeriodPaid + weekly8.totalPeriodPending) / weekly8.totalPeriodJobs) : daily14.allTimeCompletedJobsCount > 0 ? Math.round((daily14.allTimePaidEarnings + daily14.allTimePendingPayments) / daily14.allTimeCompletedJobsCount) : 0;
	const totalEarnedAndPending = daily14.allTimePaidEarnings + daily14.allTimePendingPayments;
	const collectionRatePct = totalEarnedAndPending > 0 ? Math.round(daily14.allTimePaidEarnings / totalEarnedAndPending * 100) : 100;
	return /* @__PURE__ */ jsxDEV("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ jsxDEV("section", {
			"aria-label": "Daily and weekly earnings breakdown chart",
			"data-testid": "weekly-earnings-bar-chart",
			className: "bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-5",
			children: [
				/* @__PURE__ */ jsxDEV("div", {
					className: "flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-200 pb-4",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-0.5",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ jsxDEV(ChartColumn, { className: "w-4 h-4 text-teal-700 shrink-0" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 251,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("h3", {
								className: "text-base font-bold text-slate-900",
								children: "Daily & Weekly Performance Breakdown"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 252,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 250,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-slate-600",
							children: "Switch between daily bars (7 or 14 days) and 8-week totals, or select a bar to inspect exact Rupee payouts."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 256,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 249,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ jsxDEV("div", {
							role: "tablist",
							"aria-label": "Earnings breakdown timeframe",
							className: "inline-flex p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl gap-1",
							children: [
								/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									role: "tab",
									"data-testid": "earnings-timeframe-daily-7",
									"aria-selected": timeframe === "daily-7",
									onClick: () => handleTimeframeSelect("daily-7"),
									className: `px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${timeframe === "daily-7" ? "bg-white text-teal-800 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
									children: "Daily · 7D"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 269,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									role: "tab",
									"data-testid": "earnings-timeframe-daily-14",
									"aria-selected": timeframe === "daily-14",
									onClick: () => handleTimeframeSelect("daily-14"),
									className: `px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${timeframe === "daily-14" ? "bg-white text-teal-800 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
									children: "Daily · 14D"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 283,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									role: "tab",
									"data-testid": "earnings-timeframe-weekly-8",
									"aria-selected": timeframe === "weekly-8",
									onClick: () => handleTimeframeSelect("weekly-8"),
									className: `px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${timeframe === "weekly-8" ? "bg-white text-teal-800 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
									children: "Weekly · 8W"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 297,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 264,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("div", {
							role: "tablist",
							"aria-label": "Chart metric view",
							className: "inline-flex p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl gap-1",
							children: [/* @__PURE__ */ jsxDEV("button", {
								type: "button",
								role: "tab",
								"aria-selected": metric === "earnings",
								onClick: () => setMetric("earnings"),
								className: `px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${metric === "earnings" ? "bg-white text-teal-800 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
								children: "Earnings (Rs.)"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 319,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								role: "tab",
								"aria-selected": metric === "jobs",
								onClick: () => setMetric("jobs"),
								className: `px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${metric === "jobs" ? "bg-white text-teal-800 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
								children: "Jobs Count"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 332,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 314,
							columnNumber: 13
						}, this)]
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
				selectedRow && /* @__PURE__ */ jsxDEV("div", {
					"data-testid": "earnings-chart-day-detail",
					className: "bg-[#FAFAF9] border border-slate-200 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ jsxDEV("span", {
								className: "font-bold text-slate-900",
								children: selectedRow.titleLabel
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 356,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("span", {
								className: "text-slate-400",
								children: "·"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 357,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("span", {
								className: "font-mono-tabular text-slate-700",
								children: [
									selectedRow.completedJobsCount,
									" completed",
									" ",
									selectedRow.completedJobsCount === 1 ? "job" : "jobs"
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 358,
								columnNumber: 15
							}, this),
							selectedRow.completedJobsCount > 0 && /* @__PURE__ */ jsxDEV(Fragment, { children: [/* @__PURE__ */ jsxDEV("span", {
								className: "text-slate-400",
								children: "·"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 364,
								columnNumber: 19
							}, this), /* @__PURE__ */ jsxDEV("span", {
								className: "font-mono-tabular text-slate-600",
								children: [
									"Avg ",
									formatCurrencyRs(selectedRow.avgPerJob),
									"/job"
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 365,
								columnNumber: 19
							}, this)] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 363,
								columnNumber: 17
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 355,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center gap-4 font-mono-tabular",
						children: [/* @__PURE__ */ jsxDEV("span", {
							className: "text-teal-800 font-semibold",
							children: ["Paid: ", formatCurrencyRs(selectedRow.paidEarnings)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 372,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("span", {
							className: "text-amber-800 font-semibold",
							children: ["Pending: ", formatCurrencyRs(selectedRow.pendingAmount)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 375,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 371,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 351,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "relative bg-[#FAFAF9] border border-slate-200 rounded-xl p-3 sm:p-4",
					children: [mounted ? /* @__PURE__ */ jsxDEV("div", {
						className: "w-full h-72",
						"data-testid": "recharts-breakdown-container",
						children: /* @__PURE__ */ jsxDEV(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ jsxDEV(ComposedChart, {
								data: chartRows,
								margin: {
									top: 10,
									right: 12,
									left: -6,
									bottom: 4
								},
								onClick: (state) => {
									const activeLabel = state?.activeLabel;
									if (!activeLabel) return;
									const hit = chartRows.find((r) => r.axisLabel === String(activeLabel));
									if (hit) setSelectedKey(hit.key);
								},
								children: [
									/* @__PURE__ */ jsxDEV(CartesianGrid, {
										strokeDasharray: "3 3",
										vertical: false,
										stroke: GRID_STROKE
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 398,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ jsxDEV(XAxis, {
										dataKey: "axisLabel",
										tick: {
											fontSize: 11,
											fill: SLATE_TEXT
										},
										tickLine: false,
										axisLine: { stroke: GRID_STROKE },
										interval: timeframe === "daily-14" ? "preserveStartEnd" : 0,
										minTickGap: 16
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 403,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ jsxDEV(YAxis, {
										tickFormatter: (val) => metric === "earnings" ? formatCompactRupeeTick(val) : String(val),
										allowDecimals: metric === "earnings",
										tick: {
											fontSize: 11,
											fill: SLATE_TEXT
										},
										tickLine: false,
										axisLine: false,
										width: 42
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 411,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ jsxDEV(Tooltip, {
										content: /* @__PURE__ */ jsxDEV(BreakdownTooltip, {}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 422,
											columnNumber: 30
										}, this),
										cursor: { fill: "rgba(4, 90, 62, 0.06)" }
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 421,
										columnNumber: 19
									}, this),
									metric === "earnings" ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
										/* @__PURE__ */ jsxDEV(Bar, {
											dataKey: "paidEarnings",
											stackId: "rupees",
											name: "Paid Earnings",
											shape: /* @__PURE__ */ jsxDEV(PaidBarShape, {}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 432,
												columnNumber: 32
											}, this),
											maxBarSize: 42,
											cursor: "pointer",
											isAnimationActive: false,
											onClick: (_barData, index) => {
												const hit = chartRows[index];
												if (hit) setSelectedKey(hit.key);
											},
											children: chartRows.map((entry) => /* @__PURE__ */ jsxDEV(Cell, { fill: selectedRow?.key === entry.key ? activeBarPrimary : activeBarSoft }, `paid-${entry.key}`, false, {
												fileName: _jsxFileName,
												lineNumber: 442,
												columnNumber: 27
											}, this))
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 428,
											columnNumber: 23
										}, this),
										/* @__PURE__ */ jsxDEV(Bar, {
											dataKey: "pendingAmount",
											stackId: "rupees",
											name: "Pending Payment",
											fill: KAAM_AMBER,
											radius: [
												6,
												6,
												0,
												0
											],
											maxBarSize: 42,
											cursor: "pointer",
											isAnimationActive: false,
											onClick: (_barData, index) => {
												const hit = chartRows[index];
												if (hit) setSelectedKey(hit.key);
											}
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 450,
											columnNumber: 23
										}, this),
										timeframe === "weekly-8" && /* @__PURE__ */ jsxDEV(Line, {
											type: "monotone",
											dataKey: "totalValue",
											name: "Total Week Value",
											stroke: "#0f172a",
											strokeWidth: 2,
											dot: {
												r: 3,
												fill: "#0f172a"
											},
											activeDot: { r: 5 },
											isAnimationActive: false
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 465,
											columnNumber: 25
										}, this)
									] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 427,
										columnNumber: 21
									}, this) : /* @__PURE__ */ jsxDEV(Bar, {
										dataKey: "completedJobsCount",
										name: "Completed Jobs",
										radius: [
											6,
											6,
											0,
											0
										],
										maxBarSize: 42,
										cursor: "pointer",
										isAnimationActive: false,
										onClick: (_barData, index) => {
											const hit = chartRows[index];
											if (hit) setSelectedKey(hit.key);
										},
										children: chartRows.map((entry) => /* @__PURE__ */ jsxDEV(Cell, { fill: selectedRow?.key === entry.key ? activeBarPrimary : activeBarSoft }, `jobs-${entry.key}`, false, {
											fileName: _jsxFileName,
											lineNumber: 491,
											columnNumber: 25
										}, this))
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 478,
										columnNumber: 21
									}, this)
								]
							}, `${timeframe}-${metric}`, true, {
								fileName: _jsxFileName,
								lineNumber: 387,
								columnNumber: 17
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 386,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 385,
						columnNumber: 13
					}, this) : /* @__PURE__ */ jsxDEV("div", { className: "w-full h-72 rounded-lg bg-slate-100 animate-pulse" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 504,
						columnNumber: 13
					}, this), activeWindowJobsCount === 0 && /* @__PURE__ */ jsxDEV("div", {
						className: "mt-2 px-3 py-2 rounded-lg bg-white border border-dashed border-slate-300 text-center text-xs text-slate-600",
						children: [
							"No completed jobs recorded in this",
							" ",
							timeframe === "weekly-8" ? "8-week" : timeframe === "daily-14" ? "14-day" : "7-day",
							" ",
							"window yet. Complete a job in Worker Mode to populate daily & weekly bars."
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 508,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 383,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 px-1",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center gap-4",
						children: [
							/* @__PURE__ */ jsxDEV("span", {
								className: "inline-flex items-center gap-1.5",
								children: [/* @__PURE__ */ jsxDEV("span", {
									className: "w-3 h-3 rounded-xs inline-block",
									style: { backgroundColor: activeBarPrimary }
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 524,
									columnNumber: 15
								}, this), metric === "earnings" ? "Confirmed Paid Earnings" : "Completed Jobs"]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 523,
								columnNumber: 13
							}, this),
							metric === "earnings" && /* @__PURE__ */ jsxDEV("span", {
								className: "inline-flex items-center gap-1.5",
								children: [/* @__PURE__ */ jsxDEV("span", { className: "w-3 h-3 rounded-xs bg-amber-500 inline-block" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 532,
									columnNumber: 17
								}, this), "Pending Payment"]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 531,
								columnNumber: 15
							}, this),
							metric === "earnings" && timeframe === "weekly-8" && /* @__PURE__ */ jsxDEV("span", {
								className: "inline-flex items-center gap-1.5",
								children: [/* @__PURE__ */ jsxDEV("span", { className: "w-3.5 h-0.5 bg-slate-900 inline-block" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 538,
									columnNumber: 17
								}, this), "Weekly Total Trend"]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 537,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 522,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("span", {
						className: "font-mono-tabular text-slate-600",
						"data-testid": "earnings-window-summary",
						children: metric === "jobs" ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
							"Window Jobs:",
							" ",
							/* @__PURE__ */ jsxDEV("strong", {
								className: "text-slate-900",
								children: [activeWindowJobsCount, " completed"]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 547,
								columnNumber: 17
							}, this),
							" ",
							"(Paid: ",
							/* @__PURE__ */ jsxDEV("strong", {
								className: "text-slate-900",
								children: formatCurrencyRs(activeWindowPaid)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 550,
								columnNumber: 24
							}, this),
							")"
						] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 545,
							columnNumber: 15
						}, this) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
							"Window Paid:",
							" ",
							/* @__PURE__ */ jsxDEV("strong", {
								className: "text-slate-900",
								children: formatCurrencyRs(activeWindowPaid)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 555,
								columnNumber: 17
							}, this),
							activeWindowTotalValue > activeWindowPaid && /* @__PURE__ */ jsxDEV(Fragment, { children: [
								" ",
								"· Total:",
								" ",
								/* @__PURE__ */ jsxDEV("strong", {
									className: "text-slate-900",
									children: formatCurrencyRs(activeWindowTotalValue)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 560,
									columnNumber: 21
								}, this)
							] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 557,
								columnNumber: 19
							}, this)
						] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 553,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 543,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 521,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 243,
			columnNumber: 7
		}, this), /* @__PURE__ */ jsxDEV("div", {
			className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch",
			children: [/* @__PURE__ */ jsxDEV("section", {
				"aria-label": "8-week earnings performance over time",
				className: "lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between space-y-4",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-3",
					children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h3", {
						className: "text-base font-bold text-slate-900",
						children: "8-Week Paid Earnings Trend"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 579,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-xs text-slate-600",
						children: "Track week-over-week momentum across your last 8 calendar weeks."
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 582,
						columnNumber: 15
					}, this)] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 578,
						columnNumber: 13
					}, this), weekly8.weekOverWeekDeltaPct !== null && /* @__PURE__ */ jsxDEV("span", {
						className: `inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold font-mono-tabular border ${weekly8.weekOverWeekDeltaPct >= 0 ? "bg-teal-50 border-teal-200 text-teal-800" : "bg-amber-50 border-amber-200 text-amber-900"}`,
						children: [
							weekly8.weekOverWeekDeltaPct >= 0 ? /* @__PURE__ */ jsxDEV(TrendingUp, { className: "w-3.5 h-3.5" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 595,
								columnNumber: 19
							}, this) : /* @__PURE__ */ jsxDEV(TrendingDown, { className: "w-3.5 h-3.5" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 597,
								columnNumber: 19
							}, this),
							weekly8.weekOverWeekDeltaPct >= 0 ? "+" : "",
							weekly8.weekOverWeekDeltaPct,
							"% vs last week"
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 587,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 577,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "h-52 w-full",
					"data-testid": "recharts-weekly-trend-container",
					children: mounted ? /* @__PURE__ */ jsxDEV(ResponsiveContainer, {
						width: "100%",
						height: "100%",
						children: /* @__PURE__ */ jsxDEV(AreaChart, {
							data: weeklyTrendRows,
							margin: {
								top: 8,
								right: 10,
								left: -6,
								bottom: 2
							},
							children: [
								/* @__PURE__ */ jsxDEV("defs", { children: /* @__PURE__ */ jsxDEV("linearGradient", {
									id: "kaamWeeklyPaidGrad",
									x1: "0",
									y1: "0",
									x2: "0",
									y2: "1",
									children: [/* @__PURE__ */ jsxDEV("stop", {
										offset: "5%",
										stopColor: activeBarPrimary,
										stopOpacity: .28
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 614,
										columnNumber: 23
									}, this), /* @__PURE__ */ jsxDEV("stop", {
										offset: "95%",
										stopColor: activeBarPrimary,
										stopOpacity: .02
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 615,
										columnNumber: 23
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 613,
									columnNumber: 21
								}, this) }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 612,
									columnNumber: 19
								}, this),
								/* @__PURE__ */ jsxDEV(CartesianGrid, {
									strokeDasharray: "3 3",
									vertical: false,
									stroke: GRID_STROKE
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 618,
									columnNumber: 19
								}, this),
								/* @__PURE__ */ jsxDEV(XAxis, {
									dataKey: "axisLabel",
									tick: {
										fontSize: 11,
										fill: SLATE_TEXT
									},
									tickLine: false,
									axisLine: { stroke: GRID_STROKE },
									minTickGap: 14
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 619,
									columnNumber: 19
								}, this),
								/* @__PURE__ */ jsxDEV(YAxis, {
									tickFormatter: (v) => formatCompactRupeeTick(v),
									tick: {
										fontSize: 11,
										fill: SLATE_TEXT
									},
									tickLine: false,
									axisLine: false,
									width: 44
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 626,
									columnNumber: 19
								}, this),
								/* @__PURE__ */ jsxDEV(Tooltip, { content: /* @__PURE__ */ jsxDEV(WeeklyTrendTooltip, {}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 633,
									columnNumber: 37
								}, this) }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 633,
									columnNumber: 19
								}, this),
								/* @__PURE__ */ jsxDEV(Area, {
									type: "monotone",
									dataKey: "paidEarnings",
									stroke: activeBarPrimary,
									strokeWidth: 2.5,
									fillOpacity: 1,
									fill: "url(#kaamWeeklyPaidGrad)",
									dot: {
										r: 3,
										fill: activeBarPrimary
									},
									activeDot: { r: 5 },
									isAnimationActive: false
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 634,
									columnNumber: 19
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 608,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 607,
						columnNumber: 15
					}, this) : /* @__PURE__ */ jsxDEV("div", { className: "w-full h-52 rounded-lg bg-slate-100 animate-pulse" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 648,
						columnNumber: 15
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 605,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 573,
				columnNumber: 9
			}, this), /* @__PURE__ */ jsxDEV("section", {
				"aria-label": "Performance highlights",
				className: "lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between space-y-4",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "border-b border-slate-200 pb-3",
					children: [/* @__PURE__ */ jsxDEV("h3", {
						className: "text-base font-bold text-slate-900",
						children: "Performance Highlights"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 658,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-xs text-slate-600",
						children: "Averages and peak periods computed from your completed jobs."
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 659,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 657,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "grid grid-cols-2 gap-3 flex-1",
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "p-3.5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1",
							children: [
								/* @__PURE__ */ jsxDEV("span", {
									className: "block text-[11px] font-medium text-slate-600",
									children: "Avg. Value / Job"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 666,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("span", {
									className: "block text-lg font-bold font-mono-tabular text-slate-900",
									children: formatCurrencyRs(avgPerJob)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 669,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("span", {
									className: "block text-[11px] text-slate-500",
									children: [
										"Across ",
										weekly8.totalPeriodJobs || daily14.allTimeCompletedJobsCount,
										" jobs"
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 672,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 665,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "p-3.5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1",
							children: [
								/* @__PURE__ */ jsxDEV("span", {
									className: "block text-[11px] font-medium text-slate-600",
									children: "Collection Rate"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 678,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("span", {
									className: "block text-lg font-bold font-mono-tabular text-teal-800",
									children: [collectionRatePct, "%"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 681,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("span", {
									className: "block text-[11px] text-slate-500",
									children: "Confirmed vs pending"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 684,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 677,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "p-3.5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1",
							children: [
								/* @__PURE__ */ jsxDEV("span", {
									className: "block text-[11px] font-medium text-slate-600",
									children: "Best Day (14D)"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 690,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("span", {
									className: "block text-lg font-bold font-mono-tabular text-slate-900",
									children: formatCurrencyRs(daily14.maxDailyEarnings)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 693,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("span", {
									className: "block text-[11px] text-slate-500 truncate",
									children: "Peak daily total"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 696,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 689,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "p-3.5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1",
							children: [
								/* @__PURE__ */ jsxDEV("span", {
									className: "block text-[11px] font-medium text-slate-600",
									children: "Best Week (8W)"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 702,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("span", {
									className: "block text-lg font-bold font-mono-tabular text-teal-800",
									children: formatCurrencyRs(weekly8.bestWeekTotal)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 705,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("span", {
									className: "block text-[11px] text-slate-500 truncate",
									children: weekly8.bestWeekTotal > 0 ? weekly8.bestWeekLabel : "No completed weeks yet"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 708,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 701,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 664,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 653,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 572,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 241,
		columnNumber: 5
	}, this);
}
export { WorkerEarningsCharts };
