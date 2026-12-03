import {
  Check,
  Copy,
  PhoneCall,
  Plus,
  Share2,
  ShieldAlert,
  Trash2,
  UserCheck,
  X,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import type { ServiceJob, TrustedContact } from '../types/kaam';
import {
  buildLiveVisitShareSummary,
  EMERGENCY_HELPLINES,
  MAX_TRUSTED_CONTACTS,
  removeTrustedContact,
  upsertTrustedContact,
  validateTrustedContactInput,
} from '../utils/kaamLogic';

interface SafetyShieldModalProps {
  open: boolean;
  onClose: () => void;
  job?: ServiceJob | null;
  actorRole?: 'customer' | 'worker';
  pinCode?: string;
}

export function SafetyShieldModal({
  open,
  onClose,
  job = null,
  actorRole = 'customer',
  pinCode,
}: SafetyShieldModalProps) {
  const { user, userAccount, saveTrustedContacts } = useAuth();
  const { language } = useLanguage();

  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactRelation, setContactRelation] = useState('Family');
  const [savingContact, setSavingContact] = useState(false);
  const [contactError, setContactError] = useState('');
  const [shareFeedback, setShareFeedback] = useState('');
  const [copiedSummary, setCopiedSummary] = useState(false);

  const trustedContacts: TrustedContact[] = userAccount?.trustedContacts || [];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!copiedSummary) return;
    const timer = window.setTimeout(() => setCopiedSummary(false), 2600);
    return () => window.clearTimeout(timer);
  }, [copiedSummary]);

  if (!open) return null;

  const visitSummary = job
    ? buildLiveVisitShareSummary({
        job,
        actorRole,
        pinCode,
        appOrigin: typeof window !== 'undefined' ? window.location.origin : '',
      })
    : '';

  const handleCopySummary = async () => {
    if (!visitSummary) return;
    setShareFeedback('');
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(visitSummary);
      }
      setCopiedSummary(true);
      setShareFeedback('Live visit details copied — paste into WhatsApp or SMS for your family.');
    } catch {
      setShareFeedback('Select and copy the summary text below to share with a trusted contact.');
    }
  };

  const handleNativeShare = async () => {
    if (!visitSummary) return;
    setShareFeedback('');
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'Kaam Live Visit Safety Details',
          text: visitSummary,
        });
        setShareFeedback('Shared live visit details.');
        return;
      } catch {
        // User cancelled or share unsupported in iframe — fall back to clipboard copy
      }
    }
    await handleCopySummary();
  };

  const handleAddContact = async (e: FormEvent) => {
    e.preventDefault();
    setContactError('');
    if (!user?.emailVerified) {
      setContactError('Verify your email first to save trusted contacts.');
      return;
    }
    if (trustedContacts.length >= MAX_TRUSTED_CONTACTS) {
      setContactError(`You can save up to ${MAX_TRUSTED_CONTACTS} trusted contacts.`);
      return;
    }
    const check = validateTrustedContactInput({
      name: contactName,
      phone: contactPhone,
      relation: contactRelation,
    });
    if (!check.valid || !check.sanitized) {
      setContactError(check.error || 'Enter valid contact details.');
      return;
    }
    setSavingContact(true);
    try {
      const next = upsertTrustedContact(trustedContacts, {
        id: `tc_${Date.now().toString(36)}`,
        ...check.sanitized,
      });
      await saveTrustedContacts(next);
      setContactName('');
      setContactPhone('');
      setContactRelation('Family');
    } catch (err) {
      setContactError(err instanceof Error ? err.message : 'Unable to save trusted contact.');
    } finally {
      setSavingContact(false);
    }
  };

  const handleDeleteContact = async (contactId: string) => {
    setContactError('');
    setSavingContact(true);
    try {
      const next = removeTrustedContact(trustedContacts, contactId);
      await saveTrustedContacts(next);
    } catch (err) {
      setContactError(err instanceof Error ? err.message : 'Unable to remove contact.');
    } finally {
      setSavingContact(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Safety Shield emergency helplines and trusted contacts"
      data-testid="safety-shield-modal"
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Kaam Safety Shield · Emergency &amp; Trusted Contacts
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Quick-dial Pakistan emergency helplines, share active visit details, or notify up
                to {MAX_TRUSTED_CONTACTS} family members.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Safety Shield"
            className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Pakistan Emergency Helplines */}
        <div className="space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wide text-slate-600">
            Immediate Emergency Helplines (Pakistan)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {EMERGENCY_HELPLINES.map((line) => (
              <a
                key={line.id}
                href={line.telHref}
                className="p-3.5 rounded-xl border border-rose-200 bg-rose-50/60 hover:bg-rose-50 transition-colors flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-rose-950">
                    {language === 'ur' ? line.labelUr : line.labelEn}
                  </p>
                  <p className="text-[11px] text-rose-800 mt-0.5">{line.description}</p>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-700 text-white text-xs font-bold font-mono-tabular shrink-0">
                  <PhoneCall className="w-3.5 h-3.5" />
                  {line.number}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Live Visit Summary Share (when opened from an accepted / in-progress job) */}
        {job && (
          <div className="p-4 rounded-xl bg-teal-50/60 border border-teal-200 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-bold text-teal-950">Share Active Visit Details</h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleCopySummary()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-teal-300 hover:bg-teal-50 text-xs font-semibold text-teal-900"
                >
                  {copiedSummary ? (
                    <Check className="w-3.5 h-3.5 text-teal-700" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-teal-700" />
                  )}
                  {copiedSummary ? 'Copied' : 'Copy Visit Info'}
                </button>
                <button
                  type="button"
                  onClick={() => void handleNativeShare()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  Share Live Visit
                </button>
              </div>
            </div>

            <pre className="p-3 rounded-lg bg-white border border-teal-200 text-[11px] text-slate-700 whitespace-pre-wrap font-sans leading-relaxed select-all">
              {visitSummary}
            </pre>

            {shareFeedback && <p className="text-xs font-medium text-teal-900">{shareFeedback}</p>}
          </div>
        )}

        {/* Saved Trusted Contacts (up to 5) */}
        <div className="space-y-3 pt-1 border-t border-slate-200">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs font-bold uppercase tracking-wide text-slate-700">
              Trusted Contacts ({trustedContacts.length}/{MAX_TRUSTED_CONTACTS})
            </h3>
            <span className="text-[11px] text-slate-500">Saved privately on your account</span>
          </div>

          {trustedContacts.length > 0 ? (
            <div className="space-y-2">
              {trustedContacts.map((tc) => (
                <div
                  key={tc.id}
                  className="p-3 rounded-xl bg-[#FAFAF9] border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <UserCheck className="w-4 h-4 text-teal-700 shrink-0" />
                    <div className="min-w-0">
                      <p className="font-bold text-slate-900 truncate">
                        {tc.name}{' '}
                        <span className="font-normal text-slate-500">· {tc.relation}</span>
                      </p>
                      <p className="font-mono-tabular text-slate-600">{tc.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={`tel:${tc.phone}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-700 text-[11px] font-semibold text-slate-800"
                    >
                      <PhoneCall className="w-3 h-3 text-teal-700" />
                      Call
                    </a>
                    {job && (
                      <a
                        href={`sms:${tc.phone}?body=${encodeURIComponent(visitSummary)}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-teal-50 border border-teal-200 hover:bg-teal-100 text-[11px] font-semibold text-teal-900"
                      >
                        SMS Visit
                      </a>
                    )}
                    <button
                      type="button"
                      disabled={savingContact}
                      onClick={() => void handleDeleteContact(tc.id)}
                      aria-label={`Remove ${tc.name} from trusted contacts`}
                      className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-rose-700 hover:border-rose-200"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500 bg-[#FAFAF9] border border-slate-200 rounded-xl p-3">
              Add a family member or friend below so you can call or send active booking details in
              one tap.
            </p>
          )}

          {trustedContacts.length < MAX_TRUSTED_CONTACTS && (
            <form onSubmit={handleAddContact} className="space-y-2.5 pt-1">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="text"
                  maxLength={60}
                  aria-label="Trusted contact name"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Name (e.g. Hamza)"
                  className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                />
                <input
                  type="tel"
                  maxLength={30}
                  aria-label="Trusted contact phone"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="0300-1234567"
                  className="px-3 py-2 text-xs font-mono-tabular bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                />
                <input
                  type="text"
                  maxLength={40}
                  aria-label="Relationship"
                  value={contactRelation}
                  onChange={(e) => setContactRelation(e.target.value)}
                  placeholder="Relation (Brother, Spouse)"
                  className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                />
              </div>

              {contactError && (
                <p role="alert" className="text-xs text-rose-700">
                  {contactError}
                </p>
              )}

              <button
                type="submit"
                disabled={savingContact}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold disabled:opacity-60"
              >
                <Plus className="w-3.5 h-3.5" />
                {savingContact ? 'Saving...' : 'Add Trusted Contact'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
