import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  Download,
  Lock,
  Receipt,
  Wallet,
} from 'lucide-react';
import { lazy, Suspense, useState } from 'react';
import { confirmJobPaid } from '../services/firestoreService';
import type { PaymentMethod, ServiceJob, WorkerProfile } from '../types/kaam';
import {
  buildPeriodEarningsReport,
  canViewPrivateWorkerEarnings,
  computeWeeklyWorkerEarnings,
  formatCurrencyRs,
  formatPeriodEarningsCsv,
  getJobCompletionTimestampMs,
  getJobServiceDisplayName,
  PAYMENT_METHOD_LABELS,
} from '../utils/kaamLogic';
import { JobReceiptModal } from './JobReceiptModal';
import type { EarningsTimeframeMode } from './WorkerEarningsCharts';

const WorkerEarningsCharts = lazy(() =>
  import('./WorkerEarningsCharts').then((m) => ({ default: m.WorkerEarningsCharts }))
);

interface WorkerMyEarningsTabProps {
  workerProfile: WorkerProfile | null;
  currentUserId?: string | null;
  assignedJobs: ServiceJob[];
  onSwitchToWorkerMode: () => void;
}

export function WorkerMyEarningsTab({
  workerProfile,
  currentUserId,
  assignedJobs,
  onSwitchToWorkerMode,
}: WorkerMyEarningsTabProps) {
  const [confirmingJobId, setConfirmingJobId] = useState<string | null>(null);
  const [paymentMethodByJob, setPaymentMethodByJob] = useState<Record<string, PaymentMethod>>({});
  const [actionError, setActionError] = useState('');
  const [receiptJob, setReceiptJob] = useState<ServiceJob | null>(null);
  const [timeframe, setTimeframe] = useState<EarningsTimeframeMode>('daily-7');

  if (!workerProfile) {
    return (
      <section
        data-testid="my-earnings-setup-prompt"
        className="bg-white border border-slate-200 rounded-2xl p-8 max-w-2xl mx-auto text-center space-y-4"
      >
        <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center mx-auto">
          <Wallet className="w-6 h-6" />
        </div>
        <div className="space-y-1.5">
          <h2 className="text-xl font-bold text-slate-900">
            Create Your Worker Profile to Track Earnings
          </h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
            Once your skilled worker profile is set up, this tab displays your weekly earnings chart,
            completed jobs summary, and pending customer payments.
          </p>
        </div>
        <button
          type="button"
          onClick={onSwitchToWorkerMode}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold transition-colors"
        >
          <span>Open Worker Mode Setup</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>
    );
  }

  if (!canViewPrivateWorkerEarnings(workerProfile.uid, currentUserId)) {
    return null;
  }

  const weekly = computeWeeklyWorkerEarnings(assignedJobs);
  const activePeriodReport = buildPeriodEarningsReport(assignedJobs, timeframe);

  const handleDownloadPeriodReport = () => {
    const csvContent = formatPeriodEarningsCsv(activePeriodReport, workerProfile);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `kaam-earnings-${activePeriodReport.fileSlug}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleMarkPaid = async (jobId: string) => {
    setActionError('');
    setConfirmingJobId(jobId);
    try {
      await confirmJobPaid(jobId, {
        paymentMethod: paymentMethodByJob[jobId] || 'cash',
      });
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : 'Unable to confirm payment receipt.'
      );
    } finally {
      setConfirmingJobId(null);
    }
  };

  return (
    <div data-testid="worker-my-earnings-tab" className="space-y-6">
      {/* Header Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <Wallet className="w-5 h-5 text-teal-700 shrink-0" />
            <h2 className="text-xl font-bold text-slate-900">My Earnings</h2>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
              <Lock className="w-3.5 h-3.5 text-teal-700" />
              Private to {workerProfile.displayName}
            </span>
          </div>
          <p className="text-xs text-slate-600">
            Showing {activePeriodReport.periodLabel} · Track completed jobs, weekly payouts, and
            pending customer payments.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            data-testid="download-earnings-report-btn"
            aria-label={`Download Report (${activePeriodReport.periodLabel} CSV)`}
            onClick={handleDownloadPeriodReport}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:border-teal-700 text-xs font-semibold text-slate-800 transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 text-teal-700" />
            Download Report
          </button>
          <button
            type="button"
            onClick={onSwitchToWorkerMode}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <Briefcase className="w-3.5 h-3.5" />
            Browse Open Jobs
          </button>
        </div>
      </div>

      {/* 3 Primary Weekly KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-teal-200 rounded-2xl p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-medium text-teal-800">
            <span>Total Earnings This Week</span>
            <Wallet className="w-4 h-4 text-teal-700" />
          </div>
          <p
            data-testid="earnings-tab-weekly-total"
            className="text-2xl sm:text-3xl font-bold font-mono-tabular text-teal-950"
          >
            {formatCurrencyRs(weekly.weekPaidEarnings)}
          </p>
          <p className="text-xs text-slate-600">
            From <span className="font-mono-tabular font-semibold">{weekly.weekPaidJobsCount}</span>{' '}
            paid {weekly.weekPaidJobsCount === 1 ? 'job' : 'jobs'} · All-time:{' '}
            <span className="font-mono-tabular font-semibold text-teal-800">
              {formatCurrencyRs(weekly.allTimePaidEarnings)}
            </span>
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-600">
            <span>Completed Jobs (7 Days)</span>
            <CheckCircle2 className="w-4 h-4 text-teal-700" />
          </div>
          <p
            data-testid="earnings-tab-weekly-completed-count"
            className="text-2xl sm:text-3xl font-bold font-mono-tabular text-slate-900"
          >
            {weekly.weekCompletedJobsCount}
          </p>
          <p className="text-xs text-slate-600">
            Total completed:{' '}
            <span className="font-mono-tabular font-semibold text-slate-900">
              {weekly.allTimeCompletedJobsCount}
            </span>{' '}
            · In progress:{' '}
            <span className="font-mono-tabular font-semibold text-slate-900">
              {weekly.activeJobsCount}
            </span>
          </p>
        </div>

        <div
          className={`bg-white rounded-2xl p-5 space-y-1.5 border ${
            weekly.allTimePendingPayments > 0 ? 'border-amber-300' : 'border-slate-200'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-medium text-amber-900">
            <span>Pending Payments</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <p
            data-testid="earnings-tab-pending-payments"
            className="text-2xl sm:text-3xl font-bold font-mono-tabular text-amber-900"
          >
            {formatCurrencyRs(weekly.allTimePendingPayments)}
          </p>
          <p className="text-xs text-slate-600">
            <span className="font-mono-tabular font-semibold">
              {weekly.allTimeUnpaidJobsCount}
            </span>{' '}
            completed {weekly.allTimeUnpaidJobsCount === 1 ? 'job' : 'jobs'} awaiting confirmation
            {weekly.weekPendingPayments > 0 && (
              <>
                {' '}
                (this week:{' '}
                <span className="font-mono-tabular font-semibold">
                  {formatCurrencyRs(weekly.weekPendingPayments)}
                </span>
                )
              </>
            )}
          </p>
        </div>
      </div>

      {/* Recharts Daily & Weekly Performance Charts */}
      <Suspense
        fallback={
          <div className="bg-white border border-slate-200 rounded-2xl p-6 h-80 animate-pulse" />
        }
      >
        <WorkerEarningsCharts
          assignedJobs={assignedJobs}
          timeframe={timeframe}
          onTimeframeChange={setTimeframe}
        />
      </Suspense>

      {actionError && (
        <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5">
          {actionError}
        </p>
      )}

      {/* Pending Payments Action Queue + Recent Completed Jobs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section
          aria-label="Pending customer payments"
          className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-base font-bold text-slate-900">
              Pending Payments ({weekly.pendingJobs.length})
            </h3>
            <span className="font-mono-tabular text-xs font-bold text-amber-800">
              {formatCurrencyRs(weekly.allTimePendingPayments)}
            </span>
          </div>

          {weekly.pendingJobs.length === 0 ? (
            <div className="p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 text-xs text-slate-600">
              All completed jobs have confirmed payments. Any newly completed job awaiting
              settlement appears here.
            </div>
          ) : (
            <div className="space-y-3">
              {weekly.pendingJobs.map((job) => {
                const amount = job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice;
                return (
                  <div
                    key={job.id}
                    className="p-3.5 rounded-xl bg-[#FAFAF9] border border-amber-200 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900 truncate">{job.title}</p>
                        <p className="text-[11px] text-slate-600">
                          {job.customerName} · {job.area}, {job.city}
                        </p>
                      </div>
                      <span className="font-mono-tabular text-sm font-bold text-amber-900 shrink-0">
                        {formatCurrencyRs(amount)}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        aria-label={`Payment method for ${job.title}`}
                        value={paymentMethodByJob[job.id] || job.paymentMethod || 'cash'}
                        onChange={(e) =>
                          setPaymentMethodByJob((prev) => ({
                            ...prev,
                            [job.id]: e.target.value as PaymentMethod,
                          }))
                        }
                        className="px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                      >
                        {(Object.keys(PAYMENT_METHOD_LABELS) as PaymentMethod[]).map((method) => (
                          <option key={method} value={method}>
                            {PAYMENT_METHOD_LABELS[method]}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        disabled={confirmingJobId === job.id}
                        onClick={() => handleMarkPaid(job.id)}
                        className="flex-1 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-60 whitespace-nowrap"
                      >
                        {confirmingJobId === job.id ? 'Saving...' : 'Mark Paid'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section
          aria-label="Recent completed jobs ledger"
          className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-base font-bold text-slate-900">
              Completed Jobs Ledger ({weekly.recentCompletedJobs.length})
            </h3>
            <span className="text-xs text-slate-500">Latest completions</span>
          </div>

          {weekly.recentCompletedJobs.length === 0 ? (
            <div className="p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 text-xs text-slate-600">
              No completed jobs yet. Completed jobs with verified arrival PINs and agreed Rupee
              totals appear here with downloadable receipts.
            </div>
          ) : (
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
              {weekly.recentCompletedJobs.slice(0, 8).map((job) => {
                const amount = job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice;
                const isPaid = (job.paymentStatus || 'unpaid') === 'paid';
                const completedMs = getJobCompletionTimestampMs(job);
                const dateLabel = completedMs
                  ? new Date(completedMs).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })
                  : 'Completed';

                return (
                  <div
                    key={job.id}
                    className="p-3.5 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5 min-w-0">
                      <div className="text-[11px] text-slate-500 flex flex-wrap items-center gap-1.5">
                        <span className="font-semibold text-teal-800">
                          {getJobServiceDisplayName(job)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{dateLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{PAYMENT_METHOD_LABELS[job.paymentMethod || 'cash']}</span>
                      </div>
                      <p className="text-xs font-bold text-slate-900 truncate">{job.title}</p>
                      <p className="text-[11px] text-slate-600">
                        {job.customerName} · {job.area}, {job.city}
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="text-sm font-bold font-mono-tabular text-slate-900">
                        {formatCurrencyRs(amount)}
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border ${
                          isPaid
                            ? 'bg-teal-50 border-teal-200 text-teal-800'
                            : 'bg-amber-50 border-amber-200 text-amber-900'
                        }`}
                      >
                        {isPaid ? 'Paid' : 'Pending'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setReceiptJob(job)}
                        aria-label={`View receipt for ${job.title}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAFAF9] border border-slate-200 hover:border-teal-700 text-[11px] font-semibold text-slate-700"
                      >
                        <Receipt className="w-3 h-3 text-teal-700" />
                        Receipt
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {receiptJob && <JobReceiptModal job={receiptJob} onClose={() => setReceiptJob(null)} />}
    </div>
  );
}
