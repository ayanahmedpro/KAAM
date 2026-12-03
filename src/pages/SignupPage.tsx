import {
  AlertCircle,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Gift,
  IdCard,
  Lock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Trash2,
  Upload,
  User as UserIcon,
} from 'lucide-react';
import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { BrandLogo } from '../components/BrandLogo';
import type { AppRoute } from '../components/Navbar';
import { loadPendingReferralCode, useAuth } from '../context/AuthContext';
import type { AccountType } from '../types/kaam';
import { compressCnicImageFile, formatDataUrlSizeKb } from '../utils/imageUpload';
import { normalizeReferralCode, validateMandatoryAccountFields } from '../utils/kaamLogic';

interface SignupPageProps {
  navigate: (route: AppRoute, query?: string) => void;
}

function getReturnParamsFromUrl() {
  const rawSearch = typeof window !== 'undefined' ? window.location.search : '';
  const params = new URLSearchParams(rawSearch);
  const redirect = params.get('redirect');
  const service = params.get('service') || '';
  const city = params.get('city') || '';
  const area = params.get('area') || '';
  const isPostFlow = redirect === 'post' || Boolean(service || city || area);

  const postParams = new URLSearchParams();
  if (isPostFlow) postParams.set('post', '1');
  if (service) postParams.set('service', service);
  if (city) postParams.set('city', city);
  if (area) postParams.set('area', area);

  const initialAreaLabel = area && city ? `${area}, ${city}` : area || city || '';

  const refCode =
    normalizeReferralCode(params.get('ref') || '') ||
    (typeof window !== 'undefined' ? loadPendingReferralCode() : '');

  return {
    isPostFlow,
    initialAreaLabel,
    initialReferralCode: refCode,
    rawQuery: rawSearch.replace(/^\?/, ''),
    postQuery: postParams.toString(),
  };
}

export function SignupPage({ navigate }: SignupPageProps) {
  const returnContext = getReturnParamsFromUrl();
  const { loginWithGoogle, signupWithEmail } = useAuth();
  const [accountType, setAccountType] = useState<AccountType>('customer');
  const [displayName, setDisplayName] = useState('');
  const [defaultArea, setDefaultArea] = useState(returnContext.initialAreaLabel);
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [referralCode, setReferralCode] = useState(returnContext.initialReferralCode);
  const [cnicFrontDataUrl, setCnicFrontDataUrl] = useState('');
  const [cnicBackDataUrl, setCnicBackDataUrl] = useState('');
  const [cnicFrontName, setCnicFrontName] = useState('');
  const [cnicBackName, setCnicBackName] = useState('');
  const [processingFront, setProcessingFront] = useState(false);
  const [processingBack, setProcessingBack] = useState(false);
  const [acceptedPolicies, setAcceptedPolicies] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [verificationSent, setVerificationSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const cnicFrontInputRef = useRef<HTMLInputElement | null>(null);
  const cnicBackInputRef = useRef<HTMLInputElement | null>(null);

  const clearFieldError = (key: string) => {
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const mapAuthError = (err: unknown): string => {
    const code = (err as { code?: string })?.code || '';
    if (code === 'auth/operation-not-allowed') {
      return 'Email/Password sign-up is not yet enabled in Firebase Console (Authentication → Sign-in method). Please use "Continue with Google" below or enable Email/Password in Firebase Console.';
    }
    if (code === 'auth/email-already-in-use') {
      return 'An account with this email already exists. Please log in instead.';
    }
    if (code === 'auth/weak-password') {
      return 'Please choose a stronger password (at least 6 characters).';
    }
    if (code === 'auth/popup-closed-by-user') {
      return 'Google sign-up popup was closed before completing.';
    }
    return err instanceof Error ? err.message : 'Unable to create account. Please try again.';
  };

  const handleCnicUpload = async (side: 'front' | 'back', e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setError('');
    clearFieldError(side === 'front' ? 'cnicFront' : 'cnicBack');

    if (side === 'front') setProcessingFront(true);
    else setProcessingBack(true);

    try {
      const compressed = await compressCnicImageFile(file);
      if (side === 'front') {
        setCnicFrontDataUrl(compressed);
        setCnicFrontName(file.name);
      } else {
        setCnicBackDataUrl(compressed);
        setCnicBackName(file.name);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to process CNIC photo.';
      setError(msg);
      setFieldErrors((prev) => ({
        ...prev,
        [side === 'front' ? 'cnicFront' : 'cnicBack']: msg,
      }));
    } finally {
      if (side === 'front') setProcessingFront(false);
      else setProcessingBack(false);
    }
  };

  const handleGoogleSignup = async () => {
    setError('');
    const check = validateMandatoryAccountFields({
      displayName,
      phone,
      email,
      requireEmailAndPassword: false,
      cnicFrontDataUrl,
      cnicBackDataUrl,
      acceptedPolicies,
    });
    if (!check.valid) {
      setFieldErrors(check.fieldErrors);
      setError(check.error || 'Please complete all mandatory fields before signing up.');
      return;
    }

    setFieldErrors({});
    setLoading(true);
    try {
      await loginWithGoogle({
        displayName,
        accountType,
        defaultArea,
        phone,
        address,
        cnicFrontDataUrl,
        cnicBackDataUrl,
        referralCode: referralCode.trim() || undefined,
      });
      navigate('/app', returnContext.postQuery || undefined);
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleEmailSignup = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const check = validateMandatoryAccountFields({
      displayName,
      phone,
      email,
      password,
      requireEmailAndPassword: true,
      cnicFrontDataUrl,
      cnicBackDataUrl,
      acceptedPolicies,
    });
    if (!check.valid) {
      setFieldErrors(check.fieldErrors);
      setError(check.error || 'Please complete all mandatory fields before creating your account.');
      return;
    }

    setFieldErrors({});
    setLoading(true);
    try {
      await signupWithEmail({
        displayName,
        email,
        password,
        accountType,
        defaultArea,
        phone,
        address,
        cnicFrontDataUrl,
        cnicBackDataUrl,
        referralCode: referralCode.trim() || undefined,
      });
      setVerificationSent(true);
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  if (verificationSent) {
    return (
      <div className="min-h-[calc(100vh-12rem)] kaam-page-canvas py-12 px-6 flex items-center justify-center">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-8 space-y-5">
          <h1 className="text-2xl font-bold text-slate-900">Verify your email address</h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            We sent a verification link to <span className="font-semibold text-slate-900">{email}</span>.
            Click the link in your inbox, then open the marketplace to finalize your profile and
            CNIC verification.
          </p>
          <button
            type="button"
            onClick={() => navigate('/app', returnContext.postQuery || undefined)}
            className="w-full py-3 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold transition-colors"
          >
            Continue to Marketplace
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-12rem)] kaam-page-canvas py-10 px-6 flex items-center justify-center">
      <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-teal-700">
            <BrandLogo size="sm" />
            <span aria-hidden="true" className="text-slate-400">·</span>
            <span>Create verified account</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Join Kaam as a customer or skilled worker
          </h1>
          <p className="text-sm text-slate-600">
            Name, Phone Number, Email, CNIC Front, and CNIC Back are mandatory for account creation.
            Your CNIC and phone number stay strictly private.
          </p>
        </div>

        {/* Role Selector */}
        <div className="space-y-2">
          <span className="block text-sm font-medium text-slate-700">I want to:</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setAccountType('customer')}
              className={`p-3.5 rounded-xl border text-left transition-colors ${
                accountType === 'customer'
                  ? 'border-teal-700 bg-teal-50/70 text-slate-900'
                  : 'border-slate-200 bg-[#FAFAF9] text-slate-700 hover:bg-white'
              }`}
            >
              <div className="flex items-center gap-2 font-semibold text-sm">
                <UserIcon className="w-4 h-4 text-teal-700 shrink-0" />
                <span>Hire Workers</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">Post tasks &amp; compare offers</p>
            </button>

            <button
              type="button"
              onClick={() => setAccountType('worker')}
              className={`p-3.5 rounded-xl border text-left transition-colors ${
                accountType === 'worker'
                  ? 'border-teal-700 bg-teal-50/70 text-slate-900'
                  : 'border-slate-200 bg-[#FAFAF9] text-slate-700 hover:bg-white'
              }`}
            >
              <div className="flex items-center gap-2 font-semibold text-sm">
                <Briefcase className="w-4 h-4 text-amber-700 shrink-0" />
                <span>Offer My Work (کاریگر)</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">Bid on nearby jobs &amp; get alerts</p>
            </button>
          </div>
        </div>

        <form onSubmit={handleEmailSignup} className="space-y-5" noValidate>
          {/* Mandatory Contact & Identity Section: Name, Phone Number, Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="signup-name" className="block text-sm font-medium text-slate-700">
                Full Name <span className="text-rose-600">*</span>
              </label>
              <input
                id="signup-name"
                type="text"
                required
                aria-required="true"
                aria-invalid={Boolean(fieldErrors.displayName)}
                value={displayName}
                onChange={(e) => {
                  setDisplayName(e.target.value);
                  clearFieldError('displayName');
                }}
                placeholder="e.g. Tariq Mahmood"
                className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-xl focus:outline-none focus:ring-2 ${
                  fieldErrors.displayName
                    ? 'border-rose-400 focus:border-rose-600 focus:ring-rose-500/15'
                    : 'border-slate-300 focus:border-teal-700 focus:ring-teal-700/15'
                }`}
              />
              {fieldErrors.displayName && (
                <p className="text-xs text-rose-700 font-medium">{fieldErrors.displayName}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="signup-phone" className="block text-sm font-medium text-slate-700">
                Phone Number <span className="text-rose-600">*</span>
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="signup-phone"
                  type="tel"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(fieldErrors.phone)}
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    clearFieldError('phone');
                  }}
                  placeholder="0300-1234567"
                  className={`w-full pl-9 pr-3.5 py-2.5 text-sm bg-white border rounded-xl focus:outline-none focus:ring-2 ${
                    fieldErrors.phone
                      ? 'border-rose-400 focus:border-rose-600 focus:ring-rose-500/15'
                      : 'border-slate-300 focus:border-teal-700 focus:ring-teal-700/15'
                  }`}
                />
              </div>
              {fieldErrors.phone && (
                <p className="text-xs text-rose-700 font-medium">{fieldErrors.phone}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="signup-email" className="block text-sm font-medium text-slate-700">
                Email Address <span className="text-rose-600">*</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="signup-email"
                  type="email"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(fieldErrors.email)}
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearFieldError('email');
                  }}
                  placeholder="you@example.com"
                  className={`w-full pl-10 pr-3.5 py-2.5 text-sm bg-white border rounded-xl focus:outline-none focus:ring-2 ${
                    fieldErrors.email
                      ? 'border-rose-400 focus:border-rose-600 focus:ring-rose-500/15'
                      : 'border-slate-300 focus:border-teal-700 focus:ring-teal-700/15'
                  }`}
                />
              </div>
              {fieldErrors.email && (
                <p className="text-xs text-rose-700 font-medium">{fieldErrors.email}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="signup-password" className="block text-sm font-medium text-slate-700">
                Password <span className="text-rose-600">*</span>
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="signup-password"
                  type="password"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(fieldErrors.password)}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    clearFieldError('password');
                  }}
                  placeholder="Minimum 6 characters"
                  className={`w-full pl-10 pr-3.5 py-2.5 text-sm bg-white border rounded-xl focus:outline-none focus:ring-2 ${
                    fieldErrors.password
                      ? 'border-rose-400 focus:border-rose-600 focus:ring-rose-500/15'
                      : 'border-slate-300 focus:border-teal-700 focus:ring-teal-700/15'
                  }`}
                />
              </div>
              {fieldErrors.password && (
                <p className="text-xs text-rose-700 font-medium">{fieldErrors.password}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="signup-area" className="block text-sm font-medium text-slate-700">
                Neighborhood / Area
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="signup-area"
                  type="text"
                  value={defaultArea}
                  onChange={(e) => setDefaultArea(e.target.value)}
                  placeholder="e.g. Gulberg III, Lahore"
                  className="w-full pl-9 pr-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="signup-address" className="block text-sm font-medium text-slate-700">
                Home / Shop address (private)
              </label>
              <input
                id="signup-address"
                type="text"
                maxLength={200}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="e.g. House 14, Block C"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="signup-referral" className="block text-sm font-medium text-slate-700">
              Friend Referral Code (optional — unlock Rs. 200 welcome bonus)
            </label>
            <div className="relative">
              <Gift className="w-4 h-4 text-teal-700 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="signup-referral"
                type="text"
                maxLength={12}
                value={referralCode}
                onChange={(e) => setReferralCode(normalizeReferralCode(e.target.value))}
                placeholder="e.g. KAAMAYAN1234"
                className="w-full pl-9 pr-3.5 py-2.5 text-sm font-mono-tabular uppercase bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15"
              />
            </div>
          </div>

          {/* Mandatory CNIC Front & CNIC Back File Upload Inputs */}
          <div className="p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <IdCard className="w-4 h-4 text-teal-700 shrink-0" />
                  <span>
                    CNIC Front &amp; CNIC Back Uploads <span className="text-rose-600">*</span>
                  </span>
                </div>
                <p className="text-xs text-slate-600">
                  Upload clear photos of both sides of your CNIC (JPG, PNG, or WebP). Stored in
                  owner-only private Firestore storage.
                </p>
              </div>
              <ShieldCheck className="w-5 h-5 text-teal-700 shrink-0" aria-hidden="true" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* CNIC Front */}
              <div className="space-y-2">
                <label
                  htmlFor="signup-cnic-front"
                  className="block text-xs font-semibold text-slate-700"
                >
                  CNIC Front <span className="text-rose-600">*</span>
                </label>
                <input
                  ref={cnicFrontInputRef}
                  id="signup-cnic-front"
                  name="cnicFront"
                  type="file"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(fieldErrors.cnicFront)}
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) => void handleCnicUpload('front', e)}
                  className="sr-only"
                />
                {cnicFrontDataUrl ? (
                  <div className="p-2.5 rounded-xl bg-white border border-teal-300 space-y-2">
                    <img
                      src={cnicFrontDataUrl}
                      alt="Uploaded CNIC Front preview"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-28 object-cover rounded-lg border border-slate-200"
                    />
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="inline-flex items-center gap-1 font-semibold text-teal-800 truncate">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{cnicFrontName || 'CNIC Front'}</span>
                        <span className="text-slate-500 font-normal">
                          ({formatDataUrlSizeKb(cnicFrontDataUrl)})
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setCnicFrontDataUrl('');
                          setCnicFrontName('');
                        }}
                        aria-label="Remove CNIC Front photo"
                        className="inline-flex items-center gap-1 text-rose-700 hover:text-rose-900 font-semibold shrink-0"
                      >
                        <Trash2 className="w-3 h-3" />
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => cnicFrontInputRef.current?.click()}
                    className={`w-full flex flex-col items-center justify-center gap-1.5 h-28 px-3 rounded-xl border border-dashed bg-white hover:border-teal-700 hover:bg-teal-50/40 text-center transition-colors ${
                      fieldErrors.cnicFront ? 'border-rose-400 bg-rose-50/30' : 'border-slate-300'
                    }`}
                  >
                    <Upload className="w-4 h-4 text-teal-700" />
                    <span className="text-xs font-semibold text-slate-800">
                      {processingFront ? 'Compressing image...' : 'Upload CNIC Front'}
                    </span>
                    <span className="text-[11px] text-slate-500">JPG, PNG, or WebP</span>
                  </button>
                )}
                {fieldErrors.cnicFront && (
                  <p className="text-xs text-rose-700 font-medium">{fieldErrors.cnicFront}</p>
                )}
              </div>

              {/* CNIC Back */}
              <div className="space-y-2">
                <label
                  htmlFor="signup-cnic-back"
                  className="block text-xs font-semibold text-slate-700"
                >
                  CNIC Back <span className="text-rose-600">*</span>
                </label>
                <input
                  ref={cnicBackInputRef}
                  id="signup-cnic-back"
                  name="cnicBack"
                  type="file"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(fieldErrors.cnicBack)}
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) => void handleCnicUpload('back', e)}
                  className="sr-only"
                />
                {cnicBackDataUrl ? (
                  <div className="p-2.5 rounded-xl bg-white border border-teal-300 space-y-2">
                    <img
                      src={cnicBackDataUrl}
                      alt="Uploaded CNIC Back preview"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-28 object-cover rounded-lg border border-slate-200"
                    />
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="inline-flex items-center gap-1 font-semibold text-teal-800 truncate">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{cnicBackName || 'CNIC Back'}</span>
                        <span className="text-slate-500 font-normal">
                          ({formatDataUrlSizeKb(cnicBackDataUrl)})
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setCnicBackDataUrl('');
                          setCnicBackName('');
                        }}
                        aria-label="Remove CNIC Back photo"
                        className="inline-flex items-center gap-1 text-rose-700 hover:text-rose-900 font-semibold shrink-0"
                      >
                        <Trash2 className="w-3 h-3" />
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => cnicBackInputRef.current?.click()}
                    className={`w-full flex flex-col items-center justify-center gap-1.5 h-28 px-3 rounded-xl border border-dashed bg-white hover:border-teal-700 hover:bg-teal-50/40 text-center transition-colors ${
                      fieldErrors.cnicBack ? 'border-rose-400 bg-rose-50/30' : 'border-slate-300'
                    }`}
                  >
                    <Upload className="w-4 h-4 text-teal-700" />
                    <span className="text-xs font-semibold text-slate-800">
                      {processingBack ? 'Compressing image...' : 'Upload CNIC Back'}
                    </span>
                    <span className="text-[11px] text-slate-500">JPG, PNG, or WebP</span>
                  </button>
                )}
                {fieldErrors.cnicBack && (
                  <p className="text-xs text-rose-700 font-medium">{fieldErrors.cnicBack}</p>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              className={`flex items-start gap-3 p-3.5 rounded-xl bg-[#FAFAF9] border cursor-pointer ${
                fieldErrors.acceptedPolicies ? 'border-rose-400' : 'border-slate-200'
              }`}
            >
              <input
                type="checkbox"
                checked={acceptedPolicies}
                onChange={(e) => {
                  setAcceptedPolicies(e.target.checked);
                  clearFieldError('acceptedPolicies');
                }}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-700"
              />
              <span className="text-xs text-slate-600 leading-relaxed">
                I agree to Kaam&apos;s{' '}
                <a
                  href="/terms"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/terms');
                  }}
                  className="font-semibold text-teal-700 underline underline-offset-2"
                >
                  Terms &amp; Conditions
                </a>
                ,{' '}
                <a
                  href="/privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/privacy');
                  }}
                  className="font-semibold text-teal-700 underline underline-offset-2"
                >
                  Privacy Policy
                </a>
                ,{' '}
                <a
                  href="/client-policy"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/client-policy');
                  }}
                  className="font-semibold text-teal-700 underline underline-offset-2"
                >
                  Client Policy
                </a>
                , and{' '}
                <a
                  href="/worker-policy"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/worker-policy');
                  }}
                  className="font-semibold text-teal-700 underline underline-offset-2"
                >
                  Worker Policy
                </a>
                .
              </span>
            </label>
            {fieldErrors.acceptedPolicies && (
              <p className="text-xs text-rose-700 font-medium">{fieldErrors.acceptedPolicies}</p>
            )}
          </div>

          {error && (
            <div
              role="alert"
              className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || processingFront || processingBack}
            className="w-full py-3 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
          >
            {loading ? 'Creating account...' : 'Create Verified Account'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="relative flex items-center py-1">
          <div className="flex-grow border-t border-slate-200" />
          <span className="shrink mx-3 text-xs font-medium text-slate-400">
            or finish with Google (requires Name, Phone &amp; CNIC above)
          </span>
          <div className="flex-grow border-t border-slate-200" />
        </div>

        <button
          type="button"
          onClick={handleGoogleSignup}
          disabled={loading || processingFront || processingBack}
          className="w-full py-3 px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-sm font-semibold flex items-center justify-center gap-3 transition-colors disabled:opacity-60"
        >
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
            />
          </svg>
          Sign up with Google
        </button>

        <div className="pt-4 border-t border-slate-200 text-center text-sm text-slate-600">
          Already have an account?{' '}
          <a
            href="/login"
            onClick={(e) => {
              e.preventDefault();
              navigate('/login', returnContext.rawQuery || undefined);
            }}
            className="font-semibold text-teal-700 hover:underline"
          >
            Log in
          </a>
        </div>
      </div>
    </div>
  );
}
