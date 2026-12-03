import { BadgeCheck, Clock, AlertCircle, Shield } from 'lucide-react';
import type { WorkerProfile } from '../types/kaam';
import { getWorkerVerificationBadgeInfo, isWorkerVerifiedBadge } from '../utils/kaamLogic';

interface VerifiedWorkerBadgeProps {
  worker:
    | Pick<
        WorkerProfile,
        | 'isVerified'
        | 'verificationBadgeStatus'
        | 'certificationTitle'
        | 'verificationDocCount'
        | 'verificationFeedback'
      >
    | null
    | undefined;
  size?: 'xs' | 'sm' | 'md';
  showCertificationTitle?: boolean;
  showNonVerifiedStatus?: boolean;
}

export function VerifiedWorkerBadge({
  worker,
  size = 'sm',
  showCertificationTitle = false,
  showNonVerifiedStatus = false,
}: VerifiedWorkerBadgeProps) {
  const verified = isWorkerVerifiedBadge(worker);
  const info = getWorkerVerificationBadgeInfo(worker);

  if (!verified && !showNonVerifiedStatus) {
    return null;
  }

  if (verified) {
    const sizeClass =
      size === 'xs'
        ? 'px-1.5 py-0.5 text-[10px] gap-1'
        : size === 'md'
          ? 'px-2.5 py-1 text-xs gap-1.5'
          : 'px-2 py-0.5 text-[11px] gap-1';
    const iconSize = size === 'xs' ? 'w-3 h-3' : size === 'md' ? 'w-3.5 h-3.5' : 'w-3 h-3';

    return (
      <span
        className={`inline-flex items-center rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold ${sizeClass}`}
        title={info.detailText}
        aria-label={
          info.certificationTitle
            ? `Verified worker (${info.certificationTitle})`
            : 'Verified worker credentials on file'
        }
      >
        <BadgeCheck className={`${iconSize} text-emerald-700 shrink-0`} />
        <span>Verified</span>
        {showCertificationTitle && info.certificationTitle ? (
          <span className="text-emerald-700 font-medium truncate max-w-[180px]">
            · {info.certificationTitle}
          </span>
        ) : null}
      </span>
    );
  }

  // Non-verified self-view status badge (used on Worker Portal / Profile / Admin)
  const toneClass =
    info.status === 'pending'
      ? 'bg-amber-50 border-amber-200 text-amber-900'
      : info.status === 'rejected'
        ? 'bg-rose-50 border-rose-200 text-rose-800'
        : 'bg-slate-100 border-slate-200 text-slate-700';

  const Icon =
    info.status === 'pending' ? Clock : info.status === 'rejected' ? AlertCircle : Shield;

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[11px] font-semibold ${toneClass}`}
      title={info.detailText}
    >
      <Icon className="w-3 h-3 shrink-0" />
      <span>{info.shortLabel}</span>
    </span>
  );
}
