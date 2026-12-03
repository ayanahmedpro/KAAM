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
import {
  BadgeCheck,
  MapPin,
  MessageSquare,
  Navigation,
  Pause,
  Play,
  RotateCcw,
  Search,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import nearbyAreaMapWebp from '../assets/images/nearby_area_map_1795511596265.webp';
import { useLanguage } from '../context/LanguageContext';
import type { CityLocationAnchor } from '../data/locations';
import { SERVICE_BY_ID } from '../data/services';
import type { JobReview, LatLngLiteral, ServiceJob, WorkerProfile } from '../types/kaam';
import {
  calculateDistanceKm,
  computeWorkerStats,
  formatCurrencyRs,
  generateSimulatedGpsWaypoints,
  getAreasForCity,
  interpolateTrackedWorkerPosition,
  isWorkerVerifiedBadge,
  resolveLocationCoordinates,
  resolveSimulatedWorkerOrigin,
  type NearbyWorkerMapPin,
} from '../utils/kaamLogic';
import { StarRating } from './StarRating';
import { VerifiedWorkerBadge } from './VerifiedWorkerBadge';

interface LiveTrackingMapProps {
  isAuthenticated: boolean;
  city: string;
  area: string;
  customerCoords: LatLngLiteral & { locationName: string };
  mapPins: NearbyWorkerMapPin[];
  reviews: JobReview[];
  activeTrackedJob?: ServiceJob | null;
  allWorkers: WorkerProfile[];
  preferredWorkerId: string;
  activePinWorkerId: string | null;
  onSelectPinWorker: (workerId: string) => void;
  onSelectLocation?: (location: { city?: string; area: string; lat?: number; lng?: number }) => void;
  onRequestWorker: (worker: WorkerProfile) => void;
  onViewProfile: (worker: WorkerProfile) => void;
  onMessageWorker?: (worker: WorkerProfile) => void;
}

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
const GPS_SIMULATION_STEPS = 14;
const GPS_SIMULATION_INTERVAL_MS = 1200;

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

function MapCameraSync({ center, zoom }: { center: LatLngLiteral; zoom: number }) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;
    map.panTo(center);
    if (typeof zoom === 'number') {
      map.setZoom(zoom);
    }
  }, [map, center.lat, center.lng, zoom]);

  return null;
}

interface PolylineHandle {
  setPath: (path: LatLngLiteral[]) => void;
  setMap: (map: unknown) => void;
}

function TrackingPolylineLayer({
  remainingPath,
  fullRoutePath,
}: {
  remainingPath: LatLngLiteral[];
  fullRoutePath: LatLngLiteral[];
}) {
  const map = useMap();
  const mapsLib = useMapsLibrary('maps');
  const plannedLineRef = useRef<PolylineHandle | null>(null);
  const activeLineRef = useRef<PolylineHandle | null>(null);

  useEffect(() => {
    if (!map || !mapsLib) return;
    const plannedLine = new mapsLib.Polyline({
      path: fullRoutePath,
      geodesic: true,
      strokeColor: '#0F766E',
      strokeOpacity: 0.25,
      strokeWeight: 3,
      map,
    });
    const activeLine = new mapsLib.Polyline({
      path: remainingPath,
      geodesic: true,
      strokeColor: '#0F766E',
      strokeOpacity: 0.92,
      strokeWeight: 4,
      map,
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

function WorkerPinWithInfoWindow({
  pin,
  isChosen,
  isFocused,
  onSelect,
}: {
  pin: NearbyWorkerMapPin;
  isChosen: boolean;
  isFocused: boolean;
  onSelect: (workerId: string) => void;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={pin.coords}
        anchorPoint={AdvancedMarkerAnchorPoint.BOTTOM}
        title={`${pin.worker.displayName} · ${pin.locationName}`}
        zIndex={isChosen ? 900 : isFocused ? 850 : 500}
        onClick={() => onSelect(pin.worker.uid)}
      >
        <div
          className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold shadow-sm whitespace-nowrap flex items-center gap-1 transition-transform ${
            isChosen
              ? 'bg-teal-700 text-white border-teal-800 scale-105'
              : isFocused
                ? 'bg-amber-600 text-white border-amber-700 scale-105'
                : 'bg-white text-slate-900 border-slate-300'
          }`}
        >
          <MapPin className="w-3 h-3 shrink-0" />
          <span>{pin.worker.displayName.split(' ')[0]}</span>
          {isWorkerVerifiedBadge(pin.worker) && (
            <BadgeCheck
              className={`w-3 h-3 shrink-0 ${
                isChosen || isFocused ? 'text-emerald-200' : 'text-emerald-700'
              }`}
              aria-label="Verified worker"
            />
          )}
          <span className="opacity-80 font-normal">· {pin.worker.area}</span>
        </div>
      </AdvancedMarker>

      {isFocused && marker && (
        <InfoWindow anchor={marker} onCloseClick={() => onSelect('')}>
          <div className="text-xs text-slate-900 space-y-1 max-w-[210px]">
            <div className="flex flex-wrap items-center gap-1.5">
              <p className="font-bold">{pin.worker.displayName}</p>
              <VerifiedWorkerBadge worker={pin.worker} size="xs" />
            </div>
            <p className="text-slate-600">
              {pin.locationName} ·{' '}
              <span className={pin.worker.isAvailable ? 'text-teal-700 font-semibold' : 'text-slate-500'}>
                {pin.worker.isAvailable ? 'Available' : 'Busy'}
              </span>
            </p>
            <p className="font-mono-tabular font-semibold text-teal-800">
              {formatCurrencyRs(pin.worker.baseRate)} · {pin.distanceKm} km (~{pin.etaMinutes} min)
            </p>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function NeighborhoodLocationPin({
  anchor,
  isActive,
  onPick,
}: {
  anchor: CityLocationAnchor;
  isActive: boolean;
  onPick: (anchor: CityLocationAnchor) => void;
}) {
  return (
    <AdvancedMarker
      position={{ lat: anchor.lat, lng: anchor.lng }}
      anchorPoint={AdvancedMarkerAnchorPoint.BOTTOM}
      title={anchor.locationName}
      zIndex={isActive ? 400 : 200}
      onClick={() => onPick(anchor)}
    >
      <div
        className={`px-2 py-0.5 rounded-md border text-[10px] font-semibold whitespace-nowrap shadow-xs transition-colors flex items-center gap-1 ${
          isActive
            ? 'bg-slate-900 text-white border-slate-950'
            : 'bg-white/95 text-slate-700 border-slate-300 hover:border-teal-700'
        }`}
      >
        <MapPin className={`w-2.5 h-2.5 shrink-0 ${isActive ? 'text-teal-300' : 'text-teal-700'}`} />
        <span>{anchor.area}</span>
      </div>
    </AdvancedMarker>
  );
}

interface PlaceAutocompleteSuggestionItem {
  placePrediction?: {
    mainText?: { text?: string };
    text: { text: string };
    toPlace: () => {
      displayName?: string | null;
      location?: { lat: () => number; lng: () => number } | null;
      fetchFields: (options: { fields: string[] }) => Promise<unknown>;
    };
  } | null;
}

function GooglePlaceSearchControl({
  city,
  onPlacePicked,
}: {
  city: string;
  onPlacePicked: (location: { city?: string; area: string; lat: number; lng: number }) => void;
}) {
  const placesLib = useMapsLibrary('places');
  const sessionTokenRef = useRef<unknown>(null);
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<PlaceAutocompleteSuggestionItem[]>([]);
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
        if (!sessionTokenRef.current) {
          sessionTokenRef.current = new AutocompleteSessionToken();
        }
        setSearching(true);
        const searchInput =
          city && !trimmed.toLowerCase().includes(city.toLowerCase())
            ? `${trimmed}, ${city}`
            : trimmed;
        const res = await AutocompleteSuggestion.fetchAutocompleteSuggestions({
          input: searchInput,
          includedRegionCodes: ['pk'],
          sessionToken: sessionTokenRef.current as never,
        });
        setSuggestions(((res.suggestions || []) as PlaceAutocompleteSuggestionItem[]).slice(0, 5));
      } catch (err) {
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setSuggestions([]);
      } finally {
        setSearching(false);
      }
    }, 320);

    return () => window.clearTimeout(timer);
  }, [placesLib, query, city]);

  const handleSelectSuggestion = useCallback(
    async (suggestion: PlaceAutocompleteSuggestionItem) => {
      if (!suggestion.placePrediction) return;
      try {
        const place = suggestion.placePrediction.toPlace();
        await place.fetchFields({
          fields: ['displayName', 'formattedAddress', 'location'],
        });
        const loc = place.location;
        if (loc) {
          const pickedName =
            place.displayName ||
            suggestion.placePrediction.mainText?.text ||
            suggestion.placePrediction.text.text;
          onPlacePicked({
            area: pickedName,
            lat: Number(loc.lat().toFixed(5)),
            lng: Number(loc.lng().toFixed(5)),
          });
        }
        setQuery('');
        setSuggestions([]);
        sessionTokenRef.current = null;
      } catch (err) {
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      }
    },
    [onPlacePicked]
  );

  if (!placesLib) return null;

  return (
    <div className="relative">
      <div className="relative">
        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search neighborhood or landmark on Google Maps"
          placeholder={`Search exact street or block in ${city || 'Pakistan'}...`}
          className="w-full pl-8 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-teal-700"
        />
      </div>
      {(searching || suggestions.length > 0) && (
        <ul className="absolute left-0 right-0 top-full mt-1 bg-white border border-slate-200 rounded-xl shadow-md z-30 divide-y divide-slate-100 max-h-48 overflow-y-auto">
          {searching && suggestions.length === 0 ? (
            <li className="px-3 py-2 text-xs text-slate-500">Searching Google Maps...</li>
          ) : (
            suggestions.map((s, idx) => (
              <li key={idx}>
                <button
                  type="button"
                  onClick={() => void handleSelectSuggestion(s)}
                  className="w-full text-left px-3 py-2 text-xs text-slate-800 hover:bg-teal-50 flex items-center gap-2"
                >
                  <MapPin className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                  <span className="truncate">{s.placePrediction?.text.text}</span>
                </button>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}

export function LiveTrackingMap({
  isAuthenticated,
  city,
  area,
  customerCoords,
  mapPins,
  reviews,
  activeTrackedJob,
  allWorkers,
  preferredWorkerId,
  activePinWorkerId,
  onSelectPinWorker,
  onSelectLocation,
  onRequestWorker,
  onViewProfile,
  onMessageWorker,
}: LiveTrackingMapProps) {
  const { language } = useLanguage();
  const [mapFailed, setMapFailed] = useState(false);
  const [simStepIndex, setSimStepIndex] = useState(0);
  const [isSimulating, setIsSimulating] = useState(true);
  const [previewPinWorkerId, setPreviewPinWorkerId] = useState<string | null>(null);

  useEffect(() => {
    const onQuota = () => setMapFailed(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  const selectedPin =
    mapPins.find((p) => p.worker.uid === (activePinWorkerId || preferredWorkerId)) ||
    mapPins[0] ||
    null;

  const previewWorkerPin =
    !activeTrackedJob && previewPinWorkerId
      ? mapPins.find((p) => p.worker.uid === previewPinWorkerId) || null
      : null;

  const isTrackingActive = Boolean(activeTrackedJob || previewWorkerPin);
  const trackingSessionKey = activeTrackedJob
    ? `job_${activeTrackedJob.id}_${activeTrackedJob.status}`
    : previewWorkerPin
      ? `preview_${previewWorkerPin.worker.uid}_${customerCoords.lat}_${customerCoords.lng}`
      : 'idle';

  useEffect(() => {
    setSimStepIndex(0);
    setIsSimulating(Boolean(activeTrackedJob || previewWorkerPin));
  }, [trackingSessionKey, activeTrackedJob, previewWorkerPin]);

  const trackedWorker = activeTrackedJob?.assignedWorkerId
    ? allWorkers.find((w) => w.uid === activeTrackedJob.assignedWorkerId) || null
    : previewWorkerPin?.worker || null;

  const trackedWorkerName =
    activeTrackedJob?.assignedWorkerName ||
    trackedWorker?.displayName ||
    'Assigned Worker';

  const rawWorkerCoords = trackedWorker
    ? resolveLocationCoordinates({
        city: trackedWorker.city,
        area: trackedWorker.area,
        explicitLat: trackedWorker.lat,
        explicitLng: trackedWorker.lng,
        locationName: trackedWorker.locationName,
        seed: trackedWorker.uid,
      })
    : null;

  const trackedJobCoords = useMemo(
    () =>
      activeTrackedJob
        ? resolveLocationCoordinates({
            city: activeTrackedJob.city,
            area: activeTrackedJob.area,
            explicitLat: activeTrackedJob.lat,
            explicitLng: activeTrackedJob.lng,
            locationName: activeTrackedJob.locationName,
            seed: activeTrackedJob.id,
          })
        : customerCoords,
    [activeTrackedJob, customerCoords]
  );

  const simulatedOrigin = useMemo(
    () =>
      isTrackingActive
        ? resolveSimulatedWorkerOrigin(
            trackedJobCoords,
            rawWorkerCoords,
            activeTrackedJob?.id || previewWorkerPin?.worker.uid || 'kaam_route'
          )
        : null,
    [
      isTrackingActive,
      trackedJobCoords,
      rawWorkerCoords?.lat,
      rawWorkerCoords?.lng,
      activeTrackedJob?.id,
      previewWorkerPin?.worker.uid,
    ]
  );

  const simulatedWaypoints = useMemo(
    () =>
      simulatedOrigin
        ? generateSimulatedGpsWaypoints(simulatedOrigin, trackedJobCoords, GPS_SIMULATION_STEPS)
        : [],
    [simulatedOrigin, trackedJobCoords]
  );

  const trackingProgress = useMemo(
    () =>
      simulatedWaypoints.length > 0
        ? interpolateTrackedWorkerPosition(simulatedWaypoints, simStepIndex)
        : null,
    [simulatedWaypoints, simStepIndex]
  );

  useEffect(() => {
    if (!isTrackingActive || !isSimulating || simulatedWaypoints.length === 0) return;
    if (simStepIndex >= simulatedWaypoints.length - 1) return;

    const timer = window.setInterval(() => {
      setSimStepIndex((prev) =>
        prev < simulatedWaypoints.length - 1 ? prev + 1 : prev
      );
    }, GPS_SIMULATION_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isTrackingActive, isSimulating, simStepIndex, simulatedWaypoints.length]);

  const fallbackWorkerStartPercent = useMemo(() => {
    if (previewWorkerPin) {
      return { x: previewWorkerPin.xPercent, y: previewWorkerPin.yPercent };
    }
    if (activeTrackedJob) {
      const matchedPin = mapPins.find((p) => p.worker.uid === activeTrackedJob.assignedWorkerId);
      if (matchedPin) return { x: matchedPin.xPercent, y: matchedPin.yPercent };
    }
    return { x: 18, y: 24 };
  }, [previewWorkerPin, activeTrackedJob, mapPins]);

  const fallbackProgressRatio = trackingProgress ? trackingProgress.progressPercent / 100 : 0;
  const fallbackAnimatedWorkerX = Number(
    (
      fallbackWorkerStartPercent.x +
      (50 - fallbackWorkerStartPercent.x) * fallbackProgressRatio
    ).toFixed(2)
  );
  const fallbackAnimatedWorkerY = Number(
    (
      fallbackWorkerStartPercent.y +
      (50 - fallbackWorkerStartPercent.y) * fallbackProgressRatio
    ).toFixed(2)
  );

  const cityAnchors = getAreasForCity(city || 'Lahore');
  const useInteractiveGoogleMap = Boolean(MAPS_API_KEY) && !mapFailed;

  const handleAnchorPick = (anchor: CityLocationAnchor) => {
    onSelectLocation?.({
      city: anchor.city,
      area: anchor.area,
      lat: anchor.lat,
      lng: anchor.lng,
    });
  };

  return (
    <div className="space-y-2.5">
      {/* Real Google Maps Place Search + Neighborhood Quick Switcher */}
      {onSelectLocation && cityAnchors.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          {cityAnchors.slice(0, 6).map((anchor) => {
            const isSelected = area.trim().toLowerCase() === anchor.area.toLowerCase();
            return (
              <button
                key={anchor.locationName}
                type="button"
                onClick={() => handleAnchorPick(anchor)}
                className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors whitespace-nowrap ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-[#FAFAF9] text-slate-700 border-slate-200 hover:border-teal-700'
                }`}
              >
                {anchor.area}
              </button>
            );
          })}
        </div>
      )}

      <div className="rounded-xl border border-slate-200 overflow-hidden bg-[#FAFAF9]">
        {/* Live Simulated GPS Worker Tracking Header Strip */}
        {isTrackingActive && trackingProgress && (
          <div
            data-testid="live-gps-tracking-banner"
            className="px-4 py-3 bg-teal-50 border-b border-teal-200 space-y-2 text-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2 font-semibold text-teal-950 min-w-0">
                <Navigation className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                <span className="truncate">
                  {activeTrackedJob
                    ? `Live Tracking (${activeTrackedJob.status === 'in_progress' ? 'In Progress · Working' : 'Accepted · En Route'}):`
                    : 'Simulated Route:'}{' '}
                  {trackedWorkerName} → {trackedJobCoords.locationName}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-md border text-[10px] font-bold uppercase ${
                    trackingProgress.hasArrived || activeTrackedJob?.status === 'in_progress'
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-white text-teal-800 border-teal-200'
                  }`}
                >
                  {activeTrackedJob?.status === 'in_progress' ? 'On Site / In Progress' : trackingProgress.statusLabel}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-tabular font-semibold text-teal-900">
                  {trackingProgress.hasArrived
                    ? '0.0 km · Arrived'
                    : `${trackingProgress.distanceKm.toFixed(1)} km · ~${trackingProgress.etaMinutes} min ETA`}
                </span>
                <button
                  type="button"
                  disabled={trackingProgress.hasArrived}
                  onClick={() => setIsSimulating((prev) => !prev)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-teal-300 text-teal-900 hover:bg-teal-100 text-[11px] font-semibold disabled:opacity-50 whitespace-nowrap shrink-0"
                >
                  {isSimulating && !trackingProgress.hasArrived ? (
                    <>
                      <Pause className="w-3 h-3" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3" />
                      Resume
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSimStepIndex(0);
                    setIsSimulating(true);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-slate-700 hover:border-teal-700 text-[11px] font-semibold whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3 h-3" />
                  Restart Route
                </button>
                {previewWorkerPin && !activeTrackedJob && (
                  <button
                    type="button"
                    onClick={() => setPreviewPinWorkerId(null)}
                    className="px-2 py-1 text-[11px] font-semibold text-slate-600 hover:text-slate-900 whitespace-nowrap"
                  >
                    Close
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] text-teal-900">
              <div className="flex items-center gap-2 flex-1 min-w-[160px]">
                <div className="flex-1 h-2 bg-teal-200/70 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-teal-700 rounded-full transition-all duration-500"
                    style={{ width: `${trackingProgress.progressPercent}%` }}
                  />
                </div>
                <span className="font-mono-tabular font-bold shrink-0">
                  {trackingProgress.progressPercent}%
                </span>
              </div>
              <span className="font-mono-tabular text-teal-800">
                Worker GPS: {trackingProgress.coords.lat.toFixed(4)},{' '}
                {trackingProgress.coords.lng.toFixed(4)}
              </span>
            </div>
          </div>
        )}

        {/* Map Viewport (Strict explicit CSS height for CF2) */}
        <div className="relative h-72 sm:h-80 w-full bg-slate-100" data-testid="live-tracking-map">
          {useInteractiveGoogleMap ? (
            <APIProvider
              apiKey={MAPS_API_KEY}
              libraries={['marker', 'maps', 'places', 'geocoding']}
              language={language === 'ur' ? 'ur' : 'en'}
              region="PK"
            >
              {onSelectLocation && (
                <div className="p-2 bg-[#FAFAF9]/95 border-b border-slate-200">
                  <GooglePlaceSearchControl city={city} onPlacePicked={onSelectLocation} />
                </div>
              )}

              <GoogleMap
                defaultCenter={trackedJobCoords}
                defaultZoom={13}
                mapId="DEMO_MAP_ID"
                gestureHandling="greedy"
                disableDefaultUI={false}
                internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                className={onSelectLocation ? 'w-full h-[calc(100%-3rem)]' : 'w-full h-full'}
              >
                <MapCameraSync center={trackedJobCoords} zoom={13} />

                {/* Customer / Requested Service Area Pin with Location Name */}
                <AdvancedMarker
                  position={trackedJobCoords}
                  anchorPoint={AdvancedMarkerAnchorPoint.BOTTOM}
                  title={trackedJobCoords.locationName}
                  zIndex={700}
                >
                  <div className="px-2.5 py-1 rounded-lg bg-slate-900 text-white border border-white text-[11px] font-bold shadow-md whitespace-nowrap flex items-center gap-1.5">
                    <MapPin className="w-3 h-3 text-teal-300 shrink-0" />
                    <span>{trackedJobCoords.locationName}</span>
                  </div>
                </AdvancedMarker>

                {/* Clickable City Neighborhood Location Name Pins */}
                {cityAnchors
                  .filter(
                    (anchor) =>
                      calculateDistanceKm(trackedJobCoords, { lat: anchor.lat, lng: anchor.lng }) >
                      0.35
                  )
                  .map((anchor) => (
                    <NeighborhoodLocationPin
                      key={anchor.locationName}
                      anchor={anchor}
                      isActive={area.trim().toLowerCase() === anchor.area.toLowerCase()}
                      onPick={handleAnchorPick}
                    />
                  ))}

                {/* Real Worker Pins with Anchored InfoWindows */}
                {mapPins.map((pin) => (
                  <WorkerPinWithInfoWindow
                    key={pin.worker.uid}
                    pin={pin}
                    isChosen={preferredWorkerId === pin.worker.uid}
                    isFocused={selectedPin?.worker.uid === pin.worker.uid}
                    onSelect={onSelectPinWorker}
                  />
                ))}

                {/* Animated Simulated GPS Worker Marker & Dynamic Polyline */}
                {isTrackingActive && trackingProgress && (
                  <>
                    <TrackingPolylineLayer
                      remainingPath={trackingProgress.remainingWaypoints}
                      fullRoutePath={simulatedWaypoints}
                    />
                    <AdvancedMarker
                      position={trackingProgress.coords}
                      anchorPoint={AdvancedMarkerAnchorPoint.BOTTOM}
                      title={`En Route: ${trackedWorkerName}`}
                      zIndex={980}
                    >
                      <div className="px-2.5 py-1 rounded-lg bg-teal-700 text-white border-2 border-white text-[11px] font-bold shadow-lg whitespace-nowrap flex items-center gap-1.5">
                        <Navigation className="w-3 h-3 text-amber-300 shrink-0" />
                        <span>{trackedWorkerName.split(' ')[0]}</span>
                        <span className="font-mono-tabular text-teal-100">
                          {trackingProgress.hasArrived
                            ? '· Arrived'
                            : `· ~${trackingProgress.etaMinutes}m`}
                        </span>
                      </div>
                    </AdvancedMarker>
                  </>
                )}
              </GoogleMap>
            </APIProvider>
          ) : (
            /* Coordinate-Backed Neighborhood Fallback Map */
            <div className="relative w-full h-full overflow-hidden">
              <img
                src={nearbyAreaMapWebp}
                alt={`Neighborhood map around ${customerCoords.locationName}`}
                loading="lazy"
                decoding="async"
                width={960}
                height={536}
                className="w-full h-full object-cover opacity-90"
              />
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border border-teal-600/35 bg-teal-500/10 pointer-events-none"
              />

              {/* Animated Simulated GPS Route Line in Fallback View */}
              {isTrackingActive && trackingProgress && (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full pointer-events-none z-10"
                >
                  <line
                    x1={fallbackWorkerStartPercent.x}
                    y1={fallbackWorkerStartPercent.y}
                    x2={50}
                    y2={50}
                    stroke="#0F766E"
                    strokeOpacity="0.28"
                    strokeWidth="0.9"
                    strokeDasharray="2 1.5"
                  />
                  <line
                    x1={fallbackAnimatedWorkerX}
                    y1={fallbackAnimatedWorkerY}
                    x2={50}
                    y2={50}
                    stroke="#0F766E"
                    strokeOpacity="0.92"
                    strokeWidth="1.2"
                  />
                </svg>
              )}

              {/* Customer Location Name Center Pin */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none z-10">
                <div className="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[11px] font-semibold shadow-sm whitespace-nowrap">
                  {trackedJobCoords.locationName}
                </div>
                <div className="w-3 h-3 rounded-full bg-teal-700 border-2 border-white mt-1 shadow-sm" />
              </div>

              {mapPins.map((pin) => {
                  const isFocused = selectedPin?.worker.uid === pin.worker.uid;
                  const isChosen = preferredWorkerId === pin.worker.uid;
                  return (
                    <button
                      key={pin.worker.uid}
                      type="button"
                      onClick={() => onSelectPinWorker(pin.worker.uid)}
                      style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
                      title={`${pin.worker.displayName} · ${pin.locationName}`}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg border text-[11px] font-bold shadow-sm transition-transform whitespace-nowrap flex items-center gap-1 ${
                        isChosen
                          ? 'bg-teal-700 text-white border-teal-800 scale-105 z-20'
                          : isFocused
                            ? 'bg-amber-600 text-white border-amber-700 scale-105 z-20'
                            : 'bg-white text-slate-900 border-slate-300 hover:border-teal-700 z-10'
                      }`}
                    >
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span>{pin.worker.displayName.split(' ')[0]}</span>
                      {isWorkerVerifiedBadge(pin.worker) && (
                        <BadgeCheck
                          className={`w-3 h-3 shrink-0 ${
                            isChosen || isFocused ? 'text-emerald-200' : 'text-emerald-700'
                          }`}
                        />
                      )}
                      <span className="font-normal opacity-80">({pin.worker.area})</span>
                    </button>
                  );
                })}

              {/* Moving Tracked Worker Marker in Fallback View */}
              {isTrackingActive && trackingProgress && (
                <div
                  data-testid="simulated-worker-fallback-marker"
                  style={{
                    left: `${fallbackAnimatedWorkerX}%`,
                    top: `${fallbackAnimatedWorkerY}%`,
                    transition: 'left 0.8s linear, top 0.8s linear',
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none"
                >
                  <div className="px-2.5 py-1 rounded-lg bg-teal-700 text-white border-2 border-white text-[11px] font-bold shadow-lg whitespace-nowrap flex items-center gap-1.5">
                    <Navigation className="w-3 h-3 text-amber-300 shrink-0" />
                    <span>{trackedWorkerName.split(' ')[0]}</span>
                    <span className="font-mono-tabular text-teal-100">
                      {trackingProgress.hasArrived
                        ? '· Arrived'
                        : `· ~${trackingProgress.etaMinutes}m`}
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Clean Location Name & Coordinates Footer Strip (unobstructed map watermark) */}
        <div className="px-3.5 py-2 bg-[#FAFAF9] border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-700">
          <span className="font-medium">
            Area: <strong className="text-slate-900">{customerCoords.locationName}</strong>
          </span>
          <span className="font-mono-tabular text-slate-500">
            {customerCoords.lat.toFixed(4)}, {customerCoords.lng.toFixed(4)}
          </span>
        </div>

        {/* Selected Pin Action Footer */}
        {selectedPin && (
          <div className="p-3.5 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs font-bold text-slate-900">
                  {selectedPin.worker.displayName}
                  {selectedPin.worker.workerTitle ? ` · ${selectedPin.worker.workerTitle}` : ''}
                </p>
                <VerifiedWorkerBadge worker={selectedPin.worker} size="xs" />
                <span
                  className={`text-[11px] font-semibold ${
                    selectedPin.worker.isAvailable ? 'text-teal-700' : 'text-slate-500'
                  }`}
                >
                  · {selectedPin.worker.isAvailable ? 'Available Now' : 'Busy'}
                </span>
                {(() => {
                  const stats = computeWorkerStats(selectedPin.worker.uid, reviews);
                  return (
                    <StarRating
                      rating={stats.averageRating}
                      reviewCount={stats.reviewCount}
                      size="xs"
                      emptyLabel="New worker"
                      onClick={() => onViewProfile(selectedPin.worker)}
                    />
                  );
                })()}
              </div>
              <p className="text-[11px] text-slate-600">
                {selectedPin.locationName} · {selectedPin.distanceKm} km (~{selectedPin.etaMinutes}{' '}
                min) · Base{' '}
                <span className="font-mono-tabular font-semibold text-slate-800">
                  {formatCurrencyRs(selectedPin.worker.baseRate)}
                </span>{' '}
                · {SERVICE_BY_ID[selectedPin.worker.primaryTrade]?.nameEn}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {!activeTrackedJob && (
                <button
                  type="button"
                  onClick={() =>
                    setPreviewPinWorkerId((prev) =>
                      prev === selectedPin.worker.uid ? null : selectedPin.worker.uid
                    )
                  }
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap ${
                    previewPinWorkerId === selectedPin.worker.uid
                      ? 'bg-teal-700 text-white border-teal-700'
                      : 'text-teal-800 bg-[#FAFAF9] border-teal-300 hover:bg-teal-50'
                  }`}
                >
                  <Navigation className="w-3 h-3" />
                  {previewPinWorkerId === selectedPin.worker.uid ? 'Stop Route' : 'Track Route'}
                </button>
              )}
              <button
                type="button"
                onClick={() => onViewProfile(selectedPin.worker)}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 bg-[#FAFAF9] border border-slate-300 hover:border-teal-700 whitespace-nowrap"
              >
                Reviews
              </button>
              {onMessageWorker && (
                <button
                  type="button"
                  onClick={() => onMessageWorker(selectedPin.worker)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 hover:bg-teal-100 whitespace-nowrap"
                >
                  <MessageSquare className="w-3 h-3" />
                  Message
                </button>
              )}
              <button
                type="button"
                onClick={() => onRequestWorker(selectedPin.worker)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap bg-teal-700 text-white hover:bg-teal-800"
              >
                {preferredWorkerId === selectedPin.worker.uid ? 'Selected Worker' : 'Request Worker'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
