import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { storage } from '../firebase';
import { isValidFirebaseStorageUrl } from '../utils/kaamLogic';

const DEFAULT_STORAGE_TIMEOUT_MS = 6000;

function parseDataUrlToBytes(dataUrl: string): { bytes: Uint8Array; contentType: string; ext: string } | null {
  const match = /^data:([^;,]+)(?:;codecs=[^;,]+)?;base64,([A-Za-z0-9+/=]+)$/i.exec(
    dataUrl.trim()
  );
  if (!match) return null;

  const contentType = match[1].toLowerCase();
  const base64 = match[2];

  try {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }

    let ext = 'bin';
    if (contentType.includes('jpeg') || contentType.includes('jpg')) ext = 'jpg';
    else if (contentType.includes('png')) ext = 'png';
    else if (contentType.includes('webp')) ext = 'webp';
    else if (contentType.includes('webm')) ext = 'webm';
    else if (contentType.includes('ogg')) ext = 'ogg';
    else if (contentType.includes('wav')) ext = 'wav';
    else if (contentType.includes('mp4')) ext = 'm4a';
    else if (contentType.includes('mpeg')) ext = 'mp3';
    else if (contentType.includes('aac')) ext = 'aac';

    return { bytes, contentType, ext };
  } catch {
    return null;
  }
}

export function isDataMediaUrl(value: string): boolean {
  return typeof value === 'string' && value.startsWith('data:');
}

export async function uploadMediaWithStorageFallback(params: {
  storagePathPrefix: string;
  value: string;
  timeoutMs?: number;
}): Promise<string> {
  const trimmed = (params.value || '').trim();
  if (!trimmed) return '';
  if (isValidFirebaseStorageUrl(trimmed)) return trimmed;
  if (!isDataMediaUrl(trimmed)) return trimmed;

  const parsed = parseDataUrlToBytes(trimmed);
  if (!parsed) return trimmed;

  const safePrefix = params.storagePathPrefix.replace(/^\/+|[^a-zA-Z0-9/_-]/g, '');
  const objectPath = `${safePrefix}.${parsed.ext}`;
  const timeoutMs = params.timeoutMs ?? DEFAULT_STORAGE_TIMEOUT_MS;

  try {
    const storageRef = ref(storage, objectPath);
    const uploadTask = (async () => {
      await uploadBytes(storageRef, parsed.bytes, {
        contentType: parsed.contentType,
        cacheControl: 'public, max-age=31536000',
      });
      return getDownloadURL(storageRef);
    })();

    const timerPromise = new Promise<never>((_, reject) => {
      window.setTimeout(() => reject(new Error('Storage upload timeout')), timeoutMs);
    });

    const downloadUrl = await Promise.race([uploadTask, timerPromise]);
    if (isValidFirebaseStorageUrl(downloadUrl)) {
      return downloadUrl;
    }
    return trimmed;
  } catch {
    // Clean fallback to bounded compressed data URL when Firebase Storage bucket/rules are unavailable
    return trimmed;
  }
}

function makeMediaSuffix(index = 0): string {
  const rand = Math.random().toString(36).slice(2, 7);
  return `${Date.now().toString(36)}_${index}_${rand}`;
}

export async function uploadCnicSidePhoto(params: {
  uid: string;
  side: 'front' | 'back';
  dataUrl: string;
}): Promise<string> {
  return uploadMediaWithStorageFallback({
    storagePathPrefix: `users/${params.uid}/kyc/cnic_${params.side}_${makeMediaSuffix(0)}`,
    value: params.dataUrl,
  });
}

export async function uploadWorkerCredentialPhoto(params: {
  uid: string;
  credId: string;
  dataUrl: string;
}): Promise<string> {
  return uploadMediaWithStorageFallback({
    storagePathPrefix: `users/${params.uid}/credentials/${params.credId}_${makeMediaSuffix(0)}`,
    value: params.dataUrl,
  });
}

export async function uploadJobIssuePhotos(params: {
  jobId: string;
  photos: string[];
}): Promise<string[]> {
  return Promise.all(
    params.photos.map((photo, idx) =>
      uploadMediaWithStorageFallback({
        storagePathPrefix: `jobs/${params.jobId}/issue_${makeMediaSuffix(idx)}`,
        value: photo,
      })
    )
  );
}

export async function uploadJobCompletionPhotos(params: {
  jobId: string;
  photos: string[];
}): Promise<string[]> {
  return Promise.all(
    params.photos.map((photo, idx) =>
      uploadMediaWithStorageFallback({
        storagePathPrefix: `jobs/${params.jobId}/completion_${makeMediaSuffix(idx)}`,
        value: photo,
      })
    )
  );
}

export async function uploadJobVoiceNote(params: {
  jobId: string;
  dataUrl: string;
}): Promise<string> {
  return uploadMediaWithStorageFallback({
    storagePathPrefix: `jobs/${params.jobId}/voice_${makeMediaSuffix(0)}`,
    value: params.dataUrl,
  });
}

export async function uploadInboxPhoto(params: {
  conversationId: string;
  messageId: string;
  dataUrl: string;
}): Promise<string> {
  return uploadMediaWithStorageFallback({
    storagePathPrefix: `conversations/${params.conversationId}/photo_${params.messageId}`,
    value: params.dataUrl,
  });
}

export async function uploadInboxVoiceNote(params: {
  conversationId: string;
  messageId: string;
  dataUrl: string;
}): Promise<string> {
  return uploadMediaWithStorageFallback({
    storagePathPrefix: `conversations/${params.conversationId}/voice_${params.messageId}`,
    value: params.dataUrl,
  });
}
