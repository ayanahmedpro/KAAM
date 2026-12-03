import {
  AlertCircle,
  Award,
  BadgeCheck,
  CheckCircle2,
  FileCheck2,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { useAuth } from '../context/AuthContext';
import { submitWorkerVerificationDocs } from '../services/firestoreService';
import type { WorkerCredentialDocType, WorkerCredentialItem } from '../types/kaam';
import { compressCnicImageFile, formatDataUrlSizeKb } from '../utils/imageUpload';
import {
  getWorkerVerificationBadgeInfo,
  WORKER_CREDENTIAL_TYPE_LABELS,
} from '../utils/kaamLogic';
import { VerifiedWorkerBadge } from './VerifiedWorkerBadge';

interface EditableCredentialDraft {
  id: string;
  docType: WorkerCredentialDocType;
  title: string;
  issuer: string;
  imageDataUrl: string;
}

function makeEmptyDraft(index: number): EditableCredentialDraft {
  return {
    id: `cred_${Date.now().toString(36)}_${index}`,
    docType: index === 0 ? 'trade_certificate' : 'cnic_id',
    title: '',
    issuer: '',
    imageDataUrl: '',
  };
}

export function WorkerVerificationPanel({ compact = false }: { compact?: boolean }) {
  const { user, workerProfile, workerCredentials } = useAuth();

  const [editing, setEditing] = useState(false);
  const [drafts, setDrafts] = useState<EditableCredentialDraft[]>([makeEmptyDraft(0)]);
  const [processingIndex, setProcessingIndex] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (workerCredentials?.docs && workerCredentials.docs.length > 0 && !editing) {
      setDrafts(
        workerCredentials.docs.map((item: WorkerCredentialItem, idx) => ({
          id: item.id || `cred_${idx + 1}`,
          docType: item.docType,
          title: item.title,
          issuer: item.issuer || '',
          imageDataUrl: item.imageDataUrl,
        }))
      );
    }
  }, [workerCredentials, editing]);

  if (!user) return null;

  const badgeInfo = getWorkerVerificationBadgeInfo(workerProfile);
  const effectiveStatus =
    badgeInfo.status !== 'unverified'
      ? badgeInfo.status
      : workerCredentials?.status || 'unverified';
  const effectiveNote =
    badgeInfo.status === 'rejected'
      ? badgeInfo.detailText
      : workerCredentials?.status === 'rejected'
        ? workerCredentials.reviewNote
        : workerProfile?.verificationFeedback || workerCredentials?.reviewNote || '';

  const hasSavedDocs = Boolean(workerCredentials?.docs && workerCredentials.docs.length > 0);
  const showForm = editing || !hasSavedDocs;

  const handleFileChange = async (idx: number, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setError('');
    setSuccessMsg('');
    setProcessingIndex(idx);

    try {
      const compressed = await compressCnicImageFile(file);
      setDrafts((prev) =>
        prev.map((row, i) => (i === idx ? { ...row, imageDataUrl: compressed } : row))
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Could not process document photo. Please use JPG, PNG, or WebP.'
      );
    } finally {
      setProcessingIndex(null);
    }
  };

  const handleAddRow = () => {
    if (drafts.length >= 3) return;
    setDrafts((prev) => [...prev, makeEmptyDraft(prev.length)]);
  };

  const handleRemoveRow = (idx: number) => {
    if (drafts.length <= 1) return;
    setDrafts((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!user.emailVerified) {
      setError('Verify your email address first before submitting worker verification documents.');
      return;
    }

    setSaving(true);
    try {
      await submitWorkerVerificationDocs({
        uid: user.uid,
        docs: drafts,
      });
      setEditing(false);
      setSuccessMsg(
        workerProfile
          ? 'Verification documents submitted! Kaam staff will review them to activate your Verified Worker Badge.'
          : 'Documents saved! Complete and save your Worker Profile above so customers see your Verified Badge once approved.'
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit verification documents.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section
      className={`bg-white border border-slate-200 rounded-2xl ${compact ? 'p-4' : 'p-6'} space-y-4`}
      aria-labelledby="worker-verification-badge-heading"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-emerald-700 shrink-0" />
            <h3 id="worker-verification-badge-heading" className="text-base font-bold text-slate-900">
              Worker Verification Badge
            </h3>
          </div>
          <p className="text-xs text-slate-600">
            Upload your trade certificate, diploma, license, or ID card to earn the public{' '}
            <span className="font-semibold text-emerald-800">Verified</span> badge on your profile and search results.
          </p>
        </div>

        <VerifiedWorkerBadge
          worker={
            workerProfile || {
              isVerified: effectiveStatus === 'verified',
              verificationBadgeStatus: effectiveStatus,
              certificationTitle: workerCredentials?.docs.map((d) => d.title).join(' · ') || '',
              verificationDocCount: workerCredentials?.docs.length || 0,
              verificationFeedback: effectiveNote,
            }
          }
          size="md"
          showNonVerifiedStatus
        />
      </div>

      {!workerProfile && (
        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            Save your public Worker Profile first (or right after uploading) so your Verified badge appears in the marketplace directory.
          </span>
        </div>
      )}

      {effectiveStatus === 'verified' && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-start gap-2">
          <BadgeCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Verified Badge Active on Marketplace</p>
            <p className="mt-0.5">
              {badgeInfo.certificationTitle
                ? `Displaying credential summary: "${badgeInfo.certificationTitle}"`
                : 'Your verified badge is displayed on your public worker profile and search cards.'}
            </p>
          </div>
        </div>
      )}

      {effectiveStatus === 'rejected' && effectiveNote && (
        <div
          role="alert"
          className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900 flex items-start gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Review Feedback: </span>
            <span>{effectiveNote}</span>
          </div>
        </div>
      )}

      {effectiveStatus === 'pending' && (
        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
          <FileCheck2 className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            Your documents are queued for verification review by Kaam staff. You can update attachments below anytime.
          </span>
        </div>
      )}

      {hasSavedDocs && !editing && workerCredentials ? (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {workerCredentials.docs.map((item) => (
              <div
                key={item.id}
                className="p-2.5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-2"
              >
                <div className="space-y-0.5">
                  <span className="block text-[10px] font-semibold uppercase tracking-wide text-teal-800">
                    {WORKER_CREDENTIAL_TYPE_LABELS[item.docType] || item.docType}
                  </span>
                  <p className="text-xs font-bold text-slate-900 truncate" title={item.title}>
                    {item.title}
                  </p>
                  {item.issuer ? (
                    <p className="text-[11px] text-slate-500 truncate">{item.issuer}</p>
                  ) : null}
                </div>
                <img
                  src={item.imageDataUrl}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-24 object-cover rounded-lg border border-slate-200 bg-white"
                />
              </div>
            ))}
          </div>

          {successMsg && (
            <p className="text-xs font-semibold text-teal-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              {successMsg}
            </p>
          )}

          <button
            type="button"
            onClick={() => {
              setEditing(true);
              setSuccessMsg('');
              setError('');
            }}
            className="px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800"
          >
            {effectiveStatus === 'verified'
              ? 'Update Certifications / Add Document'
              : 'Update Verification Documents'}
          </button>
        </div>
      ) : null}

      {showForm && (
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-3">
            {drafts.map((draft, idx) => {
              const inputId = `worker-cred-file-${idx}`;
              const isCompressing = processingIndex === idx;
              return (
                <div
                  key={draft.id}
                  className="p-3.5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-800">
                      Document #{idx + 1}
                    </span>
                    {drafts.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveRow(idx)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-700 hover:underline"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div>
                      <label
                        htmlFor={`cred-type-${idx}`}
                        className="block text-[11px] font-semibold text-slate-700 mb-1"
                      >
                        Document Type *
                      </label>
                      <select
                        id={`cred-type-${idx}`}
                        value={draft.docType}
                        onChange={(e) => {
                          const nextType = e.target.value as WorkerCredentialDocType;
                          setDrafts((prev) =>
                            prev.map((row, i) => (i === idx ? { ...row, docType: nextType } : row))
                          );
                        }}
                        className="w-full px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-xs text-slate-900"
                      >
                        {(Object.keys(WORKER_CREDENTIAL_TYPE_LABELS) as WorkerCredentialDocType[]).map(
                          (typeKey) => (
                            <option key={typeKey} value={typeKey}>
                              {WORKER_CREDENTIAL_TYPE_LABELS[typeKey]}
                            </option>
                          )
                        )}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor={`cred-title-${idx}`}
                        className="block text-[11px] font-semibold text-slate-700 mb-1"
                      >
                        Certificate / ID Name *
                      </label>
                      <input
                        id={`cred-title-${idx}`}
                        type="text"
                        required
                        maxLength={80}
                        value={draft.title}
                        onChange={(e) =>
                          setDrafts((prev) =>
                            prev.map((row, i) =>
                              i === idx ? { ...row, title: e.target.value } : row
                            )
                          )
                        }
                        placeholder="e.g. TEVTA Electrician Diploma"
                        className="w-full px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-xs text-slate-900"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={`cred-issuer-${idx}`}
                        className="block text-[11px] font-semibold text-slate-700 mb-1"
                      >
                        Issuing Body (Optional)
                      </label>
                      <input
                        id={`cred-issuer-${idx}`}
                        type="text"
                        maxLength={80}
                        value={draft.issuer}
                        onChange={(e) =>
                          setDrafts((prev) =>
                            prev.map((row, i) =>
                              i === idx ? { ...row, issuer: e.target.value } : row
                            )
                          )
                        }
                        placeholder="e.g. TEVTA / NADRA / Workshop"
                        className="w-full px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-xs text-slate-900"
                      />
                    </div>
                  </div>

                  <div>
                    <input
                      id={inputId}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(e) => void handleFileChange(idx, e)}
                      className="sr-only"
                    />
                    {draft.imageDataUrl ? (
                      <div className="flex flex-wrap items-center gap-3">
                        <img
                          src={draft.imageDataUrl}
                          alt={draft.title || `Credential ${idx + 1}`}
                          loading="lazy"
                          decoding="async"
                          className="w-28 h-20 object-cover rounded-lg border border-teal-300 bg-white"
                        />
                        <div className="space-y-1">
                          <p className="text-[11px] text-slate-600">
                            Compressed size: {formatDataUrlSizeKb(draft.imageDataUrl)}
                          </p>
                          <label
                            htmlFor={inputId}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:underline cursor-pointer"
                          >
                            Replace Photo
                          </label>
                        </div>
                      </div>
                    ) : (
                      <label
                        htmlFor={inputId}
                        className="flex items-center justify-center gap-2 h-20 rounded-xl border border-dashed border-slate-300 bg-white hover:border-teal-700 cursor-pointer text-xs font-semibold text-slate-700 px-3"
                      >
                        <Upload className="w-4 h-4 text-teal-700 shrink-0" />
                        <span>
                          {isCompressing
                            ? 'Compressing photo...'
                            : 'Upload Document / ID Photo (JPG, PNG, WebP)'}
                        </span>
                      </label>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {drafts.length < 3 && (
            <button
              type="button"
              onClick={handleAddRow}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Another Certificate / ID ({drafts.length}/3)
            </button>
          )}

          {error && (
            <div
              role="alert"
              className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {successMsg && (
            <p className="text-xs font-semibold text-teal-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              {successMsg}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="submit"
              disabled={saving || processingIndex !== null}
              className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-60"
            >
              {saving ? 'Submitting for Verification...' : 'Submit for Verified Badge'}
            </button>
            {editing && hasSavedDocs && (
              <button
                type="button"
                onClick={() => {
                  setEditing(false);
                  setError('');
                }}
                className="px-3 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      )}
    </section>
  );
}
