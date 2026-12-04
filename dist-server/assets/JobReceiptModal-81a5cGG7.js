import { t as __exportAll } from "./rolldown-runtime-D8jQpDG7.js";
import { N as Download, p as X } from "../entry-server.js";
import { u as Receipt } from "./AcceptedJobChatPanel-DcBta3v5.js";
import { E as buildJobReceiptHtml, Ft as getJobCompletionTimestampMs, Lt as getJobServiceDisplayName, _t as formatCurrencyRs, f as PAYMENT_METHOD_LABELS, vt as formatJobScheduleSummary } from "./kaamLogic-CZR4QLYr.js";
import { useEffect } from "react";
import { jsxDEV } from "react/jsx-dev-runtime";
// src/components/JobReceiptModal.tsx
var JobReceiptModal_exports = /* @__PURE__ */ __exportAll({ JobReceiptModal: () => JobReceiptModal });
var _jsxFileName = "/app/applet/src/components/JobReceiptModal.tsx";
function JobReceiptModal({ job, onClose }) {
	useEffect(() => {
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [onClose]);
	const amount = job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice;
	const paymentLabel = PAYMENT_METHOD_LABELS[job.paymentMethod || "cash"] || "Cash in Hand";
	const dateLabel = new Date(getJobCompletionTimestampMs(job) || Date.now()).toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric"
	});
	const handleDownloadReceipt = () => {
		const html = buildJobReceiptHtml(job);
		const blob = new Blob([html], { type: "text/html;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `kaam-receipt-${job.id}.html`;
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		URL.revokeObjectURL(url);
	};
	return /* @__PURE__ */ jsxDEV("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": `Digital receipt for ${job.title}`,
		className: "fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4",
		onClick: onClose,
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "w-full max-w-lg bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-xl max-h-[90vh] overflow-y-auto",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ jsxDEV("div", {
					className: "flex items-start justify-between gap-3 border-b border-slate-200 pb-4",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "w-9 h-9 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ jsxDEV(Receipt, { className: "w-4 h-4" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 62,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 61,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h2", {
							className: "text-base font-bold text-slate-900",
							children: "Kaam Digital Receipt"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 65,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-slate-500 font-mono-tabular",
							children: [
								job.id,
								" · ",
								dateLabel
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 66,
							columnNumber: 15
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 64,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 60,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close receipt modal",
						className: "p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900",
						children: /* @__PURE__ */ jsxDEV(X, { className: "w-4 h-4" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 77,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 71,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 59,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "p-3 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1",
						children: [
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-slate-500",
								children: "Customer"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 83,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "font-semibold text-slate-900",
								children: job.customerName || "Customer"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 84,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-slate-600",
								children: [
									job.area,
									", ",
									job.city
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 85,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 82,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "p-3 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1",
						children: [
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-slate-500",
								children: "Assigned Skilled Worker"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 90,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "font-semibold text-slate-900",
								children: job.assignedWorkerName || "Assigned Worker"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 91,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-slate-600",
								children: getJobServiceDisplayName(job)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 94,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 89,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 81,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-2 text-xs",
					children: [
						/* @__PURE__ */ jsxDEV("p", {
							className: "font-bold text-slate-900 text-sm",
							children: job.title
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 99,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("p", {
							className: "text-slate-600",
							children: ["Schedule: ", formatJobScheduleSummary(job)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 100,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("ul", {
							className: "list-disc list-inside text-slate-700 space-y-0.5",
							children: (job.scopeItems || []).map((item) => /* @__PURE__ */ jsxDEV("li", { children: item }, item, false, {
								fileName: _jsxFileName,
								lineNumber: 103,
								columnNumber: 15
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 101,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 98,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "p-4 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-0.5 text-xs",
						children: [/* @__PURE__ */ jsxDEV("p", {
							className: "font-semibold text-teal-900",
							children: job.paymentStatus === "paid" ? "Paid in Full" : "Completed · Payment Pending"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 110,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("p", {
							className: "text-teal-800",
							children: [
								"Method: ",
								paymentLabel,
								job.paymentReference ? ` · Ref: ${job.paymentReference}` : ""
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 113,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 109,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-xl font-bold font-mono-tabular text-teal-900",
						children: formatCurrencyRs(amount)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 118,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 108,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "flex flex-wrap items-center justify-end gap-2.5 pt-2",
					children: [/* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: onClose,
						className: "px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50",
						children: "Close"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 124,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: handleDownloadReceipt,
						className: "inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl",
						children: [/* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 136,
							columnNumber: 13
						}, this), "Download Receipt"]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 131,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 123,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 55,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 48,
		columnNumber: 5
	}, this);
}
export { JobReceiptModal_exports as n, JobReceiptModal as t };
