import { Loader2, Mic, RotateCcw, Sparkles, Square, Trash2, Volume2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  encodePcmFloat32ToWavDataUrl,
  generateSampleVoiceNoteDataUrl,
  isValidVoiceDataUrl,
  MAX_VOICE_RECORDING_SECONDS,
} from '../utils/kaamLogic';

export type VoiceCaptureStage =
  | 'idle'
  | 'requesting'
  | 'recording'
  | 'processing'
  | 'ready'
  | 'error';

export type VoiceTranscriptionStage = 'idle' | 'transcribing' | 'error' | 'done';

interface VoiceRecorderControlProps {
  value: string;
  durationSec: number;
  onChange: (dataUrl: string, durationSec: number) => void;
  label?: string;
  compact?: boolean;
  disabled?: boolean;
  transcriptionStatus?: VoiceTranscriptionStage;
  transcriptionError?: string;
}

function normalizeAudioDataUrl(rawUrl: string): string {
  if (!rawUrl || !rawUrl.startsWith('data:')) return rawUrl;
  const commaIdx = rawUrl.indexOf(',');
  if (commaIdx === -1) return rawUrl;
  const header = rawUrl.slice(0, commaIdx);
  const body = rawUrl.slice(commaIdx + 1);
  let normalizedHeader = header
    .replace(/\s+/g, '')
    .replace(/^data:video\/(webm|ogg|mp4)/i, 'data:audio/$1')
    .replace(/^data:audio\/x-wav/i, 'data:audio/wav')
    .replace(/^data:audio\/wave/i, 'data:audio/wav')
    .replace(/^data:audio\/x-m4a/i, 'data:audio/mp4');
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

  console.warn('[KaamVoice] stage=microphone_permission failed', {
    errorName: name,
    errorMessage: msg,
    permissionState: permState,
    isEmbedded,
  });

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
      console.warn('[KaamVoice] retrying getUserMedia with basic { audio: true } constraints');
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
  transcriptionStatus = 'idle',
  transcriptionError = '',
}: VoiceRecorderControlProps) {
  const [captureStage, setCaptureStage] = useState<VoiceCaptureStage>('idle');
  const [elapsed, setElapsed] = useState(0);
  const [micLevel, setMicLevel] = useState(0);
  const [error, setError] = useState('');

  const recording = captureStage === 'recording';
  const requestingMic = captureStage === 'requesting';
  const processingAudio = captureStage === 'processing';

  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const startedAtRef = useRef<number>(0);

  // AudioContext for both live mic activity metering and PCM WAV fallback
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const analyserDataRef = useRef<Uint8Array<ArrayBuffer> | null>(null);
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
    if (analyserRef.current) {
      try {
        analyserRef.current.disconnect();
      } catch {
        // ignore disconnect errors
      }
      analyserRef.current = null;
      analyserDataRef.current = null;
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
    setMicLevel(0);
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

  const setupLiveMicMeter = (stream: MediaStream): AudioContext | null => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        void ctx.resume().catch(() => undefined);
      }
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      audioCtxRef.current = ctx;
      sourceNodeRef.current = source;
      analyserRef.current = analyser;
      analyserDataRef.current = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
      return ctx;
    } catch {
      return null;
    }
  };

  const sampleMicLevel = () => {
    const analyser = analyserRef.current;
    const data = analyserDataRef.current;
    if (!analyser || !data) return;
    try {
      analyser.getByteTimeDomainData(data);
      let sumSquares = 0;
      for (let i = 0; i < data.length; i += 1) {
        const centered = (data[i] - 128) / 128;
        sumSquares += centered * centered;
      }
      const rms = Math.sqrt(sumSquares / data.length);
      const scaled = Math.min(100, Math.round(rms * 380));
      setMicLevel(scaled);
    } catch {
      // ignore analyser read errors
    }
  };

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
    console.info('[KaamVoice] stage=pcm_wav_encoded', {
      pcmChunkCount: chunks.length,
      sourceSampleRate: sampleRate,
      dataUrlLength: encoded.dataUrl.length,
      valid: Boolean(encoded.dataUrl && isValidVoiceDataUrl(encoded.dataUrl)),
      durationSec: encoded.durationSec,
    });

    if (!encoded.dataUrl || !isValidVoiceDataUrl(encoded.dataUrl)) {
      setCaptureStage('error');
      setError('No audio frames were captured. Speak near the microphone and try again.');
      return;
    }
    setCaptureStage('ready');
    onChange(encoded.dataUrl, Math.max(encoded.durationSec, elapsedExact));
  };

  const stopRecording = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setCaptureStage('processing');

    if (usingPcmFallbackRef.current) {
      finalizePcmRecording();
      return;
    }

    const recorder = recorderRef.current;
    if (recorder && recorder.state !== 'inactive') {
      try {
        if (typeof recorder.requestData === 'function' && recorder.state === 'recording') {
          recorder.requestData();
        }
      } catch {
        // ignore optional requestData flush
      }
      try {
        recorder.stop();
      } catch (err) {
        console.error('[KaamVoice] stage=recorder_stop failed', err);
        cleanupHardware();
        setCaptureStage('error');
        setError('Unable to finalize recorded audio clip. Please tap Retry Mic.');
      }
    } else {
      cleanupHardware();
      setCaptureStage('idle');
    }
  };

  const handleInsertSampleVoiceNote = () => {
    if (disabled || recording || requestingMic || processingAudio) return;
    setError('');
    setCaptureStage('ready');
    const sampleUrl = generateSampleVoiceNoteDataUrl(1);
    console.info('[KaamVoice] stage=sample_voice_inserted', { dataUrlLength: sampleUrl.length });
    onChange(sampleUrl, 1);
  };

  const startPcmFallbackRecorder = (stream: MediaStream, existingCtx?: AudioContext | null) => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) {
      throw new Error('Audio recording engine unavailable in this browser.');
    }
    const ctx = existingCtx || new AudioCtx();
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => undefined);
    }
    audioCtxRef.current = ctx;
    const source = sourceNodeRef.current || ctx.createMediaStreamSource(stream);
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
    console.info('[KaamVoice] stage=engine_selected', { engine: 'pcm_wav_fallback' });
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
    } catch (err) {
      console.warn('[KaamVoice] stage=wav_downsample failed', err);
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
    if (disabled || recording || requestingMic || processingAudio) return;
    if (!supportsCapture) {
      setCaptureStage('error');
      setError(
        'Microphone capture API is not supported in this browser context. Use Sample Voice Note instead.'
      );
      console.warn('[KaamVoice] stage=capability_check failed getUserMedia unavailable');
      return;
    }

    setError('');
    setCaptureStage('requesting');
    const permBefore = await queryMicPermissionState();
    console.info('[KaamVoice] stage=request_start', {
      permissionBefore: permBefore,
      embeddedIframe: typeof window !== 'undefined' && window.self !== window.top,
    });

    let stream: MediaStream;
    try {
      stream = await acquireMicrophoneStream();
    } catch (err) {
      setCaptureStage('error');
      setError(await formatMicErrorMessage(err));
      return;
    }

    const track = stream.getAudioTracks()[0];
    console.info('[KaamVoice] stage=microphone_acquired', {
      trackLabel: track?.label || 'unknown',
      readyState: track?.readyState || 'unknown',
      settings: track?.getSettings?.() || {},
    });

    streamRef.current = stream;
    startedAtRef.current = Date.now();
    setElapsed(0);

    try {
      const meterCtx = setupLiveMicMeter(stream);
      const recorder = createBestMediaRecorder(stream);

      if (recorder) {
        usingPcmFallbackRef.current = false;
        chunksRef.current = [];
        recorderRef.current = recorder;

        console.info('[KaamVoice] stage=engine_selected', {
          engine: 'MediaRecorder',
          mimeType: recorder.mimeType || 'default',
        });

        recorder.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) {
            chunksRef.current.push(ev.data);
          }
        };

        recorder.onerror = (ev) => {
          console.error('[KaamVoice] stage=mediarecorder_error', ev);
          cleanupHardware();
          setCaptureStage('error');
          setError('Audio stream interrupted while recording. Please tap Retry Mic.');
        };

        recorder.onstop = () => {
          const recordedSec = Math.max(
            1,
            Math.min(
              MAX_VOICE_RECORDING_SECONDS,
              Math.round((Date.now() - startedAtRef.current) / 1000)
            )
          );
          const chunkCount = chunksRef.current.length;
          const blobType = recorder.mimeType || chunksRef.current[0]?.type || 'audio/webm';
          const blob = new Blob(chunksRef.current, { type: blobType });
          cleanupHardware();

          console.info('[KaamVoice] stage=blob_assembled', {
            chunkCount,
            blobSizeBytes: blob.size,
            blobType: blob.type || blobType,
            recordedSec,
          });

          if (blob.size === 0) {
            setCaptureStage('error');
            setError('Recorded clip was empty. Please hold recording for at least 1 second.');
            return;
          }

          const reader = new FileReader();
          reader.onerror = () => {
            console.error('[KaamVoice] stage=blob_encoding failed', reader.error);
            setCaptureStage('error');
            setError('Could not read recorded audio data in this browser. Please retry.');
          };
          reader.onloadend = () => {
            const rawResult = typeof reader.result === 'string' ? reader.result : '';
            const normalized = normalizeAudioDataUrl(rawResult);
            const validDirect = isValidVoiceDataUrl(normalized);
            console.info('[KaamVoice] stage=blob_encoded', {
              rawPrefix: rawResult.slice(0, 40),
              normalizedLength: normalized.length,
              validDirect,
            });
            if (validDirect) {
              setCaptureStage('ready');
              onChange(normalized, recordedSec);
              return;
            }
            console.info('[KaamVoice] stage=attempting_wav_downsample', {
              blobSizeBytes: blob.size,
            });
            void downsampleBlobToWavDataUrl(blob).then((compressed) => {
              if (compressed) {
                console.info('[KaamVoice] stage=wav_downsample_ok', {
                  dataUrlLength: compressed.dataUrl.length,
                  durationSec: compressed.durationSec,
                });
                setCaptureStage('ready');
                onChange(compressed.dataUrl, Math.max(recordedSec, compressed.durationSec));
              } else {
                setCaptureStage('error');
                setError(
                  'Voice clip exceeded the 450 KB limit or used an unsupported codec. Try a slightly shorter clip.'
                );
              }
            });
          };
          reader.readAsDataURL(blob);
        };

        try {
          recorder.start(250);
        } catch (startErr) {
          console.warn(
            '[KaamVoice] MediaRecorder.start failed, falling back to PCM WAV:',
            startErr
          );
          recorderRef.current = null;
          startPcmFallbackRecorder(stream, meterCtx);
        }
      } else {
        startPcmFallbackRecorder(stream, meterCtx);
      }

      setCaptureStage('recording');
      timerRef.current = window.setInterval(() => {
        sampleMicLevel();
        const sec = Math.floor((Date.now() - startedAtRef.current) / 1000);
        setElapsed(Math.min(MAX_VOICE_RECORDING_SECONDS, sec));
        if (sec >= MAX_VOICE_RECORDING_SECONDS) {
          stopRecording();
        }
      }, 150);
    } catch (err) {
      cleanupHardware();
      setCaptureStage('error');
      const detail = err instanceof Error ? err.message : 'Recorder initialization failed.';
      console.error('[KaamVoice] stage=recorder_init_failed', detail);
      setError(
        `Could not initialize audio recorder (${detail}). Tap Retry Mic or use Sample Voice Note.`
      );
    }
  };

  const progressPct = Math.min(100, Math.round((elapsed / MAX_VOICE_RECORDING_SECONDS) * 100));

  const renderLiveFeedbackStrip = () => {
    if (requestingMic) {
      return (
        <div
          role="status"
          data-testid="voice-status-requesting"
          className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg px-2.5 py-1.5"
        >
          <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
          <span>Requesting microphone permission...</span>
        </div>
      );
    }

    if (recording) {
      return (
        <div
          role="status"
          data-testid="voice-status-recording"
          className="rounded-lg border border-rose-200 bg-rose-50/70 px-3 py-2 space-y-1.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-rose-900">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-600 animate-pulse shrink-0" />
              Recording live microphone audio ({elapsed}s / {MAX_VOICE_RECORDING_SECONDS}s)
            </span>
            <span className="font-mono-tabular text-[10px] text-rose-800">
              {micLevel > 6 ? 'Mic signal detected' : 'Speak into mic'}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div className="space-y-0.5">
              <span className="block text-[10px] text-rose-800">Duration</span>
              <div className="h-1.5 w-full rounded-full bg-rose-200 overflow-hidden">
                <div
                  className="h-full bg-rose-600 transition-all duration-150"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
            <div className="space-y-0.5">
              <span className="block text-[10px] text-teal-900">Input level</span>
              <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full bg-teal-600 transition-all duration-100"
                  style={{ width: `${Math.max(4, micLevel)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (processingAudio) {
      return (
        <div
          role="status"
          data-testid="voice-status-processing"
          className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg px-2.5 py-1.5"
        >
          <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
          <span>Encoding recorded audio clip...</span>
        </div>
      );
    }

    if (transcriptionStatus === 'transcribing') {
      return (
        <div
          role="status"
          data-testid="voice-status-transcribing"
          className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg px-2.5 py-1.5"
        >
          <Sparkles className="w-3.5 h-3.5 animate-pulse shrink-0" />
          <span>Transcribing voice note with Kaam AI...</span>
        </div>
      );
    }

    if (transcriptionStatus === 'error' && transcriptionError) {
      return (
        <div
          role="alert"
          data-testid="voice-status-transcription-error"
          className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] text-amber-950"
        >
          <span className="font-semibold">Audio saved, transcription failed: </span>
          {transcriptionError}
        </div>
      );
    }

    return null;
  };

  if (compact) {
    return (
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          {!recording ? (
            <button
              type="button"
              disabled={disabled || requestingMic || processingAudio}
              onClick={() => void startRecording()}
              aria-label="Record voice note"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-[#FAFAF9] hover:border-teal-700 text-xs font-semibold text-slate-700 disabled:opacity-50 whitespace-nowrap"
            >
              {requestingMic ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-teal-700" />
              ) : (
                <Mic className="w-3.5 h-3.5 text-teal-700" />
              )}
              <span>
                {requestingMic
                  ? 'Allow Mic...'
                  : processingAudio
                    ? 'Saving Clip...'
                    : value
                      ? 'Re-record Voice'
                      : `Record Voice (max ${MAX_VOICE_RECORDING_SECONDS}s)`}
              </span>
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
            disabled={disabled || recording || requestingMic || processingAudio}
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
                onClick={() => {
                  setCaptureStage('idle');
                  onChange('', 0);
                }}
                aria-label="Delete recorded voice note"
                className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-rose-700 hover:bg-rose-50"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
        {renderLiveFeedbackStrip()}
        {error && (
          <div
            role="alert"
            data-testid="voice-recorder-error"
            className="text-xs text-rose-800 bg-rose-50 border border-rose-200 rounded-lg px-2.5 py-2 flex flex-wrap items-center justify-between gap-2"
          >
            <span>{error}</span>
            <button
              type="button"
              onClick={() => void startRecording()}
              className="inline-flex items-center gap-1 font-semibold text-teal-800 hover:underline shrink-0"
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
              disabled={disabled || requestingMic || processingAudio}
              onClick={() => void startRecording()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-700 text-slate-800 text-xs font-semibold disabled:opacity-50"
            >
              {requestingMic ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-teal-700" />
              ) : (
                <Mic className="w-3.5 h-3.5 text-teal-700" />
              )}
              {requestingMic
                ? 'Requesting Microphone...'
                : processingAudio
                  ? 'Processing Audio...'
                  : value
                    ? 'Record Again'
                    : `Record Voice Note (up to ${MAX_VOICE_RECORDING_SECONDS}s)`}
            </button>
          )}
          {!recording && (
            <button
              type="button"
              disabled={disabled || requestingMic || processingAudio}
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

      {renderLiveFeedbackStrip()}

      {value && (
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <audio controls src={value} className="h-9 flex-1 min-w-[200px]" />
          <span className="text-xs text-slate-500 font-mono-tabular">
            {durationSec > 0 ? `${durationSec}s` : 'Recorded'}
          </span>
          <button
            type="button"
            onClick={() => {
              setCaptureStage('idle');
              onChange('', 0);
            }}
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
          data-testid="voice-recorder-error"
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
