import {
  CheckCircle2,
  Clock,
  Download,
  Lock,
  Receipt,
  Wallet,
} from 'lucide-react';
import { useState } from 'react';
import { confirmJobPaid } from '../services/firestoreService';
import type { PaymentMethod, ServiceJob, WorkerProfile } from '../types/kaam';
import {
  buildMonthlyEarningsReport,
  canViewPrivateWorkerEarnings,
  computeWorkerEarningsSummary,
  formatCurrencyRs,
  formatMonthlyEarningsCsv,
  getAvailableEarningsMonths,
  getJobCompletionTimestampMs,
  getJobServiceDisplayName,
  PAYMENT_METHOD_LABELS,
} from '../utils/kaamLogic';
import { JobReceiptModal } from './JobReceiptModal';

interface WorkerEarningsSummarySectionProps {
  workerProfile: WorkerProfile;
  currentUserId?: string | null;
  assignedJobs: ServiceJob[];
}

export function WorkerEarningsSummarySection({
  workerProfile,
  currentUserId,
  assignedJobs,
}: WorkerEarningsSummarySectionProps) {
  const monthOptions = getAvailableEarningsMonths(assignedJobs);
  const [selectedMonth, setSelectedMonth] = useState<string>(monthOptions[0]?.key || '');
  const [showAllCompleted, setShowAllCompleted] = useState(false);
  const [confirmingJobId, setConfirmingJobId] = useState<string | null>(null);
  const [paymentMethodByJob, setPaymentMethodByJob] = useState<Record<string, PaymentMethod>>({});
  const [receiptJob, setReceiptJob] = useState<ServiceJob | null>(null);
  const [actionError, setActionError] = useState('');

  // Strict privacy guard: Earnings Summary is only visible to the worker himself.
  if (!canViewPrivateWorkerEarnings(workerProfile.uid, currentUserId)) {
    return null;
  }

  const activeMonthKey = monthOptions.some((m) => m.key === selectedMonth)
    ? selectedMonth
    : monthOptions[0]?.key || '';

  const earningsSummary = computeWorkerEarningsSummary(assignedJobs);
  const monthlyReport = buildMonthlyEarningsReport(assignedJobs, activeMonthKey);
  const recentCompletedJobs = showAllCompleted
    ? earningsSummary.completedJobs
    : earningsSummary.completedJobs.slice(0, 5);

  const handleDownloadMonthlyReport = () => {
    const csvContent = formatMonthlyEarningsCsv(monthlyReport, workerProfile);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `kaam-earnings-${monthlyReport.monthKey}.csv`;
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
        err instanceof Error ? err.message : 'Unable to record payment confirmation.'
      );
    } finally {
      setConfirmingJobId(null);
    }
  };

  return (
    <section
      data-testid="worker-earnings-summary-section"
      aria-label="Private worker earnings summary"
      className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5"
    >
      {/* Header + Month Picker + Download Report */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <Wallet className="w-4 h-4 text-teal-700 shrink-0" />
            <h3 className="text-lg font-bold text-slate-900">Earnings Summary</h3>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-[#FAFAF9] border border-slate-200 text-[11px] font-semibold text-slate-700">
              <Lock className="w-3 h-3 text-teal-700" />
              Private · Only visible to you
            </span>
          </div>
          <p className="text-xs text-slate-600">
            Updates automatically when you mark a job Completed &amp; Payment Received. Export any
            month&apos;s statement below.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <label htmlFor="worker-earnings-month" className="sr-only">
            Select month for earnings report
          </label>
          <select
            id="worker-earnings-month"
            value={activeMonthKey}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="px-3 py-2 text-xs font-semibold bg-[#FAFAF9] border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:border-teal-700"
          >
            {monthOptions.map((m) => (
              <option key={m.key} value={m.key}>
                {m.label} ({m.completedCount} jobs)
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleDownloadMonthlyReport}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            Download Monthly Report (.csv)
          </button>
        </div>
      </div>

      {/* Totals Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200 space-y-1">
          <div className="flex items-center justify-between text-xs font-medium text-teal-800">
            <span>Total Payments Received</span>
            <Wallet className="w-4 h-4 text-teal-700" />
          </div>
          <p
            data-testid="worker-total-payments-received"
            className="text-2xl font-bold font-mono-tabular text-teal-950"
          >
            {formatCurrencyRs(earningsSummary.totalEarnings)}
          </p>
          <p className="text-xs text-teal-800">
            From {earningsSummary.paidJobsCount} paid completed{' '}
            {earningsSummary.paidJobsCount === 1 ? 'job' : 'jobs'}
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1">
          <div className="flex items-center justify-between text-xs font-medium text-slate-600">
            <span>Total Completed Jobs</span>
            <CheckCircle2 className="w-4 h-4 text-teal-700" />
          </div>
          <p
            data-testid="worker-total-completed-jobs"
            className="text-2xl font-bold font-mono-tabular text-slate-900"
          >
            {earningsSummary.completedJobs.length}
          </p>
          <p className="text-xs text-slate-500">
            {earningsSummary.unpaidCompletedCount} completed awaiting payment
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1">
          <div className="flex items-center justify-between text-xs font-medium text-slate-600">
            <span>{monthlyReport.monthLabel} Payments</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-2xl font-bold font-mono-tabular text-slate-900">
            {formatCurrencyRs(monthlyReport.totalPaymentsReceived)}
          </p>
          <p className="text-xs text-slate-500">
            {monthlyReport.paidCount} paid · {monthlyReport.unpaidCount} unpaid (
            {formatCurrencyRs(monthlyReport.pendingPaymentsAmount)})
          </p>
        </div>
      </div>

      {actionError && (
        <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2">
          {actionError}
        </p>
      )}

      {/* Recent Completed Jobs List */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-slate-900">
            Recent Completed Jobs ({earningsSummary.completedJobs.length})
          </h4>
          {earningsSummary.completedJobs.length > 5 && (
            <button
              type="button"
              onClick={() => setShowAllCompleted((v) => !v)}
              className="text-xs font-semibold text-teal-700 hover:underline"
            >
              {showAllCompleted
                ? 'Show latest 5'
                : `View all ${earningsSummary.completedJobs.length} completed jobs`}
            </button>
          )}
        </div>

        {recentCompletedJobs.length === 0 ? (
          <div className="p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 text-xs text-slate-600">
            No completed jobs yet. Once you finish an assigned job and click{' '}
            <strong className="font-semibold text-slate-800">
              Completed &amp; Payment Received
            </strong>
            , the job count and Rupees earned will be added here automatically.
          </div>
        ) : (
          <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
            {recentCompletedJobs.map((job) => {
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
                      <span>{job.locationName || `${job.area}, ${job.city}`}</span>
                      <span aria-hidden="true">·</span>
                      <span>{dateLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{PAYMENT_METHOD_LABELS[job.paymentMethod || 'cash']}</span>
                    </div>
                    <p className="text-xs font-bold text-slate-900 truncate">{job.title}</p>
                    <p className="text-[11px] text-slate-600">Customer: {job.customerName}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <span className="text-sm font-bold font-mono-tabular text-slate-900">
                      {formatCurrencyRs(amount)}
                    </span>
                    {isPaid ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-50 border border-teal-200 text-[11px] font-semibold text-teal-800">
                        <CheckCircle2 className="w-3 h-3 text-teal-700" />
                        Payment Received
                      </span>
                    ) : (
                      <>
                        <select
                          aria-label={`Payment method for ${job.title}`}
                          value={paymentMethodByJob[job.id] || job.paymentMethod || 'cash'}
                          onChange={(e) =>
                            setPaymentMethodByJob((prev) => ({
                              ...prev,
                              [job.id]: e.target.value as PaymentMethod,
                            }))
                          }
                          className="px-2 py-1 text-[11px] bg-[#FAFAF9] border border-slate-300 rounded-lg"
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
                          className="px-2.5 py-1 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-[11px] font-semibold disabled:opacity-60"
                        >
                          {confirmingJobId === job.id ? 'Saving...' : 'Mark Payment Received'}
                        </button>
                      </>
                    )}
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
      </div>

      {receiptJob && <JobReceiptModal job={receiptJob} onClose={() => setReceiptJob(null)} />}
    </section>
  );
}
