import { isValidCnicImageDataUrl, isValidTaskPhotoDataUrl } from './kaamLogic';

const MAX_CNIC_DATA_URL_LENGTH = 320000;
const MAX_TASK_PHOTO_DATA_URL_LENGTH = 115000;
const ACCEPTED_IMAGE_TYPES = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp']);

function readFileAsImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Could not decode image file. Please select a valid JPG, PNG, or WebP photo.'));
    };
    img.src = objectUrl;
  });
}

export async function compressCnicImageFile(file: File): Promise<string> {
  if (!file || !ACCEPTED_IMAGE_TYPES.has(file.type.toLowerCase())) {
    throw new Error('Please upload a JPG, PNG, or WebP image for your CNIC.');
  }

  if (file.size > 15 * 1024 * 1024) {
    throw new Error('Selected image is too large (max 15 MB). Please choose a smaller photo.');
  }

  const img = await readFileAsImage(file);
  const attempts: Array<{ maxDim: number; quality: number }> = [
    { maxDim: 720, quality: 0.72 },
    { maxDim: 600, quality: 0.6 },
    { maxDim: 480, quality: 0.5 },
  ];

  for (const { maxDim, quality } of attempts) {
    const scale = Math.min(1, maxDim / Math.max(img.width || maxDim, img.height || maxDim));
    const targetWidth = Math.max(120, Math.round((img.width || maxDim) * scale));
    const targetHeight = Math.max(80, Math.round((img.height || maxDim) * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Image processing is not supported in this browser.');
    }

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, targetWidth, targetHeight);
    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

    const dataUrl = canvas.toDataURL('image/jpeg', quality);
    if (dataUrl.length <= MAX_CNIC_DATA_URL_LENGTH && isValidCnicImageDataUrl(dataUrl)) {
      return dataUrl;
    }
  }

  throw new Error('Could not compress CNIC image under size limit. Please choose a clearer, cropped photo.');
}

export async function compressTaskPhotoFile(file: File): Promise<string> {
  if (!file || !ACCEPTED_IMAGE_TYPES.has(file.type.toLowerCase())) {
    throw new Error('Please upload a JPG, PNG, or WebP photo.');
  }

  if (file.size > 15 * 1024 * 1024) {
    throw new Error('Selected photo is too large (max 15 MB). Please choose a smaller photo.');
  }

  const img = await readFileAsImage(file);
  const attempts: Array<{ maxDim: number; quality: number }> = [
    { maxDim: 800, quality: 0.72 },
    { maxDim: 680, quality: 0.62 },
    { maxDim: 600, quality: 0.55 },
  ];

  for (const { maxDim, quality } of attempts) {
    const scale = Math.min(1, maxDim / Math.max(img.width || maxDim, img.height || maxDim));
    const targetWidth = Math.max(120, Math.round((img.width || maxDim) * scale));
    const targetHeight = Math.max(80, Math.round((img.height || maxDim) * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Image processing is not supported in this browser.');
    }

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, targetWidth, targetHeight);
    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

    const dataUrl = canvas.toDataURL('image/jpeg', quality);
    if (dataUrl.length <= MAX_TASK_PHOTO_DATA_URL_LENGTH && isValidTaskPhotoDataUrl(dataUrl)) {
      return dataUrl;
    }
  }

  throw new Error('Could not compress task photo under 115 KB. Please pick a simpler or smaller image.');
}

export function formatDataUrlSizeKb(dataUrl: string): string {
  if (!dataUrl) return '0 KB';
  if (/^https:\/\//i.test(dataUrl)) return 'Cloud Storage';
  const base64Part = dataUrl.split(',')[1] || '';
  const approxBytes = Math.round((base64Part.length * 3) / 4);
  return `${Math.max(1, Math.round(approxBytes / 1024))} KB`;
}

export function createSampleRepairPhotoDataUrl(label = 'Repair Inspection Photo'): string {
  const canvas = document.createElement('canvas');
  canvas.width = 480;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas preview is unavailable in this browser.');
  }

  ctx.fillStyle = '#F0FDFA';
  ctx.fillRect(0, 0, 480, 320);

  ctx.strokeStyle = '#0F766E';
  ctx.lineWidth = 4;
  ctx.strokeRect(14, 14, 452, 292);

  ctx.fillStyle = '#0F766E';
  ctx.fillRect(36, 40, 408, 44);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('KAAM REPAIR PHOTO PLACEHOLDER', 52, 68);

  // Simple visual illustration: pipe + wrench outline
  ctx.fillStyle = '#CCFBF1';
  ctx.fillRect(36, 102, 408, 140);

  ctx.fillStyle = '#115E59';
  ctx.fillRect(76, 156, 200, 26);
  ctx.fillRect(250, 128, 32, 82);
  ctx.fillStyle = '#D97706';
  ctx.beginPath();
  ctx.arc(348, 169, 30, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#0F172A';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText(label.slice(0, 40), 36, 272);
  ctx.fillStyle = '#475569';
  ctx.font = '13px sans-serif';
  ctx.fillText('Attached directly in Kaam Inbox chat stream', 36, 294);

  const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
  if (!isValidTaskPhotoDataUrl(dataUrl)) {
    throw new Error('Could not generate valid sample repair photo.');
  }
  return dataUrl;
}

