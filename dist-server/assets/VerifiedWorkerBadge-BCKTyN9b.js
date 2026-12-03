import { t as createLucideIcon } from "./createLucideIcon-EzTpDrp8.js";
import { Ut as getWorkerVerificationBadgeInfo, Zt as isWorkerVerifiedBadge } from "./kaamLogic-C7VI75V4.js";
import { L as BadgeCheck, N as CircleAlert, j as Clock } from "../entry-server.js";
import { jsxDEV } from "react/jsx-dev-runtime";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Flag = createLucideIcon("flag", [["path", {
	d: "M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528",
	key: "1jaruq"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var RotateCcw = createLucideIcon("rotate-ccw", [["path", {
	d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
	key: "1357e3"
}], ["path", {
	d: "M3 3v5h5",
	key: "1xhq8a"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Shield = createLucideIcon("shield", [["path", {
	d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
	key: "oel41y"
}]]);
// src/components/VerifiedWorkerBadge.tsx
var _jsxFileName = "/app/applet/src/components/VerifiedWorkerBadge.tsx";
function VerifiedWorkerBadge({ worker, size = "sm", showCertificationTitle = false, showNonVerifiedStatus = false }) {
	const verified = isWorkerVerifiedBadge(worker);
	const info = getWorkerVerificationBadgeInfo(worker);
	if (!verified && !showNonVerifiedStatus) return null;
	if (verified) {
		const sizeClass = size === "xs" ? "px-1.5 py-0.5 text-[10px] gap-1" : size === "md" ? "px-2.5 py-1 text-xs gap-1.5" : "px-2 py-0.5 text-[11px] gap-1";
		const iconSize = size === "xs" ? "w-3 h-3" : size === "md" ? "w-3.5 h-3.5" : "w-3 h-3";
		return /* @__PURE__ */ jsxDEV("span", {
			className: `inline-flex items-center rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold ${sizeClass}`,
			title: info.detailText,
			"aria-label": info.certificationTitle ? `Verified worker (${info.certificationTitle})` : "Verified worker credentials on file",
			children: [
				/* @__PURE__ */ jsxDEV(BadgeCheck, { className: `${iconSize} text-emerald-700 shrink-0` }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 54,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("span", { children: "Verified" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 55,
					columnNumber: 9
				}, this),
				showCertificationTitle && info.certificationTitle ? /* @__PURE__ */ jsxDEV("span", {
					className: "text-emerald-700 font-medium truncate max-w-[180px]",
					children: ["· ", info.certificationTitle]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 57,
					columnNumber: 11
				}, this) : null
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 45,
			columnNumber: 7
		}, this);
	}
	const toneClass = info.status === "pending" ? "bg-amber-50 border-amber-200 text-amber-900" : info.status === "rejected" ? "bg-rose-50 border-rose-200 text-rose-800" : "bg-slate-100 border-slate-200 text-slate-700";
	const Icon = info.status === "pending" ? Clock : info.status === "rejected" ? CircleAlert : Shield;
	return /* @__PURE__ */ jsxDEV("span", {
		className: `inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[11px] font-semibold ${toneClass}`,
		title: info.detailText,
		children: [/* @__PURE__ */ jsxDEV(Icon, { className: "w-3 h-3 shrink-0" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 81,
			columnNumber: 7
		}, this), /* @__PURE__ */ jsxDEV("span", { children: info.shortLabel }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 82,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 77,
		columnNumber: 5
	}, this);
}
export { Flag as i, Shield as n, RotateCcw as r, VerifiedWorkerBadge as t };
