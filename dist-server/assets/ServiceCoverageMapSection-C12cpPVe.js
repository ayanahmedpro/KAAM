import { M as CircleCheck, S as Plus, T as MapPin, b as Search, u as X, z as ArrowRight } from "../entry-server.js";
import { t as nearby_area_map_1795511596265_default } from "./nearby_area_map_1795511596265-CfEa2a5d.js";
import { Ot as getCityOptionsWithSummary, en as mergeCustomLocationAnchor, it as fallbackResolveAreaQuery, rt as extractNeighborhoodLabelFromGeocode } from "./kaamLogic-C7VI75V4.js";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
import { APIProvider, AdvancedMarker, AdvancedMarkerAnchorPoint, InfoWindow, Map, useAdvancedMarkerRef, useMap, useMapsLibrary } from "@vis.gl/react-google-maps";
// src/components/ServiceCoverageMapSection.tsx
var _jsxFileName = "/app/applet/src/components/ServiceCoverageMapSection.tsx";
var MAPS_API_KEY = "";
var SHARED_MAPS_LIBRARIES = [
	"marker",
	"maps",
	"places",
	"geocoding"
];
function isQuotaError(err) {
	const raw = err instanceof Error ? err.message : String(err || "");
	return raw.includes("RESOURCE_EXHAUSTED") || raw.includes("OVER_QUERY_LIMIT") || raw.includes("OverQuotaMapError") || raw.includes("QuotaExceededError") || raw.includes("429");
}
function buildAnchorFromPlace(place, fallbackLabel, fallbackCity, fallbackLatLng) {
	const lat = place.location ? place.location.lat() : fallbackLatLng?.lat;
	const lng = place.location ? place.location.lng() : fallbackLatLng?.lng;
	if (typeof lat !== "number" || typeof lng !== "number") return null;
	const normalizedComponents = (place.addressComponents || []).map((c) => ({
		long_name: c.longText || c.long_name || "",
		short_name: c.shortText || c.short_name || "",
		types: c.types || []
	}));
	const extracted = extractNeighborhoodLabelFromGeocode({
		formatted_address: place.formattedAddress || void 0,
		address_components: normalizedComponents
	}, fallbackCity);
	const area = (place.displayName || "").trim() || extracted.area || fallbackLabel.trim();
	const city = extracted.city || fallbackCity;
	return {
		city,
		area,
		locationName: area.toLowerCase().includes(city.toLowerCase()) ? area : `${area}, ${city}`,
		lat: Number(lat.toFixed(5)),
		lng: Number(lng.toFixed(5))
	};
}
function CoverageMapCamera({ center, zoom }) {
	const map = useMap();
	useEffect(() => {
		if (!map) return;
		map.panTo(center);
		map.setZoom(zoom);
	}, [
		map,
		center.lat,
		center.lng,
		zoom
	]);
	return null;
}
function CoveragePinMarker({ anchor, isSelected, infoOpen, onSelect, onCloseInfo, onBook, ctaLabel }) {
	const [markerRef, marker] = useAdvancedMarkerRef();
	return /* @__PURE__ */ jsxDEV(Fragment, { children: [/* @__PURE__ */ jsxDEV(AdvancedMarker, {
		ref: markerRef,
		position: {
			lat: anchor.lat,
			lng: anchor.lng
		},
		anchorPoint: AdvancedMarkerAnchorPoint.BOTTOM,
		title: anchor.locationName,
		zIndex: isSelected ? 800 : 300,
		onClick: () => onSelect(anchor),
		children: /* @__PURE__ */ jsxDEV("div", {
			className: `px-2.5 py-1 rounded-lg border text-[11px] font-semibold shadow-sm whitespace-nowrap flex items-center gap-1 transition-all ${isSelected ? "bg-teal-700 text-white border-teal-800 scale-105" : "bg-white text-slate-900 border-slate-300 hover:border-teal-700"}`,
			children: [/* @__PURE__ */ jsxDEV(MapPin, { className: `w-3 h-3 shrink-0 ${isSelected ? "text-white" : "text-teal-700"}` }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 160,
				columnNumber: 11
			}, this), /* @__PURE__ */ jsxDEV("span", { children: anchor.area }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 161,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 153,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 145,
		columnNumber: 7
	}, this), isSelected && infoOpen && marker && /* @__PURE__ */ jsxDEV(InfoWindow, {
		anchor: marker,
		onCloseClick: onCloseInfo,
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "text-xs text-slate-900 space-y-2 max-w-[210px]",
			children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
				className: "font-bold text-slate-900",
				children: anchor.locationName
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 169,
				columnNumber: 15
			}, this), /* @__PURE__ */ jsxDEV("p", {
				className: "text-[11px] text-slate-500 font-mono-tabular",
				children: [
					anchor.lat.toFixed(4),
					", ",
					anchor.lng.toFixed(4)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 170,
				columnNumber: 15
			}, this)] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 168,
				columnNumber: 13
			}, this), /* @__PURE__ */ jsxDEV("button", {
				type: "button",
				onClick: () => onBook(anchor.city, anchor.area),
				className: "w-full px-2.5 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-[11px] font-semibold whitespace-nowrap",
				children: ctaLabel
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 174,
				columnNumber: 13
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 167,
			columnNumber: 11
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 166,
		columnNumber: 9
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 144,
		columnNumber: 5
	}, this);
}
function GoogleMapsLibsLoader({ onChange }) {
	const placesLib = useMapsLibrary("places");
	const geocodingLib = useMapsLibrary("geocoding");
	useEffect(() => {
		onChange({
			placesLib,
			geocodingLib
		});
	}, [
		placesLib,
		geocodingLib,
		onChange
	]);
	return null;
}
function InteractiveCoverageWorkspace({ t, selectedCity, cityGroups, customLocations, selectedAreaName, infoOpen, onSelectCity, onSelectArea, onAddAndSelectLocation, onCloseInfo, onBookLocation, useInteractiveGoogleMap, mapsLibs }) {
	const { placesLib, geocodingLib } = mapsLibs;
	const sessionTokenRef = useRef(null);
	const skipAutocompleteForRef = useRef("");
	const [searchQuery, setSearchQuery] = useState("");
	const [suggestions, setSuggestions] = useState([]);
	const [searching, setSearching] = useState(false);
	const [resolvingMapClick, setResolvingMapClick] = useState(false);
	const [statusMessage, setStatusMessage] = useState("");
	const currentGroup = cityGroups.find((g) => g.city === selectedCity) || cityGroups[0];
	const mergedCityAreas = useMemo(() => {
		const base = currentGroup?.areas || [];
		const customForCity = customLocations.filter((loc) => loc.city.trim().toLowerCase() === selectedCity.trim().toLowerCase());
		let combined = [...base];
		for (const loc of customForCity) combined = mergeCustomLocationAnchor(combined, loc).anchors;
		return combined;
	}, [
		currentGroup,
		customLocations,
		selectedCity
	]);
	const activeAnchor = mergedCityAreas.find((a) => a.area === selectedAreaName) || mergedCityAreas[0] || {
		city: selectedCity,
		area: "City Center",
		locationName: selectedCity,
		lat: currentGroup?.center.lat || 31.5204,
		lng: currentGroup?.center.lng || 74.3587
	};
	useEffect(() => {
		const trimmed = searchQuery.trim();
		if (!useInteractiveGoogleMap || !placesLib || trimmed.length < 2 || skipAutocompleteForRef.current && trimmed === skipAutocompleteForRef.current) {
			setSuggestions([]);
			return;
		}
		const timer = window.setTimeout(async () => {
			try {
				const { AutocompleteSessionToken, AutocompleteSuggestion } = placesLib;
				if (!sessionTokenRef.current) sessionTokenRef.current = new AutocompleteSessionToken();
				setSearching(true);
				const searchInput = selectedCity && !trimmed.toLowerCase().includes(selectedCity.toLowerCase()) ? `${trimmed}, ${selectedCity}` : trimmed;
				const res = await AutocompleteSuggestion.fetchAutocompleteSuggestions({
					input: searchInput,
					includedRegionCodes: ["pk"],
					sessionToken: sessionTokenRef.current
				});
				if (skipAutocompleteForRef.current && trimmed === skipAutocompleteForRef.current) setSuggestions([]);
				else setSuggestions((res.suggestions || []).slice(0, 6));
			} catch (err) {
				if (isQuotaError(err)) window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
				setSuggestions([]);
			} finally {
				setSearching(false);
			}
		}, 260);
		return () => window.clearTimeout(timer);
	}, [
		useInteractiveGoogleMap,
		placesLib,
		searchQuery,
		selectedCity
	]);
	const applyResolvedLocation = useCallback((anchor, source) => {
		if (source === "search") {
			skipAutocompleteForRef.current = anchor.area.trim();
			setSearchQuery(anchor.area);
		}
		onAddAndSelectLocation(anchor, source);
		setStatusMessage(source === "map" ? `Selected & added "${anchor.locationName}" from map` : `Selected & added "${anchor.locationName}"`);
		setSuggestions([]);
		sessionTokenRef.current = null;
	}, [onAddAndSelectLocation]);
	const handleSelectSuggestion = useCallback(async (suggestion) => {
		if (!suggestion.placePrediction) return;
		try {
			setSearching(true);
			const place = suggestion.placePrediction.toPlace();
			await place.fetchFields({ fields: [
				"displayName",
				"formattedAddress",
				"location",
				"addressComponents"
			] });
			const anchor = buildAnchorFromPlace(place, suggestion.placePrediction.mainText?.text || suggestion.placePrediction.text.text, selectedCity);
			if (anchor) {
				applyResolvedLocation(anchor, "search");
				return;
			}
		} catch (err) {
			if (isQuotaError(err)) window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
		} finally {
			setSearching(false);
		}
	}, [selectedCity, applyResolvedLocation]);
	const handleSearchSubmit = async (e) => {
		e.preventDefault();
		const trimmed = searchQuery.trim();
		if (trimmed.length < 2) return;
		if (suggestions.length > 0 && suggestions[0].placePrediction) {
			await handleSelectSuggestion(suggestions[0]);
			return;
		}
		setSearching(true);
		try {
			if (useInteractiveGoogleMap && placesLib) try {
				const { AutocompleteSuggestion } = placesLib;
				const top = ((await AutocompleteSuggestion.fetchAutocompleteSuggestions({
					input: trimmed.toLowerCase().includes(selectedCity.toLowerCase()) ? trimmed : `${trimmed}, ${selectedCity}`,
					includedRegionCodes: ["pk"]
				})).suggestions || [])[0];
				if (top?.placePrediction) {
					const place = top.placePrediction.toPlace();
					await place.fetchFields({ fields: [
						"displayName",
						"formattedAddress",
						"location",
						"addressComponents"
					] });
					const anchor = buildAnchorFromPlace(place, top.placePrediction.mainText?.text || trimmed, selectedCity);
					if (anchor) {
						applyResolvedLocation(anchor, "search");
						return;
					}
				}
			} catch (err) {
				if (isQuotaError(err)) window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
			}
			if (useInteractiveGoogleMap && geocodingLib) try {
				const first = (await new geocodingLib.Geocoder().geocode({ address: `${trimmed}, ${selectedCity}, Pakistan` })).results?.[0];
				if (first?.geometry?.location) {
					const extracted = extractNeighborhoodLabelFromGeocode(first, selectedCity);
					const anchor = {
						city: extracted.city,
						area: extracted.area || trimmed,
						locationName: extracted.locationName,
						lat: Number(first.geometry.location.lat().toFixed(5)),
						lng: Number(first.geometry.location.lng().toFixed(5))
					};
					applyResolvedLocation(anchor, "search");
					return;
				}
			} catch {}
			const fallbackAnchor = fallbackResolveAreaQuery(trimmed, selectedCity);
			applyResolvedLocation(fallbackAnchor, "search");
		} finally {
			setSearching(false);
		}
	};
	const handleMapSurfaceClick = useCallback(async (latLng, placeId, stopEvent) => {
		if (!latLng) return;
		if (placeId) stopEvent?.();
		setResolvingMapClick(true);
		try {
			if (placeId && placesLib) try {
				const place = new placesLib.Place({ id: placeId });
				await place.fetchFields({ fields: [
					"displayName",
					"formattedAddress",
					"location",
					"addressComponents"
				] });
				const anchor = buildAnchorFromPlace(place, "Selected Area", selectedCity, latLng);
				if (anchor) {
					applyResolvedLocation(anchor, "map");
					return;
				}
			} catch (err) {
				if (isQuotaError(err)) window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
			}
			if (geocodingLib) try {
				const response = await new geocodingLib.Geocoder().geocode({ location: latLng });
				const extracted = extractNeighborhoodLabelFromGeocode(response.results?.[0], selectedCity);
				applyResolvedLocation({
					city: extracted.city,
					area: extracted.area,
					locationName: extracted.locationName,
					lat: Number(latLng.lat.toFixed(5)),
					lng: Number(latLng.lng.toFixed(5))
				}, "map");
				return;
			} catch {}
			const coordArea = `${selectedCity} (${latLng.lat.toFixed(3)}, ${latLng.lng.toFixed(3)})`;
			applyResolvedLocation({
				city: selectedCity,
				area: coordArea,
				locationName: `${coordArea}, ${selectedCity}`,
				lat: Number(latLng.lat.toFixed(5)),
				lng: Number(latLng.lng.toFixed(5))
			}, "map");
		} finally {
			setResolvingMapClick(false);
		}
	}, [
		placesLib,
		geocodingLib,
		selectedCity,
		applyResolvedLocation
	]);
	return /* @__PURE__ */ jsxDEV(Fragment, { children: [
		/* @__PURE__ */ jsxDEV("div", {
			role: "tablist",
			"aria-label": "Cities with Kaam service coverage",
			className: "flex flex-wrap items-center gap-2",
			children: cityGroups.map((group) => {
				const active = group.city === selectedCity;
				const extraCount = customLocations.filter((loc) => loc.city.trim().toLowerCase() === group.city.trim().toLowerCase() && !group.areas.some((a) => a.area.toLowerCase() === loc.area.toLowerCase())).length;
				return /* @__PURE__ */ jsxDEV("button", {
					type: "button",
					role: "tab",
					"aria-selected": active,
					onClick: () => onSelectCity(group.city),
					className: `px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${active ? "bg-teal-700 text-white border-teal-700" : "bg-white text-slate-700 border-slate-200 hover:border-teal-700"}`,
					children: [
						group.city,
						" (",
						group.areas.length + extraCount,
						")"
					]
				}, group.city, true, {
					fileName: _jsxFileName,
					lineNumber: 530,
					columnNumber: 13
				}, this);
			})
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 517,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ jsxDEV("div", {
			className: "bg-white border border-slate-200 rounded-2xl p-4 space-y-2.5",
			children: [/* @__PURE__ */ jsxDEV("form", {
				onSubmit: (e) => void handleSearchSubmit(e),
				className: "relative flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "relative flex-1",
					children: [
						/* @__PURE__ */ jsxDEV(Search, { className: "w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 555,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("input", {
							type: "text",
							value: searchQuery,
							onChange: (e) => {
								skipAutocompleteForRef.current = "";
								setSearchQuery(e.target.value);
							},
							"aria-label": "Search neighborhood or housing society",
							placeholder: t.mapSearchPlaceholder,
							className: "w-full pl-10 pr-9 py-2.5 text-sm bg-[#FAFAF9] border border-slate-300 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-700 focus:bg-white"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 556,
							columnNumber: 13
						}, this),
						searchQuery && /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							"aria-label": "Clear location search",
							onClick: () => {
								skipAutocompleteForRef.current = "";
								setSearchQuery("");
								setSuggestions([]);
							},
							className: "absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1",
							children: /* @__PURE__ */ jsxDEV(X, { className: "w-3.5 h-3.5" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 578,
								columnNumber: 17
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 568,
							columnNumber: 15
						}, this),
						(searching || suggestions.length > 0) && /* @__PURE__ */ jsxDEV("ul", {
							role: "listbox",
							"aria-label": "Location suggestions",
							className: "absolute left-0 right-0 top-full mt-1.5 bg-white border border-slate-200 rounded-xl shadow-lg z-30 divide-y divide-slate-100 max-h-60 overflow-y-auto",
							children: searching && suggestions.length === 0 ? /* @__PURE__ */ jsxDEV("li", {
								className: "px-4 py-2.5 text-xs text-slate-500",
								children: "Searching neighborhoods on Google Maps..."
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 589,
								columnNumber: 19
							}, this) : suggestions.map((s, idx) => /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => void handleSelectSuggestion(s),
								className: "w-full text-left px-4 py-2.5 text-xs text-slate-800 hover:bg-teal-50 flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ jsxDEV("span", {
									className: "flex items-center gap-2 min-w-0",
									children: [/* @__PURE__ */ jsxDEV(MapPin, { className: "w-3.5 h-3.5 text-teal-700 shrink-0" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 601,
										columnNumber: 27
									}, this), /* @__PURE__ */ jsxDEV("span", {
										className: "truncate font-medium",
										children: s.placePrediction?.text.text
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 602,
										columnNumber: 27
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 600,
									columnNumber: 25
								}, this), /* @__PURE__ */ jsxDEV("span", {
									className: "inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700 shrink-0",
									children: [/* @__PURE__ */ jsxDEV(Plus, { className: "w-3 h-3" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 607,
										columnNumber: 27
									}, this), "Select"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 606,
									columnNumber: 25
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 595,
								columnNumber: 23
							}, this) }, idx, false, {
								fileName: _jsxFileName,
								lineNumber: 594,
								columnNumber: 21
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 583,
							columnNumber: 15
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 554,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("button", {
					type: "submit",
					disabled: searching || searchQuery.trim().length < 2,
					className: "inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:bg-slate-300 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0",
					children: [/* @__PURE__ */ jsxDEV(Search, { className: "w-4 h-4 shrink-0" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 623,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("span", { children: t.mapSearchCta }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 624,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 618,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 550,
				columnNumber: 9
			}, this), /* @__PURE__ */ jsxDEV("div", {
				className: "flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600",
				children: [
					/* @__PURE__ */ jsxDEV("span", { children: t.mapClickHint }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 629,
						columnNumber: 11
					}, this),
					resolvingMapClick && /* @__PURE__ */ jsxDEV("span", {
						className: "text-teal-700 font-semibold",
						children: "Identifying clicked map location..."
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 631,
						columnNumber: 13
					}, this),
					!resolvingMapClick && statusMessage && /* @__PURE__ */ jsxDEV("span", {
						className: "inline-flex items-center gap-1 text-teal-800 font-semibold",
						children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-3.5 h-3.5 text-teal-700 shrink-0" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 635,
							columnNumber: 15
						}, this), statusMessage]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 634,
						columnNumber: 13
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 628,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 549,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ jsxDEV("div", {
			className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch",
			children: [/* @__PURE__ */ jsxDEV("div", {
				className: "lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-5",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "space-y-3",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "border-b border-slate-200 pb-3 flex items-start justify-between gap-2",
						children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h3", {
							className: "text-base font-bold text-slate-900",
							children: [selectedCity, " Neighborhoods"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 648,
							columnNumber: 17
						}, this), /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-slate-500 mt-0.5",
							children: "Click any location, search above, or click directly on the map"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 651,
							columnNumber: 17
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 647,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("span", {
							className: "px-2 py-0.5 rounded-md bg-[#FAFAF9] border border-slate-200 text-[11px] font-mono-tabular font-semibold text-slate-700 shrink-0",
							children: mergedCityAreas.length
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 655,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 646,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1.5 max-h-[290px] overflow-y-auto pr-1",
						children: mergedCityAreas.map((anchor) => {
							const active = anchor.area === activeAnchor.area;
							const isCustom = customLocations.some((c) => c.city.toLowerCase() === anchor.city.toLowerCase() && c.area.toLowerCase() === anchor.area.toLowerCase());
							return /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => onSelectArea(anchor.area),
								className: `w-full text-left px-3.5 py-2.5 rounded-xl border transition-colors flex items-center justify-between gap-2 ${active ? "bg-teal-50 border-teal-700 text-teal-950" : "bg-[#FAFAF9] border-slate-200 text-slate-700 hover:bg-white hover:border-slate-300"}`,
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ jsxDEV("div", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ jsxDEV("p", {
											className: "text-xs font-bold truncate",
											children: anchor.area
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 681,
											columnNumber: 25
										}, this), isCustom && /* @__PURE__ */ jsxDEV("span", {
											className: "px-1.5 py-0.5 rounded bg-teal-700/10 text-teal-800 text-[10px] font-semibold shrink-0",
											children: "Added"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 683,
											columnNumber: 27
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 680,
										columnNumber: 23
									}, this), /* @__PURE__ */ jsxDEV("p", {
										className: "text-[11px] text-slate-500 truncate",
										children: anchor.locationName
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 688,
										columnNumber: 23
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 679,
									columnNumber: 21
								}, this), /* @__PURE__ */ jsxDEV(MapPin, { className: `w-4 h-4 shrink-0 ${active ? "text-teal-700" : "text-slate-400"}` }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 690,
									columnNumber: 21
								}, this)]
							}, anchor.locationName, true, {
								fileName: _jsxFileName,
								lineNumber: 669,
								columnNumber: 19
							}, this);
						})
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 660,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 645,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "pt-4 border-t border-slate-200 space-y-2.5",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "text-xs text-slate-600 flex flex-wrap items-center justify-between gap-1",
						children: [/* @__PURE__ */ jsxDEV("span", { children: [
							"Selected area:",
							" ",
							/* @__PURE__ */ jsxDEV("span", {
								className: "font-bold text-slate-900",
								children: activeAnchor.locationName
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 703,
								columnNumber: 17
							}, this)
						] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 701,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("span", {
							className: "font-mono-tabular text-[11px] text-slate-500",
							children: [
								activeAnchor.lat.toFixed(4),
								", ",
								activeAnchor.lng.toFixed(4)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 705,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 700,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => onBookLocation(activeAnchor.city, activeAnchor.area),
						className: "w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors whitespace-nowrap",
						children: [/* @__PURE__ */ jsxDEV("span", { children: [
							t.mapBookAreaCta,
							": ",
							activeAnchor.area
						] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 714,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-4 h-4 shrink-0" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 717,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 709,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 699,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 644,
				columnNumber: 9
			}, this), /* @__PURE__ */ jsxDEV("div", {
				className: "lg:col-span-8 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col",
				children: /* @__PURE__ */ jsxDEV("div", {
					className: "relative h-[380px] sm:h-[440px] lg:h-full lg:min-h-[440px] w-full bg-slate-100",
					"data-testid": "landing-google-map",
					children: useInteractiveGoogleMap ? /* @__PURE__ */ jsxDEV(Map, {
						defaultCenter: {
							lat: activeAnchor.lat,
							lng: activeAnchor.lng
						},
						defaultZoom: 12,
						mapId: "DEMO_MAP_ID",
						gestureHandling: "greedy",
						disableDefaultUI: false,
						internalUsageAttributionIds: ["gmp_mcp_codeassist_v1_aistudio"],
						onClick: (ev) => {
							handleMapSurfaceClick(ev.detail.latLng, ev.detail.placeId, typeof ev.stop === "function" ? () => ev.stop() : void 0);
						},
						className: "w-full h-full",
						children: [/* @__PURE__ */ jsxDEV(CoverageMapCamera, {
							center: {
								lat: activeAnchor.lat,
								lng: activeAnchor.lng
							},
							zoom: 13
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 745,
							columnNumber: 17
						}, this), mergedCityAreas.map((anchor) => /* @__PURE__ */ jsxDEV(CoveragePinMarker, {
							anchor,
							isSelected: anchor.area === activeAnchor.area,
							infoOpen,
							onSelect: (picked) => onSelectArea(picked.area),
							onCloseInfo,
							onBook: onBookLocation,
							ctaLabel: t.mapBookAreaCta
						}, anchor.locationName, false, {
							fileName: _jsxFileName,
							lineNumber: 750,
							columnNumber: 19
						}, this))]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 729,
						columnNumber: 15
					}, this) : /* @__PURE__ */ jsxDEV("div", {
						className: "relative w-full h-full overflow-hidden",
						children: [
							/* @__PURE__ */ jsxDEV("img", {
								src: nearby_area_map_1795511596265_default,
								alt: `Service coverage map centered on ${activeAnchor.locationName}`,
								loading: "lazy",
								decoding: "async",
								width: 960,
								height: 536,
								className: "w-full h-full object-cover opacity-90"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 764,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 bg-slate-900/10 pointer-events-none" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 773,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "absolute inset-0 flex items-center justify-center p-6 pointer-events-none",
								children: /* @__PURE__ */ jsxDEV("div", {
									className: "px-4 py-2.5 rounded-xl bg-white/95 border border-slate-200 shadow-sm text-center space-y-1",
									children: [/* @__PURE__ */ jsxDEV("p", {
										className: "text-xs font-bold text-slate-900",
										children: activeAnchor.locationName
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 776,
										columnNumber: 21
									}, this), /* @__PURE__ */ jsxDEV("p", {
										className: "text-[11px] font-mono-tabular text-slate-600",
										children: [
											activeAnchor.lat.toFixed(4),
											", ",
											activeAnchor.lng.toFixed(4)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 777,
										columnNumber: 21
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 775,
									columnNumber: 19
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 774,
								columnNumber: 17
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 763,
						columnNumber: 15
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 724,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 723,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 642,
			columnNumber: 7
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 515,
		columnNumber: 5
	}, this);
}
function ServiceCoverageMapSection({ language, t, onBookLocation }) {
	const cityGroups = useMemo(() => getCityOptionsWithSummary(), []);
	const [selectedCity, setSelectedCity] = useState(cityGroups[0]?.city || "Lahore");
	const [selectedAreaName, setSelectedAreaName] = useState(cityGroups[0]?.areas[0]?.area || "Gulberg III");
	const [customLocations, setCustomLocations] = useState([]);
	const [infoOpen, setInfoOpen] = useState(true);
	const [mapFailed, setMapFailed] = useState(false);
	const [mapsLibs, setMapsLibs] = useState({
		placesLib: null,
		geocodingLib: null
	});
	useEffect(() => {
		const onQuota = () => setMapFailed(true);
		window.addEventListener("gmp-quota-exceeded", onQuota);
		return () => window.removeEventListener("gmp-quota-exceeded", onQuota);
	}, []);
	const handleCitySelect = useCallback((cityName) => {
		setSelectedCity(cityName);
		setInfoOpen(true);
		const group = cityGroups.find((g) => g.city === cityName);
		const customForCity = customLocations.find((loc) => loc.city.trim().toLowerCase() === cityName.trim().toLowerCase());
		if (customForCity) setSelectedAreaName(customForCity.area);
		else if (group?.areas[0]) setSelectedAreaName(group.areas[0].area);
	}, [cityGroups, customLocations]);
	const handleAreaSelect = useCallback((areaName) => {
		setSelectedAreaName(areaName);
		setInfoOpen(true);
	}, []);
	const handleAddAndSelectLocation = useCallback((anchor) => {
		const matchedGroup = cityGroups.find((g) => g.city.toLowerCase() === anchor.city.trim().toLowerCase());
		const targetCity = matchedGroup ? matchedGroup.city : selectedCity;
		const normalizedAnchor = {
			...anchor,
			city: targetCity
		};
		setCustomLocations((prev) => mergeCustomLocationAnchor(prev, normalizedAnchor).anchors);
		setSelectedCity(targetCity);
		setSelectedAreaName(normalizedAnchor.area);
		setInfoOpen(true);
	}, [cityGroups, selectedCity]);
	const useInteractiveGoogleMap = Boolean(MAPS_API_KEY) && !mapFailed;
	const workspaceContent = /* @__PURE__ */ jsxDEV(InteractiveCoverageWorkspace, {
		t,
		selectedCity,
		cityGroups,
		customLocations,
		selectedAreaName,
		infoOpen,
		onSelectCity: handleCitySelect,
		onSelectArea: handleAreaSelect,
		onAddAndSelectLocation: handleAddAndSelectLocation,
		onCloseInfo: () => setInfoOpen(false),
		onBookLocation,
		useInteractiveGoogleMap,
		mapsLibs
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 858,
		columnNumber: 5
	}, this);
	return /* @__PURE__ */ jsxDEV("section", {
		id: "coverage-map",
		className: "scroll-mt-16 kaam-page-canvas py-14 lg:py-16",
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "max-w-7xl mx-auto px-6 space-y-6",
			children: [/* @__PURE__ */ jsxDEV("div", {
				className: "flex flex-col lg:flex-row lg:items-end justify-between gap-4",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "max-w-2xl space-y-2",
					children: [/* @__PURE__ */ jsxDEV("p", {
						className: "text-sm font-semibold text-teal-700",
						children: t.mapSectionEyebrow
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 880,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("h2", {
						className: `text-3xl font-bold tracking-tight text-slate-900 text-balance ${language === "ur" ? "font-urdu leading-[1.35]" : ""}`,
						children: t.mapSectionHeading
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 881,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 879,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("p", {
					className: `text-sm text-slate-600 max-w-md ${language === "ur" ? "font-urdu" : ""}`,
					children: t.mapSectionSub
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 889,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 878,
				columnNumber: 9
			}, this), useInteractiveGoogleMap ? /* @__PURE__ */ jsxDEV(APIProvider, {
				apiKey: MAPS_API_KEY,
				libraries: SHARED_MAPS_LIBRARIES,
				language: language === "ur" ? "ur" : "en",
				region: "PK",
				children: [/* @__PURE__ */ jsxDEV(GoogleMapsLibsLoader, { onChange: setMapsLibs }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 901,
					columnNumber: 13
				}, this), workspaceContent]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 895,
				columnNumber: 11
			}, this) : workspaceContent]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 877,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 876,
		columnNumber: 5
	}, this);
}
export { ServiceCoverageMapSection };
