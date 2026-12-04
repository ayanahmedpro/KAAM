import { C as Search, D as MessageSquare, H as BadgeCheck, O as MapPin, d as useLanguage } from "../entry-server.js";
import { a as Navigation } from "./SuccessCheckmarkAnimation-SOEZpwkE.js";
import { t as createLucideIcon } from "./createLucideIcon-EzTpDrp8.js";
import { t as RotateCcw } from "./rotate-ccw-ko8nddAw.js";
import { t as nearby_area_map_1795511596265_default } from "./nearby_area_map_1795511596265-CfEa2a5d.js";
import { $ as computeWorkerStats, Dt as generateSimulatedGpsWaypoints, N as calculateDistanceKm, Ot as getAreasForCity, Xn as SERVICE_BY_ID, _t as formatCurrencyRs, en as isWorkerVerifiedBadge, gn as resolveLocationCoordinates, qt as interpolateTrackedWorkerPosition, yn as resolveSimulatedWorkerOrigin } from "./kaamLogic-CZR4QLYr.js";
import { r as StarRating } from "./AcceptedJobChatPanel-DcBta3v5.js";
import { t as VerifiedWorkerBadge } from "./VerifiedWorkerBadge-DcvVv_eQ.js";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
import { APIProvider, AdvancedMarker, AdvancedMarkerAnchorPoint, InfoWindow, Map, useAdvancedMarkerRef, useMap, useMapsLibrary } from "@vis.gl/react-google-maps";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Pause = createLucideIcon("pause", [["rect", {
	x: "14",
	y: "3",
	width: "5",
	height: "18",
	rx: "1",
	key: "kaeet6"
}], ["rect", {
	x: "5",
	y: "3",
	width: "5",
	height: "18",
	rx: "1",
	key: "1wsw3u"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Play = createLucideIcon("play", [["path", {
	d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
	key: "10ikf1"
}]]);
// src/components/LiveTrackingMap.tsx
var _jsxFileName = "/app/applet/src/components/LiveTrackingMap.tsx";
var MAPS_API_KEY = "";
var GPS_SIMULATION_STEPS = 14;
var GPS_SIMULATION_INTERVAL_MS = 1200;
function isQuotaError(err) {
	const raw = err instanceof Error ? err.message : String(err || "");
	return raw.includes("RESOURCE_EXHAUSTED") || raw.includes("OVER_QUERY_LIMIT") || raw.includes("OverQuotaMapError") || raw.includes("QuotaExceededError") || raw.includes("429");
}
function MapCameraSync({ center, zoom }) {
	const map = useMap();
	useEffect(() => {
		if (!map) return;
		map.panTo(center);
		if (typeof zoom === "number") map.setZoom(zoom);
	}, [
		map,
		center.lat,
		center.lng,
		zoom
	]);
	return null;
}
function TrackingPolylineLayer({ remainingPath, fullRoutePath }) {
	const map = useMap();
	const mapsLib = useMapsLibrary("maps");
	const plannedLineRef = useRef(null);
	const activeLineRef = useRef(null);
	useEffect(() => {
		if (!map || !mapsLib) return;
		const plannedLine = new mapsLib.Polyline({
			path: fullRoutePath,
			geodesic: true,
			strokeColor: "#0F766E",
			strokeOpacity: .25,
			strokeWeight: 3,
			map
		});
		const activeLine = new mapsLib.Polyline({
			path: remainingPath,
			geodesic: true,
			strokeColor: "#0F766E",
			strokeOpacity: .92,
			strokeWeight: 4,
			map
		});
		plannedLineRef.current = plannedLine;
		activeLineRef.current = activeLine;
		return () => {
			plannedLine.setMap(null);
			activeLine.setMap(null);
			plannedLineRef.current = null;
			activeLineRef.current = null;
		};
	}, [map, mapsLib]);
	useEffect(() => {
		plannedLineRef.current?.setPath(fullRoutePath);
	}, [fullRoutePath]);
	useEffect(() => {
		activeLineRef.current?.setPath(remainingPath);
	}, [remainingPath]);
	return null;
}
function WorkerPinWithInfoWindow({ pin, isChosen, isFocused, onSelect }) {
	const [markerRef, marker] = useAdvancedMarkerRef();
	return /* @__PURE__ */ jsxDEV(Fragment, { children: [/* @__PURE__ */ jsxDEV(AdvancedMarker, {
		ref: markerRef,
		position: pin.coords,
		anchorPoint: AdvancedMarkerAnchorPoint.BOTTOM,
		title: `${pin.worker.displayName} · ${pin.locationName}`,
		zIndex: isChosen ? 900 : isFocused ? 850 : 500,
		onClick: () => onSelect(pin.worker.uid),
		children: /* @__PURE__ */ jsxDEV("div", {
			className: `px-2.5 py-1 rounded-lg border text-[11px] font-semibold shadow-sm whitespace-nowrap flex items-center gap-1 transition-transform ${isChosen ? "bg-teal-700 text-white border-teal-800 scale-105" : isFocused ? "bg-amber-600 text-white border-amber-700 scale-105" : "bg-white text-slate-900 border-slate-300"}`,
			children: [
				/* @__PURE__ */ jsxDEV(MapPin, { className: "w-3 h-3 shrink-0" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 178,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("span", { children: pin.worker.displayName.split(" ")[0] }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 179,
					columnNumber: 11
				}, this),
				isWorkerVerifiedBadge(pin.worker) && /* @__PURE__ */ jsxDEV(BadgeCheck, {
					className: `w-3 h-3 shrink-0 ${isChosen || isFocused ? "text-emerald-200" : "text-emerald-700"}`,
					"aria-label": "Verified worker"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 181,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ jsxDEV("span", {
					className: "opacity-80 font-normal",
					children: ["· ", pin.worker.area]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 188,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 169,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 161,
		columnNumber: 7
	}, this), isFocused && marker && /* @__PURE__ */ jsxDEV(InfoWindow, {
		anchor: marker,
		onCloseClick: () => onSelect(""),
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "text-xs text-slate-900 space-y-1 max-w-[210px]",
			children: [
				/* @__PURE__ */ jsxDEV("div", {
					className: "flex flex-wrap items-center gap-1.5",
					children: [/* @__PURE__ */ jsxDEV("p", {
						className: "font-bold",
						children: pin.worker.displayName
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 196,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV(VerifiedWorkerBadge, {
						worker: pin.worker,
						size: "xs"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 197,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 195,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ jsxDEV("p", {
					className: "text-slate-600",
					children: [
						pin.locationName,
						" ·",
						" ",
						/* @__PURE__ */ jsxDEV("span", {
							className: pin.worker.isAvailable ? "text-teal-700 font-semibold" : "text-slate-500",
							children: pin.worker.isAvailable ? "Available" : "Busy"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 201,
							columnNumber: 15
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 199,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ jsxDEV("p", {
					className: "font-mono-tabular font-semibold text-teal-800",
					children: [
						formatCurrencyRs(pin.worker.baseRate),
						" · ",
						pin.distanceKm,
						" km (~",
						pin.etaMinutes,
						" min)"
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 205,
					columnNumber: 13
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 194,
			columnNumber: 11
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 193,
		columnNumber: 9
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 160,
		columnNumber: 5
	}, this);
}
function NeighborhoodLocationPin({ anchor, isActive, onPick }) {
	return /* @__PURE__ */ jsxDEV(AdvancedMarker, {
		position: {
			lat: anchor.lat,
			lng: anchor.lng
		},
		anchorPoint: AdvancedMarkerAnchorPoint.BOTTOM,
		title: anchor.locationName,
		zIndex: isActive ? 400 : 200,
		onClick: () => onPick(anchor),
		children: /* @__PURE__ */ jsxDEV("div", {
			className: `px-2 py-0.5 rounded-md border text-[10px] font-semibold whitespace-nowrap shadow-xs transition-colors flex items-center gap-1 ${isActive ? "bg-slate-900 text-white border-slate-950" : "bg-white/95 text-slate-700 border-slate-300 hover:border-teal-700"}`,
			children: [/* @__PURE__ */ jsxDEV(MapPin, { className: `w-2.5 h-2.5 shrink-0 ${isActive ? "text-teal-300" : "text-teal-700"}` }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 239,
				columnNumber: 9
			}, this), /* @__PURE__ */ jsxDEV("span", { children: anchor.area }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 240,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 232,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 225,
		columnNumber: 5
	}, this);
}
function GooglePlaceSearchControl({ city, onPlacePicked }) {
	const placesLib = useMapsLibrary("places");
	const sessionTokenRef = useRef(null);
	const [query, setQuery] = useState("");
	const [suggestions, setSuggestions] = useState([]);
	const [searching, setSearching] = useState(false);
	useEffect(() => {
		const trimmed = query.trim();
		if (!placesLib || trimmed.length < 3) {
			setSuggestions([]);
			return;
		}
		const timer = window.setTimeout(async () => {
			try {
				const { AutocompleteSessionToken, AutocompleteSuggestion } = placesLib;
				if (!sessionTokenRef.current) sessionTokenRef.current = new AutocompleteSessionToken();
				setSearching(true);
				const searchInput = city && !trimmed.toLowerCase().includes(city.toLowerCase()) ? `${trimmed}, ${city}` : trimmed;
				const res = await AutocompleteSuggestion.fetchAutocompleteSuggestions({
					input: searchInput,
					includedRegionCodes: ["pk"],
					sessionToken: sessionTokenRef.current
				});
				setSuggestions((res.suggestions || []).slice(0, 5));
			} catch (err) {
				if (isQuotaError(err)) window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
				setSuggestions([]);
			} finally {
				setSearching(false);
			}
		}, 320);
		return () => window.clearTimeout(timer);
	}, [
		placesLib,
		query,
		city
	]);
	const handleSelectSuggestion = useCallback(async (suggestion) => {
		if (!suggestion.placePrediction) return;
		try {
			const place = suggestion.placePrediction.toPlace();
			await place.fetchFields({ fields: [
				"displayName",
				"formattedAddress",
				"location"
			] });
			const loc = place.location;
			if (loc) onPlacePicked({
				area: place.displayName || suggestion.placePrediction.mainText?.text || suggestion.placePrediction.text.text,
				lat: Number(loc.lat().toFixed(5)),
				lng: Number(loc.lng().toFixed(5))
			});
			setQuery("");
			setSuggestions([]);
			sessionTokenRef.current = null;
		} catch (err) {
			if (isQuotaError(err)) window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
		}
	}, [onPlacePicked]);
	if (!placesLib) return null;
	return /* @__PURE__ */ jsxDEV("div", {
		className: "relative",
		children: [/* @__PURE__ */ jsxDEV("div", {
			className: "relative",
			children: [/* @__PURE__ */ jsxDEV(Search, { className: "w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 345,
				columnNumber: 9
			}, this), /* @__PURE__ */ jsxDEV("input", {
				type: "text",
				value: query,
				onChange: (e) => setQuery(e.target.value),
				"aria-label": "Search neighborhood or landmark on Google Maps",
				placeholder: `Search exact street or block in ${city || "Pakistan"}...`,
				className: "w-full pl-8 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-teal-700"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 346,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 344,
			columnNumber: 7
		}, this), (searching || suggestions.length > 0) && /* @__PURE__ */ jsxDEV("ul", {
			className: "absolute left-0 right-0 top-full mt-1 bg-white border border-slate-200 rounded-xl shadow-md z-30 divide-y divide-slate-100 max-h-48 overflow-y-auto",
			children: searching && suggestions.length === 0 ? /* @__PURE__ */ jsxDEV("li", {
				className: "px-3 py-2 text-xs text-slate-500",
				children: "Searching Google Maps..."
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 358,
				columnNumber: 13
			}, this) : suggestions.map((s, idx) => /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV("button", {
				type: "button",
				onClick: () => void handleSelectSuggestion(s),
				className: "w-full text-left px-3 py-2 text-xs text-slate-800 hover:bg-teal-50 flex items-center gap-2",
				children: [/* @__PURE__ */ jsxDEV(MapPin, { className: "w-3.5 h-3.5 text-teal-700 shrink-0" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 367,
					columnNumber: 19
				}, this), /* @__PURE__ */ jsxDEV("span", {
					className: "truncate",
					children: s.placePrediction?.text.text
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 368,
					columnNumber: 19
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 362,
				columnNumber: 17
			}, this) }, idx, false, {
				fileName: _jsxFileName,
				lineNumber: 361,
				columnNumber: 15
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 356,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 343,
		columnNumber: 5
	}, this);
}
function LiveTrackingMap({ isAuthenticated, city, area, customerCoords, mapPins, reviews, activeTrackedJob, allWorkers, preferredWorkerId, activePinWorkerId, onSelectPinWorker, onSelectLocation, onRequestWorker, onViewProfile, onMessageWorker }) {
	const { language } = useLanguage();
	const [mapFailed, setMapFailed] = useState(false);
	const [simStepIndex, setSimStepIndex] = useState(0);
	const [isSimulating, setIsSimulating] = useState(true);
	const [previewPinWorkerId, setPreviewPinWorkerId] = useState(null);
	useEffect(() => {
		const onQuota = () => setMapFailed(true);
		window.addEventListener("gmp-quota-exceeded", onQuota);
		return () => window.removeEventListener("gmp-quota-exceeded", onQuota);
	}, []);
	const selectedPin = mapPins.find((p) => p.worker.uid === (activePinWorkerId || preferredWorkerId)) || mapPins[0] || null;
	const previewWorkerPin = !activeTrackedJob && previewPinWorkerId ? mapPins.find((p) => p.worker.uid === previewPinWorkerId) || null : null;
	const isTrackingActive = Boolean(activeTrackedJob || previewWorkerPin);
	const trackingSessionKey = activeTrackedJob ? `job_${activeTrackedJob.id}_${activeTrackedJob.status}` : previewWorkerPin ? `preview_${previewWorkerPin.worker.uid}_${customerCoords.lat}_${customerCoords.lng}` : "idle";
	useEffect(() => {
		setSimStepIndex(0);
		setIsSimulating(Boolean(activeTrackedJob || previewWorkerPin));
	}, [
		trackingSessionKey,
		activeTrackedJob,
		previewWorkerPin
	]);
	const trackedWorker = activeTrackedJob?.assignedWorkerId ? allWorkers.find((w) => w.uid === activeTrackedJob.assignedWorkerId) || null : previewWorkerPin?.worker || null;
	const trackedWorkerName = activeTrackedJob?.assignedWorkerName || trackedWorker?.displayName || "Assigned Worker";
	const rawWorkerCoords = trackedWorker ? resolveLocationCoordinates({
		city: trackedWorker.city,
		area: trackedWorker.area,
		explicitLat: trackedWorker.lat,
		explicitLng: trackedWorker.lng,
		locationName: trackedWorker.locationName,
		seed: trackedWorker.uid
	}) : null;
	const trackedJobCoords = useMemo(() => activeTrackedJob ? resolveLocationCoordinates({
		city: activeTrackedJob.city,
		area: activeTrackedJob.area,
		explicitLat: activeTrackedJob.lat,
		explicitLng: activeTrackedJob.lng,
		locationName: activeTrackedJob.locationName,
		seed: activeTrackedJob.id
	}) : customerCoords, [activeTrackedJob, customerCoords]);
	const simulatedOrigin = useMemo(() => isTrackingActive ? resolveSimulatedWorkerOrigin(trackedJobCoords, rawWorkerCoords, activeTrackedJob?.id || previewWorkerPin?.worker.uid || "kaam_route") : null, [
		isTrackingActive,
		trackedJobCoords,
		rawWorkerCoords?.lat,
		rawWorkerCoords?.lng,
		activeTrackedJob?.id,
		previewWorkerPin?.worker.uid
	]);
	const simulatedWaypoints = useMemo(() => simulatedOrigin ? generateSimulatedGpsWaypoints(simulatedOrigin, trackedJobCoords, GPS_SIMULATION_STEPS) : [], [simulatedOrigin, trackedJobCoords]);
	const trackingProgress = useMemo(() => simulatedWaypoints.length > 0 ? interpolateTrackedWorkerPosition(simulatedWaypoints, simStepIndex) : null, [simulatedWaypoints, simStepIndex]);
	useEffect(() => {
		if (!isTrackingActive || !isSimulating || simulatedWaypoints.length === 0) return;
		if (simStepIndex >= simulatedWaypoints.length - 1) return;
		const timer = window.setInterval(() => {
			setSimStepIndex((prev) => prev < simulatedWaypoints.length - 1 ? prev + 1 : prev);
		}, GPS_SIMULATION_INTERVAL_MS);
		return () => window.clearInterval(timer);
	}, [
		isTrackingActive,
		isSimulating,
		simStepIndex,
		simulatedWaypoints.length
	]);
	const fallbackWorkerStartPercent = useMemo(() => {
		if (previewWorkerPin) return {
			x: previewWorkerPin.xPercent,
			y: previewWorkerPin.yPercent
		};
		if (activeTrackedJob) {
			const matchedPin = mapPins.find((p) => p.worker.uid === activeTrackedJob.assignedWorkerId);
			if (matchedPin) return {
				x: matchedPin.xPercent,
				y: matchedPin.yPercent
			};
		}
		return {
			x: 18,
			y: 24
		};
	}, [
		previewWorkerPin,
		activeTrackedJob,
		mapPins
	]);
	const fallbackProgressRatio = trackingProgress ? trackingProgress.progressPercent / 100 : 0;
	const fallbackAnimatedWorkerX = Number((fallbackWorkerStartPercent.x + (50 - fallbackWorkerStartPercent.x) * fallbackProgressRatio).toFixed(2));
	const fallbackAnimatedWorkerY = Number((fallbackWorkerStartPercent.y + (50 - fallbackWorkerStartPercent.y) * fallbackProgressRatio).toFixed(2));
	const cityAnchors = getAreasForCity(city || "Lahore");
	const useInteractiveGoogleMap = Boolean(MAPS_API_KEY) && !mapFailed;
	const handleAnchorPick = (anchor) => {
		onSelectLocation?.({
			city: anchor.city,
			area: anchor.area,
			lat: anchor.lat,
			lng: anchor.lng
		});
	};
	return /* @__PURE__ */ jsxDEV("div", {
		className: "space-y-2.5",
		children: [onSelectLocation && cityAnchors.length > 0 && /* @__PURE__ */ jsxDEV("div", {
			className: "flex flex-wrap items-center gap-1.5",
			children: cityAnchors.slice(0, 6).map((anchor) => {
				const isSelected = area.trim().toLowerCase() === anchor.area.toLowerCase();
				return /* @__PURE__ */ jsxDEV("button", {
					type: "button",
					onClick: () => handleAnchorPick(anchor),
					className: `px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors whitespace-nowrap ${isSelected ? "bg-slate-900 text-white border-slate-900" : "bg-[#FAFAF9] text-slate-700 border-slate-200 hover:border-teal-700"}`,
					children: anchor.area
				}, anchor.locationName, false, {
					fileName: _jsxFileName,
					lineNumber: 558,
					columnNumber: 15
				}, this);
			})
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 554,
			columnNumber: 9
		}, this), /* @__PURE__ */ jsxDEV("div", {
			className: "rounded-xl border border-slate-200 overflow-hidden bg-[#FAFAF9]",
			children: [
				isTrackingActive && trackingProgress && /* @__PURE__ */ jsxDEV("div", {
					"data-testid": "live-gps-tracking-banner",
					className: "px-4 py-3 bg-teal-50 border-b border-teal-200 space-y-2 text-xs",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap items-center gap-2 font-semibold text-teal-950 min-w-0",
							children: [
								/* @__PURE__ */ jsxDEV(Navigation, { className: "w-3.5 h-3.5 text-teal-700 shrink-0" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 584,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ jsxDEV("span", {
									className: "truncate",
									children: [
										activeTrackedJob ? `Live Tracking (${activeTrackedJob.status === "in_progress" ? "In Progress · Working" : "Accepted · En Route"}):` : "Simulated Route:",
										" ",
										trackedWorkerName,
										" → ",
										trackedJobCoords.locationName
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 585,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ jsxDEV("span", {
									className: `px-2 py-0.5 rounded-md border text-[10px] font-bold uppercase ${trackingProgress.hasArrived || activeTrackedJob?.status === "in_progress" ? "bg-emerald-700 text-white border-emerald-700" : "bg-white text-teal-800 border-teal-200"}`,
									children: activeTrackedJob?.status === "in_progress" ? "On Site / In Progress" : trackingProgress.statusLabel
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 591,
									columnNumber: 17
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 583,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ jsxDEV("span", {
									className: "font-mono-tabular font-semibold text-teal-900",
									children: trackingProgress.hasArrived ? "0.0 km · Arrived" : `${trackingProgress.distanceKm.toFixed(1)} km · ~${trackingProgress.etaMinutes} min ETA`
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 603,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									disabled: trackingProgress.hasArrived,
									onClick: () => setIsSimulating((prev) => !prev),
									className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-teal-300 text-teal-900 hover:bg-teal-100 text-[11px] font-semibold disabled:opacity-50 whitespace-nowrap shrink-0",
									children: isSimulating && !trackingProgress.hasArrived ? /* @__PURE__ */ jsxDEV(Fragment, { children: [/* @__PURE__ */ jsxDEV(Pause, { className: "w-3 h-3" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 616,
										columnNumber: 23
									}, this), "Pause"] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 615,
										columnNumber: 21
									}, this) : /* @__PURE__ */ jsxDEV(Fragment, { children: [/* @__PURE__ */ jsxDEV(Play, { className: "w-3 h-3" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 621,
										columnNumber: 23
									}, this), "Resume"] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 620,
										columnNumber: 21
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 608,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => {
										setSimStepIndex(0);
										setIsSimulating(true);
									},
									className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-slate-700 hover:border-teal-700 text-[11px] font-semibold whitespace-nowrap shrink-0",
									children: [/* @__PURE__ */ jsxDEV(RotateCcw, { className: "w-3 h-3" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 634,
										columnNumber: 19
									}, this), "Restart Route"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 626,
									columnNumber: 17
								}, this),
								previewWorkerPin && !activeTrackedJob && /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => setPreviewPinWorkerId(null),
									className: "px-2 py-1 text-[11px] font-semibold text-slate-600 hover:text-slate-900 whitespace-nowrap",
									children: "Close"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 638,
									columnNumber: 19
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 602,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 582,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center justify-between gap-3 text-[11px] text-teal-900",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "flex items-center gap-2 flex-1 min-w-[160px]",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "flex-1 h-2 bg-teal-200/70 rounded-full overflow-hidden",
								children: /* @__PURE__ */ jsxDEV("div", {
									className: "h-full bg-teal-700 rounded-full transition-all duration-500",
									style: { width: `${trackingProgress.progressPercent}%` }
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 652,
									columnNumber: 19
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 651,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("span", {
								className: "font-mono-tabular font-bold shrink-0",
								children: [trackingProgress.progressPercent, "%"]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 657,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 650,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("span", {
							className: "font-mono-tabular text-teal-800",
							children: [
								"Worker GPS: ",
								trackingProgress.coords.lat.toFixed(4),
								",",
								" ",
								trackingProgress.coords.lng.toFixed(4)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 661,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 649,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 578,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "relative h-72 sm:h-80 w-full bg-slate-100",
					"data-testid": "live-tracking-map",
					children: useInteractiveGoogleMap ? /* @__PURE__ */ jsxDEV(APIProvider, {
						apiKey: MAPS_API_KEY,
						libraries: [
							"marker",
							"maps",
							"places",
							"geocoding"
						],
						language: language === "ur" ? "ur" : "en",
						region: "PK",
						children: [onSelectLocation && /* @__PURE__ */ jsxDEV("div", {
							className: "p-2 bg-[#FAFAF9]/95 border-b border-slate-200",
							children: /* @__PURE__ */ jsxDEV(GooglePlaceSearchControl, {
								city,
								onPlacePicked: onSelectLocation
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 680,
								columnNumber: 19
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 679,
							columnNumber: 17
						}, this), /* @__PURE__ */ jsxDEV(Map, {
							defaultCenter: trackedJobCoords,
							defaultZoom: 13,
							mapId: "DEMO_MAP_ID",
							gestureHandling: "greedy",
							disableDefaultUI: false,
							internalUsageAttributionIds: ["gmp_mcp_codeassist_v1_aistudio"],
							className: onSelectLocation ? "w-full h-[calc(100%-3rem)]" : "w-full h-full",
							children: [
								/* @__PURE__ */ jsxDEV(MapCameraSync, {
									center: trackedJobCoords,
									zoom: 13
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 693,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ jsxDEV(AdvancedMarker, {
									position: trackedJobCoords,
									anchorPoint: AdvancedMarkerAnchorPoint.BOTTOM,
									title: trackedJobCoords.locationName,
									zIndex: 700,
									children: /* @__PURE__ */ jsxDEV("div", {
										className: "px-2.5 py-1 rounded-lg bg-slate-900 text-white border border-white text-[11px] font-bold shadow-md whitespace-nowrap flex items-center gap-1.5",
										children: [/* @__PURE__ */ jsxDEV(MapPin, { className: "w-3 h-3 text-teal-300 shrink-0" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 703,
											columnNumber: 21
										}, this), /* @__PURE__ */ jsxDEV("span", { children: trackedJobCoords.locationName }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 704,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 702,
										columnNumber: 19
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 696,
									columnNumber: 17
								}, this),
								cityAnchors.filter((anchor) => calculateDistanceKm(trackedJobCoords, {
									lat: anchor.lat,
									lng: anchor.lng
								}) > .35).map((anchor) => /* @__PURE__ */ jsxDEV(NeighborhoodLocationPin, {
									anchor,
									isActive: area.trim().toLowerCase() === anchor.area.toLowerCase(),
									onPick: handleAnchorPick
								}, anchor.locationName, false, {
									fileName: _jsxFileName,
									lineNumber: 716,
									columnNumber: 21
								}, this)),
								mapPins.map((pin) => /* @__PURE__ */ jsxDEV(WorkerPinWithInfoWindow, {
									pin,
									isChosen: preferredWorkerId === pin.worker.uid,
									isFocused: selectedPin?.worker.uid === pin.worker.uid,
									onSelect: onSelectPinWorker
								}, pin.worker.uid, false, {
									fileName: _jsxFileName,
									lineNumber: 726,
									columnNumber: 19
								}, this)),
								isTrackingActive && trackingProgress && /* @__PURE__ */ jsxDEV(Fragment, { children: [/* @__PURE__ */ jsxDEV(TrackingPolylineLayer, {
									remainingPath: trackingProgress.remainingWaypoints,
									fullRoutePath: simulatedWaypoints
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 738,
									columnNumber: 21
								}, this), /* @__PURE__ */ jsxDEV(AdvancedMarker, {
									position: trackingProgress.coords,
									anchorPoint: AdvancedMarkerAnchorPoint.BOTTOM,
									title: `En Route: ${trackedWorkerName}`,
									zIndex: 980,
									children: /* @__PURE__ */ jsxDEV("div", {
										className: "px-2.5 py-1 rounded-lg bg-teal-700 text-white border-2 border-white text-[11px] font-bold shadow-lg whitespace-nowrap flex items-center gap-1.5",
										children: [
											/* @__PURE__ */ jsxDEV(Navigation, { className: "w-3 h-3 text-amber-300 shrink-0" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 749,
												columnNumber: 25
											}, this),
											/* @__PURE__ */ jsxDEV("span", { children: trackedWorkerName.split(" ")[0] }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 750,
												columnNumber: 25
											}, this),
											/* @__PURE__ */ jsxDEV("span", {
												className: "font-mono-tabular text-teal-100",
												children: trackingProgress.hasArrived ? "· Arrived" : `· ~${trackingProgress.etaMinutes}m`
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 751,
												columnNumber: 25
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 748,
										columnNumber: 23
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 742,
									columnNumber: 21
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 737,
									columnNumber: 19
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 684,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 672,
						columnNumber: 13
					}, this) : /* @__PURE__ */ jsxDEV("div", {
						className: "relative w-full h-full overflow-hidden",
						children: [
							/* @__PURE__ */ jsxDEV("img", {
								src: nearby_area_map_1795511596265_default,
								alt: `Neighborhood map around ${customerCoords.locationName}`,
								loading: "lazy",
								decoding: "async",
								width: 960,
								height: 536,
								className: "w-full h-full object-cover opacity-90"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 765,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								"aria-hidden": "true",
								className: "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border border-teal-600/35 bg-teal-500/10 pointer-events-none"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 774,
								columnNumber: 15
							}, this),
							isTrackingActive && trackingProgress && /* @__PURE__ */ jsxDEV("svg", {
								"aria-hidden": "true",
								viewBox: "0 0 100 100",
								preserveAspectRatio: "none",
								className: "absolute inset-0 w-full h-full pointer-events-none z-10",
								children: [/* @__PURE__ */ jsxDEV("line", {
									x1: fallbackWorkerStartPercent.x,
									y1: fallbackWorkerStartPercent.y,
									x2: 50,
									y2: 50,
									stroke: "#0F766E",
									strokeOpacity: "0.28",
									strokeWidth: "0.9",
									strokeDasharray: "2 1.5"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 787,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("line", {
									x1: fallbackAnimatedWorkerX,
									y1: fallbackAnimatedWorkerY,
									x2: 50,
									y2: 50,
									stroke: "#0F766E",
									strokeOpacity: "0.92",
									strokeWidth: "1.2"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 797,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 781,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none z-10",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[11px] font-semibold shadow-sm whitespace-nowrap",
									children: trackedJobCoords.locationName
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 811,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("div", { className: "w-3 h-3 rounded-full bg-teal-700 border-2 border-white mt-1 shadow-sm" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 814,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 810,
								columnNumber: 15
							}, this),
							mapPins.map((pin) => {
								const isFocused = selectedPin?.worker.uid === pin.worker.uid;
								const isChosen = preferredWorkerId === pin.worker.uid;
								return /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => onSelectPinWorker(pin.worker.uid),
									style: {
										left: `${pin.xPercent}%`,
										top: `${pin.yPercent}%`
									},
									title: `${pin.worker.displayName} · ${pin.locationName}`,
									className: `absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg border text-[11px] font-bold shadow-sm transition-transform whitespace-nowrap flex items-center gap-1 ${isChosen ? "bg-teal-700 text-white border-teal-800 scale-105 z-20" : isFocused ? "bg-amber-600 text-white border-amber-700 scale-105 z-20" : "bg-white text-slate-900 border-slate-300 hover:border-teal-700 z-10"}`,
									children: [
										/* @__PURE__ */ jsxDEV(MapPin, { className: "w-3 h-3 shrink-0" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 835,
											columnNumber: 23
										}, this),
										/* @__PURE__ */ jsxDEV("span", { children: pin.worker.displayName.split(" ")[0] }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 836,
											columnNumber: 23
										}, this),
										isWorkerVerifiedBadge(pin.worker) && /* @__PURE__ */ jsxDEV(BadgeCheck, { className: `w-3 h-3 shrink-0 ${isChosen || isFocused ? "text-emerald-200" : "text-emerald-700"}` }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 838,
											columnNumber: 25
										}, this),
										/* @__PURE__ */ jsxDEV("span", {
											className: "font-normal opacity-80",
											children: [
												"(",
												pin.worker.area,
												")"
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 844,
											columnNumber: 23
										}, this)
									]
								}, pin.worker.uid, true, {
									fileName: _jsxFileName,
									lineNumber: 821,
									columnNumber: 21
								}, this);
							}),
							isTrackingActive && trackingProgress && /* @__PURE__ */ jsxDEV("div", {
								"data-testid": "simulated-worker-fallback-marker",
								style: {
									left: `${fallbackAnimatedWorkerX}%`,
									top: `${fallbackAnimatedWorkerY}%`,
									transition: "left 0.8s linear, top 0.8s linear"
								},
								className: "absolute -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none",
								children: /* @__PURE__ */ jsxDEV("div", {
									className: "px-2.5 py-1 rounded-lg bg-teal-700 text-white border-2 border-white text-[11px] font-bold shadow-lg whitespace-nowrap flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ jsxDEV(Navigation, { className: "w-3 h-3 text-amber-300 shrink-0" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 861,
											columnNumber: 21
										}, this),
										/* @__PURE__ */ jsxDEV("span", { children: trackedWorkerName.split(" ")[0] }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 862,
											columnNumber: 21
										}, this),
										/* @__PURE__ */ jsxDEV("span", {
											className: "font-mono-tabular text-teal-100",
											children: trackingProgress.hasArrived ? "· Arrived" : `· ~${trackingProgress.etaMinutes}m`
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 863,
											columnNumber: 21
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 860,
									columnNumber: 19
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 851,
								columnNumber: 17
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 764,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 670,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "px-3.5 py-2 bg-[#FAFAF9] border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-700",
					children: [/* @__PURE__ */ jsxDEV("span", {
						className: "font-medium",
						children: ["Area: ", /* @__PURE__ */ jsxDEV("strong", {
							className: "text-slate-900",
							children: customerCoords.locationName
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 878,
							columnNumber: 19
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 877,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("span", {
						className: "font-mono-tabular text-slate-500",
						children: [
							customerCoords.lat.toFixed(4),
							", ",
							customerCoords.lng.toFixed(4)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 880,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 876,
					columnNumber: 9
				}, this),
				selectedPin && /* @__PURE__ */ jsxDEV("div", {
					className: "p-3.5 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-0.5",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ jsxDEV("p", {
									className: "text-xs font-bold text-slate-900",
									children: [selectedPin.worker.displayName, selectedPin.worker.workerTitle ? ` · ${selectedPin.worker.workerTitle}` : ""]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 890,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ jsxDEV(VerifiedWorkerBadge, {
									worker: selectedPin.worker,
									size: "xs"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 894,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ jsxDEV("span", {
									className: `text-[11px] font-semibold ${selectedPin.worker.isAvailable ? "text-teal-700" : "text-slate-500"}`,
									children: ["· ", selectedPin.worker.isAvailable ? "Available Now" : "Busy"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 895,
									columnNumber: 17
								}, this),
								(() => {
									const stats = computeWorkerStats(selectedPin.worker.uid, reviews);
									return /* @__PURE__ */ jsxDEV(StarRating, {
										rating: stats.averageRating,
										reviewCount: stats.reviewCount,
										size: "xs",
										emptyLabel: "New worker",
										onClick: () => onViewProfile(selectedPin.worker)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 905,
										columnNumber: 21
									}, this);
								})()
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 889,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("p", {
							className: "text-[11px] text-slate-600",
							children: [
								selectedPin.locationName,
								" · ",
								selectedPin.distanceKm,
								" km (~",
								selectedPin.etaMinutes,
								" ",
								"min) · Base",
								" ",
								/* @__PURE__ */ jsxDEV("span", {
									className: "font-mono-tabular font-semibold text-slate-800",
									children: formatCurrencyRs(selectedPin.worker.baseRate)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 918,
									columnNumber: 17
								}, this),
								" ",
								"· ",
								SERVICE_BY_ID[selectedPin.worker.primaryTrade]?.nameEn
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 915,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 888,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							!activeTrackedJob && /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => setPreviewPinWorkerId((prev) => prev === selectedPin.worker.uid ? null : selectedPin.worker.uid),
								className: `inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap ${previewPinWorkerId === selectedPin.worker.uid ? "bg-teal-700 text-white border-teal-700" : "text-teal-800 bg-[#FAFAF9] border-teal-300 hover:bg-teal-50"}`,
								children: [/* @__PURE__ */ jsxDEV(Navigation, { className: "w-3 h-3" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 940,
									columnNumber: 19
								}, this), previewPinWorkerId === selectedPin.worker.uid ? "Stop Route" : "Track Route"]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 927,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => onViewProfile(selectedPin.worker),
								className: "px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 bg-[#FAFAF9] border border-slate-300 hover:border-teal-700 whitespace-nowrap",
								children: "Reviews"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 944,
								columnNumber: 15
							}, this),
							onMessageWorker && /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => onMessageWorker(selectedPin.worker),
								className: "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 hover:bg-teal-100 whitespace-nowrap",
								children: [/* @__PURE__ */ jsxDEV(MessageSquare, { className: "w-3 h-3" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 957,
									columnNumber: 19
								}, this), "Message"]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 952,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => onRequestWorker(selectedPin.worker),
								className: "px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap bg-teal-700 text-white hover:bg-teal-800",
								children: preferredWorkerId === selectedPin.worker.uid ? "Selected Worker" : "Request Worker"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 961,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 925,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 887,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 575,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 551,
		columnNumber: 5
	}, this);
}
export { LiveTrackingMap };
