import {
  AlertCircle,
  AlertTriangle,
  Award,
  BadgeCheck,
  CheckCircle2,
  Eye,
  Flag,
  IdCard,
  Lock,
  Mail,
  Palette,
  RotateCcw,
  Search,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserCheck,
  UserPlus,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import type { AppRoute } from '../components/Navbar';
import { OccasionMotifIcon } from '../components/OccasionMotifIcon';
import { OccasionHeaderArtwork } from '../components/OccasionStageLayer';
import { VerifiedWorkerBadge } from '../components/VerifiedWorkerBadge';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { SERVICE_BY_ID } from '../data/services';
import {
  fetchUserKycForAdmin,
  fetchWorkerCredentialsForAdmin,
  moderateUserRegistration,
  moderateWorkerVerificationBadge,
  removeStaffMember,
  subscribeAllContactMessagesForAdmin,
  subscribeAllDisputesForAdmin,
  subscribeAllStaffMembers,
  subscribeAllUsersForAdmin,
  subscribeAllWorkersForAdmin,
  updateContactMessageStatus,
  updateDisputeModeration,
  upsertStaffMember,
} from '../services/firestoreService';
import type {
  ContactMessage,
  ContactMessageStatus,
  DisputeReport,
  DisputeStatus,
  OccasionThemeId,
  StaffMember,
  StaffRole,
  UserAccount,
  UserKycDocument,
  UserVerificationStatus,
  WorkerCredentialsRecord,
  WorkerProfile,
  WorkerVerificationBadgeStatus,
} from '../types/kaam';
import {
  BOOTSTRAPPED_ADMIN_EMAIL,
  computeAdminQueueMetrics,
  CONTACT_CATEGORY_LABELS,
  DISPUTE_CATEGORY_LABELS,
  filterContactMessagesForAdmin,
  filterDisputesForAdmin,
  filterRegistrationsForAdmin,
  getEffectiveVerificationStatus,
  getWorkerVerificationBadgeInfo,
  OCCASION_THEME_LIST,
  sanitizeThemeCustomNote,
  validateCnicModerationDecision,
  validateWorkerBadgeModeration,
  WORKER_CREDENTIAL_TYPE_LABELS,
} from '../utils/kaamLogic';

interface AdminDashboardPageProps {
  navigate: (route: AppRoute, query?: string) => void;
}

type AdminTab =
  | 'registrations'
  | 'worker_badges'
  | 'disputes'
  | 'contact'
  | 'themes'
  | 'staff';

const STATUS_BADGE_MAP: Record<UserVerificationStatus, string> = {
  pending: 'bg-amber-50 text-amber-900 border-amber-200',
  approved: 'bg-teal-50 text-teal-800 border-teal-200',
  rejected: 'bg-rose-50 text-rose-800 border-rose-200',
};

const DISPUTE_STATUS_BADGE: Record<DisputeStatus, string> = {
  open: 'bg-rose-50 text-rose-800 border-rose-200',
  investigating: 'bg-amber-50 text-amber-900 border-amber-200',
  resolved: 'bg-teal-50 text-teal-800 border-teal-200',
  dismissed: 'bg-slate-100 text-slate-700 border-slate-200',
};

const CONTACT_STATUS_BADGE: Record<ContactMessageStatus, string> = {
  new: 'bg-rose-50 text-rose-800 border-rose-200',
  in_review: 'bg-amber-50 text-amber-900 border-amber-200',
  resolved: 'bg-teal-50 text-teal-800 border-teal-200',
};

export function AdminDashboardPage({ navigate }: AdminDashboardPageProps) {
  const { user, authReady, isStaff, staffCheckReady } = useAuth();
  const {
    occasionTheme,
    themeDef,
    customNote,
    updatedBy,
    savingTheme,
    themeError,
    themeSuccess,
    setOccasionTheme,
  } = useTheme();

  const [activeTab, setActiveTab] = useState<AdminTab>('registrations');
  const [customBannerNoteDraft, setCustomBannerNoteDraft] = useState(customNote);
  const [users, setUsers] = useState<UserAccount[]>([]);
  const [workers, setWorkers] = useState<WorkerProfile[]>([]);
  const [disputes, setDisputes] = useState<DisputeReport[]>([]);
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);
  const [staffMembers, setStaffMembers] = useState<StaffMember[]>([]);
  const [feedError, setFeedError] = useState('');

  // Registration & CNIC moderation state
  const [regFilter, setRegFilter] = useState<'all' | UserVerificationStatus>('pending');
  const [regSearch, setRegSearch] = useState('');
  const [expandedUserId, setExpandedUserId] = useState<string | null>(null);
  const [kycCache, setKycCache] = useState<Record<string, UserKycDocument | null>>({});
  const [loadingKycUid, setLoadingKycUid] = useState<string | null>(null);
  const [moderationNotes, setModerationNotes] = useState<Record<string, string>>({});
  const [suspendWorkerOnReject, setSuspendWorkerOnReject] = useState<Record<string, boolean>>({});
  const [moderatingUid, setModeratingUid] = useState<string | null>(null);
  const [regFeedback, setRegFeedback] = useState<Record<string, string>>({});
  const [zoomImage, setZoomImage] = useState<{ src: string; label: string } | null>(null);

  // Worker Verification Badge moderation state
  const [badgeFilter, setBadgeFilter] = useState<'all' | WorkerVerificationBadgeStatus>('pending');
  const [badgeSearch, setBadgeSearch] = useState('');
  const [expandedWorkerUid, setExpandedWorkerUid] = useState<string | null>(null);
  const [workerCredsCache, setWorkerCredsCache] = useState<
    Record<string, WorkerCredentialsRecord | null>
  >({});
  const [loadingCredsUid, setLoadingCredsUid] = useState<string | null>(null);
  const [badgeModerationNotes, setBadgeModerationNotes] = useState<Record<string, string>>({});
  const [badgeTitleDrafts, setBadgeTitleDrafts] = useState<Record<string, string>>({});
  const [moderatingBadgeUid, setModeratingBadgeUid] = useState<string | null>(null);
  const [badgeFeedback, setBadgeFeedback] = useState<Record<string, string>>({});

  // Dispute moderation state
  const [disputeFilter, setDisputeFilter] = useState<'all' | 'active' | DisputeStatus>('active');
  const [disputeSearch, setDisputeSearch] = useState('');
  const [disputeStatusDraft, setDisputeStatusDraft] = useState<Record<string, DisputeStatus>>({});
  const [disputeNoteDraft, setDisputeNoteDraft] = useState<Record<string, string>>({});
  const [pauseWorkerOnDispute, setPauseWorkerOnDispute] = useState<Record<string, boolean>>({});
  const [savingDisputeId, setSavingDisputeId] = useState<string | null>(null);
  const [disputeFeedback, setDisputeFeedback] = useState<Record<string, string>>({});

  // Contact Us & Complaints moderation state
  const [contactFilter, setContactFilter] = useState<'all' | 'active' | ContactMessageStatus>('active');
  const [contactSearch, setContactSearch] = useState('');
  const [contactStatusDraft, setContactStatusDraft] = useState<Record<string, ContactMessageStatus>>({});
  const [contactNoteDraft, setContactNoteDraft] = useState<Record<string, string>>({});
  const [savingContactId, setSavingContactId] = useState<string | null>(null);
  const [contactFeedback, setContactFeedback] = useState<Record<string, string>>({});

  // Staff roster form state
  const [newStaffUid, setNewStaffUid] = useState('');
  const [newStaffEmail, setNewStaffEmail] = useState('');
  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffRole, setNewStaffRole] = useState<StaffRole>('moderator');
  const [savingStaff, setSavingStaff] = useState(false);
  const [staffError, setStaffError] = useState('');
  const [staffFeedback, setStaffFeedback] = useState('');

  useEffect(() => {
    setCustomBannerNoteDraft(customNote);
  }, [customNote]);

  useEffect(() => {
    if (!zoomImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomImage]);

  const handleSelectOccasionTheme = async (themeId: OccasionThemeId) => {
    const nextNote =
      themeId === 'simple' ? '' : sanitizeThemeCustomNote(customBannerNoteDraft);
    await setOccasionTheme(themeId, { customNote: nextNote });
  };

  const handleSaveThemeCustomNote = async (e: FormEvent) => {
    e.preventDefault();
    await setOccasionTheme(occasionTheme, {
      customNote: sanitizeThemeCustomNote(customBannerNoteDraft),
    });
  };

  useEffect(() => {
    if (!authReady || !staffCheckReady || !user || !isStaff) {
      setUsers([]);
      setWorkers([]);
      setDisputes([]);
      setContactMessages([]);
      setStaffMembers([]);
      return;
    }

    setFeedError('');
    const unsubUsers = subscribeAllUsersForAdmin(
      (list) => setUsers(list),
      (err) => setFeedError(err.message)
    );
    const unsubWorkers = subscribeAllWorkersForAdmin(
      (list) => setWorkers(list),
      (err) => setFeedError(err.message)
    );
    const unsubDisputes = subscribeAllDisputesForAdmin(
      (list) => setDisputes(list),
      (err) => setFeedError(err.message)
    );
    const unsubContacts = subscribeAllContactMessagesForAdmin(
      (list) => setContactMessages(list),
      (err) => setFeedError(err.message)
    );
    const unsubStaff = subscribeAllStaffMembers(
      (list) => setStaffMembers(list),
      (err) => setFeedError(err.message)
    );

    return () => {
      unsubUsers();
      unsubWorkers();
      unsubDisputes();
      unsubContacts();
      unsubStaff();
    };
  }, [authReady, staffCheckReady, user, isStaff]);

  const metrics = useMemo(() => computeAdminQueueMetrics(users, disputes), [users, disputes]);
  const badgeQueueMetrics = useMemo(() => {
    let pending = 0;
    let verified = 0;
    let rejected = 0;
    let unverified = 0;
    for (const w of workers) {
      const info = getWorkerVerificationBadgeInfo(w);
      if (info.status === 'pending') pending += 1;
      else if (info.status === 'verified') verified += 1;
      else if (info.status === 'rejected') rejected += 1;
      else unverified += 1;
    }
    return { pending, verified, rejected, unverified, total: workers.length };
  }, [workers]);
  const activeContactCount = useMemo(
    () => contactMessages.filter((m) => m.status === 'new' || m.status === 'in_review').length,
    [contactMessages]
  );
  const filteredUsers = useMemo(
    () => filterRegistrationsForAdmin(users, regFilter, regSearch),
    [users, regFilter, regSearch]
  );
  const filteredWorkersForBadges = useMemo(() => {
    const q = badgeSearch.trim().toLowerCase();
    return workers.filter((w) => {
      const info = getWorkerVerificationBadgeInfo(w);
      if (badgeFilter !== 'all' && info.status !== badgeFilter) return false;
      if (!q) return true;
      const haystack = [
        w.displayName,
        w.workerTitle,
        w.city,
        w.area,
        w.uid,
        w.certificationTitle || '',
        SERVICE_BY_ID[w.primaryTrade]?.nameEn || '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [workers, badgeFilter, badgeSearch]);
  const filteredDisputes = useMemo(
    () => filterDisputesForAdmin(disputes, disputeFilter, disputeSearch),
    [disputes, disputeFilter, disputeSearch]
  );
  const filteredContactMessages = useMemo(
    () => filterContactMessagesForAdmin(contactMessages, contactFilter, contactSearch),
    [contactMessages, contactFilter, contactSearch]
  );

  const handleToggleInspectCnic = async (targetUser: UserAccount) => {
    if (expandedUserId === targetUser.uid) {
      setExpandedUserId(null);
      return;
    }
    setExpandedUserId(targetUser.uid);
    if (!(targetUser.uid in moderationNotes) && targetUser.verificationNotes) {
      setModerationNotes((prev) => ({
        ...prev,
        [targetUser.uid]: targetUser.verificationNotes || '',
      }));
    }
    if (targetUser.uid in kycCache) return;

    setLoadingKycUid(targetUser.uid);
    try {
      const kycDoc = await fetchUserKycForAdmin(targetUser.uid);
      setKycCache((prev) => ({ ...prev, [targetUser.uid]: kycDoc }));
    } catch (err) {
      setRegFeedback((prev) => ({
        ...prev,
        [targetUser.uid]: err instanceof Error ? err.message : 'Unable to load CNIC documents.',
      }));
    } finally {
      setLoadingKycUid(null);
    }
  };

  const handleModerateRegistration = async (
    targetUser: UserAccount,
    decision: 'approved' | 'rejected'
  ) => {
    if (!user?.email) return;
    const rawNote = moderationNotes[targetUser.uid] ?? '';
    const check = validateCnicModerationDecision(decision, rawNote);
    if (!check.valid) {
      setRegFeedback((prev) => ({
        ...prev,
        [targetUser.uid]: check.error || 'Enter moderation note.',
      }));
      return;
    }

    setModeratingUid(targetUser.uid);
    setRegFeedback((prev) => ({ ...prev, [targetUser.uid]: '' }));
    try {
      await moderateUserRegistration({
        uid: targetUser.uid,
        decision,
        notes: check.sanitizedNote,
        verifiedBy: user.email,
        suspendWorkerIfRejected:
          decision === 'rejected' && Boolean(suspendWorkerOnReject[targetUser.uid]),
      });
      setRegFeedback((prev) => ({
        ...prev,
        [targetUser.uid]:
          decision === 'approved'
            ? 'Registration & CNIC approved.'
            : 'Registration rejected and user notified.',
      }));
    } catch (err) {
      setRegFeedback((prev) => ({
        ...prev,
        [targetUser.uid]: err instanceof Error ? err.message : 'Moderation update failed.',
      }));
    } finally {
      setModeratingUid(null);
    }
  };

  const handleToggleInspectWorkerCreds = async (worker: WorkerProfile) => {
    if (expandedWorkerUid === worker.uid) {
      setExpandedWorkerUid(null);
      return;
    }
    setExpandedWorkerUid(worker.uid);
    if (!(worker.uid in badgeModerationNotes) && worker.verificationFeedback) {
      setBadgeModerationNotes((prev) => ({
        ...prev,
        [worker.uid]: worker.verificationFeedback || '',
      }));
    }
    if (!(worker.uid in badgeTitleDrafts) && worker.certificationTitle) {
      setBadgeTitleDrafts((prev) => ({
        ...prev,
        [worker.uid]: worker.certificationTitle || '',
      }));
    }
    if (worker.uid in workerCredsCache) return;

    setLoadingCredsUid(worker.uid);
    try {
      const creds = await fetchWorkerCredentialsForAdmin(worker.uid);
      setWorkerCredsCache((prev) => ({ ...prev, [worker.uid]: creds }));
      if (creds?.docs?.length && !badgeTitleDrafts[worker.uid] && !worker.certificationTitle) {
        setBadgeTitleDrafts((prev) => ({
          ...prev,
          [worker.uid]: creds.docs.map((d) => d.title).join(' · ').slice(0, 100),
        }));
      }
    } catch (err) {
      setBadgeFeedback((prev) => ({
        ...prev,
        [worker.uid]:
          err instanceof Error ? err.message : 'Unable to load worker credential documents.',
      }));
    } finally {
      setLoadingCredsUid(null);
    }
  };

  const handleModerateWorkerBadge = async (
    worker: WorkerProfile,
    decision: 'verified' | 'rejected'
  ) => {
    if (!user?.email) return;
    const rawNote = badgeModerationNotes[worker.uid] ?? '';
    const rawTitle = badgeTitleDrafts[worker.uid] ?? worker.certificationTitle ?? '';
    const check = validateWorkerBadgeModeration(decision, rawNote, rawTitle);
    if (!check.valid) {
      setBadgeFeedback((prev) => ({
        ...prev,
        [worker.uid]: check.error || 'Enter a moderation note.',
      }));
      return;
    }

    setModeratingBadgeUid(worker.uid);
    setBadgeFeedback((prev) => ({ ...prev, [worker.uid]: '' }));
    try {
      await moderateWorkerVerificationBadge({
        uid: worker.uid,
        decision,
        note: check.sanitizedNote,
        certificationTitle: check.sanitizedTitle,
        verifiedBy: user.email,
      });
      setBadgeFeedback((prev) => ({
        ...prev,
        [worker.uid]:
          decision === 'verified'
            ? 'Verified Worker Badge granted and published.'
            : 'Verification rejected and feedback sent to worker.',
      }));
    } catch (err) {
      setBadgeFeedback((prev) => ({
        ...prev,
        [worker.uid]: err instanceof Error ? err.message : 'Failed to update worker badge.',
      }));
    } finally {
      setModeratingBadgeUid(null);
    }
  };

  const handleSaveDispute = async (dispute: DisputeReport) => {
    if (!user?.email) return;
    const nextStatus = disputeStatusDraft[dispute.id] || dispute.status;
    const nextNote = disputeNoteDraft[dispute.id] ?? dispute.resolutionNote ?? '';
    const pauseId =
      pauseWorkerOnDispute[dispute.id] && dispute.reportedUserId
        ? dispute.reportedUserId
        : undefined;

    setSavingDisputeId(dispute.id);
    setDisputeFeedback((prev) => ({ ...prev, [dispute.id]: '' }));
    try {
      await updateDisputeModeration({
        disputeId: dispute.id,
        status: nextStatus,
        resolutionNote: nextNote,
        resolvedBy: user.email,
        pauseReportedWorkerId: pauseId,
      });
      setDisputeFeedback((prev) => ({
        ...prev,
        [dispute.id]: pauseId
          ? 'Dispute updated and reported worker listing paused.'
          : 'Dispute status saved.',
      }));
    } catch (err) {
      setDisputeFeedback((prev) => ({
        ...prev,
        [dispute.id]: err instanceof Error ? err.message : 'Unable to save dispute update.',
      }));
    } finally {
      setSavingDisputeId(null);
    }
  };

  const handleSaveContactMessage = async (msg: ContactMessage) => {
    if (!user?.email) return;
    const nextStatus = contactStatusDraft[msg.id] || msg.status;
    const nextNote = contactNoteDraft[msg.id] ?? msg.adminNote ?? '';

    setSavingContactId(msg.id);
    setContactFeedback((prev) => ({ ...prev, [msg.id]: '' }));
    try {
      await updateContactMessageStatus({
        messageId: msg.id,
        status: nextStatus,
        adminNote: nextNote,
        handledBy: user.email,
      });
      setContactFeedback((prev) => ({
        ...prev,
        [msg.id]: 'Contact inquiry / complaint updated.',
      }));
    } catch (err) {
      setContactFeedback((prev) => ({
        ...prev,
        [msg.id]: err instanceof Error ? err.message : 'Unable to save update.',
      }));
    } finally {
      setSavingContactId(null);
    }
  };

  const handleAddStaff = async (e: FormEvent) => {
    e.preventDefault();
    if (!user?.email) return;
    setStaffError('');
    setStaffFeedback('');

    if (newStaffUid.trim().length < 6) {
      setStaffError('Enter the exact Firebase Auth User UID (visible on user registration cards).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newStaffEmail.trim())) {
      setStaffError('Enter a valid verified email address for the staff member.');
      return;
    }
    if (newStaffName.trim().length < 2) {
      setStaffError('Enter staff member full name.');
      return;
    }

    setSavingStaff(true);
    try {
      await upsertStaffMember({
        uid: newStaffUid.trim(),
        email: newStaffEmail.trim(),
        displayName: newStaffName.trim(),
        role: newStaffRole,
        active: true,
        addedBy: user.email,
      });
      setNewStaffUid('');
      setNewStaffEmail('');
      setNewStaffName('');
      setStaffFeedback('Authorized staff member saved.');
    } catch (err) {
      setStaffError(err instanceof Error ? err.message : 'Failed to save staff member.');
    } finally {
      setSavingStaff(false);
    }
  };

  const handleToggleStaffActive = async (member: StaffMember) => {
    if (!user?.email) return;
    setStaffError('');
    try {
      await upsertStaffMember({
        uid: member.uid,
        email: member.email,
        displayName: member.displayName,
        role: member.role,
        active: !member.active,
        addedBy: member.addedBy || user.email,
      });
    } catch (err) {
      setStaffError(err instanceof Error ? err.message : 'Failed to update staff status.');
    }
  };

  const handleRemoveStaff = async (member: StaffMember) => {
    setStaffError('');
    try {
      await removeStaffMember(member.uid);
    } catch (err) {
      setStaffError(err instanceof Error ? err.message : 'Failed to remove staff record.');
    }
  };

  if (!authReady || (user && !staffCheckReady)) {
    return (
      <div className="min-h-[calc(100vh-12rem)] kaam-page-canvas py-16 px-6 flex items-center justify-center">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-2">
          <h1 className="text-xl font-bold text-slate-900">Admin Safety &amp; CNIC Console</h1>
          <p className="text-sm text-slate-600">Checking verified staff permissions...</p>
        </div>
      </div>
    );
  }

  if (!user || !isStaff) {
    return (
      <div className="min-h-[calc(100vh-12rem)] kaam-page-canvas py-16 px-6 flex items-center justify-center">
        <section
          data-testid="admin-access-denied"
          className="max-w-lg w-full bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-4"
        >
          <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" />
          </div>
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-rose-700">
              Restricted Area
            </p>
            <h1 className="text-xl font-bold text-slate-900">
              Verified Staff Access Required
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Kaam Admin Dashboard for CNIC identity verification and dispute moderation is
              strictly locked to verified platform staff accounts.
              {user && !user.emailVerified
                ? ' Your email address is not verified yet.'
                : user
                  ? ` Signed in as ${user.email}, which does not have staff authorization.`
                  : ''}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {!user && (
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold"
              >
                Staff Sign In
              </button>
            )}
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-slate-800 text-sm font-semibold"
            >
              Return Home
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div
      data-testid="admin-dashboard-shell"
      data-occasion={occasionTheme}
      className="min-h-[calc(100vh-12rem)] kaam-page-canvas py-10 px-6"
    >
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header + Quick Occasion Theme Switcher */}
        <div className="kaam-admin-header-card border rounded-2xl p-6 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              {occasionTheme !== 'simple' && <OccasionHeaderArtwork className="hidden sm:flex mt-0.5" />}
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-teal-50 border border-teal-200 text-xs font-bold text-teal-800">
                    {occasionTheme === 'simple' ? (
                      <ShieldCheck className="w-3.5 h-3.5" />
                    ) : (
                      <OccasionMotifIcon motif={themeDef.motif} className="w-3.5 h-3.5" />
                    )}
                    {occasionTheme === 'simple'
                      ? 'Verified Staff Console'
                      : `${themeDef.nameEn} Edition · Staff Console`}
                  </span>
                  {occasionTheme !== 'simple' && (
                    <span
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold text-white"
                      style={{ backgroundColor: themeDef.secondaryHex }}
                    >
                      <Sparkles className="w-3 h-3" />
                      {themeDef.occasionDateEn}
                    </span>
                  )}
                  <span className="text-xs text-slate-500">Signed in as {user.email}</span>
                </div>
                <h1 className="text-2xl font-bold text-slate-900">
                  {themeDef.dashboardHeadingEn}
                </h1>
                <p className="text-sm text-slate-600">{themeDef.dashboardSubtitleEn}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('registrations')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${
                  activeTab === 'registrations'
                    ? 'bg-teal-700 text-white border-teal-700'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                <IdCard className="w-3.5 h-3.5" />
                Registrations ({metrics.pendingRegistrations} pending)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('worker_badges')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${
                  activeTab === 'worker_badges'
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                <Award className="w-3.5 h-3.5" />
                Worker Badges ({badgeQueueMetrics.pending} pending)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('disputes')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${
                  activeTab === 'disputes'
                    ? 'bg-teal-700 text-white border-teal-700'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                Disputes ({metrics.openDisputes + metrics.investigatingDisputes} active)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('contact')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${
                  activeTab === 'contact'
                    ? 'bg-teal-700 text-white border-teal-700'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                <Mail className="w-3.5 h-3.5" />
                Contact &amp; Complaints ({activeContactCount} new)
              </button>
              <button
                type="button"
                data-testid="admin-tab-themes"
                onClick={() => setActiveTab('themes')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${
                  activeTab === 'themes'
                    ? 'bg-teal-700 text-white border-teal-700'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                <Palette className="w-3.5 h-3.5" />
                Festival Themes
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('staff')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${
                  activeTab === 'staff'
                    ? 'bg-teal-700 text-white border-teal-700'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                Staff Roster
              </button>
            </div>
          </div>

          {/* Instant Quick Occasion Theme Switcher Bar */}
          <div
            aria-label="Quick website occasion theme selector"
            className="pt-4 border-t border-slate-200/80 flex flex-col xl:flex-row xl:items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 shrink-0">
              <Palette className="w-4 h-4 text-teal-700 shrink-0" />
              <span>Website &amp; Dashboard Occasion Theme:</span>
              {savingTheme && (
                <span className="text-[11px] font-medium text-teal-700">Saving live...</span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {OCCASION_THEME_LIST.map((item) => {
                const isSelected = occasionTheme === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-testid={`quick-theme-btn-${item.id}`}
                    aria-pressed={isSelected}
                    disabled={savingTheme}
                    onClick={() => void handleSelectOccasionTheme(item.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all whitespace-nowrap disabled:opacity-60 ${
                      isSelected
                        ? 'bg-teal-700 text-white border-teal-700 shadow-xs'
                        : 'bg-white text-slate-800 border-slate-300 hover:border-teal-700'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="w-2.5 h-2.5 rounded-full border border-white/60 shrink-0"
                      style={{ backgroundColor: item.primaryHex }}
                    />
                    {item.motif !== 'none' && (
                      <OccasionMotifIcon motif={item.motif} className="w-3.5 h-3.5 shrink-0" />
                    )}
                    <span>{item.nameEn}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="kaam-kpi-card border rounded-2xl p-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500">Pending CNIC Review</p>
              <p className="text-2xl font-bold font-mono-tabular text-amber-700 mt-0.5">
                {metrics.pendingRegistrations}
              </p>
            </div>
            <IdCard className="w-5 h-5 text-amber-700" />
          </div>
          <div className="kaam-kpi-card border rounded-2xl p-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500">Approved Accounts</p>
              <p className="text-2xl font-bold font-mono-tabular text-teal-800 mt-0.5">
                {metrics.approvedRegistrations}
              </p>
            </div>
            <UserCheck className="w-5 h-5 text-teal-700" />
          </div>
          <div className="kaam-kpi-card border rounded-2xl p-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500">Active Disputes</p>
              <p className="text-2xl font-bold font-mono-tabular text-rose-700 mt-0.5">
                {metrics.openDisputes + metrics.investigatingDisputes}
              </p>
            </div>
            <ShieldAlert className="w-5 h-5 text-rose-700" />
          </div>
          <div className="kaam-kpi-card border rounded-2xl p-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500">Contact &amp; Complaints</p>
              <p className="text-2xl font-bold font-mono-tabular text-slate-900 mt-0.5">
                {activeContactCount}
              </p>
            </div>
            <Mail className="w-5 h-5 text-teal-700" />
          </div>
        </div>

        {feedError && (
          <div
            role="alert"
            className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-center gap-2"
          >
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{feedError}</span>
          </div>
        )}

        {/* TAB 1: REGISTRATIONS & CNIC VERIFICATION */}
        {activeTab === 'registrations' && (
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  User Registrations &amp; CNIC Identity Queue
                </h2>
                <p className="text-xs text-slate-500">
                  Inspect private CNIC front/back images and approve or reject new registrations.
                </p>
              </div>

              <div className="inline-flex flex-wrap p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl gap-1">
                {(
                  [
                    { id: 'pending', label: `Pending (${metrics.pendingRegistrations})` },
                    { id: 'all', label: `All (${metrics.totalUsers})` },
                    { id: 'approved', label: `Approved (${metrics.approvedRegistrations})` },
                    { id: 'rejected', label: `Rejected (${metrics.rejectedRegistrations})` },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setRegFilter(item.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                      regFilter === item.id
                        ? 'bg-white text-teal-800 border border-slate-200'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                type="search"
                aria-label="Search user registrations by name, email, phone, or area"
                value={regSearch}
                onChange={(e) => setRegSearch(e.target.value)}
                placeholder="Search registrations by name, email, phone, neighborhood, or UID..."
                className="w-full pl-10 pr-20 py-2.5 text-sm bg-[#FAFAF9] border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:border-teal-700"
              />
              {regSearch.trim() && (
                <button
                  type="button"
                  onClick={() => setRegSearch('')}
                  className="absolute right-2.5 px-2.5 py-1 text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-lg"
                >
                  Clear
                </button>
              )}
            </div>

            {filteredUsers.length === 0 ? (
              <div className="py-10 text-center text-sm text-slate-600">
                No user registrations match this filter.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredUsers.map((account) => {
                  const status = getEffectiveVerificationStatus(account);
                  const isExpanded = expandedUserId === account.uid;
                  const kycDoc = kycCache[account.uid];
                  const isLoadingKyc = loadingKycUid === account.uid;
                  const feedback = regFeedback[account.uid];

                  return (
                    <article
                      key={account.uid}
                      className="border border-slate-200 rounded-2xl p-5 bg-[#FAFAF9] space-y-4"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-base font-bold text-slate-900">
                              {account.displayName}
                            </h3>
                            <span
                              className={`px-2.5 py-0.5 rounded-lg text-[11px] font-semibold border capitalize ${STATUS_BADGE_MAP[status]}`}
                            >
                              {status}
                            </span>
                            <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] font-semibold text-slate-700 capitalize">
                              {account.accountType}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-md text-[11px] font-semibold border ${
                                account.cnicSubmitted
                                  ? 'bg-teal-50 border-teal-200 text-teal-800'
                                  : 'bg-amber-50 border-amber-200 text-amber-800'
                              }`}
                            >
                              {account.cnicSubmitted ? 'CNIC Uploaded' : 'Missing CNIC'}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600">
                            {account.email} · {account.phone || 'No phone'} ·{' '}
                            {account.defaultArea || 'No neighborhood'}
                          </p>
                          <p className="text-[11px] font-mono-tabular text-slate-500">
                            UID: {account.uid}
                            {account.verifiedBy ? ` · Reviewed by ${account.verifiedBy}` : ''}
                          </p>
                          {account.verificationNotes && (
                            <p className="text-xs text-slate-700 bg-white border border-slate-200 rounded-lg px-3 py-1.5 mt-1">
                              Staff Note: {account.verificationNotes}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => void handleToggleInspectCnic(account)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800"
                          >
                            <Eye className="w-3.5 h-3.5 text-teal-700" />
                            {isExpanded ? 'Hide CNIC & Actions' : 'Inspect CNIC & Review'}
                          </button>
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4">
                          {isLoadingKyc ? (
                            <p className="text-xs text-slate-600 py-4">
                              Loading encrypted CNIC front &amp; back photos...
                            </p>
                          ) : kycDoc ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-1.5">
                                <span className="block text-xs font-semibold text-slate-700">
                                  CNIC Front (click to enlarge)
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setZoomImage({
                                      src: kycDoc.cnicFrontDataUrl,
                                      label: `${account.displayName} — CNIC Front`,
                                    })
                                  }
                                  className="block w-full rounded-xl overflow-hidden border border-slate-200 hover:border-teal-700 focus:outline-none"
                                >
                                  <img
                                    src={kycDoc.cnicFrontDataUrl}
                                    alt={`${account.displayName} CNIC Front`}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-44 object-contain bg-slate-50"
                                  />
                                </button>
                              </div>

                              <div className="space-y-1.5">
                                <span className="block text-xs font-semibold text-slate-700">
                                  CNIC Back (click to enlarge)
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setZoomImage({
                                      src: kycDoc.cnicBackDataUrl,
                                      label: `${account.displayName} — CNIC Back`,
                                    })
                                  }
                                  className="block w-full rounded-xl overflow-hidden border border-slate-200 hover:border-teal-700 focus:outline-none"
                                >
                                  <img
                                    src={kycDoc.cnicBackDataUrl}
                                    alt={`${account.displayName} CNIC Back`}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-44 object-contain bg-slate-50"
                                  />
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center gap-2">
                              <AlertCircle className="w-4 h-4 shrink-0" />
                              <span>
                                This user has not uploaded CNIC Front &amp; Back photos yet.
                              </span>
                            </div>
                          )}

                          <div className="space-y-3 pt-2 border-t border-slate-200">
                            <div className="space-y-1">
                              <label
                                htmlFor={`mod-note-${account.uid}`}
                                className="block text-xs font-semibold text-slate-700"
                              >
                                Staff Review Note (required when rejecting)
                              </label>
                              <input
                                id={`mod-note-${account.uid}`}
                                maxLength={300}
                                value={moderationNotes[account.uid] ?? ''}
                                onChange={(e) =>
                                  setModerationNotes((prev) => ({
                                    ...prev,
                                    [account.uid]: e.target.value,
                                  }))
                                }
                                placeholder="e.g. Blurry CNIC back photo — please re-upload clear image"
                                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                              />
                            </div>

                            {account.accountType !== 'customer' && (
                              <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={Boolean(suspendWorkerOnReject[account.uid])}
                                  onChange={(e) =>
                                    setSuspendWorkerOnReject((prev) => ({
                                      ...prev,
                                      [account.uid]: e.target.checked,
                                    }))
                                  }
                                  className="h-4 w-4 rounded border-slate-300 text-rose-700"
                                />
                                Also mark worker profile offline when rejecting
                              </label>
                            )}

                            {feedback && (
                              <p className="text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg px-3 py-2">
                                {feedback}
                              </p>
                            )}

                            <div className="flex flex-wrap items-center gap-2.5">
                              <button
                                type="button"
                                disabled={moderatingUid === account.uid}
                                onClick={() => void handleModerateRegistration(account, 'approved')}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-60"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Approve Registration
                              </button>
                              <button
                                type="button"
                                disabled={moderatingUid === account.uid}
                                onClick={() => void handleModerateRegistration(account, 'rejected')}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold disabled:opacity-60"
                              >
                                <XCircle className="w-3.5 h-3.5" />
                                Reject Registration
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* TAB 1B: WORKER VERIFICATION BADGES & CERTIFICATIONS */}
        {activeTab === 'worker_badges' && (
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Worker Verification Badges &amp; Trade Credentials
                </h2>
                <p className="text-xs text-slate-500">
                  Inspect worker-uploaded diplomas, trade licenses, and IDs to grant or revoke the
                  public Verified badge.
                </p>
              </div>

              <div className="inline-flex flex-wrap p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl gap-1">
                {(
                  [
                    { id: 'pending', label: `Pending (${badgeQueueMetrics.pending})` },
                    { id: 'verified', label: `Verified (${badgeQueueMetrics.verified})` },
                    { id: 'rejected', label: `Rejected (${badgeQueueMetrics.rejected})` },
                    { id: 'all', label: `All Workers (${badgeQueueMetrics.total})` },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setBadgeFilter(item.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                      badgeFilter === item.id
                        ? 'bg-white text-emerald-800 border border-slate-200'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                type="search"
                aria-label="Search workers by name, trade, certification, city, or UID"
                value={badgeSearch}
                onChange={(e) => setBadgeSearch(e.target.value)}
                placeholder="Search workers by name, trade, city, certification title, or UID..."
                className="w-full pl-10 pr-20 py-2.5 text-sm bg-[#FAFAF9] border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:border-teal-700"
              />
              {badgeSearch.trim() && (
                <button
                  type="button"
                  onClick={() => setBadgeSearch('')}
                  className="absolute right-2.5 px-2.5 py-1 text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-lg"
                >
                  Clear
                </button>
              )}
            </div>

            {filteredWorkersForBadges.length === 0 ? (
              <div className="py-10 text-center text-sm text-slate-600">
                No worker badge submissions match this filter.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredWorkersForBadges.map((worker) => {
                  const badgeInfo = getWorkerVerificationBadgeInfo(worker);
                  const isExpanded = expandedWorkerUid === worker.uid;
                  const credsDoc = workerCredsCache[worker.uid];
                  const isLoadingCreds = loadingCredsUid === worker.uid;
                  const feedback = badgeFeedback[worker.uid];

                  return (
                    <article
                      key={worker.uid}
                      className="border border-slate-200 rounded-2xl p-5 bg-[#FAFAF9] space-y-4"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-base font-bold text-slate-900">
                              {worker.displayName}
                            </h3>
                            <VerifiedWorkerBadge
                              worker={worker}
                              size="sm"
                              showNonVerifiedStatus
                            />
                            <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] font-semibold text-slate-700">
                              {SERVICE_BY_ID[worker.primaryTrade]?.nameEn || worker.primaryTrade}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600">
                            {worker.workerTitle || 'Skilled Worker'} · {worker.area}, {worker.city}{' '}
                            · {worker.experienceYears} yrs exp
                          </p>
                          <p className="text-[11px] font-mono-tabular text-slate-500">
                            UID: {worker.uid}
                            {worker.verifiedBy ? ` · Reviewed by ${worker.verifiedBy}` : ''}
                            {worker.certificationTitle
                              ? ` · Credentials: ${worker.certificationTitle}`
                              : ''}
                          </p>
                          {worker.verificationFeedback && (
                            <p className="text-xs text-slate-700 bg-white border border-slate-200 rounded-lg px-3 py-1.5 mt-1">
                              Review Note: {worker.verificationFeedback}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => void handleToggleInspectWorkerCreds(worker)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800"
                          >
                            <Eye className="w-3.5 h-3.5 text-teal-700" />
                            {isExpanded
                              ? 'Hide Credentials'
                              : `Inspect Credentials (${badgeInfo.docCount || 'Docs'})`}
                          </button>
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4">
                          {isLoadingCreds ? (
                            <p className="text-xs text-slate-600 py-4">
                              Loading encrypted worker credential photos...
                            </p>
                          ) : credsDoc && credsDoc.docs.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              {credsDoc.docs.map((item) => (
                                <div key={item.id} className="space-y-1.5">
                                  <div>
                                    <span className="block text-[10px] font-bold uppercase tracking-wide text-teal-800">
                                      {WORKER_CREDENTIAL_TYPE_LABELS[item.docType] || item.docType}
                                    </span>
                                    <span className="block text-xs font-bold text-slate-900">
                                      {item.title}
                                    </span>
                                    {item.issuer ? (
                                      <span className="block text-[11px] text-slate-500">
                                        Issuer: {item.issuer}
                                      </span>
                                    ) : null}
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setZoomImage({
                                        src: item.imageDataUrl,
                                        label: `${worker.displayName} — ${item.title}`,
                                      })
                                    }
                                    className="block w-full rounded-xl overflow-hidden border border-slate-200 hover:border-teal-700 focus:outline-none"
                                  >
                                    <img
                                      src={item.imageDataUrl}
                                      alt={item.title}
                                      loading="lazy"
                                      decoding="async"
                                      className="w-full h-40 object-contain bg-slate-50"
                                    />
                                  </button>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center gap-2">
                              <AlertCircle className="w-4 h-4 shrink-0" />
                              <span>
                                This worker has not uploaded certifications or ID documents yet.
                              </span>
                            </div>
                          )}

                          <div className="space-y-3 pt-2 border-t border-slate-200">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              <div className="space-y-1">
                                <label
                                  htmlFor={`badge-title-${worker.uid}`}
                                  className="block text-xs font-semibold text-slate-700"
                                >
                                  Public Verified Credential Summary
                                </label>
                                <input
                                  id={`badge-title-${worker.uid}`}
                                  maxLength={100}
                                  value={
                                    badgeTitleDrafts[worker.uid] ?? worker.certificationTitle ?? ''
                                  }
                                  onChange={(e) =>
                                    setBadgeTitleDrafts((prev) => ({
                                      ...prev,
                                      [worker.uid]: e.target.value,
                                    }))
                                  }
                                  placeholder="e.g. TEVTA Electrical Diploma & CNIC Verified"
                                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                                />
                              </div>

                              <div className="space-y-1">
                                <label
                                  htmlFor={`badge-note-${worker.uid}`}
                                  className="block text-xs font-semibold text-slate-700"
                                >
                                  Staff Review Note (required when rejecting)
                                </label>
                                <input
                                  id={`badge-note-${worker.uid}`}
                                  maxLength={300}
                                  value={badgeModerationNotes[worker.uid] ?? ''}
                                  onChange={(e) =>
                                    setBadgeModerationNotes((prev) => ({
                                      ...prev,
                                      [worker.uid]: e.target.value,
                                    }))
                                  }
                                  placeholder="e.g. Certificate photo unclear or expired — please re-upload"
                                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                                />
                              </div>
                            </div>

                            {feedback && (
                              <p className="text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg px-3 py-2">
                                {feedback}
                              </p>
                            )}

                            <div className="flex flex-wrap items-center gap-2.5">
                              <button
                                type="button"
                                disabled={moderatingBadgeUid === worker.uid}
                                onClick={() => void handleModerateWorkerBadge(worker, 'verified')}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold disabled:opacity-60"
                              >
                                <BadgeCheck className="w-3.5 h-3.5" />
                                Approve &amp; Grant Verified Badge
                              </button>
                              <button
                                type="button"
                                disabled={moderatingBadgeUid === worker.uid}
                                onClick={() => void handleModerateWorkerBadge(worker, 'rejected')}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold disabled:opacity-60"
                              >
                                <XCircle className="w-3.5 h-3.5" />
                                Reject / Revoke Badge
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* TAB 2: DISPUTE RESOLUTION QUEUE */}
        {activeTab === 'disputes' && (
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Reported Disputes &amp; Safety Incidents
                </h2>
                <p className="text-xs text-slate-500">
                  Investigate reported bookings, record resolution notes, and pause unsafe worker
                  listings when needed.
                </p>
              </div>

              <div className="inline-flex flex-wrap p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl gap-1">
                {(
                  [
                    {
                      id: 'active',
                      label: `Active (${metrics.openDisputes + metrics.investigatingDisputes})`,
                    },
                    { id: 'all', label: `All (${disputes.length})` },
                    { id: 'resolved', label: 'Resolved' },
                    { id: 'dismissed', label: 'Dismissed' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setDisputeFilter(item.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                      disputeFilter === item.id
                        ? 'bg-white text-teal-800 border border-slate-200'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                type="search"
                aria-label="Search disputes by job title, party name, category, or description"
                value={disputeSearch}
                onChange={(e) => setDisputeSearch(e.target.value)}
                placeholder="Search disputes by job title, reporter, reported party, or keyword..."
                className="w-full pl-10 pr-20 py-2.5 text-sm bg-[#FAFAF9] border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:border-teal-700"
              />
              {disputeSearch.trim() && (
                <button
                  type="button"
                  onClick={() => setDisputeSearch('')}
                  className="absolute right-2.5 px-2.5 py-1 text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-lg"
                >
                  Clear
                </button>
              )}
            </div>

            {filteredDisputes.length === 0 ? (
              <div className="py-10 text-center text-sm text-slate-600">
                No reported disputes match this filter.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredDisputes.map((dispute) => {
                  const currentDraftStatus = disputeStatusDraft[dispute.id] || dispute.status;
                  const currentDraftNote =
                    disputeNoteDraft[dispute.id] ?? dispute.resolutionNote ?? '';
                  const feedback = disputeFeedback[dispute.id];

                  return (
                    <article
                      key={dispute.id}
                      className="border border-slate-200 rounded-2xl p-5 bg-[#FAFAF9] space-y-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`px-2.5 py-0.5 rounded-lg text-[11px] font-semibold border capitalize ${DISPUTE_STATUS_BADGE[dispute.status]}`}
                            >
                              {dispute.status}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-slate-800">
                              {DISPUTE_CATEGORY_LABELS[dispute.category] || dispute.category}
                            </span>
                            {dispute.jobId && (
                              <span className="text-[11px] font-mono-tabular text-slate-500">
                                Job: {dispute.jobId}
                              </span>
                            )}
                          </div>
                          <h3 className="text-base font-bold text-slate-900">{dispute.jobTitle}</h3>
                          <p className="text-xs text-slate-600">
                            Reported by <span className="font-semibold">{dispute.reporterName}</span>{' '}
                            ({dispute.reporterRole})
                            {dispute.reportedUserName
                              ? ` against ${dispute.reportedUserName}`
                              : ''}
                          </p>
                        </div>
                        <span className="text-[11px] font-mono-tabular text-slate-500">
                          {dispute.id}
                        </span>
                      </div>

                      <p className="text-xs text-slate-700 bg-white border border-slate-200 rounded-xl p-3.5 leading-relaxed">
                        {dispute.description}
                      </p>

                      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <div className="space-y-1">
                            <label
                              htmlFor={`disp-status-${dispute.id}`}
                              className="block text-xs font-semibold text-slate-700"
                            >
                              Dispute Status
                            </label>
                            <select
                              id={`disp-status-${dispute.id}`}
                              value={currentDraftStatus}
                              onChange={(e) =>
                                setDisputeStatusDraft((prev) => ({
                                  ...prev,
                                  [dispute.id]: e.target.value as DisputeStatus,
                                }))
                              }
                              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                            >
                              <option value="open">Open</option>
                              <option value="investigating">Investigating</option>
                              <option value="resolved">Resolved</option>
                              <option value="dismissed">Dismissed</option>
                            </select>
                          </div>

                          <div className="md:col-span-2 space-y-1">
                            <label
                              htmlFor={`disp-note-${dispute.id}`}
                              className="block text-xs font-semibold text-slate-700"
                            >
                              Staff Resolution Note
                            </label>
                            <input
                              id={`disp-note-${dispute.id}`}
                              maxLength={500}
                              value={currentDraftNote}
                              onChange={(e) =>
                                setDisputeNoteDraft((prev) => ({
                                  ...prev,
                                  [dispute.id]: e.target.value,
                                }))
                              }
                              placeholder="Record mediation outcome, fee refund guidance, or safety warning..."
                              className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                            />
                          </div>
                        </div>

                        {dispute.reportedUserId && (
                          <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={Boolean(pauseWorkerOnDispute[dispute.id])}
                              onChange={(e) =>
                                setPauseWorkerOnDispute((prev) => ({
                                  ...prev,
                                  [dispute.id]: e.target.checked,
                                }))
                              }
                              className="h-4 w-4 rounded border-slate-300 text-rose-700"
                            />
                            Pause reported worker&apos;s public availability ({dispute.reportedUserName || dispute.reportedUserId})
                          </label>
                        )}

                        {feedback && (
                          <p className="text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg px-3 py-2">
                            {feedback}
                          </p>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] text-slate-500">
                            {dispute.resolvedBy ? `Last updated by ${dispute.resolvedBy}` : 'Pending triage'}
                          </span>
                          <button
                            type="button"
                            disabled={savingDisputeId === dispute.id}
                            onClick={() => void handleSaveDispute(dispute)}
                            className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-60"
                          >
                            {savingDisputeId === dispute.id ? 'Saving...' : 'Save Dispute Update'}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* TAB 3: CONTACT US MESSAGES & COMPLAINTS */}
        {activeTab === 'contact' && (
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Contact Us Inbox &amp; User Complaints
                </h2>
                <p className="text-xs text-slate-500">
                  Messages, feedback, and complaints submitted via the Contact Us page arrive here
                  for verified staff review.
                </p>
              </div>

              <div className="inline-flex flex-wrap p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl gap-1">
                {(
                  [
                    { id: 'active', label: `Active (${activeContactCount})` },
                    { id: 'all', label: `All (${contactMessages.length})` },
                    { id: 'new', label: 'New' },
                    { id: 'in_review', label: 'In Review' },
                    { id: 'resolved', label: 'Resolved' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setContactFilter(item.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                      contactFilter === item.id
                        ? 'bg-white text-teal-800 border border-slate-200'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                type="search"
                aria-label="Search contact messages and complaints"
                value={contactSearch}
                onChange={(e) => setContactSearch(e.target.value)}
                placeholder="Search by sender name, email, phone, subject, or complaint text..."
                className="w-full pl-10 pr-20 py-2.5 text-sm bg-[#FAFAF9] border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:border-teal-700"
              />
              {contactSearch.trim() && (
                <button
                  type="button"
                  onClick={() => setContactSearch('')}
                  className="absolute right-2.5 px-2.5 py-1 text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-lg"
                >
                  Clear
                </button>
              )}
            </div>

            {filteredContactMessages.length === 0 ? (
              <div className="py-10 text-center text-sm text-slate-600">
                No contact inquiries or complaints match this filter.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredContactMessages.map((msg) => {
                  const currentStatus = contactStatusDraft[msg.id] || msg.status;
                  const currentNote = contactNoteDraft[msg.id] ?? msg.adminNote ?? '';
                  const feedback = contactFeedback[msg.id];

                  return (
                    <article
                      key={msg.id}
                      className="border border-slate-200 rounded-2xl p-5 bg-[#FAFAF9] space-y-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`px-2.5 py-0.5 rounded-lg text-[11px] font-semibold border capitalize ${CONTACT_STATUS_BADGE[msg.status]}`}
                            >
                              {msg.status.replace('_', ' ')}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-slate-800">
                              {CONTACT_CATEGORY_LABELS[msg.category] || msg.category}
                            </span>
                          </div>
                          <h3 className="text-base font-bold text-slate-900">{msg.subject}</h3>
                          <p className="text-xs text-slate-600">
                            From <span className="font-semibold">{msg.senderName}</span> ·{' '}
                            {msg.senderEmail}
                            {msg.senderPhone ? ` · ${msg.senderPhone}` : ''}
                            {msg.senderUid ? ` · UID: ${msg.senderUid}` : ' · Public Visitor'}
                          </p>
                        </div>
                        <span className="text-[11px] font-mono-tabular text-slate-500">
                          {msg.id}
                        </span>
                      </div>

                      <p className="text-xs text-slate-700 bg-white border border-slate-200 rounded-xl p-3.5 leading-relaxed whitespace-pre-line">
                        {msg.message}
                      </p>

                      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <div className="space-y-1">
                            <label
                              htmlFor={`contact-status-${msg.id}`}
                              className="block text-xs font-semibold text-slate-700"
                            >
                              Ticket Status
                            </label>
                            <select
                              id={`contact-status-${msg.id}`}
                              value={currentStatus}
                              onChange={(e) =>
                                setContactStatusDraft((prev) => ({
                                  ...prev,
                                  [msg.id]: e.target.value as ContactMessageStatus,
                                }))
                              }
                              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                            >
                              <option value="new">New</option>
                              <option value="in_review">In Review</option>
                              <option value="resolved">Resolved</option>
                            </select>
                          </div>

                          <div className="md:col-span-2 space-y-1">
                            <label
                              htmlFor={`contact-note-${msg.id}`}
                              className="block text-xs font-semibold text-slate-700"
                            >
                              Admin Response / Action Note
                            </label>
                            <input
                              id={`contact-note-${msg.id}`}
                              maxLength={500}
                              value={currentNote}
                              onChange={(e) =>
                                setContactNoteDraft((prev) => ({
                                  ...prev,
                                  [msg.id]: e.target.value,
                                }))
                              }
                              placeholder="Record follow-up notes, outreach summary, or complaint resolution..."
                              className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                            />
                          </div>
                        </div>

                        {feedback && (
                          <p className="text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg px-3 py-2">
                            {feedback}
                          </p>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] text-slate-500">
                            {msg.handledBy ? `Last updated by ${msg.handledBy}` : 'Awaiting staff response'}
                          </span>
                          <button
                            type="button"
                            disabled={savingContactId === msg.id}
                            onClick={() => void handleSaveContactMessage(msg)}
                            className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-60"
                          >
                            {savingContactId === msg.id ? 'Saving...' : 'Save Message Update'}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* TAB 4: STAFF ROSTER MANAGEMENT */}
        {activeTab === 'staff' && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
                <UserPlus className="w-4 h-4 text-teal-700" />
                <h2 className="text-base font-bold text-slate-900">Authorize Staff Member</h2>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Copy a verified user&apos;s Firebase UID from the Registrations tab to grant them
                Admin Dashboard access.
              </p>

              <form onSubmit={handleAddStaff} className="space-y-3.5">
                <div className="space-y-1">
                  <label htmlFor="staff-uid" className="block text-xs font-semibold text-slate-700">
                    Firebase User UID *
                  </label>
                  <input
                    id="staff-uid"
                    value={newStaffUid}
                    onChange={(e) => setNewStaffUid(e.target.value)}
                    placeholder="e.g. a8fB9c2..."
                    className="w-full px-3.5 py-2 text-sm font-mono-tabular bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="staff-email" className="block text-xs font-semibold text-slate-700">
                    Verified Email *
                  </label>
                  <input
                    id="staff-email"
                    type="email"
                    value={newStaffEmail}
                    onChange={(e) => setNewStaffEmail(e.target.value)}
                    placeholder="moderator@kaam.pk"
                    className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label htmlFor="staff-name" className="block text-xs font-semibold text-slate-700">
                      Full Name *
                    </label>
                    <input
                      id="staff-name"
                      value={newStaffName}
                      onChange={(e) => setNewStaffName(e.target.value)}
                      placeholder="Sana Tariq"
                      className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="staff-role" className="block text-xs font-semibold text-slate-700">
                      Role
                    </label>
                    <select
                      id="staff-role"
                      value={newStaffRole}
                      onChange={(e) => setNewStaffRole(e.target.value as StaffRole)}
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                    >
                      <option value="moderator">Moderator</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                </div>

                {staffError && (
                  <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-2.5">
                    {staffError}
                  </p>
                )}
                {staffFeedback && (
                  <p className="text-xs text-teal-800 bg-teal-50 border border-teal-200 rounded-lg p-2.5">
                    {staffFeedback}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={savingStaff}
                  className="w-full py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-60"
                >
                  {savingStaff ? 'Saving...' : 'Grant Staff Access'}
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
                <Shield className="w-4 h-4 text-teal-700" />
                <h2 className="text-base font-bold text-slate-900">Authorized Platform Staff</h2>
              </div>

              <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200 flex flex-wrap items-center justify-between gap-2">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <BadgeCheck className="w-4 h-4 text-teal-700" />
                    <span className="text-sm font-bold text-slate-900">
                      Primary Platform Admin
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-teal-700 text-white text-[10px] font-bold uppercase">
                      Bootstrapped
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">{BOOTSTRAPPED_ADMIN_EMAIL}</p>
                </div>
                <span className="text-xs font-semibold text-teal-800">Always Active</span>
              </div>

              {staffMembers.length === 0 ? (
                <p className="text-xs text-slate-500 py-4">
                  No additional staff moderators added yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {staffMembers.map((member) => (
                    <div
                      key={member.uid}
                      className="p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-slate-900">
                            {member.displayName}
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] font-semibold capitalize">
                            {member.role}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-md text-[11px] font-semibold border ${
                              member.active
                                ? 'bg-teal-50 border-teal-200 text-teal-800'
                                : 'bg-slate-100 border-slate-200 text-slate-600'
                            }`}
                          >
                            {member.active ? 'Active' : 'Paused'}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600">
                          {member.email} · UID: <span className="font-mono-tabular">{member.uid}</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => void handleToggleStaffActive(member)}
                          className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800"
                        >
                          {member.active ? 'Pause' : 'Activate'}
                        </button>
                        {member.uid !== user.uid && (
                          <button
                            type="button"
                            onClick={() => void handleRemoveStaff(member)}
                            className="px-3 py-1.5 rounded-lg bg-white border border-rose-200 hover:bg-rose-50 text-xs font-semibold text-rose-700"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* TAB 5: WEBSITE & DASHBOARD OCCASION THEMES */}
        {activeTab === 'themes' && (
          <section
            data-testid="admin-themes-studio"
            className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Palette className="w-5 h-5 text-teal-700" />
                  <h2 className="text-lg font-bold text-slate-900">
                    Website &amp; Dashboard Occasion Themes
                  </h2>
                </div>
                <p className="text-xs text-slate-600">
                  Switch the entire Kaam website, marketplace, charts, and Admin Dashboard to
                  celebrate national days and seasonal festivals—or click Simple to restore the
                  default clean style.
                </p>
              </div>

              <button
                type="button"
                data-testid="reset-simple-theme-btn"
                disabled={savingTheme || occasionTheme === 'simple'}
                onClick={() => void handleSelectOccasionTheme('simple')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 bg-[#FAFAF9] hover:border-teal-700 text-xs font-semibold text-slate-800 disabled:opacity-50 whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset to Simple
              </button>
            </div>

            {themeError && (
              <p
                role="alert"
                className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5"
              >
                {themeError}
              </p>
            )}
            {themeSuccess && (
              <p
                data-testid="admin-theme-feedback"
                className="text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-xl px-4 py-2.5 flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{themeSuccess}</span>
              </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {OCCASION_THEME_LIST.map((item) => {
                const isActive = occasionTheme === item.id;
                return (
                  <article
                    key={item.id}
                    className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-all ${
                      isActive
                        ? 'border-teal-700 ring-2 ring-teal-700/15 bg-teal-50/40'
                        : 'border-slate-200 bg-[#FAFAF9] hover:border-slate-300'
                    }`}
                  >
                    <div className="space-y-3">
                      {/* Mini preview bar */}
                      <div
                        className="rounded-xl border border-slate-200/80 overflow-hidden"
                        style={{ backgroundColor: item.surfaceHex }}
                      >
                        {item.id !== 'simple' && (
                          <div
                            className="px-3 py-1.5 text-[11px] font-semibold flex items-center gap-1.5 text-white"
                            style={{ backgroundColor: item.bannerBgHex }}
                          >
                            <OccasionMotifIcon motif={item.motif} className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate">{item.nameEn} Festival Banner</span>
                          </div>
                        )}
                        <div className="p-3 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span
                              className="w-6 h-6 rounded-md inline-flex items-center justify-center text-white text-[11px] font-bold"
                              style={{ backgroundColor: item.primaryHex }}
                            >
                              {item.motif === 'none' ? (
                                'ک'
                              ) : (
                                <OccasionMotifIcon motif={item.motif} className="w-3.5 h-3.5" />
                              )}
                            </span>
                            <span className="text-xs font-bold text-slate-900">
                              {item.nameEn}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            {item.swatches.map((hex) => (
                              <span
                                key={hex}
                                className="w-3.5 h-3.5 rounded-full border border-slate-300/80"
                                style={{ backgroundColor: hex }}
                                title={hex}
                              />
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-base font-bold text-slate-900">{item.nameEn}</h3>
                          <span className="font-urdu text-sm font-semibold text-slate-700">
                            {item.nameUr}
                          </span>
                        </div>
                        <p className="text-[11px] font-semibold text-teal-700">
                          {item.occasionDateEn} · {item.visualSummaryEn}
                        </p>
                        <p className="text-xs text-slate-600 leading-relaxed">{item.taglineEn}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      data-testid={`theme-card-btn-${item.id}`}
                      disabled={savingTheme}
                      onClick={() => void handleSelectOccasionTheme(item.id)}
                      className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1.5 ${
                        isActive
                          ? 'bg-teal-700 text-white'
                          : 'bg-white border border-slate-300 hover:border-teal-700 text-slate-900'
                      }`}
                    >
                      {isActive ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Active Theme
                        </>
                      ) : item.id === 'simple' ? (
                        'Switch to Simple Look'
                      ) : (
                        `Activate ${item.nameEn} Theme`
                      )}
                    </button>
                  </article>
                );
              })}
            </div>

            {/* Custom Greeting Banner Message */}
            <form
              onSubmit={handleSaveThemeCustomNote}
              className="rounded-2xl border border-slate-200 bg-[#FAFAF9] p-5 space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <label
                    htmlFor="admin-theme-custom-note"
                    className="block text-sm font-bold text-slate-900"
                  >
                    Custom Festival Banner Greeting (Optional)
                  </label>
                  <p className="text-xs text-slate-600">
                    Override the default occasion message shown at the top of every page (up to 140
                    characters). Clear it to use the default greeting.
                  </p>
                </div>
                {updatedBy && (
                  <span className="text-[11px] text-slate-500 shrink-0">
                    Last updated by {updatedBy}
                  </span>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  id="admin-theme-custom-note"
                  type="text"
                  maxLength={140}
                  disabled={occasionTheme === 'simple'}
                  value={customBannerNoteDraft}
                  onChange={(e) => setCustomBannerNoteDraft(e.target.value)}
                  placeholder={
                    occasionTheme === 'simple'
                      ? 'Select a festival theme above to customize its banner greeting...'
                      : `Custom greeting for ${themeDef.nameEn} (e.g. Special zero-fee weekend across Lahore & Karachi!)`
                  }
                  className="flex-1 px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700 disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={savingTheme || occasionTheme === 'simple'}
                  className="px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap disabled:opacity-50"
                >
                  {savingTheme ? 'Saving...' : 'Save Greeting Note'}
                </button>
              </div>
            </form>
          </section>
        )}
      </div>

      {/* CNIC Lightbox Zoom Modal */}
      {zoomImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomImage.label}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-3xl w-full p-4 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-bold text-slate-900">{zoomImage.label}</span>
              <button
                type="button"
                aria-label="Close enlarged CNIC preview"
                onClick={() => setZoomImage(null)}
                className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={zoomImage.src}
              alt={zoomImage.label}
              loading="lazy"
              decoding="async"
              className="w-full max-h-[75vh] object-contain rounded-xl bg-slate-50 border border-slate-200"
            />
          </div>
        </div>
      )}
    </div>
  );
}
