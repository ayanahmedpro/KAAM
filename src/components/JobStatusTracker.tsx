import { Check, Clock, Wrench, XCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { JobStatus } from '../types/kaam';
import { getStatusStepIndex } from '../utils/kaamLogic';

interface JobStatusTrackerProps {
  status: JobStatus;
}

export function JobStatusTracker({ status }: JobStatusTrackerProps) {
  const { t } = useLanguage();

  if (status === 'cancelled') {
    return (
      <div
        aria-label="Job status: Cancelled"
        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-800"
      >
        <XCircle className="w-4 h-4 shrink-0" />
        <span>{t.statusCancelled}</span>
      </div>
    );
  }

  const activeStep = getStatusStepIndex(status);
  const steps = [
    { key: 'open', label: t.statusPending, icon: Clock },
    { key: 'accepted', label: t.statusAccepted, icon: Check },
    { key: 'in_progress', label: t.statusInProgress, icon: Wrench },
    { key: 'completed', label: t.statusCompleted, icon: Check },
  ];

  return (
    <div aria-label={`Service progress: ${steps[activeStep]?.label || 'Pending'}`} className="py-2">
      <div className="grid grid-cols-4 gap-1.5 items-start">
        {steps.map((step, index) => {
          const isCompleted = index < activeStep || (status === 'completed' && index === 3);
          const isCurrent = index === activeStep && status !== 'completed';
          const Icon = step.icon;

          return (
            <div key={step.key} className="relative flex flex-col items-center text-center gap-1.5">
              {/* Connector bar */}
              {index < steps.length - 1 && (
                <div
                  aria-hidden="true"
                  className={`hidden sm:block absolute top-3.5 left-[55%] w-[90%] h-0.5 ${
                    index < activeStep ? 'bg-teal-600' : 'bg-slate-200'
                  }`}
                />
              )}

              <div
                className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center border text-xs font-bold transition-colors ${
                  isCompleted
                    ? 'bg-teal-700 border-teal-700 text-white'
                    : isCurrent
                      ? 'bg-amber-50 border-amber-500 text-amber-800 ring-2 ring-amber-200'
                      : 'bg-[#FAFAF9] border-slate-300 text-slate-400'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
              </div>

              <span
                className={`text-[11px] leading-tight font-semibold ${
                  isCompleted
                    ? 'text-teal-800'
                    : isCurrent
                      ? 'text-amber-800'
                      : 'text-slate-400'
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
