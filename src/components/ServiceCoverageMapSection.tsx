import {
  AdvancedMarker,
  AdvancedMarkerAnchorPoint,
  APIProvider,
  Map as GoogleMap,
  InfoWindow,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ArrowRight, CheckCircle2, MapPin, Plus, Search, X } from 'lucide-react';
import { type FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import nearbyAreaMapWebp from '../assets/images/nearby_area_map_1795511596265.webp';
import type { TranslationDict } from '../context/LanguageContext';
import type { CityLocationAnchor } from '../data/locations';
import type { AppLanguage, LatLngLiteral } from '../types/kaam';
import {
  extractNeighborhoodLabelFromGeocode,
  fallbackResolveAreaQuery,
  getCityOptionsWithSummary,
  mergeCustomLocationAnchor,
  type GeocodeResultLike,
} from '../utils/kaamLogic';

interface ServiceCoverageMapSectionProps {
  language: AppLanguage;
  t: TranslationDict;
  onBookLocation: (city: string, area: string) => void;
}

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
const SHARED_MAPS_LIBRARIES: Array<'marker' | 'maps' | 'places' | 'geocoding'> = [
  'marker',
  'maps',
  'places',
  'geocoding',
];

function isQuotaError(err: unknown): boolean {
  const raw = err instanceof Error ? err.message : String(err || '');
  return (
    raw.includes('RESOURCE_EXHAUSTED') ||
    raw.includes('OVER_QUERY_LIMIT') ||
    raw.includes('OverQuotaMapError') ||
    raw.includes('QuotaExceededError') ||
    raw.includes('429')
  );
}

interface PlaceDetailsLike {
  displayName?: string | null;
  formattedAddress?: string | null;
  location?: { lat: () => number; lng: () => number } | null;
  addressComponents?: Array<{
    longText?: string;
    shortText?: string;
    long_name?: string;
    short_name?: string;
    types: string[];
  }>;
  fetchFields: (options: { fields: string[] }) => Promise<unknown>;
}

interface PlaceSuggestionItem {
  placePrediction?: {
    mainText?: { text?: string };
    secondaryText?: { text?: string };
    text: { text: string };
    toPlace: () => PlaceDetailsLike;
  } | null;
}

function buildAnchorFromPlace(
  place: PlaceDetailsLike,
  fallbackLabel: string,
  fallbackCity: string,
  fallbackLatLng?: LatLngLiteral
): CityLocationAnchor | null {
  const lat = place.location ? place.location.lat() : fallbackLatLng?.lat;
  const lng = place.location ? place.location.lng() : fallbackLatLng?.lng;
  if (typeof lat !== 'number' || typeof lng !== 'number') return null;

  const normalizedComponents = (place.addressComponents || []).map((c) => ({
    long_name: c.longText || c.long_name || '',
    short_name: c.shortText || c.short_name || '',
    types: c.types || [],
  }));

  const extracted = extractNeighborhoodLabelFromGeocode(
    {
      formatted_address: place.formattedAddress || undefined,
      address_components: normalizedComponents,
    },
    fallbackCity
  );

  const area = (place.displayName || '').trim() || extracted.area || fallbackLabel.trim();
  const city = extracted.city || fallbackCity;
  const locationName = area.toLowerCase().includes(city.toLowerCase())
    ? area
    : `${area}, ${city}`;

  return {
    city,
    area,
    locationName,
    lat: Number(lat.toFixed(5)),
    lng: Number(lng.toFixed(5)),
  };
}

function CoverageMapCamera({ center, zoom }: { center: LatLngLiteral; zoom: number }) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;
    map.panTo(center);
    map.setZoom(zoom);
  }, [map, center.lat, center.lng, zoom]);

  return null;
}

function CoveragePinMarker({
  anchor,
  isSelected,
  infoOpen,
  onSelect,
  onCloseInfo,
  onBook,
  ctaLabel,
}: {
  anchor: CityLocationAnchor;
  isSelected: boolean;
  infoOpen: boolean;
  onSelect: (anchor: CityLocationAnchor) => void;
  onCloseInfo: () => void;
  onBook: (city: string, area: string) => void;
  ctaLabel: string;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: anchor.lat, lng: anchor.lng }}
        anchorPoint={AdvancedMarkerAnchorPoint.BOTTOM}
        title={anchor.locationName}
        zIndex={isSelected ? 800 : 300}
        onClick={() => onSelect(anchor)}
      >
        <div
          className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold shadow-sm whitespace-nowrap flex items-center gap-1 transition-all ${
            isSelected
              ? 'bg-teal-700 text-white border-teal-800 scale-105'
              : 'bg-white text-slate-900 border-slate-300 hover:border-teal-700'
          }`}
        >
          <MapPin className={`w-3 h-3 shrink-0 ${isSelected ? 'text-white' : 'text-teal-700'}`} />
          <span>{anchor.area}</span>
        </div>
      </AdvancedMarker>

      {isSelected && infoOpen && marker && (
        <InfoWindow anchor={marker} onCloseClick={onCloseInfo}>
          <div className="text-xs text-slate-900 space-y-2 max-w-[210px]">
            <div>
              <p className="font-bold text-slate-900">{anchor.locationName}</p>
              <p className="text-[11px] text-slate-500 font-mono-tabular">
                {anchor.lat.toFixed(4)}, {anchor.lng.toFixed(4)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onBook(anchor.city, anchor.area)}
              className="w-full px-2.5 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-[11px] font-semibold whitespace-nowrap"
            >
              {ctaLabel}
            </button>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

interface MapsLibsHandle {
  placesLib: ReturnType<typeof useMapsLibrary>;
  geocodingLib: ReturnType<typeof useMapsLibrary>;
}

function GoogleMapsLibsLoader({
  onChange,
}: {
  onChange: (libs: MapsLibsHandle) => void;
}) {
  const placesLib = useMapsLibrary('places');
  const geocodingLib = useMapsLibrary('geocoding');

  useEffect(() => {
    onChange({ placesLib, geocodingLib });
  }, [placesLib, geocodingLib, onChange]);

  return null;
}

function InteractiveCoverageWorkspace({
  t,
  selectedCity,
  cityGroups,
  customLocations,
  selectedAreaName,
  infoOpen,
  onSelectCity,
  onSelectArea,
  onAddAndSelectLocation,
  onCloseInfo,
  onBookLocation,
  useInteractiveGoogleMap,
  mapsLibs,
}: {
  t: TranslationDict;
  selectedCity: string;
  cityGroups: ReturnType<typeof getCityOptionsWithSummary>;
  customLocations: CityLocationAnchor[];
  selectedAreaName: string;
  infoOpen: boolean;
  onSelectCity: (city: string) => void;
  onSelectArea: (area: string) => void;
  onAddAndSelectLocation: (anchor: CityLocationAnchor, source: 'search' | 'map') => void;
  onCloseInfo: () => void;
  onBookLocation: (city: string, area: string) => void;
  useInteractiveGoogleMap: boolean;
  mapsLibs: MapsLibsHandle;
}) {
  const { placesLib, geocodingLib } = mapsLibs;
  const sessionTokenRef = useRef<unknown>(null);
  const skipAutocompleteForRef = useRef<string>('');

  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<PlaceSuggestionItem[]>([]);
  const [searching, setSearching] = useState(false);
  const [resolvingMapClick, setResolvingMapClick] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>('');

  const currentGroup = cityGroups.find((g) => g.city === selectedCity) || cityGroups[0];

  const mergedCityAreas = useMemo(() => {
    const base = currentGroup?.areas || [];
    const customForCity = customLocations.filter(
      (loc) => loc.city.trim().toLowerCase() === selectedCity.trim().toLowerCase()
    );
    let combined = [...base];
    for (const loc of customForCity) {
      combined = mergeCustomLocationAnchor(combined, loc).anchors;
    }
    return combined;
  }, [currentGroup, customLocations, selectedCity]);

  const activeAnchor =
    mergedCityAreas.find((a) => a.area === selectedAreaName) ||
    mergedCityAreas[0] || {
      city: selectedCity,
      area: 'City Center',
      locationName: selectedCity,
      lat: currentGroup?.center.lat || 31.5204,
      lng: currentGroup?.center.lng || 74.3587,
    };

  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (
      !useInteractiveGoogleMap ||
      !placesLib ||
      trimmed.length < 2 ||
      (skipAutocompleteForRef.current && trimmed === skipAutocompleteForRef.current)
    ) {
      setSuggestions([]);
      return;
    }

    const timer = window.setTimeout(async () => {
      try {
        const { AutocompleteSessionToken, AutocompleteSuggestion } = placesLib;
        if (!sessionTokenRef.current) {
          sessionTokenRef.current = new AutocompleteSessionToken();
        }
        setSearching(true);
        const searchInput =
          selectedCity && !trimmed.toLowerCase().includes(selectedCity.toLowerCase())
            ? `${trimmed}, ${selectedCity}`
            : trimmed;
        const res = await AutocompleteSuggestion.fetchAutocompleteSuggestions({
          input: searchInput,
          includedRegionCodes: ['pk'],
          sessionToken: sessionTokenRef.current as never,
        });
        if (skipAutocompleteForRef.current && trimmed === skipAutocompleteForRef.current) {
          setSuggestions([]);
        } else {
          setSuggestions(((res.suggestions || []) as PlaceSuggestionItem[]).slice(0, 6));
        }
      } catch (err) {
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setSuggestions([]);
      } finally {
        setSearching(false);
      }
    }, 260);

    return () => window.clearTimeout(timer);
  }, [useInteractiveGoogleMap, placesLib, searchQuery, selectedCity]);

  const applyResolvedLocation = useCallback(
    (anchor: CityLocationAnchor, source: 'search' | 'map') => {
      if (source === 'search') {
        skipAutocompleteForRef.current = anchor.area.trim();
        setSearchQuery(anchor.area);
      }
      onAddAndSelectLocation(anchor, source);
      setStatusMessage(
        source === 'map'
          ? `Selected & added "${anchor.locationName}" from map`
          : `Selected & added "${anchor.locationName}"`
      );
      setSuggestions([]);
      sessionTokenRef.current = null;
    },
    [onAddAndSelectLocation]
  );

  const handleSelectSuggestion = useCallback(
    async (suggestion: PlaceSuggestionItem) => {
      if (!suggestion.placePrediction) return;
      try {
        setSearching(true);
        const place = suggestion.placePrediction.toPlace();
        await place.fetchFields({
          fields: ['displayName', 'formattedAddress', 'location', 'addressComponents'],
        });
        const fallbackName =
          suggestion.placePrediction.mainText?.text || suggestion.placePrediction.text.text;
        const anchor = buildAnchorFromPlace(place, fallbackName, selectedCity);
        if (anchor) {
          applyResolvedLocation(anchor, 'search');
          return;
        }
      } catch (err) {
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      } finally {
        setSearching(false);
      }
    },
    [selectedCity, applyResolvedLocation]
  );

  const handleSearchSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed.length < 2) return;

    if (suggestions.length > 0 && suggestions[0].placePrediction) {
      await handleSelectSuggestion(suggestions[0]);
      return;
    }

    setSearching(true);
    try {
      if (useInteractiveGoogleMap && placesLib) {
        try {
          const { AutocompleteSuggestion } = placesLib;
          const res = await AutocompleteSuggestion.fetchAutocompleteSuggestions({
            input: trimmed.toLowerCase().includes(selectedCity.toLowerCase())
              ? trimmed
              : `${trimmed}, ${selectedCity}`,
            includedRegionCodes: ['pk'],
          });
          const top = ((res.suggestions || []) as PlaceSuggestionItem[])[0];
          if (top?.placePrediction) {
            const place = top.placePrediction.toPlace();
            await place.fetchFields({
              fields: ['displayName', 'formattedAddress', 'location', 'addressComponents'],
            });
            const anchor = buildAnchorFromPlace(
              place,
              top.placePrediction.mainText?.text || trimmed,
              selectedCity
            );
            if (anchor) {
              applyResolvedLocation(anchor, 'search');
              return;
            }
          }
        } catch (err) {
          if (isQuotaError(err)) {
            window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          }
        }
      }

      if (useInteractiveGoogleMap && geocodingLib) {
        try {
          const geocoder = new geocodingLib.Geocoder();
          const geocodeRes = await geocoder.geocode({
            address: `${trimmed}, ${selectedCity}, Pakistan`,
          });
          const first = geocodeRes.results?.[0];
          if (first?.geometry?.location) {
            const extracted = extractNeighborhoodLabelFromGeocode(
              first as unknown as GeocodeResultLike,
              selectedCity
            );
            const anchor: CityLocationAnchor = {
              city: extracted.city,
              area: extracted.area || trimmed,
              locationName: extracted.locationName,
              lat: Number(first.geometry.location.lat().toFixed(5)),
              lng: Number(first.geometry.location.lng().toFixed(5)),
            };
            applyResolvedLocation(anchor, 'search');
            return;
          }
        } catch {
          // Fall through cleanly to local Pakistani neighborhood resolver
        }
      }

      const fallbackAnchor = fallbackResolveAreaQuery(trimmed, selectedCity);
      applyResolvedLocation(fallbackAnchor, 'search');
    } finally {
      setSearching(false);
    }
  };

  const handleMapSurfaceClick = useCallback(
    async (
      latLng: LatLngLiteral | null | undefined,
      placeId: string | null | undefined,
      stopEvent?: () => void
    ) => {
      if (!latLng) return;

      if (placeId) {
        stopEvent?.();
      }

      setResolvingMapClick(true);
      try {
        if (placeId && placesLib) {
          try {
            const place = new placesLib.Place({ id: placeId }) as unknown as PlaceDetailsLike;
            await place.fetchFields({
              fields: ['displayName', 'formattedAddress', 'location', 'addressComponents'],
            });
            const anchor = buildAnchorFromPlace(place, 'Selected Area', selectedCity, latLng);
            if (anchor) {
              applyResolvedLocation(anchor, 'map');
              return;
            }
          } catch (err) {
            if (isQuotaError(err)) {
              window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
            }
          }
        }

        if (geocodingLib) {
          try {
            const geocoder = new geocodingLib.Geocoder();
            const response = await geocoder.geocode({ location: latLng });
            const extracted = extractNeighborhoodLabelFromGeocode(
              response.results?.[0] as unknown as GeocodeResultLike,
              selectedCity
            );
            applyResolvedLocation(
              {
                city: extracted.city,
                area: extracted.area,
                locationName: extracted.locationName,
                lat: Number(latLng.lat.toFixed(5)),
                lng: Number(latLng.lng.toFixed(5)),
              },
              'map'
            );
            return;
          } catch {
            // Fall through cleanly to coordinate label
          }
        }

        const coordArea = `${selectedCity} (${latLng.lat.toFixed(3)}, ${latLng.lng.toFixed(3)})`;
        applyResolvedLocation(
          {
            city: selectedCity,
            area: coordArea,
            locationName: `${coordArea}, ${selectedCity}`,
            lat: Number(latLng.lat.toFixed(5)),
            lng: Number(latLng.lng.toFixed(5)),
          },
          'map'
        );
      } finally {
        setResolvingMapClick(false);
      }
    },
    [placesLib, geocodingLib, selectedCity, applyResolvedLocation]
  );

  return (
    <>
      {/* City Selector Bar */}
      <div
        role="tablist"
        aria-label="Cities with Kaam service coverage"
        className="flex flex-wrap items-center gap-2"
      >
        {cityGroups.map((group) => {
          const active = group.city === selectedCity;
          const extraCount = customLocations.filter(
            (loc) =>
              loc.city.trim().toLowerCase() === group.city.trim().toLowerCase() &&
              !group.areas.some((a) => a.area.toLowerCase() === loc.area.toLowerCase())
          ).length;
          return (
            <button
              key={group.city}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectCity(group.city)}
              className={`px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-teal-700 text-white border-teal-700'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-teal-700'
              }`}
            >
              {group.city} ({group.areas.length + extraCount})
            </button>
          );
        })}
      </div>

      {/* Location Search Bar Above Neighborhoods & Map */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2.5">
        <form
          onSubmit={(e) => void handleSearchSubmit(e)}
          className="relative flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                skipAutocompleteForRef.current = '';
                setSearchQuery(e.target.value);
              }}
              aria-label="Search neighborhood or housing society"
              placeholder={t.mapSearchPlaceholder}
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#FAFAF9] border border-slate-300 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-700 focus:bg-white"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear location search"
                onClick={() => {
                  skipAutocompleteForRef.current = '';
                  setSearchQuery('');
                  setSuggestions([]);
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {(searching || suggestions.length > 0) && (
              <ul
                role="listbox"
                aria-label="Location suggestions"
                className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-slate-200 rounded-xl shadow-lg z-30 divide-y divide-slate-100 max-h-60 overflow-y-auto"
              >
                {searching && suggestions.length === 0 ? (
                  <li className="px-4 py-2.5 text-xs text-slate-500">
                    Searching neighborhoods on Google Maps...
                  </li>
                ) : (
                  suggestions.map((s, idx) => (
                    <li key={idx}>
                      <button
                        type="button"
                        onClick={() => void handleSelectSuggestion(s)}
                        className="w-full text-left px-4 py-2.5 text-xs text-slate-800 hover:bg-teal-50 flex items-center justify-between gap-2"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <MapPin className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                          <span className="truncate font-medium">
                            {s.placePrediction?.text.text}
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700 shrink-0">
                          <Plus className="w-3 h-3" />
                          Select
                        </span>
                      </button>
                    </li>
                  ))
                )}
              </ul>
            )}
          </div>

          <button
            type="submit"
            disabled={searching || searchQuery.trim().length < 2}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:bg-slate-300 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <Search className="w-4 h-4 shrink-0" />
            <span>{t.mapSearchCta}</span>
          </button>
        </form>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <span>{t.mapClickHint}</span>
          {resolvingMapClick && (
            <span className="text-teal-700 font-semibold">Identifying clicked map location...</span>
          )}
          {!resolvingMapClick && statusMessage && (
            <span className="inline-flex items-center gap-1 text-teal-800 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0" />
              {statusMessage}
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Panel: Named Neighborhood Locations (Presets + Searched/Clicked Custom Areas) */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="border-b border-slate-200 pb-3 flex items-start justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {selectedCity} Neighborhoods
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Click any location, search above, or click directly on the map
                </p>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-[#FAFAF9] border border-slate-200 text-[11px] font-mono-tabular font-semibold text-slate-700 shrink-0">
                {mergedCityAreas.length}
              </span>
            </div>

            <div className="space-y-1.5 max-h-[290px] overflow-y-auto pr-1">
              {mergedCityAreas.map((anchor) => {
                const active = anchor.area === activeAnchor.area;
                const isCustom = customLocations.some(
                  (c) =>
                    c.city.toLowerCase() === anchor.city.toLowerCase() &&
                    c.area.toLowerCase() === anchor.area.toLowerCase()
                );
                return (
                  <button
                    key={anchor.locationName}
                    type="button"
                    onClick={() => onSelectArea(anchor.area)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition-colors flex items-center justify-between gap-2 ${
                      active
                        ? 'bg-teal-50 border-teal-700 text-teal-950'
                        : 'bg-[#FAFAF9] border-slate-200 text-slate-700 hover:bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="text-xs font-bold truncate">{anchor.area}</p>
                        {isCustom && (
                          <span className="px-1.5 py-0.5 rounded bg-teal-700/10 text-teal-800 text-[10px] font-semibold shrink-0">
                            Added
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 truncate">{anchor.locationName}</p>
                    </div>
                    <MapPin
                      className={`w-4 h-4 shrink-0 ${active ? 'text-teal-700' : 'text-slate-400'}`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 space-y-2.5">
            <div className="text-xs text-slate-600 flex flex-wrap items-center justify-between gap-1">
              <span>
                Selected area:{' '}
                <span className="font-bold text-slate-900">{activeAnchor.locationName}</span>
              </span>
              <span className="font-mono-tabular text-[11px] text-slate-500">
                {activeAnchor.lat.toFixed(4)}, {activeAnchor.lng.toFixed(4)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onBookLocation(activeAnchor.city, activeAnchor.area)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors whitespace-nowrap"
            >
              <span>
                {t.mapBookAreaCta}: {activeAnchor.area}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>

        {/* Right Panel: Real Interactive Google Map */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
          <div
            className="relative h-[380px] sm:h-[440px] lg:h-full lg:min-h-[440px] w-full bg-slate-100"
            data-testid="landing-google-map"
          >
            {useInteractiveGoogleMap ? (
              <GoogleMap
                defaultCenter={{ lat: activeAnchor.lat, lng: activeAnchor.lng }}
                defaultZoom={12}
                mapId="DEMO_MAP_ID"
                gestureHandling="greedy"
                disableDefaultUI={false}
                internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                onClick={(ev) => {
                  void handleMapSurfaceClick(
                    ev.detail.latLng,
                    ev.detail.placeId,
                    typeof ev.stop === 'function' ? () => ev.stop() : undefined
                  );
                }}
                className="w-full h-full"
              >
                <CoverageMapCamera
                  center={{ lat: activeAnchor.lat, lng: activeAnchor.lng }}
                  zoom={13}
                />
                {mergedCityAreas.map((anchor) => (
                  <CoveragePinMarker
                    key={anchor.locationName}
                    anchor={anchor}
                    isSelected={anchor.area === activeAnchor.area}
                    infoOpen={infoOpen}
                    onSelect={(picked) => onSelectArea(picked.area)}
                    onCloseInfo={onCloseInfo}
                    onBook={onBookLocation}
                    ctaLabel={t.mapBookAreaCta}
                  />
                ))}
              </GoogleMap>
            ) : (
              <div className="relative w-full h-full overflow-hidden">
                <img
                  src={nearbyAreaMapWebp}
                  alt={`Service coverage map centered on ${activeAnchor.locationName}`}
                  loading="lazy"
                  decoding="async"
                  width={960}
                  height={536}
                  className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-slate-900/10 pointer-events-none" />
                <div className="absolute inset-0 flex items-center justify-center p-6 pointer-events-none">
                  <div className="px-4 py-2.5 rounded-xl bg-white/95 border border-slate-200 shadow-sm text-center space-y-1">
                    <p className="text-xs font-bold text-slate-900">{activeAnchor.locationName}</p>
                    <p className="text-[11px] font-mono-tabular text-slate-600">
                      {activeAnchor.lat.toFixed(4)}, {activeAnchor.lng.toFixed(4)}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export function ServiceCoverageMapSection({
  language,
  t,
  onBookLocation,
}: ServiceCoverageMapSectionProps) {
  const cityGroups = useMemo(() => getCityOptionsWithSummary(), []);
  const [selectedCity, setSelectedCity] = useState<string>(cityGroups[0]?.city || 'Lahore');
  const [selectedAreaName, setSelectedAreaName] = useState<string>(
    cityGroups[0]?.areas[0]?.area || 'Gulberg III'
  );
  const [customLocations, setCustomLocations] = useState<CityLocationAnchor[]>([]);
  const [infoOpen, setInfoOpen] = useState<boolean>(true);
  const [mapFailed, setMapFailed] = useState(false);
  const [mapsLibs, setMapsLibs] = useState<MapsLibsHandle>({
    placesLib: null,
    geocodingLib: null,
  });

  useEffect(() => {
    const onQuota = () => setMapFailed(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  const handleCitySelect = useCallback(
    (cityName: string) => {
      setSelectedCity(cityName);
      setInfoOpen(true);
      const group = cityGroups.find((g) => g.city === cityName);
      const customForCity = customLocations.find(
        (loc) => loc.city.trim().toLowerCase() === cityName.trim().toLowerCase()
      );
      if (customForCity) {
        setSelectedAreaName(customForCity.area);
      } else if (group?.areas[0]) {
        setSelectedAreaName(group.areas[0].area);
      }
    },
    [cityGroups, customLocations]
  );

  const handleAreaSelect = useCallback((areaName: string) => {
    setSelectedAreaName(areaName);
    setInfoOpen(true);
  }, []);

  const handleAddAndSelectLocation = useCallback(
    (anchor: CityLocationAnchor) => {
      const matchedGroup = cityGroups.find(
        (g) => g.city.toLowerCase() === anchor.city.trim().toLowerCase()
      );
      const targetCity = matchedGroup ? matchedGroup.city : selectedCity;
      const normalizedAnchor: CityLocationAnchor = {
        ...anchor,
        city: targetCity,
      };
      setCustomLocations((prev) => mergeCustomLocationAnchor(prev, normalizedAnchor).anchors);
      setSelectedCity(targetCity);
      setSelectedAreaName(normalizedAnchor.area);
      setInfoOpen(true);
    },
    [cityGroups, selectedCity]
  );

  const useInteractiveGoogleMap = Boolean(MAPS_API_KEY) && !mapFailed;

  const workspaceContent = (
    <InteractiveCoverageWorkspace
      t={t}
      selectedCity={selectedCity}
      cityGroups={cityGroups}
      customLocations={customLocations}
      selectedAreaName={selectedAreaName}
      infoOpen={infoOpen}
      onSelectCity={handleCitySelect}
      onSelectArea={handleAreaSelect}
      onAddAndSelectLocation={handleAddAndSelectLocation}
      onCloseInfo={() => setInfoOpen(false)}
      onBookLocation={onBookLocation}
      useInteractiveGoogleMap={useInteractiveGoogleMap}
      mapsLibs={mapsLibs}
    />
  );

  return (
    <section id="coverage-map" className="scroll-mt-16 kaam-page-canvas py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-6 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm font-semibold text-teal-700">{t.mapSectionEyebrow}</p>
            <h2
              className={`text-3xl font-bold tracking-tight text-slate-900 text-balance ${
                language === 'ur' ? 'font-urdu leading-[1.35]' : ''
              }`}
            >
              {t.mapSectionHeading}
            </h2>
          </div>
          <p className={`text-sm text-slate-600 max-w-md ${language === 'ur' ? 'font-urdu' : ''}`}>
            {t.mapSectionSub}
          </p>
        </div>

        {useInteractiveGoogleMap ? (
          <APIProvider
            apiKey={MAPS_API_KEY}
            libraries={SHARED_MAPS_LIBRARIES}
            language={language === 'ur' ? 'ur' : 'en'}
            region="PK"
          >
            <GoogleMapsLibsLoader onChange={setMapsLibs} />
            {workspaceContent}
          </APIProvider>
        ) : (
          workspaceContent
        )}
      </div>
    </section>
  );
}

