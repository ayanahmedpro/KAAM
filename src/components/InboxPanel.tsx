import {
  ArrowRight,
  Bell,
  BellRing,
  Briefcase,
  Camera,
  CheckCircle2,
  Clock,
  FileText,
  MapPin,
  MessageSquare,
  Mic,
  Search,
  Send,
  UserCheck,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { POPULAR_CITIES, SERVICE_BY_ID, SERVICE_CATALOG } from '../data/services';
import {
  acceptInboxCustomOfferAndStartJob,
  declineInboxCustomOffer,
  getOrCreateConversation,
  sendInboxArrivalUpdate,
  sendInboxCustomOffer,
  sendInboxPhotoMessage,
  sendInboxTextMessage,
  sendInboxVoiceMessage,
  subscribeConversationMessages,
  updateInboxVoiceTranscript,
} from '../services/firestoreService';
import type {
  ArrivalCoordinationStatus,
  Conversation,
  InboxMessage,
  RepairPhotoTag,
  ServiceJob,
  ServiceTradeId,
  UserAccount,
  WorkerProfile,
} from '../types/kaam';
import {
  buildHeroJobNotificationItems,
  canAcceptInboxCustomOffer,
  formatChatTimestamp,
  formatCurrencyRs,
  formatJobScheduleSummary,
  generateSampleVoiceNoteDataUrl,
  getConversationJobPartnersForWorker,
  getMatchingJobsForConversation,
  resolveNotificationJobDetails,
  type HeroJobNotificationItem,
} from '../utils/kaamLogic';
import { ChatMediaToolbar } from './ChatMediaToolbar';
import { InboxMessageBubble } from './InboxMessageBubble';

interface InboxPanelProps {
  currentUserId: string;
  currentUserName: string;
  userAccount: UserAccount | null;
  emailVerified: boolean;
  conversations: Conversation[];
  workers: WorkerProfile[];
  customerJobs?: ServiceJob[];
  assignedWorkerJobs?: ServiceJob[];
  workerProfile?: WorkerProfile | null;
  selectedConversationId: string | null;
  onSelectConversation: (conversationId: string) => void;
  onJobStarted: (jobId: string, actorRole: 'client' | 'worker') => void;
  onOpenJobFromNotification?: (targetTab: 'customer' | 'worker', jobId: string) => void;
}

function formatAlertRelativeTime(timestampMs: number): string {
  if (!timestampMs || timestampMs <= 0) return 'Recent';
  const diffSec = Math.max(0, Math.round((Date.now() - timestampMs) / 1000));
  if (diffSec < 60) return 'Just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  return `${Math.floor(diffSec / 86400)}d ago`;
}

export function InboxPanel({
  currentUserId,
  currentUserName,
  userAccount,
  emailVerified,
  conversations,
  workers,
  customerJobs = [],
  assignedWorkerJobs = [],
  workerProfile = null,
  selectedConversationId,
  onSelectConversation,
  onJobStarted,
  onOpenJobFromNotification,
}: InboxPanelProps) {
  const { t } = useLanguage();
  const {
    workerNotifications,
    workerOpenJobs,
    bidNotifications,
    fcmRegistration,
    pushPermission,
    unreadWorkerNotificationCount,
    unreadCustomerNotificationCount,
    enablePushAlerts,
    enableWorkerPushAlerts,
    sendTestWorkerPush,
    markWorkerAlertRead,
    markAllWorkerAlertsRead,
    markAllCustomerAlertsRead,
    markBidNotificationsRead,
  } = useAuth();
  const [messages, setMessages] = useState<InboxMessage[]>([]);
  const [workerSearch, setWorkerSearch] = useState('');
  const [messageText, setMessageText] = useState('');
  const [sendingText, setSendingText] = useState(false);
  const [openPhotoSignal, setOpenPhotoSignal] = useState(0);
  const [notificationFilter, setNotificationFilter] = useState<'all' | 'unread'>('all');
  const [selectedNotificationId, setSelectedNotificationId] = useState<string | null>(null);
  const [pushBusy, setPushBusy] = useState(false);
  const [pushFeedback, setPushFeedback] = useState('');
  const streamEndRef = useRef<HTMLDivElement | null>(null);

  // Custom Offer Composer State
  const [showOfferForm, setShowOfferForm] = useState(false);
  const [offerServiceType, setOfferServiceType] = useState<ServiceTradeId>('carpenter');
  const [offerCustomServiceName, setOfferCustomServiceName] = useState('');
  const [offerWorkTitle, setOfferWorkTitle] = useState('');
  const [offerWorkDetails, setOfferWorkDetails] = useState('');
  const [offerPrice, setOfferPrice] = useState<number>(1500);
  const [offerCity, setOfferCity] = useState('Lahore');
  const [offerArea, setOfferArea] = useState(userAccount?.defaultArea || 'Gulberg III');
  const [sendingOffer, setSendingOffer] = useState(false);

  // Accept / Decline & Error state
  const [busyOfferId, setBusyOfferId] = useState<string | null>(null);
  const [startingChatWorkerId, setStartingChatWorkerId] = useState<string | null>(null);
  const [inboxError, setInboxError] = useState('');

  // Customer address confirmation when client accepts worker's custom offer
  const [acceptAddress, setAcceptAddress] = useState(userAccount?.address || '');
  const [acceptPhone, setAcceptPhone] = useState(userAccount?.phone || '');
  const lastAutoAddressRef = useRef(userAccount?.address || '');
  const lastAutoPhoneRef = useRef(userAccount?.phone || '');
  const lastAutoAreaRef = useRef(userAccount?.defaultArea || '');

  useEffect(() => {
    if (!userAccount) return;
    if (userAccount.address && userAccount.address !== lastAutoAddressRef.current) {
      lastAutoAddressRef.current = userAccount.address;
      setAcceptAddress((prev) => prev || userAccount.address || '');
    }
    if (userAccount.phone && userAccount.phone !== lastAutoPhoneRef.current) {
      lastAutoPhoneRef.current = userAccount.phone;
      setAcceptPhone((prev) => prev || userAccount.phone || '');
    }
    if (userAccount.defaultArea && userAccount.defaultArea !== lastAutoAreaRef.current) {
      lastAutoAreaRef.current = userAccount.defaultArea;
      setOfferArea((prev) => prev || userAccount.defaultArea || '');
    }
  }, [userAccount]);

  const activeConversation =
    conversations.find((c) => c.id === selectedConversationId) || conversations[0] || null;

  useEffect(() => {
    if (!activeConversation) {
      setMessages([]);
      return;
    }
    const partnerWorker = workers.find((w) => w.uid === activeConversation.workerId);
    if (partnerWorker) {
      setOfferServiceType(partnerWorker.primaryTrade);
      setOfferPrice(partnerWorker.baseRate);
      setOfferCity(partnerWorker.city || 'Lahore');
      if (!offerArea) setOfferArea(partnerWorker.area || 'Gulberg III');
    }

    const unsub = subscribeConversationMessages(
      activeConversation,
      currentUserId,
      setMessages,
      (err) => setInboxError(err.message)
    );
    return () => unsub();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeConversation?.id, currentUserId]);

  useEffect(() => {
    if (!activeConversation) return;
    streamEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [activeConversation, messages.length]);

  const allCombinedJobs = [...customerJobs, ...assignedWorkerJobs];
  const linkedJobs = getMatchingJobsForConversation(activeConversation, allCombinedJobs);
  const primaryLinkedJob = linkedJobs[0] || null;
  const workerJobCustomers = workerProfile
    ? getConversationJobPartnersForWorker(currentUserId, assignedWorkerJobs)
    : [];

  const allNotificationItems = useMemo(
    () =>
      buildHeroJobNotificationItems({
        workerNotifications,
        customerJobs,
        assignedWorkerJobs,
        openJobs: workerOpenJobs,
        pendingOffersByJobId: bidNotifications.pendingOffersByJobId,
        unseenBidKeys: bidNotifications.unseenKeys,
        maxItems: 25,
      }),
    [
      workerNotifications,
      customerJobs,
      assignedWorkerJobs,
      workerOpenJobs,
      bidNotifications.pendingOffersByJobId,
      bidNotifications.unseenKeys,
    ]
  );

  const visibleNotificationItems =
    notificationFilter === 'unread'
      ? allNotificationItems.filter((item) => item.unread)
      : allNotificationItems;

  const totalUnreadAlerts =
    unreadWorkerNotificationCount +
    unreadCustomerNotificationCount +
    bidNotifications.unseenBidCount;

  const selectedNotification =
    visibleNotificationItems.find((item) => item.id === selectedNotificationId) ||
    allNotificationItems.find((item) => item.id === selectedNotificationId) ||
    visibleNotificationItems[0] ||
    allNotificationItems[0] ||
    null;

  const combinedAllJobsForDetails = useMemo(
    () => [...customerJobs, ...assignedWorkerJobs, ...workerOpenJobs],
    [customerJobs, assignedWorkerJobs, workerOpenJobs]
  );

  const selectedNotificationDetails = useMemo(
    () =>
      resolveNotificationJobDetails({
        notification: selectedNotification,
        fallbackJob: primaryLinkedJob,
        jobs: combinedAllJobsForDetails,
        currentUserId,
      }),
    [selectedNotification, primaryLinkedJob, combinedAllJobsForDetails, currentUserId]
  );

  const handleMarkItemRead = (item: HeroJobNotificationItem) => {
    if (item.source === 'worker_alert' && item.unread) {
      void markWorkerAlertRead(item.id);
    } else if (item.source === 'pending_bid' && item.jobId) {
      markBidNotificationsRead(item.jobId);
    }
  };

  const handleSelectNotification = (item: HeroJobNotificationItem) => {
    setSelectedNotificationId(item.id);
    handleMarkItemRead(item);
  };

  const handleOpenNotification = (item: HeroJobNotificationItem) => {
    setSelectedNotificationId(item.id);
    handleMarkItemRead(item);
    if (item.targetTab === 'inbox' && item.conversationId) {
      onSelectConversation(item.conversationId);
      return;
    }
    if (onOpenJobFromNotification) {
      onOpenJobFromNotification(
        item.targetTab === 'worker' ? 'worker' : 'customer',
        item.jobId
      );
    }
  };

  const handleMarkAllRead = async () => {
    await Promise.all([
      markAllWorkerAlertsRead(),
      markAllCustomerAlertsRead(),
    ]);
    markBidNotificationsRead();
  };

  const filteredWorkers = workers
    .filter((w) => w.uid !== currentUserId)
    .filter((w) => {
      const q = workerSearch.trim().toLowerCase();
      if (!q) return true;
      const tradeName = SERVICE_BY_ID[w.primaryTrade]?.nameEn.toLowerCase() || '';
      return (
        w.displayName.toLowerCase().includes(q) ||
        w.workerTitle.toLowerCase().includes(q) ||
        w.area.toLowerCase().includes(q) ||
        w.city.toLowerCase().includes(q) ||
        tradeName.includes(q)
      );
    })
    .slice(0, 8);

  const handleStartConversation = async (worker: WorkerProfile) => {
    if (!emailVerified) {
      setInboxError('Please verify your email address before messaging workers.');
      return;
    }
    setInboxError('');
    setStartingChatWorkerId(worker.uid);
    try {
      const conv = await getOrCreateConversation({
        clientId: currentUserId,
        clientName: currentUserName,
        worker,
      });
      onSelectConversation(conv.id);
    } catch (err) {
      setInboxError(err instanceof Error ? err.message : 'Unable to start conversation.');
    } finally {
      setStartingChatWorkerId(null);
    }
  };

  const handleStartConversationWithCustomer = async (clientId: string, clientName: string) => {
    if (!workerProfile) return;
    if (!emailVerified) {
      setInboxError('Please verify your email address before messaging customers.');
      return;
    }
    setInboxError('');
    setStartingChatWorkerId(clientId);
    try {
      const conv = await getOrCreateConversation({
        clientId,
        clientName,
        worker: workerProfile,
      });
      onSelectConversation(conv.id);
    } catch (err) {
      setInboxError(err instanceof Error ? err.message : 'Unable to open customer conversation.');
    } finally {
      setStartingChatWorkerId(null);
    }
  };

  const requestVoiceTranscript = async (voiceDataUrl: string): Promise<string> => {
    try {
      const response = await fetch('/api/kaam-ai/transcribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ audioDataUrl: voiceDataUrl }),
      });
      if (!response.ok) return '';
      const text = await response.text();
      let json: { ok?: boolean; transcript?: string };
      try {
        json = JSON.parse(text) as typeof json;
      } catch {
        return '';
      }
      return json.ok && typeof json.transcript === 'string' ? json.transcript.trim() : '';
    } catch {
      return '';
    }
  };

  const handleSendVoice = async (voiceDataUrl: string, voiceDurationSec: number) => {
    if (!activeConversation || !voiceDataUrl) return;
    if (!emailVerified) {
      setInboxError('Please verify your email address before sending voice notes.');
      return;
    }
    setInboxError('');
    setSendingText(true);
    try {
      const transcript = await requestVoiceTranscript(voiceDataUrl);
      await sendInboxVoiceMessage({
        conversation: activeConversation,
        senderId: currentUserId,
        senderName: currentUserName,
        voiceDataUrl,
        voiceDurationSec,
        voiceTranscript: transcript || undefined,
      });
    } catch (err) {
      setInboxError(err instanceof Error ? err.message : 'Could not send voice note.');
    } finally {
      setSendingText(false);
    }
  };

  const handleTranscribeVoiceMessage = async (msg: InboxMessage) => {
    if (!activeConversation || !msg.voiceDataUrl) return;
    setInboxError('');
    try {
      const response = await fetch('/api/kaam-ai/transcribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ audioDataUrl: msg.voiceDataUrl }),
      });
      const json = (await response.json()) as {
        ok?: boolean;
        transcript?: string;
        error?: string;
      };
      if (!response.ok || !json.ok || !json.transcript) {
        throw new Error(json.error || 'Could not transcribe this audio clip right now.');
      }
      await updateInboxVoiceTranscript({
        conversationId: activeConversation.id,
        messageId: msg.id,
        voiceTranscript: json.transcript,
      });
    } catch (err) {
      setInboxError(err instanceof Error ? err.message : 'Voice note transcription failed.');
    }
  };

  const handleSendPhoto = async (params: {
    photoDataUrl: string;
    photoTag: RepairPhotoTag;
    caption: string;
  }) => {
    if (!activeConversation) return;
    if (!emailVerified) {
      setInboxError('Please verify your email address before sending repair photos.');
      return;
    }
    setInboxError('');
    setSendingText(true);
    try {
      await sendInboxPhotoMessage({
        conversation: activeConversation,
        senderId: currentUserId,
        senderName: currentUserName,
        photoDataUrl: params.photoDataUrl,
        photoTag: params.photoTag,
        caption: params.caption,
      });
    } finally {
      setSendingText(false);
    }
  };

  const handleSendArrivalUpdate = async (params: {
    status: ArrivalCoordinationStatus;
    timeLabel: string;
    etaMinutes: number;
    note: string;
  }) => {
    if (!activeConversation) return;
    if (!emailVerified) {
      setInboxError('Please verify your email address before sharing arrival updates.');
      return;
    }
    setInboxError('');
    setSendingText(true);
    try {
      await sendInboxArrivalUpdate({
        conversation: activeConversation,
        senderId: currentUserId,
        senderName: currentUserName,
        status: params.status,
        timeLabel: params.timeLabel,
        etaMinutes: params.etaMinutes,
        note: params.note,
      });
    } finally {
      setSendingText(false);
    }
  };

  const handleSendQuickReply = async (text: string) => {
    const clean = text.trim();
    if (!activeConversation || !clean) return;
    if (!emailVerified) {
      setInboxError('Please verify your email address before sending messages.');
      return;
    }
    setInboxError('');
    setSendingText(true);
    try {
      await sendInboxTextMessage({
        conversation: activeConversation,
        senderId: currentUserId,
        senderName: currentUserName,
        text: clean,
      });
    } catch (err) {
      setInboxError(err instanceof Error ? err.message : 'Could not send quick reply.');
    } finally {
      setSendingText(false);
    }
  };

  const handleSendText = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeConversation || !messageText.trim()) return;
    if (!emailVerified) {
      setInboxError('Please verify your email address before sending messages.');
      return;
    }
    setInboxError('');
    setSendingText(true);
    try {
      const text = messageText;
      setMessageText('');
      await sendInboxTextMessage({
        conversation: activeConversation,
        senderId: currentUserId,
        senderName: currentUserName,
        text,
      });
    } catch (err) {
      setInboxError(err instanceof Error ? err.message : 'Could not send message.');
    } finally {
      setSendingText(false);
    }
  };

  const handleSendCustomOffer = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeConversation) return;
    if (!emailVerified) {
      setInboxError('Please verify your email address before sending offers.');
      return;
    }
    if (offerWorkTitle.trim().length < 3) {
      setInboxError('Enter a clear work title (at least 3 characters).');
      return;
    }
    if (!Number.isFinite(offerPrice) || offerPrice < 100 || offerPrice > 1000000) {
      setInboxError('Offer price must be between Rs. 100 and Rs. 1,000,000.');
      return;
    }
    if (offerCity.trim().length < 2 || offerArea.trim().length < 2) {
      setInboxError('Enter both city and neighborhood area for the custom offer.');
      return;
    }

    setInboxError('');
    setSendingOffer(true);
    try {
      await sendInboxCustomOffer({
        conversation: activeConversation,
        senderId: currentUserId,
        senderName: currentUserName,
        serviceType: offerServiceType,
        customServiceName:
          offerServiceType === 'other'
            ? offerCustomServiceName.trim() || offerWorkTitle.trim()
            : '',
        workTitle: offerWorkTitle.trim(),
        workDetails: offerWorkDetails.trim(),
        offerPrice,
        city: offerCity.trim(),
        area: offerArea.trim(),
      });
      setOfferWorkTitle('');
      setOfferWorkDetails('');
      setShowOfferForm(false);
    } catch (err) {
      setInboxError(err instanceof Error ? err.message : 'Unable to send custom offer.');
    } finally {
      setSendingOffer(false);
    }
  };

  const handleAcceptCustomOffer = async (msg: InboxMessage) => {
    if (!activeConversation || !canAcceptInboxCustomOffer(msg, currentUserId)) return;
    if (!emailVerified) {
      setInboxError('Please verify your email address before accepting offers.');
      return;
    }
    setInboxError('');
    setBusyOfferId(msg.id);
    const isClient = currentUserId === activeConversation.clientId;
    try {
      const jobId = await acceptInboxCustomOfferAndStartJob({
        conversation: activeConversation,
        message: msg,
        actorUid: currentUserId,
        customerContact:
          isClient && acceptAddress.trim().length >= 2 && acceptPhone.trim().length >= 5
            ? {
                address: acceptAddress.trim(),
                phone: acceptPhone.trim(),
                notes: 'Confirmed from Inbox Custom Offer',
              }
            : undefined,
      });
      onJobStarted(jobId, isClient ? 'client' : 'worker');
    } catch (err) {
      setInboxError(err instanceof Error ? err.message : 'Could not accept offer & start work.');
    } finally {
      setBusyOfferId(null);
    }
  };

  const handleDeclineCustomOffer = async (msg: InboxMessage) => {
    if (!activeConversation) return;
    setInboxError('');
    setBusyOfferId(msg.id);
    try {
      await declineInboxCustomOffer({
        conversationId: activeConversation.id,
        messageId: msg.id,
        senderId: currentUserId,
      });
    } catch (err) {
      setInboxError(err instanceof Error ? err.message : 'Could not decline offer.');
    } finally {
      setBusyOfferId(null);
    }
  };

  return (
    <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-bold text-slate-900">{t.inboxTitle}</h2>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-teal-50 border border-teal-200 text-[11px] font-semibold text-teal-800">
              <CheckCircle2 className="w-3 h-3 text-teal-700 shrink-0" aria-hidden="true" />
              Real-Time Sync
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Discuss job details, share repair photos, coordinate arrival times, or negotiate a Custom
            Offer with any customer or registered worker.
          </p>
        </div>
      </div>

      {inboxError && (
        <div
          role="alert"
          className="mx-6 mt-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800"
        >
          {inboxError}
        </div>
      )}

      <div
        data-testid="inbox-split-layout"
        className="grid grid-cols-1 lg:grid-cols-12 min-h-[600px]"
      >
        {/* LEFT SIDE: Messages (Conversations + Direct Chat Stream) */}
        <div
          data-testid="inbox-messages-pane"
          className="lg:col-span-7 xl:col-span-8 order-1 flex flex-col min-w-0"
        >
          <div className="px-5 py-3 border-b border-slate-200 bg-white flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-teal-700 shrink-0" />
              <h3 className="text-sm font-bold text-slate-900">Messages</h3>
              <span className="text-xs font-mono-tabular text-slate-500">
                ({conversations.length})
              </span>
            </div>
            <span className="text-[11px] text-slate-500">Chats, voice notes &amp; custom offers</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 flex-1 min-h-0">
            {/* Conversation List + Worker/Customer Quick Directory */}
            <aside className="md:col-span-5 border-b md:border-b-0 md:border-r border-slate-200 bg-[#FAFAF9] flex flex-col">
              <div className="p-4 border-b border-slate-200 space-y-2">
                <h4 className="text-xs font-bold text-slate-700">
                  Active Conversations ({conversations.length})
                </h4>
                {conversations.length === 0 ? (
                  <p className="text-xs text-slate-500 py-1">
                    No conversations yet. Pick a customer or worker below to start chatting.
                  </p>
                ) : (
              <div className="space-y-1.5 max-h-60 overflow-y-auto">
                {conversations.map((conv) => {
                  const isClient = conv.clientId === currentUserId;
                  const partnerName = isClient ? conv.workerName : conv.clientName;
                  const roleTag = isClient ? conv.workerTitle || 'Worker' : 'Client';
                  const isSelected = activeConversation?.id === conv.id;
                  const convTimestamp = formatChatTimestamp(conv.lastMessageAt);
                  return (
                    <button
                      key={conv.id}
                      type="button"
                      onClick={() => onSelectConversation(conv.id)}
                      className={`w-full text-left p-3 rounded-xl border transition-colors ${
                        isSelected
                          ? 'bg-white border-teal-700 shadow-xs'
                          : 'bg-white/70 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-900 truncate">
                          {partnerName}
                        </span>
                        <span className="text-[11px] font-medium text-teal-800 shrink-0">
                          {roleTag}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 mt-0.5">
                        <p className="text-[11px] text-slate-500 truncate">
                          {conv.lastMessageText || 'Conversation opened · Send message or photo'}
                        </p>
                        {convTimestamp && (
                          <span className="text-[10px] text-slate-400 shrink-0">
                            {convTimestamp}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {workerJobCustomers.length > 0 && (
            <div className="p-4 border-b border-slate-200 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wide text-amber-800">
                Customers from Your Jobs ({workerJobCustomers.length})
              </h3>
              <div className="space-y-1.5 max-h-40 overflow-y-auto">
                {workerJobCustomers.map((partner) => (
                  <div
                    key={partner.clientId}
                    className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">
                        {partner.clientName}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        {partner.latestJobTitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={startingChatWorkerId === partner.clientId}
                      onClick={() =>
                        handleStartConversationWithCustomer(partner.clientId, partner.clientName)
                      }
                      className="px-2.5 py-1.5 rounded-lg bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100 text-[11px] font-semibold whitespace-nowrap shrink-0"
                    >
                      {startingChatWorkerId === partner.clientId ? 'Opening...' : 'Message'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Contact Any Registered Worker Anytime */}
          <div className="p-4 space-y-3 flex-1">
            <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Message Any Worker Anytime
            </h3>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                aria-label="Search registered workers"
                value={workerSearch}
                onChange={(e) => setWorkerSearch(e.target.value)}
                placeholder="Search worker, trade, or area..."
                className="w-full pl-8 pr-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
              />
            </div>

            {filteredWorkers.length === 0 ? (
              <p className="text-xs text-slate-500 py-2">
                No other registered workers currently online matching &ldquo;{workerSearch}&rdquo;.
              </p>
            ) : (
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {filteredWorkers.map((worker) => (
                  <div
                    key={worker.uid}
                    className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">
                        {worker.displayName}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        {worker.workerTitle || SERVICE_BY_ID[worker.primaryTrade]?.nameEn} ·{' '}
                        {worker.area}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={startingChatWorkerId === worker.uid}
                      onClick={() => handleStartConversation(worker)}
                      className="px-2.5 py-1.5 rounded-lg bg-teal-50 text-teal-800 border border-teal-200 hover:bg-teal-100 text-[11px] font-semibold whitespace-nowrap shrink-0"
                    >
                      {startingChatWorkerId === worker.uid ? 'Opening...' : 'Chat'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>

        {/* Active Chat Thread inside Left Messages Pane */}
        <div className="md:col-span-7 flex flex-col bg-white min-w-0">
          {!activeConversation ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-2">
              <MessageSquare className="w-8 h-8 text-teal-700" />
              <p className="text-sm font-bold text-slate-900">Select a conversation to start chatting</p>
              <p className="text-xs text-slate-600 max-w-md">
                Discuss job requirements in real time, share repair photos, coordinate exact arrival
                windows, or negotiate a Custom Offer.
              </p>
            </div>
          ) : (
            <>
              {/* Thread Header */}
              <div className="px-5 py-3.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-[#FAFAF9]">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {activeConversation.clientId === currentUserId
                      ? activeConversation.workerName
                      : activeConversation.clientName}
                  </h3>
                  <p className="text-[11px] text-slate-600">
                    {activeConversation.clientId === currentUserId
                      ? `${activeConversation.workerTitle || 'Skilled Worker'} · Direct Inbox`
                      : 'Customer · Direct Inbox'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowOfferForm((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                    showOfferForm
                      ? 'bg-amber-600 text-white border-amber-700'
                      : 'bg-white text-teal-800 border-teal-300 hover:bg-teal-50'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  {showOfferForm ? 'Close Offer Form' : t.sendCustomOffer}
                </button>
              </div>

              {/* Active / Recent Linked Job Context Strip */}
              {primaryLinkedJob && (
                <div
                  data-testid="inbox-linked-job-bar"
                  className="px-5 py-2.5 bg-teal-50/70 border-b border-teal-200 flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                    <Briefcase className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                    <span className="font-bold text-teal-950 truncate">
                      {primaryLinkedJob.title}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-white border border-teal-200 text-[10px] font-semibold uppercase text-teal-800">
                      {primaryLinkedJob.status.replace('_', ' ')}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-teal-800">
                      <Clock className="w-3 h-3" />
                      {formatJobScheduleSummary(primaryLinkedJob)}
                    </span>
                  </div>
                  <span className="font-mono-tabular font-bold text-teal-900 shrink-0">
                    {formatCurrencyRs(
                      primaryLinkedJob.agreedPrice > 0
                        ? primaryLinkedJob.agreedPrice
                        : primaryLinkedJob.offeredPrice
                    )}
                  </span>
                </div>
              )}

              {/* Expandable Custom Offer Composer */}
              {showOfferForm && (
                <form
                  onSubmit={handleSendCustomOffer}
                  className="p-5 bg-teal-50/50 border-b border-teal-200 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-teal-950">
                      Create Custom Work &amp; Price Offer
                    </span>
                    <span className="text-[11px] text-teal-800">
                      Starts work as soon as both parties accept
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="block text-[11px] font-semibold text-slate-700">
                        Service Category
                      </label>
                      <select
                        value={offerServiceType}
                        onChange={(e) => setOfferServiceType(e.target.value as ServiceTradeId)}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                      >
                        {SERVICE_CATALOG.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.nameEn} ({s.nameUr})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[11px] font-semibold text-slate-700">
                        Agreed Price (Rs.)
                      </label>
                      <input
                        type="number"
                        min={100}
                        max={1000000}
                        value={offerPrice}
                        onChange={(e) => setOfferPrice(Number(e.target.value) || 0)}
                        className="w-full px-3 py-2 text-xs font-mono-tabular font-bold bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                      />
                    </div>
                  </div>

                  {offerServiceType === 'other' && (
                    <input
                      type="text"
                      maxLength={80}
                      value={offerCustomServiceName}
                      onChange={(e) => setOfferCustomServiceName(e.target.value)}
                      placeholder="Write custom service name (e.g. RO Filter Installation)"
                      className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                    />
                  )}

                  <input
                    type="text"
                    maxLength={120}
                    value={offerWorkTitle}
                    onChange={(e) => setOfferWorkTitle(e.target.value)}
                    placeholder="Work title (e.g. Fix 2 bedroom door locks & cabinet hinges)"
                    className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                  />

                  <textarea
                    rows={2}
                    maxLength={500}
                    value={offerWorkDetails}
                    onChange={(e) => setOfferWorkDetails(e.target.value)}
                    placeholder="Describe scope items, timing, and materials included..."
                    className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      list="inbox-offer-cities"
                      value={offerCity}
                      onChange={(e) => setOfferCity(e.target.value)}
                      placeholder="City (e.g. Lahore)"
                      className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                    />
                    <datalist id="inbox-offer-cities">
                      {POPULAR_CITIES.map((c) => (
                        <option key={c} value={c} />
                      ))}
                    </datalist>
                    <input
                      type="text"
                      maxLength={100}
                      value={offerArea}
                      onChange={(e) => setOfferArea(e.target.value)}
                      placeholder="Neighborhood / Area (e.g. Gulberg III)"
                      className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                    />
                  </div>

                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowOfferForm(false)}
                      className="px-3 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={sendingOffer}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl disabled:opacity-60"
                    >
                      <Briefcase className="w-3.5 h-3.5" />
                      {sendingOffer ? 'Sending Offer...' : t.sendCustomOffer}
                    </button>
                  </div>
                </form>
              )}

              {/* Message Stream */}
              <div className="flex-1 p-5 space-y-3 max-h-[430px] overflow-y-auto bg-[#FAFAF9]/60">
                {messages.length === 0 ? (
                  <div
                    data-testid="inbox-stream-placeholders"
                    className="py-4 max-w-lg mx-auto space-y-3 text-center"
                  >
                    <p className="text-xs text-slate-600">
                      Discuss job details, upload repair photos, send a voice note, or click &ldquo;
                      {t.sendCustomOffer}&rdquo; to propose exact work and price.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left">
                      <button
                        type="button"
                        disabled={!emailVerified}
                        onClick={() => setOpenPhotoSignal((n) => n + 1)}
                        className="p-3 rounded-xl border border-dashed border-teal-300 bg-white hover:bg-teal-50/60 transition-colors flex items-start gap-2.5 disabled:opacity-50"
                      >
                        <Camera className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                        <div>
                          <span className="block text-xs font-bold text-slate-900">
                            Image Attachment Placeholder
                          </span>
                          <span className="block text-[11px] text-slate-500 mt-0.5">
                            Share an issue or repair photo directly in this stream.
                          </span>
                        </div>
                      </button>
                      <button
                        type="button"
                        disabled={!emailVerified || sendingText}
                        onClick={async () => {
                          await handleSendVoice(generateSampleVoiceNoteDataUrl(1), 1);
                        }}
                        className="p-3 rounded-xl border border-dashed border-amber-300 bg-white hover:bg-amber-50/60 transition-colors flex items-start gap-2.5 disabled:opacity-50"
                      >
                        <Mic className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                        <div>
                          <span className="block text-xs font-bold text-slate-900">
                            Voice Note Placeholder
                          </span>
                          <span className="block text-[11px] text-slate-500 mt-0.5">
                            Record audio below or send a quick voice clip update.
                          </span>
                        </div>
                      </button>
                    </div>
                  </div>
                ) : (
                  messages.map((msg) => {
                    const isMine = msg.senderId === currentUserId;

                    if (msg.kind === 'custom_offer') {
                      const canAccept = canAcceptInboxCustomOffer(msg, currentUserId);
                      const isClientViewer = currentUserId === msg.clientId;
                      return (
                        <div
                          key={msg.id}
                          className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-3"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-2.5">
                            <div>
                              <span className="text-[11px] font-bold uppercase tracking-wide text-teal-800">
                                Custom Offer · {SERVICE_BY_ID[msg.offerServiceType]?.nameEn}
                              </span>
                              <h4 className="text-sm font-bold text-slate-900 mt-0.5">
                                {msg.offerWorkTitle}
                              </h4>
                              <p className="text-[11px] text-slate-500">
                                Proposed by {msg.senderName} ·{' '}
                                <MapPin className="w-3 h-3 inline -mt-0.5 mr-0.5" />
                                {msg.offerArea}, {msg.offerCity}
                              </p>
                            </div>
                            <span className="text-base font-extrabold font-mono-tabular text-teal-800">
                              {formatCurrencyRs(msg.offerPrice)}
                            </span>
                          </div>

                          {msg.offerWorkDetails && (
                            <p className="text-xs text-slate-700 leading-relaxed">
                              {msg.offerWorkDetails}
                            </p>
                          )}

                          {/* Dual Acceptance Status Pills */}
                          <div className="flex flex-wrap items-center gap-3 text-[11px]">
                            <span
                              className={`inline-flex items-center gap-1 font-semibold ${
                                msg.clientAccepted ? 'text-teal-700' : 'text-amber-700'
                              }`}
                            >
                              <UserCheck className="w-3.5 h-3.5" />
                              Client: {msg.clientAccepted ? 'Accepted' : 'Awaiting'}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 font-semibold ${
                                msg.workerAccepted ? 'text-teal-700' : 'text-amber-700'
                              }`}
                            >
                              <UserCheck className="w-3.5 h-3.5" />
                              Worker: {msg.workerAccepted ? 'Accepted' : 'Awaiting'}
                            </span>
                          </div>

                          {msg.offerStatus === 'active' && (
                            <div className="p-2.5 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-between gap-2 text-xs text-teal-900 font-semibold">
                              <span className="inline-flex items-center gap-1.5">
                                <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0" />
                                Accepted by Both · Work In Progress
                              </span>
                              {msg.linkedJobId && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    onJobStarted(
                                      msg.linkedJobId,
                                      isClientViewer ? 'client' : 'worker'
                                    )
                                  }
                                  className="underline text-teal-800 hover:text-teal-950"
                                >
                                  View Job
                                </button>
                              )}
                            </div>
                          )}

                          {msg.offerStatus === 'declined' && (
                            <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 flex items-center gap-1.5 text-xs font-semibold text-rose-800">
                              <XCircle className="w-4 h-4 shrink-0" />
                              Offer Declined
                            </div>
                          )}

                          {canAccept && (
                            <div className="space-y-2 pt-1 border-t border-slate-100">
                              {isClientViewer && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                  <input
                                    type="text"
                                    value={acceptAddress}
                                    onChange={(e) => setAcceptAddress(e.target.value)}
                                    placeholder="Street address to share on start (optional)"
                                    className="px-2.5 py-1.5 text-[11px] bg-[#FAFAF9] border border-slate-200 rounded-lg"
                                  />
                                  <input
                                    type="tel"
                                    value={acceptPhone}
                                    onChange={(e) => setAcceptPhone(e.target.value)}
                                    placeholder="Phone number to share on start"
                                    className="px-2.5 py-1.5 text-[11px] bg-[#FAFAF9] border border-slate-200 rounded-lg"
                                  />
                                </div>
                              )}
                              <div className="flex flex-wrap items-center justify-end gap-2">
                                <button
                                  type="button"
                                  disabled={busyOfferId === msg.id}
                                  onClick={() => handleDeclineCustomOffer(msg)}
                                  className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                >
                                  Decline
                                </button>
                                <button
                                  type="button"
                                  disabled={busyOfferId === msg.id}
                                  onClick={() => handleAcceptCustomOffer(msg)}
                                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold"
                                >
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  {busyOfferId === msg.id
                                    ? 'Starting Work...'
                                    : t.acceptAndStartWork}
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    }

                    return (
                      <InboxMessageBubble
                        key={msg.id}
                        message={msg}
                        isMine={isMine}
                        onTranscribeVoice={handleTranscribeVoiceMessage}
                      />
                    );
                  })
                )}
                <div ref={streamEndRef} />
              </div>

              {/* Text Message, Repair Photo, Arrival Coordinator & Voice Note Composer */}
              <div className="p-4 border-t border-slate-200 bg-white space-y-2.5">
                <form onSubmit={handleSendText} className="flex items-center gap-2">
                  <input
                    type="text"
                    maxLength={800}
                    aria-label="Write a direct message"
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="Write a message about repair details, arrival time, or tools..."
                    className="flex-1 px-3.5 py-2.5 text-xs bg-[#FAFAF9] border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                  />
                  <button
                    type="submit"
                    disabled={sendingText || !messageText.trim()}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-50 whitespace-nowrap"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Send
                  </button>
                </form>
                <ChatMediaToolbar
                  role={activeConversation.clientId === currentUserId ? 'customer' : 'worker'}
                  disabled={!emailVerified}
                  sending={sendingText}
                  openPhotoDrawerSignal={openPhotoSignal}
                  onSelectQuickPrompt={(txt) => setMessageText(txt)}
                  onSendQuickReply={handleSendQuickReply}
                  onSendVoiceNote={handleSendVoice}
                  onSendPhoto={handleSendPhoto}
                  onSendArrivalUpdate={handleSendArrivalUpdate}
                  onError={setInboxError}
                />
              </div>
            </>
          )}
        </div>
          </div>
        </div>

        {/* RIGHT SIDE: Live Notifications Feed, Details Panel & Push Controls */}
        <aside
          data-testid="inbox-notifications-pane"
          aria-label="Notifications and details panel"
          className="lg:col-span-5 xl:col-span-4 order-2 border-t lg:border-t-0 lg:border-l border-slate-200 bg-[#FAFAF9] flex flex-col min-w-0"
        >
          <div className="px-4 py-3 border-b border-slate-200 bg-white flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Bell className="w-4 h-4 text-teal-700 shrink-0" />
              <h3 className="text-sm font-bold text-slate-900">Notifications &amp; Details</h3>
              {totalUnreadAlerts > 0 && (
                <span className="font-mono-tabular text-xs font-bold text-amber-700">
                  · {totalUnreadAlerts} new
                </span>
              )}
            </div>
            {totalUnreadAlerts > 0 && (
              <button
                type="button"
                onClick={() => void handleMarkAllRead()}
                className="text-xs font-semibold text-teal-700 hover:underline whitespace-nowrap shrink-0"
              >
                Mark all read
              </button>
            )}
          </div>

          <div className="p-4 border-b border-slate-200 space-y-2.5 bg-white/60">
            <div className="flex items-center justify-between gap-2">
              <div
                role="tablist"
                aria-label="Notification filter"
                className="inline-flex p-0.5 bg-slate-100 rounded-lg gap-0.5"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={notificationFilter === 'all'}
                  onClick={() => setNotificationFilter('all')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    notificationFilter === 'all'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  All ({allNotificationItems.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={notificationFilter === 'unread'}
                  onClick={() => setNotificationFilter('unread')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    notificationFilter === 'unread'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Unread ({allNotificationItems.filter((i) => i.unread).length})
                </button>
              </div>

              <span className="text-[11px] font-medium text-slate-600">
                {fcmRegistration?.pushEnabled && pushPermission === 'granted'
                  ? 'Push active'
                  : pushPermission === 'denied'
                    ? 'Push blocked'
                    : 'Push off'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={pushBusy}
                onClick={async () => {
                  setPushBusy(true);
                  try {
                    const res = workerProfile
                      ? await enableWorkerPushAlerts()
                      : await enablePushAlerts();
                    setPushFeedback(res.message);
                  } finally {
                    setPushBusy(false);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap disabled:opacity-60"
              >
                <BellRing className="w-3.5 h-3.5" />
                {pushBusy
                  ? 'Enabling...'
                  : fcmRegistration?.pushEnabled && pushPermission === 'granted'
                    ? 'Refresh Push'
                    : 'Enable Push Alerts'}
              </button>
              <button
                type="button"
                disabled={pushBusy}
                onClick={async () => {
                  setPushBusy(true);
                  try {
                    const res = await sendTestWorkerPush();
                    setPushFeedback(res.message);
                  } finally {
                    setPushBusy(false);
                  }
                }}
                className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-700 text-slate-700 text-xs font-semibold whitespace-nowrap disabled:opacity-60"
              >
                Test Alert
              </button>
            </div>

            {pushFeedback && (
              <p className="text-[11px] text-teal-900 bg-teal-50 border border-teal-200 rounded-lg px-2.5 py-1.5">
                {pushFeedback}
              </p>
            )}
          </div>

          {/* Selected Notification / Linked Job Details Inspector */}
          <div
            data-testid="inbox-details-panel"
            className="p-4 border-b border-slate-200 bg-white space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-teal-800">
                {selectedNotification ? 'Selected Notification Details' : 'Active Task Details'}
              </span>
              {selectedNotification && (
                <span className="text-[11px] font-mono-tabular text-slate-500">
                  {formatAlertRelativeTime(selectedNotification.timestampMs)}
                </span>
              )}
            </div>

            {selectedNotification || selectedNotificationDetails ? (
              <div className="space-y-2.5">
                {selectedNotification && (
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                      <span className="px-2 py-0.5 rounded-md bg-teal-50 border border-teal-200 font-semibold text-teal-800">
                        {selectedNotification.badgeLabel}
                      </span>
                      {selectedNotification.unread && (
                        <span className="px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200 font-semibold text-amber-800">
                          Unread
                        </span>
                      )}
                    </div>
                    <h4 className="text-xs font-bold text-slate-900 leading-snug">
                      {selectedNotification.title}
                    </h4>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      {selectedNotification.body}
                    </p>
                  </div>
                )}

                {selectedNotificationDetails && (
                  <div className="p-3 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-2 text-[11px]">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <span className="block font-bold text-slate-900 truncate">
                          {selectedNotificationDetails.job.title}
                        </span>
                        <span className="text-slate-600">
                          {selectedNotificationDetails.serviceLabel} ·{' '}
                          {selectedNotificationDetails.statusLabel}
                        </span>
                      </div>
                      <span className="font-mono-tabular font-bold text-teal-800 shrink-0">
                        {selectedNotificationDetails.priceLabel}
                      </span>
                    </div>

                    <div className="space-y-1 text-slate-600">
                      <p className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-teal-700 shrink-0" />
                        <span className="truncate">{selectedNotificationDetails.locationLabel}</span>
                      </p>
                      <p className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-teal-700 shrink-0" />
                        <span className="truncate">{selectedNotificationDetails.scheduleLabel}</span>
                      </p>
                      <p className="flex items-center gap-1">
                        <UserCheck className="w-3 h-3 text-teal-700 shrink-0" />
                        <span className="truncate">
                          {selectedNotificationDetails.counterpartLabel}
                        </span>
                      </p>
                    </div>

                    {selectedNotificationDetails.checklistLabels.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-0.5">
                        {selectedNotificationDetails.checklistLabels.slice(0, 4).map((label) => (
                          <span
                            key={label}
                            className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] font-medium text-slate-700"
                          >
                            {label}
                          </span>
                        ))}
                        {selectedNotificationDetails.checklistLabels.length > 4 && (
                          <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] font-medium text-slate-500">
                            +{selectedNotificationDetails.checklistLabels.length - 4} more
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {selectedNotification && (
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleOpenNotification(selectedNotification)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-[11px] font-semibold whitespace-nowrap"
                    >
                      <span>
                        {selectedNotification.targetTab === 'inbox' &&
                        selectedNotification.conversationId
                          ? 'Open Chat'
                          : selectedNotification.targetTab === 'worker'
                            ? 'Open in Worker Mode'
                            : 'Open in Post Task'}
                      </span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                    {selectedNotification.unread && (
                      <button
                        type="button"
                        onClick={() => handleMarkItemRead(selectedNotification)}
                        className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-[11px] font-semibold text-slate-700 hover:border-teal-700"
                      >
                        Mark read
                      </button>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Select any notification below or open a linked job conversation to inspect pricing,
                neighborhood, schedule, and task checklist details here.
              </p>
            )}
          </div>

          <div className="flex-1 p-4 space-y-2.5 max-h-[380px] overflow-y-auto">
            {visibleNotificationItems.length === 0 ? (
              <div className="py-8 px-4 text-center space-y-2 bg-white border border-slate-200 rounded-xl">
                <Bell className="w-6 h-6 text-slate-400 mx-auto" />
                <p className="text-xs font-semibold text-slate-800">
                  {notificationFilter === 'unread'
                    ? 'No unread notifications'
                    : 'No job or bid notifications yet'}
                </p>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  New worker bids, accepted jobs, custom offers, and direct requests appear here in
                  real time.
                </p>
              </div>
            ) : (
              visibleNotificationItems.map((item) => {
                const isSelected = selectedNotification?.id === item.id;
                return (
                  <article
                    key={item.id}
                    className={`p-3 rounded-xl border transition-colors space-y-1.5 ${
                      isSelected
                        ? 'bg-teal-50/70 border-teal-700'
                        : item.unread
                          ? 'bg-amber-50/70 border-amber-300'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
                      <span className="font-semibold text-teal-800">{item.badgeLabel}</span>
                      {item.unread && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-amber-800">Unread</span>
                        </>
                      )}
                      {item.priceLabel && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-tabular font-semibold text-slate-800">
                            {item.priceLabel}
                          </span>
                        </>
                      )}
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">
                        {formatAlertRelativeTime(item.timestampMs)}
                      </span>
                    </div>

                    <div className="space-y-0.5">
                      <h4 className="text-xs font-bold text-slate-900 leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-slate-600 leading-relaxed line-clamp-2">
                        {item.body}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                      <button
                        type="button"
                        onClick={() => handleSelectNotification(item)}
                        className="text-[11px] font-semibold text-teal-800 hover:underline whitespace-nowrap"
                      >
                        {isSelected ? 'Viewing Details' : 'View Details'}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleOpenNotification(item)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-[11px] font-semibold whitespace-nowrap"
                      >
                        <span>
                          {item.targetTab === 'inbox' && item.conversationId
                            ? 'Open Chat'
                            : 'Open Job'}
                        </span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
