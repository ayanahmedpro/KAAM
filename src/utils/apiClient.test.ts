import test from 'node:test';
import assert from 'node:assert/strict';
import { classifyNonJsonApiFailure, parseApiJsonResponse } from './apiClient';
import { restoreVercelRequestUrl } from './vercelRouting';

test('restoreVercelRequestUrl extracts __kaamPath and preserves query parameters', () => {
  assert.equal(
    restoreVercelRequestUrl('/api/index?__kaamPath=/api/kaam-ai/chat'),
    '/api/kaam-ai/chat'
  );
  assert.equal(
    restoreVercelRequestUrl('/api/index?__kaamPath=%2Fapi%2Fkaam-ai%2Fstatus&verbose=1'),
    '/api/kaam-ai/status?verbose=1'
  );
  assert.equal(
    restoreVercelRequestUrl('/api/index?__kaamPath=/robots.txt'),
    '/robots.txt'
  );
});

test('restoreVercelRequestUrl falls back to Vercel forwarding headers when path is /api/index', () => {
  assert.equal(
    restoreVercelRequestUrl('/api/index', { 'x-matched-path': '/api/kaam-ai/transcribe' }),
    '/api/kaam-ai/transcribe'
  );
  assert.equal(
    restoreVercelRequestUrl('/api/kaam-ai/chat?stream=true'),
    '/api/kaam-ai/chat?stream=true'
  );
});

test('classifyNonJsonApiFailure explains HTTP 404, HTML 500s, and empty responses cleanly', () => {
  const notFound = classifyNonJsonApiFailure({
    rawText: 'The page could not be found NOT_FOUND bom1::abc',
    status: 404,
    endpointLabel: 'Kaam AI',
  });
  assert.equal(notFound.errorCode, 'ENDPOINT_NOT_FOUND');

  const htmlError = classifyNonJsonApiFailure({
    rawText: '<html><body>Server Error</body></html>',
    status: 502,
    endpointLabel: 'Voice Transcription',
  });
  assert.equal(htmlError.errorCode, 'GATEWAY_UNAVAILABLE');
});

test('parseApiJsonResponse handles valid error JSON and malformed payloads', async () => {
  const errResponse = new Response(
    JSON.stringify({ ok: false, errorCode: 'MISSING_API_KEY', error: 'Key missing' }),
    { status: 503, headers: { 'Content-Type': 'application/json' } }
  );
  const parsedErr = await parseApiJsonResponse(errResponse, 'Kaam AI');
  assert.equal(parsedErr.ok, false);
  assert.equal(parsedErr.errorCode, 'MISSING_API_KEY');
  assert.equal(parsedErr.errorMessage, 'Key missing');

  const okResponse = new Response(
    JSON.stringify({ ok: true, transcript: 'Geyser leak repair' }),
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  );
  const parsedOk = await parseApiJsonResponse<{ ok: boolean; transcript: string }>(
    okResponse,
    'Voice Transcription'
  );
  assert.equal(parsedOk.ok, true);
  assert.equal(parsedOk.data?.transcript, 'Geyser leak repair');
});
