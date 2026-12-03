import { Award, Building2, CheckCircle2, Crown, Lock, ShieldCheck, Trophy, Zap } from 'lucide-react';
import type { ServiceJob } from '../types/kaam';
import { computeKaamRewardsProgress, type KaamRewardBadge } from '../utils/kaamLogic';

interface KaamRewardsPanelProps {
  completedJobs: ServiceJob[];
  userName?: string;
}

function getBadgeIcon(iconName: string, isUnlocked: boolean) {
  const className = `w-5 h-5 ${isUnlocked ? 'text-amber-500' : 'text-slate-400'}`;
  switch (iconName) {
    case 'ShieldCheck':
      return <ShieldCheck className={className} />;
    case 'Crown':
      return <Crown className={className} />;
    case 'Trophy':
      return <Trophy className={className} />;
    case 'Building2':
      return <Building2 className={className} />;
    default:
      return <Award className={className} />;
  }
}

export function KaamRewardsPanel({ completedJobs, userName = 'Member' }: KaamRewardsPanelProps) {
  const rewards = computeKaamRewardsProgress(completedJobs);
  const unlockedCount = rewards.badges.filter((b) => b.isUnlocked).length;

  return (
    <div
      data-testid="kaam-rewards-panel"
      className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 shrink-0">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Kaam Rewards &amp; Badges</h3>
            <p className="text-xs text-slate-500">
              {userName} · {rewards.completedJobCount} completed jobs · {unlockedCount} of{' '}
              {rewards.badges.length} badges unlocked
            </p>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 border border-amber-300 text-xs font-extrabold font-mono-tabular">
          {unlockedCount} / {rewards.badges.length} Unlocked
        </span>
      </div>

      {/* Progress Bar & Milestone Status */}
      <div className="p-3.5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-800">
          <div className="flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>
              {rewards.nextMilestone
                ? `Next Milestone: ${rewards.nextMilestone.title} (${rewards.completedJobCount}/${rewards.nextMilestone.requiredCompletedJobs} jobs)`
                : 'All Milestone Badges Unlocked!'}
            </span>
          </div>
          <span className="font-mono-tabular text-teal-800">{rewards.progressPercent}%</span>
        </div>
        <div className="h-2.5 w-full bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-amber-500 rounded-full transition-all duration-500"
            style={{ width: `${rewards.progressPercent}%` }}
          />
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {rewards.badges.map((badge: KaamRewardBadge) => (
          <div
            key={badge.id}
            className={`p-3.5 rounded-xl border flex items-start gap-3 transition-colors ${
              badge.isUnlocked
                ? 'bg-amber-50/40 border-amber-200'
                : 'bg-[#FAFAF9] border-slate-200 opacity-75'
            }`}
          >
            <div
              className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${
                badge.isUnlocked ? 'bg-amber-100 border-amber-300' : 'bg-slate-100 border-slate-300'
              }`}
            >
              {getBadgeIcon(badge.iconName, badge.isUnlocked)}
            </div>
            <div className="space-y-1 min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1">
                <p className="text-xs font-bold text-slate-900 truncate">{badge.title}</p>
                {badge.isUnlocked ? (
                  <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 shrink-0">
                    <CheckCircle2 className="w-3 h-3" />
                    Unlocked
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200 shrink-0">
                    <Lock className="w-2.5 h-2.5" />
                    {badge.requiredCompletedJobs} jobs
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-600 line-clamp-2">{badge.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
