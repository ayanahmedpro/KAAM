import { t as __exportAll } from "./rolldown-runtime-D8jQpDG7.js";
import { H as BadgeCheck, I as CircleCheck, L as CircleAlert, T as Plus, U as Award } from "../entry-server.js";
import { t as createLucideIcon } from "./createLucideIcon-EzTpDrp8.js";
import { a as Upload, i as formatDataUrlSizeKb, o as Trash2, t as compressCnicImageFile } from "./imageUpload-DYt3Hqmc.js";
import { i as useAuth } from "./AuthContext-Dvs2Bg5l.js";
import { submitWorkerVerificationDocs } from "./firestoreService-Bi8PbcV-.js";
import { Kt as getWorkerVerificationBadgeInfo, _ as WORKER_CREDENTIAL_TYPE_LABELS } from "./kaamLogic-CZR4QLYr.js";
import { t as VerifiedWorkerBadge } from "./VerifiedWorkerBadge-DcvVv_eQ.js";
import { useEffect, useState } from "react";
import { jsxDEV } from "react/jsx-dev-runtime";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FileCheck2 = createLucideIcon("file-check-2", [
	["path", {
		d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",
		key: "1pf5j1"
	}],
	["path", {
		d: "M14 2v4a2 2 0 0 0 2 2h4",
		key: "tnqrlb"
	}],
	["path", {
		d: "m3 15 2 2 4-4",
		key: "1lhrkk"
	}]
]);
// src/components/WorkerVerificationPanel.tsx
var WorkerVerificationPanel_exports = /* @__PURE__ */ __exportAll({ WorkerVerificationPanel: () => WorkerVerificationPanel });
var _jsxFileName = "/app/applet/src/components/WorkerVerificationPanel.tsx";
function makeEmptyDraft(index) {
	return {
		id: `cred_${Date.now().toString(36)}_${index}`,
		docType: index === 0 ? "trade_certificate" : "cnic_id",
		title: "",
		issuer: "",
		imageDataUrl: ""
	};
}
function WorkerVerificationPanel({ compact = false }) {
	const { user, workerProfile, workerCredentials } = useAuth();
	const [editing, setEditing] = useState(false);
	const [drafts, setDrafts] = useState([makeEmptyDraft(0)]);
	const [processingIndex, setProcessingIndex] = useState(null);
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState("");
	const [successMsg, setSuccessMsg] = useState("");
	useEffect(() => {
		if (workerCredentials?.docs && workerCredentials.docs.length > 0 && !editing) setDrafts(workerCredentials.docs.map((item, idx) => ({
			id: item.id || `cred_${idx + 1}`,
			docType: item.docType,
			title: item.title,
			issuer: item.issuer || "",
			imageDataUrl: item.imageDataUrl
		})));
	}, [workerCredentials, editing]);
	if (!user) return null;
	const badgeInfo = getWorkerVerificationBadgeInfo(workerProfile);
	const effectiveStatus = badgeInfo.status !== "unverified" ? badgeInfo.status : workerCredentials?.status || "unverified";
	const effectiveNote = badgeInfo.status === "rejected" ? badgeInfo.detailText : workerCredentials?.status === "rejected" ? workerCredentials.reviewNote : workerProfile?.verificationFeedback || workerCredentials?.reviewNote || "";
	const hasSavedDocs = Boolean(workerCredentials?.docs && workerCredentials.docs.length > 0);
	const showForm = editing || !hasSavedDocs;
	const handleFileChange = async (idx, e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		setError("");
		setSuccessMsg("");
		setProcessingIndex(idx);
		try {
			const compressed = await compressCnicImageFile(file);
			setDrafts((prev) => prev.map((row, i) => i === idx ? {
				...row,
				imageDataUrl: compressed
			} : row));
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not process document photo. Please use JPG, PNG, or WebP.");
		} finally {
			setProcessingIndex(null);
		}
	};
	const handleAddRow = () => {
		if (drafts.length >= 3) return;
		setDrafts((prev) => [...prev, makeEmptyDraft(prev.length)]);
	};
	const handleRemoveRow = (idx) => {
		if (drafts.length <= 1) return;
		setDrafts((prev) => prev.filter((_, i) => i !== idx));
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		setError("");
		setSuccessMsg("");
		if (!user.emailVerified) {
			setError("Verify your email address first before submitting worker verification documents.");
			return;
		}
		setSaving(true);
		try {
			await submitWorkerVerificationDocs({
				uid: user.uid,
				docs: drafts
			});
			setEditing(false);
			setSuccessMsg(workerProfile ? "Verification documents submitted! Kaam staff will review them to activate your Verified Worker Badge." : "Documents saved! Complete and save your Worker Profile above so customers see your Verified Badge once approved.");
		} catch (err) {
			setError(err instanceof Error ? err.message : "Unable to submit verification documents.");
		} finally {
			setSaving(false);
		}
	};
	return /* @__PURE__ */ jsxDEV("section", {
		className: `bg-white border border-slate-200 rounded-2xl ${compact ? "p-4" : "p-6"} space-y-4`,
		"aria-labelledby": "worker-verification-badge-heading",
		children: [
			/* @__PURE__ */ jsxDEV("div", {
				className: "flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-3",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "space-y-0.5",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ jsxDEV(Award, { className: "w-4 h-4 text-emerald-700 shrink-0" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 151,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("h3", {
							id: "worker-verification-badge-heading",
							className: "text-base font-bold text-slate-900",
							children: "Worker Verification Badge"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 152,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 150,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-xs text-slate-600",
						children: [
							"Upload your trade certificate, diploma, license, or ID card to earn the public",
							" ",
							/* @__PURE__ */ jsxDEV("span", {
								className: "font-semibold text-emerald-800",
								children: "Verified"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 158,
								columnNumber: 13
							}, this),
							" badge on your profile and search results."
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 156,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 149,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV(VerifiedWorkerBadge, {
					worker: workerProfile || {
						isVerified: effectiveStatus === "verified",
						verificationBadgeStatus: effectiveStatus,
						certificationTitle: workerCredentials?.docs.map((d) => d.title).join(" · ") || "",
						verificationDocCount: workerCredentials?.docs.length || 0,
						verificationFeedback: effectiveNote
					},
					size: "md",
					showNonVerifiedStatus: true
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 162,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 148,
				columnNumber: 7
			}, this),
			!workerProfile && /* @__PURE__ */ jsxDEV("div", {
				className: "p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2",
				children: [/* @__PURE__ */ jsxDEV(CircleAlert, { className: "w-4 h-4 shrink-0 mt-0.5" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 179,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("span", { children: "Save your public Worker Profile first (or right after uploading) so your Verified badge appears in the marketplace directory." }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 180,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 178,
				columnNumber: 9
			}, this),
			effectiveStatus === "verified" && /* @__PURE__ */ jsxDEV("div", {
				className: "p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-start gap-2",
				children: [/* @__PURE__ */ jsxDEV(BadgeCheck, { className: "w-4 h-4 text-emerald-700 shrink-0 mt-0.5" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 188,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
					className: "font-bold",
					children: "Verified Badge Active on Marketplace"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 190,
					columnNumber: 13
				}, this), /* @__PURE__ */ jsxDEV("p", {
					className: "mt-0.5",
					children: badgeInfo.certificationTitle ? `Displaying credential summary: "${badgeInfo.certificationTitle}"` : "Your verified badge is displayed on your public worker profile and search cards."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 191,
					columnNumber: 13
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 189,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 187,
				columnNumber: 9
			}, this),
			effectiveStatus === "rejected" && effectiveNote && /* @__PURE__ */ jsxDEV("div", {
				role: "alert",
				className: "p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900 flex items-start gap-2",
				children: [/* @__PURE__ */ jsxDEV(CircleAlert, { className: "w-4 h-4 shrink-0 mt-0.5" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 205,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("span", {
					className: "font-bold",
					children: "Review Feedback: "
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 207,
					columnNumber: 13
				}, this), /* @__PURE__ */ jsxDEV("span", { children: effectiveNote }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 208,
					columnNumber: 13
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 206,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 201,
				columnNumber: 9
			}, this),
			effectiveStatus === "pending" && /* @__PURE__ */ jsxDEV("div", {
				className: "p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2",
				children: [/* @__PURE__ */ jsxDEV(FileCheck2, { className: "w-4 h-4 shrink-0 mt-0.5" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 215,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("span", { children: "Your documents are queued for verification review by Kaam staff. You can update attachments below anytime." }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 216,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 214,
				columnNumber: 9
			}, this),
			hasSavedDocs && !editing && workerCredentials ? /* @__PURE__ */ jsxDEV("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ jsxDEV("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
						children: workerCredentials.docs.map((item) => /* @__PURE__ */ jsxDEV("div", {
							className: "p-2.5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-2",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "space-y-0.5",
								children: [
									/* @__PURE__ */ jsxDEV("span", {
										className: "block text-[10px] font-semibold uppercase tracking-wide text-teal-800",
										children: WORKER_CREDENTIAL_TYPE_LABELS[item.docType] || item.docType
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 231,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-xs font-bold text-slate-900 truncate",
										title: item.title,
										children: item.title
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 234,
										columnNumber: 19
									}, this),
									item.issuer ? /* @__PURE__ */ jsxDEV("p", {
										className: "text-[11px] text-slate-500 truncate",
										children: item.issuer
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 238,
										columnNumber: 21
									}, this) : null
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 230,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("img", {
								src: item.imageDataUrl,
								alt: item.title,
								loading: "lazy",
								decoding: "async",
								className: "w-full h-24 object-cover rounded-lg border border-slate-200 bg-white"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 241,
								columnNumber: 17
							}, this)]
						}, item.id, true, {
							fileName: _jsxFileName,
							lineNumber: 226,
							columnNumber: 15
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 224,
						columnNumber: 11
					}, this),
					successMsg && /* @__PURE__ */ jsxDEV("p", {
						className: "text-xs font-semibold text-teal-700 flex items-center gap-1.5",
						children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 254,
							columnNumber: 15
						}, this), successMsg]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 253,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => {
							setEditing(true);
							setSuccessMsg("");
							setError("");
						},
						className: "px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800",
						children: effectiveStatus === "verified" ? "Update Certifications / Add Document" : "Update Verification Documents"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 259,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 223,
				columnNumber: 9
			}, this) : null,
			showForm && /* @__PURE__ */ jsxDEV("form", {
				onSubmit: handleSubmit,
				className: "space-y-3",
				children: [
					/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-3",
						children: drafts.map((draft, idx) => {
							const inputId = `worker-cred-file-${idx}`;
							const isCompressing = processingIndex === idx;
							return /* @__PURE__ */ jsxDEV("div", {
								className: "p-3.5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-3",
								children: [
									/* @__PURE__ */ jsxDEV("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ jsxDEV("span", {
											className: "text-xs font-bold text-slate-800",
											children: ["Document #", idx + 1]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 287,
											columnNumber: 21
										}, this), drafts.length > 1 && /* @__PURE__ */ jsxDEV("button", {
											type: "button",
											onClick: () => handleRemoveRow(idx),
											className: "inline-flex items-center gap-1 text-[11px] font-semibold text-rose-700 hover:underline",
											children: [/* @__PURE__ */ jsxDEV(Trash2, { className: "w-3.5 h-3.5" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 296,
												columnNumber: 25
											}, this), "Remove"]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 291,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 286,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ jsxDEV("div", {
										className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5",
										children: [
											/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("label", {
												htmlFor: `cred-type-${idx}`,
												className: "block text-[11px] font-semibold text-slate-700 mb-1",
												children: "Document Type *"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 304,
												columnNumber: 23
											}, this), /* @__PURE__ */ jsxDEV("select", {
												id: `cred-type-${idx}`,
												value: draft.docType,
												onChange: (e) => {
													const nextType = e.target.value;
													setDrafts((prev) => prev.map((row, i) => i === idx ? {
														...row,
														docType: nextType
													} : row));
												},
												className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-xs text-slate-900",
												children: Object.keys(WORKER_CREDENTIAL_TYPE_LABELS).map((typeKey) => /* @__PURE__ */ jsxDEV("option", {
													value: typeKey,
													children: WORKER_CREDENTIAL_TYPE_LABELS[typeKey]
												}, typeKey, false, {
													fileName: _jsxFileName,
													lineNumber: 323,
													columnNumber: 29
												}, this))
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 310,
												columnNumber: 23
											}, this)] }, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 303,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("label", {
												htmlFor: `cred-title-${idx}`,
												className: "block text-[11px] font-semibold text-slate-700 mb-1",
												children: "Certificate / ID Name *"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 332,
												columnNumber: 23
											}, this), /* @__PURE__ */ jsxDEV("input", {
												id: `cred-title-${idx}`,
												type: "text",
												required: true,
												maxLength: 80,
												value: draft.title,
												onChange: (e) => setDrafts((prev) => prev.map((row, i) => i === idx ? {
													...row,
													title: e.target.value
												} : row)),
												placeholder: "e.g. TEVTA Electrician Diploma",
												className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-xs text-slate-900"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 338,
												columnNumber: 23
											}, this)] }, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 331,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("label", {
												htmlFor: `cred-issuer-${idx}`,
												className: "block text-[11px] font-semibold text-slate-700 mb-1",
												children: "Issuing Body (Optional)"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 357,
												columnNumber: 23
											}, this), /* @__PURE__ */ jsxDEV("input", {
												id: `cred-issuer-${idx}`,
												type: "text",
												maxLength: 80,
												value: draft.issuer,
												onChange: (e) => setDrafts((prev) => prev.map((row, i) => i === idx ? {
													...row,
													issuer: e.target.value
												} : row)),
												placeholder: "e.g. TEVTA / NADRA / Workshop",
												className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-xs text-slate-900"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 363,
												columnNumber: 23
											}, this)] }, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 356,
												columnNumber: 21
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 302,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("input", {
										id: inputId,
										type: "file",
										accept: "image/jpeg,image/png,image/webp",
										onChange: (e) => void handleFileChange(idx, e),
										className: "sr-only"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 382,
										columnNumber: 21
									}, this), draft.imageDataUrl ? /* @__PURE__ */ jsxDEV("div", {
										className: "flex flex-wrap items-center gap-3",
										children: [/* @__PURE__ */ jsxDEV("img", {
											src: draft.imageDataUrl,
											alt: draft.title || `Credential ${idx + 1}`,
											loading: "lazy",
											decoding: "async",
											className: "w-28 h-20 object-cover rounded-lg border border-teal-300 bg-white"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 391,
											columnNumber: 25
										}, this), /* @__PURE__ */ jsxDEV("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ jsxDEV("p", {
												className: "text-[11px] text-slate-600",
												children: ["Compressed size: ", formatDataUrlSizeKb(draft.imageDataUrl)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 399,
												columnNumber: 27
											}, this), /* @__PURE__ */ jsxDEV("label", {
												htmlFor: inputId,
												className: "inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:underline cursor-pointer",
												children: "Replace Photo"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 402,
												columnNumber: 27
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 398,
											columnNumber: 25
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 390,
										columnNumber: 23
									}, this) : /* @__PURE__ */ jsxDEV("label", {
										htmlFor: inputId,
										className: "flex items-center justify-center gap-2 h-20 rounded-xl border border-dashed border-slate-300 bg-white hover:border-teal-700 cursor-pointer text-xs font-semibold text-slate-700 px-3",
										children: [/* @__PURE__ */ jsxDEV(Upload, { className: "w-4 h-4 text-teal-700 shrink-0" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 415,
											columnNumber: 25
										}, this), /* @__PURE__ */ jsxDEV("span", { children: isCompressing ? "Compressing photo..." : "Upload Document / ID Photo (JPG, PNG, WebP)" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 416,
											columnNumber: 25
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 411,
										columnNumber: 23
									}, this)] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 381,
										columnNumber: 19
									}, this)
								]
							}, draft.id, true, {
								fileName: _jsxFileName,
								lineNumber: 282,
								columnNumber: 17
							}, this);
						})
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 277,
						columnNumber: 11
					}, this),
					drafts.length < 3 && /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: handleAddRow,
						className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700",
						children: [
							/* @__PURE__ */ jsxDEV(Plus, { className: "w-3.5 h-3.5" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 435,
								columnNumber: 15
							}, this),
							"Add Another Certificate / ID (",
							drafts.length,
							"/3)"
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 430,
						columnNumber: 13
					}, this),
					error && /* @__PURE__ */ jsxDEV("div", {
						role: "alert",
						className: "p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2",
						children: [/* @__PURE__ */ jsxDEV(CircleAlert, { className: "w-3.5 h-3.5 shrink-0 mt-0.5" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 445,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("span", { children: error }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 446,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 441,
						columnNumber: 13
					}, this),
					successMsg && /* @__PURE__ */ jsxDEV("p", {
						className: "text-xs font-semibold text-teal-700 flex items-center gap-1.5",
						children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 452,
							columnNumber: 15
						}, this), successMsg]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 451,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center gap-2 pt-1",
						children: [/* @__PURE__ */ jsxDEV("button", {
							type: "submit",
							disabled: saving || processingIndex !== null,
							className: "px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-60",
							children: saving ? "Submitting for Verification..." : "Submit for Verified Badge"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 458,
							columnNumber: 13
						}, this), editing && hasSavedDocs && /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => {
								setEditing(false);
								setError("");
							},
							className: "px-3 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900",
							children: "Cancel"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 466,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 457,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 276,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 144,
		columnNumber: 5
	}, this);
}
export { WorkerVerificationPanel_exports as n, WorkerVerificationPanel as t };
