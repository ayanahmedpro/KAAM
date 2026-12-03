import {
  ArrowRight,
  Banknote,
  BellRing,
  CheckCircle2,
  Clock,
  MessageSquare,
  Wrench,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { formatCurrencyRs, resolveLiveToastPresentation } from '../utils/kaamLogic';
import type { AppRoute } from './Navbar';

interface LiveNotificationToastsProps {
  navigate: (route: AppRoute, query?: string) => void;
}

export function LiveNotificationToasts({ navigate }: LiveNotificationToastsProps) {
  const {
    liveToastQueue,
    dismissLiveToast,
    clearLiveToasts,
    markBidNotificationsRead,
    markWorkerAlertRead,
  } = useAuth();
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted || liveToastQueue.length === 0) {
    return null;
  }

  const visibleToasts = liveToastQueue.slice(0, 3);
  const hiddenCount = Math.max(0, liveToastQueue.length - visibleToasts.length);

  return (
    <aside
      aria-label="Real-time job notifications"
      data-testid="live-notification-toasts"
      className="fixed z-50 top-20 left-3 right-3 sm:top-auto sm:bottom-5 sm:left-auto sm:right-5 sm:w-[400px] pointer-events-none flex flex-col gap-2.5"
    >
      {visibleToasts.map((toast) => {
        const meta = resolveLiveToastPresentation(toast);
        const iconToneClass =
          meta.tone === 'emerald'
            ? 'bg-emerald-50 text-emerald-700'
            : meta.tone === 'amber'
              ? 'bg-amber-50 text-amber-700'
              : 'bg-teal-50 text-teal-700';

        const categoryTextClass =
          meta.tone === 'emerald'
            ? 'text-emerald-800'
            : meta.tone === 'amber'
              ? 'text-amber-800'
              : 'text-teal-800';

        const ctaButtonClass =
          meta.tone === 'emerald'
            ? 'bg-emerald-700 hover:bg-emerald-800 text-white'
            : meta.tone === 'amber'
              ? 'bg-amber-700 hover:bg-amber-800 text-white'
              : 'bg-teal-700 hover:bg-teal-800 text-white';

        const IconComponent =
          toast.kind === 'worker_accepted_task' || toast.kind === 'bid_accepted'
            ? CheckCircle2
            : toast.kind === 'worker_offer_received'
              ? Banknote
              : toast.conversationId
                ? MessageSquare
                : toast.kind === 'worker_started_task'
                  ? Wrench
                  : BellRing;

        return (
          <div
            key={toast.id}
            role="status"
            aria-live="polite"
            data-testid={`live-toast-${toast.kind}`}
            className="pointer-events-auto animate-kaam-toast-in bg-white border border-slate-200 rounded-2xl shadow-lg p-3.5 sm:p-4 text-slate-900"
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${iconToneClass}`}
              >
                <IconComponent className="w-4 h-4" />
              </div>

              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider ${categoryTextClass}`}
                  >
                    {meta.categoryLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => dismissLiveToast(toast.id)}
                    aria-label="Dismiss notification"
                    className="w-7 h-7 -mr-1 -mt-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center transition-colors shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-sm font-bold text-slate-900 leading-snug">{toast.title}</p>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">{toast.body}</p>

                {(typeof toast.proposedPricePkr === 'number' && toast.proposedPricePkr > 0) ||
                (typeof toast.etaMinutes === 'number' && toast.etaMinutes > 0) ? (
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-xs text-slate-700 font-mono tabular-nums">
                    {typeof toast.proposedPricePkr === 'number' && toast.proposedPricePkr > 0 && (
                      <span className="font-semibold text-slate-900">
                        {formatCurrencyRs(toast.proposedPricePkr)}
                        {toast.isCounterBid &&
                        typeof toast.offeredPricePkr === 'number' &&
                        toast.offeredPricePkr > 0 ? (
                          <span className="font-sans font-normal text-slate-500 ml-1">
                            vs {formatCurrencyRs(toast.offeredPricePkr)}
                          </span>
                        ) : null}
                      </span>
                    )}
                    {typeof toast.etaMinutes === 'number' && toast.etaMinutes > 0 && (
                      <span className="inline-flex items-center gap-1 text-slate-600 font-sans">
                        <Clock className="w-3 h-3 text-slate-400" />
                        ~{toast.etaMinutes} min ETA
                      </span>
                    )}
                  </div>
                ) : null}

                <div className="pt-2 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (toast.jobId && toast.kind === 'worker_offer_received') {
                        markBidNotificationsRead(toast.jobId);
                      }
                      void markWorkerAlertRead(toast.id);
                      dismissLiveToast(toast.id);
                      navigate(meta.targetRoute, meta.targetQuery);
                    }}
                    className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${ctaButtonClass}`}
                  >
                    {meta.actionLabel}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => dismissLiveToast(toast.id)}
                    className="px-2.5 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800 whitespace-nowrap shrink-0 transition-colors"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {hiddenCount > 0 && (
        <div className="pointer-events-auto flex items-center justify-between bg-slate-900 text-white text-xs rounded-xl px-3.5 py-2 shadow-md">
          <span>
            +{hiddenCount} more live update{hiddenCount === 1 ? '' : 's'}
          </span>
          <button
            type="button"
            onClick={clearLiveToasts}
            className="font-semibold text-slate-200 hover:text-white underline underline-offset-2 whitespace-nowrap"
          >
            Clear all
          </button>
        </div>
      )}
    </aside>
  );
}
