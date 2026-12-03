import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Mail,
  MessageSquareWarning,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import type { AppRoute } from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import type { ContactMessageCategory } from '../types/kaam';
import { CONTACT_CATEGORY_LABELS, validateContactMessageInput } from '../utils/kaamLogic';

interface ContactPageProps {
  navigate: (route: AppRoute, query?: string) => void;
}

export function ContactPage({ navigate }: ContactPageProps) {
  const { user, userAccount } = useAuth();

  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [category, setCategory] = useState<ContactMessageCategory>('complaint');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);

  useEffect(() => {
    if (userAccount) {
      setSenderName((prev) => prev || userAccount.displayName || '');
      setSenderEmail((prev) => prev || userAccount.email || user?.email || '');
      setSenderPhone((prev) => prev || userAccount.phone || '');
    } else if (user) {
      setSenderName((prev) => prev || user.displayName || '');
      setSenderEmail((prev) => prev || user.email || '');
    }
  }, [user, userAccount]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    const check = validateContactMessageInput({
      senderName,
      senderEmail,
      senderPhone,
      category,
      subject,
      message,
    });

    if (!check.valid) {
      setFieldErrors(check.fieldErrors);
      setSubmitError(check.error || 'Please review the highlighted fields.');
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    try {
      const { createContactMessage } = await import('../services/firestoreService');
      const id = await createContactMessage({
        senderUid: user?.uid || '',
        senderName: check.sanitized.senderName,
        senderEmail: check.sanitized.senderEmail,
        senderPhone: check.sanitized.senderPhone,
        category: check.sanitized.category,
        subject: check.sanitized.subject,
        message: check.sanitized.message,
      });
      setSubmittedRefId(id);
      setSubject('');
      setMessage('');
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to send your message right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="kaam-page-canvas py-12 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Info & Admin Center Routing Explanation */}
        <aside className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
              کام · Contact &amp; Support Center
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Contact Us &amp; Submit Complaints
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Have a question, platform feedback, account verification issue, or service complaint?
              Every submission sent here goes straight into the{' '}
              <span className="font-semibold text-slate-900">Kaam Admin Center</span> where verified
              platform staff review, track, and resolve reports.
            </p>

            <div className="space-y-3 pt-2 border-t border-slate-200 text-xs text-slate-700">
              <div className="flex items-start gap-2.5">
                <MessageSquareWarning className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-900 block">
                    Direct Admin Center Delivery
                  </span>
                  <span>
                    Complaints, safety concerns, and support messages appear immediately in our
                    moderated Admin Dashboard queue.
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-900 block">
                    Privacy &amp; Safety Protected
                  </span>
                  <span>
                    Your contact details and message are readable only by verified Kaam staff and
                    are never published publicly.
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-900 block">Founder &amp; Leadership</span>
                  <span>
                    Founded by <strong>Ayan Ahmed</strong> (Founder of Empact &amp; AI CEO).{' '}
                    <a
                      href="https://www.linkedin.com/in/ayan-ahmed1712"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-teal-700 font-semibold hover:underline"
                    >
                      LinkedIn
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3 text-xs">
              <button
                type="button"
                onClick={() => navigate('/about')}
                className="font-semibold text-teal-700 hover:underline"
              >
                About Kaam
              </button>
              <span className="text-slate-300">·</span>
              <button
                type="button"
                onClick={() => navigate('/founder')}
                className="font-semibold text-slate-700 hover:text-slate-900"
              >
                Meet Founder
              </button>
              <span className="text-slate-300">·</span>
              <button
                type="button"
                onClick={() => navigate('/client-policy')}
                className="text-slate-600 hover:text-slate-900"
              >
                Client &amp; Safety Policies
              </button>
            </div>
          </div>
        </aside>

        {/* Right: Contact & Complaint Form */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <h2 className="text-xl font-bold text-slate-900">Send a Message or Complaint</h2>
            <p className="text-xs text-slate-500 mt-1">
              Fields marked with * are required so our staff team can follow up accurately.
            </p>
          </div>

          {submittedRefId && (
            <div
              role="status"
              data-testid="contact-success-banner"
              className="p-4 rounded-xl bg-teal-50 border border-teal-200 text-sm text-teal-950 space-y-1.5"
            >
              <div className="flex items-center gap-2 font-bold text-teal-900">
                <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0" />
                <span>Your message has been delivered to the Kaam Admin Center</span>
              </div>
              <p className="text-xs text-teal-800">
                Reference ID:{' '}
                <span className="font-mono-tabular font-semibold">{submittedRefId}</span>. Our
                verified moderation staff will review your submission shortly.
              </p>
            </div>
          )}

          {submitError && (
            <div
              role="alert"
              className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{submitError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-slate-700"
                >
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  maxLength={80}
                  value={senderName}
                  onChange={(e) => {
                    setSenderName(e.target.value);
                    if (fieldErrors.senderName) {
                      setFieldErrors((prev) => ({ ...prev, senderName: '' }));
                    }
                  }}
                  placeholder="e.g. Ayesha Tariq"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                />
                {fieldErrors.senderName && (
                  <p className="text-xs text-rose-700">{fieldErrors.senderName}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-slate-700"
                >
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  maxLength={120}
                  value={senderEmail}
                  onChange={(e) => {
                    setSenderEmail(e.target.value);
                    if (fieldErrors.senderEmail) {
                      setFieldErrors((prev) => ({ ...prev, senderEmail: '' }));
                    }
                  }}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                />
                {fieldErrors.senderEmail && (
                  <p className="text-xs text-rose-700">{fieldErrors.senderEmail}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-phone"
                  className="block text-sm font-medium text-slate-700"
                >
                  Phone Number (Optional)
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  maxLength={30}
                  value={senderPhone}
                  onChange={(e) => {
                    setSenderPhone(e.target.value);
                    if (fieldErrors.senderPhone) {
                      setFieldErrors((prev) => ({ ...prev, senderPhone: '' }));
                    }
                  }}
                  placeholder="0300-1234567"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                />
                {fieldErrors.senderPhone && (
                  <p className="text-xs text-rose-700">{fieldErrors.senderPhone}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-category"
                  className="block text-sm font-medium text-slate-700"
                >
                  Message Type *
                </label>
                <select
                  id="contact-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ContactMessageCategory)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                >
                  {(Object.keys(CONTACT_CATEGORY_LABELS) as ContactMessageCategory[]).map((key) => (
                    <option key={key} value={key}>
                      {CONTACT_CATEGORY_LABELS[key]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-subject"
                className="block text-sm font-medium text-slate-700"
              >
                Subject *
              </label>
              <input
                id="contact-subject"
                type="text"
                maxLength={120}
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (fieldErrors.subject) {
                    setFieldErrors((prev) => ({ ...prev, subject: '' }));
                  }
                }}
                placeholder="e.g. Complaint about late arrival or question about CNIC review"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
              />
              {fieldErrors.subject && (
                <p className="text-xs text-rose-700">{fieldErrors.subject}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-slate-700"
              >
                Message or Complaint Details *
              </label>
              <textarea
                id="contact-message"
                rows={5}
                maxLength={1200}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (fieldErrors.message) {
                    setFieldErrors((prev) => ({ ...prev, message: '' }));
                  }
                }}
                placeholder="Write clear details—including booking date, neighborhood, or what help you need—so our Admin Center team can assist quickly..."
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700 resize-y"
              />
              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <span>{fieldErrors.message ? '' : 'Minimum 10 characters'}</span>
                <span className="font-mono-tabular">{message.length}/1200</span>
              </div>
              {fieldErrors.message && (
                <p className="text-xs text-rose-700">{fieldErrors.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold transition-colors disabled:opacity-60"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? 'Sending to Admin Center...' : 'Submit Message'}</span>
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
