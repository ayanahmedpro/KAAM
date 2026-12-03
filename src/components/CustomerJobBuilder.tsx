import {
  AlertCircle,
  Bookmark,
  Camera,
  Check,
  Gift,
  Lock,
  LogIn,
  MapPin,
  Navigation,
  Plus,
  ShieldCheck,
  Trash2,
  Upload,
  UserPlus,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState, type ChangeEvent, type DragEvent, type FormEvent } from 'react';
import {
  OTHER_PRESET_SERVICES,
  POPULAR_CITIES,
  SERVICE_BY_ID,
  SERVICE_CATALOG,
} from '../data/services';
import { useAuth } from '../context/AuthContext';
import { createServiceJob } from '../services/firestoreService';
import type {
  JobRecurrence,
  JobTimeWindow,
  JobUrgency,
  SavedPlace,
  ServiceTradeId,
  WorkerProfile,
} from '../types/kaam';
import { compressTaskPhotoFile, formatDataUrlSizeKb } from '../utils/imageUpload';
import {
  adjustOfferPrice,
  buildStructuredJobTitle,
  buildTaskSubmissionConfirmation,
  computeFairPriceHint,
  formatCurrencyRs,
  getAreasForCity,
  JOB_RECURRENCE_LABELS,
  JOB_TIME_WINDOW_LABELS,
  MAX_SAVED_PLACES,
  parseJobDraftFromStorage,
  serializeJobDraftForStorage,
  upsertSavedPlace,
  validateJobDraft,
  validateSavedPlaceInput,
  type PendingJobDraft,
  type TaskSubmissionConfirmation,
} from '../utils/kaamLogic';
import { PhotoGalleryStrip } from './PhotoGalleryStrip';
import { SuccessCheckmarkAnimation } from './SuccessCheckmarkAnimation';
import { TradeIcon } from './TradeIcon';
import { VoiceRecorderControl } from './VoiceRecorderControl';

const DRAFT_STORAGE_KEY = 'kaam_pending_job_draft_v1';

interface CustomerJobBuilderProps {
  selectedService: ServiceTradeId;
  onSelectService: (service: ServiceTradeId) => void;
  city: string;
  onCityChange: (city: string) => void;
  area: string;
  onAreaChange: (area: string) => void;
  preferredWorker: WorkerProfile | null;
  onClearPreferredWorker: () => void;
  prefillDraft?: PendingJobDraft | null;
  prefillTick?: number;
  onRequireLogin: () => void;
  onRequireSignup: () => void;
  onJobCreated: (jobId: string) => void;
}

export function CustomerJobBuilder({
  selectedService,
  onSelectService,
  city,
  onCityChange,
  area,
  onAreaChange,
  preferredWorker,
  onClearPreferredWorker,
  prefillDraft = null,
  prefillTick = 0,
  onRequireLogin,
  onRequireSignup,
  onJobCreated,
}: CustomerJobBuilderProps) {
  const { user, userAccount, saveSavedPlaces } = useAuth();
  const serviceDef = SERVICE_BY_ID[selectedService] || SERVICE_CATALOG[0];
  const cityNeighborhoods = getAreasForCity(city || 'Lahore');
  const savedPlaces = userAccount?.savedPlaces || [];

  const [customServiceName, setCustomServiceName] = useState('');
  const [scopeItems, setScopeItems] = useState<string[]>([serviceDef.quickTasks[0]]);
  const [customTask, setCustomTask] = useState('');
  const [description, setDescription] = useState('');
  const [urgency, setUrgency] = useState<JobUrgency>('now');
  const [scheduledFor, setScheduledFor] = useState('');
  const [timeWindow, setTimeWindow] = useState<JobTimeWindow>('morning');
  const [recurrence, setRecurrence] = useState<JobRecurrence>('once');
  const [issuePhotoDataUrls, setIssuePhotoDataUrls] = useState<string[]>([]);
  const [photoDragActive, setPhotoDragActive] = useState(false);
  const [photoUploadError, setPhotoUploadError] = useState('');
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [voiceNoteDataUrl, setVoiceNoteDataUrl] = useState('');
  const [voiceNoteDurationSec, setVoiceNoteDurationSec] = useState(0);
  const [offeredPrice, setOfferedPrice] = useState<number>(serviceDef.suggestedStartPrice);
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [contactNotes, setContactNotes] = useState('');
  const [siteAccessConfirmed, setSiteAccessConfirmed] = useState(false);
  const [equipmentReadyConfirmed, setEquipmentReadyConfirmed] = useState(false);
  const [readinessNote, setReadinessNote] = useState('');
  const [geoMessage, setGeoMessage] = useState('');
  const [detectedCoords, setDetectedCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [selectedPlaceId, setSelectedPlaceId] = useState('');
  const [showSavePlaceForm, setShowSavePlaceForm] = useState(false);
  const [savePlaceLabel, setSavePlaceLabel] = useState('');
  const [savePlaceError, setSavePlaceError] = useState('');
  const [savingPlace, setSavingPlace] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [lastSubmission, setLastSubmission] = useState<TaskSubmissionConfirmation | null>(null);
  const [showPostedCheck, setShowPostedCheck] = useState(false);
  const lastAutoPhoneRef = useRef('');
  const lastAutoAddressRef = useRef('');
  const lastAutoAreaRef = useRef('');

  const activePreset =
    selectedService === 'other'
      ? OTHER_PRESET_SERVICES.find(
          (p) => p.name.toLowerCase() === customServiceName.trim().toLowerCase()
        )
      : undefined;

  const quickTaskSuggestions = activePreset ? activePreset.quickTasks : serviceDef.quickTasks;

  // Restore saved draft from sessionStorage once on mount
  useEffect(() => {
    try {
      const saved = parseJobDraftFromStorage(sessionStorage.getItem(DRAFT_STORAGE_KEY));
      if (saved) {
        if (saved.serviceType && SERVICE_BY_ID[saved.serviceType]) {
          onSelectService(saved.serviceType);
        }
        if (typeof saved.customServiceName === 'string') {
          setCustomServiceName(saved.customServiceName);
        }
        if (Array.isArray(saved.scopeItems) && saved.scopeItems.length > 0) {
          setScopeItems(saved.scopeItems);
        }
        if (typeof saved.description === 'string') setDescription(saved.description);
        if (typeof saved.city === 'string' && saved.city) onCityChange(saved.city);
        if (typeof saved.area === 'string' && saved.area) onAreaChange(saved.area);
        if (saved.urgency) setUrgency(saved.urgency);
        if (typeof saved.scheduledFor === 'string') setScheduledFor(saved.scheduledFor);
        if (saved.timeWindow) setTimeWindow(saved.timeWindow);
        if (saved.recurrence) setRecurrence(saved.recurrence);
        if (typeof saved.offeredPrice === 'number') setOfferedPrice(saved.offeredPrice);
        if (typeof saved.address === 'string') setAddress(saved.address);
        if (typeof saved.phone === 'string') setPhone(saved.phone);
        if (typeof saved.contactNotes === 'string') setContactNotes(saved.contactNotes);
        if (typeof saved.siteAccessConfirmed === 'boolean') {
          setSiteAccessConfirmed(saved.siteAccessConfirmed);
        }
        if (typeof saved.equipmentReadyConfirmed === 'boolean') {
          setEquipmentReadyConfirmed(saved.equipmentReadyConfirmed);
        }
        if (typeof saved.readinessNote === 'string') {
          setReadinessNote(saved.readinessNote);
        }
        if (Array.isArray(saved.issuePhotoDataUrls) && saved.issuePhotoDataUrls.length > 0) {
          setIssuePhotoDataUrls(saved.issuePhotoDataUrls);
        }
      }
    } catch {
      // ignore invalid draft JSON
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Apply external prefill (e.g. clicking a Live Sample Service Request)
  useEffect(() => {
    if (!prefillTick || !prefillDraft) return;
    if (prefillDraft.serviceType && SERVICE_BY_ID[prefillDraft.serviceType]) {
      onSelectService(prefillDraft.serviceType);
    }
    if (typeof prefillDraft.customServiceName === 'string') {
      setCustomServiceName(prefillDraft.customServiceName);
    }
    if (Array.isArray(prefillDraft.scopeItems) && prefillDraft.scopeItems.length > 0) {
      setScopeItems(prefillDraft.scopeItems);
    }
    if (typeof prefillDraft.description === 'string') {
      setDescription(prefillDraft.description);
    }
    if (typeof prefillDraft.city === 'string' && prefillDraft.city) {
      onCityChange(prefillDraft.city);
    }
    if (typeof prefillDraft.area === 'string' && prefillDraft.area) {
      onAreaChange(prefillDraft.area);
    }
    if (prefillDraft.urgency) {
      setUrgency(prefillDraft.urgency);
    }
    if (typeof prefillDraft.offeredPrice === 'number') {
      setOfferedPrice(prefillDraft.offeredPrice);
    }
    if (typeof prefillDraft.siteAccessConfirmed === 'boolean') {
      setSiteAccessConfirmed(prefillDraft.siteAccessConfirmed);
    }
    if (typeof prefillDraft.equipmentReadyConfirmed === 'boolean') {
      setEquipmentReadyConfirmed(prefillDraft.equipmentReadyConfirmed);
    }
    if (typeof prefillDraft.readinessNote === 'string') {
      setReadinessNote(prefillDraft.readinessNote);
    }
    setErrors({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefillTick]);

  useEffect(() => {
    if (!userAccount) return;
    if (userAccount.phone && userAccount.phone !== lastAutoPhoneRef.current) {
      lastAutoPhoneRef.current = userAccount.phone;
      setPhone((prev) => prev || userAccount.phone || '');
    }
    if (userAccount.address && userAccount.address !== lastAutoAddressRef.current) {
      lastAutoAddressRef.current = userAccount.address;
      setAddress((prev) => prev || userAccount.address || '');
    }
    if (userAccount.defaultArea && userAccount.defaultArea !== lastAutoAreaRef.current) {
      lastAutoAreaRef.current = userAccount.defaultArea;
      if (!area) {
        onAreaChange(userAccount.defaultArea);
      }
    }
  }, [userAccount, area, onAreaChange]);

  useEffect(() => {
    if (!showPostedCheck) return;
    const timer = window.setTimeout(() => setShowPostedCheck(false), 3200);
    return () => window.clearTimeout(timer);
  }, [showPostedCheck]);

  const handleServicePick = (tradeId: ServiceTradeId) => {
    onSelectService(tradeId);
    const nextService = SERVICE_BY_ID[tradeId] || SERVICE_CATALOG[0];
    if (tradeId !== 'other') {
      setCustomServiceName('');
    }
    setScopeItems([nextService.quickTasks[0]]);
    setOfferedPrice(nextService.suggestedStartPrice);
    setErrors({});
  };

  const handleOtherPresetPick = (presetName: string) => {
    const preset = OTHER_PRESET_SERVICES.find((p) => p.name === presetName);
    setCustomServiceName(presetName);
    if (preset) {
      setScopeItems([preset.quickTasks[0]]);
      setOfferedPrice(preset.suggestedStartPrice);
    }
    setErrors((prev) => {
      const next = { ...prev };
      delete next.customServiceName;
      return next;
    });
  };

  const toggleQuickTask = (task: string) => {
    setScopeItems((prev) => {
      if (prev.includes(task)) {
        return prev.filter((item) => item !== task);
      }
      if (prev.length >= 10) return prev;
      return [...prev, task];
    });
  };

  const handleAddCustomTask = () => {
    const clean = customTask.trim();
    if (!clean) return;
    if (scopeItems.length >= 10) return;
    if (!scopeItems.includes(clean)) {
      setScopeItems((prev) => [...prev, clean]);
    }
    setCustomTask('');
  };

  const handleApplySavedPlace = (place: SavedPlace) => {
    onCityChange(place.city);
    onAreaChange(place.area);
    if (place.address) {
      setAddress(place.address);
    }
    if (typeof place.lat === 'number' && typeof place.lng === 'number') {
      setDetectedCoords({ lat: place.lat, lng: place.lng });
    }
    setSelectedPlaceId(place.id);
    setGeoMessage(`Loaded saved place "${place.label}" (${place.area}, ${place.city}).`);
  };

  const handleSaveCurrentPlace = async () => {
    setSavePlaceError('');
    if (!user?.emailVerified) {
      setSavePlaceError('Please verify your email before saving favorite places.');
      return;
    }
    if (savedPlaces.length >= MAX_SAVED_PLACES) {
      setSavePlaceError(`You can save up to ${MAX_SAVED_PLACES} places on your account.`);
      return;
    }
    const check = validateSavedPlaceInput({
      label: savePlaceLabel,
      city,
      area,
      address,
    });
    if (!check.valid || !check.sanitized) {
      setSavePlaceError(check.error || 'Enter a place label, city, and neighborhood.');
      return;
    }
    setSavingPlace(true);
    try {
      const next = upsertSavedPlace(savedPlaces, {
        id: `pl_${Date.now().toString(36)}`,
        ...check.sanitized,
        ...(detectedCoords ? { lat: detectedCoords.lat, lng: detectedCoords.lng } : {}),
      });
      await saveSavedPlaces(next);
      setSavePlaceLabel('');
      setShowSavePlaceForm(false);
      setGeoMessage(`Saved "${check.sanitized.label}" to your quick-pick places.`);
    } catch (err) {
      setSavePlaceError(err instanceof Error ? err.message : 'Unable to save this place.');
    } finally {
      setSavingPlace(false);
    }
  };

  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      setGeoMessage('Browser location is not supported on this device. Please type your area.');
      return;
    }
    setGeoMessage('Checking location coordinates...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const rawLat = Number(pos.coords.latitude.toFixed(5));
        const rawLng = Number(pos.coords.longitude.toFixed(5));
        setDetectedCoords({ lat: rawLat, lng: rawLng });
        if (!area.trim()) {
          onAreaChange(`GPS Area (${rawLat.toFixed(3)}, ${rawLng.toFixed(3)})`);
        }
        setGeoMessage(
          `GPS coordinates attached (${rawLat.toFixed(4)}, ${rawLng.toFixed(4)}). Confirm your neighborhood name above.`
        );
      },
      () => {
        setGeoMessage('Location permission declined. Please enter your city and area manually.');
      },
      { timeout: 8000 }
    );
  };

  const processIssuePhotoFiles = async (files: File[]) => {
    if (files.length === 0) return;

    setPhotoUploadError('');
    setUploadingPhoto(true);
    try {
      const remainingSlots = Math.max(0, 2 - issuePhotoDataUrls.length);
      const nextPhotos: string[] = [];
      for (const file of files.slice(0, remainingSlots)) {
        const compressed = await compressTaskPhotoFile(file);
        nextPhotos.push(compressed);
      }
      if (nextPhotos.length > 0) {
        setIssuePhotoDataUrls((prev) => [...prev, ...nextPhotos].slice(0, 2));
      }
    } catch (err) {
      setPhotoUploadError(err instanceof Error ? err.message : 'Unable to attach issue photo.');
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleIssuePhotoChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    await processIssuePhotoFiles(files);
  };

  const handlePhotoDrop = async (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setPhotoDragActive(false);
    if (issuePhotoDataUrls.length >= 2 || uploadingPhoto) return;
    const files = Array.from(e.dataTransfer.files || []).filter((f) =>
      f.type.startsWith('image/')
    );
    await processIssuePhotoFiles(files);
  };

  const persistSelectionDraft = () => {
    const draftPayload: PendingJobDraft = {
      serviceType: selectedService,
      customServiceName,
      scopeItems,
      description,
      city,
      area,
      urgency,
      scheduledFor,
      timeWindow,
      recurrence,
      offeredPrice,
      address,
      phone,
      contactNotes,
      siteAccessConfirmed,
      equipmentReadyConfirmed,
      readinessNote,
      issuePhotoDataUrls,
    };
    try {
      sessionStorage.setItem(DRAFT_STORAGE_KEY, serializeJobDraftForStorage(draftPayload));
    } catch {
      try {
        sessionStorage.setItem(
          DRAFT_STORAGE_KEY,
          serializeJobDraftForStorage({ ...draftPayload, issuePhotoDataUrls: [] })
        );
      } catch {
        // ignore storage quota errors
      }
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    if (!user) {
      persistSelectionDraft();
      onRequireLogin();
      return;
    }

    const validation = validateJobDraft({
      serviceType: selectedService,
      customServiceName,
      scopeItems,
      description,
      city,
      area,
      offeredPrice,
      address,
      phone,
      siteAccessConfirmed,
      equipmentReadyConfirmed,
      readinessNote,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});

    if (!user.emailVerified) {
      setSubmitError(
        'Please verify your email address (or sign in with Google) before posting a work request.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const title = buildStructuredJobTitle(selectedService, scopeItems, customServiceName);
      const jobId = await createServiceJob({
        customerId: user.uid,
        customerName: userAccount?.displayName || user.displayName || 'Customer',
        serviceType: selectedService,
        customServiceName,
        title,
        scopeItems,
        description,
        city,
        area,
        lat: detectedCoords?.lat,
        lng: detectedCoords?.lng,
        locationName: area.trim() ? `${area.trim()}, ${city.trim()}` : city.trim(),
        urgency,
        scheduledFor: urgency === 'scheduled' ? scheduledFor : '',
        timeWindow,
        recurrence,
        issuePhotoDataUrls,
        voiceNoteDataUrl,
        voiceNoteDurationSec,
        offeredPrice,
        preferredWorkerId: preferredWorker?.uid || '',
        address,
        phone,
        contactNotes,
        siteAccessConfirmed,
        equipmentReadyConfirmed,
        readinessNote,
      });
      try {
        sessionStorage.removeItem(DRAFT_STORAGE_KEY);
      } catch {
        // ignore
      }
      const confirmation = buildTaskSubmissionConfirmation({
        jobId,
        title,
        city,
        area,
        offeredPrice,
        targetWorkerName: preferredWorker?.displayName,
      });
      setDescription('');
      setContactNotes('');
      setIssuePhotoDataUrls([]);
      setVoiceNoteDataUrl('');
      setVoiceNoteDurationSec(0);
      setSiteAccessConfirmed(false);
      setEquipmentReadyConfirmed(false);
      setReadinessNote('');
      setLastSubmission(confirmation);
      setShowPostedCheck(true);
      onClearPreferredWorker();
      onJobCreated(jobId);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Could not publish your request. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const activeServiceLabel =
    selectedService === 'other'
      ? customServiceName.trim() || 'Other Service'
      : serviceDef.nameEn;
  const fairPriceHint = computeFairPriceHint(
    selectedService,
    scopeItems.length,
    offeredPrice,
    customServiceName
  );

  const shortLabel: Record<ServiceTradeId, string> = {
    plumber: 'Plumber',
    carpenter: 'Carpenter',
    cleaner: 'Cleaning',
    ironer: 'Ironman',
    electrician: 'Electrician',
    painter: 'Painter',
    ac_repair: 'AC Repair',
    handyman: 'Handyman',
    other: 'Other',
  };

  return (
    <form
      id="task-creation-form"
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-7 scroll-mt-24"
    >
      <div className="space-y-1.5 border-b border-slate-200 pb-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
          <h2 className="text-xl font-bold text-slate-900">Post a Service Request</h2>
          <span className="font-urdu text-lg font-bold text-teal-700 whitespace-nowrap shrink-0">
            کام پوسٹ کریں
          </span>
        </div>
        <p className="text-sm text-slate-600">
          {user
            ? 'Select your trade, tick required tasks, attach photos, and set your Rupee budget.'
            : 'Build your task request, attach repair photos, and review fair pricing before signing in to publish.'}
        </p>
      </div>

      {/* Step 1: 6 Core Services + Other Option */}
      <div className="space-y-3">
        <span className="block text-sm font-semibold text-slate-800">Selected Service Category</span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {SERVICE_CATALOG.map((service) => {
            const active = selectedService === service.id;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => handleServicePick(service.id)}
                className={`p-2.5 sm:p-3 rounded-xl border text-left transition-colors flex flex-col gap-1.5 ${
                  active
                    ? 'border-teal-700 bg-teal-50 text-teal-950'
                    : 'border-slate-200 bg-[#FAFAF9] text-slate-700 hover:bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <TradeIcon
                    trade={service.id}
                    className={`w-4 h-4 shrink-0 ${active ? 'text-teal-700' : 'text-slate-500'}`}
                  />
                  <span className="font-urdu text-xs font-semibold text-slate-600 whitespace-nowrap">
                    {service.nameUr}
                  </span>
                </div>
                <span className="text-xs font-bold whitespace-nowrap">{shortLabel[service.id]}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
          {/* Expanded Other Services Panel */}
          {selectedService === 'other' && (
            <div className="p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-800">
                  More Services — pick one or write your own below
                </span>
                <span className="font-urdu text-xs font-semibold text-teal-700">مزید خدمات</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {OTHER_PRESET_SERVICES.map((preset) => {
                  const isPicked =
                    customServiceName.trim().toLowerCase() === preset.name.toLowerCase();
                  return (
                    <button
                      key={preset.name}
                      type="button"
                      onClick={() => handleOtherPresetPick(preset.name)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                        isPicked
                          ? 'bg-teal-700 text-white border-teal-700'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-teal-600'
                      }`}
                    >
                      {preset.name}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="custom-service-name"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Your Service Name (write any service if not listed above)
                </label>
                <input
                  id="custom-service-name"
                  type="text"
                  maxLength={80}
                  aria-invalid={Boolean(errors.customServiceName)}
                  aria-describedby={errors.customServiceName ? 'err-custom-service' : undefined}
                  value={customServiceName}
                  onChange={(e) => setCustomServiceName(e.target.value)}
                  placeholder="e.g. RO Water Filter Technician, Sofa Upholstery, Locksmith..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                />
                {errors.customServiceName && (
                  <p id="err-custom-service" role="alert" className="text-xs text-rose-700">
                    {errors.customServiceName}
                  </p>
                )}
              </div>
            </div>
          )}

          {preferredWorker && (
            <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-between gap-3 text-sm">
              <div>
                <span className="font-semibold text-teal-900">
                  Requesting offer from {preferredWorker.displayName}
                </span>
                <span className="text-teal-700 ml-2">
                  · {preferredWorker.area}, {preferredWorker.city}
                </span>
              </div>
              <button
                type="button"
                onClick={onClearPreferredWorker}
                aria-label="Clear selected worker"
                className="p-1 text-teal-800 hover:text-teal-950 rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Step 2: Structured Work Scope Builder */}
          <div className="space-y-3">
            <div className="space-y-1">
              <span className="block text-sm font-bold text-slate-900">Task Checklist</span>
              <p className="text-xs text-slate-500">
                Select required work items ({scopeItems.length}/10 selected) to help workers quote accurately
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {quickTaskSuggestions.map((task) => {
                const selected = scopeItems.includes(task);
                return (
                  <button
                    key={task}
                    type="button"
                    onClick={() => toggleQuickTask(task)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium transition-colors ${
                      selected
                        ? 'border-teal-700 bg-teal-700 text-white'
                        : 'border-slate-200 bg-[#FAFAF9] text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {selected && <Check className="w-3.5 h-3.5 shrink-0" />}
                    <span>{task}</span>
                  </button>
                );
              })}
            </div>

            {scopeItems.filter((tItem) => !quickTaskSuggestions.includes(tItem)).length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {scopeItems
                  .filter((tItem) => !quickTaskSuggestions.includes(tItem))
                  .map((custom) => (
                    <button
                      key={custom}
                      type="button"
                      onClick={() => toggleQuickTask(custom)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-teal-700 bg-teal-50 text-teal-900 text-xs font-medium"
                    >
                      <span>{custom}</span>
                      <X className="w-3 h-3" />
                    </button>
                  ))}
              </div>
            )}

            <div className="flex gap-2">
              <input
                type="text"
                aria-label="Add custom work task"
                value={customTask}
                onChange={(e) => setCustomTask(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCustomTask();
                  }
                }}
                placeholder={`Add another ${activeServiceLabel.toLowerCase()} task...`}
                className="flex-1 px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
              />
              <button
                type="button"
                onClick={handleAddCustomTask}
                className="px-3.5 py-2 rounded-xl border border-slate-300 bg-[#FAFAF9] hover:bg-slate-100 text-slate-800 text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Task
              </button>
            </div>
            {errors.scopeItems && <p className="text-xs text-rose-600">{errors.scopeItems}</p>}

            <div className="space-y-1.5">
              <label htmlFor="job-desc" className="block text-sm font-medium text-slate-700">
                Extra work notes (optional)
              </label>
              <textarea
                id="job-desc"
                rows={2}
                maxLength={600}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Mention floor number, tools needed, or specific item details..."
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
              />
            </div>

            {/* Issue Photos (Before Work) + Voice Note */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  if (issuePhotoDataUrls.length < 2 && !uploadingPhoto) {
                    setPhotoDragActive(true);
                  }
                }}
                onDragLeave={() => setPhotoDragActive(false)}
                onDrop={handlePhotoDrop}
                className={`rounded-xl border p-4 space-y-2.5 transition-colors ${
                  photoDragActive
                    ? 'border-teal-700 bg-teal-50/70'
                    : 'border-slate-200 bg-[#FAFAF9]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap">
                    <Camera className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                    Issue Photos ({issuePhotoDataUrls.length}/2)
                  </span>
                  {issuePhotoDataUrls.length < 2 && (
                    <label
                      htmlFor="job-issue-photos"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Upload className="w-3.5 h-3.5 text-teal-700" />
                      {uploadingPhoto ? 'Optimizing...' : 'Add Photo'}
                      <input
                        id="job-issue-photos"
                        data-testid="task-issue-photo-input"
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        multiple
                        disabled={uploadingPhoto}
                        onChange={handleIssuePhotoChange}
                        className="sr-only"
                      />
                    </label>
                  )}
                </div>
                {issuePhotoDataUrls.length > 0 ? (
                  <div className="space-y-2">
                    <PhotoGalleryStrip photos={issuePhotoDataUrls} label="Attached Issue Photos" />
                    <div className="flex flex-wrap gap-2">
                      {issuePhotoDataUrls.map((url, idx) => (
                        <button
                          key={`remove-issue-photo-${idx}`}
                          type="button"
                          onClick={() =>
                            setIssuePhotoDataUrls((prev) => prev.filter((__, i) => i !== idx))
                          }
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-rose-700 hover:bg-rose-50"
                        >
                          <Trash2 className="w-3 h-3" />
                          Remove Photo {idx + 1} ({formatDataUrlSizeKb(url)})
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <label
                    htmlFor="job-issue-photos"
                    className="block rounded-lg border border-dashed border-slate-300 bg-white/80 hover:border-teal-600 p-3 text-center cursor-pointer transition-colors"
                  >
                    <p className="text-xs font-semibold text-slate-700">
                      Attach a photo of the repair issue (leak, switchboard, cabinet, AC)
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Click or drag JPG / PNG / WebP here · compressed automatically for workers
                    </p>
                  </label>
                )}
                {photoUploadError && (
                  <p role="alert" className="text-xs text-rose-700">
                    {photoUploadError}
                  </p>
                )}
              </div>

              <VoiceRecorderControl
                value={voiceNoteDataUrl}
                durationSec={voiceNoteDurationSec}
                onChange={(url, sec) => {
                  setVoiceNoteDataUrl(url);
                  setVoiceNoteDurationSec(sec);
                }}
              />
            </div>
          </div>

          {/* Step 3: Area & Timing */}
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="block text-sm font-bold text-slate-900">Service Location &amp; Timing</span>
              <p className="text-xs text-slate-500">Choose your city, neighborhood, and arrival window</p>
            </div>
              <div className="flex flex-wrap items-center gap-3">
                {user?.emailVerified && savedPlaces.length < MAX_SAVED_PLACES && (
                  <button
                    type="button"
                    onClick={() => {
                      setSavePlaceError('');
                      setShowSavePlaceForm((v) => !v);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-teal-800"
                  >
                    <Bookmark className="w-3.5 h-3.5 text-teal-700" />
                    {showSavePlaceForm ? 'Cancel Save' : 'Save Current Place'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleDetectLocation}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-800"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  Detect Area
                </button>
              </div>
            </div>

            {savedPlaces.length > 0 && (
              <div data-testid="saved-places-bar" className="space-y-1.5">
                <span className="block text-[11px] font-medium text-slate-500">
                  Saved Places (1-tap autofill):
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {savedPlaces.map((place) => {
                    const active = selectedPlaceId === place.id;
                    return (
                      <button
                        key={place.id}
                        type="button"
                        onClick={() => handleApplySavedPlace(place)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors ${
                          active
                            ? 'bg-teal-700 text-white border-teal-700'
                            : 'bg-[#FAFAF9] text-slate-700 border-slate-200 hover:border-teal-700'
                        }`}
                      >
                        <Bookmark className="w-3 h-3 shrink-0" />
                        <span>{place.label}</span>
                        <span className={active ? 'text-teal-100' : 'text-slate-500'}>
                          · {place.area}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {showSavePlaceForm && (
              <div
                data-testid="inline-save-place-box"
                className="p-3 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-2"
              >
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    maxLength={40}
                    aria-label="Saved place label"
                    value={savePlaceLabel}
                    onChange={(e) => setSavePlaceLabel(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        void handleSaveCurrentPlace();
                      }
                    }}
                    placeholder="Place label (e.g. Home, Office, Parents House)"
                    className="flex-1 px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-700"
                  />
                  <button
                    type="button"
                    disabled={savingPlace}
                    onClick={() => void handleSaveCurrentPlace()}
                    className="px-3.5 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap disabled:opacity-60"
                  >
                    {savingPlace ? 'Saving...' : 'Save Place'}
                  </button>
                </div>
                {savePlaceError && (
                  <p role="alert" className="text-xs text-rose-700">
                    {savePlaceError}
                  </p>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="job-city" className="block text-xs font-medium text-slate-600">
                  City
                </label>
                <input
                  id="job-city"
                  list="kaam-cities"
                  aria-invalid={Boolean(errors.city)}
                  aria-describedby={errors.city ? 'err-job-city' : undefined}
                  value={city}
                  onChange={(e) => onCityChange(e.target.value)}
                  placeholder="e.g. Lahore"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                />
                <datalist id="kaam-cities">
                  {POPULAR_CITIES.map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
                {errors.city && (
                  <p id="err-job-city" role="alert" className="text-xs text-rose-700">
                    {errors.city}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="job-area" className="block text-xs font-medium text-slate-600">
                  Neighborhood / Sector / Area
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="job-area"
                    aria-invalid={Boolean(errors.area)}
                    aria-describedby={errors.area ? 'err-job-area' : undefined}
                    value={area}
                    onChange={(e) => onAreaChange(e.target.value)}
                    placeholder="e.g. Gulberg III, DHA Phase 5"
                    className="w-full pl-9 pr-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                  />
                </div>
                {errors.area && (
                  <p id="err-job-area" role="alert" className="text-xs text-rose-700">
                    {errors.area}
                  </p>
                )}
              </div>
            </div>

            {cityNeighborhoods.length > 0 && (
              <div className="space-y-1.5">
                <span className="block text-[11px] font-medium text-slate-500">
                  Quick neighborhood pick in {city}:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {cityNeighborhoods.map((anchor) => {
                    const active = area.trim().toLowerCase() === anchor.area.toLowerCase();
                    return (
                      <button
                        key={anchor.locationName}
                        type="button"
                        onClick={() => {
                          onAreaChange(anchor.area);
                          setDetectedCoords({ lat: anchor.lat, lng: anchor.lng });
                        }}
                        className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors ${
                          active
                            ? 'bg-teal-700 text-white border-teal-700'
                            : 'bg-[#FAFAF9] text-slate-700 border-slate-200 hover:border-teal-700'
                        }`}
                      >
                        {anchor.area}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {geoMessage && <p className="text-xs text-slate-500">{geoMessage}</p>}

            <div className="space-y-2">
              <span className="block text-xs font-medium text-slate-600">
                When do you need the worker?
              </span>
              <div className="inline-flex p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl gap-1">
                {(
                  [
                    { id: 'now', label: 'Right Now' },
                    { id: 'today', label: 'Later Today' },
                    { id: 'scheduled', label: 'Schedule Date' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setUrgency(opt.id)}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                      urgency === opt.id
                        ? 'bg-white text-slate-900 border border-slate-200'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {urgency === 'scheduled' && (
                <input
                  type="text"
                  aria-label="Preferred date and time"
                  value={scheduledFor}
                  onChange={(e) => setScheduledFor(e.target.value)}
                  placeholder="e.g. Tomorrow at 11:00 AM"
                  className="mt-2 w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                />
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="job-time-window" className="block text-xs font-medium text-slate-600">
                  Preferred Arrival Time Slot
                </label>
                <select
                  id="job-time-window"
                  value={timeWindow}
                  onChange={(e) => setTimeWindow(e.target.value as JobTimeWindow)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                >
                  {(Object.keys(JOB_TIME_WINDOW_LABELS) as JobTimeWindow[]).map((key) => (
                    <option key={key} value={key}>
                      {JOB_TIME_WINDOW_LABELS[key]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="job-recurrence" className="block text-xs font-medium text-slate-600">
                  Booking Frequency
                </label>
                <select
                  id="job-recurrence"
                  value={recurrence}
                  onChange={(e) => setRecurrence(e.target.value as JobRecurrence)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                >
                  {(Object.keys(JOB_RECURRENCE_LABELS) as JobRecurrence[]).map((key) => (
                    <option key={key} value={key}>
                      {JOB_RECURRENCE_LABELS[key]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Step 4: InDrive-Style Offered Price */}
          <div className="p-5 rounded-2xl bg-[#FAFAF9] border border-slate-200 space-y-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="job-price" className="text-sm font-bold text-slate-900">
                  Proposed Rupee Budget (PKR)
                </label>
                <span className="text-xs text-slate-500 font-mono-tabular">
                  Typical: {serviceDef.typicalRangeLabel}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Set your starting price; nearby workers can accept or send counter-offers
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setOfferedPrice((p) => adjustOfferPrice(p, -200))}
                className="px-3 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 font-mono-tabular"
              >
                -200
              </button>
              <button
                type="button"
                onClick={() => setOfferedPrice((p) => adjustOfferPrice(p, -100))}
                className="px-3 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 font-mono-tabular"
              >
                -100
              </button>

              <div className="relative flex-1 min-w-[140px]">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-500">
                  Rs.
                </span>
                <input
                  id="job-price"
                  type="number"
                  min={100}
                  max={1000000}
                  step={50}
                  value={offeredPrice}
                  onChange={(e) => setOfferedPrice(Number(e.target.value) || 0)}
                  className="w-full pl-11 pr-3.5 py-2.5 text-lg font-bold font-mono-tabular text-slate-900 bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                />
              </div>

              <button
                type="button"
                onClick={() => setOfferedPrice((p) => adjustOfferPrice(p, 100))}
                className="px-3 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 font-mono-tabular"
              >
                +100
              </button>
              <button
                type="button"
                onClick={() => setOfferedPrice((p) => adjustOfferPrice(p, 500))}
                className="px-3 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 font-mono-tabular"
              >
                +500
              </button>
            </div>

            <div
              data-testid="fair-price-guidance"
              className={`p-3 rounded-xl border text-xs flex flex-wrap items-center justify-between gap-2.5 ${
                fairPriceHint.status === 'low'
                  ? 'bg-amber-50/70 border-amber-200 text-amber-950'
                  : fairPriceHint.status === 'generous'
                    ? 'bg-teal-50/60 border-teal-200 text-teal-950'
                    : 'bg-white border-slate-200 text-slate-700'
              }`}
            >
              <div className="space-y-0.5 min-w-0">
                <p className="font-semibold">
                  {fairPriceHint.headline}{' '}
                  <span className="font-mono-tabular text-slate-500 font-normal">
                    · Fair range {formatCurrencyRs(fairPriceHint.minFairPrice)}–
                    {formatCurrencyRs(fairPriceHint.maxFairPrice)}
                  </span>
                </p>
                <p className="text-[11px] opacity-90">{fairPriceHint.guidance}</p>
              </div>
              {offeredPrice !== fairPriceHint.recommendedPrice && (
                <button
                  type="button"
                  onClick={() => setOfferedPrice(fairPriceHint.recommendedPrice)}
                  className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-700 text-[11px] font-semibold text-teal-800 font-mono-tabular whitespace-nowrap shrink-0"
                >
                  Apply Recommended {formatCurrencyRs(fairPriceHint.recommendedPrice)}
                </button>
              )}
            </div>

            <p className="text-xs text-slate-600">
              Workers in your area will see{' '}
              <span className="font-semibold">{formatCurrencyRs(offeredPrice)}</span> and can accept
              it or send a counter-offer.
            </p>
            {(userAccount?.referralCreditPkr || 0) > 0 && (
              <p className="text-xs font-semibold text-teal-800 inline-flex items-center gap-1.5 bg-white border border-teal-200 rounded-lg px-3 py-1.5">
                <Gift className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                <span>
                  You have {formatCurrencyRs(userAccount?.referralCreditPkr || 0)} in Kaam referral
                  bonus credits recorded on your account.
                </span>
              </p>
            )}
            {errors.offeredPrice && (
              <p role="alert" className="text-xs text-rose-700">
                {errors.offeredPrice}
              </p>
            )}
          </div>

          {/* Step 5: Private Contact Info */}
          <div className="space-y-3 pt-2 border-t border-slate-200">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-700">
                <div className="flex items-center gap-2">
                  <Lock className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                  <span className="text-sm font-bold text-slate-900">Private Contact Info</span>
                </div>
                {!user && (
                  <span className="text-[11px] font-medium text-teal-800">
                    Saved locally until sign-in
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500">
                Kept strictly secure until you accept a worker offer
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="job-address" className="block text-xs font-medium text-slate-600">
                  House / Street / Flat reference
                </label>
                <input
                  id="job-address"
                  aria-invalid={Boolean(errors.address)}
                  aria-describedby={errors.address ? 'err-job-address' : undefined}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. House 18, Street 4, Block C"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                />
                {errors.address && (
                  <p id="err-job-address" role="alert" className="text-xs text-rose-700">
                    {errors.address}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="job-phone" className="block text-xs font-medium text-slate-600">
                  Contact phone number
                </label>
                <input
                  id="job-phone"
                  type="tel"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'err-job-phone' : undefined}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 0300-1234567"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                />
                {errors.phone && (
                  <p id="err-job-phone" role="alert" className="text-xs text-rose-700">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <input
              type="text"
              aria-label="Gate or arrival instructions"
              value={contactNotes}
              onChange={(e) => setContactNotes(e.target.value)}
              placeholder="Optional arrival note (e.g. Ring bell #2, parking near main gate)"
              className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
            />
          </div>

          {/* Step 6: Mandatory Equipment & Site Access Verification */}
          <div
            data-testid="task-readiness-verification-step"
            className="p-5 rounded-2xl bg-teal-50/60 border border-teal-200 space-y-3.5"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0" />
                  <span className="text-sm font-bold text-slate-900">Site Access &amp; Tools</span>
                </div>
                <span className="text-[11px] font-semibold text-teal-800">Required for Bids</span>
              </div>
              <p className="text-xs text-slate-600">
                Confirm workspace access and basic utilities so nearby workers can bid with confidence
              </p>
            </div>

            <div className="space-y-2.5">
              <label
                htmlFor="verify-site-access"
                className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                  siteAccessConfirmed
                    ? 'bg-white border-teal-600'
                    : 'bg-white/80 border-slate-200 hover:border-teal-400'
                }`}
              >
                <input
                  id="verify-site-access"
                  type="checkbox"
                  checked={siteAccessConfirmed}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setSiteAccessConfirmed(checked);
                    if (checked) {
                      setErrors((prev) => {
                        const next = { ...prev };
                        delete next.siteAccessConfirmed;
                        return next;
                      });
                    }
                  }}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-700 shrink-0"
                />
                <span className="text-xs text-slate-800 leading-relaxed">
                  <strong className="font-semibold text-slate-900">Site &amp; Workspace Access:</strong>{' '}
                  I confirm the work area is safe and accessible (gate/building entry, parking or lift
                  permissions arranged for the scheduled arrival time).
                </span>
              </label>
              {errors.siteAccessConfirmed && (
                <p className="text-xs text-rose-600 font-medium">{errors.siteAccessConfirmed}</p>
              )}

              <label
                htmlFor="verify-equipment-ready"
                className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                  equipmentReadyConfirmed
                    ? 'bg-white border-teal-600'
                    : 'bg-white/80 border-slate-200 hover:border-teal-400'
                }`}
              >
                <input
                  id="verify-equipment-ready"
                  type="checkbox"
                  checked={equipmentReadyConfirmed}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setEquipmentReadyConfirmed(checked);
                    if (checked) {
                      setErrors((prev) => {
                        const next = { ...prev };
                        delete next.equipmentReadyConfirmed;
                        return next;
                      });
                    }
                  }}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-700 shrink-0"
                />
                <span className="text-xs text-slate-800 leading-relaxed">
                  <strong className="font-semibold text-slate-900">
                    Equipment, Utilities &amp; Materials:
                  </strong>{' '}
                  I confirm basic utilities (water/electricity) and any customer-supplied parts or
                  access gear (like ladders, replacement taps, paint, or gas) are ready—or will be
                  aligned with the worker before arrival.
                </span>
              </label>
              {errors.equipmentReadyConfirmed && (
                <p className="text-xs text-rose-600 font-medium">{errors.equipmentReadyConfirmed}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="job-readiness-note" className="block text-xs font-medium text-slate-700">
                On-site equipment or access note for workers (optional)
              </label>
              <input
                id="job-readiness-note"
                type="text"
                maxLength={200}
                value={readinessNote}
                onChange={(e) => setReadinessNote(e.target.value)}
                placeholder="e.g. 6ft ladder available on site; replacement mixer tap already bought"
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
              />
              {errors.readinessNote && (
                <p className="text-xs text-rose-600">{errors.readinessNote}</p>
              )}
            </div>
          </div>

          {submitError && (
            <div
              role="alert"
              className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{submitError}</span>
            </div>
          )}

          {lastSubmission && (
            <div
              key={lastSubmission.jobId}
              data-testid="task-submit-success-card"
              role="status"
              aria-live="polite"
              className="p-4 rounded-2xl bg-emerald-50/75 border border-emerald-200 flex items-start justify-between gap-3 animate-kaam-fade-slide-up"
            >
              <div className="flex items-start gap-3">
                <SuccessCheckmarkAnimation size="md" />
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-bold text-slate-900">Task Published Successfully!</p>
                    <span className="font-urdu text-xs font-semibold text-teal-800">
                      درخواست پوسٹ ہو گئی ہے
                    </span>
                  </div>
                  <p className="text-xs text-slate-700">
                    <span className="font-semibold text-slate-900">{lastSubmission.title}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{lastSubmission.locationName}</span>
                    <span aria-hidden="true"> · </span>
                    <span className="font-mono-tabular font-semibold text-teal-800">
                      {lastSubmission.priceLabel}
                    </span>
                  </p>
                  <p className="text-[11px] text-slate-600">
                    {lastSubmission.targetWorkerName
                      ? `Sent directly for ${lastSubmission.targetWorkerName} and open to nearby verified workers.`
                      : 'Nearby verified workers can now review your details and send offers.'}
                  </p>
                  <div className="pt-1 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        document
                          .getElementById('customer-orders-section')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      View Live Task
                    </button>
                    <button
                      type="button"
                      onClick={() => setLastSubmission(null)}
                      className="px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {user ? (
            <button
              type="submit"
              disabled={submitting}
              className={`w-full py-3.5 px-6 rounded-xl text-white text-sm font-bold transition-all duration-200 disabled:opacity-60 inline-flex items-center justify-center gap-2 ${
                showPostedCheck
                  ? 'bg-emerald-700 hover:bg-emerald-800'
                  : 'bg-teal-700 hover:bg-teal-800'
              }`}
            >
              {showPostedCheck ? (
                <>
                  <Check className="w-4 h-4 animate-kaam-success-pop shrink-0" />
                  <span>Task Published · Post Another Request</span>
                </>
              ) : submitting ? (
                'Publishing Work Request...'
              ) : (
                `Publish ${activeServiceLabel} Request · ${formatCurrencyRs(offeredPrice)}`
              )}
            </button>
          ) : (
            <div
              data-testid="post-task-publish-cta-bar"
              className="rounded-2xl border border-teal-200 bg-teal-50/60 p-4 space-y-3"
            >
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong className="font-semibold text-slate-900">Your draft is ready:</strong> Sign
                in or create a free verified account to publish this{' '}
                <span className="font-semibold">{activeServiceLabel}</span> request for{' '}
                <span className="font-mono-tabular font-semibold text-teal-900">
                  {formatCurrencyRs(offeredPrice)}
                </span>{' '}
                with your selected checklist and {issuePhotoDataUrls.length} attached photo
                {issuePhotoDataUrls.length === 1 ? '' : 's'} preserved automatically.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <LogIn className="w-4 h-4 shrink-0" />
                  <span>Sign In &amp; Publish · {formatCurrencyRs(offeredPrice)}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    persistSelectionDraft();
                    onRequireSignup();
                  }}
                  className="w-full py-3 px-4 rounded-xl bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 hover:border-teal-700 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <UserPlus className="w-4 h-4 shrink-0" />
                  <span>Create Free Account</span>
                </button>
              </div>
            </div>
          )}
    </form>
  );
}
