import { initializeApp } from "firebase/app";
import { GoogleAuthProvider, getAuth } from "firebase/auth";
// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var firebase_applet_config_default = {
	projectId: "gen-lang-client-0747941165",
	appId: "1:883285349738:web:16e0c546b0220e18020113",
	apiKey: "AIzaSyBz6_CDJ5CJTBC2HZ3bZBoCU3WE5E1Vs_E",
	authDomain: "gen-lang-client-0747941165.firebaseapp.com",
	firestoreDatabaseId: "ai-studio-remixkaam-4a0cf352-cfd9-4b7c-8f0f-8b74152801d8",
	storageBucket: "gen-lang-client-0747941165.firebasestorage.app",
	messagingSenderId: "883285349738",
	measurementId: "",
	oAuthClientId: "883285349738-5tb5k5160ll0nd3sanoc28n36s8u6ufj.apps.googleusercontent.com",
	recaptchaSiteKey: ""
};
// src/firebaseAuth.ts
var firebaseAuth_exports = /* @__PURE__ */ __exportAll({
	app: () => app,
	auth: () => auth,
	firebaseClientConfig: () => firebaseClientConfig,
	googleProvider: () => googleProvider
});
var app = initializeApp(firebase_applet_config_default);
var firebaseClientConfig = firebase_applet_config_default;
var auth = getAuth(app);
var googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });
export { googleProvider as a, firebaseClientConfig as i, auth as n, __exportAll as o, firebaseAuth_exports as r, app as t };
