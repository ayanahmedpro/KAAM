import { D as IdCard, M as CircleCheck, N as CircleAlert, v as ShieldCheck } from "../entry-server.js";
import { a as Upload, i as formatDataUrlSizeKb, t as compressCnicImageFile } from "./imageUpload-BdpvPuGZ.js";
import { i as useAuth } from "./AuthContext-DRhFwz0D.js";
import { saveUserKycDocuments } from "./firestoreService-DPHwMBz9.js";
import { At as getEffectiveVerificationStatus, Kt as isValidCnicImageDataUrl } from "./kaamLogic-C7VI75V4.js";
import { useState } from "react";
import { jsxDEV } from "react/jsx-dev-runtime";
// src/components/CnicKycPanel.tsx
var _jsxFileName = "/app/applet/src/components/CnicKycPanel.tsx";
function CnicKycPanel() {
	const { user, userAccount, userKyc } = useAuth();
	const [editing, setEditing] = useState(false);
	const [frontDataUrl, setFrontDataUrl] = useState("");
	const [backDataUrl, setBackDataUrl] = useState("");
	const [processingFront, setProcessingFront] = useState(false);
	const [processingBack, setProcessingBack] = useState(false);
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState("");
	const [savedMsg, setSavedMsg] = useState("");
	if (!user) return null;
	const hasSavedKyc = Boolean(userKyc?.cnicFrontDataUrl && userKyc?.cnicBackDataUrl);
	const showForm = editing || !hasSavedKyc;
	const handleUpload = async (side, e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		setError("");
		setSavedMsg("");
		if (side === "front") setProcessingFront(true);
		else setProcessingBack(true);
		try {
			const compressed = await compressCnicImageFile(file);
			if (side === "front") setFrontDataUrl(compressed);
			else setBackDataUrl(compressed);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Unable to process CNIC photo.");
		} finally {
			if (side === "front") setProcessingFront(false);
			else setProcessingBack(false);
		}
	};
	const handleSave = async (e) => {
		e.preventDefault();
		setError("");
		setSavedMsg("");
		if (!user.emailVerified) {
			setError("Verify your email address first before saving CNIC documents.");
			return;
		}
		const nextFront = frontDataUrl || userKyc?.cnicFrontDataUrl || "";
		const nextBack = backDataUrl || userKyc?.cnicBackDataUrl || "";
		if (!isValidCnicImageDataUrl(nextFront) || !isValidCnicImageDataUrl(nextBack)) {
			setError("Please upload both CNIC Front and CNIC Back photos.");
			return;
		}
		setSaving(true);
		try {
			await saveUserKycDocuments({
				uid: user.uid,
				cnicFrontDataUrl: nextFront,
				cnicBackDataUrl: nextBack
			});
			setEditing(false);
			setFrontDataUrl("");
			setBackDataUrl("");
			setSavedMsg("CNIC verification photos saved securely.");
		} catch (err) {
			setError(err instanceof Error ? err.message : "Unable to save CNIC documents.");
		} finally {
			setSaving(false);
		}
	};
	const activeFront = frontDataUrl || userKyc?.cnicFrontDataUrl || "";
	const activeBack = backDataUrl || userKyc?.cnicBackDataUrl || "";
	const verificationStatus = userAccount ? getEffectiveVerificationStatus(userAccount) : "pending";
	const hasCnicOnFile = Boolean(hasSavedKyc || userAccount?.cnicSubmitted);
	const badgeText = !hasCnicOnFile ? "CNIC Required" : verificationStatus === "approved" ? "CNIC Verified" : verificationStatus === "rejected" ? "Rejected — Re-upload Required" : "Pending Staff Review";
	const badgeClasses = !hasCnicOnFile ? "bg-amber-50 text-amber-900 border border-amber-200" : verificationStatus === "approved" ? "bg-teal-50 text-teal-800 border border-teal-200" : verificationStatus === "rejected" ? "bg-rose-50 text-rose-800 border border-rose-200" : "bg-amber-50 text-amber-900 border border-amber-200";
	return /* @__PURE__ */ jsxDEV("section", {
		className: "bg-white border border-slate-200 rounded-2xl p-6 space-y-4",
		children: [
			/* @__PURE__ */ jsxDEV("div", {
				className: "flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-3",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "space-y-0.5",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ jsxDEV(IdCard, { className: "w-4 h-4 text-teal-700 shrink-0" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 106,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("h3", {
							className: "text-base font-bold text-slate-900",
							children: "CNIC Identity Verification"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 107,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 105,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-xs text-slate-500",
						children: "Stored strictly in your private account record. Reviewed only by verified Kaam staff."
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 109,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 104,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("span", {
					className: `inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold ${badgeClasses}`,
					children: [/* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 115,
						columnNumber: 11
					}, this), badgeText]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 114,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 103,
				columnNumber: 7
			}, this),
			verificationStatus === "rejected" && userAccount?.verificationNotes && /* @__PURE__ */ jsxDEV("div", {
				role: "alert",
				className: "p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900 flex items-start gap-2",
				children: [/* @__PURE__ */ jsxDEV(CircleAlert, { className: "w-4 h-4 shrink-0 mt-0.5" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 125,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("span", {
					className: "font-bold",
					children: "Staff Review Note: "
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 127,
					columnNumber: 13
				}, this), /* @__PURE__ */ jsxDEV("span", { children: userAccount.verificationNotes }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 128,
					columnNumber: 13
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 126,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 121,
				columnNumber: 9
			}, this),
			verificationStatus === "approved" && userAccount?.verificationNotes && /* @__PURE__ */ jsxDEV("div", {
				className: "p-3 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-900 flex items-start gap-2",
				children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-4 h-4 shrink-0 mt-0.5" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 135,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("span", { children: ["Staff Note: ", userAccount.verificationNotes] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 136,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 134,
				columnNumber: 9
			}, this),
			hasSavedKyc && !editing ? /* @__PURE__ */ jsxDEV("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ jsxDEV("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "p-2.5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1.5",
							children: [/* @__PURE__ */ jsxDEV("span", {
								className: "block text-[11px] font-semibold text-slate-700",
								children: "CNIC Front"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 144,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("img", {
								src: userKyc?.cnicFrontDataUrl,
								alt: "Your verified CNIC front",
								loading: "lazy",
								decoding: "async",
								className: "w-full h-28 object-cover rounded-lg border border-slate-200"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 145,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 143,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "p-2.5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1.5",
							children: [/* @__PURE__ */ jsxDEV("span", {
								className: "block text-[11px] font-semibold text-slate-700",
								children: "CNIC Back"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 154,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("img", {
								src: userKyc?.cnicBackDataUrl,
								alt: "Your verified CNIC back",
								loading: "lazy",
								decoding: "async",
								className: "w-full h-28 object-cover rounded-lg border border-slate-200"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 155,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 153,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 142,
						columnNumber: 11
					}, this),
					savedMsg && /* @__PURE__ */ jsxDEV("p", {
						className: "text-xs font-semibold text-teal-700 flex items-center gap-1.5",
						children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 167,
							columnNumber: 15
						}, this), savedMsg]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 166,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => setEditing(true),
						className: "px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800",
						children: "Update CNIC Photos"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 172,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 141,
				columnNumber: 9
			}, this) : null,
			showForm && /* @__PURE__ */ jsxDEV("form", {
				onSubmit: handleSave,
				className: "space-y-3",
				children: [
					/* @__PURE__ */ jsxDEV("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1.5",
							children: [
								/* @__PURE__ */ jsxDEV("label", {
									htmlFor: "kyc-cnic-front",
									className: "block text-xs font-semibold text-slate-700",
									children: "CNIC Front Photo *"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 186,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("input", {
									id: "kyc-cnic-front",
									type: "file",
									accept: "image/jpeg,image/png,image/webp",
									onChange: (e) => void handleUpload("front", e),
									className: "sr-only"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 192,
									columnNumber: 15
								}, this),
								activeFront ? /* @__PURE__ */ jsxDEV("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ jsxDEV("img", {
										src: activeFront,
										alt: "CNIC Front preview",
										loading: "lazy",
										decoding: "async",
										className: "w-full h-24 object-cover rounded-lg border border-teal-300"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 201,
										columnNumber: 19
									}, this), /* @__PURE__ */ jsxDEV("label", {
										htmlFor: "kyc-cnic-front",
										className: "inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:underline cursor-pointer",
										children: [
											"Replace Front (",
											formatDataUrlSizeKb(activeFront),
											")"
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 208,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 200,
									columnNumber: 17
								}, this) : /* @__PURE__ */ jsxDEV("label", {
									htmlFor: "kyc-cnic-front",
									className: "flex flex-col items-center justify-center gap-1 h-24 rounded-xl border border-dashed border-slate-300 bg-[#FAFAF9] hover:border-teal-700 cursor-pointer text-xs font-semibold text-slate-700",
									children: [/* @__PURE__ */ jsxDEV(Upload, { className: "w-4 h-4 text-teal-700" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 220,
										columnNumber: 19
									}, this), /* @__PURE__ */ jsxDEV("span", { children: processingFront ? "Compressing..." : "Upload CNIC Front" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 221,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 216,
									columnNumber: 17
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 185,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1.5",
							children: [
								/* @__PURE__ */ jsxDEV("label", {
									htmlFor: "kyc-cnic-back",
									className: "block text-xs font-semibold text-slate-700",
									children: "CNIC Back Photo *"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 227,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("input", {
									id: "kyc-cnic-back",
									type: "file",
									accept: "image/jpeg,image/png,image/webp",
									onChange: (e) => void handleUpload("back", e),
									className: "sr-only"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 233,
									columnNumber: 15
								}, this),
								activeBack ? /* @__PURE__ */ jsxDEV("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ jsxDEV("img", {
										src: activeBack,
										alt: "CNIC Back preview",
										loading: "lazy",
										decoding: "async",
										className: "w-full h-24 object-cover rounded-lg border border-teal-300"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 242,
										columnNumber: 19
									}, this), /* @__PURE__ */ jsxDEV("label", {
										htmlFor: "kyc-cnic-back",
										className: "inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:underline cursor-pointer",
										children: [
											"Replace Back (",
											formatDataUrlSizeKb(activeBack),
											")"
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 249,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 241,
									columnNumber: 17
								}, this) : /* @__PURE__ */ jsxDEV("label", {
									htmlFor: "kyc-cnic-back",
									className: "flex flex-col items-center justify-center gap-1 h-24 rounded-xl border border-dashed border-slate-300 bg-[#FAFAF9] hover:border-teal-700 cursor-pointer text-xs font-semibold text-slate-700",
									children: [/* @__PURE__ */ jsxDEV(Upload, { className: "w-4 h-4 text-teal-700" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 261,
										columnNumber: 19
									}, this), /* @__PURE__ */ jsxDEV("span", { children: processingBack ? "Compressing..." : "Upload CNIC Back" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 262,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 257,
									columnNumber: 17
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 226,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 184,
						columnNumber: 11
					}, this),
					error && /* @__PURE__ */ jsxDEV("div", {
						role: "alert",
						className: "p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2",
						children: [/* @__PURE__ */ jsxDEV(CircleAlert, { className: "w-3.5 h-3.5 shrink-0 mt-0.5" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 273,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("span", { children: error }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 274,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 269,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ jsxDEV("button", {
							type: "submit",
							disabled: saving || processingFront || processingBack,
							className: "px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-60",
							children: saving ? "Saving CNIC..." : "Save CNIC Documents"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 279,
							columnNumber: 13
						}, this), editing && hasSavedKyc && /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => {
								setEditing(false);
								setFrontDataUrl("");
								setBackDataUrl("");
								setError("");
							},
							className: "px-3 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900",
							children: "Cancel"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 287,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 278,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 183,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 102,
		columnNumber: 5
	}, this);
}
export { CnicKycPanel };
