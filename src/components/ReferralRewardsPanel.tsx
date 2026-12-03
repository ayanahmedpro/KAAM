import { Check, Copy, Gift, Share2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type { ReferralClaim, UserAccount } from '../types/kaam';
import { formatCurrencyRs, normalizeReferralCode, REFERRAL_BONUS_PKR } from '../utils/kaamLogic';

interface ReferralRewardsPanelProps {
  userAccount: UserAccount;
  referralsEarned: ReferralClaim[];
  onClaimCode: (code: string) => Promise<{ ok: boolean; message: string }>;
}

export function ReferralRewardsPanel({
  userAccount,
  referralsEarned,
  onClaimCode,
}: ReferralRewardsPanelProps) {
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [claimCodeInput, setClaimCodeInput] = useState('');
  const [claiming, setClaiming] = useState(false);
  const [claimFeedback, setClaimFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const referralCode = userAccount.referralCode || '';
  const inviteUrl =
    typeof window !== 'undefined' && referralCode
      ? `${window.location.origin}/signup?ref=${referralCode}`
      : '';

  const totalBonusPkr =
    (userAccount.referralCreditPkr || 0) + referralsEarned.length * REFERRAL_BONUS_PKR;

  const handleCopy = async (text: string, type: 'code' | 'link') => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'code') {
        setCopiedCode(true);
        window.setTimeout(() => setCopiedCode(false), 2000);
      } else {
        setCopiedLink(true);
        window.setTimeout(() => setCopiedLink(false), 2000);
      }
    } catch {
      // Clipboard fallback unavailable
    }
  };

  const handleClaimSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setClaimFeedback(null);
    setClaiming(true);
    try {
      const res = await onClaimCode(claimCodeInput);
      setClaimFeedback(res);
      if (res.ok) setClaimCodeInput('');
    } finally {
      setClaiming(false);
    }
  };

  return (
    <section
      aria-label="Referral rewards and invite bonuses"
      className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center shrink-0">
            <Gift className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Invite &amp; Earn Referral Credits</h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Share your code with neighbors or skilled technicians. When they join and verify, both
              of you earn {formatCurrencyRs(REFERRAL_BONUS_PKR)} in referral credit.
            </p>
          </div>
        </div>
        <div className="text-left sm:text-right shrink-0">
          <p className="text-xs text-slate-500">Total Credits Earned</p>
          <p className="text-xl font-bold font-mono-tabular text-teal-800">
            {formatCurrencyRs(totalBonusPkr)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-2.5">
          <p className="text-xs font-semibold text-slate-700">Your Personal Referral Code</p>
          <div className="flex items-center gap-2">
            <code className="flex-1 px-3 py-2 rounded-lg bg-white border border-slate-200 text-sm font-bold font-mono-tabular text-teal-900 tracking-wider">
              {referralCode || 'Generating...'}
            </code>
            <button
              type="button"
              disabled={!referralCode}
              onClick={() => void handleCopy(referralCode, 'code')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-50"
            >
              {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedCode ? 'Copied' : 'Copy Code'}
            </button>
          </div>
          {inviteUrl && (
            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-[11px] text-slate-500 truncate">{inviteUrl}</span>
              <button
                type="button"
                onClick={() => void handleCopy(inviteUrl, 'link')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-slate-700 hover:border-teal-700 shrink-0"
              >
                {copiedLink ? <Check className="w-3 h-3 text-teal-700" /> : <Share2 className="w-3 h-3" />}
                {copiedLink ? 'Link Copied' : 'Copy Invite Link'}
              </button>
            </div>
          )}
        </div>

        <div className="p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-2.5">
          {userAccount.referredByCode ? (
            <div className="space-y-1">
              <p className="text-xs font-semibold text-teal-800">Welcome Referral Bonus Applied</p>
              <p className="text-sm font-bold text-slate-900">
                Code {userAccount.referredByCode} · +{formatCurrencyRs(REFERRAL_BONUS_PKR)} Credit
              </p>
              <p className="text-xs text-slate-600">
                Your referral reward is recorded on your verified Kaam account.
              </p>
            </div>
          ) : (
            <form onSubmit={handleClaimSubmit} className="space-y-2">
              <label htmlFor="claim-ref-code" className="block text-xs font-semibold text-slate-700">
                Invited by a friend? Claim {formatCurrencyRs(REFERRAL_BONUS_PKR)} Bonus
              </label>
              <div className="flex gap-2">
                <input
                  id="claim-ref-code"
                  type="text"
                  maxLength={12}
                  value={claimCodeInput}
                  onChange={(e) => setClaimCodeInput(normalizeReferralCode(e.target.value))}
                  placeholder="Enter code (e.g. KAAMAYAN12)"
                  className="flex-1 px-3 py-2 text-xs font-mono-tabular bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-700 uppercase"
                />
                <button
                  type="submit"
                  disabled={claiming || claimCodeInput.trim().length < 4}
                  className="px-3.5 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-50 whitespace-nowrap"
                >
                  {claiming ? 'Applying...' : 'Claim Bonus'}
                </button>
              </div>
              {claimFeedback && (
                <p
                  role={claimFeedback.ok ? 'status' : 'alert'}
                  className={`text-xs ${claimFeedback.ok ? 'text-teal-800' : 'text-rose-700'}`}
                >
                  {claimFeedback.message}
                </p>
              )}
            </form>
          )}
        </div>
      </div>

      {referralsEarned.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-700">
            Neighbors &amp; Workers Joined via Your Code ({referralsEarned.length})
          </p>
          <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-[#FAFAF9]">
            {referralsEarned.map((claim) => (
              <div
                key={claim.referredUid}
                className="px-4 py-2.5 flex items-center justify-between text-xs"
              >
                <span className="font-semibold text-slate-800">{claim.referredName}</span>
                <span className="font-mono-tabular font-semibold text-teal-800">
                  +{formatCurrencyRs(claim.bonusPkr)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
