import { Download, Receipt, X } from 'lucide-react';
import { useEffect } from 'react';
import type { ServiceJob } from '../types/kaam';
import {
  buildJobReceiptHtml,
  formatCurrencyRs,
  formatJobScheduleSummary,
  getJobCompletionTimestampMs,
  getJobServiceDisplayName,
  PAYMENT_METHOD_LABELS,
} from '../utils/kaamLogic';

interface JobReceiptModalProps {
  job: ServiceJob;
  onClose: () => void;
}

export function JobReceiptModal({ job, onClose }: JobReceiptModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const amount = job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice;
  const paymentLabel = PAYMENT_METHOD_LABELS[job.paymentMethod || 'cash'] || 'Cash in Hand';
  const dateLabel = new Date(getJobCompletionTimestampMs(job) || Date.now()).toLocaleDateString(
    'en-US',
    { month: 'short', day: 'numeric', year: 'numeric' }
  );

  const handleDownloadReceipt = () => {
    const html = buildJobReceiptHtml(job);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `kaam-receipt-${job.id}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Digital receipt for ${job.title}`}
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center shrink-0">
              <Receipt className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Kaam Digital Receipt</h2>
              <p className="text-xs text-slate-500 font-mono-tabular">
                {job.id} · {dateLabel}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close receipt modal"
            className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1">
            <p className="text-slate-500">Customer</p>
            <p className="font-semibold text-slate-900">{job.customerName || 'Customer'}</p>
            <p className="text-slate-600">
              {job.area}, {job.city}
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1">
            <p className="text-slate-500">Assigned Skilled Worker</p>
            <p className="font-semibold text-slate-900">
              {job.assignedWorkerName || 'Assigned Worker'}
            </p>
            <p className="text-slate-600">{getJobServiceDisplayName(job)}</p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-2 text-xs">
          <p className="font-bold text-slate-900 text-sm">{job.title}</p>
          <p className="text-slate-600">Schedule: {formatJobScheduleSummary(job)}</p>
          <ul className="list-disc list-inside text-slate-700 space-y-0.5">
            {(job.scopeItems || []).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-between gap-3">
          <div className="space-y-0.5 text-xs">
            <p className="font-semibold text-teal-900">
              {job.paymentStatus === 'paid' ? 'Paid in Full' : 'Completed · Payment Pending'}
            </p>
            <p className="text-teal-800">
              Method: {paymentLabel}
              {job.paymentReference ? ` · Ref: ${job.paymentReference}` : ''}
            </p>
          </div>
          <p className="text-xl font-bold font-mono-tabular text-teal-900">
            {formatCurrencyRs(amount)}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handleDownloadReceipt}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl"
          >
            <Download className="w-3.5 h-3.5" />
            Download Receipt
          </button>
        </div>
      </div>
    </div>
  );
}
