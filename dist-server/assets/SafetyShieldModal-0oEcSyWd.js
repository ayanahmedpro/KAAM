import { p as Check } from "./AcceptedJobChatPanel-DcBta3v5.js";
import { n as Copy, t as Share2 } from "./share-2-XD0J1FXY.js";
import { t as createLucideIcon } from "./createLucideIcon-EzTpDrp8.js";
import { T as Plus, d as useLanguage, g as UserCheck, p as X } from "../entry-server.js";
import { t as ShieldAlert } from "./shield-alert-CsaLtTpr.js";
import { o as Trash2 } from "./imageUpload-DYt3Hqmc.js";
import { i as useAuth } from "./AuthContext-Dvs2Bg5l.js";
import { D as buildLiveVisitShareSummary, Wn as validateTrustedContactInput, jn as upsertTrustedContact, mn as removeTrustedContact, s as EMERGENCY_HELPLINES } from "./kaamLogic-CZR4QLYr.js";
import { useEffect, useState } from "react";
import { jsxDEV } from "react/jsx-dev-runtime";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var PhoneCall = createLucideIcon("phone-call", [
	["path", {
		d: "M13 2a9 9 0 0 1 9 9",
		key: "1itnx2"
	}],
	["path", {
		d: "M13 6a5 5 0 0 1 5 5",
		key: "11nki7"
	}],
	["path", {
		d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
		key: "9njp5v"
	}]
]);
// src/components/SafetyShieldModal.tsx
var _jsxFileName = "/app/applet/src/components/SafetyShieldModal.tsx";
function SafetyShieldModal({ open, onClose, job = null, actorRole = "customer", pinCode }) {
	const { user, userAccount, saveTrustedContacts } = useAuth();
	const { language } = useLanguage();
	const [contactName, setContactName] = useState("");
	const [contactPhone, setContactPhone] = useState("");
	const [contactRelation, setContactRelation] = useState("Family");
	const [savingContact, setSavingContact] = useState(false);
	const [contactError, setContactError] = useState("");
	const [shareFeedback, setShareFeedback] = useState("");
	const [copiedSummary, setCopiedSummary] = useState(false);
	const trustedContacts = userAccount?.trustedContacts || [];
	useEffect(() => {
		if (!open) return;
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open, onClose]);
	useEffect(() => {
		if (!copiedSummary) return;
		const timer = window.setTimeout(() => setCopiedSummary(false), 2600);
		return () => window.clearTimeout(timer);
	}, [copiedSummary]);
	if (!open) return null;
	const visitSummary = job ? buildLiveVisitShareSummary({
		job,
		actorRole,
		pinCode,
		appOrigin: typeof window !== "undefined" ? window.location.origin : ""
	}) : "";
	const handleCopySummary = async () => {
		if (!visitSummary) return;
		setShareFeedback("");
		try {
			if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") await navigator.clipboard.writeText(visitSummary);
			setCopiedSummary(true);
			setShareFeedback("Live visit details copied — paste into WhatsApp or SMS for your family.");
		} catch {
			setShareFeedback("Select and copy the summary text below to share with a trusted contact.");
		}
	};
	const handleNativeShare = async () => {
		if (!visitSummary) return;
		setShareFeedback("");
		if (typeof navigator !== "undefined" && typeof navigator.share === "function") try {
			await navigator.share({
				title: "Kaam Live Visit Safety Details",
				text: visitSummary
			});
			setShareFeedback("Shared live visit details.");
			return;
		} catch {}
		await handleCopySummary();
	};
	const handleAddContact = async (e) => {
		e.preventDefault();
		setContactError("");
		if (!user?.emailVerified) {
			setContactError("Verify your email first to save trusted contacts.");
			return;
		}
		if (trustedContacts.length >= 5) {
			setContactError(`You can save up to 5 trusted contacts.`);
			return;
		}
		const check = validateTrustedContactInput({
			name: contactName,
			phone: contactPhone,
			relation: contactRelation
		});
		if (!check.valid || !check.sanitized) {
			setContactError(check.error || "Enter valid contact details.");
			return;
		}
		setSavingContact(true);
		try {
			const next = upsertTrustedContact(trustedContacts, {
				id: `tc_${Date.now().toString(36)}`,
				...check.sanitized
			});
			await saveTrustedContacts(next);
			setContactName("");
			setContactPhone("");
			setContactRelation("Family");
		} catch (err) {
			setContactError(err instanceof Error ? err.message : "Unable to save trusted contact.");
		} finally {
			setSavingContact(false);
		}
	};
	const handleDeleteContact = async (contactId) => {
		setContactError("");
		setSavingContact(true);
		try {
			const next = removeTrustedContact(trustedContacts, contactId);
			await saveTrustedContacts(next);
		} catch (err) {
			setContactError(err instanceof Error ? err.message : "Unable to remove contact.");
		} finally {
			setSavingContact(false);
		}
	};
	return /* @__PURE__ */ jsxDEV("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Safety Shield emergency helplines and trusted contacts",
		"data-testid": "safety-shield-modal",
		className: "fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4",
		onClick: onClose,
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-xl",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ jsxDEV("div", {
					className: "flex items-start justify-between gap-4 border-b border-slate-200 pb-4",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "w-10 h-10 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-5 h-5" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 177,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 176,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h2", {
							className: "text-lg font-bold text-slate-900",
							children: "Kaam Safety Shield · Emergency & Trusted Contacts"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 180,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-slate-600 mt-0.5",
							children: [
								"Quick-dial Pakistan emergency helplines, share active visit details, or notify up to ",
								5,
								" family members."
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 183,
							columnNumber: 15
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 179,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 175,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close Safety Shield",
						className: "p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50",
						children: /* @__PURE__ */ jsxDEV(X, { className: "w-4 h-4" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 195,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 189,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 174,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ jsxDEV("h3", {
						className: "text-xs font-bold uppercase tracking-wide text-slate-600",
						children: "Immediate Emergency Helplines (Pakistan)"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 201,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
						children: EMERGENCY_HELPLINES.map((line) => /* @__PURE__ */ jsxDEV("a", {
							href: line.telHref,
							className: "p-3.5 rounded-xl border border-rose-200 bg-rose-50/60 hover:bg-rose-50 transition-colors flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ jsxDEV("p", {
									className: "text-xs font-bold text-rose-950",
									children: language === "ur" ? line.labelUr : line.labelEn
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 212,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("p", {
									className: "text-[11px] text-rose-800 mt-0.5",
									children: line.description
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 215,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 211,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("span", {
								className: "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-700 text-white text-xs font-bold font-mono-tabular shrink-0",
								children: [/* @__PURE__ */ jsxDEV(PhoneCall, { className: "w-3.5 h-3.5" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 218,
									columnNumber: 19
								}, this), line.number]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 217,
								columnNumber: 17
							}, this)]
						}, line.id, true, {
							fileName: _jsxFileName,
							lineNumber: 206,
							columnNumber: 15
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 204,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 200,
					columnNumber: 9
				}, this),
				job && /* @__PURE__ */ jsxDEV("div", {
					className: "p-4 rounded-xl bg-teal-50/60 border border-teal-200 space-y-3",
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ jsxDEV("h3", {
								className: "text-xs font-bold text-teal-950",
								children: "Share Active Visit Details"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 230,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => void handleCopySummary(),
									className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-teal-300 hover:bg-teal-50 text-xs font-semibold text-teal-900",
									children: [copiedSummary ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3.5 h-3.5 text-teal-700" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 238,
										columnNumber: 21
									}, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3.5 h-3.5 text-teal-700" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 240,
										columnNumber: 21
									}, this), copiedSummary ? "Copied" : "Copy Visit Info"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 232,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => void handleNativeShare(),
									className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold",
									children: [/* @__PURE__ */ jsxDEV(Share2, { className: "w-3.5 h-3.5" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 249,
										columnNumber: 19
									}, this), "Share Live Visit"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 244,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 231,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 229,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("pre", {
							className: "p-3 rounded-lg bg-white border border-teal-200 text-[11px] text-slate-700 whitespace-pre-wrap font-sans leading-relaxed select-all",
							children: visitSummary
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 255,
							columnNumber: 13
						}, this),
						shareFeedback && /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs font-medium text-teal-900",
							children: shareFeedback
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 259,
							columnNumber: 31
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 228,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "space-y-3 pt-1 border-t border-slate-200",
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ jsxDEV("h3", {
								className: "text-xs font-bold uppercase tracking-wide text-slate-700",
								children: [
									"Trusted Contacts (",
									trustedContacts.length,
									"/",
									5,
									")"
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 266,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("span", {
								className: "text-[11px] text-slate-500",
								children: "Saved privately on your account"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 269,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 265,
							columnNumber: 11
						}, this),
						trustedContacts.length > 0 ? /* @__PURE__ */ jsxDEV("div", {
							className: "space-y-2",
							children: trustedContacts.map((tc) => /* @__PURE__ */ jsxDEV("div", {
								className: "p-3 rounded-xl bg-[#FAFAF9] border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "flex items-center gap-2.5 min-w-0",
									children: [/* @__PURE__ */ jsxDEV(UserCheck, { className: "w-4 h-4 text-teal-700 shrink-0" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 280,
										columnNumber: 21
									}, this), /* @__PURE__ */ jsxDEV("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ jsxDEV("p", {
											className: "font-bold text-slate-900 truncate",
											children: [
												tc.name,
												" ",
												/* @__PURE__ */ jsxDEV("span", {
													className: "font-normal text-slate-500",
													children: ["· ", tc.relation]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 284,
													columnNumber: 25
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 282,
											columnNumber: 23
										}, this), /* @__PURE__ */ jsxDEV("p", {
											className: "font-mono-tabular text-slate-600",
											children: tc.phone
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 286,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 281,
										columnNumber: 21
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 279,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("div", {
									className: "flex items-center gap-2 shrink-0",
									children: [
										/* @__PURE__ */ jsxDEV("a", {
											href: `tel:${tc.phone}`,
											className: "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-700 text-[11px] font-semibold text-slate-800",
											children: [/* @__PURE__ */ jsxDEV(PhoneCall, { className: "w-3 h-3 text-teal-700" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 294,
												columnNumber: 23
											}, this), "Call"]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 290,
											columnNumber: 21
										}, this),
										job && /* @__PURE__ */ jsxDEV("a", {
											href: `sms:${tc.phone}?body=${encodeURIComponent(visitSummary)}`,
											className: "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-teal-50 border border-teal-200 hover:bg-teal-100 text-[11px] font-semibold text-teal-900",
											children: "SMS Visit"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 298,
											columnNumber: 23
										}, this),
										/* @__PURE__ */ jsxDEV("button", {
											type: "button",
											disabled: savingContact,
											onClick: () => void handleDeleteContact(tc.id),
											"aria-label": `Remove ${tc.name} from trusted contacts`,
											className: "p-1.5 rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-rose-700 hover:border-rose-200",
											children: /* @__PURE__ */ jsxDEV(Trash2, { className: "w-3.5 h-3.5" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 312,
												columnNumber: 23
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 305,
											columnNumber: 21
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 289,
									columnNumber: 19
								}, this)]
							}, tc.id, true, {
								fileName: _jsxFileName,
								lineNumber: 275,
								columnNumber: 17
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 273,
							columnNumber: 13
						}, this) : /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-slate-500 bg-[#FAFAF9] border border-slate-200 rounded-xl p-3",
							children: "Add a family member or friend below so you can call or send active booking details in one tap."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 319,
							columnNumber: 13
						}, this),
						trustedContacts.length < 5 && /* @__PURE__ */ jsxDEV("form", {
							onSubmit: handleAddContact,
							className: "space-y-2.5 pt-1",
							children: [
								/* @__PURE__ */ jsxDEV("div", {
									className: "grid grid-cols-1 sm:grid-cols-3 gap-2",
									children: [
										/* @__PURE__ */ jsxDEV("input", {
											type: "text",
											maxLength: 60,
											"aria-label": "Trusted contact name",
											value: contactName,
											onChange: (e) => setContactName(e.target.value),
											placeholder: "Name (e.g. Hamza)",
											className: "px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 328,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ jsxDEV("input", {
											type: "tel",
											maxLength: 30,
											"aria-label": "Trusted contact phone",
											value: contactPhone,
											onChange: (e) => setContactPhone(e.target.value),
											placeholder: "0300-1234567",
											className: "px-3 py-2 text-xs font-mono-tabular bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 337,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ jsxDEV("input", {
											type: "text",
											maxLength: 40,
											"aria-label": "Relationship",
											value: contactRelation,
											onChange: (e) => setContactRelation(e.target.value),
											placeholder: "Relation (Brother, Spouse)",
											className: "px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 346,
											columnNumber: 17
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 327,
									columnNumber: 15
								}, this),
								contactError && /* @__PURE__ */ jsxDEV("p", {
									role: "alert",
									className: "text-xs text-rose-700",
									children: contactError
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 358,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ jsxDEV("button", {
									type: "submit",
									disabled: savingContact,
									className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold disabled:opacity-60",
									children: [/* @__PURE__ */ jsxDEV(Plus, { className: "w-3.5 h-3.5" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 368,
										columnNumber: 17
									}, this), savingContact ? "Saving..." : "Add Trusted Contact"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 363,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 326,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 264,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 170,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 162,
		columnNumber: 5
	}, this);
}
export { SafetyShieldModal };
