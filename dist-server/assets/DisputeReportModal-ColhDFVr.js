import { M as CircleCheck, m as TriangleAlert, u as X } from "../entry-server.js";
import { i as Flag } from "./VerifiedWorkerBadge-BCKTyN9b.js";
import { createDisputeReport } from "./firestoreService-DPHwMBz9.js";
import { jn as validateDisputeSubmission, o as DISPUTE_CATEGORY_LABELS } from "./kaamLogic-C7VI75V4.js";
import { useState } from "react";
import { jsxDEV } from "react/jsx-dev-runtime";
// src/components/DisputeReportModal.tsx
var _jsxFileName = "/app/applet/src/components/DisputeReportModal.tsx";
var CATEGORIES = [
	"pricing_dispute",
	"no_show",
	"work_quality",
	"safety_conduct",
	"payment_issue",
	"other"
];
function DisputeReportModal({ open, onClose, job, reporterId, reporterName, reporterRole, onSubmitted }) {
	const [category, setCategory] = useState("pricing_dispute");
	const [jobTitle, setJobTitle] = useState(job?.title || "Platform Safety / Service Issue");
	const [description, setDescription] = useState("");
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState("");
	const [submittedId, setSubmittedId] = useState("");
	if (!open) return null;
	const reportedUserId = job ? reporterRole === "customer" ? job.assignedWorkerId : job.customerId : "";
	const reportedUserName = job ? reporterRole === "customer" ? job.assignedWorkerName : job.customerName : "";
	const handleSubmit = async (e) => {
		e.preventDefault();
		setError("");
		const effectiveTitle = job?.title || jobTitle;
		const validation = validateDisputeSubmission({
			jobTitle: effectiveTitle,
			category,
			description
		});
		if (!validation.valid) {
			setError(validation.error || "Please provide valid dispute details.");
			return;
		}
		setSubmitting(true);
		try {
			const disputeId = await createDisputeReport({
				jobId: job?.id || "",
				jobTitle: validation.sanitizedTitle,
				reporterId,
				reporterName,
				reporterRole,
				reportedUserId,
				reportedUserName,
				category,
				description: validation.sanitizedDescription
			});
			setSubmittedId(disputeId);
			setDescription("");
			onSubmitted?.(disputeId);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Unable to submit dispute report.");
		} finally {
			setSubmitting(false);
		}
	};
	return /* @__PURE__ */ jsxDEV("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "dispute-modal-title",
		className: "fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4",
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-xl",
			children: [/* @__PURE__ */ jsxDEV("div", {
				className: "flex items-start justify-between gap-3 border-b border-slate-200 pb-3",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "w-9 h-9 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ jsxDEV(Flag, { className: "w-4 h-4" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 104,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 103,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h2", {
						id: "dispute-modal-title",
						className: "text-base font-bold text-slate-900",
						children: "Report a Dispute or Safety Issue"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 107,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-xs text-slate-500",
						children: "Reviewed directly by verified Kaam trust & safety staff."
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 110,
						columnNumber: 15
					}, this)] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 106,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 102,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("button", {
					type: "button",
					"aria-label": "Close dispute dialog",
					onClick: onClose,
					className: "p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900",
					children: /* @__PURE__ */ jsxDEV(X, { className: "w-4 h-4" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 121,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 115,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 101,
				columnNumber: 9
			}, this), submittedId ? /* @__PURE__ */ jsxDEV("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "p-4 rounded-xl bg-teal-50 border border-teal-200 text-teal-950 flex items-start gap-3",
					children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-5 h-5 text-teal-700 shrink-0 mt-0.5" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 128,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1 text-xs",
						children: [/* @__PURE__ */ jsxDEV("p", {
							className: "font-bold text-sm",
							children: "Dispute Report Filed"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 130,
							columnNumber: 17
						}, this), /* @__PURE__ */ jsxDEV("p", { children: [
							"Reference ID: ",
							/* @__PURE__ */ jsxDEV("span", {
								className: "font-mono-tabular font-semibold",
								children: submittedId
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 132,
								columnNumber: 33
							}, this),
							". You can track staff status updates anytime on your Profile page."
						] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 131,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 129,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 127,
					columnNumber: 13
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "flex justify-end",
					children: /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: onClose,
						className: "px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold",
						children: "Done"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 138,
						columnNumber: 15
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 137,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 126,
				columnNumber: 11
			}, this) : /* @__PURE__ */ jsxDEV("form", {
				onSubmit: handleSubmit,
				className: "space-y-4",
				children: [
					job ? /* @__PURE__ */ jsxDEV("div", {
						className: "p-3 rounded-xl bg-[#FAFAF9] border border-slate-200 text-xs space-y-0.5",
						children: [/* @__PURE__ */ jsxDEV("p", {
							className: "font-semibold text-slate-900",
							children: job.title
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 151,
							columnNumber: 17
						}, this), /* @__PURE__ */ jsxDEV("p", {
							className: "text-slate-600",
							children: reportedUserName ? `Reported party: ${reportedUserName}` : `Job ID: ${job.id}`
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 152,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 150,
						columnNumber: 15
					}, this) : /* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ jsxDEV("label", {
							htmlFor: "dispute-subject",
							className: "block text-xs font-semibold text-slate-700",
							children: "Subject / Related Booking"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 160,
							columnNumber: 17
						}, this), /* @__PURE__ */ jsxDEV("input", {
							id: "dispute-subject",
							maxLength: 120,
							value: jobTitle,
							onChange: (e) => setJobTitle(e.target.value),
							placeholder: "e.g. Plumber pricing overcharge or misconduct",
							className: "w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 163,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 159,
						columnNumber: 15
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ jsxDEV("label", {
							htmlFor: "dispute-category",
							className: "block text-xs font-semibold text-slate-700",
							children: "Issue Category"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 175,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("select", {
							id: "dispute-category",
							value: category,
							onChange: (e) => setCategory(e.target.value),
							className: "w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700",
							children: CATEGORIES.map((cat) => /* @__PURE__ */ jsxDEV("option", {
								value: cat,
								children: DISPUTE_CATEGORY_LABELS[cat]
							}, cat, false, {
								fileName: _jsxFileName,
								lineNumber: 185,
								columnNumber: 19
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 178,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 174,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ jsxDEV("label", {
							htmlFor: "dispute-desc",
							className: "block text-xs font-semibold text-slate-700",
							children: "What happened? (minimum 10 characters)"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 193,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("textarea", {
							id: "dispute-desc",
							rows: 4,
							maxLength: 800,
							value: description,
							onChange: (e) => setDescription(e.target.value),
							placeholder: "Describe dates, agreed price vs charged amount, safety concerns, or no-show details...",
							className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 196,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 192,
						columnNumber: 13
					}, this),
					error && /* @__PURE__ */ jsxDEV("div", {
						role: "alert",
						className: "p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2",
						children: [/* @__PURE__ */ jsxDEV(TriangleAlert, { className: "w-4 h-4 shrink-0 mt-0.5" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 212,
							columnNumber: 17
						}, this), /* @__PURE__ */ jsxDEV("span", { children: error }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 213,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 208,
						columnNumber: 15
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "flex items-center justify-end gap-2.5 pt-1",
						children: [/* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: onClose,
							className: "px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700",
							children: "Cancel"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 218,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "submit",
							disabled: submitting,
							className: "px-4 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold disabled:opacity-60",
							children: submitting ? "Submitting Report..." : "Submit Dispute Report"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 225,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 217,
						columnNumber: 13
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 148,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 100,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 94,
		columnNumber: 5
	}, this);
}
export { DisputeReportModal };
