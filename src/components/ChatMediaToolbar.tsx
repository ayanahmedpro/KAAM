import { CalendarClock, Camera, ImagePlus, Send, Trash2, X } from 'lucide-react';
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { ArrivalCoordinationStatus, RepairPhotoTag } from '../types/kaam';
import {
  compressTaskPhotoFile,
  createSampleRepairPhotoDataUrl,
  formatDataUrlSizeKb,
} from '../utils/imageUpload';
import {
  ARRIVAL_STATUS_LABELS,
  getQuickReplyChatChips,
  QUICK_ARRIVAL_PRESETS,
  REPAIR_PHOTO_TAG_LABELS,
} from '../utils/kaamLogic';
import { VoiceRecorderControl, type VoiceTranscriptionStage } from './VoiceRecorderControl';

interface ChatMediaToolbarProps {
  role?: 'customer' | 'worker';
  disabled?: boolean;
  sending?: boolean;
  compact?: boolean;
  openPhotoDrawerSignal?: number;
  onSelectQuickPrompt: (promptText: string) => void;
  onSendQuickReply?: (text: string) => Promise<void>;
  onSendVoiceNote: (voiceDataUrl: string, durationSec: number) => Promise<void>;
  onSendPhoto: (params: {
    photoDataUrl: string;
    photoTag: RepairPhotoTag;
    caption: string;
  }) => Promise<void>;
  onSendArrivalUpdate: (params: {
    status: ArrivalCoordinationStatus;
    timeLabel: string;
    etaMinutes: number;
    note: string;
  }) => Promise<void>;
  onError: (msg: string) => void;
  voiceTranscriptionState?: {
    status: VoiceTranscriptionStage;
    error?: string;
  };
}

export function ChatMediaToolbar({
  role = 'customer',
  disabled = false,
  sending = false,
  compact = false,
  openPhotoDrawerSignal = 0,
  onSelectQuickPrompt,
  onSendQuickReply,
  onSendVoiceNote,
  onSendPhoto,
  onSendArrivalUpdate,
  onError,
  voiceTranscriptionState,
}: ChatMediaToolbarProps) {
  const { language } = useLanguage();
  const quickChips = getQuickReplyChatChips(role, language).slice(0, compact ? 3 : 4);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [activeTool, setActiveTool] = useState<'none' | 'photo' | 'arrival'>('none');

  // Photo state
  const [compressingPhoto, setCompressingPhoto] = useState(false);
  const [stagedPhotoUrl, setStagedPhotoUrl] = useState('');
  const [photoTag, setPhotoTag] = useState<RepairPhotoTag>('issue_closeup');
  const [photoCaption, setPhotoCaption] = useState('');

  // Arrival time coordination state
  const [arrivalStatus, setArrivalStatus] = useState<ArrivalCoordinationStatus>('on_the_way');
  const [arrivalTimeLabel, setArrivalTimeLabel] = useState('Arriving in ~30 minutes');
  const [arrivalEtaMinutes, setArrivalEtaMinutes] = useState<number>(30);
  const [arrivalNote, setArrivalNote] = useState('');

  useEffect(() => {
    if (openPhotoDrawerSignal > 0) {
      setActiveTool('photo');
    }
  }, [openPhotoDrawerSignal]);

  const handlePhotoFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    onError('');
    setCompressingPhoto(true);
    try {
      const compressed = await compressTaskPhotoFile(file);
      setStagedPhotoUrl(compressed);
      setActiveTool('photo');
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Unable to attach repair photo.');
    } finally {
      setCompressingPhoto(false);
    }
  };

  const handleInsertSamplePhoto = () => {
    onError('');
    try {
      const tagLabel = REPAIR_PHOTO_TAG_LABELS[photoTag] || 'Repair Photo';
      const sampleUrl = createSampleRepairPhotoDataUrl(tagLabel);
      setStagedPhotoUrl(sampleUrl);
      if (!photoCaption.trim()) {
        setPhotoCaption(`${tagLabel} attached in chat`);
      }
      setActiveTool('photo');
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Unable to create sample photo placeholder.');
    }
  };

  const handlePhotoSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!stagedPhotoUrl || disabled || sending) return;
    try {
      await onSendPhoto({
        photoDataUrl: stagedPhotoUrl,
        photoTag,
        caption: photoCaption.trim(),
      });
      setStagedPhotoUrl('');
      setPhotoCaption('');
      setActiveTool('none');
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Could not send repair photo.');
    }
  };

  const handleArrivalSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!arrivalTimeLabel.trim() || disabled || sending) return;
    try {
      await onSendArrivalUpdate({
        status: arrivalStatus,
        timeLabel: arrivalTimeLabel.trim(),
        etaMinutes: arrivalEtaMinutes,
        note: arrivalNote.trim(),
      });
      setArrivalNote('');
      setActiveTool('none');
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Could not share arrival update.');
    }
  };

  return (
    <div className="space-y-2.5">
      {/* Action bar: Photo upload, Arrival Time Coordinator, Quick Discussion Prompts, Voice Note */}
      <div className="flex flex-wrap items-center gap-2">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          aria-label="Upload repair photo"
          onChange={handlePhotoFileChange}
        />

        <button
          type="button"
          disabled={disabled || compressingPhoto}
          onClick={() => {
            if (activeTool === 'photo') {
              setActiveTool('none');
            } else {
              setActiveTool('photo');
            }
          }}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
            activeTool === 'photo'
              ? 'bg-teal-700 text-white border-teal-700'
              : 'bg-[#FAFAF9] text-slate-700 border-slate-300 hover:border-teal-700 hover:text-teal-800'
          } disabled:opacity-50`}
        >
          <Camera className="w-3.5 h-3.5 shrink-0" />
          <span>{compressingPhoto ? 'Preparing Photo...' : 'Repair Photo'}</span>
        </button>

        <button
          type="button"
          disabled={disabled}
          aria-expanded={activeTool === 'arrival'}
          onClick={() => setActiveTool((prev) => (prev === 'arrival' ? 'none' : 'arrival'))}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
            activeTool === 'arrival'
              ? 'bg-amber-600 text-white border-amber-700'
              : 'bg-[#FAFAF9] text-slate-700 border-slate-300 hover:border-amber-600 hover:text-amber-800'
          } disabled:opacity-50`}
        >
          <CalendarClock className="w-3.5 h-3.5 shrink-0" />
          <span>Coordinate Arrival</span>
        </button>

        <div className="flex flex-wrap items-center gap-1.5">
          {quickChips.map((chip) => (
            <button
              key={chip.id}
              type="button"
              disabled={disabled || sending}
              title={chip.text}
              onClick={() => {
                if (onSendQuickReply) {
                  void onSendQuickReply(chip.text);
                } else {
                  onSelectQuickPrompt(chip.text);
                }
              }}
              className="px-2.5 py-1 rounded-lg bg-[#FAFAF9] hover:bg-teal-50 text-slate-700 hover:text-teal-900 border border-slate-200 hover:border-teal-300 text-[11px] font-semibold transition-colors whitespace-nowrap disabled:opacity-50"
            >
              {chip.label}
            </button>
          ))}
        </div>
      </div>

      {/* Repair Photo Drawer */}
      {activeTool === 'photo' && (
        <form
          data-testid="chat-photo-composer"
          onSubmit={handlePhotoSubmit}
          className="p-3.5 rounded-xl bg-teal-50/50 border border-teal-200 space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-teal-950">
              Share Repair / Issue Photo
            </span>
            <button
              type="button"
              onClick={() => setActiveTool('none')}
              aria-label="Close repair photo panel"
              className="p-1 text-slate-500 hover:text-slate-900"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="space-y-1">
              <label className="block text-[11px] font-semibold text-slate-700">Photo Type</label>
              <select
                value={photoTag}
                onChange={(e) => setPhotoTag(e.target.value as RepairPhotoTag)}
                className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-700"
              >
                {Object.entries(REPAIR_PHOTO_TAG_LABELS).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <button
                type="button"
                disabled={compressingPhoto}
                onClick={() => fileInputRef.current?.click()}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-teal-300 text-teal-800 hover:bg-teal-50 text-xs font-semibold whitespace-nowrap"
              >
                <Camera className="w-3.5 h-3.5" />
                {stagedPhotoUrl ? 'Choose Another' : 'Upload Photo'}
              </button>
            </div>
            <div className="flex items-end">
              <button
                type="button"
                disabled={compressingPhoto}
                onClick={handleInsertSamplePhoto}
                data-testid="sample-repair-photo-button"
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-dashed border-teal-400 bg-white text-teal-800 hover:bg-teal-50 text-xs font-semibold whitespace-nowrap"
              >
                <ImagePlus className="w-3.5 h-3.5" />
                Sample Placeholder
              </button>
            </div>
          </div>

          {!stagedPhotoUrl ? (
            <div
              data-testid="chat-photo-placeholder-slot"
              className="p-4 rounded-xl border border-dashed border-teal-300 bg-white/80 text-center space-y-1"
            >
              <ImagePlus className="w-5 h-5 text-teal-700 mx-auto" />
              <p className="text-xs font-semibold text-slate-800">
                Repair photo attachment placeholder
              </p>
              <p className="text-[11px] text-slate-500">
                Upload a JPG, PNG, or WebP photo from your device or insert a sample placeholder to
                preview and send in this conversation.
              </p>
            </div>
          ) : (
            <div className="flex items-start gap-3 p-2.5 rounded-lg bg-white border border-slate-200">
              <img
                src={stagedPhotoUrl}
                alt="Repair photo preview"
                loading="lazy"
                decoding="async"
                className="w-20 h-16 object-cover rounded-lg border border-slate-200 shrink-0"
              />
              <div className="flex-1 min-w-0 space-y-1">
                <p className="text-[11px] font-semibold text-teal-800">
                  Ready to send ({formatDataUrlSizeKb(stagedPhotoUrl)})
                </p>
                <input
                  type="text"
                  maxLength={300}
                  value={photoCaption}
                  onChange={(e) => setPhotoCaption(e.target.value)}
                  placeholder="Add note (e.g. Leaking valve behind sink)..."
                  className="w-full px-2.5 py-1.5 text-xs bg-[#FAFAF9] border border-slate-300 rounded-lg focus:outline-none focus:border-teal-700"
                />
              </div>
              <button
                type="button"
                onClick={() => setStagedPhotoUrl('')}
                aria-label="Remove staged photo"
                className="p-1.5 text-slate-400 hover:text-rose-700"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <div className="flex justify-end gap-2">
            <button
              type="submit"
              disabled={!stagedPhotoUrl || sending || compressingPhoto}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-50 whitespace-nowrap"
            >
              <Send className="w-3.5 h-3.5" />
              {sending ? 'Sending Photo...' : 'Send Repair Photo'}
            </button>
          </div>
        </form>
      )}

      {/* Arrival Coordination Drawer */}
      {activeTool === 'arrival' && (
        <form
          data-testid="chat-arrival-composer"
          onSubmit={handleArrivalSubmit}
          className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200 space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-amber-950">
              Coordinate Visit &amp; Arrival Time
            </span>
            <button
              type="button"
              onClick={() => setActiveTool('none')}
              aria-label="Close arrival coordination panel"
              className="p-1 text-slate-500 hover:text-slate-900"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {QUICK_ARRIVAL_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setArrivalStatus(preset.status);
                  setArrivalTimeLabel(preset.timeLabel);
                  setArrivalEtaMinutes(preset.etaMinutes);
                }}
                className="px-2.5 py-1 rounded-lg bg-white border border-amber-300 hover:bg-amber-100 text-[11px] font-semibold text-amber-950"
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <select
              aria-label="Arrival status"
              value={arrivalStatus}
              onChange={(e) => setArrivalStatus(e.target.value as ArrivalCoordinationStatus)}
              className="px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-700"
            >
              {Object.entries(ARRIVAL_STATUS_LABELS).map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
            </select>
            <input
              type="text"
              maxLength={80}
              aria-label="Arrival time or window"
              value={arrivalTimeLabel}
              onChange={(e) => setArrivalTimeLabel(e.target.value)}
              placeholder="e.g. Today 4:30 PM"
              className="sm:col-span-2 px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-700"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              maxLength={300}
              aria-label="Gate or timing instructions"
              value={arrivalNote}
              onChange={(e) => setArrivalNote(e.target.value)}
              placeholder="Optional note (e.g. Call at main gate, parking near Block C)..."
              className="flex-1 px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-700"
            />
            <button
              type="submit"
              disabled={sending || arrivalTimeLabel.trim().length < 2}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold disabled:opacity-50 whitespace-nowrap"
            >
              <CalendarClock className="w-3.5 h-3.5" />
              {sending ? 'Sharing...' : 'Share Arrival Update'}
            </button>
          </div>
        </form>
      )}

      {/* Voice Note Control */}
      <VoiceRecorderControl
        compact
        disabled={disabled || sending}
        value=""
        durationSec={0}
        transcriptionStatus={voiceTranscriptionState?.status}
        transcriptionError={voiceTranscriptionState?.error}
        onChange={(url, sec) => {
          if (url) void onSendVoiceNote(url, sec);
        }}
      />
    </div>
  );
}

