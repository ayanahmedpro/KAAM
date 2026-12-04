import { t as __exportAll } from "./assets/rolldown-runtime-D8jQpDG7.js";
import { t as createLucideIcon } from "./assets/createLucideIcon-EzTpDrp8.js";
import { $n as DEFAULT_OG_IMAGE_ALT, Dn as toggleAccordionItemId, In as validateContactMessageInput, Jn as OTHER_PRESET_SERVICES, Pt as getFaqCategoryCounts, S as areAllFaqItemsExpanded, Sn as saveCachedOccasionTheme, Xn as SERVICE_BY_ID, Xt as isValidOccasionThemeId, _t as formatCurrencyRs, cn as partitionHiredJobs, h as SAFETY_CHECKLIST_SECTIONS, hn as resolveLiveToastPresentation, i as CONTACT_CATEGORY_LABELS, in as normalizeOccasionThemeId, ir as getPageSeo, nr as buildOrganizationJsonLd, qn as CORE_SERVICES, rr as getBreadcrumbsForRoute, tn as loadCachedOccasionTheme, tr as buildBreadcrumbListJsonLd, u as OCCASION_THEMES, w as buildFaqPageJsonLd, wn as searchAndFilterFaqItems, x as applyRouteSeo, xn as sanitizeThemeCustomNote } from "./assets/kaamLogic-CZR4QLYr.js";
import { i as useAuth, r as savePendingReferralCode, t as AuthProvider } from "./assets/AuthContext-Dvs2Bg5l.js";
import { renderToString } from "react-dom/server";
import React, { Suspense, createContext, lazy, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowRight = createLucideIcon("arrow-right", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "m12 5 7 7-7 7",
	key: "xquz4c"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowUp = createLucideIcon("arrow-up", [["path", {
	d: "m5 12 7-7 7 7",
	key: "hav0vg"
}], ["path", {
	d: "M12 19V5",
	key: "x0mq9r"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Award = createLucideIcon("award", [["path", {
	d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
	key: "1yiouv"
}], ["circle", {
	cx: "12",
	cy: "8",
	r: "6",
	key: "1vp47v"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var BadgeCheck = createLucideIcon("badge-check", [["path", {
	d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
	key: "3c2336"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Banknote = createLucideIcon("banknote", [
	["rect", {
		width: "20",
		height: "12",
		x: "2",
		y: "6",
		rx: "2",
		key: "9lu3g6"
	}],
	["circle", {
		cx: "12",
		cy: "12",
		r: "2",
		key: "1c9p78"
	}],
	["path", {
		d: "M6 12h.01M18 12h.01",
		key: "113zkx"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var BellRing = createLucideIcon("bell-ring", [
	["path", {
		d: "M10.268 21a2 2 0 0 0 3.464 0",
		key: "vwvbt9"
	}],
	["path", {
		d: "M22 8c0-2.3-.8-4.3-2-6",
		key: "5bb3ad"
	}],
	["path", {
		d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
		key: "11g9vi"
	}],
	["path", {
		d: "M4 2C2.8 3.7 2 5.7 2 8",
		key: "tap9e0"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Bot = createLucideIcon("bot", [
	["path", {
		d: "M12 8V4H8",
		key: "hb8ula"
	}],
	["rect", {
		width: "16",
		height: "12",
		x: "4",
		y: "8",
		rx: "2",
		key: "enze0r"
	}],
	["path", {
		d: "M2 14h2",
		key: "vft8re"
	}],
	["path", {
		d: "M20 14h2",
		key: "4cs60a"
	}],
	["path", {
		d: "M15 13v2",
		key: "1xurst"
	}],
	["path", {
		d: "M9 13v2",
		key: "rq6x2g"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Briefcase = createLucideIcon("briefcase", [["path", {
	d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16",
	key: "jecpp"
}], ["rect", {
	width: "20",
	height: "14",
	x: "2",
	y: "6",
	rx: "2",
	key: "i6l2r4"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronDown = createLucideIcon("chevron-down", [["path", {
	d: "m6 9 6 6 6-6",
	key: "qrunsl"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronRight = createLucideIcon("chevron-right", [["path", {
	d: "m9 18 6-6-6-6",
	key: "mthhwq"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleAlert = createLucideIcon("circle-alert", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["line", {
		x1: "12",
		x2: "12",
		y1: "8",
		y2: "12",
		key: "1pkeuh"
	}],
	["line", {
		x1: "12",
		x2: "12.01",
		y1: "16",
		y2: "16",
		key: "4dfq90"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleCheck = createLucideIcon("circle-check", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleQuestionMark = createLucideIcon("circle-question-mark", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",
		key: "1u773s"
	}],
	["path", {
		d: "M12 17h.01",
		key: "p32p05"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Circle = createLucideIcon("circle", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Clock = createLucideIcon("clock", [["path", {
	d: "M12 6v6l4 2",
	key: "mmk7yg"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Compass = createLucideIcon("compass", [["path", {
	d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
	key: "9ktpf1"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Cpu = createLucideIcon("cpu", [
	["path", {
		d: "M12 20v2",
		key: "1lh1kg"
	}],
	["path", {
		d: "M12 2v2",
		key: "tus03m"
	}],
	["path", {
		d: "M17 20v2",
		key: "1rnc9c"
	}],
	["path", {
		d: "M17 2v2",
		key: "11trls"
	}],
	["path", {
		d: "M2 12h2",
		key: "1t8f8n"
	}],
	["path", {
		d: "M2 17h2",
		key: "7oei6x"
	}],
	["path", {
		d: "M2 7h2",
		key: "asdhe0"
	}],
	["path", {
		d: "M20 12h2",
		key: "1q8mjw"
	}],
	["path", {
		d: "M20 17h2",
		key: "1fpfkl"
	}],
	["path", {
		d: "M20 7h2",
		key: "1o8tra"
	}],
	["path", {
		d: "M7 20v2",
		key: "4gnj0m"
	}],
	["path", {
		d: "M7 2v2",
		key: "1i4yhu"
	}],
	["rect", {
		x: "4",
		y: "4",
		width: "16",
		height: "16",
		rx: "2",
		key: "1vbyd7"
	}],
	["rect", {
		x: "8",
		y: "8",
		width: "8",
		height: "8",
		rx: "1",
		key: "z9xiuo"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Download = createLucideIcon("download", [
	["path", {
		d: "M12 15V3",
		key: "m9g1x1"
	}],
	["path", {
		d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
		key: "ih7n3h"
	}],
	["path", {
		d: "m7 10 5 5 5-5",
		key: "brsn70"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Droplets = createLucideIcon("droplets", [["path", {
	d: "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",
	key: "1ptgy4"
}], ["path", {
	d: "M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",
	key: "1sl1rz"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ExternalLink = createLucideIcon("external-link", [
	["path", {
		d: "M15 3h6v6",
		key: "1q9fwt"
	}],
	["path", {
		d: "M10 14 21 3",
		key: "gplh6r"
	}],
	["path", {
		d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
		key: "a6xqqp"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Globe = createLucideIcon("globe", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",
		key: "13o1zl"
	}],
	["path", {
		d: "M2 12h20",
		key: "9i4pu4"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Hammer = createLucideIcon("hammer", [
	["path", {
		d: "m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9",
		key: "1hayfq"
	}],
	["path", {
		d: "m18 15 4-4",
		key: "16gjal"
	}],
	["path", {
		d: "m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5",
		key: "15ts47"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var HardHat = createLucideIcon("hard-hat", [
	["path", {
		d: "M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5",
		key: "1p9q5i"
	}],
	["path", {
		d: "M14 6a6 6 0 0 1 6 6v3",
		key: "1hnv84"
	}],
	["path", {
		d: "M4 15v-3a6 6 0 0 1 6-6",
		key: "9ciidu"
	}],
	["rect", {
		x: "2",
		y: "15",
		width: "20",
		height: "4",
		rx: "1",
		key: "g3x8cw"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var HeartHandshake = createLucideIcon("heart-handshake", [["path", {
	d: "M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762",
	key: "17lmqv"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var History = createLucideIcon("history", [
	["path", {
		d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
		key: "1357e3"
	}],
	["path", {
		d: "M3 3v5h5",
		key: "1xhq8a"
	}],
	["path", {
		d: "M12 7v5l4 2",
		key: "1fdv2h"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var House = createLucideIcon("house", [["path", {
	d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",
	key: "5wwlr5"
}], ["path", {
	d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
	key: "r6nss1"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var IdCard = createLucideIcon("id-card", [
	["path", {
		d: "M16 10h2",
		key: "8sgtl7"
	}],
	["path", {
		d: "M16 14h2",
		key: "epxaof"
	}],
	["path", {
		d: "M6.17 15a3 3 0 0 1 5.66 0",
		key: "n6f512"
	}],
	["circle", {
		cx: "9",
		cy: "11",
		r: "2",
		key: "yxgjnd"
	}],
	["rect", {
		x: "2",
		y: "5",
		width: "20",
		height: "14",
		rx: "2",
		key: "qneu4z"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Inbox = createLucideIcon("inbox", [["polyline", {
	points: "22 12 16 12 14 15 10 15 8 12 2 12",
	key: "o97t9d"
}], ["path", {
	d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
	key: "oot6mr"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Layers = createLucideIcon("layers", [
	["path", {
		d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
		key: "zw3jo"
	}],
	["path", {
		d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
		key: "1wduqc"
	}],
	["path", {
		d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
		key: "kqbvx6"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Mail = createLucideIcon("mail", [["path", {
	d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",
	key: "132q7q"
}], ["rect", {
	x: "2",
	y: "4",
	width: "20",
	height: "16",
	rx: "2",
	key: "izxlao"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MapPin = createLucideIcon("map-pin", [["path", {
	d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
	key: "1r0f0z"
}], ["circle", {
	cx: "12",
	cy: "10",
	r: "3",
	key: "ilqhr7"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Menu = createLucideIcon("menu", [
	["path", {
		d: "M4 5h16",
		key: "1tepv9"
	}],
	["path", {
		d: "M4 12h16",
		key: "1lakjw"
	}],
	["path", {
		d: "M4 19h16",
		key: "1djgab"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MessageSquareWarning = createLucideIcon("message-square-warning", [
	["path", {
		d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
		key: "18887p"
	}],
	["path", {
		d: "M12 15h.01",
		key: "q59x07"
	}],
	["path", {
		d: "M12 7v4",
		key: "xawao1"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MessageSquare = createLucideIcon("message-square", [["path", {
	d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
	key: "18887p"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Paintbrush = createLucideIcon("paintbrush", [
	["path", {
		d: "m14.622 17.897-10.68-2.913",
		key: "vj2p1u"
	}],
	["path", {
		d: "M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z",
		key: "18tc5c"
	}],
	["path", {
		d: "M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15",
		key: "ytzfxy"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Palette = createLucideIcon("palette", [
	["path", {
		d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",
		key: "e79jfc"
	}],
	["circle", {
		cx: "13.5",
		cy: "6.5",
		r: ".5",
		fill: "currentColor",
		key: "1okk4w"
	}],
	["circle", {
		cx: "17.5",
		cy: "10.5",
		r: ".5",
		fill: "currentColor",
		key: "f64h9f"
	}],
	["circle", {
		cx: "6.5",
		cy: "12.5",
		r: ".5",
		fill: "currentColor",
		key: "qy21gx"
	}],
	["circle", {
		cx: "8.5",
		cy: "7.5",
		r: ".5",
		fill: "currentColor",
		key: "fotxhn"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Plus = createLucideIcon("plus", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "M12 5v14",
	key: "s699le"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var RefreshCw = createLucideIcon("refresh-cw", [
	["path", {
		d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
		key: "v9h5vc"
	}],
	["path", {
		d: "M21 3v5h-5",
		key: "1q7to0"
	}],
	["path", {
		d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
		key: "3uifl3"
	}],
	["path", {
		d: "M8 16H3v5",
		key: "1cv678"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Search = createLucideIcon("search", [["path", {
	d: "m21 21-4.34-4.34",
	key: "14j7rj"
}], ["circle", {
	cx: "11",
	cy: "11",
	r: "8",
	key: "4ej97u"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Send = createLucideIcon("send", [["path", {
	d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
	key: "1ffxy3"
}], ["path", {
	d: "m21.854 2.147-10.94 10.939",
	key: "12cjpa"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Share = createLucideIcon("share", [
	["path", {
		d: "M12 2v13",
		key: "1km8f5"
	}],
	["path", {
		d: "m16 6-4-4-4 4",
		key: "13yo43"
	}],
	["path", {
		d: "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8",
		key: "1b2hhj"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ShieldCheck = createLucideIcon("shield-check", [["path", {
	d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
	key: "oel41y"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Shirt = createLucideIcon("shirt", [["path", {
	d: "M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z",
	key: "1wgbhj"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var SlidersHorizontal = createLucideIcon("sliders-horizontal", [
	["path", {
		d: "M10 5H3",
		key: "1qgfaw"
	}],
	["path", {
		d: "M12 19H3",
		key: "yhmn1j"
	}],
	["path", {
		d: "M14 3v4",
		key: "1sua03"
	}],
	["path", {
		d: "M16 17v4",
		key: "1q0r14"
	}],
	["path", {
		d: "M21 12h-9",
		key: "1o4lsq"
	}],
	["path", {
		d: "M21 19h-5",
		key: "1rlt1p"
	}],
	["path", {
		d: "M21 5h-7",
		key: "1oszz2"
	}],
	["path", {
		d: "M8 10v4",
		key: "tgpxqk"
	}],
	["path", {
		d: "M8 12H3",
		key: "a7s4jb"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Sparkles = createLucideIcon("sparkles", [
	["path", {
		d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
		key: "1s2grr"
	}],
	["path", {
		d: "M20 2v4",
		key: "1rf3ol"
	}],
	["path", {
		d: "M22 4h-4",
		key: "gwowj6"
	}],
	["circle", {
		cx: "4",
		cy: "20",
		r: "2",
		key: "6kqj1y"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Star = createLucideIcon("star", [["path", {
	d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
	key: "r04s7s"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ThermometerSnowflake = createLucideIcon("thermometer-snowflake", [
	["path", {
		d: "m10 20-1.25-2.5L6 18",
		key: "18frcb"
	}],
	["path", {
		d: "M10 4 8.75 6.5 6 6",
		key: "7mghy3"
	}],
	["path", {
		d: "M10.585 15H10",
		key: "4nqulp"
	}],
	["path", {
		d: "M2 12h6.5L10 9",
		key: "kv9z4n"
	}],
	["path", {
		d: "M20 14.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z",
		key: "yu0u2z"
	}],
	["path", {
		d: "m4 10 1.5 2L4 14",
		key: "k9enpj"
	}],
	["path", {
		d: "m7 21 3-6-1.5-3",
		key: "j8hb9u"
	}],
	["path", {
		d: "m7 3 3 6h2",
		key: "1bbqgq"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var TriangleAlert = createLucideIcon("triangle-alert", [
	["path", {
		d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
		key: "wmoenq"
	}],
	["path", {
		d: "M12 9v4",
		key: "juzpu7"
	}],
	["path", {
		d: "M12 17h.01",
		key: "p32p05"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var UserCheck = createLucideIcon("user-check", [
	["path", {
		d: "m16 11 2 2 4-4",
		key: "9rsbq5"
	}],
	["path", {
		d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
		key: "1yyitq"
	}],
	["circle", {
		cx: "9",
		cy: "7",
		r: "4",
		key: "nufk8"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var User = createLucideIcon("user", [["path", {
	d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",
	key: "975kel"
}], ["circle", {
	cx: "12",
	cy: "7",
	r: "4",
	key: "17ys0d"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var WifiOff = createLucideIcon("wifi-off", [
	["path", {
		d: "M12 20h.01",
		key: "zekei9"
	}],
	["path", {
		d: "M8.5 16.429a5 5 0 0 1 7 0",
		key: "1bycff"
	}],
	["path", {
		d: "M5 12.859a10 10 0 0 1 5.17-2.69",
		key: "1dl1wf"
	}],
	["path", {
		d: "M19 12.859a10 10 0 0 0-2.007-1.523",
		key: "4k23kn"
	}],
	["path", {
		d: "M2 8.82a15 15 0 0 1 4.177-2.643",
		key: "1grhjp"
	}],
	["path", {
		d: "M22 8.82a15 15 0 0 0-11.288-3.764",
		key: "z3jwby"
	}],
	["path", {
		d: "m2 2 20 20",
		key: "1ooewy"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Wrench = createLucideIcon("wrench", [["path", {
	d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",
	key: "1ngwbx"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var X = createLucideIcon("x", [["path", {
	d: "M18 6 6 18",
	key: "1bl5f8"
}], ["path", {
	d: "m6 6 12 12",
	key: "d8bk6v"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Zap = createLucideIcon("zap", [["path", {
	d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
	key: "1xq2db"
}]]);
// src/components/Breadcrumbs.tsx
var _jsxFileName$27 = "/app/applet/src/components/Breadcrumbs.tsx";
function Breadcrumbs({ route, navigate, className = "" }) {
	if (route === "/") return null;
	const items = getBreadcrumbsForRoute(route);
	return /* @__PURE__ */ jsxDEV("nav", {
		"aria-label": "Breadcrumb",
		className: `text-xs font-medium text-slate-600 ${className}`,
		children: /* @__PURE__ */ jsxDEV("ol", {
			className: "flex flex-wrap items-center gap-1.5",
			children: items.map((item, idx) => {
				const isLast = idx === items.length - 1;
				return /* @__PURE__ */ jsxDEV("li", {
					className: "inline-flex items-center gap-1.5",
					children: [idx > 0 && /* @__PURE__ */ jsxDEV(ChevronRight, {
						className: "w-3.5 h-3.5 text-slate-400 shrink-0",
						"aria-hidden": "true"
					}, void 0, false, {
						fileName: _jsxFileName$27,
						lineNumber: 26,
						columnNumber: 17
					}, this), isLast ? /* @__PURE__ */ jsxDEV("span", {
						"aria-current": "page",
						className: "font-semibold text-teal-700",
						children: item.label
					}, void 0, false, {
						fileName: _jsxFileName$27,
						lineNumber: 32,
						columnNumber: 17
					}, this) : /* @__PURE__ */ jsxDEV("a", {
						href: item.route,
						onClick: (e) => {
							e.preventDefault();
							navigate(item.route);
						},
						className: "inline-flex items-center gap-1 text-slate-600 hover:text-teal-700 hover:underline underline-offset-4 transition-colors",
						children: [idx === 0 && /* @__PURE__ */ jsxDEV(House, {
							className: "w-3.5 h-3.5 shrink-0",
							"aria-hidden": "true"
						}, void 0, false, {
							fileName: _jsxFileName$27,
							lineNumber: 44,
							columnNumber: 33
						}, this), /* @__PURE__ */ jsxDEV("span", { children: item.label }, void 0, false, {
							fileName: _jsxFileName$27,
							lineNumber: 45,
							columnNumber: 19
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$27,
						lineNumber: 36,
						columnNumber: 17
					}, this)]
				}, `${item.route}-${idx}`, true, {
					fileName: _jsxFileName$27,
					lineNumber: 24,
					columnNumber: 13
				}, this);
			})
		}, void 0, false, {
			fileName: _jsxFileName$27,
			lineNumber: 20,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$27,
		lineNumber: 16,
		columnNumber: 5
	}, this);
}
// src/components/ErrorBoundary.tsx
var _jsxFileName$26 = "/app/applet/src/components/ErrorBoundary.tsx";
var ErrorBoundary = class extends React.Component {
	constructor(props) {
		super(props);
		this.state = {
			hasError: false,
			message: ""
		};
	}
	static getDerivedStateFromError(error) {
		let readable = error.message || "An unexpected application error occurred.";
		try {
			const parsed = JSON.parse(readable);
			if (parsed && parsed.error) readable = `${parsed.error}${parsed.path ? ` (${parsed.operationType} on ${parsed.path})` : ""}`;
		} catch {}
		return {
			hasError: true,
			message: readable
		};
	}
	render() {
		if (this.state.hasError) return /* @__PURE__ */ jsxDEV("div", {
			className: "min-h-screen bg-[#FAFAF9] text-slate-900 flex items-center justify-center p-6",
			children: /* @__PURE__ */ jsxDEV("div", {
				className: "max-w-lg w-full bg-white border border-slate-200 rounded-2xl p-8",
				children: [
					/* @__PURE__ */ jsxDEV("div", {
						className: "flex items-center gap-3 text-amber-700 mb-4",
						children: [/* @__PURE__ */ jsxDEV(TriangleAlert, { className: "w-6 h-6 shrink-0" }, void 0, false, {
							fileName: _jsxFileName$26,
							lineNumber: 37,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("h1", {
							className: "text-xl font-bold font-display",
							children: "Something interrupted Kaam (کام)"
						}, void 0, false, {
							fileName: _jsxFileName$26,
							lineNumber: 38,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$26,
						lineNumber: 36,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ jsxDEV("p", {
						className: "text-sm text-slate-600 leading-relaxed mb-6",
						children: this.state.message
					}, void 0, false, {
						fileName: _jsxFileName$26,
						lineNumber: 40,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => window.location.reload(),
						className: "inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors",
						children: [/* @__PURE__ */ jsxDEV(RefreshCw, { className: "w-4 h-4" }, void 0, false, {
							fileName: _jsxFileName$26,
							lineNumber: 46,
							columnNumber: 15
						}, this), "Reload Application"]
					}, void 0, true, {
						fileName: _jsxFileName$26,
						lineNumber: 41,
						columnNumber: 13
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$26,
				lineNumber: 35,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName$26,
			lineNumber: 34,
			columnNumber: 9
		}, this);
		return this.props.children;
	}
};
// src/context/LanguageContext.tsx
var _jsxFileName$25 = "/app/applet/src/context/LanguageContext.tsx";
var LANG_STORAGE_KEY = "kaam_ui_lang_v1";
var DICTIONARY = {
	en: {
		brandEn: "Kaam",
		navServices: "Services",
		navHowItWorks: "How It Works",
		navCoverageMap: "Areas Map",
		navMarketplace: "Marketplace",
		navKaamAi: "Kaam AI",
		navProfile: "Profile",
		navAdmin: "Admin",
		navClientPolicy: "Client Policy",
		navWorkerPolicy: "Worker Policy",
		navPrivacy: "Privacy Policy",
		navTerms: "Terms",
		navAbout: "About Us",
		navFounder: "About the Founder",
		navContact: "Contact Us",
		navSignIn: "Sign In",
		navCreateAccount: "Create Account",
		navSignOut: "Sign Out",
		navOpenMarketplace: "Open Marketplace",
		langSwitchLabel: "اردو",
		langSwitchAria: "Switch language to Urdu",
		heroKicker: "Direct Local Home & Trade Service Marketplace",
		heroHeadline: "Hire trusted local workers directly—set your own price.",
		heroSubheadline: "Kaam connects households directly with nearby plumbers, carpenters, electricians, home cleaners, AC technicians, and ironers. Pick your exact tasks, propose a fair Rupee price, view real coverage areas on the live map, and hire with zero middleman markups.",
		heroPrimaryCta: "Post a Task",
		heroSecondaryCta: "Join as a Skilled Worker",
		heroTrustReal: "Registered local workers—no fake listings",
		heroTrustMap: "Live city & neighborhood Google Map",
		heroTrustPrivacy: "Phone & address private until you accept",
		servicesSectionEyebrow: "01. Services We Provide",
		servicesSectionHeading: "Every household trade clearly defined—pick a service to start your task",
		servicesSectionSub: "See exact work items and typical Rupee rates before booking, or pick Other to request any custom repair.",
		otherServicesTitle: "Other Services",
		otherServicesHeadline: "Need a painter, mason, welder, mover, or custom repair?",
		otherServicesDesc: "Pick from 8 specialized trades below or write any custom service name in your task request.",
		otherCustomCta: "Other / Custom",
		mapSectionEyebrow: "02. Real Interactive Service Map",
		mapSectionHeading: "Explore live city neighborhoods & service coverage by location name",
		mapSectionSub: "Switch cities, search any area (like Bagbanpura), or click directly on the map (like Lake City) to select and add a location.",
		mapSearchPlaceholder: "Search any neighborhood or housing society (e.g. Bagbanpura, Lake City)...",
		mapSearchCta: "Search",
		mapClickHint: "Tip: Click any location directly on the Google Map below to select & add it.",
		mapBookAreaCta: "Post Task in This Area",
		whyEyebrow: "03. Why Kaam Exists & How It Works",
		whyHeading: "Built to replace middlemen markups and guesswork with transparent local hiring",
		whySubheading: "Finding reliable home repair help usually means unverified phone numbers, inflated agent fees, and surprise prices at your door. Kaam puts both customers and skilled workers on one clear, fair platform.",
		whyProblem1Title: "No Middleman Commissions",
		whyProblem1Desc: "Set your starting offer in Rupees, compare direct bids from nearby workers, and pay the agreed amount with zero broker markups.",
		whyProblem2Title: "Structured Task Checklists",
		whyProblem2Desc: "Tick exact items (like tap repair or AC wash) beforehand so the worker arrives prepared and quotes accurately.",
		whyProblem3Title: "Privacy Until You Accept",
		whyProblem3Desc: "Workers only see your neighborhood name and task checklist at first. Your street address and phone stay locked until you accept an offer.",
		whyProblem4Title: "Verified History & Reviews",
		whyProblem4Desc: "Check completed job counts, real star ratings from past neighbors, and agree on any changes inside Inbox before extra work begins.",
		howSectionEyebrow: "03. Built for Reliability & Clarity",
		howSectionHeading: "Four clear steps from posting a task to completed work",
		faqEyebrow: "04. Common Questions",
		faqHeading: "Answers before you book",
		faqSubheading: "Clear details on booking steps, Rupee pricing, direct payment, privacy protection, and live tracking.",
		faqFilterAll: "All Questions",
		faqFilterBooking: "Booking & Privacy",
		faqFilterPayment: "Pricing & Payment",
		faqFilterService: "Service Process",
		faqSearchPlaceholder: "Search topics (e.g. PIN, CNIC, payment, GPS, cancel)...",
		faqSearchClear: "Clear search",
		faqExpandAll: "Expand all",
		faqCollapseAll: "Collapse all",
		faqNoMatchesTitle: "No questions matched your search",
		faqNoMatchesDesc: "Try a shorter keyword like PIN, Rupee, Inbox, or reset the category filter.",
		faqNoMatchesReset: "Reset filters",
		faqCtaPrompt: "Ready to get started? Sign in or create an account and post your task in under a minute.",
		postTaskFab: "Post a Task",
		postTaskAuthTitle: "Sign in or sign up before posting a task",
		postTaskAuthBody: "Creating a free account protects your home address and phone number, lets nearby verified workers send live Rupee bids, and keeps your order tracking and Inbox chat in one place.",
		postTaskSignInCta: "Sign In to Post Task",
		postTaskSignUpCta: "Create Free Account",
		workspaceTitle: "Kaam Marketplace",
		tabRequestWork: "Post Task",
		tabKaamAi: "Kaam AI",
		tabInbox: "Inbox",
		tabWorkerMode: "Worker Mode",
		tabMyEarnings: "My Earnings",
		tabProfileHistory: "Profile & History",
		statusPending: "Pending",
		statusAccepted: "Accepted",
		statusInProgress: "In Progress",
		statusCompleted: "Completed",
		statusCancelled: "Cancelled",
		completedWorksTitle: "Completed Works",
		reviewsTitle: "Verified Reviews & Ratings",
		inboxTitle: "Direct Inbox & Custom Offers",
		sendCustomOffer: "Send Custom Offer",
		acceptAndStartWork: "Accept Offer & Start Work",
		messageWorker: "Message"
	},
	ur: {
		brandEn: "Kaam",
		navServices: "خدمات",
		navHowItWorks: "طریقہ کار",
		navCoverageMap: "علاقائی نقشہ",
		navMarketplace: "مارکیٹ پلیس",
		navKaamAi: "کام اے آئی",
		navProfile: "پروفائل",
		navAdmin: "ایڈمن",
		navClientPolicy: "کلائنٹ پالیسی",
		navWorkerPolicy: "کاریگر پالیسی",
		navPrivacy: "پرائیویسی پالیسی",
		navTerms: "شرائط و ضوابط",
		navAbout: "ہمارے بارے میں",
		navFounder: "بانی کے بارے میں",
		navContact: "رابطہ کریں",
		navSignIn: "لاگ ان",
		navCreateAccount: "اکاؤنٹ بنائیں",
		navSignOut: "سائن آؤٹ",
		navOpenMarketplace: "مارکیٹ کھولیں",
		langSwitchLabel: "English",
		langSwitchAria: "Switch language to English",
		heroKicker: "مقامی گھریلو اور ہنرمند خدمات کا براہ راست پلیٹ فارم",
		heroHeadline: "اپنی قیمت طے کریں۔ قریبی قابل اعتماد کاریگر براہ راست بلائیں۔",
		heroSubheadline: "کام (Kaam) گھروں اور دفاتر کو قریبی پلمبر، بڑھئی، الیکٹریشن، صفائی، اے سی ٹیکنیشن اور استری والے سے براہ راست جوڑتا ہے۔ کام کی فہرست منتخب کریں، روپے میں بجٹ لکھیں، لائیو نقشے پر علاقہ دیکھیں اور بغیر ایجنٹ کمیشن کے کاریگر ہائر کریں۔",
		heroPrimaryCta: "کام پوسٹ کریں",
		heroSecondaryCta: "بطور کاریگر شامل ہوں",
		heroTrustReal: "اصل تصدیق شدہ مقامی کاریگر",
		heroTrustMap: "علاقائی ناموں کے ساتھ لائیو گوگل میپ",
		heroTrustPrivacy: "قبولیت تک پتہ اور فون محفوظ",
		servicesSectionEyebrow: "01. ہماری خدمات",
		servicesSectionHeading: "ہر گھریلو کام واضح تفصیل کے ساتھ—بکنگ کے لیے سروس منتخب کریں",
		servicesSectionSub: "6 بنیادی گھریلو خدمات اور کسی بھی دیگر مرمت کے لیے کسٹم آپشن۔",
		otherServicesTitle: "دیگر خدمات",
		otherServicesHeadline: "پینٹر، مستری، ویلڈر، مالی یا کوئی اور کسٹم سروس چاہیے؟",
		otherServicesDesc: "اضافی خدمات میں سے منتخب کریں یا خود اپنی سروس کا نام درج کریں۔",
		otherCustomCta: "دیگر / کسٹم",
		mapSectionEyebrow: "02. لائیو علاقائی نقشہ",
		mapSectionHeading: "مقام کے ناموں کے ساتھ شہر اور محلے کا نقشہ دیکھیں",
		mapSectionSub: "شہر تبدیل کریں، کوئی بھی علاقہ سرچ کریں (مثلاً باغبانپورہ)، یا نقشے پر براہ راست کلک کر کے مقام شامل کریں۔",
		mapSearchPlaceholder: "کوئی بھی محلہ یا سوسائٹی تلاش کریں (مثلاً Bagbanpura, Lake City)...",
		mapSearchCta: "تلاش کریں",
		mapClickHint: "مشورہ: نیا مقام شامل کرنے کے لیے نیچے گوگل میپ پر براہ راست کسی بھی جگہ کلک کریں۔",
		mapBookAreaCta: "اس علاقے میں کام پوسٹ کریں",
		whyEyebrow: "03. کام (Kaam) کا مقصد اور طریقہ کار",
		whyHeading: "ایجنٹ کمیشن اور اندازوں کے بجائے شفاف اور براہ راست مقامی بکنگ",
		whySubheading: "قابل اعتماد کاریگر ڈھونڈنے میں غیر تصدیق شدہ نمبرز اور اچانک اضافی بل بڑی رکاوٹ ہیں۔ کام صارف اور ہنرمند دونوں کو ایک محفوظ اور منصفانہ پلیٹ فارم دیتا ہے۔",
		whyProblem1Title: "کوئی ایجنٹ کمیشن نہیں",
		whyProblem1Desc: "روپے میں اپنی پیشکش خود طے کریں، قریبی کاریگروں کی آفرز دیکھیں اور بغیر کمیشن کے طے شدہ رقم ادا کریں۔",
		whyProblem2Title: "واضح کام کی چیک لسٹ",
		whyProblem2Desc: "کام سے پہلے ضروری آئٹمز پر نشان لگائیں تاکہ کاریگر صحیح اوزاروں اور درست تخمینے کے ساتھ آئے۔",
		whyProblem3Title: "قبولیت تک مکمل پرائیویسی",
		whyProblem3Desc: "شروع میں صرف آپ کے علاقے کا نام نظر آتا ہے۔ مکمل پتہ اور فون نمبر صرف منظور شدہ کاریگر کو ملتا ہے۔",
		whyProblem4Title: "تصدیق شدہ ریٹنگ اور ریکارڈ",
		whyProblem4Desc: "کاریگر کے مکمل شدہ کام اور ریویوز دیکھیں اور اضافی کام سے پہلے ان باکس میں قیمت طے کریں۔",
		howSectionEyebrow: "03. اعتماد اور وضاحت",
		howSectionHeading: "کام پوسٹ کرنے سے تکمیل تک چار آسان مراحل",
		faqEyebrow: "04. عام سوالات",
		faqHeading: "بکنگ سے پہلے ضروری معلومات",
		faqSubheading: "بکنگ، روپے میں قیمت، ادائیگی، پرائیویسی اور لائیو ٹریکنگ کے بارے میں مکمل وضاحت۔",
		faqFilterAll: "تمام سوالات",
		faqFilterBooking: "بکنگ اور پرائیویسی",
		faqFilterPayment: "قیمت اور ادائیگی",
		faqFilterService: "سروس کا طریقہ کار",
		faqSearchPlaceholder: "سوال تلاش کریں (مثلاً پِن، شناختی کارڈ، ادائیگی، نقشہ)...",
		faqSearchClear: "تلاش صاف کریں",
		faqExpandAll: "سب کھولیں",
		faqCollapseAll: "سب بند کریں",
		faqNoMatchesTitle: "آپ کی تلاش کے مطابق کوئی سوال نہیں ملا",
		faqNoMatchesDesc: "مختصر لفظ آزمائیں یا فلٹر ری سیٹ کر کے تمام سوالات دیکھیں۔",
		faqNoMatchesReset: "فلٹر ری سیٹ کریں",
		faqCtaPrompt: "شروع کرنے کے لیے تیار ہیں؟ لاگ ان یا سائن اپ کر کے ایک منٹ میں کام پوسٹ کریں۔",
		postTaskFab: "کام پوسٹ کریں",
		postTaskAuthTitle: "کام پوسٹ کرنے سے پہلے لاگ ان یا سائن اپ کریں",
		postTaskAuthBody: "مفت اکاؤنٹ بنانے سے آپ کا گھر کا پتہ اور فون نمبر محفوظ رہتا ہے، قریبی کاریگر لائیو آفرز بھیج سکتے ہیں، اور آپ کا چیٹ و آرڈر ریکارڈ ایک جگہ محفوظ رہتا ہے۔",
		postTaskSignInCta: "لاگ ان کر کے پوسٹ کریں",
		postTaskSignUpCta: "مفت اکاؤنٹ بنائیں",
		workspaceTitle: "کام مارکیٹ پلیس",
		tabRequestWork: "کام پوسٹ کریں",
		tabKaamAi: "کام اے آئی",
		tabInbox: "ان باکس",
		tabWorkerMode: "کاریگر موڈ",
		tabMyEarnings: "میری کمائی",
		tabProfileHistory: "پروفائل اور ریکارڈ",
		statusPending: "زیرِ التواء",
		statusAccepted: "منظور شدہ",
		statusInProgress: "کام جاری ہے",
		statusCompleted: "مکمل",
		statusCancelled: "منسوخ",
		completedWorksTitle: "مکمل شدہ کام",
		reviewsTitle: "تصدیق شدہ ریویوز اور ریٹنگ",
		inboxTitle: "براہ راست ان باکس اور کسٹم آفرز",
		sendCustomOffer: "کسٹم آفر بھیجیں",
		acceptAndStartWork: "آفر قبول کریں اور کام شروع کریں",
		messageWorker: "پیغام بھیجیں"
	}
};
var LanguageContext = createContext(void 0);
function LanguageProvider({ children }) {
	const [language, setLanguageState] = useState("en");
	useEffect(() => {
		try {
			if (localStorage.getItem(LANG_STORAGE_KEY) === "ur") setLanguageState("ur");
		} catch {}
	}, []);
	useEffect(() => {
		document.documentElement.lang = language === "ur" ? "ur" : "en";
		try {
			localStorage.setItem(LANG_STORAGE_KEY, language);
		} catch {}
	}, [language]);
	const setLanguage = (lang) => setLanguageState(lang);
	const toggleLanguage = () => setLanguageState((prev) => prev === "en" ? "ur" : "en");
	return /* @__PURE__ */ jsxDEV(LanguageContext.Provider, {
		value: {
			language,
			setLanguage,
			toggleLanguage,
			t: DICTIONARY[language]
		},
		children
	}, void 0, false, {
		fileName: _jsxFileName$25,
		lineNumber: 255,
		columnNumber: 5
	}, this);
}
function useLanguage() {
	const ctx = useContext(LanguageContext);
	if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider");
	return ctx;
}
// src/context/ThemeContext.tsx
var _jsxFileName$24 = "/app/applet/src/context/ThemeContext.tsx";
var ThemeContext = createContext(null);
function extractThemeFromUrl(initialUrl) {
	let rawSearch = "";
	if (typeof initialUrl === "string" && initialUrl.length > 0) {
		const qIndex = initialUrl.indexOf("?");
		rawSearch = qIndex >= 0 ? initialUrl.slice(qIndex) : "";
	} else if (typeof window !== "undefined") rawSearch = window.location.search;
	if (!rawSearch) return null;
	const urlTheme = new URLSearchParams(rawSearch).get("theme");
	return urlTheme && isValidOccasionThemeId(urlTheme) ? urlTheme : null;
}
function ThemeProvider({ children, initialUrl }) {
	const { user, isStaff } = useAuth();
	const [occasionTheme, setOccasionThemeState] = useState(() => extractThemeFromUrl(initialUrl) ?? "simple");
	const [customNote, setCustomNote] = useState("");
	const [updatedBy, setUpdatedBy] = useState("");
	const [savingTheme, setSavingTheme] = useState(false);
	const [themeError, setThemeError] = useState("");
	const [themeSuccess, setThemeSuccess] = useState("");
	useEffect(() => {
		if (typeof document === "undefined") return;
		document.documentElement.dataset.occasionTheme = occasionTheme;
	}, [occasionTheme]);
	useEffect(() => {
		if (typeof window === "undefined") return;
		const urlTheme = extractThemeFromUrl();
		if (urlTheme) {
			setOccasionThemeState(urlTheme);
			document.documentElement.dataset.occasionTheme = urlTheme;
			return;
		}
		const cached = loadCachedOccasionTheme();
		if (cached.occasionTheme !== "simple" || cached.customNote) {
			setOccasionThemeState(cached.occasionTheme);
			setCustomNote(cached.customNote);
			document.documentElement.dataset.occasionTheme = cached.occasionTheme;
		}
		let active = true;
		let unsubscribe = () => {};
		let idleHandle = null;
		let timeoutHandle = null;
		const connectThemeListener = () => {
			if (!active) return;
			import("./assets/firestoreService-Bi8PbcV-.js").then(({ subscribeSiteTheme }) => {
				if (!active) return;
				unsubscribe = subscribeSiteTheme((remote) => {
					if (!remote) {
						setOccasionThemeState("simple");
						setCustomNote("");
						setUpdatedBy("");
						saveCachedOccasionTheme("simple", "");
						return;
					}
					setOccasionThemeState(remote.occasionTheme);
					setCustomNote(remote.customNote);
					setUpdatedBy(remote.updatedBy);
					saveCachedOccasionTheme(remote.occasionTheme, remote.customNote);
				}, () => {});
			}).catch(() => {});
		};
		if (window.location.pathname.toLowerCase().startsWith("/admin")) connectThemeListener();
		else if (typeof window.requestIdleCallback === "function") idleHandle = window.requestIdleCallback(connectThemeListener, { timeout: 900 });
		else timeoutHandle = window.setTimeout(connectThemeListener, 250);
		return () => {
			active = false;
			if (idleHandle !== null && typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idleHandle);
			if (timeoutHandle !== null) window.clearTimeout(timeoutHandle);
			unsubscribe();
		};
	}, []);
	const clearThemeFeedback = useCallback(() => {
		setThemeError("");
		setThemeSuccess("");
	}, []);
	const setOccasionTheme = useCallback(async (nextTheme, options) => {
		const normalized = normalizeOccasionThemeId(nextTheme);
		const nextNote = options?.customNote !== void 0 ? sanitizeThemeCustomNote(options.customNote) : normalized === "simple" ? "" : customNote;
		setThemeError("");
		setThemeSuccess("");
		setOccasionThemeState(normalized);
		setCustomNote(nextNote);
		saveCachedOccasionTheme(normalized, nextNote);
		if (typeof document !== "undefined") document.documentElement.dataset.occasionTheme = normalized;
		if (options?.persist !== false && isStaff && user?.emailVerified && user.email) {
			setSavingTheme(true);
			try {
				const { updateSiteOccasionTheme } = await import("./assets/firestoreService-Bi8PbcV-.js");
				await updateSiteOccasionTheme({
					occasionTheme: normalized,
					customNote: nextNote,
					updatedBy: user.email
				});
				setUpdatedBy(user.email);
				setThemeSuccess(normalized === "simple" ? "Reset to Simple theme across the entire platform." : `${OCCASION_THEMES[normalized].nameEn} theme activated live across the entire website & dashboard.`);
			} catch (err) {
				setThemeError(err instanceof Error ? err.message : "Unable to save theme setting.");
			} finally {
				setSavingTheme(false);
			}
		} else setThemeSuccess(normalized === "simple" ? "Switched to Simple theme." : `${OCCASION_THEMES[normalized].nameEn} theme applied.`);
	}, [
		customNote,
		isStaff,
		user
	]);
	const value = useMemo(() => ({
		occasionTheme,
		themeDef: OCCASION_THEMES[occasionTheme],
		customNote,
		updatedBy,
		savingTheme,
		themeError,
		themeSuccess,
		setOccasionTheme,
		clearThemeFeedback
	}), [
		occasionTheme,
		customNote,
		updatedBy,
		savingTheme,
		themeError,
		themeSuccess,
		setOccasionTheme,
		clearThemeFeedback
	]);
	return /* @__PURE__ */ jsxDEV(ThemeContext.Provider, {
		value,
		children
	}, void 0, false, {
		fileName: _jsxFileName$24,
		lineNumber: 236,
		columnNumber: 10
	}, this);
}
function useTheme() {
	const ctx = useContext(ThemeContext);
	if (!ctx) return {
		occasionTheme: "simple",
		themeDef: OCCASION_THEMES.simple,
		customNote: "",
		updatedBy: "",
		savingTheme: false,
		themeError: "",
		themeSuccess: "",
		setOccasionTheme: async () => void 0,
		clearThemeFeedback: () => void 0
	};
	return ctx;
}
// src/components/OccasionMotifIcon.tsx
var _jsxFileName$23 = "/app/applet/src/components/OccasionMotifIcon.tsx";
function OccasionMotifIcon({ motif, className = "w-5 h-5" }) {
	if (motif === "none") return null;
	if (motif === "snowflakes") return /* @__PURE__ */ jsxDEV("svg", {
		viewBox: "0 0 24 24",
		fill: "none",
		className,
		"aria-hidden": "true",
		children: [/* @__PURE__ */ jsxDEV("path", {
			d: "M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07",
			stroke: "currentColor",
			strokeWidth: "1.9",
			strokeLinecap: "round"
		}, void 0, false, {
			fileName: _jsxFileName$23,
			lineNumber: 18,
			columnNumber: 9
		}, this), /* @__PURE__ */ jsxDEV("circle", {
			cx: "12",
			cy: "12",
			r: "2.2",
			fill: "currentColor"
		}, void 0, false, {
			fileName: _jsxFileName$23,
			lineNumber: 24,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$23,
		lineNumber: 17,
		columnNumber: 7
	}, this);
	if (motif === "shaheen") return /* @__PURE__ */ jsxDEV("svg", {
		viewBox: "0 0 24 24",
		fill: "none",
		className,
		"aria-hidden": "true",
		children: [/* @__PURE__ */ jsxDEV("path", {
			d: "M4 17c4-1 7-4 9-9 1 4 3 6 7 7-3 2-5 4-6 7-3-2-6-3-10-5z",
			stroke: "currentColor",
			strokeWidth: "1.8",
			strokeLinejoin: "round"
		}, void 0, false, {
			fileName: _jsxFileName$23,
			lineNumber: 33,
			columnNumber: 9
		}, this), /* @__PURE__ */ jsxDEV("circle", {
			cx: "18",
			cy: "5.5",
			r: "1.5",
			fill: "currentColor"
		}, void 0, false, {
			fileName: _jsxFileName$23,
			lineNumber: 39,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$23,
		lineNumber: 32,
		columnNumber: 7
	}, this);
	if (motif === "crescent_star" || motif === "azadi") return /* @__PURE__ */ jsxDEV("svg", {
		viewBox: "0 0 24 24",
		fill: "none",
		className,
		"aria-hidden": "true",
		children: [/* @__PURE__ */ jsxDEV("path", {
			d: "M15.8 5.4A7.2 7.2 0 1 0 18.6 16a6 6 0 1 1-2.8-10.6z",
			fill: "currentColor"
		}, void 0, false, {
			fileName: _jsxFileName$23,
			lineNumber: 48,
			columnNumber: 9
		}, this), /* @__PURE__ */ jsxDEV("path", {
			d: "M17.5 6.8l.7 1.4 1.5.2-1.1 1.1.3 1.5-1.4-.7-1.4.7.3-1.5-1.1-1.1 1.5-.2.7-1.4z",
			fill: "currentColor"
		}, void 0, false, {
			fileName: _jsxFileName$23,
			lineNumber: 52,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$23,
		lineNumber: 47,
		columnNumber: 7
	}, this);
	if (motif === "kites") return /* @__PURE__ */ jsxDEV("svg", {
		viewBox: "0 0 24 24",
		fill: "none",
		className,
		"aria-hidden": "true",
		children: [/* @__PURE__ */ jsxDEV("path", {
			d: "M12 2.5L20 10.5L12 18.5L4 10.5L12 2.5Z",
			stroke: "currentColor",
			strokeWidth: "1.9",
			strokeLinejoin: "round"
		}, void 0, false, {
			fileName: _jsxFileName$23,
			lineNumber: 64,
			columnNumber: 9
		}, this), /* @__PURE__ */ jsxDEV("path", {
			d: "M12 2.5v16M4 10.5h16M12 18.5c0 1.8 1.5 2.5 3 3.5",
			stroke: "currentColor",
			strokeWidth: "1.6",
			strokeLinecap: "round"
		}, void 0, false, {
			fileName: _jsxFileName$23,
			lineNumber: 70,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$23,
		lineNumber: 63,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ jsxDEV("svg", {
		viewBox: "0 0 24 24",
		fill: "none",
		className,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ jsxDEV("path", {
				d: "M12 2.5v2M8.5 7.5h7l1.2 4.5-1.8 6.5H9.1L7.3 12l1.2-4.5z",
				stroke: "currentColor",
				strokeWidth: "1.8",
				strokeLinejoin: "round"
			}, void 0, false, {
				fileName: _jsxFileName$23,
				lineNumber: 78,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("circle", {
				cx: "12",
				cy: "12",
				r: "1.6",
				fill: "currentColor"
			}, void 0, false, {
				fileName: _jsxFileName$23,
				lineNumber: 84,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("path", {
				d: "M9 21h6",
				stroke: "currentColor",
				strokeWidth: "1.8",
				strokeLinecap: "round"
			}, void 0, false, {
				fileName: _jsxFileName$23,
				lineNumber: 85,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$23,
		lineNumber: 77,
		columnNumber: 5
	}, this);
}
// src/components/BrandLogo.tsx
var _jsxFileName$22 = "/app/applet/src/components/BrandLogo.tsx";
function BrandLogo({ brandEn = "Kaam", size = "md" }) {
	const { occasionTheme, themeDef } = useTheme();
	const iconSize = size === "sm" ? "w-7 h-7" : size === "lg" ? "w-10 h-10" : "w-8 h-8";
	const urduSize = size === "sm" ? "text-xl" : size === "lg" ? "text-3xl" : "text-2xl";
	const enSize = size === "sm" ? "text-lg" : size === "lg" ? "text-2xl" : "text-xl";
	return /* @__PURE__ */ jsxDEV("span", {
		className: "inline-flex items-center gap-2 shrink-0 select-none",
		children: [occasionTheme !== "simple" ? /* @__PURE__ */ jsxDEV("span", {
			className: `${iconSize} rounded-lg shrink-0 inline-flex items-center justify-center border shadow-xs text-white transition-colors`,
			style: {
				backgroundColor: themeDef.primaryHex,
				borderColor: themeDef.secondaryHex
			},
			"aria-hidden": "true",
			children: /* @__PURE__ */ jsxDEV(OccasionMotifIcon, {
				motif: themeDef.motif,
				className: "w-4 h-4"
			}, void 0, false, {
				fileName: _jsxFileName$22,
				lineNumber: 27,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName$22,
			lineNumber: 19,
			columnNumber: 9
		}, this) : /* @__PURE__ */ jsxDEV("img", {
			src: "/icon.svg",
			alt: "",
			"aria-hidden": "true",
			className: `${iconSize} rounded-lg shrink-0 object-contain`
		}, void 0, false, {
			fileName: _jsxFileName$22,
			lineNumber: 30,
			columnNumber: 9
		}, this), /* @__PURE__ */ jsxDEV("span", {
			className: "inline-flex items-baseline gap-1.5 tracking-tight",
			children: [/* @__PURE__ */ jsxDEV("span", {
				className: `font-urdu text-teal-700 font-bold leading-none ${urduSize}`,
				children: "کام"
			}, void 0, false, {
				fileName: _jsxFileName$22,
				lineNumber: 38,
				columnNumber: 9
			}, this), /* @__PURE__ */ jsxDEV("span", {
				className: `font-bold text-slate-900 leading-none ${enSize}`,
				children: brandEn
			}, void 0, false, {
				fileName: _jsxFileName$22,
				lineNumber: 39,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$22,
			lineNumber: 37,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$22,
		lineNumber: 17,
		columnNumber: 5
	}, this);
}
// src/components/SafetyTips.tsx
var SafetyTips_exports = /* @__PURE__ */ __exportAll({ SafetyTips: () => SafetyTips });
var _jsxFileName$21 = "/app/applet/src/components/SafetyTips.tsx";
function SafetyTips({ open, onClose, navigate }) {
	const [activeSectionId, setActiveSectionId] = useState("all");
	const [checkedIds, setCheckedIds] = useState({});
	useEffect(() => {
		if (!open) return;
		const onKeyDown = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [open, onClose]);
	if (!open) return null;
	const allItems = SAFETY_CHECKLIST_SECTIONS.flatMap((s) => s.items);
	const checkedCount = allItems.filter((item) => checkedIds[item.id]).length;
	const visibleSections = activeSectionId === "all" ? SAFETY_CHECKLIST_SECTIONS : SAFETY_CHECKLIST_SECTIONS.filter((s) => s.id === activeSectionId);
	const toggleItem = (id) => {
		setCheckedIds((prev) => ({
			...prev,
			[id]: !prev[id]
		}));
	};
	const sectionIcon = (id) => {
		if (id === "worker") return /* @__PURE__ */ jsxDEV(UserCheck, { className: "w-4 h-4 text-teal-700 shrink-0" }, void 0, false, {
			fileName: _jsxFileName$21,
			lineNumber: 51,
			columnNumber: 33
		}, this);
		if (id === "client") return /* @__PURE__ */ jsxDEV(HeartHandshake, { className: "w-4 h-4 text-amber-700 shrink-0" }, void 0, false, {
			fileName: _jsxFileName$21,
			lineNumber: 52,
			columnNumber: 33
		}, this);
		return /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 text-teal-700 shrink-0" }, void 0, false, {
			fileName: _jsxFileName$21,
			lineNumber: 53,
			columnNumber: 12
		}, this);
	};
	return /* @__PURE__ */ jsxDEV("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "safety-tips-modal-title",
		"data-testid": "safety-tips-modal",
		className: "fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4",
		onClick: onClose,
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden bg-white border border-slate-200 rounded-2xl shadow-xl",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ jsxDEV("header", {
					className: "shrink-0 bg-white border-b border-slate-200 px-6 py-4 flex items-start justify-between gap-4",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-5 h-5 text-teal-700 shrink-0" }, void 0, false, {
								fileName: _jsxFileName$21,
								lineNumber: 72,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("h2", {
								id: "safety-tips-modal-title",
								className: "text-lg font-bold text-slate-900",
								children: "Safety & Conduct Guidelines"
							}, void 0, false, {
								fileName: _jsxFileName$21,
								lineNumber: 73,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$21,
							lineNumber: 71,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-slate-600",
							children: "Respectful behavior, kindness, and safety safeguards for every Kaam worker and client visit."
						}, void 0, false, {
							fileName: _jsxFileName$21,
							lineNumber: 80,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$21,
						lineNumber: 70,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close Safety & Conduct guidelines",
						className: "p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50 shrink-0",
						children: /* @__PURE__ */ jsxDEV(X, { className: "w-4 h-4" }, void 0, false, {
							fileName: _jsxFileName$21,
							lineNumber: 90,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$21,
						lineNumber: 84,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$21,
					lineNumber: 69,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "shrink-0 px-6 pt-4 pb-3 border-b border-slate-100 bg-white",
					children: /* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#FAFAF9] border border-slate-200 rounded-xl p-3",
						children: [/* @__PURE__ */ jsxDEV("div", {
							role: "tablist",
							"aria-label": "Filter safety and conduct guidelines",
							className: "flex flex-wrap items-center gap-1",
							children: [/* @__PURE__ */ jsxDEV("button", {
								type: "button",
								role: "tab",
								"aria-selected": activeSectionId === "all",
								onClick: () => setActiveSectionId("all"),
								className: `px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${activeSectionId === "all" ? "bg-teal-700 text-white" : "bg-white text-slate-700 border border-slate-200 hover:border-teal-700"}`,
								children: [
									"All (",
									allItems.length,
									")"
								]
							}, void 0, true, {
								fileName: _jsxFileName$21,
								lineNumber: 102,
								columnNumber: 15
							}, this), SAFETY_CHECKLIST_SECTIONS.map((sec) => /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								role: "tab",
								"aria-selected": activeSectionId === sec.id,
								onClick: () => setActiveSectionId(sec.id),
								className: `px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${activeSectionId === sec.id ? "bg-teal-700 text-white" : "bg-white text-slate-700 border border-slate-200 hover:border-teal-700"}`,
								children: sec.id === "worker" ? "Workers" : sec.id === "client" ? "Clients" : "Security"
							}, sec.id, false, {
								fileName: _jsxFileName$21,
								lineNumber: 116,
								columnNumber: 17
							}, this))]
						}, void 0, true, {
							fileName: _jsxFileName$21,
							lineNumber: 97,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("span", {
							className: "text-xs font-semibold font-mono-tabular text-teal-800 whitespace-nowrap",
							children: [
								checkedCount,
								"/",
								allItems.length,
								" reviewed"
							]
						}, void 0, true, {
							fileName: _jsxFileName$21,
							lineNumber: 137,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$21,
						lineNumber: 96,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$21,
					lineNumber: 94,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "flex-1 overflow-y-auto p-6 space-y-5",
					children: /* @__PURE__ */ jsxDEV("div", {
						className: "space-y-5",
						children: visibleSections.map((section) => /* @__PURE__ */ jsxDEV("section", {
							className: "space-y-2.5",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "flex items-start gap-2",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "mt-0.5",
									children: sectionIcon(section.id)
								}, void 0, false, {
									fileName: _jsxFileName$21,
									lineNumber: 149,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h3", {
									className: "text-sm font-bold text-slate-900",
									children: section.label
								}, void 0, false, {
									fileName: _jsxFileName$21,
									lineNumber: 151,
									columnNumber: 21
								}, this), /* @__PURE__ */ jsxDEV("p", {
									className: "text-xs text-slate-500",
									children: section.subtitle
								}, void 0, false, {
									fileName: _jsxFileName$21,
									lineNumber: 152,
									columnNumber: 21
								}, this)] }, void 0, true, {
									fileName: _jsxFileName$21,
									lineNumber: 150,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$21,
								lineNumber: 148,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "space-y-2",
								children: section.items.map((item) => {
									const isChecked = Boolean(checkedIds[item.id]);
									return /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										role: "checkbox",
										"aria-checked": isChecked,
										onClick: () => toggleItem(item.id),
										className: `w-full text-left p-3.5 rounded-xl border transition-colors flex items-start gap-3 ${isChecked ? "bg-teal-50/70 border-teal-300" : "bg-[#FAFAF9] border-slate-200 hover:border-slate-300"}`,
										children: [isChecked ? /* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-4 h-4 text-teal-700 shrink-0 mt-0.5" }, void 0, false, {
											fileName: _jsxFileName$21,
											lineNumber: 173,
											columnNumber: 27
										}, this) : /* @__PURE__ */ jsxDEV(Circle, { className: "w-4 h-4 text-slate-400 shrink-0 mt-0.5" }, void 0, false, {
											fileName: _jsxFileName$21,
											lineNumber: 175,
											columnNumber: 27
										}, this), /* @__PURE__ */ jsxDEV("div", {
											className: "space-y-0.5 min-w-0",
											children: [/* @__PURE__ */ jsxDEV("span", {
												className: "block text-xs font-bold text-slate-900",
												children: item.title
											}, void 0, false, {
												fileName: _jsxFileName$21,
												lineNumber: 178,
												columnNumber: 27
											}, this), /* @__PURE__ */ jsxDEV("span", {
												className: "block text-xs text-slate-600 leading-relaxed",
												children: item.guidance
											}, void 0, false, {
												fileName: _jsxFileName$21,
												lineNumber: 181,
												columnNumber: 27
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$21,
											lineNumber: 177,
											columnNumber: 25
										}, this)]
									}, item.id, true, {
										fileName: _jsxFileName$21,
										lineNumber: 160,
										columnNumber: 23
									}, this);
								})
							}, void 0, false, {
								fileName: _jsxFileName$21,
								lineNumber: 156,
								columnNumber: 17
							}, this)]
						}, section.id, true, {
							fileName: _jsxFileName$21,
							lineNumber: 147,
							columnNumber: 15
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName$21,
						lineNumber: 145,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$21,
					lineNumber: 143,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("footer", {
					className: "shrink-0 border-t border-slate-200 bg-[#FAFAF9] px-6 py-3.5 flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center gap-4 text-xs",
						children: navigate && /* @__PURE__ */ jsxDEV(Fragment, { children: [/* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => {
								onClose();
								navigate("/worker-policy");
							},
							className: "font-semibold text-teal-800 hover:underline",
							children: "Full Worker Policy"
						}, void 0, false, {
							fileName: _jsxFileName$21,
							lineNumber: 198,
							columnNumber: 17
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => {
								onClose();
								navigate("/client-policy");
							},
							className: "font-semibold text-teal-800 hover:underline",
							children: "Full Client Policy"
						}, void 0, false, {
							fileName: _jsxFileName$21,
							lineNumber: 208,
							columnNumber: 17
						}, this)] }, void 0, true, {
							fileName: _jsxFileName$21,
							lineNumber: 197,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$21,
						lineNumber: 195,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: onClose,
						className: "px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap",
						children: "Got It"
					}, void 0, false, {
						fileName: _jsxFileName$21,
						lineNumber: 221,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$21,
					lineNumber: 194,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$21,
			lineNumber: 65,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$21,
		lineNumber: 57,
		columnNumber: 5
	}, this);
}
// src/components/Footer.tsx
var _jsxFileName$20 = "/app/applet/src/components/Footer.tsx";
function Footer({ navigate }) {
	const { isStaff } = useAuth();
	const { language, t } = useLanguage();
	const { occasionTheme, themeDef } = useTheme();
	const [safetyTipsOpen, setSafetyTipsOpen] = useState(false);
	return /* @__PURE__ */ jsxDEV("footer", {
		className: "kaam-footer-bar border-t mt-16",
		children: [/* @__PURE__ */ jsxDEV("div", {
			className: "max-w-7xl mx-auto px-6 py-12",
			children: [/* @__PURE__ */ jsxDEV("div", {
				className: "grid grid-cols-1 md:grid-cols-4 gap-10",
				children: [
					/* @__PURE__ */ jsxDEV("div", {
						className: "md:col-span-2 space-y-3",
						children: [/* @__PURE__ */ jsxDEV(BrandLogo, {
							brandEn: t.brandEn,
							size: "md"
						}, void 0, false, {
							fileName: _jsxFileName$20,
							lineNumber: 26,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("p", {
							className: "text-sm text-slate-600 max-w-md leading-relaxed",
							children: "Direct, transparent hiring for everyday household and trade work. Pick your service, add clear task details, name your price, track nearby workers on the live map, and negotiate custom offers in your inbox."
						}, void 0, false, {
							fileName: _jsxFileName$20,
							lineNumber: 27,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$20,
						lineNumber: 25,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-2.5",
						children: [/* @__PURE__ */ jsxDEV("h3", {
							className: "text-sm font-semibold text-slate-900",
							children: "Platform"
						}, void 0, false, {
							fileName: _jsxFileName$20,
							lineNumber: 35,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("ul", {
							className: "space-y-2 text-sm text-slate-600",
							children: [
								/* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV("a", {
									href: "/app",
									onClick: (e) => {
										e.preventDefault();
										navigate("/app");
									},
									className: "hover:text-teal-700 transition-colors",
									children: t.navOpenMarketplace
								}, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 38,
									columnNumber: 17
								}, this) }, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 37,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV("a", {
									href: "/hired-jobs",
									onClick: (e) => {
										e.preventDefault();
										navigate("/hired-jobs");
									},
									className: "hover:text-teal-700 transition-colors",
									children: "Hired & Active Jobs"
								}, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 50,
									columnNumber: 17
								}, this) }, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 49,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV("a", {
									href: "/ai",
									onClick: (e) => {
										e.preventDefault();
										navigate("/ai");
									},
									className: "hover:text-teal-700 font-semibold text-teal-800 transition-colors",
									children: t.navKaamAi
								}, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 62,
									columnNumber: 17
								}, this) }, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 61,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV("a", {
									href: "/about",
									onClick: (e) => {
										e.preventDefault();
										navigate("/about");
									},
									className: "hover:text-teal-700 transition-colors",
									children: t.navAbout
								}, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 74,
									columnNumber: 17
								}, this) }, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 73,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV("a", {
									href: "/founder",
									onClick: (e) => {
										e.preventDefault();
										navigate("/founder");
									},
									className: "hover:text-teal-700 transition-colors",
									children: [t.navFounder, " (Ayan Ahmed)"]
								}, void 0, true, {
									fileName: _jsxFileName$20,
									lineNumber: 86,
									columnNumber: 17
								}, this) }, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 85,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV("a", {
									href: "/#faq",
									onClick: (e) => {
										e.preventDefault();
										if (window.location.pathname !== "/") {
											navigate("/");
											window.setTimeout(() => {
												document.getElementById("faq")?.scrollIntoView({ behavior: "smooth" });
											}, 80);
										} else document.getElementById("faq")?.scrollIntoView({ behavior: "smooth" });
									},
									className: "hover:text-teal-700 transition-colors",
									children: "Help & FAQ"
								}, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 98,
									columnNumber: 17
								}, this) }, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 97,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV("a", {
									href: "/contact",
									onClick: (e) => {
										e.preventDefault();
										navigate("/contact");
									},
									className: "hover:text-teal-700 transition-colors",
									children: t.navContact
								}, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 117,
									columnNumber: 17
								}, this) }, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 116,
									columnNumber: 15
								}, this),
								isStaff && /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV("a", {
									href: "/admin",
									onClick: (e) => {
										e.preventDefault();
										navigate("/admin");
									},
									className: "hover:text-teal-700 font-semibold text-teal-800 transition-colors",
									children: t.navAdmin
								}, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 130,
									columnNumber: 19
								}, this) }, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 129,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV("a", {
									href: "/profile",
									onClick: (e) => {
										e.preventDefault();
										navigate("/profile");
									},
									className: "hover:text-teal-700 transition-colors",
									children: "My Profile & Tasks"
								}, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 143,
									columnNumber: 17
								}, this) }, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 142,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV("a", {
									href: "/login",
									onClick: (e) => {
										e.preventDefault();
										navigate("/login");
									},
									className: "hover:text-teal-700 transition-colors",
									children: "Log In"
								}, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 155,
									columnNumber: 17
								}, this) }, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 154,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV("a", {
									href: "/signup",
									onClick: (e) => {
										e.preventDefault();
										navigate("/signup");
									},
									className: "hover:text-teal-700 transition-colors",
									children: "Sign Up as Customer or Worker"
								}, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 167,
									columnNumber: 17
								}, this) }, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 166,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$20,
							lineNumber: 36,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$20,
						lineNumber: 34,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-2.5",
						children: [/* @__PURE__ */ jsxDEV("h3", {
							className: "text-sm font-semibold text-slate-900",
							children: "Policies & Legal"
						}, void 0, false, {
							fileName: _jsxFileName$20,
							lineNumber: 182,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("ul", {
							className: "space-y-2 text-sm text-slate-600",
							children: [
								/* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV("a", {
									href: "/client-policy",
									onClick: (e) => {
										e.preventDefault();
										navigate("/client-policy");
									},
									className: "hover:text-teal-700 transition-colors",
									children: t.navClientPolicy
								}, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 185,
									columnNumber: 17
								}, this) }, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 184,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV("a", {
									href: "/worker-policy",
									onClick: (e) => {
										e.preventDefault();
										navigate("/worker-policy");
									},
									className: "hover:text-teal-700 transition-colors",
									children: t.navWorkerPolicy
								}, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 197,
									columnNumber: 17
								}, this) }, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 196,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV("a", {
									href: "/privacy",
									onClick: (e) => {
										e.preventDefault();
										navigate("/privacy");
									},
									className: "hover:text-teal-700 transition-colors",
									children: t.navPrivacy
								}, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 209,
									columnNumber: 17
								}, this) }, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 208,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV("a", {
									href: "/terms",
									onClick: (e) => {
										e.preventDefault();
										navigate("/terms");
									},
									className: "hover:text-teal-700 transition-colors",
									children: t.navTerms
								}, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 221,
									columnNumber: 17
								}, this) }, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 220,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									"data-testid": "footer-safety-conduct-btn",
									onClick: () => setSafetyTipsOpen(true),
									className: "inline-flex items-center gap-1.5 font-semibold text-teal-800 hover:text-teal-700 hover:underline transition-colors",
									children: [/* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
										fileName: _jsxFileName$20,
										lineNumber: 239,
										columnNumber: 19
									}, this), /* @__PURE__ */ jsxDEV("span", { children: "Safety & Conduct" }, void 0, false, {
										fileName: _jsxFileName$20,
										lineNumber: 240,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$20,
									lineNumber: 233,
									columnNumber: 17
								}, this) }, void 0, false, {
									fileName: _jsxFileName$20,
									lineNumber: 232,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$20,
							lineNumber: 183,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$20,
						lineNumber: 181,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$20,
				lineNumber: 24,
				columnNumber: 9
			}, this), /* @__PURE__ */ jsxDEV("div", {
				className: "mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500",
				children: [/* @__PURE__ */ jsxDEV("p", { children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" کام · Kaam Services Marketplace. All rights reserved."
				] }, void 0, true, {
					fileName: _jsxFileName$20,
					lineNumber: 248,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [occasionTheme !== "simple" && /* @__PURE__ */ jsxDEV("span", {
						"data-testid": "footer-occasion-badge",
						className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-teal-200 bg-teal-50 text-teal-800 font-semibold",
						children: [/* @__PURE__ */ jsxDEV(OccasionMotifIcon, {
							motif: themeDef.motif,
							className: "w-3.5 h-3.5"
						}, void 0, false, {
							fileName: _jsxFileName$20,
							lineNumber: 255,
							columnNumber: 17
						}, this), /* @__PURE__ */ jsxDEV("span", { children: language === "ur" ? themeDef.nameUr : themeDef.nameEn }, void 0, false, {
							fileName: _jsxFileName$20,
							lineNumber: 256,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$20,
						lineNumber: 251,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("p", { children: "Privacy-first contact protection · Direct offer negotiation" }, void 0, false, {
						fileName: _jsxFileName$20,
						lineNumber: 261,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$20,
					lineNumber: 249,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$20,
				lineNumber: 247,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$20,
			lineNumber: 23,
			columnNumber: 7
		}, this), /* @__PURE__ */ jsxDEV(SafetyTips, {
			open: safetyTipsOpen,
			onClose: () => setSafetyTipsOpen(false),
			navigate
		}, void 0, false, {
			fileName: _jsxFileName$20,
			lineNumber: 266,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$20,
		lineNumber: 22,
		columnNumber: 5
	}, this);
}
// src/components/LiveNotificationToasts.tsx
var _jsxFileName$19 = "/app/applet/src/components/LiveNotificationToasts.tsx";
function LiveNotificationToasts({ navigate }) {
	const { liveToastQueue, dismissLiveToast, clearLiveToasts, markBidNotificationsRead, markWorkerAlertRead } = useAuth();
	const [hasMounted, setHasMounted] = useState(false);
	useEffect(() => {
		setHasMounted(true);
	}, []);
	if (!hasMounted || liveToastQueue.length === 0) return null;
	const visibleToasts = liveToastQueue.slice(0, 3);
	const hiddenCount = Math.max(0, liveToastQueue.length - visibleToasts.length);
	return /* @__PURE__ */ jsxDEV("aside", {
		"aria-label": "Real-time job notifications",
		"data-testid": "live-notification-toasts",
		className: "fixed z-50 top-20 left-3 right-3 sm:top-auto sm:bottom-5 sm:left-auto sm:right-5 sm:w-[400px] pointer-events-none flex flex-col gap-2.5",
		children: [visibleToasts.map((toast) => {
			const meta = resolveLiveToastPresentation(toast);
			const iconToneClass = meta.tone === "emerald" ? "bg-emerald-50 text-emerald-700" : meta.tone === "amber" ? "bg-amber-50 text-amber-700" : "bg-teal-50 text-teal-700";
			const categoryTextClass = meta.tone === "emerald" ? "text-emerald-800" : meta.tone === "amber" ? "text-amber-800" : "text-teal-800";
			const ctaButtonClass = meta.tone === "emerald" ? "bg-emerald-700 hover:bg-emerald-800 text-white" : meta.tone === "amber" ? "bg-amber-700 hover:bg-amber-800 text-white" : "bg-teal-700 hover:bg-teal-800 text-white";
			const IconComponent = toast.kind === "worker_accepted_task" || toast.kind === "bid_accepted" ? CircleCheck : toast.kind === "worker_offer_received" ? Banknote : toast.conversationId ? MessageSquare : toast.kind === "worker_started_task" ? Wrench : BellRing;
			return /* @__PURE__ */ jsxDEV("div", {
				role: "status",
				"aria-live": "polite",
				"data-testid": `live-toast-${toast.kind}`,
				className: "pointer-events-auto animate-kaam-toast-in bg-white border border-slate-200 rounded-2xl shadow-lg p-3.5 sm:p-4 text-slate-900",
				children: /* @__PURE__ */ jsxDEV("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: `w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${iconToneClass}`,
						children: /* @__PURE__ */ jsxDEV(IconComponent, { className: "w-4 h-4" }, void 0, false, {
							fileName: _jsxFileName$19,
							lineNumber: 93,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$19,
						lineNumber: 90,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "min-w-0 flex-1 space-y-1",
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ jsxDEV("span", {
									className: `text-[11px] font-bold uppercase tracking-wider ${categoryTextClass}`,
									children: meta.categoryLabel
								}, void 0, false, {
									fileName: _jsxFileName$19,
									lineNumber: 98,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => dismissLiveToast(toast.id),
									"aria-label": "Dismiss notification",
									className: "w-7 h-7 -mr-1 -mt-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center transition-colors shrink-0",
									children: /* @__PURE__ */ jsxDEV(X, { className: "w-4 h-4" }, void 0, false, {
										fileName: _jsxFileName$19,
										lineNumber: 109,
										columnNumber: 21
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName$19,
									lineNumber: 103,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$19,
								lineNumber: 97,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-sm font-bold text-slate-900 leading-snug",
								children: toast.title
							}, void 0, false, {
								fileName: _jsxFileName$19,
								lineNumber: 113,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-600 leading-relaxed line-clamp-2",
								children: toast.body
							}, void 0, false, {
								fileName: _jsxFileName$19,
								lineNumber: 114,
								columnNumber: 17
							}, this),
							typeof toast.proposedPricePkr === "number" && toast.proposedPricePkr > 0 || typeof toast.etaMinutes === "number" && toast.etaMinutes > 0 ? /* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-xs text-slate-700 font-mono tabular-nums",
								children: [typeof toast.proposedPricePkr === "number" && toast.proposedPricePkr > 0 && /* @__PURE__ */ jsxDEV("span", {
									className: "font-semibold text-slate-900",
									children: [formatCurrencyRs(toast.proposedPricePkr), toast.isCounterBid && typeof toast.offeredPricePkr === "number" && toast.offeredPricePkr > 0 ? /* @__PURE__ */ jsxDEV("span", {
										className: "font-sans font-normal text-slate-500 ml-1",
										children: ["vs ", formatCurrencyRs(toast.offeredPricePkr)]
									}, void 0, true, {
										fileName: _jsxFileName$19,
										lineNumber: 125,
										columnNumber: 27
									}, this) : null]
								}, void 0, true, {
									fileName: _jsxFileName$19,
									lineNumber: 120,
									columnNumber: 23
								}, this), typeof toast.etaMinutes === "number" && toast.etaMinutes > 0 && /* @__PURE__ */ jsxDEV("span", {
									className: "inline-flex items-center gap-1 text-slate-600 font-sans",
									children: [
										/* @__PURE__ */ jsxDEV(Clock, { className: "w-3 h-3 text-slate-400" }, void 0, false, {
											fileName: _jsxFileName$19,
											lineNumber: 133,
											columnNumber: 25
										}, this),
										"~",
										toast.etaMinutes,
										" min ETA"
									]
								}, void 0, true, {
									fileName: _jsxFileName$19,
									lineNumber: 132,
									columnNumber: 23
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$19,
								lineNumber: 118,
								columnNumber: 19
							}, this) : null,
							/* @__PURE__ */ jsxDEV("div", {
								className: "pt-2 flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => {
										if (toast.jobId && toast.kind === "worker_offer_received") markBidNotificationsRead(toast.jobId);
										markWorkerAlertRead(toast.id);
										dismissLiveToast(toast.id);
										navigate(meta.targetRoute, meta.targetQuery);
									},
									className: `inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${ctaButtonClass}`,
									children: [meta.actionLabel, /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-3.5 h-3.5" }, void 0, false, {
										fileName: _jsxFileName$19,
										lineNumber: 154,
										columnNumber: 21
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$19,
									lineNumber: 141,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => dismissLiveToast(toast.id),
									className: "px-2.5 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800 whitespace-nowrap shrink-0 transition-colors",
									children: "Dismiss"
								}, void 0, false, {
									fileName: _jsxFileName$19,
									lineNumber: 156,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$19,
								lineNumber: 140,
								columnNumber: 17
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$19,
						lineNumber: 96,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$19,
					lineNumber: 89,
					columnNumber: 13
				}, this)
			}, toast.id, false, {
				fileName: _jsxFileName$19,
				lineNumber: 82,
				columnNumber: 11
			}, this);
		}), hiddenCount > 0 && /* @__PURE__ */ jsxDEV("div", {
			className: "pointer-events-auto flex items-center justify-between bg-slate-900 text-white text-xs rounded-xl px-3.5 py-2 shadow-md",
			children: [/* @__PURE__ */ jsxDEV("span", { children: [
				"+",
				hiddenCount,
				" more live update",
				hiddenCount === 1 ? "" : "s"
			] }, void 0, true, {
				fileName: _jsxFileName$19,
				lineNumber: 172,
				columnNumber: 11
			}, this), /* @__PURE__ */ jsxDEV("button", {
				type: "button",
				onClick: clearLiveToasts,
				className: "font-semibold text-slate-200 hover:text-white underline underline-offset-2 whitespace-nowrap",
				children: "Clear all"
			}, void 0, false, {
				fileName: _jsxFileName$19,
				lineNumber: 175,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$19,
			lineNumber: 171,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$19,
		lineNumber: 42,
		columnNumber: 5
	}, this);
}
// src/hooks/usePWAInstall.ts
function usePWAInstall() {
	const [deferredPrompt, setDeferredPrompt] = useState(null);
	const [isInstalled, setIsInstalled] = useState(false);
	const [isIOS, setIsIOS] = useState(false);
	useEffect(() => {
		const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
		setIsInstalled(isStandalone);
		const userAgent = window.navigator.userAgent.toLowerCase();
		setIsIOS(/iphone|ipad|ipod/.test(userAgent));
		const handleBeforeInstallPrompt = (e) => {
			e.preventDefault();
			setDeferredPrompt(e);
		};
		const handleAppInstalled = () => {
			setIsInstalled(true);
			setDeferredPrompt(null);
		};
		window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
		window.addEventListener("appinstalled", handleAppInstalled);
		return () => {
			window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
			window.removeEventListener("appinstalled", handleAppInstalled);
		};
	}, []);
	const install = async () => {
		if (!deferredPrompt) return false;
		await deferredPrompt.prompt();
		const { outcome } = await deferredPrompt.userChoice;
		if (outcome === "accepted") {
			setIsInstalled(true);
			setDeferredPrompt(null);
			return true;
		}
		return false;
	};
	return {
		isInstallable: Boolean(deferredPrompt),
		isInstalled,
		isIOS,
		install
	};
}
// src/components/PWAInstallButton.tsx
var _jsxFileName$18 = "/app/applet/src/components/PWAInstallButton.tsx";
function PWAInstallButton({ compact = false }) {
	const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
	const [showIOSGuide, setShowIOSGuide] = useState(false);
	if (isInstalled) return null;
	if (isInstallable) return /* @__PURE__ */ jsxDEV("button", {
		type: "button",
		onClick: () => void install(),
		"aria-label": "Install Kaam App",
		className: `inline-flex items-center gap-1.5 rounded-lg bg-teal-50 border border-teal-200 text-teal-800 hover:bg-teal-100 transition-colors whitespace-nowrap font-semibold ${compact ? "px-2.5 py-1.5 text-xs" : "px-3 py-1.5 text-xs"}`,
		children: [/* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
			fileName: _jsxFileName$18,
			lineNumber: 23,
			columnNumber: 9
		}, this), /* @__PURE__ */ jsxDEV("span", { children: "Install App" }, void 0, false, {
			fileName: _jsxFileName$18,
			lineNumber: 24,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$18,
		lineNumber: 15,
		columnNumber: 7
	}, this);
	if (isIOS) return /* @__PURE__ */ jsxDEV(Fragment, { children: [/* @__PURE__ */ jsxDEV("button", {
		type: "button",
		onClick: () => setShowIOSGuide(true),
		"aria-label": "Install Kaam App on iOS",
		className: "inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-[#FAFAF9] px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-teal-700 hover:text-teal-800 whitespace-nowrap",
		children: [/* @__PURE__ */ jsxDEV(Share, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
			fileName: _jsxFileName$18,
			lineNumber: 38,
			columnNumber: 11
		}, this), /* @__PURE__ */ jsxDEV("span", { children: "Install App" }, void 0, false, {
			fileName: _jsxFileName$18,
			lineNumber: 39,
			columnNumber: 11
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$18,
		lineNumber: 32,
		columnNumber: 9
	}, this), showIOSGuide && /* @__PURE__ */ jsxDEV("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Install Kaam on iPhone or iPad",
		className: "fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4",
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "w-full max-w-sm rounded-2xl bg-white border border-slate-200 p-6 shadow-xl space-y-4",
			children: [
				/* @__PURE__ */ jsxDEV("div", {
					className: "flex items-start justify-between gap-2",
					children: [/* @__PURE__ */ jsxDEV("h3", {
						className: "text-base font-bold text-slate-900",
						children: "Install Kaam on iPhone / iPad"
					}, void 0, false, {
						fileName: _jsxFileName$18,
						lineNumber: 51,
						columnNumber: 17
					}, this), /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => setShowIOSGuide(false),
						"aria-label": "Close iOS install instructions",
						className: "p-1 text-slate-500 hover:text-slate-800 rounded-lg",
						children: /* @__PURE__ */ jsxDEV(X, { className: "w-4 h-4" }, void 0, false, {
							fileName: _jsxFileName$18,
							lineNumber: 60,
							columnNumber: 19
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$18,
						lineNumber: 54,
						columnNumber: 17
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$18,
					lineNumber: 50,
					columnNumber: 15
				}, this),
				/* @__PURE__ */ jsxDEV("ol", {
					className: "space-y-2 text-sm text-slate-600 list-decimal list-inside",
					children: [/* @__PURE__ */ jsxDEV("li", { children: [
						"Tap the ",
						/* @__PURE__ */ jsxDEV("strong", {
							className: "text-slate-900",
							children: "Share"
						}, void 0, false, {
							fileName: _jsxFileName$18,
							lineNumber: 65,
							columnNumber: 27
						}, this),
						" button in the Safari toolbar."
					] }, void 0, true, {
						fileName: _jsxFileName$18,
						lineNumber: 64,
						columnNumber: 17
					}, this), /* @__PURE__ */ jsxDEV("li", { children: [
						"Scroll down and tap ",
						/* @__PURE__ */ jsxDEV("strong", {
							className: "text-slate-900",
							children: "Add to Home Screen"
						}, void 0, false, {
							fileName: _jsxFileName$18,
							lineNumber: 69,
							columnNumber: 39
						}, this),
						"."
					] }, void 0, true, {
						fileName: _jsxFileName$18,
						lineNumber: 68,
						columnNumber: 17
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$18,
					lineNumber: 63,
					columnNumber: 15
				}, this),
				/* @__PURE__ */ jsxDEV("button", {
					type: "button",
					onClick: () => setShowIOSGuide(false),
					className: "w-full rounded-xl bg-teal-700 hover:bg-teal-800 py-2.5 text-xs font-semibold text-white",
					children: "Got it"
				}, void 0, false, {
					fileName: _jsxFileName$18,
					lineNumber: 72,
					columnNumber: 15
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$18,
			lineNumber: 49,
			columnNumber: 13
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$18,
		lineNumber: 43,
		columnNumber: 11
	}, this)] }, void 0, true, {
		fileName: _jsxFileName$18,
		lineNumber: 31,
		columnNumber: 7
	}, this);
	return null;
}
// src/components/Navbar.tsx
var _jsxFileName$17 = "/app/applet/src/components/Navbar.tsx";
function Navbar({ currentRoute, activeMarketplaceTab, navigate }) {
	const { user, isStaff, bidNotifications, customerJobs, workerAssignedJobs, unreadWorkerNotificationCount, unreadCustomerNotificationCount, logout } = useAuth();
	const { language, toggleLanguage, t } = useLanguage();
	const [mobileOpen, setMobileOpen] = useState(false);
	useEffect(() => {
		if (!mobileOpen) return;
		const onKeyDown = (e) => {
			if (e.key === "Escape") setMobileOpen(false);
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [mobileOpen]);
	const newBidCount = user ? bidNotifications.unseenBidCount : 0;
	const { activeHiredCount } = partitionHiredJobs(customerJobs, workerAssignedJobs);
	const totalInboxUnread = user ? unreadWorkerNotificationCount + unreadCustomerNotificationCount + bidNotifications.unseenBidCount : 0;
	const handleNav = (route, sectionHash) => {
		setMobileOpen(false);
		navigate(route);
		if (sectionHash) window.setTimeout(() => {
			const el = document.getElementById(sectionHash);
			if (el) el.scrollIntoView({ behavior: "smooth" });
		}, 60);
	};
	const handlePrimaryAction = async () => {
		setMobileOpen(false);
		if (!user) {
			navigate(currentRoute === "/login" ? "/signup" : "/login");
			return;
		}
		if (currentRoute === "/app") {
			await logout();
			navigate("/");
			return;
		}
		navigate("/app");
	};
	const primaryLabel = !user ? currentRoute === "/login" ? t.navCreateAccount : t.navSignIn : currentRoute === "/app" ? t.navSignOut : t.navOpenMarketplace;
	const navLinkBase = "hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700";
	return /* @__PURE__ */ jsxDEV("header", {
		className: "sticky top-0 z-40 kaam-header-bar backdrop-blur-sm border-b",
		children: [/* @__PURE__ */ jsxDEV("div", {
			className: "max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4",
			children: [
				/* @__PURE__ */ jsxDEV("a", {
					href: "/",
					onClick: (e) => {
						e.preventDefault();
						handleNav("/");
					},
					"aria-label": "Kaam home",
					"aria-current": currentRoute === "/" ? "page" : void 0,
					className: "whitespace-nowrap shrink-0 flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 rounded-lg",
					children: /* @__PURE__ */ jsxDEV(BrandLogo, {
						brandEn: t.brandEn,
						size: "md"
					}, void 0, false, {
						fileName: _jsxFileName$17,
						lineNumber: 114,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$17,
					lineNumber: 104,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("nav", {
					"aria-label": "Primary navigation",
					className: "hidden lg:flex items-center gap-3 xl:gap-4 text-[13px] xl:text-sm font-medium text-slate-600",
					children: [
						/* @__PURE__ */ jsxDEV("a", {
							href: "/ai",
							"aria-current": currentRoute === "/ai" ? "page" : void 0,
							onClick: (e) => {
								e.preventDefault();
								handleNav("/ai");
							},
							className: `inline-flex items-center gap-1.5 ${navLinkBase} ${currentRoute === "/ai" ? "text-teal-700 font-semibold" : "text-teal-800 font-semibold"}`,
							children: [/* @__PURE__ */ jsxDEV(Bot, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
								fileName: _jsxFileName$17,
								lineNumber: 135,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("span", { children: t.navKaamAi }, void 0, false, {
								fileName: _jsxFileName$17,
								lineNumber: 136,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$17,
							lineNumber: 122,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("a", {
							href: "/about",
							"aria-current": currentRoute === "/about" ? "page" : void 0,
							onClick: (e) => {
								e.preventDefault();
								handleNav("/about");
							},
							className: `${navLinkBase} ${currentRoute === "/about" ? "text-teal-700 font-semibold" : ""}`,
							children: t.navAbout
						}, void 0, false, {
							fileName: _jsxFileName$17,
							lineNumber: 138,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("a", {
							href: "/founder",
							"aria-current": currentRoute === "/founder" ? "page" : void 0,
							onClick: (e) => {
								e.preventDefault();
								handleNav("/founder");
							},
							className: `${navLinkBase} ${currentRoute === "/founder" ? "text-teal-700 font-semibold" : ""}`,
							children: t.navFounder
						}, void 0, false, {
							fileName: _jsxFileName$17,
							lineNumber: 151,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("a", {
							href: "/contact",
							"aria-current": currentRoute === "/contact" ? "page" : void 0,
							onClick: (e) => {
								e.preventDefault();
								handleNav("/contact");
							},
							className: `${navLinkBase} ${currentRoute === "/contact" ? "text-teal-700 font-semibold" : ""}`,
							children: t.navContact
						}, void 0, false, {
							fileName: _jsxFileName$17,
							lineNumber: 164,
							columnNumber: 11
						}, this),
						user && /* @__PURE__ */ jsxDEV("a", {
							href: "/hired-jobs",
							"aria-current": currentRoute === "/hired-jobs" ? "page" : void 0,
							onClick: (e) => {
								e.preventDefault();
								handleNav("/hired-jobs");
							},
							className: `inline-flex items-center gap-1.5 ${navLinkBase} ${currentRoute === "/hired-jobs" ? "text-teal-700 font-semibold" : ""}`,
							children: [
								/* @__PURE__ */ jsxDEV(Briefcase, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
									fileName: _jsxFileName$17,
									lineNumber: 189,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("span", { children: "Hired Jobs" }, void 0, false, {
									fileName: _jsxFileName$17,
									lineNumber: 190,
									columnNumber: 15
								}, this),
								activeHiredCount > 0 && /* @__PURE__ */ jsxDEV("span", {
									"data-testid": "nav-hired-count-badge",
									className: "inline-flex items-center justify-center min-w-[1.2rem] h-5 px-1.5 rounded-full bg-teal-700 text-white text-[11px] font-bold font-mono-tabular leading-none",
									children: activeHiredCount > 99 ? "99+" : activeHiredCount
								}, void 0, false, {
									fileName: _jsxFileName$17,
									lineNumber: 192,
									columnNumber: 17
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$17,
							lineNumber: 178,
							columnNumber: 13
						}, this),
						user && /* @__PURE__ */ jsxDEV("a", {
							href: "/profile",
							"aria-current": currentRoute === "/profile" ? "page" : void 0,
							onClick: (e) => {
								e.preventDefault();
								handleNav("/profile");
							},
							"aria-label": newBidCount > 0 ? `${t.navProfile} (${newBidCount} new ${newBidCount === 1 ? "bid" : "bids"})` : t.navProfile,
							className: `inline-flex items-center gap-1.5 hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 ${currentRoute === "/profile" ? "text-teal-700 font-semibold" : ""} ${newBidCount > 0 ? "px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-300 text-amber-950 font-semibold no-underline" : ""}`,
							children: [
								/* @__PURE__ */ jsxDEV(User, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
									fileName: _jsxFileName$17,
									lineNumber: 222,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("span", { children: t.navProfile }, void 0, false, {
									fileName: _jsxFileName$17,
									lineNumber: 223,
									columnNumber: 15
								}, this),
								newBidCount > 0 && /* @__PURE__ */ jsxDEV("span", {
									"data-testid": "profile-bid-badge",
									className: "inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1.5 rounded-full bg-amber-600 text-white text-[11px] font-bold font-mono-tabular leading-none",
									children: newBidCount > 99 ? "99+" : newBidCount
								}, void 0, false, {
									fileName: _jsxFileName$17,
									lineNumber: 225,
									columnNumber: 17
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$17,
							lineNumber: 202,
							columnNumber: 13
						}, this),
						isStaff && /* @__PURE__ */ jsxDEV("a", {
							href: "/admin",
							"aria-current": currentRoute === "/admin" ? "page" : void 0,
							onClick: (e) => {
								e.preventDefault();
								handleNav("/admin");
							},
							className: `inline-flex items-center gap-1 hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 ${currentRoute === "/admin" ? "text-teal-700 font-semibold" : "text-teal-800 font-semibold"}`,
							children: [/* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
								fileName: _jsxFileName$17,
								lineNumber: 248,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("span", { children: t.navAdmin }, void 0, false, {
								fileName: _jsxFileName$17,
								lineNumber: 249,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$17,
							lineNumber: 235,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$17,
					lineNumber: 118,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "flex items-center gap-2 shrink-0",
					children: [
						currentRoute === "/app" && /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							"data-testid": "navbar-inbox-btn",
							onClick: () => {
								setMobileOpen(false);
								navigate("/app", "tab=inbox");
							},
							"aria-label": totalInboxUnread > 0 ? `${t.tabInbox} (${totalInboxUnread} unread notifications)` : `${t.tabInbox} & Notifications`,
							title: `${t.tabInbox} & Notifications`,
							className: `relative inline-flex items-center justify-center gap-1.5 px-2.5 min-w-[38px] h-[38px] rounded-lg border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${activeMarketplaceTab === "inbox" ? "bg-teal-700 border-teal-700 text-white" : "bg-[#FAFAF9] hover:bg-slate-100 border-slate-300 text-slate-700"}`,
							children: [
								/* @__PURE__ */ jsxDEV(Inbox, { className: "w-4 h-4 shrink-0" }, void 0, false, {
									fileName: _jsxFileName$17,
									lineNumber: 276,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("span", {
									className: "hidden sm:inline text-xs font-semibold",
									children: t.tabInbox
								}, void 0, false, {
									fileName: _jsxFileName$17,
									lineNumber: 277,
									columnNumber: 15
								}, this),
								totalInboxUnread > 0 && /* @__PURE__ */ jsxDEV("span", {
									"data-testid": "navbar-inbox-badge",
									className: `inline-flex items-center justify-center min-w-[1.2rem] h-5 px-1.5 rounded-full text-[11px] font-bold font-mono-tabular leading-none ${activeMarketplaceTab === "inbox" ? "bg-white text-teal-800" : "bg-amber-600 text-white"}`,
									children: totalInboxUnread > 99 ? "99+" : totalInboxUnread
								}, void 0, false, {
									fileName: _jsxFileName$17,
									lineNumber: 279,
									columnNumber: 17
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$17,
							lineNumber: 257,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "hidden md:block",
							children: /* @__PURE__ */ jsxDEV(PWAInstallButton, { compact: true }, void 0, false, {
								fileName: _jsxFileName$17,
								lineNumber: 294,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$17,
							lineNumber: 293,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: toggleLanguage,
							"aria-label": t.langSwitchAria,
							className: "inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] text-xs font-semibold text-slate-700 bg-[#FAFAF9] hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700",
							children: [/* @__PURE__ */ jsxDEV(Globe, { className: "w-3.5 h-3.5 text-teal-700 shrink-0" }, void 0, false, {
								fileName: _jsxFileName$17,
								lineNumber: 303,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("span", {
								className: language === "en" ? "font-urdu text-sm leading-none" : "",
								children: t.langSwitchLabel
							}, void 0, false, {
								fileName: _jsxFileName$17,
								lineNumber: 304,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$17,
							lineNumber: 297,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: handlePrimaryAction,
							className: "hidden sm:inline-flex items-center justify-center px-4 py-2 min-h-[38px] text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700",
							children: primaryLabel
						}, void 0, false, {
							fileName: _jsxFileName$17,
							lineNumber: 309,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("button", {
							type: "button",
							"aria-label": mobileOpen ? "Close navigation menu" : "Open navigation menu",
							"aria-expanded": mobileOpen,
							onClick: () => setMobileOpen((prev) => !prev),
							className: "lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700",
							children: mobileOpen ? /* @__PURE__ */ jsxDEV(X, { className: "w-5 h-5" }, void 0, false, {
								fileName: _jsxFileName$17,
								lineNumber: 324,
								columnNumber: 27
							}, this) : /* @__PURE__ */ jsxDEV(Menu, { className: "w-5 h-5" }, void 0, false, {
								fileName: _jsxFileName$17,
								lineNumber: 324,
								columnNumber: 55
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$17,
							lineNumber: 317,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$17,
					lineNumber: 255,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$17,
			lineNumber: 102,
			columnNumber: 7
		}, this), mobileOpen && /* @__PURE__ */ jsxDEV("div", {
			className: "lg:hidden bg-white border-t border-slate-200 px-6 py-4 space-y-1.5",
			children: [
				/* @__PURE__ */ jsxDEV("a", {
					href: "/#services",
					onClick: (e) => {
						e.preventDefault();
						handleNav("/", "services");
					},
					className: "block py-2 text-sm font-medium text-slate-700 hover:text-teal-700",
					children: t.navServices
				}, void 0, false, {
					fileName: _jsxFileName$17,
					lineNumber: 331,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("a", {
					href: "/#coverage-map",
					onClick: (e) => {
						e.preventDefault();
						handleNav("/", "coverage-map");
					},
					className: "block py-2 text-sm font-medium text-slate-700 hover:text-teal-700",
					children: t.navCoverageMap
				}, void 0, false, {
					fileName: _jsxFileName$17,
					lineNumber: 341,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("a", {
					href: "/#how-it-works",
					onClick: (e) => {
						e.preventDefault();
						handleNav("/", "how-it-works");
					},
					className: "block py-2 text-sm font-medium text-slate-700 hover:text-teal-700",
					children: t.navHowItWorks
				}, void 0, false, {
					fileName: _jsxFileName$17,
					lineNumber: 351,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("a", {
					href: "/app",
					onClick: (e) => {
						e.preventDefault();
						handleNav("/app");
					},
					className: "block py-2 text-sm font-medium text-slate-700 hover:text-teal-700",
					children: t.navMarketplace
				}, void 0, false, {
					fileName: _jsxFileName$17,
					lineNumber: 361,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("a", {
					href: "/ai",
					onClick: (e) => {
						e.preventDefault();
						handleNav("/ai");
					},
					className: "flex items-center gap-2 py-2 text-sm font-semibold text-teal-800 hover:text-teal-700",
					children: [/* @__PURE__ */ jsxDEV(Bot, { className: "w-4 h-4 text-teal-700 shrink-0" }, void 0, false, {
						fileName: _jsxFileName$17,
						lineNumber: 379,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("span", { children: t.navKaamAi }, void 0, false, {
						fileName: _jsxFileName$17,
						lineNumber: 380,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$17,
					lineNumber: 371,
					columnNumber: 11
				}, this),
				user && /* @__PURE__ */ jsxDEV("a", {
					href: "/hired-jobs",
					onClick: (e) => {
						e.preventDefault();
						handleNav("/hired-jobs");
					},
					className: "flex items-center justify-between py-2 text-sm font-medium text-slate-800 hover:text-teal-700",
					children: [/* @__PURE__ */ jsxDEV("span", {
						className: "inline-flex items-center gap-2",
						children: [/* @__PURE__ */ jsxDEV(Briefcase, { className: "w-4 h-4 text-teal-700" }, void 0, false, {
							fileName: _jsxFileName$17,
							lineNumber: 392,
							columnNumber: 17
						}, this), /* @__PURE__ */ jsxDEV("span", { children: "Hired Jobs" }, void 0, false, {
							fileName: _jsxFileName$17,
							lineNumber: 393,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$17,
						lineNumber: 391,
						columnNumber: 15
					}, this), activeHiredCount > 0 && /* @__PURE__ */ jsxDEV("span", {
						className: "inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1.5 rounded-full bg-teal-700 text-white text-[11px] font-bold font-mono-tabular leading-none",
						children: activeHiredCount > 99 ? "99+" : activeHiredCount
					}, void 0, false, {
						fileName: _jsxFileName$17,
						lineNumber: 396,
						columnNumber: 17
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$17,
					lineNumber: 383,
					columnNumber: 13
				}, this),
				user && /* @__PURE__ */ jsxDEV("a", {
					href: "/profile",
					onClick: (e) => {
						e.preventDefault();
						handleNav("/profile");
					},
					"aria-label": newBidCount > 0 ? `${t.navProfile} (${newBidCount} new ${newBidCount === 1 ? "bid" : "bids"})` : t.navProfile,
					className: "flex items-center justify-between py-2 text-sm font-medium text-slate-800 hover:text-teal-700",
					children: [/* @__PURE__ */ jsxDEV("span", {
						className: "inline-flex items-center gap-2",
						children: [/* @__PURE__ */ jsxDEV(User, { className: "w-4 h-4 text-teal-700" }, void 0, false, {
							fileName: _jsxFileName$17,
							lineNumber: 417,
							columnNumber: 17
						}, this), /* @__PURE__ */ jsxDEV("span", { children: t.navProfile }, void 0, false, {
							fileName: _jsxFileName$17,
							lineNumber: 418,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$17,
						lineNumber: 416,
						columnNumber: 15
					}, this), newBidCount > 0 && /* @__PURE__ */ jsxDEV("span", {
						className: "inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1.5 rounded-full bg-amber-600 text-white text-[11px] font-bold font-mono-tabular leading-none",
						children: newBidCount > 99 ? "99+" : newBidCount
					}, void 0, false, {
						fileName: _jsxFileName$17,
						lineNumber: 421,
						columnNumber: 17
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$17,
					lineNumber: 403,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ jsxDEV("a", {
					href: "/about",
					onClick: (e) => {
						e.preventDefault();
						handleNav("/about");
					},
					className: "block py-2 text-sm font-medium text-slate-700 hover:text-teal-700",
					children: t.navAbout
				}, void 0, false, {
					fileName: _jsxFileName$17,
					lineNumber: 427,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("a", {
					href: "/founder",
					onClick: (e) => {
						e.preventDefault();
						handleNav("/founder");
					},
					className: "block py-2 text-sm font-medium text-slate-700 hover:text-teal-700",
					children: t.navFounder
				}, void 0, false, {
					fileName: _jsxFileName$17,
					lineNumber: 437,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("a", {
					href: "/contact",
					onClick: (e) => {
						e.preventDefault();
						handleNav("/contact");
					},
					className: "block py-2 text-sm font-medium text-slate-700 hover:text-teal-700",
					children: t.navContact
				}, void 0, false, {
					fileName: _jsxFileName$17,
					lineNumber: 447,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("a", {
					href: "/client-policy",
					onClick: (e) => {
						e.preventDefault();
						handleNav("/client-policy");
					},
					className: "block py-2 text-sm font-medium text-slate-700 hover:text-teal-700",
					children: t.navClientPolicy
				}, void 0, false, {
					fileName: _jsxFileName$17,
					lineNumber: 457,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("a", {
					href: "/worker-policy",
					onClick: (e) => {
						e.preventDefault();
						handleNav("/worker-policy");
					},
					className: "block py-2 text-sm font-medium text-slate-700 hover:text-teal-700",
					children: t.navWorkerPolicy
				}, void 0, false, {
					fileName: _jsxFileName$17,
					lineNumber: 467,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("a", {
					href: "/privacy",
					onClick: (e) => {
						e.preventDefault();
						handleNav("/privacy");
					},
					className: "block py-2 text-sm font-medium text-slate-700 hover:text-teal-700",
					children: t.navPrivacy
				}, void 0, false, {
					fileName: _jsxFileName$17,
					lineNumber: 477,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("a", {
					href: "/terms",
					onClick: (e) => {
						e.preventDefault();
						handleNav("/terms");
					},
					className: "block py-2 text-sm font-medium text-slate-700 hover:text-teal-700",
					children: t.navTerms
				}, void 0, false, {
					fileName: _jsxFileName$17,
					lineNumber: 487,
					columnNumber: 11
				}, this),
				isStaff && /* @__PURE__ */ jsxDEV("a", {
					href: "/admin",
					onClick: (e) => {
						e.preventDefault();
						handleNav("/admin");
					},
					className: "flex items-center gap-2 py-2 text-sm font-semibold text-teal-800 hover:text-teal-700",
					children: [/* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 text-teal-700" }, void 0, false, {
						fileName: _jsxFileName$17,
						lineNumber: 506,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("span", { children: t.navAdmin }, void 0, false, {
						fileName: _jsxFileName$17,
						lineNumber: 507,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$17,
					lineNumber: 498,
					columnNumber: 13
				}, this),
				!user && /* @__PURE__ */ jsxDEV("a", {
					href: "/signup",
					onClick: (e) => {
						e.preventDefault();
						handleNav("/signup");
					},
					className: "block py-2 text-sm font-medium text-slate-700 hover:text-teal-700",
					children: "Sign Up"
				}, void 0, false, {
					fileName: _jsxFileName$17,
					lineNumber: 511,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "pt-2 flex flex-col gap-2",
					children: [/* @__PURE__ */ jsxDEV(PWAInstallButton, {}, void 0, false, {
						fileName: _jsxFileName$17,
						lineNumber: 523,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: handlePrimaryAction,
						className: "w-full py-2.5 px-4 min-h-[44px] text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700",
						children: primaryLabel
					}, void 0, false, {
						fileName: _jsxFileName$17,
						lineNumber: 524,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$17,
					lineNumber: 522,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$17,
			lineNumber: 330,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$17,
		lineNumber: 101,
		columnNumber: 5
	}, this);
}
// src/components/OccasionBanner.tsx
var _jsxFileName$16 = "/app/applet/src/components/OccasionBanner.tsx";
function OccasionBanner() {
	const { language } = useLanguage();
	const { occasionTheme, themeDef, customNote } = useTheme();
	const [dismissedTheme, setDismissedTheme] = useState(null);
	if (occasionTheme === "simple" || dismissedTheme === occasionTheme) return null;
	const headline = language === "ur" ? themeDef.bannerHeadlineUr : themeDef.bannerHeadlineEn;
	const occasionLabel = language === "ur" ? themeDef.nameUr : themeDef.nameEn;
	return /* @__PURE__ */ jsxDEV("div", {
		"data-testid": "occasion-festival-banner",
		"data-occasion": occasionTheme,
		dir: language === "ur" ? "rtl" : "ltr",
		className: "kaam-festival-banner relative z-30 overflow-hidden border-b px-4 py-2 text-xs sm:text-sm",
		children: [/* @__PURE__ */ jsxDEV("div", {
			className: "max-w-7xl mx-auto flex items-center justify-between gap-3 relative z-10",
			children: [/* @__PURE__ */ jsxDEV("div", {
				className: "flex items-center gap-2.5 min-w-0",
				children: [/* @__PURE__ */ jsxDEV("span", {
					className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md font-bold shrink-0",
					style: { backgroundColor: "var(--kaam-banner-badge-bg)" },
					children: [/* @__PURE__ */ jsxDEV("span", {
						className: `inline-flex ${occasionTheme === "basant" ? "animate-kaam-kite-bob" : occasionTheme === "iqbal_day" ? "animate-kaam-twinkle" : occasionTheme === "eid" ? "animate-kaam-lantern-sway origin-top" : occasionTheme === "christmas" ? "animate-kaam-slow-orbit" : "animate-kaam-flag-wave"}`,
						children: /* @__PURE__ */ jsxDEV(OccasionMotifIcon, {
							motif: themeDef.motif,
							className: "w-4 h-4 shrink-0"
						}, void 0, false, {
							fileName: _jsxFileName$16,
							lineNumber: 46,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$16,
						lineNumber: 45,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("span", {
						className: language === "ur" ? "font-urdu" : "",
						children: occasionLabel
					}, void 0, false, {
						fileName: _jsxFileName$16,
						lineNumber: 48,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$16,
					lineNumber: 41,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("p", {
					className: `font-medium line-clamp-2 sm:line-clamp-1 leading-snug ${language === "ur" ? "font-urdu leading-[1.6]" : ""}`,
					children: customNote.trim() ? customNote : headline
				}, void 0, false, {
					fileName: _jsxFileName$16,
					lineNumber: 50,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$16,
				lineNumber: 40,
				columnNumber: 9
			}, this), /* @__PURE__ */ jsxDEV("button", {
				type: "button",
				onClick: () => setDismissedTheme(occasionTheme),
				"aria-label": "Hide occasion banner for this session",
				className: "p-1 rounded-md opacity-80 hover:opacity-100 transition-opacity shrink-0",
				children: /* @__PURE__ */ jsxDEV(X, { className: "w-4 h-4" }, void 0, false, {
					fileName: _jsxFileName$16,
					lineNumber: 65,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$16,
				lineNumber: 59,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$16,
			lineNumber: 39,
			columnNumber: 7
		}, this), /* @__PURE__ */ jsxDEV("div", {
			"aria-hidden": "true",
			className: "pointer-events-none absolute inset-x-0 bottom-0 h-[3px] opacity-80",
			style: { backgroundImage: occasionTheme === "basant" ? "repeating-linear-gradient(90deg, #facc15 0 18px, #be185d 18px 36px, #059669 36px 54px, #0284c7 54px 72px)" : occasionTheme === "christmas" ? "repeating-linear-gradient(90deg, #dc2626 0 18px, #166534 18px 36px, #facc15 36px 54px)" : occasionTheme === "independence_day" || occasionTheme === "quaid_day" ? "repeating-linear-gradient(90deg, #ffffff 0 16px, #15803d 16px 36px)" : "repeating-linear-gradient(90deg, #d97706 0 22px, #fef3c7 22px 40px)" }
		}, void 0, false, {
			fileName: _jsxFileName$16,
			lineNumber: 70,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$16,
		lineNumber: 33,
		columnNumber: 5
	}, this);
}
// src/components/OccasionStageLayer.tsx
var _jsxFileName$15 = "/app/applet/src/components/OccasionStageLayer.tsx";
var BASANT_KITES = [
	{
		id: "kite-1",
		left: "1.2%",
		top: "16%",
		size: 50,
		bodyColor: "#be185d",
		accentColor: "#facc15",
		animClass: "animate-kaam-kite-glide",
		delay: "0s",
		duration: "11s"
	},
	{
		id: "kite-2",
		left: "93%",
		top: "15%",
		size: 56,
		bodyColor: "#f59e0b",
		accentColor: "#be185d",
		animClass: "animate-kaam-kite-glide-alt",
		delay: "-3s",
		duration: "13s"
	},
	{
		id: "kite-3",
		left: "1.8%",
		top: "54%",
		size: 42,
		bodyColor: "#059669",
		accentColor: "#fde047",
		animClass: "animate-kaam-kite-bob",
		delay: "-1.5s",
		duration: "8.5s",
		hideOnMobile: true
	},
	{
		id: "kite-4",
		left: "93.5%",
		top: "48%",
		size: 46,
		bodyColor: "#0284c7",
		accentColor: "#fbbf24",
		animClass: "animate-kaam-kite-glide",
		delay: "-5s",
		duration: "12s"
	},
	{
		id: "kite-5",
		left: "91%",
		top: "76%",
		size: 44,
		bodyColor: "#ea580c",
		accentColor: "#fef08a",
		animClass: "animate-kaam-kite-bob",
		delay: "-2.2s",
		duration: "9s",
		hideOnMobile: true
	},
	{
		id: "kite-6",
		left: "1.5%",
		top: "80%",
		size: 44,
		bodyColor: "#9333ea",
		accentColor: "#fde047",
		animClass: "animate-kaam-kite-glide-alt",
		delay: "-4s",
		duration: "10.5s"
	}
];
var CHRISTMAS_SNOW = [
	{
		id: "snow-1",
		left: "4%",
		size: 16,
		duration: "11s",
		delay: "0s",
		opacity: .72
	},
	{
		id: "snow-2",
		left: "12%",
		size: 11,
		duration: "14s",
		delay: "-4s",
		opacity: .55
	},
	{
		id: "snow-3",
		left: "21%",
		size: 18,
		duration: "10s",
		delay: "-2s",
		opacity: .68,
		hideOnMobile: true
	},
	{
		id: "snow-4",
		left: "31%",
		size: 12,
		duration: "15s",
		delay: "-7s",
		opacity: .52
	},
	{
		id: "snow-5",
		left: "44%",
		size: 14,
		duration: "12.5s",
		delay: "-3.5s",
		opacity: .45,
		hideOnMobile: true
	},
	{
		id: "snow-6",
		left: "58%",
		size: 13,
		duration: "13.5s",
		delay: "-6s",
		opacity: .48,
		hideOnMobile: true
	},
	{
		id: "snow-7",
		left: "70%",
		size: 17,
		duration: "10.5s",
		delay: "-1s",
		opacity: .65
	},
	{
		id: "snow-8",
		left: "80%",
		size: 12,
		duration: "14.5s",
		delay: "-8s",
		opacity: .58
	},
	{
		id: "snow-9",
		left: "89%",
		size: 19,
		duration: "11.5s",
		delay: "-5s",
		opacity: .75
	},
	{
		id: "snow-10",
		left: "95%",
		size: 13,
		duration: "13s",
		delay: "-2.5s",
		opacity: .62
	}
];
var AZADI_FLOATS = [
	{
		id: "az-1",
		left: "1.8%",
		top: "22%",
		size: 28,
		delay: "0s",
		duration: "9s"
	},
	{
		id: "az-2",
		left: "94%",
		top: "24%",
		size: 32,
		delay: "-2.5s",
		duration: "10s"
	},
	{
		id: "az-3",
		left: "2%",
		top: "68%",
		size: 24,
		delay: "-4s",
		duration: "11s"
	},
	{
		id: "az-4",
		left: "94%",
		top: "72%",
		size: 26,
		delay: "-1.2s",
		duration: "8.5s"
	}
];
var EID_LANTERNS = [
	{
		id: "lan-1",
		left: "1.2%",
		height: 78,
		delay: "0s",
		duration: "4.6s",
		color: "#046c4e"
	},
	{
		id: "lan-2",
		left: "4.4%",
		height: 56,
		delay: "-1.8s",
		duration: "5.2s",
		color: "#b45309",
		hideOnMobile: true
	},
	{
		id: "lan-3",
		left: "92.2%",
		height: 58,
		delay: "-1.1s",
		duration: "4.8s",
		color: "#b45309",
		hideOnMobile: true
	},
	{
		id: "lan-4",
		left: "95.5%",
		height: 82,
		delay: "-2.4s",
		duration: "5.4s",
		color: "#046c4e"
	}
];
var EID_STARS = [
	{
		id: "star-1",
		left: "2.4%",
		top: "42%",
		size: 18,
		delay: "0s"
	},
	{
		id: "star-2",
		left: "94.5%",
		top: "38%",
		size: 20,
		delay: "-1.3s"
	},
	{
		id: "star-3",
		left: "2%",
		top: "72%",
		size: 16,
		delay: "-2.1s"
	},
	{
		id: "star-4",
		left: "94%",
		top: "74%",
		size: 18,
		delay: "-0.7s"
	}
];
function PatangKiteSvg({ size, bodyColor, accentColor }) {
	return /* @__PURE__ */ jsxDEV("svg", {
		width: size,
		height: size * 1.45,
		viewBox: "0 0 64 92",
		fill: "none",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ jsxDEV("path", {
				d: "M32 48 C27 64, 41 74, 30 91",
				stroke: "rgba(15, 23, 42, 0.25)",
				strokeWidth: "1.2",
				strokeDasharray: "3 2",
				strokeLinecap: "round"
			}, void 0, false, {
				fileName: _jsxFileName$15,
				lineNumber: 152,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("path", {
				d: "M32 48 L25 60 L39 60 Z",
				fill: accentColor,
				stroke: "#ffffff",
				strokeWidth: "1.1"
			}, void 0, false, {
				fileName: _jsxFileName$15,
				lineNumber: 160,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("path", {
				d: "M32 4 L58 26 L32 48 L6 26 Z",
				fill: bodyColor,
				stroke: "#ffffff",
				strokeWidth: "1.8"
			}, void 0, false, {
				fileName: _jsxFileName$15,
				lineNumber: 162,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("path", {
				d: "M32 13 L45 26 L32 39 L19 26 Z",
				fill: accentColor,
				opacity: "0.88"
			}, void 0, false, {
				fileName: _jsxFileName$15,
				lineNumber: 164,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("path", {
				d: "M32 4 V48",
				stroke: "#ffffff",
				strokeWidth: "1.3",
				opacity: "0.9"
			}, void 0, false, {
				fileName: _jsxFileName$15,
				lineNumber: 166,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("path", {
				d: "M6 26 Q32 18 58 26",
				stroke: "#ffffff",
				strokeWidth: "1.3",
				fill: "none",
				opacity: "0.9"
			}, void 0, false, {
				fileName: _jsxFileName$15,
				lineNumber: 167,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$15,
		lineNumber: 144,
		columnNumber: 5
	}, this);
}
function SnowCrystalSvg({ size }) {
	return /* @__PURE__ */ jsxDEV("svg", {
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ jsxDEV("path", {
			d: "M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07",
			stroke: "#b91c1c",
			strokeOpacity: "0.45",
			strokeWidth: "1.7",
			strokeLinecap: "round"
		}, void 0, false, {
			fileName: _jsxFileName$15,
			lineNumber: 175,
			columnNumber: 7
		}, this), /* @__PURE__ */ jsxDEV("circle", {
			cx: "12",
			cy: "12",
			r: "2.2",
			fill: "#166534",
			fillOpacity: "0.55"
		}, void 0, false, {
			fileName: _jsxFileName$15,
			lineNumber: 182,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$15,
		lineNumber: 174,
		columnNumber: 5
	}, this);
}
function FanoosLanternSvg({ color, height }) {
	return /* @__PURE__ */ jsxDEV("svg", {
		width: Math.round(height * .56),
		height,
		viewBox: "0 0 56 100",
		fill: "none",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ jsxDEV("line", {
				x1: "28",
				y1: "0",
				x2: "28",
				y2: "22",
				stroke: "#92400e",
				strokeWidth: "1.6"
			}, void 0, false, {
				fileName: _jsxFileName$15,
				lineNumber: 196,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("circle", {
				cx: "28",
				cy: "24",
				r: "3",
				stroke: color,
				strokeWidth: "1.6",
				fill: "#fef3c7"
			}, void 0, false, {
				fileName: _jsxFileName$15,
				lineNumber: 197,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("path", {
				d: "M18 30 L38 30 L44 42 L38 74 L18 74 L12 42 Z",
				fill: color,
				stroke: "#d97706",
				strokeWidth: "1.6"
			}, void 0, false, {
				fileName: _jsxFileName$15,
				lineNumber: 198,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("path", {
				d: "M21 42 L35 42 L33 66 L23 66 Z",
				fill: "#fef08a",
				className: "animate-kaam-twinkle"
			}, void 0, false, {
				fileName: _jsxFileName$15,
				lineNumber: 199,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("path", {
				d: "M20 74 L36 74 L32 82 L24 82 Z",
				fill: "#b45309"
			}, void 0, false, {
				fileName: _jsxFileName$15,
				lineNumber: 200,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("circle", {
				cx: "28",
				cy: "87",
				r: "2.4",
				fill: "#d97706"
			}, void 0, false, {
				fileName: _jsxFileName$15,
				lineNumber: 201,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$15,
		lineNumber: 189,
		columnNumber: 5
	}, this);
}
function CrescentStarWatermarkSvg({ color, size = 56 }) {
	return /* @__PURE__ */ jsxDEV("svg", {
		width: size,
		height: size,
		viewBox: "0 0 64 64",
		fill: "none",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ jsxDEV("path", {
			d: "M40 12 A21 21 0 1 0 51 43 A17 17 0 1 1 40 12 Z",
			fill: color
		}, void 0, false, {
			fileName: _jsxFileName$15,
			lineNumber: 215,
			columnNumber: 7
		}, this), /* @__PURE__ */ jsxDEV("path", {
			d: "M45 19 L47.2 23.6 L52.2 24.3 L48.6 27.8 L49.5 32.8 L45 30.4 L40.5 32.8 L41.4 27.8 L37.8 24.3 L42.8 23.6 Z",
			fill: color
		}, void 0, false, {
			fileName: _jsxFileName$15,
			lineNumber: 219,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$15,
		lineNumber: 214,
		columnNumber: 5
	}, this);
}
function ShaheenFalconSvg({ size = 84, color = "#b45309" }) {
	return /* @__PURE__ */ jsxDEV("svg", {
		width: size,
		height: Math.round(size * .62),
		viewBox: "0 0 120 74",
		fill: "none",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ jsxDEV("path", {
			d: "M10 42 C28 18, 46 10, 62 24 C74 8, 94 6, 112 18 C98 26, 86 30, 74 42 L86 58 L66 50 L54 64 L50 48 C36 44, 24 44, 10 42 Z",
			fill: color,
			fillOpacity: "0.82",
			stroke: "#064e3b",
			strokeWidth: "1.5",
			strokeLinejoin: "round"
		}, void 0, false, {
			fileName: _jsxFileName$15,
			lineNumber: 236,
			columnNumber: 7
		}, this), /* @__PURE__ */ jsxDEV("circle", {
			cx: "62",
			cy: "14",
			r: "3.5",
			fill: "#d97706"
		}, void 0, false, {
			fileName: _jsxFileName$15,
			lineNumber: 244,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$15,
		lineNumber: 229,
		columnNumber: 5
	}, this);
}
/**
* Full-viewport ambient atmospheric layer reacting to active `data-occasion-theme`.
* Strictly pointer-events-none and compositor-only animations; renders null in `simple` look.
*/
function OccasionStageLayer() {
	const { occasionTheme } = useTheme();
	const [domTheme, setDomTheme] = useState(occasionTheme);
	useEffect(() => {
		setDomTheme(occasionTheme);
	}, [occasionTheme]);
	useEffect(() => {
		if (typeof document === "undefined") return;
		const root = document.documentElement;
		const syncFromAttr = () => {
			const attr = root.getAttribute("data-occasion-theme");
			setDomTheme(attr ? normalizeOccasionThemeId(attr) : "simple");
		};
		syncFromAttr();
		const observer = new MutationObserver((mutations) => {
			for (const m of mutations) if (m.type === "attributes" && m.attributeName === "data-occasion-theme") syncFromAttr();
		});
		observer.observe(root, {
			attributes: true,
			attributeFilter: ["data-occasion-theme"]
		});
		return () => observer.disconnect();
	}, []);
	if (domTheme === "simple") return null;
	return /* @__PURE__ */ jsxDEV("div", {
		"data-testid": "occasion-stage-layer",
		"data-occasion": domTheme,
		"aria-hidden": "true",
		className: "fixed inset-0 pointer-events-none overflow-hidden z-30 select-none kaam-stage-crossfade",
		children: [
			domTheme === "basant" && /* @__PURE__ */ jsxDEV(Fragment, { children: BASANT_KITES.map((kite) => /* @__PURE__ */ jsxDEV("div", {
				className: `absolute ${kite.animClass} ${kite.hideOnMobile ? "hidden md:block" : "opacity-80 sm:opacity-90"}`,
				style: {
					left: kite.left,
					top: kite.top,
					animationDelay: kite.delay,
					animationDuration: kite.duration
				},
				children: /* @__PURE__ */ jsxDEV(PatangKiteSvg, {
					size: kite.size,
					bodyColor: kite.bodyColor,
					accentColor: kite.accentColor
				}, void 0, false, {
					fileName: _jsxFileName$15,
					lineNumber: 305,
					columnNumber: 15
				}, this)
			}, kite.id, false, {
				fileName: _jsxFileName$15,
				lineNumber: 293,
				columnNumber: 13
			}, this)) }, void 0, false, {
				fileName: _jsxFileName$15,
				lineNumber: 291,
				columnNumber: 9
			}, this),
			domTheme === "christmas" && /* @__PURE__ */ jsxDEV(Fragment, { children: [CHRISTMAS_SNOW.map((flake) => /* @__PURE__ */ jsxDEV("div", {
				className: `absolute -top-10 animate-kaam-snow-fall ${flake.hideOnMobile ? "hidden md:block" : ""}`,
				style: {
					left: flake.left,
					opacity: flake.opacity,
					animationDelay: flake.delay,
					animationDuration: flake.duration
				},
				children: /* @__PURE__ */ jsxDEV(SnowCrystalSvg, { size: flake.size }, void 0, false, {
					fileName: _jsxFileName$15,
					lineNumber: 330,
					columnNumber: 15
				}, this)
			}, flake.id, false, {
				fileName: _jsxFileName$15,
				lineNumber: 318,
				columnNumber: 13
			}, this)), /* @__PURE__ */ jsxDEV("div", {
				className: "hidden lg:block absolute bottom-24 right-5 opacity-45",
				children: /* @__PURE__ */ jsxDEV("svg", {
					width: "88",
					height: "88",
					viewBox: "0 0 88 88",
					fill: "none",
					children: [
						/* @__PURE__ */ jsxDEV("path", {
							d: "M44 10 C32 22, 22 36, 16 58 L72 58 C66 36, 56 22, 44 10 Z",
							fill: "#166534"
						}, void 0, false, {
							fileName: _jsxFileName$15,
							lineNumber: 336,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ jsxDEV("path", {
							d: "M44 22 C36 32, 28 42, 22 58 L66 58 C60 42, 52 32, 44 22 Z",
							fill: "#15803d"
						}, void 0, false, {
							fileName: _jsxFileName$15,
							lineNumber: 340,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ jsxDEV("rect", {
							x: "39",
							y: "58",
							width: "10",
							height: "14",
							rx: "2",
							fill: "#7f1d1d"
						}, void 0, false, {
							fileName: _jsxFileName$15,
							lineNumber: 341,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ jsxDEV("circle", {
							cx: "44",
							cy: "10",
							r: "4",
							fill: "#facc15",
							className: "animate-kaam-twinkle"
						}, void 0, false, {
							fileName: _jsxFileName$15,
							lineNumber: 342,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ jsxDEV("circle", {
							cx: "38",
							cy: "38",
							r: "2.6",
							fill: "#dc2626"
						}, void 0, false, {
							fileName: _jsxFileName$15,
							lineNumber: 343,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ jsxDEV("circle", {
							cx: "50",
							cy: "46",
							r: "2.6",
							fill: "#facc15"
						}, void 0, false, {
							fileName: _jsxFileName$15,
							lineNumber: 344,
							columnNumber: 15
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$15,
					lineNumber: 335,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$15,
				lineNumber: 334,
				columnNumber: 11
			}, this)] }, void 0, true, {
				fileName: _jsxFileName$15,
				lineNumber: 316,
				columnNumber: 9
			}, this),
			domTheme === "independence_day" && /* @__PURE__ */ jsxDEV(Fragment, { children: [AZADI_FLOATS.map((item) => /* @__PURE__ */ jsxDEV("div", {
				className: "absolute animate-kaam-azadi-rise opacity-30 sm:opacity-40",
				style: {
					left: item.left,
					top: item.top,
					animationDelay: item.delay,
					animationDuration: item.duration
				},
				children: /* @__PURE__ */ jsxDEV(CrescentStarWatermarkSvg, {
					color: "#01411c",
					size: item.size
				}, void 0, false, {
					fileName: _jsxFileName$15,
					lineNumber: 363,
					columnNumber: 15
				}, this)
			}, item.id, false, {
				fileName: _jsxFileName$15,
				lineNumber: 353,
				columnNumber: 13
			}, this)), /* @__PURE__ */ jsxDEV("div", {
				className: "hidden lg:block absolute bottom-24 right-5 opacity-30",
				children: /* @__PURE__ */ jsxDEV("svg", {
					width: "96",
					height: "128",
					viewBox: "0 0 96 128",
					fill: "none",
					children: [
						/* @__PURE__ */ jsxDEV("path", {
							d: "M48 8 L54 78 L42 78 Z",
							fill: "#01411c"
						}, void 0, false, {
							fileName: _jsxFileName$15,
							lineNumber: 369,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ jsxDEV("ellipse", {
							cx: "48",
							cy: "36",
							rx: "11",
							ry: "3.5",
							fill: "#15803d"
						}, void 0, false, {
							fileName: _jsxFileName$15,
							lineNumber: 370,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ jsxDEV("ellipse", {
							cx: "48",
							cy: "54",
							rx: "14",
							ry: "4",
							fill: "#15803d"
						}, void 0, false, {
							fileName: _jsxFileName$15,
							lineNumber: 371,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ jsxDEV("path", {
							d: "M24 114 C32 92, 40 80, 48 76 C56 80, 64 92, 72 114 Z",
							fill: "#01411c"
						}, void 0, false, {
							fileName: _jsxFileName$15,
							lineNumber: 372,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ jsxDEV("rect", {
							x: "16",
							y: "114",
							width: "64",
							height: "8",
							rx: "3",
							fill: "#01411c"
						}, void 0, false, {
							fileName: _jsxFileName$15,
							lineNumber: 373,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ jsxDEV("circle", {
							cx: "72",
							cy: "22",
							r: "10",
							fill: "#15803d",
							fillOpacity: "0.22"
						}, void 0, false, {
							fileName: _jsxFileName$15,
							lineNumber: 374,
							columnNumber: 15
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$15,
					lineNumber: 368,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$15,
				lineNumber: 367,
				columnNumber: 11
			}, this)] }, void 0, true, {
				fileName: _jsxFileName$15,
				lineNumber: 351,
				columnNumber: 9
			}, this),
			domTheme === "quaid_day" && /* @__PURE__ */ jsxDEV(Fragment, { children: [
				/* @__PURE__ */ jsxDEV("div", {
					className: "hidden md:block absolute top-32 right-6 opacity-25 animate-kaam-kite-bob",
					children: /* @__PURE__ */ jsxDEV(CrescentStarWatermarkSvg, {
						color: "#01411c",
						size: 72
					}, void 0, false, {
						fileName: _jsxFileName$15,
						lineNumber: 383,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$15,
					lineNumber: 382,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "hidden lg:block absolute bottom-6 left-6 opacity-20 animate-kaam-slow-orbit",
					children: /* @__PURE__ */ jsxDEV("svg", {
						width: "84",
						height: "84",
						viewBox: "0 0 84 84",
						fill: "none",
						children: /* @__PURE__ */ jsxDEV("polygon", {
							points: "42,4 51,29 78,29 56,45 64,71 42,56 20,71 28,45 6,29 33,29",
							stroke: "#a16207",
							strokeWidth: "1.8",
							fill: "#01411c",
							fillOpacity: "0.2"
						}, void 0, false, {
							fileName: _jsxFileName$15,
							lineNumber: 387,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$15,
						lineNumber: 386,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$15,
					lineNumber: 385,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "hidden lg:block absolute bottom-24 right-6 opacity-35",
					children: /* @__PURE__ */ jsxDEV("svg", {
						width: "110",
						height: "44",
						viewBox: "0 0 110 44",
						fill: "none",
						children: [
							/* @__PURE__ */ jsxDEV("rect", {
								x: "2",
								y: "6",
								width: "24",
								height: "32",
								rx: "2",
								fill: "#ffffff",
								stroke: "#01411c",
								strokeWidth: "1.5"
							}, void 0, false, {
								fileName: _jsxFileName$15,
								lineNumber: 398,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("rect", {
								x: "26",
								y: "6",
								width: "80",
								height: "32",
								rx: "2",
								fill: "#01411c"
							}, void 0, false, {
								fileName: _jsxFileName$15,
								lineNumber: 399,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("path", {
								d: "M68 13 A10 10 0 1 0 74 29 A8 8 0 1 1 68 13 Z",
								fill: "#ffffff"
							}, void 0, false, {
								fileName: _jsxFileName$15,
								lineNumber: 400,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("circle", {
								cx: "74",
								cy: "19",
								r: "2.2",
								fill: "#ffffff"
							}, void 0, false, {
								fileName: _jsxFileName$15,
								lineNumber: 401,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$15,
						lineNumber: 397,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$15,
					lineNumber: 396,
					columnNumber: 11
				}, this)
			] }, void 0, true, {
				fileName: _jsxFileName$15,
				lineNumber: 381,
				columnNumber: 9
			}, this),
			domTheme === "iqbal_day" && /* @__PURE__ */ jsxDEV(Fragment, { children: [
				/* @__PURE__ */ jsxDEV("div", {
					className: "hidden sm:block absolute top-28 right-8 opacity-55 animate-kaam-shaheen-soar",
					children: /* @__PURE__ */ jsxDEV(ShaheenFalconSvg, {
						size: 92,
						color: "#b45309"
					}, void 0, false, {
						fileName: _jsxFileName$15,
						lineNumber: 412,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$15,
					lineNumber: 409,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "hidden lg:block absolute bottom-10 left-8 opacity-25 animate-kaam-slow-orbit",
					children: /* @__PURE__ */ jsxDEV("svg", {
						width: "92",
						height: "92",
						viewBox: "0 0 92 92",
						fill: "none",
						children: [
							/* @__PURE__ */ jsxDEV("rect", {
								x: "19",
								y: "19",
								width: "54",
								height: "54",
								stroke: "#b45309",
								strokeWidth: "1.5",
								fill: "none"
							}, void 0, false, {
								fileName: _jsxFileName$15,
								lineNumber: 418,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("rect", {
								x: "19",
								y: "19",
								width: "54",
								height: "54",
								transform: "rotate(45 46 46)",
								stroke: "#064e3b",
								strokeWidth: "1.5",
								fill: "none"
							}, void 0, false, {
								fileName: _jsxFileName$15,
								lineNumber: 419,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("circle", {
								cx: "46",
								cy: "46",
								r: "10",
								stroke: "#b45309",
								strokeWidth: "1.5",
								fill: "#fef3c7"
							}, void 0, false, {
								fileName: _jsxFileName$15,
								lineNumber: 429,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$15,
						lineNumber: 417,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$15,
					lineNumber: 414,
					columnNumber: 11
				}, this),
				AZADI_FLOATS.slice(0, 3).map((spark) => /* @__PURE__ */ jsxDEV("div", {
					className: "absolute animate-kaam-twinkle opacity-50",
					style: {
						left: spark.left,
						top: spark.top,
						animationDelay: spark.delay
					},
					children: /* @__PURE__ */ jsxDEV("svg", {
						width: "16",
						height: "16",
						viewBox: "0 0 16 16",
						fill: "none",
						children: /* @__PURE__ */ jsxDEV("path", {
							d: "M8 0 L9.8 6.2 L16 8 L9.8 9.8 L8 16 L6.2 9.8 L0 8 L6.2 6.2 Z",
							fill: "#d97706"
						}, void 0, false, {
							fileName: _jsxFileName$15,
							lineNumber: 443,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$15,
						lineNumber: 442,
						columnNumber: 15
					}, this)
				}, spark.id, false, {
					fileName: _jsxFileName$15,
					lineNumber: 433,
					columnNumber: 13
				}, this))
			] }, void 0, true, {
				fileName: _jsxFileName$15,
				lineNumber: 408,
				columnNumber: 9
			}, this),
			domTheme === "eid" && /* @__PURE__ */ jsxDEV(Fragment, { children: [EID_LANTERNS.map((lan) => /* @__PURE__ */ jsxDEV("div", {
				className: `hidden sm:block absolute top-[106px] animate-kaam-lantern-sway origin-top ${lan.hideOnMobile ? "hidden lg:block" : "opacity-85"}`,
				style: {
					left: lan.left,
					animationDelay: lan.delay,
					animationDuration: lan.duration
				},
				children: /* @__PURE__ */ jsxDEV(FanoosLanternSvg, {
					color: lan.color,
					height: lan.height
				}, void 0, false, {
					fileName: _jsxFileName$15,
					lineNumber: 464,
					columnNumber: 15
				}, this)
			}, lan.id, false, {
				fileName: _jsxFileName$15,
				lineNumber: 453,
				columnNumber: 13
			}, this)), EID_STARS.map((star) => /* @__PURE__ */ jsxDEV("div", {
				className: "hidden sm:block absolute animate-kaam-twinkle opacity-65",
				style: {
					left: star.left,
					top: star.top,
					animationDelay: star.delay
				},
				children: /* @__PURE__ */ jsxDEV("svg", {
					width: star.size,
					height: star.size,
					viewBox: "0 0 24 24",
					fill: "none",
					children: /* @__PURE__ */ jsxDEV("path", {
						d: "M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z",
						fill: "#d97706"
					}, void 0, false, {
						fileName: _jsxFileName$15,
						lineNumber: 478,
						columnNumber: 17
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$15,
					lineNumber: 477,
					columnNumber: 15
				}, this)
			}, star.id, false, {
				fileName: _jsxFileName$15,
				lineNumber: 468,
				columnNumber: 13
			}, this))] }, void 0, true, {
				fileName: _jsxFileName$15,
				lineNumber: 451,
				columnNumber: 9
			}, this)
		]
	}, domTheme, true, {
		fileName: _jsxFileName$15,
		lineNumber: 283,
		columnNumber: 5
	}, this);
}
/**
* Compact, self-contained animated festival visual scene rendered inside the Admin
* Console header and Hero showcase when a festival theme is active.
*/
function OccasionHeaderArtwork({ themeId, className = "" }) {
	const { occasionTheme } = useTheme();
	const active = themeId ?? occasionTheme;
	if (active === "simple") return null;
	return /* @__PURE__ */ jsxDEV("div", {
		"data-testid": "occasion-header-artwork",
		"data-occasion": active,
		"aria-hidden": "true",
		className: `relative overflow-hidden rounded-xl border border-slate-200/80 bg-white/75 px-3 py-2 flex items-center gap-2.5 shrink-0 ${className}`,
		children: [
			active === "basant" && /* @__PURE__ */ jsxDEV("div", {
				className: "flex items-center gap-2",
				children: [
					/* @__PURE__ */ jsxDEV("div", {
						className: "animate-kaam-kite-bob",
						children: /* @__PURE__ */ jsxDEV(PatangKiteSvg, {
							size: 28,
							bodyColor: "#be185d",
							accentColor: "#facc15"
						}, void 0, false, {
							fileName: _jsxFileName$15,
							lineNumber: 517,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$15,
						lineNumber: 516,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "animate-kaam-kite-bob",
						style: { animationDelay: "-1.8s" },
						children: /* @__PURE__ */ jsxDEV(PatangKiteSvg, {
							size: 24,
							bodyColor: "#f59e0b",
							accentColor: "#be185d"
						}, void 0, false, {
							fileName: _jsxFileName$15,
							lineNumber: 520,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$15,
						lineNumber: 519,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "animate-kaam-kite-bob",
						style: { animationDelay: "-0.9s" },
						children: /* @__PURE__ */ jsxDEV(PatangKiteSvg, {
							size: 22,
							bodyColor: "#059669",
							accentColor: "#fde047"
						}, void 0, false, {
							fileName: _jsxFileName$15,
							lineNumber: 523,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$15,
						lineNumber: 522,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$15,
				lineNumber: 515,
				columnNumber: 9
			}, this),
			active === "christmas" && /* @__PURE__ */ jsxDEV("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ jsxDEV("svg", {
					width: "36",
					height: "36",
					viewBox: "0 0 36 36",
					fill: "none",
					children: [
						/* @__PURE__ */ jsxDEV("path", {
							d: "M18 4 L30 27 H6 Z",
							fill: "#166534"
						}, void 0, false, {
							fileName: _jsxFileName$15,
							lineNumber: 531,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("rect", {
							x: "15.5",
							y: "27",
							width: "5",
							height: "5",
							fill: "#7f1d1d"
						}, void 0, false, {
							fileName: _jsxFileName$15,
							lineNumber: 532,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("circle", {
							cx: "18",
							cy: "4",
							r: "2.2",
							fill: "#facc15",
							className: "animate-kaam-twinkle"
						}, void 0, false, {
							fileName: _jsxFileName$15,
							lineNumber: 533,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("circle", {
							cx: "14",
							cy: "19",
							r: "1.8",
							fill: "#dc2626",
							className: "animate-kaam-twinkle"
						}, void 0, false, {
							fileName: _jsxFileName$15,
							lineNumber: 534,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("circle", {
							cx: "22",
							cy: "22",
							r: "1.8",
							fill: "#facc15",
							className: "animate-kaam-twinkle"
						}, void 0, false, {
							fileName: _jsxFileName$15,
							lineNumber: 535,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$15,
					lineNumber: 530,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "animate-kaam-slow-orbit",
					children: /* @__PURE__ */ jsxDEV(SnowCrystalSvg, { size: 22 }, void 0, false, {
						fileName: _jsxFileName$15,
						lineNumber: 538,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$15,
					lineNumber: 537,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$15,
				lineNumber: 529,
				columnNumber: 9
			}, this),
			active === "iqbal_day" && /* @__PURE__ */ jsxDEV("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "animate-kaam-kite-bob",
					children: /* @__PURE__ */ jsxDEV(ShaheenFalconSvg, {
						size: 50,
						color: "#b45309"
					}, void 0, false, {
						fileName: _jsxFileName$15,
						lineNumber: 546,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$15,
					lineNumber: 545,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "animate-kaam-slow-orbit",
					children: /* @__PURE__ */ jsxDEV("svg", {
						width: "24",
						height: "24",
						viewBox: "0 0 24 24",
						fill: "none",
						children: [/* @__PURE__ */ jsxDEV("rect", {
							x: "4",
							y: "4",
							width: "16",
							height: "16",
							stroke: "#064e3b",
							strokeWidth: "1.5"
						}, void 0, false, {
							fileName: _jsxFileName$15,
							lineNumber: 550,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("rect", {
							x: "4",
							y: "4",
							width: "16",
							height: "16",
							transform: "rotate(45 12 12)",
							stroke: "#b45309",
							strokeWidth: "1.5"
						}, void 0, false, {
							fileName: _jsxFileName$15,
							lineNumber: 551,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$15,
						lineNumber: 549,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$15,
					lineNumber: 548,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$15,
				lineNumber: 544,
				columnNumber: 9
			}, this),
			(active === "quaid_day" || active === "independence_day") && /* @__PURE__ */ jsxDEV("div", {
				className: "flex items-center gap-2.5",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "animate-kaam-flag-wave",
					children: /* @__PURE__ */ jsxDEV("svg", {
						width: "46",
						height: "30",
						viewBox: "0 0 46 30",
						fill: "none",
						children: [
							/* @__PURE__ */ jsxDEV("rect", {
								x: "1",
								y: "2",
								width: "11",
								height: "26",
								fill: "#ffffff",
								stroke: "#01411c",
								strokeWidth: "1.2"
							}, void 0, false, {
								fileName: _jsxFileName$15,
								lineNumber: 561,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("rect", {
								x: "12",
								y: "2",
								width: "33",
								height: "26",
								fill: "#01411c"
							}, void 0, false, {
								fileName: _jsxFileName$15,
								lineNumber: 562,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("path", {
								d: "M29 7.5 A7 7 0 1 0 33 19.5 A5.5 5.5 0 1 1 29 7.5 Z",
								fill: "#ffffff"
							}, void 0, false, {
								fileName: _jsxFileName$15,
								lineNumber: 563,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("circle", {
								cx: "33",
								cy: "12",
								r: "1.8",
								fill: "#ffffff"
							}, void 0, false, {
								fileName: _jsxFileName$15,
								lineNumber: 564,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$15,
						lineNumber: 560,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$15,
					lineNumber: 559,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "animate-kaam-twinkle",
					children: /* @__PURE__ */ jsxDEV(CrescentStarWatermarkSvg, {
						color: "#01411c",
						size: 26
					}, void 0, false, {
						fileName: _jsxFileName$15,
						lineNumber: 568,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$15,
					lineNumber: 567,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$15,
				lineNumber: 558,
				columnNumber: 9
			}, this),
			active === "eid" && /* @__PURE__ */ jsxDEV("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "animate-kaam-lantern-sway origin-top",
					children: /* @__PURE__ */ jsxDEV(FanoosLanternSvg, {
						color: "#046c4e",
						height: 38
					}, void 0, false, {
						fileName: _jsxFileName$15,
						lineNumber: 576,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$15,
					lineNumber: 575,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "animate-kaam-twinkle",
					children: /* @__PURE__ */ jsxDEV(CrescentStarWatermarkSvg, {
						color: "#b45309",
						size: 26
					}, void 0, false, {
						fileName: _jsxFileName$15,
						lineNumber: 579,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$15,
					lineNumber: 578,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$15,
				lineNumber: 574,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$15,
		lineNumber: 508,
		columnNumber: 5
	}, this);
}
// src/hooks/useOnlineStatus.ts
function useOnlineStatus() {
	const [isOnline, setIsOnline] = useState(true);
	useEffect(() => {
		setIsOnline(navigator.onLine);
		const handleOnline = () => setIsOnline(true);
		const handleOffline = () => setIsOnline(false);
		window.addEventListener("online", handleOnline);
		window.addEventListener("offline", handleOffline);
		return () => {
			window.removeEventListener("online", handleOnline);
			window.removeEventListener("offline", handleOffline);
		};
	}, []);
	return isOnline;
}
// src/components/OfflineIndicator.tsx
var _jsxFileName$14 = "/app/applet/src/components/OfflineIndicator.tsx";
function OfflineIndicator() {
	if (useOnlineStatus()) return null;
	return /* @__PURE__ */ jsxDEV("div", {
		role: "status",
		"aria-live": "polite",
		"data-testid": "offline-indicator",
		className: "fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg border border-amber-500",
		children: [/* @__PURE__ */ jsxDEV(WifiOff, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
			fileName: _jsxFileName$14,
			lineNumber: 16,
			columnNumber: 7
		}, this), /* @__PURE__ */ jsxDEV("span", { children: "Offline Mode — Cached Kaam views stay available; new posts sync when reconnected." }, void 0, false, {
			fileName: _jsxFileName$14,
			lineNumber: 17,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$14,
		lineNumber: 10,
		columnNumber: 5
	}, this);
}
// src/components/ScrollToTopButton.tsx
var _jsxFileName$13 = "/app/applet/src/components/ScrollToTopButton.tsx";
function ScrollToTopButton() {
	const [visible, setVisible] = useState(false);
	useEffect(() => {
		if (typeof window === "undefined") return;
		const onScroll = () => {
			setVisible(window.scrollY > 420);
		};
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	if (!visible) return null;
	return /* @__PURE__ */ jsxDEV("button", {
		type: "button",
		onClick: () => window.scrollTo({
			top: 0,
			behavior: "smooth"
		}),
		"aria-label": "Scroll back to top",
		title: "Back to top",
		className: "fixed bottom-5 left-5 z-40 inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/95 border border-slate-300 text-teal-800 hover:border-teal-700 hover:bg-teal-50 shadow-md transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700",
		children: /* @__PURE__ */ jsxDEV(ArrowUp, { className: "w-4 h-4" }, void 0, false, {
			fileName: _jsxFileName$13,
			lineNumber: 27,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$13,
		lineNumber: 20,
		columnNumber: 5
	}, this);
}
// src/pages/AboutPage.tsx
var _jsxFileName$12 = "/app/applet/src/pages/AboutPage.tsx";
function AboutPage({ navigate }) {
	return /* @__PURE__ */ jsxDEV("div", {
		className: "kaam-page-canvas py-12 px-6",
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "max-w-5xl mx-auto space-y-8",
			children: [
				/* @__PURE__ */ jsxDEV("section", {
					className: "bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 space-y-5",
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-5",
							children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
								className: "text-xs font-semibold uppercase tracking-wider text-teal-700",
								children: "کام · About Kaam"
							}, void 0, false, {
								fileName: _jsxFileName$12,
								lineNumber: 28,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("h1", {
								className: "text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mt-1",
								children: "Direct, Transparent Local Home & Trade Hiring"
							}, void 0, false, {
								fileName: _jsxFileName$12,
								lineNumber: 31,
								columnNumber: 15
							}, this)] }, void 0, true, {
								fileName: _jsxFileName$12,
								lineNumber: 27,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("span", {
								className: "font-urdu text-3xl font-bold text-teal-700",
								children: "کام"
							}, void 0, false, {
								fileName: _jsxFileName$12,
								lineNumber: 35,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$12,
							lineNumber: 26,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("p", {
							className: "text-base text-slate-700 leading-relaxed",
							children: [/* @__PURE__ */ jsxDEV("strong", { children: "Kaam (کام)" }, void 0, false, {
								fileName: _jsxFileName$12,
								lineNumber: 39,
								columnNumber: 13
							}, this), " is a community-first home and trade services marketplace built to connect households and businesses directly with nearby skilled tradespeople—without middleman broker markups, inflated agent commissions, or unclear on-site pricing."]
						}, void 0, true, {
							fileName: _jsxFileName$12,
							lineNumber: 38,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("p", {
							className: "text-sm text-slate-600 leading-relaxed",
							children: "Whether you need a leaking kitchen pipe repaired in Gulberg, a split AC serviced in DHA, custom carpentry in Bahria Town, or daily clothes ironing in Clifton, Kaam brings clear task checklists, live Google Maps neighborhood matching, direct Rupee offers, real-time inbox negotiation, CNIC identity verification, and verified customer reviews together in one place."
						}, void 0, false, {
							fileName: _jsxFileName$12,
							lineNumber: 43,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap gap-3 pt-2",
							children: [
								/* @__PURE__ */ jsxDEV("a", {
									href: "/app",
									onClick: (e) => {
										e.preventDefault();
										navigate("/app");
									},
									className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold transition-colors",
									children: ["Open Marketplace", /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-4 h-4" }, void 0, false, {
										fileName: _jsxFileName$12,
										lineNumber: 61,
										columnNumber: 15
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$12,
									lineNumber: 52,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("a", {
									href: "/founder",
									onClick: (e) => {
										e.preventDefault();
										navigate("/founder");
									},
									className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-slate-800 text-sm font-semibold transition-colors",
									children: "Meet the Founder"
								}, void 0, false, {
									fileName: _jsxFileName$12,
									lineNumber: 63,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("a", {
									href: "/contact",
									onClick: (e) => {
										e.preventDefault();
										navigate("/contact");
									},
									className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-slate-800 text-sm font-semibold transition-colors",
									children: "Contact Us"
								}, void 0, false, {
									fileName: _jsxFileName$12,
									lineNumber: 73,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$12,
							lineNumber: 51,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$12,
					lineNumber: 25,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("section", {
					className: "grid grid-cols-1 md:grid-cols-2 gap-6",
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "bg-white border border-slate-200 rounded-2xl p-6 space-y-3",
							children: [
								/* @__PURE__ */ jsxDEV("div", {
									className: "w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center",
									children: /* @__PURE__ */ jsxDEV(Wrench, { className: "w-5 h-5" }, void 0, false, {
										fileName: _jsxFileName$12,
										lineNumber: 90,
										columnNumber: 15
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName$12,
									lineNumber: 89,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("h2", {
									className: "text-lg font-bold text-slate-900",
									children: "Transparent Rupee Pricing & Structured Checklists"
								}, void 0, false, {
									fileName: _jsxFileName$12,
									lineNumber: 92,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("p", {
									className: "text-sm text-slate-600 leading-relaxed",
									children: "Every service category includes real itemized task checklists (such as tap repair, UPS wiring, deep kitchen cleaning, or AC coil wash) and typical Rupee price ranges. Customers propose their starting offer upfront, workers submit competitive bids or counter-offers, and neither side faces hidden agent fees."
								}, void 0, false, {
									fileName: _jsxFileName$12,
									lineNumber: 95,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$12,
							lineNumber: 88,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "bg-white border border-slate-200 rounded-2xl p-6 space-y-3",
							children: [
								/* @__PURE__ */ jsxDEV("div", {
									className: "w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center",
									children: /* @__PURE__ */ jsxDEV(MapPin, { className: "w-5 h-5" }, void 0, false, {
										fileName: _jsxFileName$12,
										lineNumber: 105,
										columnNumber: 15
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName$12,
									lineNumber: 104,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("h2", {
									className: "text-lg font-bold text-slate-900",
									children: "Live Interactive Google Maps & Custom Neighborhood Discovery"
								}, void 0, false, {
									fileName: _jsxFileName$12,
									lineNumber: 107,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("p", {
									className: "text-sm text-slate-600 leading-relaxed",
									children: "Browse active professionals across Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, and Multan. Search any neighborhood (such as Baghbanpura or Lake City) or click directly on the interactive Google Map to pin and add your own housing society, view estimated arrival times, and save frequent searches for instant re-use."
								}, void 0, false, {
									fileName: _jsxFileName$12,
									lineNumber: 110,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$12,
							lineNumber: 103,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "bg-white border border-slate-200 rounded-2xl p-6 space-y-3",
							children: [
								/* @__PURE__ */ jsxDEV("div", {
									className: "w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center",
									children: /* @__PURE__ */ jsxDEV(MessageSquare, { className: "w-5 h-5" }, void 0, false, {
										fileName: _jsxFileName$12,
										lineNumber: 120,
										columnNumber: 15
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName$12,
									lineNumber: 119,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("h2", {
									className: "text-lg font-bold text-slate-900",
									children: "Real-Time Chat, Direct Inbox & Mutual Custom Offers"
								}, void 0, false, {
									fileName: _jsxFileName$12,
									lineNumber: 122,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("p", {
									className: "text-sm text-slate-600 leading-relaxed",
									children: "Once a bid is accepted—or even before booking—customers and skilled workers can chat in real time via Firebase Firestore. Workers and clients can send structured Custom Offers right inside the Inbox specifying exact scope and Rupee pricing, starting the job only when both parties confirm."
								}, void 0, false, {
									fileName: _jsxFileName$12,
									lineNumber: 125,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$12,
							lineNumber: 118,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "bg-white border border-slate-200 rounded-2xl p-6 space-y-3",
							children: [
								/* @__PURE__ */ jsxDEV("div", {
									className: "w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center",
									children: /* @__PURE__ */ jsxDEV(IdCard, { className: "w-5 h-5" }, void 0, false, {
										fileName: _jsxFileName$12,
										lineNumber: 135,
										columnNumber: 15
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName$12,
									lineNumber: 134,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("h2", {
									className: "text-lg font-bold text-slate-900",
									children: "Mandatory CNIC KYC, Privacy Protection & Safety Moderation"
								}, void 0, false, {
									fileName: _jsxFileName$12,
									lineNumber: 137,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("p", {
									className: "text-sm text-slate-600 leading-relaxed",
									children: "All accounts require verified Name, Phone, Email, and private CNIC Front & Back uploads reviewed by verified Kaam safety staff inside the Admin Dashboard. Customer street addresses and phone numbers stay strictly hidden in isolated Firestore sub-records until an offer is accepted, backed by a formal dispute & complaint center."
								}, void 0, false, {
									fileName: _jsxFileName$12,
									lineNumber: 140,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$12,
							lineNumber: 133,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "bg-white border border-slate-200 rounded-2xl p-6 space-y-3",
							children: [
								/* @__PURE__ */ jsxDEV("div", {
									className: "w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center",
									children: /* @__PURE__ */ jsxDEV(BellRing, { className: "w-5 h-5" }, void 0, false, {
										fileName: _jsxFileName$12,
										lineNumber: 150,
										columnNumber: 15
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName$12,
									lineNumber: 149,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("h2", {
									className: "text-lg font-bold text-slate-900",
									children: "Real-Time Worker Job Alerts (FCM) & Bid Badges"
								}, void 0, false, {
									fileName: _jsxFileName$12,
									lineNumber: 152,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("p", {
									className: "text-sm text-slate-600 leading-relaxed",
									children: "Skilled workers receive instant Firebase Cloud Messaging push alerts and live in-app notifications whenever a matching task, direct request, or custom offer arrives. Customers see real-time profile notification badges the moment a worker submits a bid."
								}, void 0, false, {
									fileName: _jsxFileName$12,
									lineNumber: 155,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$12,
							lineNumber: 148,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "bg-white border border-slate-200 rounded-2xl p-6 space-y-3",
							children: [
								/* @__PURE__ */ jsxDEV("div", {
									className: "w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center",
									children: /* @__PURE__ */ jsxDEV(Star, { className: "w-5 h-5" }, void 0, false, {
										fileName: _jsxFileName$12,
										lineNumber: 164,
										columnNumber: 15
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName$12,
									lineNumber: 163,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("h2", {
									className: "text-lg font-bold text-slate-900",
									children: "Post-Completion Verified Reviews & Ratings"
								}, void 0, false, {
									fileName: _jsxFileName$12,
									lineNumber: 166,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("p", {
									className: "text-sm text-slate-600 leading-relaxed",
									children: "After each completed job, customers submit a verified 1–5 star rating and written review tied directly to that completed booking. Average ratings and full review breakdowns appear publicly on worker profiles to reward honest, reliable craftspeople."
								}, void 0, false, {
									fileName: _jsxFileName$12,
									lineNumber: 169,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$12,
							lineNumber: 162,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$12,
					lineNumber: 87,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("section", {
					className: "bg-white border border-slate-200 rounded-2xl p-8 space-y-6",
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "border-b border-slate-200 pb-4",
							children: [/* @__PURE__ */ jsxDEV("h2", {
								className: "text-xl font-bold text-slate-900",
								children: "Complete Coverage Across Core & Specialized Household Trades"
							}, void 0, false, {
								fileName: _jsxFileName$12,
								lineNumber: 180,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("p", {
								className: "text-sm text-slate-600 mt-1",
								children: "Every service listed on Kaam supports quick task selection, custom instructions, and direct worker offers."
							}, void 0, false, {
								fileName: _jsxFileName$12,
								lineNumber: 183,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$12,
							lineNumber: 179,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
							children: CORE_SERVICES.filter((s) => s.id !== "other").map((service) => /* @__PURE__ */ jsxDEV("a", {
								href: `/app?post=1&service=${service.id}`,
								onClick: (e) => {
									e.preventDefault();
									navigate("/app", `post=1&service=${service.id}`);
								},
								className: "p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 hover:border-teal-700 space-y-1.5 transition-colors block",
								children: [
									/* @__PURE__ */ jsxDEV("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ jsxDEV("span", {
											className: "text-sm font-bold text-slate-900",
											children: service.nameEn
										}, void 0, false, {
											fileName: _jsxFileName$12,
											lineNumber: 201,
											columnNumber: 19
										}, this), /* @__PURE__ */ jsxDEV("span", {
											className: "font-urdu text-sm font-semibold text-teal-700",
											children: service.nameUr
										}, void 0, false, {
											fileName: _jsxFileName$12,
											lineNumber: 202,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$12,
										lineNumber: 200,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-slate-600 leading-relaxed",
										children: service.tagline
									}, void 0, false, {
										fileName: _jsxFileName$12,
										lineNumber: 206,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-xs font-mono-tabular font-semibold text-teal-800",
										children: service.typicalRangeLabel
									}, void 0, false, {
										fileName: _jsxFileName$12,
										lineNumber: 207,
										columnNumber: 17
									}, this)
								]
							}, service.id, true, {
								fileName: _jsxFileName$12,
								lineNumber: 191,
								columnNumber: 15
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName$12,
							lineNumber: 189,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "pt-2 space-y-2.5",
							children: [/* @__PURE__ */ jsxDEV("h3", {
								className: "text-sm font-bold text-slate-900",
								children: "Additional Specialized Services (Under “Other / Custom”)"
							}, void 0, false, {
								fileName: _jsxFileName$12,
								lineNumber: 215,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-wrap gap-2",
								children: OTHER_PRESET_SERVICES.map((item) => /* @__PURE__ */ jsxDEV("span", {
									className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAFAF9] border border-slate-200 text-xs font-medium text-slate-700",
									children: [
										/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-3.5 h-3.5 text-teal-700" }, void 0, false, {
											fileName: _jsxFileName$12,
											lineNumber: 224,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ jsxDEV("span", { children: item.name }, void 0, false, {
											fileName: _jsxFileName$12,
											lineNumber: 225,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ jsxDEV("span", {
											className: "text-slate-400",
											children: "·"
										}, void 0, false, {
											fileName: _jsxFileName$12,
											lineNumber: 226,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ jsxDEV("span", {
											className: "font-mono-tabular text-teal-800",
											children: ["from Rs. ", item.suggestedStartPrice.toLocaleString("en-US")]
										}, void 0, true, {
											fileName: _jsxFileName$12,
											lineNumber: 227,
											columnNumber: 19
										}, this)
									]
								}, item.name, true, {
									fileName: _jsxFileName$12,
									lineNumber: 220,
									columnNumber: 17
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName$12,
								lineNumber: 218,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$12,
							lineNumber: 214,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$12,
					lineNumber: 178,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("section", {
					className: "bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-2 max-w-2xl",
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800",
								children: [/* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 text-teal-700" }, void 0, false, {
									fileName: _jsxFileName$12,
									lineNumber: 240,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("span", { children: "Built by Ayan Ahmed · Founder of Kaam & Empact" }, void 0, false, {
									fileName: _jsxFileName$12,
									lineNumber: 241,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$12,
								lineNumber: 239,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("h2", {
								className: "text-xl font-bold text-slate-900",
								children: "Have feedback, an inquiry, or a service complaint?"
							}, void 0, false, {
								fileName: _jsxFileName$12,
								lineNumber: 243,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-sm text-slate-600 leading-relaxed",
								children: "Reach out directly via our Contact Us page—every inquiry or complaint is logged and delivered straight to verified Kaam staff inside the Admin Center."
							}, void 0, false, {
								fileName: _jsxFileName$12,
								lineNumber: 246,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$12,
						lineNumber: 238,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap gap-3 shrink-0",
						children: [/* @__PURE__ */ jsxDEV("a", {
							href: "/founder",
							onClick: (e) => {
								e.preventDefault();
								navigate("/founder");
							},
							className: "inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-sm font-semibold text-slate-800",
							children: [/* @__PURE__ */ jsxDEV(Award, { className: "w-4 h-4 text-teal-700" }, void 0, false, {
								fileName: _jsxFileName$12,
								lineNumber: 260,
								columnNumber: 15
							}, this), "About Founder"]
						}, void 0, true, {
							fileName: _jsxFileName$12,
							lineNumber: 252,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("a", {
							href: "/contact",
							onClick: (e) => {
								e.preventDefault();
								navigate("/contact");
							},
							className: "inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold",
							children: "Contact Support"
						}, void 0, false, {
							fileName: _jsxFileName$12,
							lineNumber: 263,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$12,
						lineNumber: 251,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$12,
					lineNumber: 237,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$12,
			lineNumber: 23,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$12,
		lineNumber: 22,
		columnNumber: 5
	}, this);
}
// src/pages/ClientPolicyPage.tsx
var _jsxFileName$11 = "/app/applet/src/pages/ClientPolicyPage.tsx";
function ClientPolicyPage({ navigate }) {
	return /* @__PURE__ */ jsxDEV("div", {
		className: "kaam-page-canvas py-12 px-6",
		children: /* @__PURE__ */ jsxDEV("article", {
			className: "max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 space-y-8",
			children: [
				/* @__PURE__ */ jsxDEV("header", {
					className: "space-y-2 border-b border-slate-200 pb-6",
					children: [
						/* @__PURE__ */ jsxDEV("p", {
							className: "text-xs font-medium text-slate-500",
							children: "کام · Kaam Governance · Client Policy"
						}, void 0, false, {
							fileName: _jsxFileName$11,
							lineNumber: 12,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("h1", {
							className: "text-3xl font-bold tracking-tight text-slate-900",
							children: "Client Policy"
						}, void 0, false, {
							fileName: _jsxFileName$11,
							lineNumber: 15,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("p", {
							className: "text-sm text-slate-600 leading-relaxed",
							children: "This Client Policy sets clear standards for households, offices, and individuals who book skilled workers or negotiate custom offers on Kaam (کام)."
						}, void 0, false, {
							fileName: _jsxFileName$11,
							lineNumber: 16,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$11,
					lineNumber: 11,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ jsxDEV("h2", {
						className: "text-xl font-bold text-slate-900",
						children: "1. Accurate Task Scope & Fair Starting Budget"
					}, void 0, false, {
						fileName: _jsxFileName$11,
						lineNumber: 23,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-sm text-slate-700 leading-relaxed",
						children: "Clients must select the appropriate service category (or specify their exact service under “Other”) and list the real work items needed. Clear checklists allow workers to bring the right tools and submit honest price offers without surprise on-site re-quotes."
					}, void 0, false, {
						fileName: _jsxFileName$11,
						lineNumber: 26,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$11,
					lineNumber: 22,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ jsxDEV("h2", {
						className: "text-xl font-bold text-slate-900",
						children: "2. Direct Inbox Communication & Custom Offers"
					}, void 0, false, {
						fileName: _jsxFileName$11,
						lineNumber: 35,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-sm text-slate-700 leading-relaxed",
						children: [
							"Clients may message any registered worker directly through the Kaam Inbox before or after posting a job. When sending or accepting a Custom Offer inside Inbox with a specified work scope and Rupee amount, work officially begins only when",
							" ",
							/* @__PURE__ */ jsxDEV("span", {
								className: "font-semibold text-slate-900",
								children: "both the client and the worker accept the offer"
							}, void 0, false, {
								fileName: _jsxFileName$11,
								lineNumber: 42,
								columnNumber: 13
							}, this),
							"."
						]
					}, void 0, true, {
						fileName: _jsxFileName$11,
						lineNumber: 38,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$11,
					lineNumber: 34,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ jsxDEV("h2", {
						className: "text-xl font-bold text-slate-900",
						children: "3. Privacy of Home Address & Phone Number"
					}, void 0, false, {
						fileName: _jsxFileName$11,
						lineNumber: 50,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-sm text-slate-700 leading-relaxed",
						children: "Your exact street address and contact number are stored separately from public job postings and revealed only to the worker whose offer you accept. For Custom Offers started in Inbox, you may confirm or share arrival instructions privately once the job starts."
					}, void 0, false, {
						fileName: _jsxFileName$11,
						lineNumber: 53,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$11,
					lineNumber: 49,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ jsxDEV("h2", {
						className: "text-xl font-bold text-slate-900",
						children: "4. Timely Payment & Honest Star Ratings"
					}, void 0, false, {
						fileName: _jsxFileName$11,
						lineNumber: 62,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-sm text-slate-700 leading-relaxed",
						children: "Upon satisfactory completion of agreed tasks, clients must settle the agreed Rupee amount directly with the worker and confirm “Complete & Confirm Paid” inside their requests dashboard. Verified star ratings and reviews must reflect genuine completed service experiences."
					}, void 0, false, {
						fileName: _jsxFileName$11,
						lineNumber: 65,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$11,
					lineNumber: 61,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("section", {
					className: "space-y-2.5",
					children: [
						/* @__PURE__ */ jsxDEV("h2", {
							className: "text-xl font-bold text-slate-900",
							children: "5. Kind Behavior, Dignity & Mutual Courtesy (خوش اخلاقی اور باہمی احترام)"
						}, void 0, false, {
							fileName: _jsxFileName$11,
							lineNumber: 74,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("p", {
							className: "text-sm text-slate-700 leading-relaxed",
							children: "Every skilled technician and manual worker entering your home or site is an essential community partner deserving of dignity, hospitality, and kindness. Clients are expected to:"
						}, void 0, false, {
							fileName: _jsxFileName$11,
							lineNumber: 77,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("ul", {
							className: "list-disc pl-5 text-sm text-slate-700 space-y-1.5 leading-relaxed",
							children: [
								/* @__PURE__ */ jsxDEV("li", { children: [/* @__PURE__ */ jsxDEV("strong", { children: "Speak with politeness and kindness:" }, void 0, false, {
									fileName: _jsxFileName$11,
									lineNumber: 83,
									columnNumber: 15
								}, this), " Greet workers courteously, communicate requirements clearly without condescending, harsh, or abusive language, and listen patiently."] }, void 0, true, {
									fileName: _jsxFileName$11,
									lineNumber: 82,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("li", { children: [/* @__PURE__ */ jsxDEV("strong", { children: "Basic hospitality & human decency:" }, void 0, false, {
									fileName: _jsxFileName$11,
									lineNumber: 87,
									columnNumber: 15
								}, this), " Offer clean drinking water, especially during extreme summer heat or strenuous physical labor. Provide safe and reasonable working space."] }, void 0, true, {
									fileName: _jsxFileName$11,
									lineNumber: 86,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("li", { children: [/* @__PURE__ */ jsxDEV("strong", { children: "Zero tolerance for mistreatment:" }, void 0, false, {
									fileName: _jsxFileName$11,
									lineNumber: 91,
									columnNumber: 15
								}, this), " Any form of verbal abuse, discrimination, threats, or unreasonable intimidation violates Kaam’s core ethos and leads to immediate account suspension."] }, void 0, true, {
									fileName: _jsxFileName$11,
									lineNumber: 90,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$11,
							lineNumber: 81,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$11,
					lineNumber: 73,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ jsxDEV("h2", {
						className: "text-xl font-bold text-slate-900",
						children: "6. Cancellations & Workplace Safety"
					}, void 0, false, {
						fileName: _jsxFileName$11,
						lineNumber: 98,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-sm text-slate-700 leading-relaxed",
						children: "Clients may cancel open requests at any time before a worker starts work. Safe access, honest communication, and prompt release of payment upon verified completion are mandatory on every booking."
					}, void 0, false, {
						fileName: _jsxFileName$11,
						lineNumber: 101,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$11,
					lineNumber: 97,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("footer", {
					className: "pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-sm",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap gap-5",
						children: [/* @__PURE__ */ jsxDEV("a", {
							href: "/worker-policy",
							onClick: (e) => {
								e.preventDefault();
								navigate("/worker-policy");
							},
							className: "font-semibold text-teal-700 hover:underline",
							children: "Read Worker Policy"
						}, void 0, false, {
							fileName: _jsxFileName$11,
							lineNumber: 110,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("a", {
							href: "/terms",
							onClick: (e) => {
								e.preventDefault();
								navigate("/terms");
							},
							className: "text-slate-600 hover:text-slate-900",
							children: "Terms & Conditions"
						}, void 0, false, {
							fileName: _jsxFileName$11,
							lineNumber: 120,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$11,
						lineNumber: 109,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("a", {
						href: "/app",
						onClick: (e) => {
							e.preventDefault();
							navigate("/app");
						},
						className: "text-slate-600 hover:text-slate-900",
						children: "Return to Marketplace"
					}, void 0, false, {
						fileName: _jsxFileName$11,
						lineNumber: 131,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$11,
					lineNumber: 108,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$11,
			lineNumber: 10,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$11,
		lineNumber: 9,
		columnNumber: 5
	}, this);
}
// src/pages/ContactPage.tsx
var _jsxFileName$10 = "/app/applet/src/pages/ContactPage.tsx";
function ContactPage({ navigate }) {
	const { user, userAccount } = useAuth();
	const [senderName, setSenderName] = useState("");
	const [senderEmail, setSenderEmail] = useState("");
	const [senderPhone, setSenderPhone] = useState("");
	const [category, setCategory] = useState("complaint");
	const [subject, setSubject] = useState("");
	const [message, setMessage] = useState("");
	const [fieldErrors, setFieldErrors] = useState({});
	const [submitError, setSubmitError] = useState("");
	const [submitting, setSubmitting] = useState(false);
	const [submittedRefId, setSubmittedRefId] = useState(null);
	useEffect(() => {
		if (userAccount) {
			setSenderName((prev) => prev || userAccount.displayName || "");
			setSenderEmail((prev) => prev || userAccount.email || user?.email || "");
			setSenderPhone((prev) => prev || userAccount.phone || "");
		} else if (user) {
			setSenderName((prev) => prev || user.displayName || "");
			setSenderEmail((prev) => prev || user.email || "");
		}
	}, [user, userAccount]);
	const handleSubmit = async (e) => {
		e.preventDefault();
		setSubmitError("");
		const check = validateContactMessageInput({
			senderName,
			senderEmail,
			senderPhone,
			category,
			subject,
			message
		});
		if (!check.valid) {
			setFieldErrors(check.fieldErrors);
			setSubmitError(check.error || "Please review the highlighted fields.");
			return;
		}
		setFieldErrors({});
		setSubmitting(true);
		try {
			const { createContactMessage } = await import("./assets/firestoreService-Bi8PbcV-.js");
			const id = await createContactMessage({
				senderUid: user?.uid || "",
				senderName: check.sanitized.senderName,
				senderEmail: check.sanitized.senderEmail,
				senderPhone: check.sanitized.senderPhone,
				category: check.sanitized.category,
				subject: check.sanitized.subject,
				message: check.sanitized.message
			});
			setSubmittedRefId(id);
			setSubject("");
			setMessage("");
		} catch (err) {
			setSubmitError(err instanceof Error ? err.message : "Unable to send your message right now. Please try again.");
		} finally {
			setSubmitting(false);
		}
	};
	return /* @__PURE__ */ jsxDEV("div", {
		className: "kaam-page-canvas py-12 px-6",
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start",
			children: [/* @__PURE__ */ jsxDEV("aside", {
				className: "lg:col-span-5 space-y-5",
				children: /* @__PURE__ */ jsxDEV("div", {
					className: "bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4",
					children: [
						/* @__PURE__ */ jsxDEV("p", {
							className: "text-xs font-semibold uppercase tracking-wider text-teal-700",
							children: "کام · Contact & Support Center"
						}, void 0, false, {
							fileName: _jsxFileName$10,
							lineNumber: 97,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("h1", {
							className: "text-2xl sm:text-3xl font-bold tracking-tight text-slate-900",
							children: "Contact Us & Submit Complaints"
						}, void 0, false, {
							fileName: _jsxFileName$10,
							lineNumber: 100,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("p", {
							className: "text-sm text-slate-600 leading-relaxed",
							children: [
								"Have a question, platform feedback, account verification issue, or service complaint? Every submission sent here goes straight into the",
								" ",
								/* @__PURE__ */ jsxDEV("span", {
									className: "font-semibold text-slate-900",
									children: "Kaam Admin Center"
								}, void 0, false, {
									fileName: _jsxFileName$10,
									lineNumber: 106,
									columnNumber: 15
								}, this),
								" where verified platform staff review, track, and resolve reports."
							]
						}, void 0, true, {
							fileName: _jsxFileName$10,
							lineNumber: 103,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "space-y-3 pt-2 border-t border-slate-200 text-xs text-slate-700",
							children: [
								/* @__PURE__ */ jsxDEV("div", {
									className: "flex items-start gap-2.5",
									children: [/* @__PURE__ */ jsxDEV(MessageSquareWarning, { className: "w-4 h-4 text-amber-700 shrink-0 mt-0.5" }, void 0, false, {
										fileName: _jsxFileName$10,
										lineNumber: 112,
										columnNumber: 17
									}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("span", {
										className: "font-semibold text-slate-900 block",
										children: "Direct Admin Center Delivery"
									}, void 0, false, {
										fileName: _jsxFileName$10,
										lineNumber: 114,
										columnNumber: 19
									}, this), /* @__PURE__ */ jsxDEV("span", { children: "Complaints, safety concerns, and support messages appear immediately in our moderated Admin Dashboard queue." }, void 0, false, {
										fileName: _jsxFileName$10,
										lineNumber: 117,
										columnNumber: 19
									}, this)] }, void 0, true, {
										fileName: _jsxFileName$10,
										lineNumber: 113,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$10,
									lineNumber: 111,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("div", {
									className: "flex items-start gap-2.5",
									children: [/* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 text-teal-700 shrink-0 mt-0.5" }, void 0, false, {
										fileName: _jsxFileName$10,
										lineNumber: 124,
										columnNumber: 17
									}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("span", {
										className: "font-semibold text-slate-900 block",
										children: "Privacy & Safety Protected"
									}, void 0, false, {
										fileName: _jsxFileName$10,
										lineNumber: 126,
										columnNumber: 19
									}, this), /* @__PURE__ */ jsxDEV("span", { children: "Your contact details and message are readable only by verified Kaam staff and are never published publicly." }, void 0, false, {
										fileName: _jsxFileName$10,
										lineNumber: 129,
										columnNumber: 19
									}, this)] }, void 0, true, {
										fileName: _jsxFileName$10,
										lineNumber: 125,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$10,
									lineNumber: 123,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("div", {
									className: "flex items-start gap-2.5",
									children: [/* @__PURE__ */ jsxDEV(Mail, { className: "w-4 h-4 text-teal-700 shrink-0 mt-0.5" }, void 0, false, {
										fileName: _jsxFileName$10,
										lineNumber: 136,
										columnNumber: 17
									}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("span", {
										className: "font-semibold text-slate-900 block",
										children: "Founder & Leadership"
									}, void 0, false, {
										fileName: _jsxFileName$10,
										lineNumber: 138,
										columnNumber: 19
									}, this), /* @__PURE__ */ jsxDEV("span", { children: [
										"Founded by ",
										/* @__PURE__ */ jsxDEV("strong", { children: "Ayan Ahmed" }, void 0, false, {
											fileName: _jsxFileName$10,
											lineNumber: 140,
											columnNumber: 32
										}, this),
										" (Founder of Empact & AI CEO).",
										" ",
										/* @__PURE__ */ jsxDEV("a", {
											href: "https://www.linkedin.com/in/ayan-ahmed1712",
											target: "_blank",
											rel: "noopener noreferrer",
											className: "inline-flex items-center gap-1 text-teal-700 font-semibold hover:underline",
											children: ["LinkedIn", /* @__PURE__ */ jsxDEV(ExternalLink, { className: "w-3 h-3" }, void 0, false, {
												fileName: _jsxFileName$10,
												lineNumber: 148,
												columnNumber: 23
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$10,
											lineNumber: 141,
											columnNumber: 21
										}, this)
									] }, void 0, true, {
										fileName: _jsxFileName$10,
										lineNumber: 139,
										columnNumber: 19
									}, this)] }, void 0, true, {
										fileName: _jsxFileName$10,
										lineNumber: 137,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$10,
									lineNumber: 135,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$10,
							lineNumber: 110,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "pt-2 flex flex-wrap gap-3 text-xs",
							children: [
								/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => navigate("/about"),
									className: "font-semibold text-teal-700 hover:underline",
									children: "About Kaam"
								}, void 0, false, {
									fileName: _jsxFileName$10,
									lineNumber: 156,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("span", {
									className: "text-slate-300",
									children: "·"
								}, void 0, false, {
									fileName: _jsxFileName$10,
									lineNumber: 163,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => navigate("/founder"),
									className: "font-semibold text-slate-700 hover:text-slate-900",
									children: "Meet Founder"
								}, void 0, false, {
									fileName: _jsxFileName$10,
									lineNumber: 164,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("span", {
									className: "text-slate-300",
									children: "·"
								}, void 0, false, {
									fileName: _jsxFileName$10,
									lineNumber: 171,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => navigate("/client-policy"),
									className: "text-slate-600 hover:text-slate-900",
									children: "Client & Safety Policies"
								}, void 0, false, {
									fileName: _jsxFileName$10,
									lineNumber: 172,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$10,
							lineNumber: 155,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$10,
					lineNumber: 96,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$10,
				lineNumber: 95,
				columnNumber: 9
			}, this), /* @__PURE__ */ jsxDEV("section", {
				className: "lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6",
				children: [
					/* @__PURE__ */ jsxDEV("div", {
						className: "border-b border-slate-200 pb-4",
						children: [/* @__PURE__ */ jsxDEV("h2", {
							className: "text-xl font-bold text-slate-900",
							children: "Send a Message or Complaint"
						}, void 0, false, {
							fileName: _jsxFileName$10,
							lineNumber: 186,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-slate-500 mt-1",
							children: "Fields marked with * are required so our staff team can follow up accurately."
						}, void 0, false, {
							fileName: _jsxFileName$10,
							lineNumber: 187,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$10,
						lineNumber: 185,
						columnNumber: 11
					}, this),
					submittedRefId && /* @__PURE__ */ jsxDEV("div", {
						role: "status",
						"data-testid": "contact-success-banner",
						className: "p-4 rounded-xl bg-teal-50 border border-teal-200 text-sm text-teal-950 space-y-1.5",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "flex items-center gap-2 font-bold text-teal-900",
							children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-4 h-4 text-teal-700 shrink-0" }, void 0, false, {
								fileName: _jsxFileName$10,
								lineNumber: 199,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("span", { children: "Your message has been delivered to the Kaam Admin Center" }, void 0, false, {
								fileName: _jsxFileName$10,
								lineNumber: 200,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$10,
							lineNumber: 198,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-teal-800",
							children: [
								"Reference ID:",
								" ",
								/* @__PURE__ */ jsxDEV("span", {
									className: "font-mono-tabular font-semibold",
									children: submittedRefId
								}, void 0, false, {
									fileName: _jsxFileName$10,
									lineNumber: 204,
									columnNumber: 17
								}, this),
								". Our verified moderation staff will review your submission shortly."
							]
						}, void 0, true, {
							fileName: _jsxFileName$10,
							lineNumber: 202,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$10,
						lineNumber: 193,
						columnNumber: 13
					}, this),
					submitError && /* @__PURE__ */ jsxDEV("div", {
						role: "alert",
						className: "p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-center gap-2",
						children: [/* @__PURE__ */ jsxDEV(CircleAlert, { className: "w-4 h-4 shrink-0" }, void 0, false, {
							fileName: _jsxFileName$10,
							lineNumber: 215,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("span", { children: submitError }, void 0, false, {
							fileName: _jsxFileName$10,
							lineNumber: 216,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$10,
						lineNumber: 211,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ jsxDEV("form", {
						onSubmit: handleSubmit,
						noValidate: true,
						className: "space-y-4",
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "space-y-1.5",
									children: [
										/* @__PURE__ */ jsxDEV("label", {
											htmlFor: "contact-name",
											className: "block text-sm font-medium text-slate-700",
											children: "Full Name *"
										}, void 0, false, {
											fileName: _jsxFileName$10,
											lineNumber: 223,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ jsxDEV("input", {
											id: "contact-name",
											type: "text",
											maxLength: 80,
											value: senderName,
											onChange: (e) => {
												setSenderName(e.target.value);
												if (fieldErrors.senderName) setFieldErrors((prev) => ({
													...prev,
													senderName: ""
												}));
											},
											placeholder: "e.g. Ayesha Tariq",
											className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
										}, void 0, false, {
											fileName: _jsxFileName$10,
											lineNumber: 229,
											columnNumber: 17
										}, this),
										fieldErrors.senderName && /* @__PURE__ */ jsxDEV("p", {
											className: "text-xs text-rose-700",
											children: fieldErrors.senderName
										}, void 0, false, {
											fileName: _jsxFileName$10,
											lineNumber: 244,
											columnNumber: 19
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$10,
									lineNumber: 222,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("div", {
									className: "space-y-1.5",
									children: [
										/* @__PURE__ */ jsxDEV("label", {
											htmlFor: "contact-email",
											className: "block text-sm font-medium text-slate-700",
											children: "Email Address *"
										}, void 0, false, {
											fileName: _jsxFileName$10,
											lineNumber: 249,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ jsxDEV("input", {
											id: "contact-email",
											type: "email",
											maxLength: 120,
											value: senderEmail,
											onChange: (e) => {
												setSenderEmail(e.target.value);
												if (fieldErrors.senderEmail) setFieldErrors((prev) => ({
													...prev,
													senderEmail: ""
												}));
											},
											placeholder: "you@example.com",
											className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
										}, void 0, false, {
											fileName: _jsxFileName$10,
											lineNumber: 255,
											columnNumber: 17
										}, this),
										fieldErrors.senderEmail && /* @__PURE__ */ jsxDEV("p", {
											className: "text-xs text-rose-700",
											children: fieldErrors.senderEmail
										}, void 0, false, {
											fileName: _jsxFileName$10,
											lineNumber: 270,
											columnNumber: 19
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$10,
									lineNumber: 248,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$10,
								lineNumber: 221,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "space-y-1.5",
									children: [
										/* @__PURE__ */ jsxDEV("label", {
											htmlFor: "contact-phone",
											className: "block text-sm font-medium text-slate-700",
											children: "Phone Number (Optional)"
										}, void 0, false, {
											fileName: _jsxFileName$10,
											lineNumber: 277,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ jsxDEV("input", {
											id: "contact-phone",
											type: "tel",
											maxLength: 30,
											value: senderPhone,
											onChange: (e) => {
												setSenderPhone(e.target.value);
												if (fieldErrors.senderPhone) setFieldErrors((prev) => ({
													...prev,
													senderPhone: ""
												}));
											},
											placeholder: "0300-1234567",
											className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
										}, void 0, false, {
											fileName: _jsxFileName$10,
											lineNumber: 283,
											columnNumber: 17
										}, this),
										fieldErrors.senderPhone && /* @__PURE__ */ jsxDEV("p", {
											className: "text-xs text-rose-700",
											children: fieldErrors.senderPhone
										}, void 0, false, {
											fileName: _jsxFileName$10,
											lineNumber: 298,
											columnNumber: 19
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$10,
									lineNumber: 276,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ jsxDEV("label", {
										htmlFor: "contact-category",
										className: "block text-sm font-medium text-slate-700",
										children: "Message Type *"
									}, void 0, false, {
										fileName: _jsxFileName$10,
										lineNumber: 303,
										columnNumber: 17
									}, this), /* @__PURE__ */ jsxDEV("select", {
										id: "contact-category",
										value: category,
										onChange: (e) => setCategory(e.target.value),
										className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700",
										children: Object.keys(CONTACT_CATEGORY_LABELS).map((key) => /* @__PURE__ */ jsxDEV("option", {
											value: key,
											children: CONTACT_CATEGORY_LABELS[key]
										}, key, false, {
											fileName: _jsxFileName$10,
											lineNumber: 316,
											columnNumber: 21
										}, this))
									}, void 0, false, {
										fileName: _jsxFileName$10,
										lineNumber: 309,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$10,
									lineNumber: 302,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$10,
								lineNumber: 275,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "space-y-1.5",
								children: [
									/* @__PURE__ */ jsxDEV("label", {
										htmlFor: "contact-subject",
										className: "block text-sm font-medium text-slate-700",
										children: "Subject *"
									}, void 0, false, {
										fileName: _jsxFileName$10,
										lineNumber: 325,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("input", {
										id: "contact-subject",
										type: "text",
										maxLength: 120,
										value: subject,
										onChange: (e) => {
											setSubject(e.target.value);
											if (fieldErrors.subject) setFieldErrors((prev) => ({
												...prev,
												subject: ""
											}));
										},
										placeholder: "e.g. Complaint about late arrival or question about CNIC review",
										className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
									}, void 0, false, {
										fileName: _jsxFileName$10,
										lineNumber: 331,
										columnNumber: 15
									}, this),
									fieldErrors.subject && /* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-rose-700",
										children: fieldErrors.subject
									}, void 0, false, {
										fileName: _jsxFileName$10,
										lineNumber: 346,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$10,
								lineNumber: 324,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "space-y-1.5",
								children: [
									/* @__PURE__ */ jsxDEV("label", {
										htmlFor: "contact-message",
										className: "block text-sm font-medium text-slate-700",
										children: "Message or Complaint Details *"
									}, void 0, false, {
										fileName: _jsxFileName$10,
										lineNumber: 351,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("textarea", {
										id: "contact-message",
										rows: 5,
										maxLength: 1200,
										value: message,
										onChange: (e) => {
											setMessage(e.target.value);
											if (fieldErrors.message) setFieldErrors((prev) => ({
												...prev,
												message: ""
											}));
										},
										placeholder: "Write clear details—including booking date, neighborhood, or what help you need—so our Admin Center team can assist quickly...",
										className: "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700 resize-y"
									}, void 0, false, {
										fileName: _jsxFileName$10,
										lineNumber: 357,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("div", {
										className: "flex items-center justify-between text-[11px] text-slate-500",
										children: [/* @__PURE__ */ jsxDEV("span", { children: fieldErrors.message ? "" : "Minimum 10 characters" }, void 0, false, {
											fileName: _jsxFileName$10,
											lineNumber: 372,
											columnNumber: 17
										}, this), /* @__PURE__ */ jsxDEV("span", {
											className: "font-mono-tabular",
											children: [message.length, "/1200"]
										}, void 0, true, {
											fileName: _jsxFileName$10,
											lineNumber: 373,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$10,
										lineNumber: 371,
										columnNumber: 15
									}, this),
									fieldErrors.message && /* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-rose-700",
										children: fieldErrors.message
									}, void 0, false, {
										fileName: _jsxFileName$10,
										lineNumber: 376,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$10,
								lineNumber: 350,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("button", {
								type: "submit",
								disabled: submitting,
								className: "w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold transition-colors disabled:opacity-60",
								children: [/* @__PURE__ */ jsxDEV(Send, { className: "w-4 h-4" }, void 0, false, {
									fileName: _jsxFileName$10,
									lineNumber: 385,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("span", { children: submitting ? "Sending to Admin Center..." : "Submit Message" }, void 0, false, {
									fileName: _jsxFileName$10,
									lineNumber: 386,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$10,
								lineNumber: 380,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$10,
						lineNumber: 220,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$10,
				lineNumber: 184,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$10,
			lineNumber: 93,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$10,
		lineNumber: 92,
		columnNumber: 5
	}, this);
}
// src/pages/FounderPage.tsx
var _jsxFileName$9 = "/app/applet/src/pages/FounderPage.tsx";
var FOUNDER_LINKEDIN_URL = "https://www.linkedin.com/in/ayan-ahmed1712";
function FounderPage({ navigate }) {
	return /* @__PURE__ */ jsxDEV("div", {
		className: "kaam-page-canvas py-12 px-6",
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "max-w-4xl mx-auto space-y-8",
			children: /* @__PURE__ */ jsxDEV("article", {
				className: "bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 space-y-8",
				children: [
					/* @__PURE__ */ jsxDEV("header", {
						className: "space-y-4 border-b border-slate-200 pb-7",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ jsxDEV("p", {
								className: "text-xs font-semibold uppercase tracking-wider text-teal-700",
								children: "کام · Founder Profile"
							}, void 0, false, {
								fileName: _jsxFileName$9,
								lineNumber: 28,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("span", {
								className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900",
								children: [/* @__PURE__ */ jsxDEV(Award, { className: "w-3.5 h-3.5 text-amber-700" }, void 0, false, {
									fileName: _jsxFileName$9,
									lineNumber: 32,
									columnNumber: 17
								}, this), "Silver Tier Swag Winner 2026"]
							}, void 0, true, {
								fileName: _jsxFileName$9,
								lineNumber: 31,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$9,
							lineNumber: 27,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-col sm:flex-row sm:items-center justify-between gap-6",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "flex items-center gap-5",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "w-24 h-28 sm:w-28 sm:h-32 rounded-2xl bg-gradient-to-b from-teal-50 to-teal-100/80 border border-teal-200 overflow-hidden shrink-0 flex items-end justify-center",
									children: /* @__PURE__ */ jsxDEV("picture", {
										className: "w-full h-full flex items-end justify-center",
										children: [/* @__PURE__ */ jsxDEV("source", {
											srcSet: "/assets/aistudio/Ayan-removebg-preview_83d6276d.webp",
											type: "image/webp"
										}, void 0, false, {
											fileName: _jsxFileName$9,
											lineNumber: 41,
											columnNumber: 21
										}, this), /* @__PURE__ */ jsxDEV("img", {
											src: "/assets/aistudio/Ayan-removebg-preview_83d6276d.png",
											alt: "Ayan Ahmed — Founder of Empact and Kaam",
											loading: "lazy",
											decoding: "async",
											width: 337,
											height: 588,
											className: "w-full h-full object-contain object-bottom pt-1"
										}, void 0, false, {
											fileName: _jsxFileName$9,
											lineNumber: 45,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$9,
										lineNumber: 40,
										columnNumber: 19
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName$9,
									lineNumber: 39,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h1", {
									className: "text-3xl sm:text-4xl font-bold tracking-tight text-slate-900",
									children: "Ayan Ahmed"
								}, void 0, false, {
									fileName: _jsxFileName$9,
									lineNumber: 57,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("p", {
									className: "text-sm font-medium text-teal-800 mt-1",
									children: "14 Years Old · AI CEO · Founder of Empact & Kaam · Graphic Designer"
								}, void 0, false, {
									fileName: _jsxFileName$9,
									lineNumber: 60,
									columnNumber: 19
								}, this)] }, void 0, true, {
									fileName: _jsxFileName$9,
									lineNumber: 56,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$9,
								lineNumber: 38,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("a", {
								href: FOUNDER_LINKEDIN_URL,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold transition-colors shrink-0",
								children: [/* @__PURE__ */ jsxDEV("span", { children: "Connect on LinkedIn" }, void 0, false, {
									fileName: _jsxFileName$9,
									lineNumber: 72,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV(ExternalLink, { className: "w-4 h-4" }, void 0, false, {
									fileName: _jsxFileName$9,
									lineNumber: 73,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$9,
								lineNumber: 66,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$9,
							lineNumber: 37,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$9,
						lineNumber: 26,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("section", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ jsxDEV("h2", {
								className: "text-xl font-bold text-slate-900",
								children: "About Ayan Ahmed"
							}, void 0, false, {
								fileName: _jsxFileName$9,
								lineNumber: 80,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-sm sm:text-base text-slate-700 leading-relaxed",
								children: [
									/* @__PURE__ */ jsxDEV("strong", { children: "Ayan Ahmed" }, void 0, false, {
										fileName: _jsxFileName$9,
										lineNumber: 82,
										columnNumber: 15
									}, this),
									" is a ",
									/* @__PURE__ */ jsxDEV("strong", { children: "14-year-old AI CEO" }, void 0, false, {
										fileName: _jsxFileName$9,
										lineNumber: 82,
										columnNumber: 48
									}, this),
									",",
									" ",
									/* @__PURE__ */ jsxDEV("strong", { children: "Silver Tier Swag Winner 2026" }, void 0, false, {
										fileName: _jsxFileName$9,
										lineNumber: 83,
										columnNumber: 15
									}, this),
									", accomplished",
									" ",
									/* @__PURE__ */ jsxDEV("strong", { children: "graphic designer" }, void 0, false, {
										fileName: _jsxFileName$9,
										lineNumber: 84,
										columnNumber: 15
									}, this),
									", and the ",
									/* @__PURE__ */ jsxDEV("strong", { children: "founder of Empact" }, void 0, false, {
										fileName: _jsxFileName$9,
										lineNumber: 84,
										columnNumber: 58
									}, this),
									" as well as the creator of the Kaam marketplace. Starting young in technology and visual design, he has designed, built, and delivered a wide range of digital initiatives, interactive applications, brand systems, and community-focused tools."
								]
							}, void 0, true, {
								fileName: _jsxFileName$9,
								lineNumber: 81,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-sm text-slate-600 leading-relaxed",
								children: "Combining product leadership with hands-on design craft, Ayan focuses on practical problem solving—turning everyday household challenges like finding trustworthy local skilled tradespeople into simple, transparent, and safe software experiences accessible in both English and Urdu."
							}, void 0, false, {
								fileName: _jsxFileName$9,
								lineNumber: 89,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$9,
						lineNumber: 79,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("section", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "p-5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-2",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "flex items-center gap-2 text-sm font-bold text-slate-900",
									children: [/* @__PURE__ */ jsxDEV(Cpu, { className: "w-4 h-4 text-teal-700" }, void 0, false, {
										fileName: _jsxFileName$9,
										lineNumber: 101,
										columnNumber: 17
									}, this), /* @__PURE__ */ jsxDEV("span", { children: "AI CEO at 14 Years Old" }, void 0, false, {
										fileName: _jsxFileName$9,
										lineNumber: 102,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$9,
									lineNumber: 100,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("p", {
									className: "text-xs text-slate-600 leading-relaxed",
									children: "Leading AI-driven product vision, rapid prototyping, and software execution across real-world service marketplaces and digital ventures."
								}, void 0, false, {
									fileName: _jsxFileName$9,
									lineNumber: 104,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$9,
								lineNumber: 99,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "p-5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-2",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "flex items-center gap-2 text-sm font-bold text-slate-900",
									children: [/* @__PURE__ */ jsxDEV(Award, { className: "w-4 h-4 text-amber-700" }, void 0, false, {
										fileName: _jsxFileName$9,
										lineNumber: 112,
										columnNumber: 17
									}, this), /* @__PURE__ */ jsxDEV("span", { children: "Silver Tier Swag Winner 2026" }, void 0, false, {
										fileName: _jsxFileName$9,
										lineNumber: 113,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$9,
									lineNumber: 111,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("p", {
									className: "text-xs text-slate-600 leading-relaxed",
									children: "Recognized as a Silver Tier Swag Winner 2026 for consistent building, community contribution, and technical creativity."
								}, void 0, false, {
									fileName: _jsxFileName$9,
									lineNumber: 115,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$9,
								lineNumber: 110,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "p-5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-2",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "flex items-center gap-2 text-sm font-bold text-slate-900",
									children: [/* @__PURE__ */ jsxDEV(Palette, { className: "w-4 h-4 text-teal-700" }, void 0, false, {
										fileName: _jsxFileName$9,
										lineNumber: 123,
										columnNumber: 17
									}, this), /* @__PURE__ */ jsxDEV("span", { children: "Graphic Designer & Multi-Disciplinary Builder" }, void 0, false, {
										fileName: _jsxFileName$9,
										lineNumber: 124,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$9,
									lineNumber: 122,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("p", {
									className: "text-xs text-slate-600 leading-relaxed",
									children: "Crafted clean brand identities, UI systems, visual assets, and interactive web experiences—having built and accomplished many diverse creative and engineering projects."
								}, void 0, false, {
									fileName: _jsxFileName$9,
									lineNumber: 126,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$9,
								lineNumber: 121,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "p-5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-2",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "flex items-center gap-2 text-sm font-bold text-slate-900",
									children: [/* @__PURE__ */ jsxDEV(Sparkles, { className: "w-4 h-4 text-teal-700" }, void 0, false, {
										fileName: _jsxFileName$9,
										lineNumber: 135,
										columnNumber: 17
									}, this), /* @__PURE__ */ jsxDEV("span", { children: "Founder of Empact" }, void 0, false, {
										fileName: _jsxFileName$9,
										lineNumber: 136,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$9,
									lineNumber: 134,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("p", {
									className: "text-xs text-slate-600 leading-relaxed",
									children: [
										"Founder of ",
										/* @__PURE__ */ jsxDEV("strong", { children: "Empact" }, void 0, false, {
											fileName: _jsxFileName$9,
											lineNumber: 139,
											columnNumber: 28
										}, this),
										", driving mission-focused technology, purposeful design, and practical tools that empower local communities and makers."
									]
								}, void 0, true, {
									fileName: _jsxFileName$9,
									lineNumber: 138,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$9,
								lineNumber: 133,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$9,
						lineNumber: 98,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("section", {
						className: "rounded-xl bg-teal-50/70 border border-teal-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "flex items-center gap-2 text-sm font-bold text-slate-900",
								children: [/* @__PURE__ */ jsxDEV(Briefcase, { className: "w-4 h-4 text-teal-700" }, void 0, false, {
									fileName: _jsxFileName$9,
									lineNumber: 149,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("span", { children: "Official Social & Professional Profile" }, void 0, false, {
									fileName: _jsxFileName$9,
									lineNumber: 150,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$9,
								lineNumber: 148,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-700",
								children: [
									"LinkedIn:",
									" ",
									/* @__PURE__ */ jsxDEV("a", {
										href: FOUNDER_LINKEDIN_URL,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "font-semibold text-teal-800 underline break-all",
										children: "www.linkedin.com/in/ayan-ahmed1712"
									}, void 0, false, {
										fileName: _jsxFileName$9,
										lineNumber: 154,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$9,
								lineNumber: 152,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$9,
							lineNumber: 147,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("a", {
							href: FOUNDER_LINKEDIN_URL,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-teal-300 hover:border-teal-700 text-xs font-semibold text-teal-900 shrink-0",
							children: [/* @__PURE__ */ jsxDEV("span", { children: "Open LinkedIn Profile" }, void 0, false, {
								fileName: _jsxFileName$9,
								lineNumber: 171,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV(ExternalLink, { className: "w-3.5 h-3.5" }, void 0, false, {
								fileName: _jsxFileName$9,
								lineNumber: 172,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$9,
							lineNumber: 165,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$9,
						lineNumber: 146,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("footer", {
						className: "pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-sm",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap gap-4",
							children: [/* @__PURE__ */ jsxDEV("a", {
								href: "/about",
								onClick: (e) => {
									e.preventDefault();
									navigate("/about");
								},
								className: "inline-flex items-center gap-1.5 font-semibold text-teal-700 hover:underline",
								children: [/* @__PURE__ */ jsxDEV(Layers, { className: "w-4 h-4" }, void 0, false, {
									fileName: _jsxFileName$9,
									lineNumber: 187,
									columnNumber: 17
								}, this), "Read About Kaam"]
							}, void 0, true, {
								fileName: _jsxFileName$9,
								lineNumber: 179,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("a", {
								href: "/contact",
								onClick: (e) => {
									e.preventDefault();
									navigate("/contact");
								},
								className: "inline-flex items-center gap-1.5 text-slate-700 hover:text-slate-900",
								children: [/* @__PURE__ */ jsxDEV(UserCheck, { className: "w-4 h-4 text-teal-700" }, void 0, false, {
									fileName: _jsxFileName$9,
									lineNumber: 198,
									columnNumber: 17
								}, this), "Contact Us"]
							}, void 0, true, {
								fileName: _jsxFileName$9,
								lineNumber: 190,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$9,
							lineNumber: 178,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => navigate("/app"),
							className: "inline-flex items-center gap-1.5 font-semibold text-slate-800 hover:text-teal-700",
							children: [/* @__PURE__ */ jsxDEV("span", { children: "Explore Marketplace" }, void 0, false, {
								fileName: _jsxFileName$9,
								lineNumber: 207,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-4 h-4" }, void 0, false, {
								fileName: _jsxFileName$9,
								lineNumber: 208,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$9,
							lineNumber: 202,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$9,
						lineNumber: 177,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$9,
				lineNumber: 25,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName$9,
			lineNumber: 23,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$9,
		lineNumber: 22,
		columnNumber: 5
	}, this);
}
// src/assets/images/service_carpentry_craft_1795509896355.webp
var service_carpentry_craft_1795509896355_default = "/assets/service_carpentry_craft_1795509896355-BoodydOs.webp";
// src/assets/images/service_home_cleaning_1795509896433.webp
var service_home_cleaning_1795509896433_default = "/assets/service_home_cleaning_1795509896433-BdBkwVGU.webp";
// src/assets/images/service_plumbing_craft_1795509895343.webp
var service_plumbing_craft_1795509895343_default = "/assets/service_plumbing_craft_1795509895343-DtzAdE3Q.webp";
// src/data/faq.ts
var LANDING_FAQ_ITEMS = [
	{
		id: "faq-how-booking-works",
		category: "booking",
		questionEn: "How do I book a skilled worker on Kaam?",
		answerEn: "Click \"Post a Task\" or choose a trade such as Plumber, Carpenter, Electrician, AC Repair, Cleaner, or Other. Tick the exact checklist items you need done, enter your neighborhood and starting Rupee offer, and publish. Nearby registered workers immediately view your checklist and send live offers, or you can message a worker directly from the area map.",
		highlightsEn: [
			"Pick a core trade or select Other for specialized repairs",
			"Tick exact checklist items and attach optional photos or a voice note",
			"Compare live Rupee bids and arrival ETAs from nearby workers"
		],
		questionUr: "کام (Kaam) پر کسی ہنرمند کاریگر کو کیسے بک کیا جائے؟",
		answerUr: "پوسٹ ٹاسک پر کلک کریں یا اپنی سروس منتخب کریں، کام کی چیک لسٹ پر نشان لگائیں، اپنا علاقہ اور ابتدائی بجٹ روپے میں درج کریں اور درخواست شائع کریں۔ قریبی رجسٹرڈ کاریگر فوراً آپ کو آفر بھیجیں گے یا آپ نقشے سے براہ راست کسی کاریگر کو پیغام بھیج سکتے ہیں۔",
		highlightsUr: [
			"اپنی سروس منتخب کریں یا دیگر سروسز میں کسٹم کام درج کریں",
			"کام کی چیک لسٹ پر نشان لگائیں اور تصویر یا وائس نوٹ شامل کریں",
			"قریبی کاریگروں کی لائیو آفرز اور آمد کا وقت موازنہ کریں"
		],
		action: {
			target: "post_task",
			labelEn: "Post a Task Now",
			labelUr: "ابھی کام پوسٹ کریں"
		}
	},
	{
		id: "faq-privacy-before-accept",
		category: "booking",
		questionEn: "Are my phone number and home address visible to everyone?",
		answerEn: "No. When you post a task, nearby workers only see your neighborhood/area name, checklist scope, and offered price. Your exact street address and contact phone number stay private and are unlocked only for the specific worker whose offer you accept.",
		highlightsEn: [
			"Public task listings only display your neighborhood and city name",
			"Phone number and exact house address stay in an isolated private record",
			"Only the single worker you accept receives arrival contact details"
		],
		questionUr: "کیا میرا فون نمبر اور گھر کا پتہ سب کو نظر آتا ہے؟",
		answerUr: "نہیں۔ کام پوسٹ کرتے وقت قریبی کاریگروں کو صرف آپ کا علاقہ، کام کی تفصیل اور پیش کردہ قیمت نظر آتی ہے۔ آپ کا مکمل پتہ اور فون نمبر صرف اسی کاریگر کو دکھایا جاتا ہے جس کی آفر آپ قبول کرتے ہیں۔",
		highlightsUr: [
			"عوامی فہرست میں صرف محلہ یا علاقے کا نام ظاہر ہوتا ہے",
			"فون نمبر اور گھر کا مکمل پتہ محفوظ پرائیویٹ ریکارڈ میں رہتا ہے",
			"صرف منظور شدہ کاریگر کو ہی رابطہ اور پتہ دکھایا جاتا ہے"
		]
	},
	{
		id: "faq-cnic-verification-arrival-pin",
		category: "booking",
		questionEn: "How do CNIC verification and the 4-digit arrival PIN keep visits safe?",
		answerEn: "Every household and skilled worker account requires name, phone, email, and CNIC Front & Back verification reviewed by Kaam safety staff. Once you accept a bid, a unique 4-digit arrival PIN is generated on your booking card—the worker enters this PIN at your doorstep to officially start work.",
		highlightsEn: [
			"Mandatory CNIC front and back checks reviewed in the Staff Moderation Console",
			"4-digit doorstep arrival PIN verifies the right technician before work starts",
			"Verified worker certification badges appear directly on public profiles"
		],
		questionUr: "شناختی کارڈ (CNIC) کی تصدیق اور 4 ہندسوں کا ارائیول پِن حفاظت کیسے یقینی بناتے ہیں؟",
		answerUr: "ہر صارف اور کاریگر اکاؤنٹ کے لیے نام، فون، ای میل اور شناختی کارڈ کے دونوں اطراف کی تصدیق لازمی ہے۔ آفر منظور ہونے پر آپ کے آرڈر کارڈ پر 4 ہندسوں کا خاص ارائیول پِن بنتا ہے جو کاریگر کام شروع کرنے سے پہلے دروازے پر درج کرتا ہے۔",
		highlightsUr: [
			"سیفٹی ٹیم کی جانب سے شناختی کارڈ کی لازمی جانچ پڑتال",
			"کام شروع کرنے سے پہلے دروازے پر 4 ہندسوں کے پِن کی تصدیق",
			"تصدیق شدہ کاریگر بیجز براہ راست پروفائل پر نظر آتے ہیں"
		]
	},
	{
		id: "faq-worker-registration-kyc",
		category: "booking",
		questionEn: "How can skilled workers join Kaam and receive local job alerts?",
		answerEn: "Create an account via \"Join as a Skilled Worker\", select your trades, set your base rate and neighborhood coverage, and switch Worker Mode Online. You receive real-time push alerts (FCM) whenever matching tasks or direct Inbox requests arrive in your city area.",
		highlightsEn: [
			"Publish your trade specialties, experience years, and starting Rupee rate",
			"Toggle Online / Offline availability and opt-in live GPS sharing anytime",
			"Get real-time FCM alerts for new area jobs and direct Inbox offers"
		],
		questionUr: "ہنرمند کاریگر کام (Kaam) میں کیسے شامل ہو سکتے ہیں اور قریبی کام کے الرٹس کیسے پائیں؟",
		answerUr: "\"بطور کاریگر شامل ہوں\" کے ذریعے اکاؤنٹ بنائیں، اپنا ہنر، بنیادی ریٹ اور علاقہ منتخب کریں اور ورکر موڈ آن لائن کریں۔ آپ کے علاقے میں نیا کام پوسٹ ہوتے ہی یا ان باکس میں آفر آنے پر آپ کو فوری الرٹ ملتا ہے۔",
		highlightsUr: [
			"اپنے ہنر، تجربے اور بنیادی ریٹ کے ساتھ مکمل پروفائل شائع کریں",
			"کسی بھی وقت آن لائن یا آف لائن ہونے اور لائیو لوکیشن شیئر کرنے کا اختیار",
			"اپنے شہر اور علاقے کے نئے کاموں کے فوری نوٹیفکیشن حاصل کریں"
		],
		action: {
			target: "worker_signup",
			labelEn: "Register as a Worker",
			labelUr: "بطور کاریگر رجسٹر ہوں"
		}
	},
	{
		id: "faq-naming-your-price",
		category: "payment",
		questionEn: "How does naming my price and paying work?",
		answerEn: "You set the initial offer in Rupees based on the typical range shown for your trade. Workers can accept your price, submit a counter-bid with their ETA, or agree on a Custom Offer in your Inbox if additional materials or repairs are needed. You only pay the agreed Rupee amount directly once the work is completed to your satisfaction—with zero hidden platform fees.",
		highlightsEn: [
			"See typical Rupee ranges per trade before posting your starting budget",
			"Compare bids side-by-side by proposed price, arrival ETA, and star rating",
			"Pay the agreed Rupee total directly via Cash, JazzCash, Easypaisa, or Bank Transfer"
		],
		questionUr: "اپنی قیمت طے کرنے اور ادائیگی کا طریقہ کار کیا ہے؟",
		answerUr: "آپ اپنی سروس کے مطابق روپے میں ابتدائی قیمت مقرر کرتے ہیں۔ کاریگر آپ کی قیمت قبول کر سکتے ہیں یا ان باکس میں کسٹم آفر کے ذریعے حتمی قیمت طے کر سکتے ہیں۔ کام مکمل ہونے پر آپ طے شدہ رقم براہ راست ادا کرتے ہیں—کوئی پوشیدہ فیس نہیں۔",
		highlightsUr: [
			"بجٹ لکھنے سے پہلے ہر سروس کی عام قیمتوں کا اندازہ دیکھیں",
			"آفرز کو قیمت، آمد کے وقت اور ریٹنگ کے مطابق موازنہ کریں",
			"کیش، جیز کیش، ایزی پیسہ یا بینک ٹرانسفر کے ذریعے براہ راست ادائیگی کریں"
		]
	},
	{
		id: "faq-zero-commission-earnings",
		category: "payment",
		questionEn: "Are there any middleman markups or platform commission fees?",
		answerEn: "No. Kaam charges 0% platform commission—100% of the agreed Rupee amount goes directly from the customer to the worker. Once finished, both parties confirm completion and a clean digital receipt is generated with full Completed Works & Earnings records.",
		highlightsEn: [
			"0% commission and zero middleman markups on every job",
			"Downloadable digital job receipt showing agreed tasks and payment method",
			"Workers track real monthly and lifetime paid earnings in their profile"
		],
		questionUr: "کیا کام (Kaam) پر کوئی ایجنٹ کمیشن یا پلیٹ فارم فیس کٹتی ہے؟",
		answerUr: "نہیں۔ کام پر پلیٹ فارم کمیشن صفر فیصد ہے—طے شدہ پوری رقم صارف براہ راست کاریگر کو ادا کرتا ہے۔ کام مکمل ہونے پر دونوں فریق تصدیق کرتے ہیں اور مکمل کام و آمدنی کے ریکارڈ کے ساتھ ڈیجیٹل رسید تیار ہو جاتی ہے۔",
		highlightsUr: [
			"ہر کام پر صفر فیصد کمیشن اور کوئی ایجنٹ منافع نہیں",
			"مکمل شدہ کاموں اور ادائیگی کے طریقے کی واضح ڈیجیٹل رسید",
			"کاریگر اپنے پروفائل میں ماہانہ اور مجموعی آمدنی کا ریکارڈ دیکھ سکتے ہیں"
		]
	},
	{
		id: "faq-materials-and-scope",
		category: "payment",
		questionEn: "What if the work needs extra spare parts or takes longer than expected?",
		answerEn: "If the worker inspects the job and identifies required spare parts or extra scope, both of you can agree on an updated Custom Offer inside Inbox with the revised Rupee total before any extra work begins—so there are never surprise charges at the door.",
		highlightsEn: [
			"Workers explain spare part or material needs before buying anything",
			"Send or accept a revised Custom Offer in Inbox with updated scope and price",
			"Extra work starts only after both client and worker confirm the offer"
		],
		questionUr: "اگر کام کے دوران اضافی پرزوں یا زیادہ وقت کی ضرورت ہو تو کیا ہوگا؟",
		answerUr: "اگر معائنے کے بعد اضافی پرزوں یا کام کی ضرورت ہو تو آپ اور کاریگر اضافی کام شروع کرنے سے پہلے ان باکس میں نئی کسٹم آفر پر اتفاق کر سکتے ہیں تاکہ بعد میں کوئی غیر متوقع خرچ نہ ہو۔",
		highlightsUr: [
			"خریداری سے پہلے اضافی پرزوں کی قیمت صارف کے سامنے واضح کی جاتی ہے",
			"ان باکس میں نظرثانی شدہ کسٹم آفر کے ذریعے نئی قیمت طے کی جاتی ہے",
			"دونوں فریقوں کی منظوری کے بغیر کوئی اضافی کام شروع نہیں ہوتا"
		]
	},
	{
		id: "faq-live-tracking-progress",
		category: "service",
		questionEn: "How do I track the worker and service progress once booked?",
		answerEn: "After accepting an offer, your order moves through four clear stages: Pending, Accepted, In Progress, and Completed. You can view the worker’s distance and location on the live neighborhood map, message them anytime in Inbox, and verify each checklist item before marking the job complete.",
		highlightsEn: [
			"Real-time status tracker: Pending -> Accepted -> In Progress -> Completed",
			"Live neighborhood Google Map showing active route, distance (km), and ETA",
			"Instant notifications when a worker accepts or starts traveling to you"
		],
		questionUr: "بکنگ کے بعد کاریگر اور کام کی پیشرفت کو کیسے ٹریک کیا جائے؟",
		answerUr: "آفر قبول کرنے کے بعد آپ کا آرڈر واضح مراحل (زیرِ التواء، منظور شدہ، کام جاری، مکمل) سے گزرتا ہے۔ آپ لائیو نقشے پر کاریگر کا فاصلہ دیکھ سکتے ہیں، ان باکس میں بات کر سکتے ہیں اور کام مکمل ہونے کی تصدیق کر سکتے ہیں۔",
		highlightsUr: [
			"چار واضح مراحل: زیرِ التواء، منظور شدہ، کام جاری، مکمل",
			"لائیو نقشے پر کاریگر کا راستہ، فاصلہ اور آمد کا اندازاً وقت",
			"کاریگر کے قبول کرنے یا روانہ ہونے پر فوری اطلاع"
		],
		action: {
			target: "coverage_map",
			labelEn: "Explore Coverage Map",
			labelUr: "علاقائی نقشہ دیکھیں"
		}
	},
	{
		id: "faq-inbox-photos-voice",
		category: "service",
		questionEn: "Can I send repair photos or voice notes to the worker in Inbox?",
		answerEn: "Yes. Inside the direct Inbox conversation stream, households and workers can exchange text messages, attach repair/site photos, send quick voice notes, and agree on structured Custom Offers—making explanations easy in English or Urdu.",
		highlightsEn: [
			"Real-time conversation threads between client and assigned/messaged worker",
			"Share quick site photos and audio voice notes for clearer estimates",
			"Keep every agreed price change documented inside the same thread"
		],
		questionUr: "کیا میں ان باکس میں مرمت کی تصاویر یا وائس نوٹ بھیج سکتا ہوں؟",
		answerUr: "جی ہاں۔ ان باکس چیٹ میں صارفین اور کاریگر تحریری پیغامات کے ساتھ کام کی تصاویر اور وائس نوٹس شیئر کر سکتے ہیں اور کسٹم آفر پر بات کر سکتے ہیں تاکہ کام سمجھانا آسان ہو۔",
		highlightsUr: [
			"صارف اور کاریگر کے درمیان فوری لائیو چیٹ سہولت",
			"درست تخمینے کے لیے کام کی تصاویر اور وائس نوٹس بھیجنے کا آپشن",
			"قیمت اور کام کی تمام تبدیلیاں ایک ہی چیٹ میں محفوظ رہتی ہیں"
		]
	},
	{
		id: "faq-custom-service-cancel",
		category: "service",
		questionEn: "Can I book a custom task, cancel a request, or report an issue?",
		answerEn: "Yes. Choose \"Other\" in the task builder to pick additional trades like Solar Technician, Appliance Repair, or Car Detailing—or type any custom service name. If your plans change, cancel any pending request before work starts, leave a verified star review after completion, or message Kaam Safety Staff anytime via Contact Us.",
		highlightsEn: [
			"Book 8+ specialized presets or any custom service name under Other",
			"Cancel any open request before work begins with one click",
			"Leave verified 1–5 star ratings or escalate disputes directly to Kaam staff"
		],
		questionUr: "کیا میں کسٹم کام بک کر سکتا ہوں، درخواست منسوخ کر سکتا ہوں یا شکایت درج کروا سکتا ہوں؟",
		answerUr: "جی ہاں۔ \"دیگر خدمات\" میں سولر ٹیکنیشن، اپلائنس ریپیئر یا کوئی بھی کسٹم سروس درج کریں۔ کام شروع ہونے سے پہلے آپ زیرِ التواء درخواست منسوخ کر سکتے ہیں، کام کے بعد ریویو دے سکتے ہیں یا کسی مسئلے کی صورت میں رابطہ صفحے سے سیفٹی ٹیم کو شکایت بھیج سکتے ہیں۔",
		highlightsUr: [
			"دیگر خدمات کے تحت 8 سے زائد مخصوص یا کوئی بھی کسٹم کام شامل کریں",
			"کام شروع ہونے سے پہلے کسی بھی وقت درخواست منسوخ کریں",
			"تکمیل کے بعد 1 سے 5 اسٹار ریویو دیں یا سیفٹی ٹیم سے براہ راست رابطہ کریں"
		],
		action: {
			target: "contact",
			labelEn: "Contact Support & Safety",
			labelUr: "سپورٹ اور سیفٹی سے رابطہ"
		}
	}
];
// src/components/LandingFaqSection.tsx
var _jsxFileName$8 = "/app/applet/src/components/LandingFaqSection.tsx";
function LandingFaqSection({ language, t, onPostTask, onNavigate }) {
	const [category, setCategory] = useState("all");
	const [searchQuery, setSearchQuery] = useState("");
	const [expandedIds, setExpandedIds] = useState([LANDING_FAQ_ITEMS[0].id]);
	useEffect(() => {
		const schemaId = "kaam-faq-jsonld";
		let scriptEl = document.getElementById(schemaId);
		if (!scriptEl) {
			scriptEl = document.createElement("script");
			scriptEl.id = schemaId;
			scriptEl.type = "application/ld+json";
			document.head.appendChild(scriptEl);
		}
		scriptEl.textContent = JSON.stringify(buildFaqPageJsonLd(LANDING_FAQ_ITEMS, language));
	}, [language]);
	const counts = getFaqCategoryCounts(LANDING_FAQ_ITEMS);
	const visibleItems = searchAndFilterFaqItems(LANDING_FAQ_ITEMS, category, searchQuery, language);
	const allExpanded = areAllFaqItemsExpanded(visibleItems, expandedIds);
	const categoryTabs = [
		{
			id: "all",
			label: t.faqFilterAll,
			count: counts.all
		},
		{
			id: "booking",
			label: t.faqFilterBooking,
			count: counts.booking
		},
		{
			id: "payment",
			label: t.faqFilterPayment,
			count: counts.payment
		},
		{
			id: "service",
			label: t.faqFilterService,
			count: counts.service
		}
	];
	const handleCategoryChange = (nextCategory) => {
		setCategory(nextCategory);
		const filtered = searchAndFilterFaqItems(LANDING_FAQ_ITEMS, nextCategory, searchQuery, language);
		if (filtered.length > 0 && !filtered.some((item) => expandedIds.includes(item.id))) setExpandedIds((prev) => [...prev, filtered[0].id]);
	};
	const handleToggleItem = (id) => {
		setExpandedIds((prev) => toggleAccordionItemId(prev, id, true));
	};
	const handleToggleExpandAll = () => {
		if (visibleItems.length === 0) return;
		const visibleIdSet = new Set(visibleItems.map((item) => item.id));
		if (allExpanded) setExpandedIds((prev) => prev.filter((id) => !visibleIdSet.has(id)));
		else setExpandedIds((prev) => Array.from(/* @__PURE__ */ new Set([...prev, ...visibleItems.map((i) => i.id)])));
	};
	const handleResetFilters = () => {
		setCategory("all");
		setSearchQuery("");
		setExpandedIds([LANDING_FAQ_ITEMS[0].id]);
	};
	const handleActionClick = (target) => {
		if (target === "post_task") {
			onPostTask();
			return;
		}
		if (target === "worker_signup") {
			if (onNavigate) onNavigate("/signup");
			else window.location.href = "/signup";
			return;
		}
		if (target === "contact") {
			if (onNavigate) onNavigate("/contact");
			else window.location.href = "/contact";
			return;
		}
		if (target === "coverage_map") {
			const mapEl = document.getElementById("coverage-map");
			if (mapEl) mapEl.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
		}
	};
	const getActionHref = (target) => {
		if (target === "post_task") return "/app?post=1";
		if (target === "worker_signup") return "/signup";
		if (target === "contact") return "/contact";
		return "#coverage-map";
	};
	return /* @__PURE__ */ jsxDEV("section", {
		id: "faq",
		dir: language === "ur" ? "rtl" : "ltr",
		className: "scroll-mt-16 bg-white border-t border-slate-200 py-14 lg:py-16",
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "max-w-7xl mx-auto px-6",
			children: /* @__PURE__ */ jsxDEV("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "lg:col-span-4 lg:sticky lg:top-24 space-y-6",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-2.5",
						children: [
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-sm font-semibold text-teal-700",
								children: t.faqEyebrow
							}, void 0, false, {
								fileName: _jsxFileName$8,
								lineNumber: 142,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("h2", {
								className: `text-3xl font-bold tracking-tight text-slate-900 text-balance ${language === "ur" ? "font-urdu leading-[1.65]" : ""}`,
								children: t.faqHeading
							}, void 0, false, {
								fileName: _jsxFileName$8,
								lineNumber: 143,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: `text-sm text-slate-600 leading-relaxed ${language === "ur" ? "font-urdu leading-[1.75]" : ""}`,
								children: t.faqSubheading
							}, void 0, false, {
								fileName: _jsxFileName$8,
								lineNumber: 150,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$8,
						lineNumber: 141,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "bg-[#FAFAF9] border border-slate-200 rounded-2xl p-5 space-y-4",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ jsxDEV("p", {
								className: `text-sm font-semibold text-slate-900 ${language === "ur" ? "font-urdu leading-[1.6]" : ""}`,
								children: language === "ur" ? "مزید رہنمائی یا براہ راست مدد چاہیے؟" : "Need direct help or ready to hire?"
							}, void 0, false, {
								fileName: _jsxFileName$8,
								lineNumber: 161,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("p", {
								className: `text-xs text-slate-600 leading-relaxed ${language === "ur" ? "font-urdu leading-[1.7]" : ""}`,
								children: t.faqCtaPrompt
							}, void 0, false, {
								fileName: _jsxFileName$8,
								lineNumber: 170,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$8,
							lineNumber: 160,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-col sm:flex-row lg:flex-col gap-2.5",
							children: [/* @__PURE__ */ jsxDEV("a", {
								href: "/app?post=1",
								onClick: (e) => {
									e.preventDefault();
									onPostTask();
								},
								className: "inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700",
								children: [/* @__PURE__ */ jsxDEV("span", { children: t.heroPrimaryCta }, void 0, false, {
									fileName: _jsxFileName$8,
									lineNumber: 188,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV(ArrowRight, { className: `w-4 h-4 ${language === "ur" ? "rotate-180" : ""}` }, void 0, false, {
									fileName: _jsxFileName$8,
									lineNumber: 189,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$8,
								lineNumber: 180,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("a", {
								href: "/contact",
								onClick: (e) => {
									e.preventDefault();
									handleActionClick("contact");
								},
								className: "inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:border-teal-700 rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700",
								children: /* @__PURE__ */ jsxDEV("span", { children: t.navContact }, void 0, false, {
									fileName: _jsxFileName$8,
									lineNumber: 199,
									columnNumber: 19
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$8,
								lineNumber: 191,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$8,
							lineNumber: 179,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$8,
						lineNumber: 159,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$8,
					lineNumber: 140,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "lg:col-span-8 space-y-5",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ jsxDEV("div", {
							role: "tablist",
							"aria-label": "FAQ categories",
							className: "grid grid-cols-2 sm:inline-flex sm:flex-wrap items-center gap-1 p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl w-full sm:w-auto",
							children: categoryTabs.map((tab) => {
								const active = category === tab.id;
								return /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									role: "tab",
									"aria-selected": active,
									onClick: () => handleCategoryChange(tab.id),
									className: `px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 inline-flex items-center justify-center sm:justify-start gap-1.5 ${active ? "bg-white text-teal-800 border border-slate-200 shadow-xs" : "text-slate-600 hover:text-slate-900"} ${language === "ur" ? "font-urdu" : ""}`,
									children: [/* @__PURE__ */ jsxDEV("span", { children: tab.label }, void 0, false, {
										fileName: _jsxFileName$8,
										lineNumber: 229,
										columnNumber: 23
									}, this), /* @__PURE__ */ jsxDEV("span", {
										className: `font-mono-tabular text-[11px] ${active ? "text-teal-700" : "text-slate-400"}`,
										children: [
											"(",
											tab.count,
											")"
										]
									}, void 0, true, {
										fileName: _jsxFileName$8,
										lineNumber: 230,
										columnNumber: 23
									}, this)]
								}, tab.id, true, {
									fileName: _jsxFileName$8,
									lineNumber: 217,
									columnNumber: 21
								}, this);
							})
						}, void 0, false, {
							fileName: _jsxFileName$8,
							lineNumber: 209,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-col sm:flex-row sm:items-center gap-2.5",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "relative flex-1",
								children: [
									/* @__PURE__ */ jsxDEV("label", {
										htmlFor: "landing-faq-search",
										className: "sr-only",
										children: t.faqSearchPlaceholder
									}, void 0, false, {
										fileName: _jsxFileName$8,
										lineNumber: 245,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ jsxDEV(Search, {
										"aria-hidden": "true",
										className: `w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 pointer-events-none ${language === "ur" ? "right-3.5" : "left-3.5"}`
									}, void 0, false, {
										fileName: _jsxFileName$8,
										lineNumber: 248,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ jsxDEV("input", {
										id: "landing-faq-search",
										type: "search",
										value: searchQuery,
										onChange: (e) => setSearchQuery(e.target.value),
										placeholder: t.faqSearchPlaceholder,
										className: `w-full min-h-[44px] bg-[#FAFAF9] border border-slate-200 focus:border-teal-700 focus:bg-white rounded-xl py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none transition-colors ${language === "ur" ? "pr-10 pl-10 font-urdu text-right" : "pl-10 pr-10"}`
									}, void 0, false, {
										fileName: _jsxFileName$8,
										lineNumber: 254,
										columnNumber: 19
									}, this),
									searchQuery.trim().length > 0 && /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => setSearchQuery(""),
										"aria-label": t.faqSearchClear,
										className: `absolute top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-colors ${language === "ur" ? "left-1.5" : "right-1.5"}`,
										children: /* @__PURE__ */ jsxDEV(X, { className: "w-4 h-4" }, void 0, false, {
											fileName: _jsxFileName$8,
											lineNumber: 273,
											columnNumber: 23
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName$8,
										lineNumber: 265,
										columnNumber: 21
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$8,
								lineNumber: 244,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: handleToggleExpandAll,
								disabled: visibleItems.length === 0,
								className: `min-h-[44px] px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 bg-[#FAFAF9] hover:bg-white hover:border-teal-700 text-slate-700 hover:text-teal-800 transition-colors whitespace-nowrap shrink-0 disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${language === "ur" ? "font-urdu" : ""}`,
								children: allExpanded ? t.faqCollapseAll : t.faqExpandAll
							}, void 0, false, {
								fileName: _jsxFileName$8,
								lineNumber: 278,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$8,
							lineNumber: 243,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$8,
						lineNumber: 207,
						columnNumber: 13
					}, this), visibleItems.length === 0 ? /* @__PURE__ */ jsxDEV("div", {
						className: "border border-slate-200 rounded-2xl bg-[#FAFAF9] p-8 text-center space-y-3",
						children: [
							/* @__PURE__ */ jsxDEV(CircleQuestionMark, {
								className: "w-7 h-7 text-slate-400 mx-auto",
								"aria-hidden": "true"
							}, void 0, false, {
								fileName: _jsxFileName$8,
								lineNumber: 293,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ jsxDEV("p", {
									className: `text-base font-bold text-slate-900 ${language === "ur" ? "font-urdu" : ""}`,
									children: t.faqNoMatchesTitle
								}, void 0, false, {
									fileName: _jsxFileName$8,
									lineNumber: 295,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("p", {
									className: `text-sm text-slate-600 ${language === "ur" ? "font-urdu leading-[1.7]" : ""}`,
									children: t.faqNoMatchesDesc
								}, void 0, false, {
									fileName: _jsxFileName$8,
									lineNumber: 302,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$8,
								lineNumber: 294,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: handleResetFilters,
								className: `inline-flex items-center justify-center px-4 py-2 min-h-[40px] text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors ${language === "ur" ? "font-urdu" : ""}`,
								children: t.faqNoMatchesReset
							}, void 0, false, {
								fileName: _jsxFileName$8,
								lineNumber: 310,
								columnNumber: 17
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$8,
						lineNumber: 292,
						columnNumber: 15
					}, this) : /* @__PURE__ */ jsxDEV("div", {
						"data-testid": "faq-accordion-list",
						className: "divide-y divide-slate-200 border border-slate-200 rounded-2xl bg-[#FAFAF9] overflow-hidden",
						children: visibleItems.map((item, idx) => {
							const isOpen = expandedIds.includes(item.id);
							const panelId = `${item.id}-panel`;
							const buttonId = `${item.id}-button`;
							const question = language === "ur" ? item.questionUr : item.questionEn;
							const answer = language === "ur" ? item.answerUr : item.answerEn;
							const highlights = language === "ur" ? item.highlightsUr : item.highlightsEn;
							const actionLabel = item.action ? language === "ur" ? item.action.labelUr : item.action.labelEn : "";
							const categoryLabel = item.category === "booking" ? t.faqFilterBooking : item.category === "payment" ? t.faqFilterPayment : t.faqFilterService;
							const itemNumber = String(idx + 1).padStart(2, "0");
							return /* @__PURE__ */ jsxDEV("div", {
								className: `transition-colors duration-150 ${isOpen ? "bg-white" : "bg-[#FAFAF9]"}`,
								children: [/* @__PURE__ */ jsxDEV("h3", { children: /* @__PURE__ */ jsxDEV("button", {
									id: buttonId,
									type: "button",
									"aria-expanded": isOpen,
									"aria-controls": panelId,
									onClick: () => handleToggleItem(item.id),
									className: `w-full px-6 py-5 flex items-start justify-between gap-4 hover:bg-white transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-teal-700 ${language === "ur" ? "text-right" : "text-left"}`,
									children: [/* @__PURE__ */ jsxDEV("div", {
										className: "space-y-1.5 min-w-0",
										children: [/* @__PURE__ */ jsxDEV("div", {
											className: "flex items-center gap-2 text-xs text-slate-500",
											children: [
												/* @__PURE__ */ jsxDEV("span", {
													className: "font-mono-tabular font-semibold text-teal-700",
													children: itemNumber
												}, void 0, false, {
													fileName: _jsxFileName$8,
													lineNumber: 365,
													columnNumber: 31
												}, this),
												/* @__PURE__ */ jsxDEV("span", {
													"aria-hidden": "true",
													children: "·"
												}, void 0, false, {
													fileName: _jsxFileName$8,
													lineNumber: 368,
													columnNumber: 31
												}, this),
												/* @__PURE__ */ jsxDEV("span", {
													className: `font-medium text-teal-700 ${language === "ur" ? "font-urdu" : ""}`,
													children: categoryLabel
												}, void 0, false, {
													fileName: _jsxFileName$8,
													lineNumber: 369,
													columnNumber: 31
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName$8,
											lineNumber: 364,
											columnNumber: 29
										}, this), /* @__PURE__ */ jsxDEV("span", {
											className: `block text-base sm:text-[17px] font-bold text-slate-900 ${language === "ur" ? "font-urdu leading-[1.55]" : "leading-snug"}`,
											children: question
										}, void 0, false, {
											fileName: _jsxFileName$8,
											lineNumber: 377,
											columnNumber: 29
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$8,
										lineNumber: 363,
										columnNumber: 27
									}, this), /* @__PURE__ */ jsxDEV("span", {
										"aria-hidden": "true",
										className: `w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-colors ${isOpen ? "bg-teal-50 text-teal-700" : "text-slate-500"}`,
										children: /* @__PURE__ */ jsxDEV(ChevronDown, { className: `w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}` }, void 0, false, {
											fileName: _jsxFileName$8,
											lineNumber: 391,
											columnNumber: 29
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName$8,
										lineNumber: 385,
										columnNumber: 27
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$8,
									lineNumber: 353,
									columnNumber: 25
								}, this) }, void 0, false, {
									fileName: _jsxFileName$8,
									lineNumber: 352,
									columnNumber: 23
								}, this), /* @__PURE__ */ jsxDEV("div", {
									id: panelId,
									role: "region",
									"aria-labelledby": buttonId,
									"aria-hidden": !isOpen,
									className: `grid transition-[grid-template-rows,opacity] duration-200 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100 visible" : "grid-rows-[0fr] opacity-0 invisible pointer-events-none"}`,
									children: /* @__PURE__ */ jsxDEV("div", {
										className: "overflow-hidden",
										children: /* @__PURE__ */ jsxDEV("div", {
											className: "px-6 pb-6 pt-1 space-y-4 max-w-3xl",
											children: [
												/* @__PURE__ */ jsxDEV("p", {
													className: `text-sm text-slate-700 leading-relaxed ${language === "ur" ? "font-urdu leading-[1.8]" : ""}`,
													children: answer
												}, void 0, false, {
													fileName: _jsxFileName$8,
													lineNumber: 413,
													columnNumber: 29
												}, this),
												highlights && highlights.length > 0 && /* @__PURE__ */ jsxDEV("ul", {
													className: "space-y-2 pt-3 border-t border-slate-200/80",
													children: highlights.map((point) => /* @__PURE__ */ jsxDEV("li", {
														className: `flex items-start gap-2.5 text-sm text-slate-700 ${language === "ur" ? "font-urdu leading-[1.7]" : ""}`,
														children: [/* @__PURE__ */ jsxDEV(CircleCheck, {
															"aria-hidden": "true",
															className: "w-4 h-4 text-teal-700 shrink-0 mt-0.5"
														}, void 0, false, {
															fileName: _jsxFileName$8,
															lineNumber: 430,
															columnNumber: 37
														}, this), /* @__PURE__ */ jsxDEV("span", { children: point }, void 0, false, {
															fileName: _jsxFileName$8,
															lineNumber: 434,
															columnNumber: 37
														}, this)]
													}, point, true, {
														fileName: _jsxFileName$8,
														lineNumber: 424,
														columnNumber: 35
													}, this))
												}, void 0, false, {
													fileName: _jsxFileName$8,
													lineNumber: 422,
													columnNumber: 31
												}, this),
												item.action && actionLabel && /* @__PURE__ */ jsxDEV("div", {
													className: "pt-1",
													children: /* @__PURE__ */ jsxDEV("a", {
														href: getActionHref(item.action.target),
														tabIndex: isOpen ? 0 : -1,
														onClick: (e) => {
															e.preventDefault();
															handleActionClick(item.action.target);
														},
														className: `inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800 hover:underline underline-offset-4 transition-colors ${language === "ur" ? "font-urdu" : ""}`,
														children: [/* @__PURE__ */ jsxDEV("span", { children: actionLabel }, void 0, false, {
															fileName: _jsxFileName$8,
															lineNumber: 453,
															columnNumber: 35
														}, this), /* @__PURE__ */ jsxDEV(ArrowRight, { className: `w-4 h-4 ${language === "ur" ? "rotate-180" : ""}` }, void 0, false, {
															fileName: _jsxFileName$8,
															lineNumber: 454,
															columnNumber: 35
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName$8,
														lineNumber: 442,
														columnNumber: 33
													}, this)
												}, void 0, false, {
													fileName: _jsxFileName$8,
													lineNumber: 441,
													columnNumber: 31
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName$8,
											lineNumber: 412,
											columnNumber: 27
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName$8,
										lineNumber: 411,
										columnNumber: 25
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName$8,
									lineNumber: 400,
									columnNumber: 23
								}, this)]
							}, item.id, true, {
								fileName: _jsxFileName$8,
								lineNumber: 346,
								columnNumber: 21
							}, this);
						})
					}, void 0, false, {
						fileName: _jsxFileName$8,
						lineNumber: 321,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$8,
					lineNumber: 206,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$8,
				lineNumber: 138,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName$8,
			lineNumber: 137,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$8,
		lineNumber: 132,
		columnNumber: 5
	}, this);
}
// src/components/TradeIcon.tsx
var _jsxFileName$7 = "/app/applet/src/components/TradeIcon.tsx";
function TradeIcon({ trade, className = "w-5 h-5" }) {
	switch (trade) {
		case "plumber": return /* @__PURE__ */ jsxDEV(Droplets, {
			className,
			"aria-hidden": "true"
		}, void 0, false, {
			fileName: _jsxFileName$7,
			lineNumber: 23,
			columnNumber: 14
		}, this);
		case "carpenter": return /* @__PURE__ */ jsxDEV(Hammer, {
			className,
			"aria-hidden": "true"
		}, void 0, false, {
			fileName: _jsxFileName$7,
			lineNumber: 25,
			columnNumber: 14
		}, this);
		case "cleaner": return /* @__PURE__ */ jsxDEV(Sparkles, {
			className,
			"aria-hidden": "true"
		}, void 0, false, {
			fileName: _jsxFileName$7,
			lineNumber: 27,
			columnNumber: 14
		}, this);
		case "ironer": return /* @__PURE__ */ jsxDEV(Shirt, {
			className,
			"aria-hidden": "true"
		}, void 0, false, {
			fileName: _jsxFileName$7,
			lineNumber: 29,
			columnNumber: 14
		}, this);
		case "electrician": return /* @__PURE__ */ jsxDEV(Zap, {
			className,
			"aria-hidden": "true"
		}, void 0, false, {
			fileName: _jsxFileName$7,
			lineNumber: 31,
			columnNumber: 14
		}, this);
		case "painter": return /* @__PURE__ */ jsxDEV(Paintbrush, {
			className,
			"aria-hidden": "true"
		}, void 0, false, {
			fileName: _jsxFileName$7,
			lineNumber: 33,
			columnNumber: 14
		}, this);
		case "ac_repair": return /* @__PURE__ */ jsxDEV(ThermometerSnowflake, {
			className,
			"aria-hidden": "true"
		}, void 0, false, {
			fileName: _jsxFileName$7,
			lineNumber: 35,
			columnNumber: 14
		}, this);
		case "other": return /* @__PURE__ */ jsxDEV(Layers, {
			className,
			"aria-hidden": "true"
		}, void 0, false, {
			fileName: _jsxFileName$7,
			lineNumber: 37,
			columnNumber: 14
		}, this);
		default: return /* @__PURE__ */ jsxDEV(HardHat, {
			className,
			"aria-hidden": "true"
		}, void 0, false, {
			fileName: _jsxFileName$7,
			lineNumber: 40,
			columnNumber: 14
		}, this);
	}
}
// src/media/worker_fixing_ac.mp4
var worker_fixing_ac_default = "/assets/worker_fixing_ac-BiLOlaLw.mp4";
// src/pages/LandingPage.tsx
var _jsxFileName$6 = "/app/applet/src/pages/LandingPage.tsx";
var ServiceCoverageMapSection = lazy(() => import("./assets/ServiceCoverageMapSection-CyRtOlyJ.js").then((m) => ({ default: m.ServiceCoverageMapSection })));
function LandingPage({ navigate, onSelectService, onBookLocation }) {
	const { language, t } = useLanguage();
	const { occasionTheme, themeDef } = useTheme();
	const heroVideoRef = useRef(null);
	const belowFoldTriggerRef = useRef(null);
	const [mountBelowFold, setMountBelowFold] = useState(false);
	const publicBase = "/";
	useEffect(() => {
		let done = false;
		const activate = () => {
			if (!done) {
				done = true;
				setMountBelowFold(true);
			}
		};
		const el = belowFoldTriggerRef.current;
		let observer;
		if (el && typeof IntersectionObserver !== "undefined") {
			observer = new IntersectionObserver((entries) => {
				if (entries.some((e) => e.isIntersecting)) {
					activate();
					observer?.disconnect();
				}
			}, { rootMargin: "500px 0px" });
			observer.observe(el);
		}
		const fallbackTimer = window.setTimeout(activate, 1800);
		return () => {
			observer?.disconnect();
			window.clearTimeout(fallbackTimer);
		};
	}, []);
	useEffect(() => {
		const prefersReducedMotion = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
		const video = heroVideoRef.current;
		if (!video || prefersReducedMotion) return;
		const ensurePlay = () => {
			video.defaultMuted = true;
			video.muted = true;
			video.playsInline = true;
			video.setAttribute("muted", "");
			video.setAttribute("playsinline", "");
			if (video.paused) video.play().catch(() => void 0);
		};
		ensurePlay();
		const handleVisibility = () => {
			if (document.visibilityState === "visible") ensurePlay();
		};
		document.addEventListener("visibilitychange", handleVisibility);
		return () => {
			document.removeEventListener("visibilitychange", handleVisibility);
		};
	}, []);
	return /* @__PURE__ */ jsxDEV("div", {
		className: "kaam-page-canvas text-slate-900",
		children: [
			/* @__PURE__ */ jsxDEV("section", {
				className: "relative overflow-hidden kaam-page-canvas border-b border-slate-200/70",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "absolute inset-0 pointer-events-none overflow-hidden",
					"aria-hidden": "true",
					children: [/* @__PURE__ */ jsxDEV("video", {
						ref: heroVideoRef,
						autoPlay: true,
						loop: true,
						muted: true,
						playsInline: true,
						preload: "metadata",
						disablePictureInPicture: true,
						disableRemotePlayback: true,
						onCanPlay: () => {
							const prefersReducedMotion = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
							const v = heroVideoRef.current;
							if (v && v.paused && !prefersReducedMotion) {
								v.muted = true;
								v.play().catch(() => void 0);
							}
						},
						className: "absolute inset-0 w-full h-full object-cover opacity-45",
						children: [/* @__PURE__ */ jsxDEV("source", {
							src: worker_fixing_ac_default,
							type: "video/mp4"
						}, void 0, false, {
							fileName: _jsxFileName$6,
							lineNumber: 139,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("source", {
							src: `${publicBase}assets/aistudio/Worker_fixing_air_conditioner_8c54fa0c_d1cbbe0a.mp4`,
							type: "video/mp4"
						}, void 0, false, {
							fileName: _jsxFileName$6,
							lineNumber: 140,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$6,
						lineNumber: 118,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 kaam-hero-veil" }, void 0, false, {
						fileName: _jsxFileName$6,
						lineNumber: 145,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$6,
					lineNumber: 114,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-16 sm:pt-20 lg:pt-24 lg:pb-20",
					children: /* @__PURE__ */ jsxDEV("div", {
						className: "grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "lg:col-span-6 space-y-6 pt-2 sm:pt-4 lg:pt-8",
							children: [
								occasionTheme !== "simple" && /* @__PURE__ */ jsxDEV("div", {
									className: "inline-flex items-center gap-3 pr-3.5 py-1.5 pl-1.5 rounded-2xl bg-white/90 border border-slate-200/90 shadow-xs",
									children: [/* @__PURE__ */ jsxDEV(OccasionHeaderArtwork, { className: "border-0 bg-transparent p-0" }, void 0, false, {
										fileName: _jsxFileName$6,
										lineNumber: 153,
										columnNumber: 19
									}, this), /* @__PURE__ */ jsxDEV("div", {
										className: "text-xs leading-tight",
										children: [/* @__PURE__ */ jsxDEV("span", {
											className: "font-bold text-teal-800 block",
											children: language === "ur" ? themeDef.nameUr : themeDef.nameEn
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 155,
											columnNumber: 21
										}, this), /* @__PURE__ */ jsxDEV("span", {
											className: "text-slate-600",
											children: themeDef.visualSummaryEn
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 158,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$6,
										lineNumber: 154,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$6,
									lineNumber: 152,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ jsxDEV("h1", {
									className: `text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12] text-balance ${language === "ur" ? "font-urdu leading-[1.35]" : ""}`,
									children: t.heroHeadline
								}, void 0, false, {
									fileName: _jsxFileName$6,
									lineNumber: 162,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("p", {
									className: `text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl ${language === "ur" ? "font-urdu" : ""}`,
									children: t.heroSubheadline
								}, void 0, false, {
									fileName: _jsxFileName$6,
									lineNumber: 170,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("ol", {
									className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs bg-white/90 border border-slate-200 rounded-xl p-3",
									children: [
										/* @__PURE__ */ jsxDEV("li", {
											className: "flex items-start gap-2",
											children: [/* @__PURE__ */ jsxDEV("span", {
												className: "font-mono-tabular font-bold text-teal-700 shrink-0",
												children: "1."
											}, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 181,
												columnNumber: 17
											}, this), /* @__PURE__ */ jsxDEV("span", {
												className: "text-slate-700 font-medium",
												children: "Pick a trade & offer your Rupee budget"
											}, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 182,
												columnNumber: 17
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$6,
											lineNumber: 180,
											columnNumber: 15
										}, this),
										/* @__PURE__ */ jsxDEV("li", {
											className: "flex items-start gap-2",
											children: [/* @__PURE__ */ jsxDEV("span", {
												className: "font-mono-tabular font-bold text-teal-700 shrink-0",
												children: "2."
											}, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 185,
												columnNumber: 17
											}, this), /* @__PURE__ */ jsxDEV("span", {
												className: "text-slate-700 font-medium",
												children: "Verified workers near you send live bids"
											}, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 186,
												columnNumber: 17
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$6,
											lineNumber: 184,
											columnNumber: 15
										}, this),
										/* @__PURE__ */ jsxDEV("li", {
											className: "flex items-start gap-2",
											children: [/* @__PURE__ */ jsxDEV("span", {
												className: "font-mono-tabular font-bold text-teal-700 shrink-0",
												children: "3."
											}, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 189,
												columnNumber: 17
											}, this), /* @__PURE__ */ jsxDEV("span", {
												className: "text-slate-700 font-medium",
												children: "Share 4-digit arrival PIN & pay directly"
											}, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 190,
												columnNumber: 17
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$6,
											lineNumber: 188,
											columnNumber: 15
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$6,
									lineNumber: 179,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("div", {
									className: "flex flex-wrap items-center gap-3.5 pt-1",
									children: [/* @__PURE__ */ jsxDEV("a", {
										href: "/app?post=1",
										onClick: (e) => {
											e.preventDefault();
											navigate("/app", "post=1");
										},
										className: "inline-flex items-center gap-2 px-6 py-3.5 min-h-[46px] text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700",
										children: [/* @__PURE__ */ jsxDEV("span", { children: t.heroPrimaryCta }, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 203,
											columnNumber: 17
										}, this), /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-4 h-4" }, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 204,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$6,
										lineNumber: 195,
										columnNumber: 15
									}, this), /* @__PURE__ */ jsxDEV("a", {
										href: "/signup",
										onClick: (e) => {
											e.preventDefault();
											navigate("/signup");
										},
										className: "inline-flex items-center gap-2 px-5 py-3.5 min-h-[46px] text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:border-teal-700 rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700",
										children: t.heroSecondaryCta
									}, void 0, false, {
										fileName: _jsxFileName$6,
										lineNumber: 206,
										columnNumber: 15
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$6,
									lineNumber: 194,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("div", {
									className: "pt-5 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-700",
									children: [
										/* @__PURE__ */ jsxDEV("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ jsxDEV(BadgeCheck, { className: "w-4 h-4 text-teal-700 shrink-0" }, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 220,
												columnNumber: 17
											}, this), /* @__PURE__ */ jsxDEV("span", { children: t.heroTrustReal }, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 221,
												columnNumber: 17
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$6,
											lineNumber: 219,
											columnNumber: 15
										}, this),
										/* @__PURE__ */ jsxDEV("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ jsxDEV(MapPin, { className: "w-4 h-4 text-teal-700 shrink-0" }, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 224,
												columnNumber: 17
											}, this), /* @__PURE__ */ jsxDEV("span", { children: t.heroTrustMap }, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 225,
												columnNumber: 17
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$6,
											lineNumber: 223,
											columnNumber: 15
										}, this),
										/* @__PURE__ */ jsxDEV("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 text-teal-700 shrink-0" }, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 228,
												columnNumber: 17
											}, this), /* @__PURE__ */ jsxDEV("span", { children: t.heroTrustPrivacy }, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 229,
												columnNumber: 17
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$6,
											lineNumber: 227,
											columnNumber: 15
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$6,
									lineNumber: 218,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$6,
							lineNumber: 150,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "lg:col-span-6 flex justify-center lg:justify-end",
							children: /* @__PURE__ */ jsxDEV("div", {
								"data-testid": "hero-custom-animation",
								className: "w-full max-w-[540px] aspect-square overflow-hidden bg-transparent",
								children: /* @__PURE__ */ jsxDEV("iframe", {
									src: `${publicBase}assets/aistudio/kaam-hero_f225e881.html`,
									title: "Kaam booking workflow animation",
									loading: "lazy",
									className: "w-full h-full border-0 bg-transparent block"
								}, void 0, false, {
									fileName: _jsxFileName$6,
									lineNumber: 239,
									columnNumber: 15
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$6,
								lineNumber: 235,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$6,
							lineNumber: 234,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$6,
						lineNumber: 149,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$6,
					lineNumber: 148,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$6,
				lineNumber: 113,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("section", {
				id: "services",
				className: "scroll-mt-16 bg-white border-y border-slate-200 py-14 lg:py-16",
				children: /* @__PURE__ */ jsxDEV("div", {
					className: "max-w-7xl mx-auto px-6 space-y-8",
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-col md:flex-row md:items-end justify-between gap-4",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "max-w-2xl space-y-2",
								children: [/* @__PURE__ */ jsxDEV("p", {
									className: "text-sm font-semibold text-teal-700",
									children: t.servicesSectionEyebrow
								}, void 0, false, {
									fileName: _jsxFileName$6,
									lineNumber: 256,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("h2", {
									className: "text-3xl font-bold tracking-tight text-slate-900 text-balance",
									children: t.servicesSectionHeading
								}, void 0, false, {
									fileName: _jsxFileName$6,
									lineNumber: 257,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$6,
								lineNumber: 255,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("p", {
								className: "text-sm text-slate-600 max-w-sm",
								children: t.servicesSectionSub
							}, void 0, false, {
								fileName: _jsxFileName$6,
								lineNumber: 261,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$6,
							lineNumber: 254,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",
							children: CORE_SERVICES.map((service) => /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => onSelectService(service.id),
								className: "group text-left bg-[#FAFAF9] hover:bg-white border border-slate-200 hover:border-teal-700 rounded-2xl p-6 transition-all flex flex-col justify-between gap-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "space-y-3",
									children: [/* @__PURE__ */ jsxDEV("div", {
										className: "flex items-center justify-between gap-3",
										children: [/* @__PURE__ */ jsxDEV("div", {
											className: "w-11 h-11 rounded-xl bg-teal-50 border border-teal-100 text-teal-700 flex items-center justify-center shrink-0",
											children: /* @__PURE__ */ jsxDEV(TradeIcon, {
												trade: service.id,
												className: "w-5 h-5"
											}, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 275,
												columnNumber: 23
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 274,
											columnNumber: 21
										}, this), /* @__PURE__ */ jsxDEV("span", {
											className: "font-urdu text-lg font-semibold text-slate-700",
											children: service.nameUr
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 277,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$6,
										lineNumber: 273,
										columnNumber: 19
									}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h3", {
										className: `text-lg font-bold text-slate-900 group-hover:text-teal-800 transition-colors ${language === "ur" ? "font-urdu leading-[1.4]" : ""}`,
										children: language === "ur" ? service.nameUr : service.nameEn
									}, void 0, false, {
										fileName: _jsxFileName$6,
										lineNumber: 282,
										columnNumber: 21
									}, this), /* @__PURE__ */ jsxDEV("p", {
										className: `text-sm text-slate-600 mt-1 leading-relaxed ${language === "ur" ? "font-urdu leading-[1.7]" : ""}`,
										children: language === "ur" && service.taglineUr ? service.taglineUr : service.tagline
									}, void 0, false, {
										fileName: _jsxFileName$6,
										lineNumber: 289,
										columnNumber: 21
									}, this)] }, void 0, true, {
										fileName: _jsxFileName$6,
										lineNumber: 281,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$6,
									lineNumber: 272,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("div", {
									className: "pt-3 border-t border-slate-200 flex items-center justify-between text-xs font-medium",
									children: [/* @__PURE__ */ jsxDEV("span", {
										className: "text-slate-500 font-mono-tabular",
										children: ["Typical: ", service.typicalRangeLabel]
									}, void 0, true, {
										fileName: _jsxFileName$6,
										lineNumber: 300,
										columnNumber: 19
									}, this), /* @__PURE__ */ jsxDEV("span", {
										className: "text-teal-700 font-semibold inline-flex items-center gap-1 whitespace-nowrap",
										children: ["Select", /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-3.5 h-3.5" }, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 305,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$6,
										lineNumber: 303,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$6,
									lineNumber: 299,
									columnNumber: 17
								}, this)]
							}, service.id, true, {
								fileName: _jsxFileName$6,
								lineNumber: 266,
								columnNumber: 15
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName$6,
							lineNumber: 264,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "bg-[#FAFAF9] border border-slate-200 rounded-2xl p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center",
							children: [
								/* @__PURE__ */ jsxDEV("div", {
									className: "lg:col-span-5 space-y-2",
									children: [
										/* @__PURE__ */ jsxDEV("div", {
											className: "flex items-center gap-2.5 text-teal-800",
											children: [
												/* @__PURE__ */ jsxDEV(Layers, { className: "w-5 h-5 shrink-0" }, void 0, false, {
													fileName: _jsxFileName$6,
													lineNumber: 316,
													columnNumber: 17
												}, this),
												/* @__PURE__ */ jsxDEV("span", {
													className: "text-sm font-bold",
													children: t.otherServicesTitle
												}, void 0, false, {
													fileName: _jsxFileName$6,
													lineNumber: 317,
													columnNumber: 17
												}, this),
												/* @__PURE__ */ jsxDEV("span", {
													className: "font-urdu text-base font-semibold text-slate-700",
													children: "دیگر خدمات"
												}, void 0, false, {
													fileName: _jsxFileName$6,
													lineNumber: 318,
													columnNumber: 17
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName$6,
											lineNumber: 315,
											columnNumber: 15
										}, this),
										/* @__PURE__ */ jsxDEV("h3", {
											className: "text-xl font-bold text-slate-900",
											children: t.otherServicesHeadline
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 322,
											columnNumber: 15
										}, this),
										/* @__PURE__ */ jsxDEV("p", {
											className: "text-sm text-slate-600",
											children: t.otherServicesDesc
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 323,
											columnNumber: 15
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$6,
									lineNumber: 314,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("div", {
									className: "lg:col-span-5 grid grid-cols-2 sm:grid-cols-4 gap-2",
									children: OTHER_PRESET_SERVICES.slice(0, 8).map((preset) => /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => onSelectService("other"),
										className: "px-3 py-2 text-left rounded-xl bg-white border border-slate-200 hover:border-teal-700 transition-colors",
										children: [/* @__PURE__ */ jsxDEV("span", {
											className: "block text-xs font-semibold text-slate-900 truncate",
											children: preset.name
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 334,
											columnNumber: 19
										}, this), /* @__PURE__ */ jsxDEV("span", {
											className: "block font-urdu text-[11px] text-slate-500",
											children: preset.nameUr
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 337,
											columnNumber: 19
										}, this)]
									}, preset.name, true, {
										fileName: _jsxFileName$6,
										lineNumber: 328,
										columnNumber: 17
									}, this))
								}, void 0, false, {
									fileName: _jsxFileName$6,
									lineNumber: 326,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("div", {
									className: "lg:col-span-2 flex lg:justify-end",
									children: /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => onSelectService("other"),
										className: "w-full lg:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors whitespace-nowrap",
										children: [t.otherCustomCta, /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-4 h-4" }, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 351,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$6,
										lineNumber: 345,
										columnNumber: 15
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName$6,
									lineNumber: 344,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$6,
							lineNumber: 313,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$6,
					lineNumber: 253,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$6,
				lineNumber: 252,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				ref: belowFoldTriggerRef,
				id: "coverage-map",
				className: "scroll-mt-16",
				children: mountBelowFold ? /* @__PURE__ */ jsxDEV(Suspense, {
					fallback: /* @__PURE__ */ jsxDEV("section", {
						"aria-label": "Service coverage map loading",
						className: "kaam-page-canvas py-14 lg:py-16",
						children: /* @__PURE__ */ jsxDEV("div", {
							className: "max-w-7xl mx-auto px-6",
							children: /* @__PURE__ */ jsxDEV("div", { className: "min-h-[560px] rounded-2xl border border-slate-200 bg-white/80 animate-pulse" }, void 0, false, {
								fileName: _jsxFileName$6,
								lineNumber: 368,
								columnNumber: 19
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$6,
							lineNumber: 367,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$6,
						lineNumber: 363,
						columnNumber: 15
					}, this),
					children: /* @__PURE__ */ jsxDEV(ServiceCoverageMapSection, {
						language,
						t,
						onBookLocation
					}, void 0, false, {
						fileName: _jsxFileName$6,
						lineNumber: 373,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$6,
					lineNumber: 361,
					columnNumber: 11
				}, this) : /* @__PURE__ */ jsxDEV("section", {
					"aria-label": "Service coverage map loading",
					className: "kaam-page-canvas py-14 lg:py-16",
					children: /* @__PURE__ */ jsxDEV("div", {
						className: "max-w-7xl mx-auto px-6",
						children: /* @__PURE__ */ jsxDEV("div", { className: "min-h-[560px] rounded-2xl border border-slate-200 bg-white/80" }, void 0, false, {
							fileName: _jsxFileName$6,
							lineNumber: 385,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$6,
						lineNumber: 384,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$6,
					lineNumber: 380,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$6,
				lineNumber: 359,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("section", {
				id: "how-it-works",
				className: "scroll-mt-16 bg-white border-y border-slate-200 py-14 lg:py-16",
				children: /* @__PURE__ */ jsxDEV("div", {
					className: "max-w-7xl mx-auto px-6 space-y-12",
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-col lg:flex-row lg:items-end justify-between gap-4",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "max-w-2xl space-y-2",
								children: [/* @__PURE__ */ jsxDEV("p", {
									className: "text-sm font-semibold text-teal-700",
									children: t.whyEyebrow
								}, void 0, false, {
									fileName: _jsxFileName$6,
									lineNumber: 399,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("h2", {
									className: `text-3xl font-bold tracking-tight text-slate-900 text-balance ${language === "ur" ? "font-urdu leading-[1.35]" : ""}`,
									children: t.whyHeading
								}, void 0, false, {
									fileName: _jsxFileName$6,
									lineNumber: 400,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$6,
								lineNumber: 398,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("p", {
								className: `text-sm text-slate-600 max-w-md leading-relaxed ${language === "ur" ? "font-urdu leading-[1.7]" : ""}`,
								children: t.whySubheading
							}, void 0, false, {
								fileName: _jsxFileName$6,
								lineNumber: 408,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$6,
							lineNumber: 397,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "grid grid-cols-1 md:grid-cols-2 gap-5",
							children: [
								/* @__PURE__ */ jsxDEV("div", {
									className: "bg-[#FAFAF9] border border-slate-200 rounded-2xl p-6 space-y-2",
									children: [
										/* @__PURE__ */ jsxDEV("p", {
											className: "text-xs font-semibold text-teal-700",
											children: "01 · Fair Pricing"
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 420,
											columnNumber: 15
										}, this),
										/* @__PURE__ */ jsxDEV("h3", {
											className: `text-lg font-bold text-slate-900 ${language === "ur" ? "font-urdu leading-[1.5]" : ""}`,
											children: t.whyProblem1Title
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 421,
											columnNumber: 15
										}, this),
										/* @__PURE__ */ jsxDEV("p", {
											className: `text-sm text-slate-600 leading-relaxed ${language === "ur" ? "font-urdu leading-[1.75]" : ""}`,
											children: t.whyProblem1Desc
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 428,
											columnNumber: 15
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$6,
									lineNumber: 419,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("div", {
									className: "bg-[#FAFAF9] border border-slate-200 rounded-2xl p-6 space-y-2",
									children: [
										/* @__PURE__ */ jsxDEV("p", {
											className: "text-xs font-semibold text-teal-700",
											children: "02 · Exact Scope"
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 438,
											columnNumber: 15
										}, this),
										/* @__PURE__ */ jsxDEV("h3", {
											className: `text-lg font-bold text-slate-900 ${language === "ur" ? "font-urdu leading-[1.5]" : ""}`,
											children: t.whyProblem2Title
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 439,
											columnNumber: 15
										}, this),
										/* @__PURE__ */ jsxDEV("p", {
											className: `text-sm text-slate-600 leading-relaxed ${language === "ur" ? "font-urdu leading-[1.75]" : ""}`,
											children: t.whyProblem2Desc
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 446,
											columnNumber: 15
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$6,
									lineNumber: 437,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("div", {
									className: "bg-[#FAFAF9] border border-slate-200 rounded-2xl p-6 space-y-2",
									children: [
										/* @__PURE__ */ jsxDEV("p", {
											className: "text-xs font-semibold text-teal-700",
											children: "03 · Privacy Protection"
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 456,
											columnNumber: 15
										}, this),
										/* @__PURE__ */ jsxDEV("h3", {
											className: `text-lg font-bold text-slate-900 ${language === "ur" ? "font-urdu leading-[1.5]" : ""}`,
											children: t.whyProblem3Title
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 457,
											columnNumber: 15
										}, this),
										/* @__PURE__ */ jsxDEV("p", {
											className: `text-sm text-slate-600 leading-relaxed ${language === "ur" ? "font-urdu leading-[1.75]" : ""}`,
											children: t.whyProblem3Desc
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 464,
											columnNumber: 15
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$6,
									lineNumber: 455,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("div", {
									className: "bg-[#FAFAF9] border border-slate-200 rounded-2xl p-6 space-y-2",
									children: [
										/* @__PURE__ */ jsxDEV("p", {
											className: "text-xs font-semibold text-teal-700",
											children: "04 · Accountability"
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 474,
											columnNumber: 15
										}, this),
										/* @__PURE__ */ jsxDEV("h3", {
											className: `text-lg font-bold text-slate-900 ${language === "ur" ? "font-urdu leading-[1.5]" : ""}`,
											children: t.whyProblem4Title
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 475,
											columnNumber: 15
										}, this),
										/* @__PURE__ */ jsxDEV("p", {
											className: `text-sm text-slate-600 leading-relaxed ${language === "ur" ? "font-urdu leading-[1.75]" : ""}`,
											children: t.whyProblem4Desc
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 482,
											columnNumber: 15
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$6,
									lineNumber: 473,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$6,
							lineNumber: 418,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "space-y-4 pt-2 border-t border-slate-200",
							children: [/* @__PURE__ */ jsxDEV("h3", {
								className: `text-xl font-bold text-slate-900 ${language === "ur" ? "font-urdu leading-[1.4]" : ""}`,
								children: t.howSectionHeading
							}, void 0, false, {
								fileName: _jsxFileName$6,
								lineNumber: 493,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5",
								children: [
									/* @__PURE__ */ jsxDEV("div", {
										className: "bg-[#FAFAF9] border border-slate-200 rounded-2xl p-6 space-y-2.5",
										children: [
											/* @__PURE__ */ jsxDEV(SlidersHorizontal, { className: "w-5 h-5 text-teal-700" }, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 503,
												columnNumber: 17
											}, this),
											/* @__PURE__ */ jsxDEV("h4", {
												className: "text-base font-bold text-slate-900",
												children: "01. Clear Work Checklists"
											}, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 504,
												columnNumber: 17
											}, this),
											/* @__PURE__ */ jsxDEV("p", {
												className: "text-sm text-slate-600 leading-relaxed",
												children: "Tick exact repair or cleaning items and track live progress from Pending to Completed."
											}, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 505,
												columnNumber: 17
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName$6,
										lineNumber: 502,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("div", {
										className: "bg-[#FAFAF9] border border-slate-200 rounded-2xl p-6 space-y-2.5",
										children: [
											/* @__PURE__ */ jsxDEV(MapPin, { className: "w-5 h-5 text-teal-700" }, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 511,
												columnNumber: 17
											}, this),
											/* @__PURE__ */ jsxDEV("h4", {
												className: "text-base font-bold text-slate-900",
												children: "02. Live GPS Tracking Map"
											}, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 512,
												columnNumber: 17
											}, this),
											/* @__PURE__ */ jsxDEV("p", {
												className: "text-sm text-slate-600 leading-relaxed",
												children: "See neighborhood location names, live worker pins, distance in km, and active routes."
											}, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 513,
												columnNumber: 17
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName$6,
										lineNumber: 510,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("div", {
										className: "bg-[#FAFAF9] border border-slate-200 rounded-2xl p-6 space-y-2.5",
										children: [
											/* @__PURE__ */ jsxDEV(MessageSquare, { className: "w-5 h-5 text-teal-700" }, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 519,
												columnNumber: 17
											}, this),
											/* @__PURE__ */ jsxDEV("h4", {
												className: "text-base font-bold text-slate-900",
												children: "03. Inbox & Custom Offers"
											}, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 520,
												columnNumber: 17
											}, this),
											/* @__PURE__ */ jsxDEV("p", {
												className: "text-sm text-slate-600 leading-relaxed",
												children: "Message any worker anytime and exchange Custom Offers with work scope & Rupee price."
											}, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 521,
												columnNumber: 17
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName$6,
										lineNumber: 518,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("div", {
										className: "bg-[#FAFAF9] border border-slate-200 rounded-2xl p-6 space-y-2.5",
										children: [
											/* @__PURE__ */ jsxDEV(History, { className: "w-5 h-5 text-teal-700" }, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 527,
												columnNumber: 17
											}, this),
											/* @__PURE__ */ jsxDEV("h4", {
												className: "text-base font-bold text-slate-900",
												children: "04. Reviews & Paid History"
											}, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 528,
												columnNumber: 17
											}, this),
											/* @__PURE__ */ jsxDEV("p", {
												className: "text-sm text-slate-600 leading-relaxed",
												children: "Verified star ratings on worker profiles and real Completed Works & Earnings logs."
											}, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 529,
												columnNumber: 17
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName$6,
										lineNumber: 526,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$6,
								lineNumber: 501,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$6,
							lineNumber: 492,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "grid grid-cols-1 md:grid-cols-3 gap-6",
							children: [
								/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => onSelectService("plumber"),
									className: "group text-left bg-white border border-slate-200 hover:border-teal-700 rounded-2xl overflow-hidden transition-colors",
									children: [/* @__PURE__ */ jsxDEV("div", {
										className: "aspect-[4/3] bg-slate-100 overflow-hidden",
										children: /* @__PURE__ */ jsxDEV("img", {
											src: service_plumbing_craft_1795509895343_default,
											alt: "Plumber repairing a kitchen sink pipe",
											loading: "lazy",
											decoding: "async",
											width: 800,
											height: 597,
											className: "w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 543,
											columnNumber: 17
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName$6,
										lineNumber: 542,
										columnNumber: 15
									}, this), /* @__PURE__ */ jsxDEV("div", {
										className: "p-5 flex flex-col justify-between gap-3",
										children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h3", {
											className: "font-bold text-slate-900 group-hover:text-teal-800 transition-colors",
											children: "Plumbing & Water Systems"
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 555,
											columnNumber: 19
										}, this), /* @__PURE__ */ jsxDEV("p", {
											className: "text-sm text-slate-600 mt-1",
											children: "Clear checklist for taps, drains, motors, and sanitary fixtures."
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 558,
											columnNumber: 19
										}, this)] }, void 0, true, {
											fileName: _jsxFileName$6,
											lineNumber: 554,
											columnNumber: 17
										}, this), /* @__PURE__ */ jsxDEV("span", {
											className: "inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700",
											children: ["Post Plumbing Task ", /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-3.5 h-3.5" }, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 563,
												columnNumber: 38
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$6,
											lineNumber: 562,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$6,
										lineNumber: 553,
										columnNumber: 15
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$6,
									lineNumber: 537,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => onSelectService("carpenter"),
									className: "group text-left bg-white border border-slate-200 hover:border-teal-700 rounded-2xl overflow-hidden transition-colors",
									children: [/* @__PURE__ */ jsxDEV("div", {
										className: "aspect-[4/3] bg-slate-100 overflow-hidden",
										children: /* @__PURE__ */ jsxDEV("img", {
											src: service_carpentry_craft_1795509896355_default,
											alt: "Carpenter aligning cabinet hinges with hand tools",
											loading: "lazy",
											decoding: "async",
											width: 800,
											height: 597,
											className: "w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 574,
											columnNumber: 17
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName$6,
										lineNumber: 573,
										columnNumber: 15
									}, this), /* @__PURE__ */ jsxDEV("div", {
										className: "p-5 flex flex-col justify-between gap-3",
										children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h3", {
											className: "font-bold text-slate-900 group-hover:text-teal-800 transition-colors",
											children: "Carpentry & Woodwork"
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 586,
											columnNumber: 19
										}, this), /* @__PURE__ */ jsxDEV("p", {
											className: "text-sm text-slate-600 mt-1",
											children: "Exact scope for locks, hinges, wardrobes, and custom fittings."
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 589,
											columnNumber: 19
										}, this)] }, void 0, true, {
											fileName: _jsxFileName$6,
											lineNumber: 585,
											columnNumber: 17
										}, this), /* @__PURE__ */ jsxDEV("span", {
											className: "inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700",
											children: ["Post Carpentry Task ", /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-3.5 h-3.5" }, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 594,
												columnNumber: 39
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$6,
											lineNumber: 593,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$6,
										lineNumber: 584,
										columnNumber: 15
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$6,
									lineNumber: 568,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => onSelectService("cleaner"),
									className: "group text-left bg-white border border-slate-200 hover:border-teal-700 rounded-2xl overflow-hidden transition-colors",
									children: [/* @__PURE__ */ jsxDEV("div", {
										className: "aspect-[4/3] bg-slate-100 overflow-hidden",
										children: /* @__PURE__ */ jsxDEV("img", {
											src: service_home_cleaning_1795509896433_default,
											alt: "Home cleaner detailing a sunlit living space",
											loading: "lazy",
											decoding: "async",
											width: 800,
											height: 597,
											className: "w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 605,
											columnNumber: 17
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName$6,
										lineNumber: 604,
										columnNumber: 15
									}, this), /* @__PURE__ */ jsxDEV("div", {
										className: "p-5 flex flex-col justify-between gap-3",
										children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h3", {
											className: "font-bold text-slate-900 group-hover:text-teal-800 transition-colors",
											children: "Cleaning & Pressing"
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 617,
											columnNumber: 19
										}, this), /* @__PURE__ */ jsxDEV("p", {
											className: "text-sm text-slate-600 mt-1",
											children: "Room-by-room cleaning and doorstep clothes ironing on your schedule."
										}, void 0, false, {
											fileName: _jsxFileName$6,
											lineNumber: 620,
											columnNumber: 19
										}, this)] }, void 0, true, {
											fileName: _jsxFileName$6,
											lineNumber: 616,
											columnNumber: 17
										}, this), /* @__PURE__ */ jsxDEV("span", {
											className: "inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700",
											children: ["Post Cleaning Task ", /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-3.5 h-3.5" }, void 0, false, {
												fileName: _jsxFileName$6,
												lineNumber: 625,
												columnNumber: 38
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$6,
											lineNumber: 624,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$6,
										lineNumber: 615,
										columnNumber: 15
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$6,
									lineNumber: 599,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$6,
							lineNumber: 536,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$6,
					lineNumber: 396,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$6,
				lineNumber: 392,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV(LandingFaqSection, {
				language,
				t,
				onPostTask: () => navigate("/app", "post=1"),
				onNavigate: navigate
			}, void 0, false, {
				fileName: _jsxFileName$6,
				lineNumber: 634,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("section", {
				className: "kaam-page-canvas border-t border-slate-200 py-14",
				children: /* @__PURE__ */ jsxDEV("div", {
					className: "max-w-7xl mx-auto px-6",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "bg-white border border-slate-200 rounded-2xl p-8 flex flex-col justify-between space-y-6",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "space-y-3",
								children: [
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-sm font-semibold text-teal-700",
										children: "For Households & Offices"
									}, void 0, false, {
										fileName: _jsxFileName$6,
										lineNumber: 647,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ jsxDEV("h3", {
										className: "text-2xl font-bold text-slate-900",
										children: "Book trusted help with live tracking and direct Inbox chat"
									}, void 0, false, {
										fileName: _jsxFileName$6,
										lineNumber: 648,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ jsxDEV("ul", {
										className: "space-y-2 text-sm text-slate-600 pt-2",
										children: [
											/* @__PURE__ */ jsxDEV("li", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-4 h-4 text-teal-700 shrink-0 mt-0.5" }, void 0, false, {
													fileName: _jsxFileName$6,
													lineNumber: 653,
													columnNumber: 21
												}, this), /* @__PURE__ */ jsxDEV("span", { children: "See real registered workers on the neighborhood map with ratings" }, void 0, false, {
													fileName: _jsxFileName$6,
													lineNumber: 654,
													columnNumber: 21
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName$6,
												lineNumber: 652,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ jsxDEV("li", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-4 h-4 text-teal-700 shrink-0 mt-0.5" }, void 0, false, {
													fileName: _jsxFileName$6,
													lineNumber: 657,
													columnNumber: 21
												}, this), /* @__PURE__ */ jsxDEV("span", { children: "Message any worker directly and agree on Custom Offers in Inbox" }, void 0, false, {
													fileName: _jsxFileName$6,
													lineNumber: 658,
													columnNumber: 21
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName$6,
												lineNumber: 656,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ jsxDEV("li", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-4 h-4 text-teal-700 shrink-0 mt-0.5" }, void 0, false, {
													fileName: _jsxFileName$6,
													lineNumber: 661,
													columnNumber: 21
												}, this), /* @__PURE__ */ jsxDEV("span", { children: "Follow step-by-step live status from Pending to Completed" }, void 0, false, {
													fileName: _jsxFileName$6,
													lineNumber: 662,
													columnNumber: 21
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName$6,
												lineNumber: 660,
												columnNumber: 19
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName$6,
										lineNumber: 651,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$6,
								lineNumber: 646,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("div", { children: /* @__PURE__ */ jsxDEV("a", {
								href: "/app?post=1",
								onClick: (e) => {
									e.preventDefault();
									navigate("/app", "post=1");
								},
								className: "inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors",
								children: ["Create a Service Request", /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-4 h-4" }, void 0, false, {
									fileName: _jsxFileName$6,
									lineNumber: 676,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$6,
								lineNumber: 667,
								columnNumber: 17
							}, this) }, void 0, false, {
								fileName: _jsxFileName$6,
								lineNumber: 666,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$6,
							lineNumber: 645,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "bg-white border border-slate-200 rounded-2xl p-8 flex flex-col justify-between space-y-6",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "space-y-3",
								children: [
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-sm font-semibold text-amber-700",
										children: "For Skilled Workers · کاریگر"
									}, void 0, false, {
										fileName: _jsxFileName$6,
										lineNumber: 683,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ jsxDEV("h3", {
										className: "text-2xl font-bold text-slate-900",
										children: "Build your verified profile, earn star reviews, and grow earnings"
									}, void 0, false, {
										fileName: _jsxFileName$6,
										lineNumber: 684,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ jsxDEV("ul", {
										className: "space-y-2 text-sm text-slate-600 pt-2",
										children: [
											/* @__PURE__ */ jsxDEV("li", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-4 h-4 text-amber-700 shrink-0 mt-0.5" }, void 0, false, {
													fileName: _jsxFileName$6,
													lineNumber: 689,
													columnNumber: 21
												}, this), /* @__PURE__ */ jsxDEV("span", { children: "Publish your worker title, trades, base rate, and live neighborhood pin" }, void 0, false, {
													fileName: _jsxFileName$6,
													lineNumber: 690,
													columnNumber: 21
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName$6,
												lineNumber: 688,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ jsxDEV("li", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-4 h-4 text-amber-700 shrink-0 mt-0.5" }, void 0, false, {
													fileName: _jsxFileName$6,
													lineNumber: 693,
													columnNumber: 21
												}, this), /* @__PURE__ */ jsxDEV("span", { children: "Send price bids or negotiate Custom Offers directly with clients" }, void 0, false, {
													fileName: _jsxFileName$6,
													lineNumber: 694,
													columnNumber: 21
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName$6,
												lineNumber: 692,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ jsxDEV("li", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-4 h-4 text-amber-700 shrink-0 mt-0.5" }, void 0, false, {
													fileName: _jsxFileName$6,
													lineNumber: 697,
													columnNumber: 21
												}, this), /* @__PURE__ */ jsxDEV("span", { children: "Track real Completed Works, Customer Reviews & Paid Earnings" }, void 0, false, {
													fileName: _jsxFileName$6,
													lineNumber: 698,
													columnNumber: 21
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName$6,
												lineNumber: 696,
												columnNumber: 19
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName$6,
										lineNumber: 687,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$6,
								lineNumber: 682,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("div", { children: /* @__PURE__ */ jsxDEV("a", {
								href: "/signup",
								onClick: (e) => {
									e.preventDefault();
									navigate("/signup");
								},
								className: "inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-900 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl transition-colors",
								children: ["Register as a Worker", /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-4 h-4" }, void 0, false, {
									fileName: _jsxFileName$6,
									lineNumber: 712,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$6,
								lineNumber: 703,
								columnNumber: 17
							}, this) }, void 0, false, {
								fileName: _jsxFileName$6,
								lineNumber: 702,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$6,
							lineNumber: 681,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$6,
						lineNumber: 644,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("nav", {
						"aria-label": "Explore Kaam trades and guides",
						className: "mt-8 bg-white border border-slate-200 rounded-2xl p-6 space-y-3",
						children: [/* @__PURE__ */ jsxDEV("h3", {
							className: "text-sm font-bold text-slate-900",
							children: "Explore Verified Trades & Marketplace Guides"
						}, void 0, false, {
							fileName: _jsxFileName$6,
							lineNumber: 722,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap gap-2 text-xs font-medium",
							children: [
								CORE_SERVICES.map((svc) => /* @__PURE__ */ jsxDEV("a", {
									href: `/app?post=1&service=${svc.id}`,
									onClick: (e) => {
										e.preventDefault();
										onSelectService(svc.id);
									},
									className: "px-3 py-1.5 rounded-lg bg-[#FAFAF9] border border-slate-200 text-slate-700 hover:border-teal-700 hover:text-teal-700 transition-colors",
									children: ["Hire ", svc.nameEn]
								}, `dir-${svc.id}`, true, {
									fileName: _jsxFileName$6,
									lineNumber: 727,
									columnNumber: 17
								}, this)),
								/* @__PURE__ */ jsxDEV("a", {
									href: "/about",
									onClick: (e) => {
										e.preventDefault();
										navigate("/about");
									},
									className: "px-3 py-1.5 rounded-lg bg-[#FAFAF9] border border-slate-200 text-slate-700 hover:border-teal-700 hover:text-teal-700 transition-colors",
									children: "About Kaam"
								}, void 0, false, {
									fileName: _jsxFileName$6,
									lineNumber: 739,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("a", {
									href: "/founder",
									onClick: (e) => {
										e.preventDefault();
										navigate("/founder");
									},
									className: "px-3 py-1.5 rounded-lg bg-[#FAFAF9] border border-slate-200 text-slate-700 hover:border-teal-700 hover:text-teal-700 transition-colors",
									children: "Founder (Ayan Ahmed)"
								}, void 0, false, {
									fileName: _jsxFileName$6,
									lineNumber: 749,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("a", {
									href: "/contact",
									onClick: (e) => {
										e.preventDefault();
										navigate("/contact");
									},
									className: "px-3 py-1.5 rounded-lg bg-[#FAFAF9] border border-slate-200 text-slate-700 hover:border-teal-700 hover:text-teal-700 transition-colors",
									children: "Contact Support"
								}, void 0, false, {
									fileName: _jsxFileName$6,
									lineNumber: 759,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("a", {
									href: "/client-policy",
									onClick: (e) => {
										e.preventDefault();
										navigate("/client-policy");
									},
									className: "px-3 py-1.5 rounded-lg bg-[#FAFAF9] border border-slate-200 text-slate-700 hover:border-teal-700 hover:text-teal-700 transition-colors",
									children: "Client Fair Policy"
								}, void 0, false, {
									fileName: _jsxFileName$6,
									lineNumber: 769,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("a", {
									href: "/worker-policy",
									onClick: (e) => {
										e.preventDefault();
										navigate("/worker-policy");
									},
									className: "px-3 py-1.5 rounded-lg bg-[#FAFAF9] border border-slate-200 text-slate-700 hover:border-teal-700 hover:text-teal-700 transition-colors",
									children: "Worker Conduct Policy"
								}, void 0, false, {
									fileName: _jsxFileName$6,
									lineNumber: 779,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$6,
							lineNumber: 725,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$6,
						lineNumber: 718,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$6,
					lineNumber: 643,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$6,
				lineNumber: 642,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("button", {
				type: "button",
				onClick: () => navigate("/app", "post=1"),
				className: "hidden sm:inline-flex fixed bottom-5 right-5 z-40 items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl shadow-lg shadow-slate-900/15 transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700",
				children: [/* @__PURE__ */ jsxDEV(Plus, { className: "w-4 h-4 shrink-0" }, void 0, false, {
					fileName: _jsxFileName$6,
					lineNumber: 800,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("span", { children: t.postTaskFab }, void 0, false, {
					fileName: _jsxFileName$6,
					lineNumber: 801,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$6,
				lineNumber: 795,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$6,
		lineNumber: 111,
		columnNumber: 5
	}, this);
}
// src/pages/NotFoundPage.tsx
var _jsxFileName$5 = "/app/applet/src/pages/NotFoundPage.tsx";
function NotFoundPage({ navigate }) {
	return /* @__PURE__ */ jsxDEV("div", {
		className: "min-h-[calc(100vh-12rem)] kaam-page-canvas py-14 px-6 flex items-center justify-center",
		children: /* @__PURE__ */ jsxDEV("section", {
			className: "max-w-3xl w-full bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 space-y-8 shadow-sm",
			children: [
				/* @__PURE__ */ jsxDEV("div", {
					className: "space-y-4 border-b border-slate-200 pb-7",
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-teal-50 border border-teal-200 text-xs font-bold text-teal-700",
							children: [/* @__PURE__ */ jsxDEV(Compass, {
								className: "w-3.5 h-3.5",
								"aria-hidden": "true"
							}, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 15,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("span", { children: "HTTP 404 · Page Not Found" }, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 16,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$5,
							lineNumber: 14,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("h1", {
							className: "text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900",
							children: "404 — Page Not Found"
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 18,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("p", {
							className: "text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl",
							children: "The link you opened does not exist or may have moved. Use the shortcuts below to return to the Kaam homepage, browse skilled trades in the marketplace, or contact our support team."
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 21,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap gap-3 pt-2",
							children: [/* @__PURE__ */ jsxDEV("a", {
								href: "/",
								onClick: (e) => {
									e.preventDefault();
									navigate("/");
								},
								className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold transition-colors",
								children: [/* @__PURE__ */ jsxDEV(House, {
									className: "w-4 h-4",
									"aria-hidden": "true"
								}, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 35,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("span", { children: "Go to Homepage" }, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 36,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$5,
								lineNumber: 27,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("a", {
								href: "/app",
								onClick: (e) => {
									e.preventDefault();
									navigate("/app");
								},
								className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-slate-900 text-sm font-semibold transition-colors",
								children: [
									/* @__PURE__ */ jsxDEV(Wrench, {
										className: "w-4 h-4 text-teal-700",
										"aria-hidden": "true"
									}, void 0, false, {
										fileName: _jsxFileName$5,
										lineNumber: 46,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("span", { children: "Open Marketplace" }, void 0, false, {
										fileName: _jsxFileName$5,
										lineNumber: 47,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV(ArrowRight, {
										className: "w-4 h-4",
										"aria-hidden": "true"
									}, void 0, false, {
										fileName: _jsxFileName$5,
										lineNumber: 48,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$5,
								lineNumber: 38,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$5,
							lineNumber: 26,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$5,
					lineNumber: 13,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "space-y-3",
					children: [/* @__PURE__ */ jsxDEV("h2", {
						className: "text-sm font-bold text-slate-900",
						children: "Popular Local Services on Kaam"
					}, void 0, false, {
						fileName: _jsxFileName$5,
						lineNumber: 54,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "grid grid-cols-2 sm:grid-cols-3 gap-2.5",
						children: CORE_SERVICES.map((service) => /* @__PURE__ */ jsxDEV("a", {
							href: `/app?post=1&service=${service.id}`,
							onClick: (e) => {
								e.preventDefault();
								navigate("/app", `post=1&service=${service.id}`);
							},
							className: "flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#FAFAF9] border border-slate-200 hover:border-teal-700 text-xs font-semibold text-slate-800 hover:text-teal-700 transition-colors",
							children: [/* @__PURE__ */ jsxDEV("span", { children: service.nameEn }, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 66,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("span", {
								className: "font-urdu text-teal-700",
								children: service.nameUr
							}, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 67,
								columnNumber: 17
							}, this)]
						}, service.id, true, {
							fileName: _jsxFileName$5,
							lineNumber: 57,
							columnNumber: 15
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName$5,
						lineNumber: 55,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$5,
					lineNumber: 53,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center gap-4",
						children: [
							/* @__PURE__ */ jsxDEV("a", {
								href: "/about",
								onClick: (e) => {
									e.preventDefault();
									navigate("/about");
								},
								className: "font-semibold text-teal-700 hover:underline",
								children: "About Kaam"
							}, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 75,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("a", {
								href: "/founder",
								onClick: (e) => {
									e.preventDefault();
									navigate("/founder");
								},
								className: "font-semibold text-slate-700 hover:text-teal-700",
								children: "About the Founder"
							}, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 85,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("a", {
								href: "/contact",
								onClick: (e) => {
									e.preventDefault();
									navigate("/contact");
								},
								className: "inline-flex items-center gap-1 font-semibold text-slate-700 hover:text-teal-700",
								children: [/* @__PURE__ */ jsxDEV(Mail, {
									className: "w-3.5 h-3.5 text-teal-700",
									"aria-hidden": "true"
								}, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 103,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("span", { children: "Contact Support" }, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 104,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$5,
								lineNumber: 95,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 74,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("a", {
						href: "/privacy",
						onClick: (e) => {
							e.preventDefault();
							navigate("/privacy");
						},
						className: "inline-flex items-center gap-1 text-slate-600 hover:text-teal-700",
						children: [/* @__PURE__ */ jsxDEV(ShieldCheck, {
							className: "w-3.5 h-3.5 text-teal-700",
							"aria-hidden": "true"
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 115,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("span", { children: "Privacy & Safety" }, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 116,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 107,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$5,
					lineNumber: 73,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$5,
			lineNumber: 12,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$5,
		lineNumber: 11,
		columnNumber: 5
	}, this);
}
// src/pages/PrivacyPolicyPage.tsx
var _jsxFileName$4 = "/app/applet/src/pages/PrivacyPolicyPage.tsx";
function PrivacyPolicyPage({ navigate }) {
	return /* @__PURE__ */ jsxDEV("div", {
		className: "kaam-page-canvas py-12 px-6",
		children: /* @__PURE__ */ jsxDEV("article", {
			className: "max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 space-y-8",
			children: [
				/* @__PURE__ */ jsxDEV("header", {
					className: "space-y-2 border-b border-slate-200 pb-6",
					children: [
						/* @__PURE__ */ jsxDEV("p", {
							className: "text-xs font-medium text-slate-500",
							children: "کام · Kaam Legal · Last updated November 24, 2026"
						}, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 12,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("h1", {
							className: "text-3xl font-bold tracking-tight text-slate-900",
							children: "Privacy Policy"
						}, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 15,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("p", {
							className: "text-sm text-slate-600 leading-relaxed",
							children: "This Privacy Policy explains how Kaam (کام) collects, protects, and limits access to your personal information when you hire skilled workers or offer trade services on our platform."
						}, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 16,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$4,
					lineNumber: 11,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ jsxDEV("h2", {
						className: "text-xl font-bold text-slate-900",
						children: "1. Information We Collect"
					}, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 24,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-sm text-slate-700 leading-relaxed",
						children: "When you sign up with Google or email, we collect your display name, verified email address, and optional phone number and default service neighborhood. If you create a worker profile, we store your worker title, selected trade categories, city, service area, base rate, years of experience, and short professional bio."
					}, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 25,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$4,
					lineNumber: 23,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ jsxDEV("h2", {
						className: "text-xl font-bold text-slate-900",
						children: "2. Strict Isolation of Phone Numbers & Street Addresses"
					}, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 34,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-sm text-slate-700 leading-relaxed",
						children: [
							"Open job requests visible to nearby workers only display your general neighborhood/city, selected work checklist, and offered price. Your exact street address and contact phone number are stored in an isolated private record and are",
							" ",
							/* @__PURE__ */ jsxDEV("span", {
								className: "font-semibold text-slate-900",
								children: "only unlocked for the specific worker whose offer you explicitly accept"
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 41,
								columnNumber: 13
							}, this),
							". Unassigned workers and the general public cannot read your phone number, email, or home address."
						]
					}, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 37,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$4,
					lineNumber: 33,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ jsxDEV("h2", {
						className: "text-xl font-bold text-slate-900",
						children: "3. Live Location, Google Maps Integration & Revocable Consent"
					}, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 50,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-sm text-slate-700 leading-relaxed",
						children: [
							"Kaam integrates Google Maps features to display nearby worker pins, neighborhood labels, and active job tracking routes. Use of map features is subject to the",
							" ",
							/* @__PURE__ */ jsxDEV("a", {
								href: "https://maps.google.com/help/terms_maps/",
								target: "_blank",
								rel: "noopener noreferrer",
								className: "text-teal-700 underline",
								children: "Google Maps End User Additional Terms of Service"
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 56,
								columnNumber: 13
							}, this),
							" ",
							"and",
							" ",
							/* @__PURE__ */ jsxDEV("a", {
								href: "https://policies.google.com/privacy",
								target: "_blank",
								rel: "noopener noreferrer",
								className: "text-teal-700 underline",
								children: "Google Privacy Policy"
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 65,
								columnNumber: 13
							}, this),
							". Browser GPS location tracking is strictly opt-in—activated only when you explicitly click “Detect Area” or “Share Live GPS”—and you can revoke location permission or go offline at any time."
						]
					}, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 53,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$4,
					lineNumber: 49,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ jsxDEV("h2", {
						className: "text-xl font-bold text-slate-900",
						children: "4. Direct Inbox Messages & Storage"
					}, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 80,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-sm text-slate-700 leading-relaxed",
						children: "Account credentials are handled by Firebase Authentication, and marketplace records (including private 1-to-1 Inbox conversations and Custom Offers) are stored in Google Cloud Firestore protected by participant-scoped security rules. We do not sell or rent personal contact details to third-party advertisers."
					}, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 81,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$4,
					lineNumber: 79,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ jsxDEV("h2", {
						className: "text-xl font-bold text-slate-900",
						children: "5. Your Controls & Choices"
					}, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 90,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-sm text-slate-700 leading-relaxed",
						children: "Workers can toggle their public availability off or delete their public worker listing at any time from the Worker Profile panel. Customers can cancel open job requests before work starts and update their account contact details directly in their profile."
					}, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 91,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$4,
					lineNumber: 89,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("footer", {
					className: "pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-sm",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap gap-5",
						children: [
							/* @__PURE__ */ jsxDEV("a", {
								href: "/terms",
								onClick: (e) => {
									e.preventDefault();
									navigate("/terms");
								},
								className: "font-semibold text-teal-700 hover:underline",
								children: "Terms & Conditions"
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 100,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("a", {
								href: "/client-policy",
								onClick: (e) => {
									e.preventDefault();
									navigate("/client-policy");
								},
								className: "text-slate-600 hover:text-slate-900",
								children: "Client Policy"
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 110,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("a", {
								href: "/worker-policy",
								onClick: (e) => {
									e.preventDefault();
									navigate("/worker-policy");
								},
								className: "text-slate-600 hover:text-slate-900",
								children: "Worker Policy"
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 120,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 99,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("a", {
						href: "/app",
						onClick: (e) => {
							e.preventDefault();
							navigate("/app");
						},
						className: "text-slate-600 hover:text-slate-900",
						children: "Return to Marketplace"
					}, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 131,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$4,
					lineNumber: 98,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$4,
			lineNumber: 10,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$4,
		lineNumber: 9,
		columnNumber: 5
	}, this);
}
// src/pages/TermsConditionsPage.tsx
var _jsxFileName$3 = "/app/applet/src/pages/TermsConditionsPage.tsx";
function TermsConditionsPage({ navigate }) {
	return /* @__PURE__ */ jsxDEV("div", {
		className: "kaam-page-canvas py-12 px-6",
		children: /* @__PURE__ */ jsxDEV("article", {
			className: "max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 space-y-8",
			children: [
				/* @__PURE__ */ jsxDEV("header", {
					className: "space-y-2 border-b border-slate-200 pb-6",
					children: [
						/* @__PURE__ */ jsxDEV("p", {
							className: "text-xs font-medium text-slate-500",
							children: "کام · Kaam Legal · Effective November 24, 2026"
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 12,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("h1", {
							className: "text-3xl font-bold tracking-tight text-slate-900",
							children: "Terms & Conditions"
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 15,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("p", {
							className: "text-sm text-slate-600 leading-relaxed",
							children: "By creating an account, posting a service request, messaging in Inbox, or submitting worker price offers on Kaam (کام), you agree to these Terms & Conditions along with our Client Policy and Worker Policy."
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 18,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 11,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ jsxDEV("h2", {
						className: "text-xl font-bold text-slate-900",
						children: "1. Role of the Kaam Platform"
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 26,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-sm text-slate-700 leading-relaxed",
						children: "Kaam is a direct service coordination marketplace connecting customers who need trade work (plumbing, carpentry, house cleaning, ironing/pressing, electrical, AC servicing, and custom services) with independent skilled workers. Workers operate independently and are not employees of Kaam."
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 27,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 25,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ jsxDEV("h2", {
						className: "text-xl font-bold text-slate-900",
						children: "2. Direct Offers & Mutual Inbox Agreements"
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 36,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-sm text-slate-700 leading-relaxed",
						children: "Customers may post open requests or negotiate directly in the Inbox. Either party may send a Custom Offer detailing the work and Rupee price. A binding work arrangement forms when the customer accepts a bid on an open request or when both client and worker accept a Custom Offer in Inbox."
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 39,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 35,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ jsxDEV("h2", {
						className: "text-xl font-bold text-slate-900",
						children: "3. Google Maps Features"
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 48,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-sm text-slate-700 leading-relaxed",
						children: [
							"This application integrates Google Maps Platform features to display nearby worker locations and route tracking. By using map views, you agree to be bound by the",
							" ",
							/* @__PURE__ */ jsxDEV("a", {
								href: "https://maps.google.com/help/terms_maps/",
								target: "_blank",
								rel: "noopener noreferrer",
								className: "text-teal-700 underline",
								children: "Google Maps/Google Earth Additional Terms of Service"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 52,
								columnNumber: 13
							}, this),
							" ",
							"and",
							" ",
							/* @__PURE__ */ jsxDEV("a", {
								href: "https://policies.google.com/privacy",
								target: "_blank",
								rel: "noopener noreferrer",
								className: "text-teal-700 underline",
								children: "Google Privacy Policy"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 61,
								columnNumber: 13
							}, this),
							"."
						]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 49,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 47,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ jsxDEV("h2", {
						className: "text-xl font-bold text-slate-900",
						children: "4. Cancellations & Conduct"
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 74,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-sm text-slate-700 leading-relaxed",
						children: "Customers may cancel open requests at any time prior to completion. Both customers and workers agree to treat each other respectfully, honor our Client Policy and Worker Policy, maintain safe working conditions, and refrain from spam offers or fraudulent reviews."
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 75,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 73,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ jsxDEV("h2", {
						className: "text-xl font-bold text-slate-900",
						children: "5. Verified Reviews & Feedback"
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 84,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-sm text-slate-700 leading-relaxed",
						children: "Ratings and written reviews can only be submitted once per completed job by the customer who hired the assigned worker. Reviews are permanent and reflect real completed engagements."
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 85,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 83,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("footer", {
					className: "pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-sm",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap gap-5",
						children: [
							/* @__PURE__ */ jsxDEV("a", {
								href: "/privacy",
								onClick: (e) => {
									e.preventDefault();
									navigate("/privacy");
								},
								className: "font-semibold text-teal-700 hover:underline",
								children: "Privacy Policy"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 94,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("a", {
								href: "/client-policy",
								onClick: (e) => {
									e.preventDefault();
									navigate("/client-policy");
								},
								className: "text-slate-600 hover:text-slate-900",
								children: "Client Policy"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 104,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("a", {
								href: "/worker-policy",
								onClick: (e) => {
									e.preventDefault();
									navigate("/worker-policy");
								},
								className: "text-slate-600 hover:text-slate-900",
								children: "Worker Policy"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 114,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 93,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("a", {
						href: "/app",
						onClick: (e) => {
							e.preventDefault();
							navigate("/app");
						},
						className: "text-slate-600 hover:text-slate-900",
						children: "Return to Marketplace"
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 125,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 92,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$3,
			lineNumber: 10,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$3,
		lineNumber: 9,
		columnNumber: 5
	}, this);
}
// src/pages/WorkerPolicyPage.tsx
var _jsxFileName$2 = "/app/applet/src/pages/WorkerPolicyPage.tsx";
function WorkerPolicyPage({ navigate }) {
	return /* @__PURE__ */ jsxDEV("div", {
		className: "kaam-page-canvas py-12 px-6",
		children: /* @__PURE__ */ jsxDEV("article", {
			className: "max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 space-y-8",
			children: [
				/* @__PURE__ */ jsxDEV("header", {
					className: "space-y-2 border-b border-slate-200 pb-6",
					children: [
						/* @__PURE__ */ jsxDEV("p", {
							className: "text-xs font-medium text-slate-500",
							children: "کام · Kaam Governance · Worker Policy · کاریگر پالیسی"
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 12,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("h1", {
							className: "text-3xl font-bold tracking-tight text-slate-900",
							children: "Worker Policy"
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 15,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("p", {
							className: "text-sm text-slate-600 leading-relaxed",
							children: "This Worker Policy outlines the professional standards, pricing transparency, live map location rules, and service history integrity required for all skilled workers on Kaam (کام)."
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 16,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 11,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ jsxDEV("h2", {
						className: "text-xl font-bold text-slate-900",
						children: "1. Truthful Worker Title, Skills & Starting Rates"
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 24,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-sm text-slate-700 leading-relaxed",
						children: "Workers must accurately state their full name, worker title, real trade specialties, years of experience, and starting rate in Rupees. Misrepresenting certifications or bidding on trades you cannot perform safely may result in listing removal."
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 27,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 23,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ jsxDEV("h2", {
						className: "text-xl font-bold text-slate-900",
						children: "2. Honoring Accepted Offers & Inbox Agreements"
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 35,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-sm text-slate-700 leading-relaxed",
						children: "When you submit a bid on an open job or accept a Custom Offer inside the Inbox, you commit to the stated price, scope of work, and estimated arrival time. If extra replacement parts or hardware are needed on-site, explain costs clearly and obtain the client's approval before purchasing."
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 38,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 34,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ jsxDEV("h2", {
						className: "text-xl font-bold text-slate-900",
						children: "3. Opt-In Live Location & Availability"
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 47,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-sm text-slate-700 leading-relaxed",
						children: "Workers control their visibility with the “Online / Offline” toggle and explicitly opt-in “Share Live GPS” button. Only share live coordinates when available to travel for work. You may turn availability off or revoke browser location access at any time."
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 50,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 46,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ jsxDEV("h2", {
						className: "text-xl font-bold text-slate-900",
						children: "4. Protecting Client Contact Privacy"
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 59,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-sm text-slate-700 leading-relaxed",
						children: "Client street addresses and phone numbers unlocked upon job acceptance may only be used to travel to the job site and coordinate that specific service. Sharing, reselling, or using client contact info for unsolicited messaging is strictly prohibited."
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 62,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 58,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("section", {
					className: "space-y-2.5",
					children: [
						/* @__PURE__ */ jsxDEV("h2", {
							className: "text-xl font-bold text-slate-900",
							children: "5. Kind Behavior, Courtesy & Respectful Demeanor (شائستہ گفتگو اور خوش اخلاقی)"
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 70,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("p", {
							className: "text-sm text-slate-700 leading-relaxed",
							children: "Professionalism on Kaam begins with warm, humble, and kind behavior. When visiting homes, builder floor sites, or offices, workers are ambassadors of honest craftsmanship and must:"
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 73,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("ul", {
							className: "list-disc pl-5 text-sm text-slate-700 space-y-1.5 leading-relaxed",
							children: [
								/* @__PURE__ */ jsxDEV("li", { children: [/* @__PURE__ */ jsxDEV("strong", { children: "Courteous greetings & respectful tone:" }, void 0, false, {
									fileName: _jsxFileName$2,
									lineNumber: 79,
									columnNumber: 15
								}, this), " Greet clients and their families respectfully (Assalam-o-Alaikum / Hello), speak gently, and explain technical solutions calmly without displaying impatience or irritation."] }, void 0, true, {
									fileName: _jsxFileName$2,
									lineNumber: 78,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("li", { children: [/* @__PURE__ */ jsxDEV("strong", { children: "Respect household privacy & cleanliness:" }, void 0, false, {
									fileName: _jsxFileName$2,
									lineNumber: 84,
									columnNumber: 15
								}, this), " Keep the work area clean, clean up debris, sawdust, or pipe trimmings after work is done, and observe household boundaries and modesty."] }, void 0, true, {
									fileName: _jsxFileName$2,
									lineNumber: 83,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("li", { children: [/* @__PURE__ */ jsxDEV("strong", { children: "Patience & transparent communication:" }, void 0, false, {
									fileName: _jsxFileName$2,
									lineNumber: 88,
									columnNumber: 15
								}, this), " Answer client questions honestly, clarify part costs before purchase, and resolve misunderstandings with a calm, smiling, and cooperative attitude."] }, void 0, true, {
									fileName: _jsxFileName$2,
									lineNumber: 87,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$2,
							lineNumber: 77,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 69,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ jsxDEV("h2", {
						className: "text-xl font-bold text-slate-900",
						children: "6. Honest Completion, Paid Tracking & Quality Reviews"
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 95,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-sm text-slate-700 leading-relaxed",
						children: "Mark jobs “Complete & Service Paid” only after work is finished and payment has been received. Every completed job updates your verified Completed Works record and makes you eligible for a public client star rating and review on your Kaam profile."
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 98,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 94,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("footer", {
					className: "pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-sm",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap gap-5",
						children: [/* @__PURE__ */ jsxDEV("a", {
							href: "/client-policy",
							onClick: (e) => {
								e.preventDefault();
								navigate("/client-policy");
							},
							className: "font-semibold text-teal-700 hover:underline",
							children: "Read Client Policy"
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 108,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("a", {
							href: "/privacy",
							onClick: (e) => {
								e.preventDefault();
								navigate("/privacy");
							},
							className: "text-slate-600 hover:text-slate-900",
							children: "Privacy Policy"
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 118,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$2,
						lineNumber: 107,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("a", {
						href: "/app",
						onClick: (e) => {
							e.preventDefault();
							navigate("/app");
						},
						className: "text-slate-600 hover:text-slate-900",
						children: "Return to Marketplace"
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 129,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 106,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$2,
			lineNumber: 10,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$2,
		lineNumber: 9,
		columnNumber: 5
	}, this);
}
// src/App.tsx
var _jsxFileName$1 = "/app/applet/src/App.tsx";
var MarketplacePage = lazy(() => import("./assets/MarketplacePage-C8JxUolL.js").then((m) => ({ default: m.MarketplacePage })));
var AdminDashboardPage = lazy(() => import("./assets/AdminDashboardPage-mA4caDrC.js").then((m) => ({ default: m.AdminDashboardPage })));
var UserProfilePage = lazy(() => import("./assets/UserProfilePage-DTmkUuw0.js").then((m) => ({ default: m.UserProfilePage })));
var LoginPage = lazy(() => import("./assets/LoginPage-BzjRZSWD.js").then((m) => ({ default: m.LoginPage })));
var SignupPage = lazy(() => import("./assets/SignupPage-tmZGWlzk.js").then((m) => ({ default: m.SignupPage })));
var KaamAIPage = lazy(() => import("./assets/KaamAI-CYWBEUz4.js").then((m) => ({ default: m.KaamAI })));
var HiredJobsPage = lazy(() => import("./assets/HiredJobsPage-gD9pdbJb.js").then((m) => ({ default: m.HiredJobsPage })));
function RouteLoadingFallback() {
	return /* @__PURE__ */ jsxDEV("div", {
		className: "min-h-[calc(100vh-12rem)] kaam-page-canvas py-10 px-6",
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "max-w-7xl mx-auto space-y-6",
			children: [/* @__PURE__ */ jsxDEV("div", {
				className: "bg-white border border-slate-200 rounded-2xl p-6 space-y-3 animate-pulse",
				children: [/* @__PURE__ */ jsxDEV("div", { className: "h-6 w-48 rounded-lg bg-slate-200" }, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 54,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("div", { className: "h-4 w-80 max-w-full rounded bg-slate-100" }, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 55,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 53,
				columnNumber: 9
			}, this), /* @__PURE__ */ jsxDEV("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-6",
				children: [/* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-6 h-80 bg-white border border-slate-200 rounded-2xl p-6 animate-pulse" }, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 58,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-6 h-80 bg-white border border-slate-200 rounded-2xl p-6 animate-pulse" }, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 59,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 57,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$1,
			lineNumber: 52,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 51,
		columnNumber: 5
	}, this);
}
function parseRouteFromLocation(initialUrl) {
	let rawPath = "/";
	let rawSearch = "";
	if (typeof initialUrl === "string" && initialUrl.length > 0) {
		const qIndex = initialUrl.indexOf("?");
		rawPath = qIndex >= 0 ? initialUrl.slice(0, qIndex) : initialUrl;
		rawSearch = qIndex >= 0 ? initialUrl.slice(qIndex) : "";
	} else if (typeof window !== "undefined") {
		rawPath = window.location.pathname;
		rawSearch = window.location.search;
	}
	let path = rawPath.length > 1 ? rawPath.replace(/\/+$/, "") : rawPath;
	if (!path) path = "/";
	path = path.toLowerCase();
	const params = new URLSearchParams(rawSearch);
	const serviceParam = params.get("service");
	const service = serviceParam && SERVICE_BY_ID[serviceParam] ? serviceParam : "carpenter";
	const city = params.get("city")?.trim() || "";
	const area = params.get("area")?.trim() || "";
	const focusTaskForm = params.get("post") === "1";
	const workerId = params.get("worker")?.trim() || "";
	const referralCode = params.get("ref")?.trim() || "";
	const rawTab = params.get("tab");
	const tab = rawTab === "inbox" || rawTab === "worker" || rawTab === "earnings" || rawTab === "profile" ? rawTab : "customer";
	const conversationId = params.get("conv")?.trim() || "";
	const jobId = params.get("jobId")?.trim() || "";
	const hiredView = params.get("view") === "worker" ? "worker" : "client";
	if (path === "/login") return {
		route: "/login",
		service,
		city,
		area,
		focusTaskForm,
		workerId,
		referralCode,
		tab,
		conversationId,
		jobId,
		hiredView
	};
	if (path === "/signup") return {
		route: "/signup",
		service,
		city,
		area,
		focusTaskForm,
		workerId,
		referralCode,
		tab,
		conversationId,
		jobId,
		hiredView
	};
	if (path === "/about") return {
		route: "/about",
		service,
		city,
		area,
		focusTaskForm,
		workerId,
		referralCode,
		tab,
		conversationId,
		jobId,
		hiredView
	};
	if (path === "/founder") return {
		route: "/founder",
		service,
		city,
		area,
		focusTaskForm,
		workerId,
		referralCode,
		tab,
		conversationId,
		jobId,
		hiredView
	};
	if (path === "/contact") return {
		route: "/contact",
		service,
		city,
		area,
		focusTaskForm,
		workerId,
		referralCode,
		tab,
		conversationId,
		jobId,
		hiredView
	};
	if (path === "/privacy") return {
		route: "/privacy",
		service,
		city,
		area,
		focusTaskForm,
		workerId,
		referralCode,
		tab,
		conversationId,
		jobId,
		hiredView
	};
	if (path === "/terms") return {
		route: "/terms",
		service,
		city,
		area,
		focusTaskForm,
		workerId,
		referralCode,
		tab,
		conversationId,
		jobId,
		hiredView
	};
	if (path === "/client-policy") return {
		route: "/client-policy",
		service,
		city,
		area,
		focusTaskForm,
		workerId,
		referralCode,
		tab,
		conversationId,
		jobId,
		hiredView
	};
	if (path === "/worker-policy") return {
		route: "/worker-policy",
		service,
		city,
		area,
		focusTaskForm,
		workerId,
		referralCode,
		tab,
		conversationId,
		jobId,
		hiredView
	};
	if (path === "/profile") return {
		route: "/profile",
		service,
		city,
		area,
		focusTaskForm,
		workerId,
		referralCode,
		tab,
		conversationId,
		jobId,
		hiredView
	};
	if (path === "/admin") return {
		route: "/admin",
		service,
		city,
		area,
		focusTaskForm,
		workerId,
		referralCode,
		tab,
		conversationId,
		jobId,
		hiredView
	};
	if (path === "/hired-jobs" || path === "/my-jobs" || path === "/active-jobs") return {
		route: "/hired-jobs",
		service,
		city,
		area,
		focusTaskForm,
		workerId,
		referralCode,
		tab,
		conversationId,
		jobId,
		hiredView
	};
	if (path === "/ai" || path === "/kaam-ai" || path === "/kaamai") return {
		route: "/ai",
		service,
		city,
		area,
		focusTaskForm,
		workerId,
		referralCode,
		tab,
		conversationId,
		jobId,
		hiredView
	};
	if (path === "/app" || path === "/" && params.get("autostart") === "1") return {
		route: "/app",
		service,
		city,
		area,
		focusTaskForm,
		workerId,
		referralCode,
		tab,
		conversationId,
		jobId,
		hiredView
	};
	if (path === "/") return {
		route: "/",
		service,
		city,
		area,
		focusTaskForm,
		workerId,
		referralCode,
		tab,
		conversationId,
		jobId,
		hiredView
	};
	return {
		route: "/404",
		service,
		city,
		area,
		focusTaskForm,
		workerId,
		referralCode,
		tab,
		conversationId,
		jobId,
		hiredView
	};
}
function KaamRouter({ initialUrl }) {
	const initial = parseRouteFromLocation(initialUrl);
	const [route, setRoute] = useState(initial.route);
	const [selectedService, setSelectedService] = useState(initial.service);
	const [selectedCity, setSelectedCity] = useState(initial.city);
	const [selectedArea, setSelectedArea] = useState(initial.area);
	const [focusTaskForm, setFocusTaskForm] = useState(initial.focusTaskForm);
	const [preferredWorkerId, setPreferredWorkerId] = useState(initial.workerId);
	const [initialTab, setInitialTab] = useState(initial.tab);
	const [activeMarketplaceTab, setActiveMarketplaceTab] = useState(initial.tab);
	const [navTick, setNavTick] = useState(0);
	const [initialConversationId, setInitialConversationId] = useState(initial.conversationId);
	const [initialJobId, setInitialJobId] = useState(initial.jobId);
	const [hiredView, setHiredView] = useState(initial.hiredView);
	const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
	const [hasMounted, setHasMounted] = useState(false);
	useEffect(() => {
		setHasMounted(true);
	}, []);
	useEffect(() => {
		applyRouteSeo(route);
	}, [route]);
	useEffect(() => {
		if (initial.referralCode) savePendingReferralCode(initial.referralCode);
	}, [initial.referralCode]);
	useEffect(() => {
		const onPopState = () => {
			const next = parseRouteFromLocation();
			setRoute(next.route);
			setSelectedService(next.service);
			if (next.city) setSelectedCity(next.city);
			if (next.area) setSelectedArea(next.area);
			setFocusTaskForm(next.focusTaskForm);
			setPreferredWorkerId(next.workerId);
			setInitialTab(next.tab);
			setActiveMarketplaceTab(next.tab);
			setNavTick((n) => n + 1);
			setInitialConversationId(next.conversationId);
			setInitialJobId(next.jobId);
			setHiredView(next.hiredView);
			if (next.referralCode) savePendingReferralCode(next.referralCode);
		};
		const onQuotaExceeded = () => setMapsQuotaExceeded(true);
		window.addEventListener("popstate", onPopState);
		window.addEventListener("gmp-quota-exceeded", onQuotaExceeded);
		return () => {
			window.removeEventListener("popstate", onPopState);
			window.removeEventListener("gmp-quota-exceeded", onQuotaExceeded);
		};
	}, []);
	const navigate = useCallback((nextRoute, query) => {
		const targetUrl = query ? `${nextRoute}?${query}` : nextRoute;
		if (typeof window !== "undefined") {
			if (window.location.pathname + window.location.search !== targetUrl) window.history.pushState({}, "", targetUrl);
			const next = parseRouteFromLocation();
			if (query?.includes("service=")) setSelectedService(next.service);
			if (next.city) setSelectedCity(next.city);
			if (next.area) setSelectedArea(next.area);
			setFocusTaskForm(next.focusTaskForm);
			setPreferredWorkerId(next.workerId);
			setInitialTab(next.tab);
			setActiveMarketplaceTab(next.tab);
			setNavTick((n) => n + 1);
			setInitialConversationId(next.conversationId);
			setInitialJobId(next.jobId);
			setHiredView(next.hiredView);
			if (next.referralCode) savePendingReferralCode(next.referralCode);
			setRoute(nextRoute);
			if (!query?.includes("jobId=")) window.scrollTo({
				top: 0,
				behavior: "instant"
			});
		}
	}, []);
	const handleSelectServiceFromLanding = useCallback((serviceId) => {
		setSelectedService(serviceId);
		navigate("/app", `post=1&service=${serviceId}`);
	}, [navigate]);
	const handleBookLocationFromLanding = useCallback((city, area) => {
		setSelectedCity(city);
		setSelectedArea(area);
		const params = new URLSearchParams();
		params.set("post", "1");
		if (city.trim()) params.set("city", city.trim());
		if (area.trim()) params.set("area", area.trim());
		navigate("/app", params.toString());
	}, [navigate]);
	return /* @__PURE__ */ jsxDEV("div", {
		className: "min-h-screen flex flex-col kaam-page-canvas text-slate-900",
		children: [
			/* @__PURE__ */ jsxDEV("a", {
				href: "#main-content",
				className: "sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-teal-700 focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg",
				children: "Skip to main content"
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 251,
				columnNumber: 7
			}, this),
			mapsQuotaExceeded && /* @__PURE__ */ jsxDEV("div", {
				className: "bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm",
				children: /* @__PURE__ */ jsxDEV("span", { children: [
					"Google Maps Platform quota reached. If you are the app owner, visit",
					" ",
					/* @__PURE__ */ jsxDEV("a", {
						href: "https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "underline font-semibold text-amber-950 hover:text-amber-800",
						children: "maps developer site"
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 261,
						columnNumber: 13
					}, this),
					" ",
					"for instructions to update your account."
				] }, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 259,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 258,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ jsxDEV(Navbar, {
				currentRoute: route,
				activeMarketplaceTab,
				navigate
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 273,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV(OccasionBanner, {}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 278,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("main", {
				id: "main-content",
				tabIndex: -1,
				className: "relative z-10 flex-1 focus:outline-none",
				children: [
					route !== "/" && /* @__PURE__ */ jsxDEV("div", {
						className: "max-w-7xl mx-auto px-6 pt-5",
						children: /* @__PURE__ */ jsxDEV(Breadcrumbs, {
							route,
							navigate
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 282,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 281,
						columnNumber: 11
					}, this),
					route === "/" && /* @__PURE__ */ jsxDEV(LandingPage, {
						navigate,
						onSelectService: handleSelectServiceFromLanding,
						onBookLocation: handleBookLocationFromLanding
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 286,
						columnNumber: 11
					}, this),
					route === "/login" && (hasMounted ? /* @__PURE__ */ jsxDEV(Suspense, {
						fallback: /* @__PURE__ */ jsxDEV(RouteLoadingFallback, {}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 294,
							columnNumber: 33
						}, this),
						children: /* @__PURE__ */ jsxDEV(LoginPage, { navigate }, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 295,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 294,
						columnNumber: 13
					}, this) : /* @__PURE__ */ jsxDEV(RouteLoadingFallback, {}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 298,
						columnNumber: 13
					}, this)),
					route === "/signup" && (hasMounted ? /* @__PURE__ */ jsxDEV(Suspense, {
						fallback: /* @__PURE__ */ jsxDEV(RouteLoadingFallback, {}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 302,
							columnNumber: 33
						}, this),
						children: /* @__PURE__ */ jsxDEV(SignupPage, { navigate }, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 303,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 302,
						columnNumber: 13
					}, this) : /* @__PURE__ */ jsxDEV(RouteLoadingFallback, {}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 306,
						columnNumber: 13
					}, this)),
					route === "/profile" && (hasMounted ? /* @__PURE__ */ jsxDEV(Suspense, {
						fallback: /* @__PURE__ */ jsxDEV(RouteLoadingFallback, {}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 310,
							columnNumber: 33
						}, this),
						children: /* @__PURE__ */ jsxDEV(UserProfilePage, { navigate }, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 311,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 310,
						columnNumber: 13
					}, this) : /* @__PURE__ */ jsxDEV(RouteLoadingFallback, {}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 314,
						columnNumber: 13
					}, this)),
					route === "/admin" && (hasMounted ? /* @__PURE__ */ jsxDEV(Suspense, {
						fallback: /* @__PURE__ */ jsxDEV(RouteLoadingFallback, {}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 318,
							columnNumber: 33
						}, this),
						children: /* @__PURE__ */ jsxDEV(AdminDashboardPage, { navigate }, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 319,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 318,
						columnNumber: 13
					}, this) : /* @__PURE__ */ jsxDEV(RouteLoadingFallback, {}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 322,
						columnNumber: 13
					}, this)),
					route === "/app" && (hasMounted ? /* @__PURE__ */ jsxDEV(Suspense, {
						fallback: /* @__PURE__ */ jsxDEV(RouteLoadingFallback, {}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 326,
							columnNumber: 33
						}, this),
						children: /* @__PURE__ */ jsxDEV(MarketplacePage, {
							initialService: selectedService,
							initialCity: selectedCity || "Lahore",
							initialArea: selectedArea,
							focusTaskForm,
							initialWorkerId: preferredWorkerId,
							initialTab,
							navTick,
							onTabChange: setActiveMarketplaceTab,
							initialConversationId,
							initialJobId,
							navigate
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 327,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 326,
						columnNumber: 13
					}, this) : /* @__PURE__ */ jsxDEV(RouteLoadingFallback, {}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 342,
						columnNumber: 13
					}, this)),
					route === "/hired-jobs" && (hasMounted ? /* @__PURE__ */ jsxDEV(Suspense, {
						fallback: /* @__PURE__ */ jsxDEV(RouteLoadingFallback, {}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 346,
							columnNumber: 33
						}, this),
						children: /* @__PURE__ */ jsxDEV(HiredJobsPage, {
							initialJobId,
							initialView: hiredView,
							navigate
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 347,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 346,
						columnNumber: 13
					}, this) : /* @__PURE__ */ jsxDEV(RouteLoadingFallback, {}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 354,
						columnNumber: 13
					}, this)),
					route === "/ai" && (hasMounted ? /* @__PURE__ */ jsxDEV(Suspense, {
						fallback: /* @__PURE__ */ jsxDEV(RouteLoadingFallback, {}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 358,
							columnNumber: 33
						}, this),
						children: /* @__PURE__ */ jsxDEV(KaamAIPage, {
							initialCity: selectedCity || "Lahore",
							initialArea: selectedArea,
							navigate
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 359,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 358,
						columnNumber: 13
					}, this) : /* @__PURE__ */ jsxDEV(RouteLoadingFallback, {}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 366,
						columnNumber: 13
					}, this)),
					route === "/about" && /* @__PURE__ */ jsxDEV(AboutPage, { navigate }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 368,
						columnNumber: 32
					}, this),
					route === "/founder" && /* @__PURE__ */ jsxDEV(FounderPage, { navigate }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 369,
						columnNumber: 34
					}, this),
					route === "/contact" && /* @__PURE__ */ jsxDEV(ContactPage, { navigate }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 370,
						columnNumber: 34
					}, this),
					route === "/privacy" && /* @__PURE__ */ jsxDEV(PrivacyPolicyPage, { navigate }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 371,
						columnNumber: 34
					}, this),
					route === "/terms" && /* @__PURE__ */ jsxDEV(TermsConditionsPage, { navigate }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 372,
						columnNumber: 32
					}, this),
					route === "/client-policy" && /* @__PURE__ */ jsxDEV(ClientPolicyPage, { navigate }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 373,
						columnNumber: 40
					}, this),
					route === "/worker-policy" && /* @__PURE__ */ jsxDEV(WorkerPolicyPage, { navigate }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 374,
						columnNumber: 40
					}, this),
					route === "/404" && /* @__PURE__ */ jsxDEV(NotFoundPage, { navigate }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 375,
						columnNumber: 30
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 279,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV(Footer, { navigate }, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 377,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV(OccasionStageLayer, {}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 378,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV(LiveNotificationToasts, { navigate }, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 379,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV(ScrollToTopButton, {}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 380,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV(OfflineIndicator, {}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 381,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 250,
		columnNumber: 5
	}, this);
}
function App({ initialUrl } = {}) {
	return /* @__PURE__ */ jsxDEV(ErrorBoundary, { children: /* @__PURE__ */ jsxDEV(LanguageProvider, { children: /* @__PURE__ */ jsxDEV(AuthProvider, { children: /* @__PURE__ */ jsxDEV(ThemeProvider, {
		initialUrl,
		children: /* @__PURE__ */ jsxDEV(KaamRouter, { initialUrl }, void 0, false, {
			fileName: _jsxFileName$1,
			lineNumber: 392,
			columnNumber: 13
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 391,
		columnNumber: 11
	}, this) }, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 390,
		columnNumber: 9
	}, this) }, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 389,
		columnNumber: 7
	}, this) }, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 388,
		columnNumber: 5
	}, this);
}
// src/entry-server.tsx
var _jsxFileName = "/app/applet/src/entry-server.tsx";
function escapeHtmlAttr(value) {
	return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function serializeJsonLd(data) {
	return JSON.stringify(data).replace(/</g, "\\u003c");
}
function render(url, origin) {
	const cleanOrigin = origin.replace(/\/+$/, "");
	const parsed = parseRouteFromLocation(url);
	const isNotFound = parsed.route === "/404";
	const statusCode = isNotFound ? 404 : 200;
	const seo = getPageSeo(parsed.route);
	const canonicalUrl = `${cleanOrigin}${parsed.route === "/" ? "/" : parsed.route === "/404" ? "/404" : parsed.route}`;
	const ogImageUrl = `${cleanOrigin}${seo.ogImage || "/og-kaam-1200x630.png"}`;
	const robotsContent = seo.robots || "index, follow";
	const html = renderToString(/* @__PURE__ */ jsxDEV(App, { initialUrl: url }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 43,
		columnNumber: 31
	}, this));
	const orgJsonLd = buildOrganizationJsonLd(cleanOrigin);
	const breadcrumbJsonLd = buildBreadcrumbListJsonLd(parsed.route, cleanOrigin);
	const headParts = [
		`<title>${escapeHtmlAttr(seo.title)}</title>`,
		`<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`,
		`<meta name="robots" content="${escapeHtmlAttr(robotsContent)}" />`,
		`<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
		`<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`,
		`<meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />`,
		`<meta property="og:type" content="website" />`,
		`<meta property="og:site_name" content="کام · Kaam" />`,
		`<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
		`<meta property="og:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
		`<meta property="og:image:width" content="1200" />`,
		`<meta property="og:image:height" content="630" />`,
		`<meta property="og:image:alt" content="${escapeHtmlAttr(DEFAULT_OG_IMAGE_ALT)}" />`,
		`<meta name="twitter:card" content="summary_large_image" />`,
		`<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`,
		`<meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />`,
		`<meta name="twitter:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
		`<script id="kaam-app-jsonld" type="application/ld+json">${serializeJsonLd(orgJsonLd)}<\/script>`,
		`<script id="kaam-breadcrumb-jsonld" type="application/ld+json">${serializeJsonLd(breadcrumbJsonLd)}<\/script>`
	];
	return {
		html,
		route: parsed.route,
		isNotFound,
		statusCode,
		headHtml: headParts.join("\n    ")
	};
}
export { IdCard as A, Bot as B, Search as C, MessageSquare as D, Palette as E, CircleQuestionMark as F, BadgeCheck as H, CircleCheck as I, CircleAlert as L, ExternalLink as M, Download as N, MapPin as O, Clock as P, ChevronDown as R, Send as S, Plus as T, Award as U, BellRing as V, ArrowRight as W, TriangleAlert as _, OccasionHeaderArtwork as a, SlidersHorizontal as b, BrandLogo as c, useLanguage as d, Zap as f, UserCheck as g, User as h, service_carpentry_craft_1795509896355_default as i, History as j, Mail as k, OccasionMotifIcon as l, Wrench as m, service_plumbing_craft_1795509895343_default as n, SafetyTips as o, X as p, service_home_cleaning_1795509896433_default as r, render, SafetyTips_exports as s, TradeIcon as t, useTheme as u, Star as v, RefreshCw as w, ShieldCheck as x, Sparkles as y, Briefcase as z };
