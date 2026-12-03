import { E as Mail, N as CircleAlert, o as BrandLogo, z as ArrowRight } from "../entry-server.js";
import { t as Lock } from "./lock-DESDQBHZ.js";
import { i as useAuth } from "./AuthContext-DRhFwz0D.js";
import { useState } from "react";
import { jsxDEV } from "react/jsx-dev-runtime";
// src/pages/LoginPage.tsx
var _jsxFileName = "/app/applet/src/pages/LoginPage.tsx";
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
		rawQuery: rawSearch.replace(/^\?/, ""),
		postQuery: postParams.toString()
	};
}
function LoginPage({ navigate }) {
	const { loginWithGoogle, loginWithEmail } = useAuth();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);
	const returnContext = getReturnParamsFromUrl();
	const mapAuthError = (err) => {
		const code = err?.code || "";
		if (code === "auth/operation-not-allowed") return "Email/Password sign-in is not yet enabled in Firebase Console (Authentication → Sign-in method). Use Google Sign-In below or enable Email/Password in Firebase Console.";
		if (code === "auth/invalid-credential" || code === "auth/wrong-password" || code === "auth/user-not-found") return "Incorrect email or password. Please check your credentials and try again.";
		if (code === "auth/popup-closed-by-user") return "Google sign-in popup was closed before finishing.";
		return err instanceof Error ? err.message : "Unable to sign in. Please try again.";
	};
	const handleGoogleLogin = async () => {
		setError("");
		setLoading(true);
		try {
			await loginWithGoogle();
			navigate("/app", returnContext.postQuery || void 0);
		} catch (err) {
			setError(mapAuthError(err));
		} finally {
			setLoading(false);
		}
	};
	const handleEmailLogin = async (e) => {
		e.preventDefault();
		setError("");
		if (!email.trim() || !password) {
			setError("Please enter both your email address and password.");
			return;
		}
		setLoading(true);
		try {
			await loginWithEmail(email, password);
			navigate("/app", returnContext.postQuery || void 0);
		} catch (err) {
			setError(mapAuthError(err));
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ jsxDEV("div", {
		className: "min-h-[calc(100vh-12rem)] kaam-page-canvas py-12 px-6 flex items-center justify-center",
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "w-full max-w-md bg-white border border-slate-200 rounded-2xl p-8 space-y-6",
			children: [
				/* @__PURE__ */ jsxDEV("div", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "flex items-center gap-2 text-sm font-semibold text-teal-700",
							children: [
								/* @__PURE__ */ jsxDEV(BrandLogo, { size: "sm" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 91,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("span", {
									"aria-hidden": "true",
									className: "text-slate-400",
									children: "·"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 92,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("span", { children: "Welcome back" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 93,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 90,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("h1", {
							className: "text-2xl font-bold tracking-tight text-slate-900",
							children: "Log in to your Kaam account"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 95,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("p", {
							className: "text-sm text-slate-600",
							children: "Post work requests, review live worker offers, or manage your skilled worker profile."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 98,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 89,
					columnNumber: 9
				}, this),
				error && /* @__PURE__ */ jsxDEV("div", {
					role: "alert",
					className: "p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-2.5",
					children: [/* @__PURE__ */ jsxDEV(CircleAlert, { className: "w-4 h-4 shrink-0 mt-0.5" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 108,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("span", { children: error }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 109,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 104,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("button", {
					type: "button",
					onClick: handleGoogleLogin,
					disabled: loading,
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
								lineNumber: 120,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("path", {
								fill: "#34A853",
								d: "M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 124,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("path", {
								fill: "#FBBC05",
								d: "M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 128,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("path", {
								fill: "#EA4335",
								d: "M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 132,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 119,
						columnNumber: 11
					}, this), "Continue with Google"]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 113,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "relative flex items-center py-1",
					children: [
						/* @__PURE__ */ jsxDEV("div", { className: "flex-grow border-t border-slate-200" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 141,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("span", {
							className: "shrink mx-3 text-xs font-medium text-slate-400",
							children: "or use email"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 142,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", { className: "flex-grow border-t border-slate-200" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 143,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 140,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("form", {
					onSubmit: handleEmailLogin,
					className: "space-y-4",
					noValidate: true,
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ jsxDEV("label", {
								htmlFor: "login-email",
								className: "block text-sm font-medium text-slate-700",
								children: "Email address"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 148,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "relative",
								children: [/* @__PURE__ */ jsxDEV(Mail, { className: "w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 152,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("input", {
									id: "login-email",
									type: "email",
									autoComplete: "email",
									value: email,
									onChange: (e) => setEmail(e.target.value),
									placeholder: "you@example.com",
									className: "w-full pl-10 pr-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 153,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 151,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 147,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ jsxDEV("label", {
								htmlFor: "login-password",
								className: "block text-sm font-medium text-slate-700",
								children: "Password"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 166,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "relative",
								children: [/* @__PURE__ */ jsxDEV(Lock, { className: "w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 170,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("input", {
									id: "login-password",
									type: "password",
									autoComplete: "current-password",
									value: password,
									onChange: (e) => setPassword(e.target.value),
									placeholder: "Enter your password",
									className: "w-full pl-10 pr-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 171,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 169,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 165,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("button", {
							type: "submit",
							disabled: loading,
							className: "w-full py-3 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-60",
							children: [loading ? "Signing in..." : "Log In", /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-4 h-4" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 189,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 183,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 146,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "pt-4 border-t border-slate-200 space-y-3 text-center text-sm",
					children: [/* @__PURE__ */ jsxDEV("p", {
						className: "text-slate-600",
						children: [
							"New to Kaam?",
							" ",
							/* @__PURE__ */ jsxDEV("a", {
								href: "/signup",
								onClick: (e) => {
									e.preventDefault();
									navigate("/signup", returnContext.rawQuery || void 0);
								},
								className: "font-semibold text-teal-700 hover:underline",
								children: "Create an account"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 196,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 194,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-xs text-slate-500 flex items-center justify-center gap-3",
						children: [
							/* @__PURE__ */ jsxDEV("a", {
								href: "/privacy",
								onClick: (e) => {
									e.preventDefault();
									navigate("/privacy");
								},
								className: "hover:text-slate-800 underline underline-offset-2",
								children: "Privacy Policy"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 208,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("span", {
								"aria-hidden": "true",
								children: "·"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 218,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("a", {
								href: "/terms",
								onClick: (e) => {
									e.preventDefault();
									navigate("/terms");
								},
								className: "hover:text-slate-800 underline underline-offset-2",
								children: "Terms & Conditions"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 219,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 207,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 193,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 88,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 87,
		columnNumber: 5
	}, this);
}
export { LoginPage };
