import { L as CircleAlert, d as useLanguage, p as X } from "../entry-server.js";
import { t as CircleX } from "./circle-x-C-4x5nMe.js";
import { cancelJobWithReason } from "./firestoreService-Bi8PbcV-.js";
import { Pn as validateCancellationReason, a as CUSTOMER_CANCELLATION_REASONS, g as WORKER_CANCELLATION_REASONS } from "./kaamLogic-CZR4QLYr.js";
import { useEffect, useState } from "react";
import { jsxDEV } from "react/jsx-dev-runtime";
// src/components/CancelJobModal.tsx
var _jsxFileName = "/app/applet/src/components/CancelJobModal.tsx";
function CancelJobModal({ open, onClose, job, actorRole, onCancelled }) {
	const { language } = useLanguage();
	const [selectedReason, setSelectedReason] = useState("");
	const [note, setNote] = useState("");
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState("");
	useEffect(() => {
		if (!open) return;
		setSelectedReason("");
		setNote("");
		setError("");
	}, [open, job?.id]);
	useEffect(() => {
		if (!open) return;
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open, onClose]);
	if (!open || !job) return null;
	const reasonOptions = actorRole === "worker" ? WORKER_CANCELLATION_REASONS : CUSTOMER_CANCELLATION_REASONS;
	const handleSubmit = async (e) => {
		e.preventDefault();
		setError("");
		const check = validateCancellationReason({
			reason: selectedReason,
			note
		});
		if (!check.valid || !check.reason) {
			setError(check.error || "Please choose a cancellation reason.");
			return;
		}
		setSubmitting(true);
		try {
			await cancelJobWithReason({
				jobId: job.id,
				actorRole,
				reason: check.reason,
				note: check.sanitizedNote
			});
			if (onCancelled) onCancelled(job.id);
			onClose();
		} catch (err) {
			setError(err instanceof Error ? err.message : "Unable to cancel this booking right now.");
		} finally {
			setSubmitting(false);
		}
	};
	return /* @__PURE__ */ jsxDEV("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Cancel service booking with reason",
		"data-testid": "cancel-job-modal",
		className: "fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4",
		onClick: onClose,
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "w-full max-w-md bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xl",
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ jsxDEV("div", {
				className: "flex items-start justify-between gap-3 border-b border-slate-200 pb-3",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "flex items-start gap-2.5",
					children: [/* @__PURE__ */ jsxDEV(CircleX, { className: "w-5 h-5 text-rose-700 shrink-0 mt-0.5" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 94,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h2", {
						className: "text-base font-bold text-slate-900",
						children: "Cancel Booking"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 96,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-xs text-slate-600 mt-0.5 line-clamp-1",
						children: job.title
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 97,
						columnNumber: 15
					}, this)] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 95,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 93,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("button", {
					type: "button",
					onClick: onClose,
					"aria-label": "Close cancellation dialog",
					className: "p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900",
					children: /* @__PURE__ */ jsxDEV(X, { className: "w-4 h-4" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 106,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 100,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 92,
				columnNumber: 9
			}, this), /* @__PURE__ */ jsxDEV("form", {
				onSubmit: handleSubmit,
				className: "space-y-4",
				children: [
					/* @__PURE__ */ jsxDEV("fieldset", {
						className: "space-y-2",
						children: [/* @__PURE__ */ jsxDEV("legend", {
							className: "text-xs font-semibold text-slate-700 mb-1",
							children: actorRole === "worker" ? "Why do you need to cancel before starting work?" : "Select your reason for cancelling this request:"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 112,
							columnNumber: 13
						}, this), reasonOptions.map((opt) => {
							const active = selectedReason === opt.code;
							return /* @__PURE__ */ jsxDEV("label", {
								className: `flex items-center gap-2.5 p-2.5 rounded-xl border text-xs cursor-pointer transition-colors ${active ? "bg-rose-50/70 border-rose-300 text-rose-950 font-semibold" : "bg-[#FAFAF9] border-slate-200 text-slate-700 hover:border-slate-300"}`,
								children: [/* @__PURE__ */ jsxDEV("input", {
									type: "radio",
									name: "cancellation-reason",
									value: opt.code,
									checked: active,
									onChange: () => setSelectedReason(opt.code),
									className: "h-4 w-4 text-rose-700 border-slate-300"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 128,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("span", { children: language === "ur" ? opt.labelUr : opt.labelEn }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 136,
									columnNumber: 19
								}, this)]
							}, opt.code, true, {
								fileName: _jsxFileName,
								lineNumber: 120,
								columnNumber: 17
							}, this);
						})]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 111,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ jsxDEV("label", {
							htmlFor: "cancel-reason-note",
							className: "block text-xs font-medium text-slate-700",
							children: ["Additional note ", selectedReason === "other" ? "(required)" : "(optional)"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 143,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("textarea", {
							id: "cancel-reason-note",
							rows: 2,
							maxLength: 200,
							value: note,
							onChange: (e) => setNote(e.target.value),
							placeholder: "Share a quick detail so the other party knows...",
							className: "w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 146,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 142,
						columnNumber: 11
					}, this),
					error && /* @__PURE__ */ jsxDEV("div", {
						role: "alert",
						className: "p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2",
						children: [/* @__PURE__ */ jsxDEV(CircleAlert, { className: "w-4 h-4 shrink-0 mt-0.5" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 162,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("span", { children: error }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 163,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 158,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "flex items-center justify-end gap-2 pt-2 border-t border-slate-200",
						children: [/* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: onClose,
							className: "px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50",
							children: "Keep Booking"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 168,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "submit",
							disabled: submitting,
							className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold disabled:opacity-60",
							children: [/* @__PURE__ */ jsxDEV(CircleX, { className: "w-3.5 h-3.5" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 180,
								columnNumber: 15
							}, this), submitting ? "Cancelling..." : "Confirm Cancellation"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 175,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 167,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 110,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 88,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 80,
		columnNumber: 5
	}, this);
}
export { CancelJobModal };
