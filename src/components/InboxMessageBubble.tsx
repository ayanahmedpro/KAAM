import {
  CalendarClock,
  Camera,
  CheckCircle2,
  Clock,
  Loader2,
  Maximize2,
  Mic,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { InboxMessage } from '../types/kaam';
import {
  ARRIVAL_STATUS_LABELS,
  formatChatTimestamp,
  REPAIR_PHOTO_TAG_LABELS,
} from '../utils/kaamLogic';

interface InboxMessageBubbleProps {
  message: InboxMessage;
  isMine: boolean;
  compact?: boolean;
  onTranscribeVoice?: (message: InboxMessage) => Promise<void>;
}

export function InboxMessageBubble({
  message,
  isMine,
  compact = false,
  onTranscribeVoice,
}: InboxMessageBubbleProps) {
  const [zoomPhotoOpen, setZoomPhotoOpen] = useState(false);
  const [photoError, setPhotoError] = useState(false);
  const [transcribing, setTranscribing] = useState(false);
  const [transcribeError, setTranscribeError] = useState('');

  useEffect(() => {
    if (!zoomPhotoOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomPhotoOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomPhotoOpen]);

  const timeLabel = formatChatTimestamp(message.createdAt);

  if (message.kind === 'arrival_update') {
    const status = message.arrivalStatus || 'proposing_time';
    const statusText = ARRIVAL_STATUS_LABELS[status] || 'Arrival Update';
    const isArrived = status === 'arrived';
    const isOnWay = status === 'on_the_way';

    return (
      <div className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
        <div
          data-testid={`arrival-card-${message.id}`}
          className={`max-w-[88%] sm:max-w-[78%] rounded-2xl border p-3.5 text-xs space-y-2 shadow-xs ${
            isArrived
              ? 'bg-teal-50 border-teal-300 text-teal-950'
              : isOnWay
                ? 'bg-amber-50 border-amber-300 text-amber-950'
                : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-1.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide">
              {isArrived ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0" />
              ) : (
                <CalendarClock className="w-3.5 h-3.5 text-teal-700 shrink-0" />
              )}
              {statusText}
            </span>
            <span className="text-[10px] font-medium text-slate-500">
              {isMine ? 'You' : message.senderName}
              {timeLabel ? ` · ${timeLabel}` : ''}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-bold text-slate-900">{message.arrivalTimeLabel}</p>
            {typeof message.arrivalEtaMinutes === 'number' && message.arrivalEtaMinutes > 0 && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] font-mono-tabular font-semibold text-teal-800">
                <Clock className="w-3 h-3" />~{message.arrivalEtaMinutes} min
              </span>
            )}
          </div>

          {message.text && <p className="text-xs text-slate-700 leading-relaxed">{message.text}</p>}
        </div>
      </div>
    );
  }

  if (message.kind === 'photo' && message.photoDataUrl) {
    const tagLabel = message.photoTag
      ? REPAIR_PHOTO_TAG_LABELS[message.photoTag] || 'Repair Photo'
      : 'Repair Photo';

    return (
      <div className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
        <div
          className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-3 text-xs space-y-2 ${
            isMine
              ? 'bg-teal-700 text-white'
              : 'bg-white border border-slate-200 text-slate-900'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold">
            <span className={isMine ? 'text-teal-100' : 'text-slate-500'}>
              {isMine ? 'You' : message.senderName}
              {timeLabel ? ` · ${timeLabel}` : ''}
            </span>
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                isMine
                  ? 'bg-teal-800 text-teal-50 border border-teal-600'
                  : 'bg-[#FAFAF9] text-teal-800 border border-slate-200'
              }`}
            >
              <Camera className="w-3 h-3" />
              {tagLabel}
            </span>
          </div>

          {photoError ? (
            <div className="p-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 text-slate-600 flex items-center gap-2">
              <Camera className="w-4 h-4 text-teal-700 shrink-0" />
              <span>{tagLabel} preview unavailable</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setZoomPhotoOpen(true)}
              aria-label={`Inspect ${tagLabel} from ${isMine ? 'you' : message.senderName}`}
              className="group relative block w-full overflow-hidden rounded-xl border border-black/10 bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              <img
                src={message.photoDataUrl}
                alt={message.text || tagLabel}
                loading="lazy"
                decoding="async"
                onError={() => setPhotoError(true)}
                className={`w-full object-cover ${compact ? 'max-h-44' : 'max-h-60'}`}
              />
              <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-900/75 text-white text-[10px] font-semibold opacity-90 group-hover:opacity-100">
                <Maximize2 className="w-3 h-3" />
                Zoom
              </span>
            </button>
          )}

          {message.text && <p className="leading-relaxed break-words">{message.text}</p>}

          {zoomPhotoOpen && !photoError && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`${tagLabel} full preview`}
              className="fixed inset-0 z-50 bg-slate-900/75 p-4 flex items-center justify-center"
              onClick={() => setZoomPhotoOpen(false)}
            >
              <div
                className="relative max-w-2xl w-full bg-white text-slate-900 rounded-2xl p-4 space-y-3 border border-slate-200 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-slate-900">{tagLabel}</p>
                    <p className="text-xs text-slate-500">
                      Shared by {isMine ? 'You' : message.senderName}
                      {timeLabel ? ` · ${timeLabel}` : ''}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setZoomPhotoOpen(false)}
                    aria-label="Close repair photo preview"
                    className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <img
                  src={message.photoDataUrl}
                  alt={message.text || tagLabel}
                  loading="lazy"
                  decoding="async"
                  className="w-full max-h-[70vh] object-contain rounded-xl bg-slate-50"
                />
                {message.text && (
                  <p className="text-xs text-slate-700 bg-[#FAFAF9] border border-slate-200 rounded-xl p-3">
                    {message.text}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs space-y-1 ${
          isMine
            ? 'bg-teal-700 text-white'
            : 'bg-white border border-slate-200 text-slate-800'
        }`}
      >
        <div
          className={`flex items-center justify-between gap-3 text-[10px] font-semibold ${
            isMine ? 'text-teal-100' : 'text-slate-500'
          }`}
        >
          <span>{isMine ? 'You' : message.senderName}</span>
          {timeLabel && <span>{timeLabel}</span>}
        </div>
        {message.kind === 'voice_note' && message.voiceDataUrl ? (
          <div className="space-y-1.5 pt-0.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold">
              <Mic className="w-3 h-3 shrink-0" />
              Voice Note ({message.voiceDurationSec || 1}s)
            </span>
            <audio controls src={message.voiceDataUrl} className="h-8 max-w-full" />
            {message.voiceTranscript ? (
              <p
                data-testid={`voice-transcript-${message.id}`}
                className={`text-[11px] leading-relaxed rounded-lg px-2.5 py-1.5 ${
                  isMine
                    ? 'bg-teal-800/80 text-teal-50 border border-teal-600'
                    : 'bg-[#FAFAF9] text-slate-700 border border-slate-200'
                }`}
              >
                <span className="font-semibold">Transcript: </span>
                {message.voiceTranscript}
              </p>
            ) : (
              onTranscribeVoice && (
                <div className="space-y-1">
                  <button
                    type="button"
                    disabled={transcribing}
                    data-testid={`transcribe-voice-btn-${message.id}`}
                    onClick={async () => {
                      setTranscribeError('');
                      setTranscribing(true);
                      try {
                        await onTranscribeVoice(message);
                      } catch (err) {
                        setTranscribeError(
                          err instanceof Error
                            ? err.message
                            : 'Voice transcription failed. Please try again.'
                        );
                      } finally {
                        setTranscribing(false);
                      }
                    }}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-semibold border transition-colors disabled:opacity-60 ${
                      isMine
                        ? 'bg-teal-800 text-teal-50 border-teal-500 hover:bg-teal-900'
                        : 'bg-[#FAFAF9] text-teal-800 border-slate-200 hover:border-teal-700'
                    }`}
                  >
                    {transcribing ? (
                      <>
                        <Loader2 className="w-3 h-3 animate-spin" />
                        <span>Transcribing...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3 h-3" />
                        <span>Transcribe Audio</span>
                      </>
                    )}
                  </button>
                  {transcribeError && (
                    <p
                      role="alert"
                      data-testid={`transcribe-voice-error-${message.id}`}
                      className={`text-[10px] leading-snug rounded-md px-2 py-1 ${
                        isMine
                          ? 'bg-rose-950/60 text-rose-100 border border-rose-400/50'
                          : 'bg-rose-50 text-rose-800 border border-rose-200'
                      }`}
                    >
                      {transcribeError}
                    </p>
                  )}
                </div>
              )
            )}
          </div>
        ) : (
          <p className="leading-relaxed break-words">{message.text}</p>
        )}
      </div>
    </div>
  );
}
