import { Mic, RotateCcw, Square, Trash2, Volume2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  encodePcmFloat32ToWavDataUrl,
  generateSampleVoiceNoteDataUrl,
  isValidVoiceDataUrl,
  MAX_VOICE_RECORDING_SECONDS,
} from '../utils/kaamLogic';

interface VoiceRecorderControlProps {
  value: string;
  durationSec: number;
  onChange: (dataUrl: string, durationSec: number) => void;
  label?: string;
  compact?: boolean;
  disabled?: boolean;
}

function normalizeAudioDataUrl(rawUrl: string): string {
  if (!rawUrl || !rawUrl.startsWith('data:')) return rawUrl;
  const commaIdx = rawUrl.indexOf(',');
  if (commaIdx === -1) return rawUrl;
  const header = rawUrl.slice(0, commaIdx);
  const body = rawUrl.slice(commaIdx + 1);
  // Normalize e.g. "data:audio/webm; codecs=opus;base64" or "data:audio/x-wav;base64"
  let normalizedHeader = header
    .replace(/\s+/g, '')
    .replace(/^data:video\/(webm|ogg|mp4)/i, 'data:audio/$1')
    .replace(/^data:audio\/x-wav/i, 'data:audio/wav')
    .replace(/^data:audio\/wave/i, 'data:audio/wav');
  // Strip any unsupported secondary parameters other than ;codecs=...;base64
  const match = normalizedHeader.match(
    /^data:audio\/(webm|ogg|mp4|mpeg|wav|aac)(?:;(codecs=[a-zA-Z0-9._-]+))?.*?;base64$/i
  );
  if (match) {
    const ext = match[1].toLowerCase();
    const codecPart = match[2] ? `;${match[2]}` : '';
    normalizedHeader = `data:audio/${ext}${codecPart};base64`;
  }
  return `${normalizedHeader},${body}`;
}

async function queryMicPermissionState(): Promise<'granted' | 'denied' | 'prompt' | 'unknown'> {
  try {
    if (typeof navigator === 'undefined' || !navigator.permissions?.query) {
      return 'unknown';
    }
    const status = await navigator.permissions.query({ name: 'microphone' as PermissionName });
    if (status.state === 'granted' || status.state === 'denied' || status.state === 'prompt') {
      return status.state;
    }
    return 'unknown';
  } catch {
    return 'unknown';
  }
}

async function formatMicErrorMessage(err: unknown): Promise<string> {
  const name = err instanceof DOMException || err instanceof Error ? err.name : '';
  const msg = err instanceof Error ? err.message : '';
  const lowerMsg = msg.toLowerCase();
  const isEmbedded = typeof window !== 'undefined' && window.self !== window.top;
  const permState = await queryMicPermissionState();

  if (
    name === 'NotAllowedError' ||
    name === 'PermissionDeniedError' ||
    name === 'SecurityError'
  ) {
    if (
      permState === 'granted' &&
      (isEmbedded || lowerMsg.includes('policy') || lowerMsg.includes('iframe'))
    ) {
      return 'Your browser microphone permission is granted, but this embedded preview frame restricts microphone capture. Open Kaam directly in its own browser tab to record live audio, or attach a Sample Voice Note.';
    }
    if (permState === 'granted') {
      return `Microphone permission is granted in the browser, but audio capture was blocked (${msg || name}). Check your OS/device microphone privacy toggle or retry.`;
    }
    if (permState === 'denied') {
      return 'Microphone permission is blocked in your browser site settings. Click the lock/mic icon beside the URL bar, allow Microphone, and click Retry.';
    }
    if (isEmbedded && lowerMsg.includes('policy')) {
      return 'This embedded preview frame blocks microphone capture via Permissions-Policy. Open the app in a standalone tab to record live audio.';
    }
    return 'Microphone permission was not granted yet. Allow microphone access when prompted by your browser and tap Retry.';
  }

  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
    return 'No microphone was detected on this device. Connect a mic or headset and try again.';
  }

  if (name === 'NotReadableError' || name === 'TrackStartError') {
    return 'Your microphone is currently busy in another app or browser tab. Close other audio apps and retry.';
  }

  return msg
    ? `Unable to start microphone recording (${msg}). You can retry or attach a Sample Voice Note.`
    : 'Unable to access microphone hardware. Check your audio input device and retry.';
}

async function acquireMicrophoneStream(): Promise<MediaStream> {
  if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
    throw new Error('Microphone capture API is unavailable in this browser.');
  }
  try {
    return await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
      },
    });
  } catch (err) {
    const errName = err instanceof DOMException || err instanceof Error ? err.name : '';
    if (errName === 'OverconstrainedError' || errName === 'ConstraintNotSatisfiedError') {
      return navigator.mediaDevices.getUserMedia({ audio: true });
    }
    throw err;
  }
}

export function VoiceRecorderControl({
  value,
  durationSec,
  onChange,
  label = `Optional Voice Note (Urdu or English, max ${MAX_VOICE_RECORDING_SECONDS}s)`,
  compact = false,
  disabled = false,
}: VoiceRecorderControlProps) {
  const [recording, setRecording] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [error, setError] = useState('');

  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const startedAtRef = useRef<number>(0);

  // Web Audio PCM fallback refs (used if MediaRecorder is unavailable or rejects stream)
  const audioCtxRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceNodeRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const pcmChunksRef = useRef<Float32Array[]>([]);
  const usingPcmFallbackRef = useRef(false);

  const supportsCapture =
    typeof navigator !== 'undefined' && Boolean(navigator.mediaDevices?.getUserMedia);

  const cleanupHardware = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (processorRef.current) {
      try {
        processorRef.current.disconnect();
      } catch {
        // ignore disconnect errors
      }
      processorRef.current.onaudioprocess = null;
      processorRef.current = null;
    }
    if (sourceNodeRef.current) {
      try {
        sourceNodeRef.current.disconnect();
      } catch {
        // ignore disconnect errors
      }
      sourceNodeRef.current = null;
    }
    if (audioCtxRef.current) {
      void audioCtxRef.current.close().catch(() => undefined);
      audioCtxRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (recorderRef.current && recorderRef.current.state !== 'inactive') {
        try {
          recorderRef.current.stop();
        } catch {
          // ignore unmount stop errors
        }
      }
      cleanupHardware();
    };
  }, []);

  const finalizePcmRecording = () => {
    const sampleRate = audioCtxRef.current?.sampleRate || 44100;
    const chunks = pcmChunksRef.current.slice();
    pcmChunksRef.current = [];
    const elapsedExact = Math.max(
      1,
      Math.min(MAX_VOICE_RECORDING_SECONDS, Math.round((Date.now() - startedAtRef.current) / 1000))
    );
    cleanupHardware();
    usingPcmFallbackRef.current = false;

    const encoded = encodePcmFloat32ToWavDataUrl({
      chunks,
      sourceSampleRate: sampleRate,
      targetSampleRate: 8000,
      maxDurationSec: MAX_VOICE_RECORDING_SECONDS,
    });
    if (!encoded.dataUrl || !isValidVoiceDataUrl(encoded.dataUrl)) {
      setError('No audio frames were captured. Speak near the microphone and try again.');
      return;
    }
    onChange(encoded.dataUrl, Math.max(encoded.durationSec, elapsedExact));
  };

  const stopRecording = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setRecording(false);

    if (usingPcmFallbackRef.current) {
      finalizePcmRecording();
      return;
    }

    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      try {
        recorderRef.current.stop();
      } catch {
        cleanupHardware();
      }
    } else {
      cleanupHardware();
    }
  };

  const handleInsertSampleVoiceNote = () => {
    if (disabled) return;
    setError('');
    const sampleUrl = generateSampleVoiceNoteDataUrl(1);
    onChange(sampleUrl, 1);
  };

  const startPcmFallbackRecorder = (stream: MediaStream) => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) {
      throw new Error('Audio recording engine unavailable in this browser.');
    }
    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => undefined);
    }
    audioCtxRef.current = ctx;
    const source = ctx.createMediaStreamSource(stream);
    sourceNodeRef.current = source;
    const processor = ctx.createScriptProcessor(4096, 1, 1);
    processorRef.current = processor;
    pcmChunksRef.current = [];
    usingPcmFallbackRef.current = true;

    processor.onaudioprocess = (ev) => {
      const channel = ev.inputBuffer.getChannelData(0);
      if (channel && channel.length > 0) {
        pcmChunksRef.current.push(new Float32Array(channel));
      }
    };

    const muteGain = ctx.createGain();
    muteGain.gain.value = 0;
    source.connect(processor);
    processor.connect(muteGain);
    muteGain.connect(ctx.destination);
  };

  const downsampleBlobToWavDataUrl = async (
    blob: Blob
  ): Promise<{ dataUrl: string; durationSec: number } | null> => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    const ctx = new AudioCtx();
    try {
      const arrayBuf = await blob.arrayBuffer();
      const decoded = await ctx.decodeAudioData(arrayBuf.slice(0));
      const channel = decoded.getChannelData(0);
      const encoded = encodePcmFloat32ToWavDataUrl({
        chunks: [new Float32Array(channel)],
        sourceSampleRate: decoded.sampleRate || 44100,
        targetSampleRate: 8000,
        maxDurationSec: MAX_VOICE_RECORDING_SECONDS,
      });
      if (encoded.dataUrl && isValidVoiceDataUrl(encoded.dataUrl)) {
        return encoded;
      }
      return null;
    } catch {
      return null;
    } finally {
      void ctx.close().catch(() => undefined);
    }
  };

  const createBestMediaRecorder = (stream: MediaStream): MediaRecorder | null => {
    if (typeof MediaRecorder === 'undefined') return null;
    const mimeCandidates = [
      'audio/webm;codecs=opus',
      'audio/webm',
      'audio/ogg;codecs=opus',
      'audio/mp4',
    ];
    const supportedMime =
      mimeCandidates.find((type) => MediaRecorder.isTypeSupported?.(type)) || '';

    const attempts: Array<() => MediaRecorder> = [];
    if (supportedMime) {
      attempts.push(
        () => new MediaRecorder(stream, { mimeType: supportedMime, audioBitsPerSecond: 16000 })
      );
      attempts.push(() => new MediaRecorder(stream, { mimeType: supportedMime }));
    }
    attempts.push(() => new MediaRecorder(stream, { audioBitsPerSecond: 16000 }));
    attempts.push(() => new MediaRecorder(stream));

    for (const make of attempts) {
      try {
        return make();
      } catch {
        // try next constructor signature
      }
    }
    return null;
  };

  const startRecording = async () => {
    if (disabled || recording) return;
    if (!supportsCapture) {
      setError(
        'Microphone capture API is not supported in this browser context. Use Sample Voice Note instead.'
      );
      return;
    }

    setError('');
    let stream: MediaStream;
    try {
      stream = await acquireMicrophoneStream();
    } catch (err) {
      setRecording(false);
      setError(await formatMicErrorMessage(err));
      return;
    }

    streamRef.current = stream;
    startedAtRef.current = Date.now();
    setElapsed(0);

    try {
      const recorder = createBestMediaRecorder(stream);

      if (recorder) {
        usingPcmFallbackRef.current = false;
        chunksRef.current = [];
        recorderRef.current = recorder;

        recorder.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) {
            chunksRef.current.push(ev.data);
          }
        };

        recorder.onerror = () => {
          setRecording(false);
          cleanupHardware();
          setError('Audio stream interrupted while recording. Please retry.');
        };

        recorder.onstop = () => {
          const recordedSec = Math.max(
            1,
            Math.min(
              MAX_VOICE_RECORDING_SECONDS,
              Math.round((Date.now() - startedAtRef.current) / 1000)
            )
          );
          const blobType = recorder.mimeType || chunksRef.current[0]?.type || 'audio/webm';
          const blob = new Blob(chunksRef.current, { type: blobType });
          cleanupHardware();

          if (blob.size === 0) {
            setError('Recorded clip was empty. Please hold recording for at least 1 second.');
            return;
          }

          const reader = new FileReader();
          reader.onloadend = () => {
            const rawResult = typeof reader.result === 'string' ? reader.result : '';
            const normalized = normalizeAudioDataUrl(rawResult);
            if (isValidVoiceDataUrl(normalized)) {
              onChange(normalized, recordedSec);
              return;
            }
            void downsampleBlobToWavDataUrl(blob).then((compressed) => {
              if (compressed) {
                onChange(compressed.dataUrl, Math.max(recordedSec, compressed.durationSec));
              } else {
                setError(
                  'Voice clip exceeded the 450 KB Firestore limit or used an unsupported codec. Try a slightly shorter clip.'
                );
              }
            });
          };
          reader.readAsDataURL(blob);
        };

        try {
          recorder.start(250);
        } catch {
          // Fall back to direct Web Audio WAV capture if MediaRecorder.start fails
          recorderRef.current = null;
          startPcmFallbackRecorder(stream);
        }
      } else {
        startPcmFallbackRecorder(stream);
      }

      setRecording(true);
      timerRef.current = window.setInterval(() => {
        const sec = Math.floor((Date.now() - startedAtRef.current) / 1000);
        setElapsed(Math.min(MAX_VOICE_RECORDING_SECONDS, sec));
        if (sec >= MAX_VOICE_RECORDING_SECONDS) {
          stopRecording();
        }
      }, 250);
    } catch (err) {
      cleanupHardware();
      setRecording(false);
      const detail = err instanceof Error ? err.message : 'Recorder initialization failed.';
      setError(`Could not initialize audio recorder (${detail}). Tap Retry or use Sample Voice Note.`);
    }
  };

  const progressPct = Math.min(100, Math.round((elapsed / MAX_VOICE_RECORDING_SECONDS) * 100));

  if (compact) {
    return (
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          {!recording ? (
            <button
              type="button"
              disabled={disabled}
              onClick={() => void startRecording()}
              aria-label="Record voice note"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-[#FAFAF9] hover:border-teal-700 text-xs font-semibold text-slate-700 disabled:opacity-50 whitespace-nowrap"
            >
              <Mic className="w-3.5 h-3.5 text-teal-700" />
              <span>{value ? 'Re-record Voice' : `Record Voice (max ${MAX_VOICE_RECORDING_SECONDS}s)`}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={stopRecording}
              aria-label="Stop voice recording"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-xs font-semibold text-white whitespace-nowrap"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>
                Stop ({elapsed}s / {MAX_VOICE_RECORDING_SECONDS}s)
              </span>
            </button>
          )}
          <button
            type="button"
            disabled={disabled || recording}
            onClick={handleInsertSampleVoiceNote}
            data-testid="sample-voice-note-button"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-dashed border-teal-300 bg-teal-50/60 hover:bg-teal-50 text-xs font-semibold text-teal-800 disabled:opacity-50 whitespace-nowrap"
          >
            <Volume2 className="w-3.5 h-3.5 shrink-0" />
            <span>Send Sample Voice Note</span>
          </button>
          {value && (
            <div className="flex items-center gap-2 flex-1 min-w-[200px]">
              <audio controls src={value} className="h-8 max-w-full" />
              {durationSec > 0 && (
                <span className="text-[11px] font-mono-tabular text-slate-500 whitespace-nowrap">
                  {durationSec}s
                </span>
              )}
              <button
                type="button"
                onClick={() => onChange('', 0)}
                aria-label="Delete recorded voice note"
                className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-rose-700 hover:bg-rose-50"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
        {recording && (
          <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full bg-rose-600 transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        )}
        {error && (
          <div role="alert" className="text-xs text-rose-700 flex flex-wrap items-center gap-2">
            <span>{error}</span>
            <button
              type="button"
              onClick={() => void startRecording()}
              className="inline-flex items-center gap-1 font-semibold text-teal-800 hover:underline"
            >
              <RotateCcw className="w-3 h-3" />
              Retry Mic
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-[#FAFAF9] p-4 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-800">{label}</span>
        <div className="flex flex-wrap items-center gap-2">
          {recording ? (
            <button
              type="button"
              onClick={stopRecording}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
              Stop Recording ({elapsed}s / {MAX_VOICE_RECORDING_SECONDS}s)
            </button>
          ) : (
            <button
              type="button"
              disabled={disabled}
              onClick={() => void startRecording()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-700 text-slate-800 text-xs font-semibold disabled:opacity-50"
            >
              <Mic className="w-3.5 h-3.5 text-teal-700" />
              {value ? 'Record Again' : `Record Voice Note (up to ${MAX_VOICE_RECORDING_SECONDS}s)`}
            </button>
          )}
          {!recording && (
            <button
              type="button"
              disabled={disabled}
              onClick={handleInsertSampleVoiceNote}
              data-testid="sample-voice-note-button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-dashed border-teal-300 bg-teal-50/60 hover:bg-teal-50 text-teal-800 text-xs font-semibold disabled:opacity-50"
            >
              <Volume2 className="w-3.5 h-3.5" />
              Sample Voice
            </button>
          )}
        </div>
      </div>

      {recording && (
        <div className="space-y-1">
          <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full bg-rose-600 transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-500">
            Recording live audio — up to {MAX_VOICE_RECORDING_SECONDS} seconds supported.
          </p>
        </div>
      )}

      {value && (
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <audio controls src={value} className="h-9 flex-1 min-w-[200px]" />
          <span className="text-xs text-slate-500 font-mono-tabular">
            {durationSec > 0 ? `${durationSec}s` : 'Recorded'}
          </span>
          <button
            type="button"
            onClick={() => onChange('', 0)}
            aria-label="Remove voice note"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-rose-700 hover:bg-rose-50"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Remove
          </button>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-rose-200 bg-rose-50/70 px-3 py-2 text-xs text-rose-800 flex flex-wrap items-center justify-between gap-2"
        >
          <span>{error}</span>
          <button
            type="button"
            onClick={() => void startRecording()}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-rose-300 text-rose-900 font-semibold hover:bg-rose-100 shrink-0"
          >
            <RotateCcw className="w-3 h-3" />
            Retry Mic
          </button>
        </div>
      )}
    </div>
  );
}
