import { A as IdCard, I as CircleCheck, L as CircleAlert, O as MapPin, W as ArrowRight, c as BrandLogo, h as User, k as Mail, x as ShieldCheck, z as Briefcase } from "../entry-server.js";
import { t as Gift } from "./gift-Dx_Dqvt3.js";
import { t as Lock } from "./lock-DESDQBHZ.js";
import { t as Phone } from "./phone-DxlPJKab.js";
import { a as Upload, i as formatDataUrlSizeKb, o as Trash2, t as compressCnicImageFile } from "./imageUpload-DYt3Hqmc.js";
import { i as useAuth, n as loadPendingReferralCode } from "./AuthContext-Dvs2Bg5l.js";
import { on as normalizeReferralCode, zn as validateMandatoryAccountFields } from "./kaamLogic-CZR4QLYr.js";
import { useRef, useState } from "react";
import { jsxDEV } from "react/jsx-dev-runtime";
// src/pages/SignupPage.tsx
var _jsxFileName = "/app/applet/src/pages/SignupPage.tsx";
function getReturnParamsFromUrl() {
	const rawSearch = typeof window !== "undefined" ? window.location.search : "";
	const params = new URLSearchParams(rawSearch);
	const redirect = params.get("redirect");
	const service = params.get("service") || "";
	const city = params.get("city") || "";
	const area = params.get("area") || "";
	const isPostFlow = redirect === "post" || Boolean(service || city || area);
	const postParams = new URLSearchParams();
	if (isPostFlow) postParams.set("post", "1");
	if (service) postParams.set("service", service);
	if (city) postParams.set("city", city);
	if (area) postParams.set("area", area);
	return {
		isPostFlow,
		initialAreaLabel: area && city ? `${area}, ${city}` : area || city || "",
		initialReferralCode: normalizeReferralCode(params.get("ref") || "") || (typeof window !== "undefined" ? loadPendingReferralCode() : ""),
		rawQuery: rawSearch.replace(/^\?/, ""),
		postQuery: postParams.toString()
	};
}
function SignupPage({ navigate }) {
	const returnContext = getReturnParamsFromUrl();
	const { loginWithGoogle, signupWithEmail } = useAuth();
	const [accountType, setAccountType] = useState("customer");
	const [displayName, setDisplayName] = useState("");
	const [defaultArea, setDefaultArea] = useState(returnContext.initialAreaLabel);
	const [phone, setPhone] = useState("");
	const [address, setAddress] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [referralCode, setReferralCode] = useState(returnContext.initialReferralCode);
	const [cnicFrontDataUrl, setCnicFrontDataUrl] = useState("");
	const [cnicBackDataUrl, setCnicBackDataUrl] = useState("");
	const [cnicFrontName, setCnicFrontName] = useState("");
	const [cnicBackName, setCnicBackName] = useState("");
	const [processingFront, setProcessingFront] = useState(false);
	const [processingBack, setProcessingBack] = useState(false);
	const [acceptedPolicies, setAcceptedPolicies] = useState(false);
	const [error, setError] = useState("");
	const [fieldErrors, setFieldErrors] = useState({});
	const [verificationSent, setVerificationSent] = useState(false);
	const [loading, setLoading] = useState(false);
	const cnicFrontInputRef = useRef(null);
	const cnicBackInputRef = useRef(null);
	const clearFieldError = (key) => {
		setFieldErrors((prev) => {
			if (!prev[key]) return prev;
			const next = { ...prev };
			delete next[key];
			return next;
		});
	};
	const mapAuthError = (err) => {
		const code = err?.code || "";
		if (code === "auth/operation-not-allowed") return "Email/Password sign-up is not yet enabled in Firebase Console (Authentication → Sign-in method). Please use \"Continue with Google\" below or enable Email/Password in Firebase Console.";
		if (code === "auth/email-already-in-use") return "An account with this email already exists. Please log in instead.";
		if (code === "auth/weak-password") return "Please choose a stronger password (at least 6 characters).";
		if (code === "auth/popup-closed-by-user") return "Google sign-up popup was closed before completing.";
		return err instanceof Error ? err.message : "Unable to create account. Please try again.";
	};
	const handleCnicUpload = async (side, e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		setError("");
		clearFieldError(side === "front" ? "cnicFront" : "cnicBack");
		if (side === "front") setProcessingFront(true);
		else setProcessingBack(true);
		try {
			const compressed = await compressCnicImageFile(file);
			if (side === "front") {
				setCnicFrontDataUrl(compressed);
				setCnicFrontName(file.name);
			} else {
				setCnicBackDataUrl(compressed);
				setCnicBackName(file.name);
			}
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Unable to process CNIC photo.";
			setError(msg);
			setFieldErrors((prev) => ({
				...prev,
				[side === "front" ? "cnicFront" : "cnicBack"]: msg
			}));
		} finally {
			if (side === "front") setProcessingFront(false);
			else setProcessingBack(false);
		}
	};
	const handleGoogleSignup = async () => {
		setError("");
		const check = validateMandatoryAccountFields({
			displayName,
			phone,
			email,
			requireEmailAndPassword: false,
			cnicFrontDataUrl,
			cnicBackDataUrl,
			acceptedPolicies
		});
		if (!check.valid) {
			setFieldErrors(check.fieldErrors);
			setError(check.error || "Please complete all mandatory fields before signing up.");
			return;
		}
		setFieldErrors({});
		setLoading(true);
		try {
			await loginWithGoogle({
				displayName,
				accountType,
				defaultArea,
				phone,
				address,
				cnicFrontDataUrl,
				cnicBackDataUrl,
				referralCode: referralCode.trim() || void 0
			});
			navigate("/app", returnContext.postQuery || void 0);
		} catch (err) {
			setError(mapAuthError(err));
		} finally {
			setLoading(false);
		}
	};
	const handleEmailSignup = async (e) => {
		e.preventDefault();
		setError("");
		const check = validateMandatoryAccountFields({
			displayName,
			phone,
			email,
			password,
			requireEmailAndPassword: true,
			cnicFrontDataUrl,
			cnicBackDataUrl,
			acceptedPolicies
		});
		if (!check.valid) {
			setFieldErrors(check.fieldErrors);
			setError(check.error || "Please complete all mandatory fields before creating your account.");
			return;
		}
		setFieldErrors({});
		setLoading(true);
		try {
			await signupWithEmail({
				displayName,
				email,
				password,
				accountType,
				defaultArea,
				phone,
				address,
				cnicFrontDataUrl,
				cnicBackDataUrl,
				referralCode: referralCode.trim() || void 0
			});
			setVerificationSent(true);
		} catch (err) {
			setError(mapAuthError(err));
		} finally {
			setLoading(false);
		}
	};
	if (verificationSent) return /* @__PURE__ */ jsxDEV("div", {
		className: "min-h-[calc(100vh-12rem)] kaam-page-canvas py-12 px-6 flex items-center justify-center",
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "w-full max-w-md bg-white border border-slate-200 rounded-2xl p-8 space-y-5",
			children: [
				/* @__PURE__ */ jsxDEV("h1", {
					className: "text-2xl font-bold text-slate-900",
					children: "Verify your email address"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 228,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("p", {
					className: "text-sm text-slate-600 leading-relaxed",
					children: [
						"We sent a verification link to ",
						/* @__PURE__ */ jsxDEV("span", {
							className: "font-semibold text-slate-900",
							children: email
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 230,
							columnNumber: 44
						}, this),
						". Click the link in your inbox, then open the marketplace to finalize your profile and CNIC verification."
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 229,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("button", {
					type: "button",
					onClick: () => navigate("/app", returnContext.postQuery || void 0),
					className: "w-full py-3 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold transition-colors",
					children: "Continue to Marketplace"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 234,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 227,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 226,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ jsxDEV("div", {
		className: "min-h-[calc(100vh-12rem)] kaam-page-canvas py-10 px-6 flex items-center justify-center",
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "w-full max-w-2xl bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6",
			children: [
				/* @__PURE__ */ jsxDEV("div", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "flex items-center gap-2 text-sm font-semibold text-teal-700",
							children: [
								/* @__PURE__ */ jsxDEV(BrandLogo, { size: "sm" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 251,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("span", {
									"aria-hidden": "true",
									className: "text-slate-400",
									children: "·"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 252,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("span", { children: "Create verified account" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 253,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 250,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("h1", {
							className: "text-2xl font-bold tracking-tight text-slate-900",
							children: "Join Kaam as a customer or skilled worker"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 255,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("p", {
							className: "text-sm text-slate-600",
							children: "Name, Phone Number, Email, CNIC Front, and CNIC Back are mandatory for account creation. Your CNIC and phone number stay strictly private."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 258,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 249,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ jsxDEV("span", {
						className: "block text-sm font-medium text-slate-700",
						children: "I want to:"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 266,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
						children: [/* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => setAccountType("customer"),
							className: `p-3.5 rounded-xl border text-left transition-colors ${accountType === "customer" ? "border-teal-700 bg-teal-50/70 text-slate-900" : "border-slate-200 bg-[#FAFAF9] text-slate-700 hover:bg-white"}`,
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "flex items-center gap-2 font-semibold text-sm",
								children: [/* @__PURE__ */ jsxDEV(User, { className: "w-4 h-4 text-teal-700 shrink-0" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 278,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("span", { children: "Hire Workers" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 279,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 277,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-500 mt-1",
								children: "Post tasks & compare offers"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 281,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 268,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => setAccountType("worker"),
							className: `p-3.5 rounded-xl border text-left transition-colors ${accountType === "worker" ? "border-teal-700 bg-teal-50/70 text-slate-900" : "border-slate-200 bg-[#FAFAF9] text-slate-700 hover:bg-white"}`,
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "flex items-center gap-2 font-semibold text-sm",
								children: [/* @__PURE__ */ jsxDEV(Briefcase, { className: "w-4 h-4 text-amber-700 shrink-0" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 294,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("span", { children: "Offer My Work (کاریگر)" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 295,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 293,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-500 mt-1",
								children: "Bid on nearby jobs & get alerts"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 297,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 284,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 267,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 265,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("form", {
					onSubmit: handleEmailSignup,
					className: "space-y-5",
					noValidate: true,
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "space-y-1.5",
								children: [
									/* @__PURE__ */ jsxDEV("label", {
										htmlFor: "signup-name",
										className: "block text-sm font-medium text-slate-700",
										children: ["Full Name ", /* @__PURE__ */ jsxDEV("span", {
											className: "text-rose-600",
											children: "*"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 307,
											columnNumber: 27
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 306,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("input", {
										id: "signup-name",
										type: "text",
										required: true,
										"aria-required": "true",
										"aria-invalid": Boolean(fieldErrors.displayName),
										value: displayName,
										onChange: (e) => {
											setDisplayName(e.target.value);
											clearFieldError("displayName");
										},
										placeholder: "e.g. Tariq Mahmood",
										className: `w-full px-3.5 py-2.5 text-sm bg-white border rounded-xl focus:outline-none focus:ring-2 ${fieldErrors.displayName ? "border-rose-400 focus:border-rose-600 focus:ring-rose-500/15" : "border-slate-300 focus:border-teal-700 focus:ring-teal-700/15"}`
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 309,
										columnNumber: 15
									}, this),
									fieldErrors.displayName && /* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-rose-700 font-medium",
										children: fieldErrors.displayName
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 328,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 305,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "space-y-1.5",
								children: [
									/* @__PURE__ */ jsxDEV("label", {
										htmlFor: "signup-phone",
										className: "block text-sm font-medium text-slate-700",
										children: ["Phone Number ", /* @__PURE__ */ jsxDEV("span", {
											className: "text-rose-600",
											children: "*"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 334,
											columnNumber: 30
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 333,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("div", {
										className: "relative",
										children: [/* @__PURE__ */ jsxDEV(Phone, { className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 337,
											columnNumber: 17
										}, this), /* @__PURE__ */ jsxDEV("input", {
											id: "signup-phone",
											type: "tel",
											required: true,
											"aria-required": "true",
											"aria-invalid": Boolean(fieldErrors.phone),
											value: phone,
											onChange: (e) => {
												setPhone(e.target.value);
												clearFieldError("phone");
											},
											placeholder: "0300-1234567",
											className: `w-full pl-9 pr-3.5 py-2.5 text-sm bg-white border rounded-xl focus:outline-none focus:ring-2 ${fieldErrors.phone ? "border-rose-400 focus:border-rose-600 focus:ring-rose-500/15" : "border-slate-300 focus:border-teal-700 focus:ring-teal-700/15"}`
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 338,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 336,
										columnNumber: 15
									}, this),
									fieldErrors.phone && /* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-rose-700 font-medium",
										children: fieldErrors.phone
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 358,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 332,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 304,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "space-y-1.5",
								children: [
									/* @__PURE__ */ jsxDEV("label", {
										htmlFor: "signup-email",
										className: "block text-sm font-medium text-slate-700",
										children: ["Email Address ", /* @__PURE__ */ jsxDEV("span", {
											className: "text-rose-600",
											children: "*"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 366,
											columnNumber: 31
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 365,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("div", {
										className: "relative",
										children: [/* @__PURE__ */ jsxDEV(Mail, { className: "w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 369,
											columnNumber: 17
										}, this), /* @__PURE__ */ jsxDEV("input", {
											id: "signup-email",
											type: "email",
											required: true,
											"aria-required": "true",
											"aria-invalid": Boolean(fieldErrors.email),
											autoComplete: "email",
											value: email,
											onChange: (e) => {
												setEmail(e.target.value);
												clearFieldError("email");
											},
											placeholder: "you@example.com",
											className: `w-full pl-10 pr-3.5 py-2.5 text-sm bg-white border rounded-xl focus:outline-none focus:ring-2 ${fieldErrors.email ? "border-rose-400 focus:border-rose-600 focus:ring-rose-500/15" : "border-slate-300 focus:border-teal-700 focus:ring-teal-700/15"}`
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 370,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 368,
										columnNumber: 15
									}, this),
									fieldErrors.email && /* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-rose-700 font-medium",
										children: fieldErrors.email
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 391,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 364,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "space-y-1.5",
								children: [
									/* @__PURE__ */ jsxDEV("label", {
										htmlFor: "signup-password",
										className: "block text-sm font-medium text-slate-700",
										children: ["Password ", /* @__PURE__ */ jsxDEV("span", {
											className: "text-rose-600",
											children: "*"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 397,
											columnNumber: 26
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 396,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("div", {
										className: "relative",
										children: [/* @__PURE__ */ jsxDEV(Lock, { className: "w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 400,
											columnNumber: 17
										}, this), /* @__PURE__ */ jsxDEV("input", {
											id: "signup-password",
											type: "password",
											required: true,
											"aria-required": "true",
											"aria-invalid": Boolean(fieldErrors.password),
											autoComplete: "new-password",
											value: password,
											onChange: (e) => {
												setPassword(e.target.value);
												clearFieldError("password");
											},
											placeholder: "Minimum 6 characters",
											className: `w-full pl-10 pr-3.5 py-2.5 text-sm bg-white border rounded-xl focus:outline-none focus:ring-2 ${fieldErrors.password ? "border-rose-400 focus:border-rose-600 focus:ring-rose-500/15" : "border-slate-300 focus:border-teal-700 focus:ring-teal-700/15"}`
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 401,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 399,
										columnNumber: 15
									}, this),
									fieldErrors.password && /* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-rose-700 font-medium",
										children: fieldErrors.password
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 422,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 395,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 363,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ jsxDEV("label", {
									htmlFor: "signup-area",
									className: "block text-sm font-medium text-slate-700",
									children: "Neighborhood / Area"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 429,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("div", {
									className: "relative",
									children: [/* @__PURE__ */ jsxDEV(MapPin, { className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 433,
										columnNumber: 17
									}, this), /* @__PURE__ */ jsxDEV("input", {
										id: "signup-area",
										type: "text",
										value: defaultArea,
										onChange: (e) => setDefaultArea(e.target.value),
										placeholder: "e.g. Gulberg III, Lahore",
										className: "w-full pl-9 pr-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 434,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 432,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 428,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ jsxDEV("label", {
									htmlFor: "signup-address",
									className: "block text-sm font-medium text-slate-700",
									children: "Home / Shop address (private)"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 446,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("input", {
									id: "signup-address",
									type: "text",
									maxLength: 200,
									value: address,
									onChange: (e) => setAddress(e.target.value),
									placeholder: "e.g. House 14, Block C",
									className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 449,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 445,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 427,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ jsxDEV("label", {
								htmlFor: "signup-referral",
								className: "block text-sm font-medium text-slate-700",
								children: "Friend Referral Code (optional — unlock Rs. 200 welcome bonus)"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 462,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "relative",
								children: [/* @__PURE__ */ jsxDEV(Gift, { className: "w-4 h-4 text-teal-700 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 466,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("input", {
									id: "signup-referral",
									type: "text",
									maxLength: 12,
									value: referralCode,
									onChange: (e) => setReferralCode(normalizeReferralCode(e.target.value)),
									placeholder: "e.g. KAAMAYAN1234",
									className: "w-full pl-9 pr-3.5 py-2.5 text-sm font-mono-tabular uppercase bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 467,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 465,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 461,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-3",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "space-y-0.5",
									children: [/* @__PURE__ */ jsxDEV("div", {
										className: "flex items-center gap-2 text-sm font-semibold text-slate-900",
										children: [/* @__PURE__ */ jsxDEV(IdCard, { className: "w-4 h-4 text-teal-700 shrink-0" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 484,
											columnNumber: 19
										}, this), /* @__PURE__ */ jsxDEV("span", { children: ["CNIC Front & CNIC Back Uploads ", /* @__PURE__ */ jsxDEV("span", {
											className: "text-rose-600",
											children: "*"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 486,
											columnNumber: 56
										}, this)] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 485,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 483,
										columnNumber: 17
									}, this), /* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-slate-600",
										children: "Upload clear photos of both sides of your CNIC (JPG, PNG, or WebP). Stored in owner-only private Firestore storage."
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 489,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 482,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV(ShieldCheck, {
									className: "w-5 h-5 text-teal-700 shrink-0",
									"aria-hidden": "true"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 494,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 481,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "space-y-2",
									children: [
										/* @__PURE__ */ jsxDEV("label", {
											htmlFor: "signup-cnic-front",
											className: "block text-xs font-semibold text-slate-700",
											children: ["CNIC Front ", /* @__PURE__ */ jsxDEV("span", {
												className: "text-rose-600",
												children: "*"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 504,
												columnNumber: 30
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 500,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ jsxDEV("input", {
											ref: cnicFrontInputRef,
											id: "signup-cnic-front",
											name: "cnicFront",
											type: "file",
											required: true,
											"aria-required": "true",
											"aria-invalid": Boolean(fieldErrors.cnicFront),
											accept: "image/jpeg,image/png,image/webp",
											onChange: (e) => void handleCnicUpload("front", e),
											className: "sr-only"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 506,
											columnNumber: 17
										}, this),
										cnicFrontDataUrl ? /* @__PURE__ */ jsxDEV("div", {
											className: "p-2.5 rounded-xl bg-white border border-teal-300 space-y-2",
											children: [/* @__PURE__ */ jsxDEV("img", {
												src: cnicFrontDataUrl,
												alt: "Uploaded CNIC Front preview",
												loading: "lazy",
												decoding: "async",
												className: "w-full h-28 object-cover rounded-lg border border-slate-200"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 520,
												columnNumber: 21
											}, this), /* @__PURE__ */ jsxDEV("div", {
												className: "flex items-center justify-between gap-2 text-[11px]",
												children: [/* @__PURE__ */ jsxDEV("span", {
													className: "inline-flex items-center gap-1 font-semibold text-teal-800 truncate",
													children: [
														/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 529,
															columnNumber: 25
														}, this),
														/* @__PURE__ */ jsxDEV("span", {
															className: "truncate",
															children: cnicFrontName || "CNIC Front"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 530,
															columnNumber: 25
														}, this),
														/* @__PURE__ */ jsxDEV("span", {
															className: "text-slate-500 font-normal",
															children: [
																"(",
																formatDataUrlSizeKb(cnicFrontDataUrl),
																")"
															]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 531,
															columnNumber: 25
														}, this)
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 528,
													columnNumber: 23
												}, this), /* @__PURE__ */ jsxDEV("button", {
													type: "button",
													onClick: () => {
														setCnicFrontDataUrl("");
														setCnicFrontName("");
													},
													"aria-label": "Remove CNIC Front photo",
													className: "inline-flex items-center gap-1 text-rose-700 hover:text-rose-900 font-semibold shrink-0",
													children: [/* @__PURE__ */ jsxDEV(Trash2, { className: "w-3 h-3" }, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 544,
														columnNumber: 25
													}, this), "Remove"]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 535,
													columnNumber: 23
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 527,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 519,
											columnNumber: 19
										}, this) : /* @__PURE__ */ jsxDEV("button", {
											type: "button",
											onClick: () => cnicFrontInputRef.current?.click(),
											className: `w-full flex flex-col items-center justify-center gap-1.5 h-28 px-3 rounded-xl border border-dashed bg-white hover:border-teal-700 hover:bg-teal-50/40 text-center transition-colors ${fieldErrors.cnicFront ? "border-rose-400 bg-rose-50/30" : "border-slate-300"}`,
											children: [
												/* @__PURE__ */ jsxDEV(Upload, { className: "w-4 h-4 text-teal-700" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 557,
													columnNumber: 21
												}, this),
												/* @__PURE__ */ jsxDEV("span", {
													className: "text-xs font-semibold text-slate-800",
													children: processingFront ? "Compressing image..." : "Upload CNIC Front"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 558,
													columnNumber: 21
												}, this),
												/* @__PURE__ */ jsxDEV("span", {
													className: "text-[11px] text-slate-500",
													children: "JPG, PNG, or WebP"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 561,
													columnNumber: 21
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 550,
											columnNumber: 19
										}, this),
										fieldErrors.cnicFront && /* @__PURE__ */ jsxDEV("p", {
											className: "text-xs text-rose-700 font-medium",
											children: fieldErrors.cnicFront
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 565,
											columnNumber: 19
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 499,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("div", {
									className: "space-y-2",
									children: [
										/* @__PURE__ */ jsxDEV("label", {
											htmlFor: "signup-cnic-back",
											className: "block text-xs font-semibold text-slate-700",
											children: ["CNIC Back ", /* @__PURE__ */ jsxDEV("span", {
												className: "text-rose-600",
												children: "*"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 575,
												columnNumber: 29
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 571,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ jsxDEV("input", {
											ref: cnicBackInputRef,
											id: "signup-cnic-back",
											name: "cnicBack",
											type: "file",
											required: true,
											"aria-required": "true",
											"aria-invalid": Boolean(fieldErrors.cnicBack),
											accept: "image/jpeg,image/png,image/webp",
											onChange: (e) => void handleCnicUpload("back", e),
											className: "sr-only"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 577,
											columnNumber: 17
										}, this),
										cnicBackDataUrl ? /* @__PURE__ */ jsxDEV("div", {
											className: "p-2.5 rounded-xl bg-white border border-teal-300 space-y-2",
											children: [/* @__PURE__ */ jsxDEV("img", {
												src: cnicBackDataUrl,
												alt: "Uploaded CNIC Back preview",
												loading: "lazy",
												decoding: "async",
												className: "w-full h-28 object-cover rounded-lg border border-slate-200"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 591,
												columnNumber: 21
											}, this), /* @__PURE__ */ jsxDEV("div", {
												className: "flex items-center justify-between gap-2 text-[11px]",
												children: [/* @__PURE__ */ jsxDEV("span", {
													className: "inline-flex items-center gap-1 font-semibold text-teal-800 truncate",
													children: [
														/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 600,
															columnNumber: 25
														}, this),
														/* @__PURE__ */ jsxDEV("span", {
															className: "truncate",
															children: cnicBackName || "CNIC Back"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 601,
															columnNumber: 25
														}, this),
														/* @__PURE__ */ jsxDEV("span", {
															className: "text-slate-500 font-normal",
															children: [
																"(",
																formatDataUrlSizeKb(cnicBackDataUrl),
																")"
															]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 602,
															columnNumber: 25
														}, this)
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 599,
													columnNumber: 23
												}, this), /* @__PURE__ */ jsxDEV("button", {
													type: "button",
													onClick: () => {
														setCnicBackDataUrl("");
														setCnicBackName("");
													},
													"aria-label": "Remove CNIC Back photo",
													className: "inline-flex items-center gap-1 text-rose-700 hover:text-rose-900 font-semibold shrink-0",
													children: [/* @__PURE__ */ jsxDEV(Trash2, { className: "w-3 h-3" }, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 615,
														columnNumber: 25
													}, this), "Remove"]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 606,
													columnNumber: 23
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 598,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 590,
											columnNumber: 19
										}, this) : /* @__PURE__ */ jsxDEV("button", {
											type: "button",
											onClick: () => cnicBackInputRef.current?.click(),
											className: `w-full flex flex-col items-center justify-center gap-1.5 h-28 px-3 rounded-xl border border-dashed bg-white hover:border-teal-700 hover:bg-teal-50/40 text-center transition-colors ${fieldErrors.cnicBack ? "border-rose-400 bg-rose-50/30" : "border-slate-300"}`,
											children: [
												/* @__PURE__ */ jsxDEV(Upload, { className: "w-4 h-4 text-teal-700" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 628,
													columnNumber: 21
												}, this),
												/* @__PURE__ */ jsxDEV("span", {
													className: "text-xs font-semibold text-slate-800",
													children: processingBack ? "Compressing image..." : "Upload CNIC Back"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 629,
													columnNumber: 21
												}, this),
												/* @__PURE__ */ jsxDEV("span", {
													className: "text-[11px] text-slate-500",
													children: "JPG, PNG, or WebP"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 632,
													columnNumber: 21
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 621,
											columnNumber: 19
										}, this),
										fieldErrors.cnicBack && /* @__PURE__ */ jsxDEV("p", {
											className: "text-xs text-rose-700 font-medium",
											children: fieldErrors.cnicBack
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 636,
											columnNumber: 19
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 570,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 497,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 480,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ jsxDEV("label", {
								className: `flex items-start gap-3 p-3.5 rounded-xl bg-[#FAFAF9] border cursor-pointer ${fieldErrors.acceptedPolicies ? "border-rose-400" : "border-slate-200"}`,
								children: [/* @__PURE__ */ jsxDEV("input", {
									type: "checkbox",
									checked: acceptedPolicies,
									onChange: (e) => {
										setAcceptedPolicies(e.target.checked);
										clearFieldError("acceptedPolicies");
									},
									className: "mt-1 h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-700"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 648,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("span", {
									className: "text-xs text-slate-600 leading-relaxed",
									children: [
										"I agree to Kaam's",
										" ",
										/* @__PURE__ */ jsxDEV("a", {
											href: "/terms",
											onClick: (e) => {
												e.preventDefault();
												navigate("/terms");
											},
											className: "font-semibold text-teal-700 underline underline-offset-2",
											children: "Terms & Conditions"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 659,
											columnNumber: 17
										}, this),
										",",
										" ",
										/* @__PURE__ */ jsxDEV("a", {
											href: "/privacy",
											onClick: (e) => {
												e.preventDefault();
												navigate("/privacy");
											},
											className: "font-semibold text-teal-700 underline underline-offset-2",
											children: "Privacy Policy"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 670,
											columnNumber: 17
										}, this),
										",",
										" ",
										/* @__PURE__ */ jsxDEV("a", {
											href: "/client-policy",
											onClick: (e) => {
												e.preventDefault();
												navigate("/client-policy");
											},
											className: "font-semibold text-teal-700 underline underline-offset-2",
											children: "Client Policy"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 681,
											columnNumber: 17
										}, this),
										", and",
										" ",
										/* @__PURE__ */ jsxDEV("a", {
											href: "/worker-policy",
											onClick: (e) => {
												e.preventDefault();
												navigate("/worker-policy");
											},
											className: "font-semibold text-teal-700 underline underline-offset-2",
											children: "Worker Policy"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 692,
											columnNumber: 17
										}, this),
										"."
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 657,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 643,
								columnNumber: 13
							}, this), fieldErrors.acceptedPolicies && /* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-rose-700 font-medium",
								children: fieldErrors.acceptedPolicies
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 706,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 642,
							columnNumber: 11
						}, this),
						error && /* @__PURE__ */ jsxDEV("div", {
							role: "alert",
							className: "p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-2.5",
							children: [/* @__PURE__ */ jsxDEV(CircleAlert, { className: "w-4 h-4 shrink-0 mt-0.5" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 715,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("span", { children: error }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 716,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 711,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("button", {
							type: "submit",
							disabled: loading || processingFront || processingBack,
							className: "w-full py-3 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-60",
							children: [loading ? "Creating account..." : "Create Verified Account", /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-4 h-4" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 726,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 720,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 302,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "relative flex items-center py-1",
					children: [
						/* @__PURE__ */ jsxDEV("div", { className: "flex-grow border-t border-slate-200" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 731,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("span", {
							className: "shrink mx-3 text-xs font-medium text-slate-400",
							children: "or finish with Google (requires Name, Phone & CNIC above)"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 732,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", { className: "flex-grow border-t border-slate-200" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 735,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 730,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("button", {
					type: "button",
					onClick: handleGoogleSignup,
					disabled: loading || processingFront || processingBack,
					className: "w-full py-3 px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-sm font-semibold flex items-center justify-center gap-3 transition-colors disabled:opacity-60",
					children: [/* @__PURE__ */ jsxDEV("svg", {
						className: "w-4 h-4 shrink-0",
						viewBox: "0 0 24 24",
						"aria-hidden": "true",
						children: [
							/* @__PURE__ */ jsxDEV("path", {
								fill: "#4285F4",
								d: "M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97Z"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 745,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("path", {
								fill: "#34A853",
								d: "M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 749,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("path", {
								fill: "#FBBC05",
								d: "M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 753,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("path", {
								fill: "#EA4335",
								d: "M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 757,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 744,
						columnNumber: 11
					}, this), "Sign up with Google"]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 738,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "pt-4 border-t border-slate-200 text-center text-sm text-slate-600",
					children: [
						"Already have an account?",
						" ",
						/* @__PURE__ */ jsxDEV("a", {
							href: "/login",
							onClick: (e) => {
								e.preventDefault();
								navigate("/login", returnContext.rawQuery || void 0);
							},
							className: "font-semibold text-teal-700 hover:underline",
							children: "Log in"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 767,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 765,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 248,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 247,
		columnNumber: 5
	}, this);
}
export { SignupPage };
