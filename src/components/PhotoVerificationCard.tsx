import { AlertCircle, Camera, CheckCircle2, HelpCircle, Loader2, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { saveJobPhotoVerification } from '../services/firestoreService';
import type { ServiceJob } from '../types/kaam';
import { normalizePhotoVerificationResult } from '../utils/kaamLogic';

interface PhotoVerificationCardProps {
  job: ServiceJob;
  afterPhotos?: string[];
  emailVerified?: boolean;
}

export function PhotoVerificationCard({
  job,
  afterPhotos,
  emailVerified = true,
}: PhotoVerificationCardProps) {
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState('');
  const [localResult, setLocalResult] = useState<{
    verdict: 'looks_completed' | 'unclear' | 'doesnt_match';
    summary: string;
  } | null>(null);

  const beforePhotos = Array.isArray(job.issuePhotoDataUrls)
    ? job.issuePhotoDataUrls.filter((u) => typeof u === 'string' && u.startsWith('data:image/'))
    : [];
  const rawAfter = afterPhotos && afterPhotos.length > 0 ? afterPhotos : job.completionPhotoDataUrls || [];
  const effectiveAfterPhotos = Array.isArray(rawAfter)
    ? rawAfter.filter((u) => typeof u === 'string' && u.startsWith('data:image/'))
    : [];

  const activeVerdict = localResult?.verdict || job.photoVerificationVerdict;
  const activeSummary = localResult?.summary || job.photoVerificationSummary;
  const hasBothPhotoSets = beforePhotos.length > 0 && effectiveAfterPhotos.length > 0;

  const handleVerifyPhotos = async () => {
    if (!hasBothPhotoSets || verifying) return;
    if (!emailVerified) {
      setError('Verify your email first to run and save AI photo verification.');
      return;
    }

    setError('');
    setVerifying(true);
    try {
      const response = await fetch('/api/kaam-ai/verify-work', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobId: job.id,
          title: job.title,
          serviceType: job.serviceType,
          description: job.description || '',
          scopeItems: job.scopeItems || [],
          beforePhotos: beforePhotos.slice(0, 2),
          afterPhotos: effectiveAfterPhotos.slice(0, 2),
        }),
      });
      const text = await response.text();
      let json: {
        ok?: boolean;
        verdict?: string;
        summary?: string;
        error?: string;
      };
      try {
        json = JSON.parse(text) as typeof json;
      } catch {
        throw new Error(text.trim().startsWith('<') ? 'Service is starting up. Please tap Retry.' : text.slice(0, 180) || 'Could not verify photos.');
      }
      if (!response.ok || !json.ok) {
        throw new Error(json.error || 'Could not verify Before & After photos right now.');
      }

      const normalized = normalizePhotoVerificationResult(json.verdict, json.summary);
      setLocalResult(normalized);
      await saveJobPhotoVerification({
        jobId: job.id,
        verdict: normalized.verdict,
        summary: normalized.summary,
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to run Kaam AI Before & After photo verification.'
      );
    } finally {
      setVerifying(false);
    }
  };

  const verdictStyle =
    activeVerdict === 'looks_completed'
      ? {
          box: 'bg-teal-50/80 border-teal-200 text-teal-950',
          label: 'Looks Completed',
          icon: <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />,
        }
      : activeVerdict === 'doesnt_match'
        ? {
            box: 'bg-rose-50/80 border-rose-200 text-rose-950',
            label: 'Does Not Match Task',
            icon: <AlertCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />,
          }
        : {
            box: 'bg-amber-50/80 border-amber-200 text-amber-950',
            label: 'Unclear · Needs Closer Photo',
            icon: <HelpCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />,
          };

  return (
    <div
      data-testid={`photo-verification-card-${job.id}`}
      className="p-3.5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-2.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
          <Camera className="w-4 h-4 text-teal-700 shrink-0" />
          <span>Before &amp; After Photo Verification (Kaam AI)</span>
        </div>
        <span className="text-[11px] font-mono-tabular text-slate-600">
          Before: {beforePhotos.length} · After: {effectiveAfterPhotos.length}
        </span>
      </div>

      {activeVerdict && (
        <div
          data-testid={`photo-verification-result-${job.id}`}
          className={`p-3 rounded-lg border text-xs flex items-start gap-2 ${verdictStyle.box}`}
        >
          {verdictStyle.icon}
          <div className="space-y-0.5">
            <span className="block font-bold">{verdictStyle.label}</span>
            {activeSummary && <p className="leading-relaxed">{activeSummary}</p>}
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[11px] text-slate-600">
          {hasBothPhotoSets
            ? 'Compare starting Before photo against After completion photo using Kaam AI.'
            : 'Requires at least 1 Before issue photo and 1 After completion photo to verify.'}
        </p>

        <button
          type="button"
          data-testid={`verify-photos-btn-${job.id}`}
          disabled={!hasBothPhotoSets || verifying}
          onClick={() => void handleVerifyPhotos()}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 disabled:opacity-50 transition-colors"
        >
          {verifying ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Verifying Photos...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-3.5 h-3.5" />
              <span>{activeVerdict ? 'Re-Verify Before & After' : 'Verify Before & After Photos'}</span>
            </>
          )}
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2"
        >
          <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
