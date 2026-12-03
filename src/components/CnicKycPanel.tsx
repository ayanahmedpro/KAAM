import { AlertCircle, CheckCircle2, IdCard, ShieldCheck, Upload } from 'lucide-react';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useAuth } from '../context/AuthContext';
import { saveUserKycDocuments } from '../services/firestoreService';
import { compressCnicImageFile, formatDataUrlSizeKb } from '../utils/imageUpload';
import { isValidCnicImageDataUrl, getEffectiveVerificationStatus } from '../utils/kaamLogic';

export function CnicKycPanel() {
  const { user, userAccount, userKyc } = useAuth();
  const [editing, setEditing] = useState(false);
  const [frontDataUrl, setFrontDataUrl] = useState('');
  const [backDataUrl, setBackDataUrl] = useState('');
  const [processingFront, setProcessingFront] = useState(false);
  const [processingBack, setProcessingBack] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [savedMsg, setSavedMsg] = useState('');

  if (!user) return null;

  const hasSavedKyc = Boolean(userKyc?.cnicFrontDataUrl && userKyc?.cnicBackDataUrl);
  const showForm = editing || !hasSavedKyc;

  const handleUpload = async (side: 'front' | 'back', e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setError('');
    setSavedMsg('');
    if (side === 'front') setProcessingFront(true);
    else setProcessingBack(true);

    try {
      const compressed = await compressCnicImageFile(file);
      if (side === 'front') setFrontDataUrl(compressed);
      else setBackDataUrl(compressed);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to process CNIC photo.');
    } finally {
      if (side === 'front') setProcessingFront(false);
      else setProcessingBack(false);
    }
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSavedMsg('');
    if (!user.emailVerified) {
      setError('Verify your email address first before saving CNIC documents.');
      return;
    }

    const nextFront = frontDataUrl || userKyc?.cnicFrontDataUrl || '';
    const nextBack = backDataUrl || userKyc?.cnicBackDataUrl || '';
    if (!isValidCnicImageDataUrl(nextFront) || !isValidCnicImageDataUrl(nextBack)) {
      setError('Please upload both CNIC Front and CNIC Back photos.');
      return;
    }

    setSaving(true);
    try {
      await saveUserKycDocuments({
        uid: user.uid,
        cnicFrontDataUrl: nextFront,
        cnicBackDataUrl: nextBack,
      });
      setEditing(false);
      setFrontDataUrl('');
      setBackDataUrl('');
      setSavedMsg('CNIC verification photos saved securely.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save CNIC documents.');
    } finally {
      setSaving(false);
    }
  };

  const activeFront = frontDataUrl || userKyc?.cnicFrontDataUrl || '';
  const activeBack = backDataUrl || userKyc?.cnicBackDataUrl || '';

  const verificationStatus = userAccount
    ? getEffectiveVerificationStatus(userAccount)
    : 'pending';
  const hasCnicOnFile = Boolean(hasSavedKyc || userAccount?.cnicSubmitted);
  const badgeText = !hasCnicOnFile
    ? 'CNIC Required'
    : verificationStatus === 'approved'
      ? 'CNIC Verified'
      : verificationStatus === 'rejected'
        ? 'Rejected — Re-upload Required'
        : 'Pending Staff Review';
  const badgeClasses = !hasCnicOnFile
    ? 'bg-amber-50 text-amber-900 border border-amber-200'
    : verificationStatus === 'approved'
      ? 'bg-teal-50 text-teal-800 border border-teal-200'
      : verificationStatus === 'rejected'
        ? 'bg-rose-50 text-rose-800 border border-rose-200'
        : 'bg-amber-50 text-amber-900 border border-amber-200';

  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <IdCard className="w-4 h-4 text-teal-700 shrink-0" />
            <h3 className="text-base font-bold text-slate-900">CNIC Identity Verification</h3>
          </div>
          <p className="text-xs text-slate-500">
            Stored strictly in your private account record. Reviewed only by verified Kaam staff.
          </p>
        </div>

        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold ${badgeClasses}`}>
          <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
          {badgeText}
        </span>
      </div>

      {verificationStatus === 'rejected' && userAccount?.verificationNotes && (
        <div
          role="alert"
          className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900 flex items-start gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Staff Review Note: </span>
            <span>{userAccount.verificationNotes}</span>
          </div>
        </div>
      )}

      {verificationStatus === 'approved' && userAccount?.verificationNotes && (
        <div className="p-3 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-900 flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          <span>Staff Note: {userAccount.verificationNotes}</span>
        </div>
      )}

      {hasSavedKyc && !editing ? (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-2.5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1.5">
              <span className="block text-[11px] font-semibold text-slate-700">CNIC Front</span>
              <img
                src={userKyc?.cnicFrontDataUrl}
                alt="Your verified CNIC front"
                loading="lazy"
                decoding="async"
                className="w-full h-28 object-cover rounded-lg border border-slate-200"
              />
            </div>
            <div className="p-2.5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1.5">
              <span className="block text-[11px] font-semibold text-slate-700">CNIC Back</span>
              <img
                src={userKyc?.cnicBackDataUrl}
                alt="Your verified CNIC back"
                loading="lazy"
                decoding="async"
                className="w-full h-28 object-cover rounded-lg border border-slate-200"
              />
            </div>
          </div>

          {savedMsg && (
            <p className="text-xs font-semibold text-teal-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              {savedMsg}
            </p>
          )}

          <button
            type="button"
            onClick={() => setEditing(true)}
            className="px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800"
          >
            Update CNIC Photos
          </button>
        </div>
      ) : null}

      {showForm && (
        <form onSubmit={handleSave} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label
                htmlFor="kyc-cnic-front"
                className="block text-xs font-semibold text-slate-700"
              >
                CNIC Front Photo *
              </label>
              <input
                id="kyc-cnic-front"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => void handleUpload('front', e)}
                className="sr-only"
              />
              {activeFront ? (
                <div className="space-y-1.5">
                  <img
                    src={activeFront}
                    alt="CNIC Front preview"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-24 object-cover rounded-lg border border-teal-300"
                  />
                  <label
                    htmlFor="kyc-cnic-front"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:underline cursor-pointer"
                  >
                    Replace Front ({formatDataUrlSizeKb(activeFront)})
                  </label>
                </div>
              ) : (
                <label
                  htmlFor="kyc-cnic-front"
                  className="flex flex-col items-center justify-center gap-1 h-24 rounded-xl border border-dashed border-slate-300 bg-[#FAFAF9] hover:border-teal-700 cursor-pointer text-xs font-semibold text-slate-700"
                >
                  <Upload className="w-4 h-4 text-teal-700" />
                  <span>{processingFront ? 'Compressing...' : 'Upload CNIC Front'}</span>
                </label>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="kyc-cnic-back"
                className="block text-xs font-semibold text-slate-700"
              >
                CNIC Back Photo *
              </label>
              <input
                id="kyc-cnic-back"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => void handleUpload('back', e)}
                className="sr-only"
              />
              {activeBack ? (
                <div className="space-y-1.5">
                  <img
                    src={activeBack}
                    alt="CNIC Back preview"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-24 object-cover rounded-lg border border-teal-300"
                  />
                  <label
                    htmlFor="kyc-cnic-back"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:underline cursor-pointer"
                  >
                    Replace Back ({formatDataUrlSizeKb(activeBack)})
                  </label>
                </div>
              ) : (
                <label
                  htmlFor="kyc-cnic-back"
                  className="flex flex-col items-center justify-center gap-1 h-24 rounded-xl border border-dashed border-slate-300 bg-[#FAFAF9] hover:border-teal-700 cursor-pointer text-xs font-semibold text-slate-700"
                >
                  <Upload className="w-4 h-4 text-teal-700" />
                  <span>{processingBack ? 'Compressing...' : 'Upload CNIC Back'}</span>
                </label>
              )}
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="submit"
              disabled={saving || processingFront || processingBack}
              className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-60"
            >
              {saving ? 'Saving CNIC...' : 'Save CNIC Documents'}
            </button>
            {editing && hasSavedKyc && (
              <button
                type="button"
                onClick={() => {
                  setEditing(false);
                  setFrontDataUrl('');
                  setBackDataUrl('');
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
