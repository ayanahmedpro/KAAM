import { CheckCircle2, Clock, History, Receipt, Repeat, Star, Wallet } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { confirmJobPaid } from '../services/firestoreService';
import type { JobReview, ServiceJob, WorkerProfile } from '../types/kaam';
import {
  canRateCompletedJob,
  computeCustomerHistorySummary,
  computeWorkerEarningsSummary,
  formatCurrencyRs,
  getJobServiceDisplayName,
  PAYMENT_METHOD_LABELS,
} from '../utils/kaamLogic';
import { JobReceiptModal } from './JobReceiptModal';
import { JobReviewForm } from './JobReviewForm';
import { JobStatusTracker } from './JobStatusTracker';
import { PhotoGalleryStrip } from './PhotoGalleryStrip';
import { WorkerReviewsPanel } from './WorkerReviewsPanel';

interface ServiceHistoryPanelProps {
  customerJobs: ServiceJob[];
  assignedWorkerJobs: ServiceJob[];
  workerProfile: WorkerProfile | null;
  reviews?: JobReview[];
}

export function ServiceHistoryPanel({
  customerJobs,
  assignedWorkerJobs,
  workerProfile,
  reviews = [],
}: ServiceHistoryPanelProps) {
  const { t } = useLanguage();
  const workerSummary = computeWorkerEarningsSummary(assignedWorkerJobs);
  const customerSummary = computeCustomerHistorySummary(customerJobs);

  const hasWorkerContext = Boolean(workerProfile) || assignedWorkerJobs.length > 0;
  const [historyScope, setHistoryScope] = useState<'worker' | 'customer'>(
    hasWorkerContext && assignedWorkerJobs.length > 0 ? 'worker' : 'customer'
  );
  const [payingId, setPayingId] = useState<string | null>(null);
  const [receiptJob, setReceiptJob] = useState<ServiceJob | null>(null);

  const handleConfirmPaid = async (jobId: string) => {
    setPayingId(jobId);
    try {
      await confirmJobPaid(jobId);
    } finally {
      setPayingId(null);
    }
  };

  const statusText: Record<ServiceJob['status'], string> = {
    open: t.statusPending,
    accepted: t.statusAccepted,
    in_progress: t.statusInProgress,
    completed: t.statusCompleted,
    cancelled: t.statusCancelled,
  };

  const completedCustomerJobs = customerJobs.filter((j) => j.status === 'completed');

  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-teal-700 shrink-0" />
            <h2 className="text-xl font-bold text-slate-900">
              Service History, {t.completedWorksTitle} &amp; Earnings
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            Real completed services recorded in Firestore, confirmed paid earnings, and verified
            star reviews.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Service history view"
          className="inline-flex p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl gap-1 self-start sm:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={historyScope === 'customer'}
            onClick={() => setHistoryScope('customer')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
              historyScope === 'customer'
                ? 'bg-white text-teal-800 border border-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Customer Requests ({customerJobs.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={historyScope === 'worker'}
            onClick={() => setHistoryScope('worker')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
              historyScope === 'worker'
                ? 'bg-white text-amber-800 border border-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Worker Works &amp; Earnings ({assignedWorkerJobs.length})
          </button>
        </div>
      </div>

      {historyScope === 'worker' ? (
        <div className="space-y-6">
          {/* Worker Earnings Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200 space-y-1">
              <div className="flex items-center justify-between text-xs font-medium text-teal-800">
                <span>Total Confirmed Earnings</span>
                <Wallet className="w-4 h-4 text-teal-700" />
              </div>
              <p className="text-2xl font-bold font-mono-tabular text-teal-950">
                {formatCurrencyRs(workerSummary.totalEarnings)}
              </p>
              <p className="text-xs text-teal-800">
                From {workerSummary.paidJobsCount} paid completed{' '}
                {workerSummary.paidJobsCount === 1 ? 'service' : 'services'}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1">
              <div className="flex items-center justify-between text-xs font-medium text-slate-600">
                <span>{t.completedWorksTitle}</span>
                <CheckCircle2 className="w-4 h-4 text-slate-500" />
              </div>
              <p className="text-2xl font-bold font-mono-tabular text-slate-900">
                {workerSummary.completedJobs.length}
              </p>
              <p className="text-xs text-slate-500">
                {workerSummary.unpaidCompletedCount} awaiting payment confirmation
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1">
              <div className="flex items-center justify-between text-xs font-medium text-slate-600">
                <span>Pending Payment / Active</span>
                <Clock className="w-4 h-4 text-amber-600" />
              </div>
              <p className="text-2xl font-bold font-mono-tabular text-slate-900">
                {formatCurrencyRs(workerSummary.pendingPaymentTotal)}
              </p>
              <p className="text-xs text-slate-500">
                {workerSummary.activeJobsCount} currently in progress
              </p>
            </div>
          </div>

          {/* Dedicated Completed Works Section for Worker */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-900">
              {t.completedWorksTitle} ({workerSummary.completedJobs.length})
            </h3>
            {workerSummary.completedJobs.length === 0 ? (
              <p className="text-xs text-slate-500 bg-[#FAFAF9] border border-slate-200 rounded-xl p-4">
                No completed works yet. Finished jobs will appear here automatically once marked
                Completed.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {workerSummary.completedJobs.map((job) => {
                  const amount = job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice;
                  const isPaid = (job.paymentStatus || 'unpaid') === 'paid';
                  return (
                    <div
                      key={job.id}
                      className="p-4 rounded-xl border border-slate-200 bg-[#FAFAF9] space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[11px] font-semibold text-teal-800">
                            {getJobServiceDisplayName(job)} ·{' '}
                            {job.locationName || `${job.area}, ${job.city}`}
                          </span>
                          <h4 className="text-xs font-bold text-slate-900 mt-0.5">{job.title}</h4>
                        </div>
                        <span className="text-xs font-bold font-mono-tabular text-slate-900">
                          {formatCurrencyRs(amount)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-600">
                        <span>Client: {job.customerName}</span>
                        <span
                          className={
                            isPaid ? 'font-semibold text-teal-700' : 'font-semibold text-amber-700'
                          }
                        >
                          {isPaid ? 'Paid & Verified' : 'Unpaid'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* All Worker Job History */}
          {workerSummary.historyJobs.length === 0 ? (
            <div className="p-6 rounded-xl bg-[#FAFAF9] border border-slate-200 text-center space-y-1.5">
              <p className="text-sm font-semibold text-slate-900">No worker job history yet</p>
              <p className="text-xs text-slate-600">
                When customers accept your offers and pay for completed work, click &ldquo;Complete
                &amp; Service Paid&rdquo; to record your earnings here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
              {workerSummary.historyJobs.map((job) => {
                const amount = job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice;
                const isPaid = (job.paymentStatus || 'unpaid') === 'paid';
                return (
                  <div key={job.id} className="p-4 bg-white space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <div className="text-xs text-slate-500 flex flex-wrap items-center gap-1.5">
                          <span className="font-semibold text-teal-800">
                            {getJobServiceDisplayName(job)}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{job.locationName || `${job.area}, ${job.city}`}</span>
                          <span aria-hidden="true">·</span>
                          <span>Customer: {job.customerName}</span>
                        </div>
                        <h3 className="text-sm font-bold text-slate-900">{job.title}</h3>
                        <p className="text-xs text-slate-500">
                          Status:{' '}
                          <span className="font-medium text-slate-800">{statusText[job.status]}</span>
                          <span aria-hidden="true"> · </span>
                          Payment:{' '}
                          <span
                            className={
                              isPaid
                                ? 'font-semibold text-teal-700'
                                : 'font-semibold text-amber-700'
                            }
                          >
                            {isPaid ? 'Paid' : 'Unpaid'}
                          </span>
                        </p>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                        <span className="text-base font-bold font-mono-tabular text-slate-900">
                          {formatCurrencyRs(amount)}
                        </span>
                        <div className="flex flex-wrap items-center gap-2">
                          {job.status === 'completed' && !isPaid && (
                            <button
                              type="button"
                              disabled={payingId === job.id}
                              onClick={() => handleConfirmPaid(job.id)}
                              className="px-3 py-1.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg disabled:opacity-60 whitespace-nowrap"
                            >
                              {payingId === job.id ? 'Updating...' : 'Confirm Service Paid'}
                            </button>
                          )}
                          {job.status === 'completed' && (
                            <button
                              type="button"
                              onClick={() => setReceiptJob(job)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg hover:bg-teal-100 whitespace-nowrap"
                            >
                              <Receipt className="w-3.5 h-3.5" />
                              Receipt
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                    <JobStatusTracker status={job.status} />
                    <PhotoGalleryStrip photos={job.completionPhotoDataUrls} label="Completion Photos" />
                  </div>
                );
              })}
            </div>
          )}

          {/* Worker's Real Ratings & Reviews */}
          {workerProfile && (
            <div className="pt-4 border-t border-slate-200">
              <WorkerReviewsPanel workerId={workerProfile.uid} reviews={reviews} />
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Customer Service History Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200 space-y-1">
              <span className="block text-xs font-medium text-teal-800">Total Paid for Services</span>
              <p className="text-2xl font-bold font-mono-tabular text-teal-950">
                {formatCurrencyRs(customerSummary.totalSpent)}
              </p>
              <p className="text-xs text-teal-800">
                Across {customerSummary.paidCount} paid{' '}
                {customerSummary.paidCount === 1 ? 'request' : 'requests'}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1">
              <span className="block text-xs font-medium text-slate-600">
                {t.completedWorksTitle}
              </span>
              <p className="text-2xl font-bold font-mono-tabular text-slate-900">
                {customerSummary.completedCount}
              </p>
              <p className="text-xs text-slate-500">Finished by Kaam workers</p>
            </div>

            <div className="p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1">
              <span className="block text-xs font-medium text-slate-600">Active / Open Requests</span>
              <p className="text-2xl font-bold font-mono-tabular text-slate-900">
                {customerSummary.activeOrOpenCount}
              </p>
              <p className="text-xs text-slate-500">Currently open or assigned</p>
            </div>
          </div>

          {completedCustomerJobs.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900">
                {t.completedWorksTitle} ({completedCustomerJobs.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {completedCustomerJobs.map((job) => {
                  const amount = job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice;
                  return (
                    <div
                      key={job.id}
                      className="p-4 rounded-xl border border-slate-200 bg-[#FAFAF9] space-y-1.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[11px] font-semibold text-teal-800">
                            {getJobServiceDisplayName(job)} ·{' '}
                            {job.locationName || `${job.area}, ${job.city}`}
                          </span>
                          <h4 className="text-xs font-bold text-slate-900">{job.title}</h4>
                        </div>
                        <span className="text-xs font-bold font-mono-tabular text-slate-900">
                          {formatCurrencyRs(amount)}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600">
                        Worker: {job.assignedWorkerName || 'Assigned Worker'} ·{' '}
                        {(job.paymentStatus || 'unpaid') === 'paid' ? 'Paid' : 'Unpaid'}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {customerSummary.historyJobs.length === 0 ? (
            <div className="p-6 rounded-xl bg-[#FAFAF9] border border-slate-200 text-center space-y-1.5">
              <p className="text-sm font-semibold text-slate-900">No previous service requests yet</p>
              <p className="text-xs text-slate-600">
                Requests you post from the marketplace will appear here along with assigned workers
                and payment status.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
              {customerSummary.historyJobs.map((job) => {
                const amount = job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice;
                const isPaid = (job.paymentStatus || 'unpaid') === 'paid';
                const existingReview = reviews.find((r) => r.jobId === job.id);
                const canRate = canRateCompletedJob(job, reviews, job.customerId);
                return (
                  <div key={job.id} className="p-4 bg-white space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <div className="text-xs text-slate-500 flex flex-wrap items-center gap-1.5">
                          <span className="font-semibold text-teal-800">
                            {getJobServiceDisplayName(job)}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{job.locationName || `${job.area}, ${job.city}`}</span>
                          {job.assignedWorkerName && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>Worker: {job.assignedWorkerName}</span>
                            </>
                          )}
                        </div>
                        <h3 className="text-sm font-bold text-slate-900">{job.title}</h3>
                        <p className="text-xs text-slate-500">
                          Status:{' '}
                          <span className="font-medium text-slate-800">{statusText[job.status]}</span>
                          <span aria-hidden="true"> · </span>
                          Payment:{' '}
                          <span
                            className={
                              isPaid
                                ? 'font-semibold text-teal-700'
                                : 'font-semibold text-amber-700'
                            }
                          >
                            {isPaid
                              ? `Paid (${PAYMENT_METHOD_LABELS[job.paymentMethod || 'cash']})`
                              : 'Unpaid'}
                          </span>
                        </p>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                        <span className="text-base font-bold font-mono-tabular text-slate-900">
                          {formatCurrencyRs(amount)}
                        </span>
                        <div className="flex flex-wrap items-center gap-2">
                          {job.status === 'completed' && !isPaid && (
                            <button
                              type="button"
                              disabled={payingId === job.id}
                              onClick={() => handleConfirmPaid(job.id)}
                              className="px-3 py-1.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg disabled:opacity-60 whitespace-nowrap"
                            >
                              {payingId === job.id ? 'Confirming...' : 'Confirm Paid'}
                            </button>
                          )}
                          {job.status === 'completed' && (
                            <button
                              type="button"
                              onClick={() => setReceiptJob(job)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg hover:bg-teal-100 whitespace-nowrap"
                            >
                              <Receipt className="w-3.5 h-3.5" />
                              Receipt
                            </button>
                          )}
                          {job.assignedWorkerId && job.status === 'completed' && (
                            <a
                              href={`/app?post=1&worker=${encodeURIComponent(job.assignedWorkerId)}`}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-800 bg-[#FAFAF9] border border-slate-300 rounded-lg hover:border-teal-700 whitespace-nowrap"
                            >
                              <Repeat className="w-3 h-3 text-teal-700" />
                              Book Again
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                    <JobStatusTracker status={job.status} />
                    <PhotoGalleryStrip photos={job.completionPhotoDataUrls} label="Completion Photos" />

                    {canRate && <JobReviewForm job={job} />}

                    {job.status === 'completed' && existingReview && (
                      <div className="pt-2.5 border-t border-slate-200 text-xs text-slate-700 space-y-1">
                        <div className="flex items-start gap-2">
                          <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500 shrink-0 mt-0.5" />
                          <span>
                            Work Quality: <strong>{existingReview.rating}/5</strong>
                            {existingReview.comment ? ` — "${existingReview.comment}"` : ''}
                          </span>
                        </div>
                        {(typeof existingReview.behaviorRating === 'number' ||
                          existingReview.behaviorComment) && (
                          <div className="pl-5 text-teal-800">
                            Behavior &amp; Courtesy:{' '}
                            <strong>
                              {typeof existingReview.behaviorRating === 'number'
                                ? `${existingReview.behaviorRating}/5`
                                : 'Noted'}
                            </strong>
                            {existingReview.behaviorComment
                              ? ` — "${existingReview.behaviorComment}"`
                              : ''}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {receiptJob && <JobReceiptModal job={receiptJob} onClose={() => setReceiptJob(null)} />}
    </section>
  );
}

