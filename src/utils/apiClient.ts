export interface ParsedApiJsonResult<T extends Record<string, unknown> = Record<string, unknown>> {
  ok: boolean;
  status: number;
  data: T | null;
  errorMessage?: string;
  errorCode?: string;
  stage?: string;
}

export function classifyNonJsonApiFailure(params: {
  rawText: string;
  status: number;
  endpointLabel: string;
}): { errorMessage: string; errorCode: string } {
  const trimmed = params.rawText.trim();
  const lower = trimmed.toLowerCase();

  if (
    lower.includes('the page could not be found') ||
    /\bnot_found\b/.test(lower) ||
    params.status === 404
  ) {
    return {
      errorCode: 'ENDPOINT_NOT_FOUND',
      errorMessage: `${params.endpointLabel} API endpoint is unreachable on this deployment (HTTP 404). Make sure serverless API routing is deployed for /api/* routes, then retry.`,
    };
  }

  if (trimmed.startsWith('<')) {
    if (params.status === 502 || params.status === 503 || params.status === 504) {
      return {
        errorCode: 'GATEWAY_UNAVAILABLE',
        errorMessage: `${params.endpointLabel} server is warming up or timed out (HTTP ${params.status}). Please tap Retry.`,
      };
    }
    return {
      errorCode: 'HTML_RESPONSE',
      errorMessage: `${params.endpointLabel} returned an unexpected web page instead of JSON (HTTP ${params.status}). Check deployment API routing and retry.`,
    };
  }

  if (!trimmed) {
    return {
      errorCode: 'EMPTY_RESPONSE',
      errorMessage: `${params.endpointLabel} returned an empty response (HTTP ${params.status}). Please tap Retry.`,
    };
  }

  return {
    errorCode: 'INVALID_JSON',
    errorMessage: `${params.endpointLabel} returned an unreadable response (HTTP ${params.status}).`,
  };
}

export async function parseApiJsonResponse<
  T extends Record<string, unknown> = Record<string, unknown>,
>(res: Response, endpointLabel: string): Promise<ParsedApiJsonResult<T>> {
  const rawText = await res.text();
  const trimmed = rawText.trim();

  if (!trimmed) {
    const classified = classifyNonJsonApiFailure({
      rawText,
      status: res.status,
      endpointLabel,
    });
    return {
      ok: false,
      status: res.status,
      data: null,
      errorCode: classified.errorCode,
      errorMessage: classified.errorMessage,
    };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    const classified = classifyNonJsonApiFailure({
      rawText: trimmed,
      status: res.status,
      endpointLabel,
    });
    return {
      ok: false,
      status: res.status,
      data: null,
      errorCode: classified.errorCode,
      errorMessage: classified.errorMessage,
    };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return {
      ok: false,
      status: res.status,
      data: null,
      errorCode: 'MALFORMED_JSON_PAYLOAD',
      errorMessage: `${endpointLabel} returned an unexpected JSON shape (HTTP ${res.status}).`,
    };
  }

  const record = parsed as T & {
    ok?: unknown;
    error?: unknown;
    errorCode?: unknown;
    stage?: unknown;
  };
  const explicitOk = record.ok === false ? false : res.ok && record.ok !== false;
  const errorCode = typeof record.errorCode === 'string' ? record.errorCode : undefined;
  const stage = typeof record.stage === 'string' ? record.stage : undefined;

  if (!explicitOk) {
    const rawMsg = typeof record.error === 'string' && record.error.trim()
      ? record.error.trim()
      : `${endpointLabel} failed (HTTP ${res.status}). Please try again.`;
    return {
      ok: false,
      status: res.status,
      data: record,
      errorCode,
      stage,
      errorMessage: rawMsg,
    };
  }

  return {
    ok: true,
    status: res.status,
    data: record,
  };
}

export interface VoiceTranscriptionResult {
  ok: boolean;
  transcript: string;
  model?: string;
  errorMessage?: string;
  errorCode?: string;
  stage?: string;
  status?: number;
}

export async function transcribeVoiceNoteAudio(
  voiceDataUrl: string,
  durationSec?: number
): Promise<VoiceTranscriptionResult> {
  const startedAt = Date.now();
  const commaIdx = voiceDataUrl.indexOf(',');
  const mimePrefix = commaIdx > 5 ? voiceDataUrl.slice(5, commaIdx) : 'unknown';
  const sizeKb = Math.round(((voiceDataUrl.length - Math.max(0, commaIdx)) * 3) / 4 / 1024);

  console.info('[KaamAI:Transcribe] stage=request_start', {
    mimePrefix,
    approxSizeKb: sizeKb,
    durationSec: durationSec || null,
  });

  if (!voiceDataUrl || !voiceDataUrl.startsWith('data:audio/')) {
    const errorMessage = 'Invalid audio clip format before upload. Please re-record your voice note.';
    console.warn('[KaamAI:Transcribe] stage=client_validation_failed', {
      hasDataUrl: Boolean(voiceDataUrl),
      prefix: voiceDataUrl.slice(0, 32),
    });
    return {
      ok: false,
      transcript: '',
      errorCode: 'INVALID_CLIENT_AUDIO',
      stage: 'client_validation',
      errorMessage,
    };
  }

  try {
    const response = await fetch('/api/kaam-ai/transcribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        audioDataUrl: voiceDataUrl,
        durationSeconds: durationSec,
      }),
    });

    const parsed = await parseApiJsonResponse<{
      ok?: boolean;
      model?: string;
      transcript?: string;
      errorCode?: string;
      stage?: string;
      error?: string;
    }>(response, 'Voice Transcription');

    const elapsedMs = Date.now() - startedAt;

    if (!parsed.ok || !parsed.data) {
      console.error('[KaamAI:Transcribe] stage=api_failed', {
        httpStatus: parsed.status,
        serverStage: parsed.stage || 'unknown',
        errorCode: parsed.errorCode || 'UNKNOWN',
        elapsedMs,
        error: parsed.errorMessage,
      });
      return {
        ok: false,
        transcript: '',
        status: parsed.status,
        errorCode: parsed.errorCode,
        stage: parsed.stage || 'api_response',
        errorMessage: parsed.errorMessage || 'Could not transcribe voice note right now.',
      };
    }

    const transcript =
      typeof parsed.data.transcript === 'string' ? parsed.data.transcript.trim() : '';

    console.info('[KaamAI:Transcribe] stage=api_ok', {
      model: parsed.data.model || 'unknown',
      transcriptLen: transcript.length,
      elapsedMs,
    });

    if (!transcript) {
      return {
        ok: false,
        transcript: '',
        model: parsed.data.model,
        status: parsed.status,
        errorCode: 'EMPTY_TRANSCRIPT',
        stage: 'gemini_upstream',
        errorMessage: 'Kaam AI returned an empty transcript for this clip.',
      };
    }

    return {
      ok: true,
      transcript,
      model: parsed.data.model,
      status: parsed.status,
    };
  } catch (err) {
    const elapsedMs = Date.now() - startedAt;
    const message = err instanceof Error ? err.message : 'Network error calling transcription API.';
    console.error('[KaamAI:Transcribe] stage=network_failed', {
      elapsedMs,
      error: message,
    });
    return {
      ok: false,
      transcript: '',
      errorCode: 'NETWORK_ERROR',
      stage: 'network',
      errorMessage: `Unable to reach transcription service (${message}).`,
    };
  }
}

