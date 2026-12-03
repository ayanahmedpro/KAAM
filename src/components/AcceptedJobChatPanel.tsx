import { AlertCircle, CheckCircle2, ChevronDown, ChevronUp, ExternalLink, MessageSquare, Send } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  getOrCreateConversation,
  sendInboxArrivalUpdate,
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
} from '../types/kaam';
import { canChatOnAcceptedJob, formatCurrencyRs } from '../utils/kaamLogic';
import { ChatMediaToolbar } from './ChatMediaToolbar';
import { InboxMessageBubble } from './InboxMessageBubble';

interface AcceptedJobChatPanelProps {
  job: ServiceJob;
  currentUserId: string;
  currentUserName: string;
  emailVerified: boolean;
  defaultOpen?: boolean;
  onOpenFullInbox?: (job: ServiceJob) => void;
}

export function AcceptedJobChatPanel({
  job,
  currentUserId,
  currentUserName,
  emailVerified,
  defaultOpen = false,
  onOpenFullInbox,
}: AcceptedJobChatPanelProps) {
  const [expanded, setExpanded] = useState(defaultOpen);
  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<InboxMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const isEligible = canChatOnAcceptedJob(job, currentUserId);
  const isCustomer = currentUserId === job.customerId;
  const partnerName = isCustomer
    ? job.assignedWorkerName || 'Assigned Worker'
    : job.customerName || 'Customer';
  const partnerRoleLabel = isCustomer ? 'Skilled Worker' : 'Customer';

  useEffect(() => {
    if (!expanded || !isEligible || !job.assignedWorkerId) return;

    let cancelled = false;
    let unsubMessages: (() => void) | null = null;

    const connectChat = async () => {
      setLoading(true);
      setError('');
      try {
        const conv = await getOrCreateConversation({
          clientId: job.customerId,
          clientName: job.customerName || 'Customer',
          worker: {
            uid: job.assignedWorkerId,
            displayName: job.assignedWorkerName || 'Skilled Worker',
            workerTitle: '',
          },
        });
        if (cancelled) return;
        setConversation(conv);
        unsubMessages = subscribeConversationMessages(
          conv,
          currentUserId,
          (list) => {
            if (!cancelled) {
              setMessages(list);
              setLoading(false);
            }
          },
          (err) => {
            if (!cancelled) {
              setError(err.message || 'Unable to sync real-time messages.');
              setLoading(false);
            }
          }
        );
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Verify your email to open real-time chat with your partner.'
          );
          setLoading(false);
        }
      }
    };

    void connectChat();

    return () => {
      cancelled = true;
      if (unsubMessages) unsubMessages();
    };
  }, [
    expanded,
    isEligible,
    job.customerId,
    job.customerName,
    job.assignedWorkerId,
    job.assignedWorkerName,
    currentUserId,
  ]);

  useEffect(() => {
    if (!expanded || !scrollContainerRef.current) return;
    scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
  }, [expanded, messages.length]);

  if (!isEligible) return null;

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

  const handleSendVoiceNote = async (dataUrl: string, durationSec: number) => {
    if (!dataUrl || !conversation) return;
    if (!emailVerified) {
      setError('Please verify your email address before sending voice notes.');
      return;
    }
    setError('');
    setSending(true);
    try {
      const transcript = await requestVoiceTranscript(dataUrl);
      await sendInboxVoiceMessage({
        conversation,
        senderId: currentUserId,
        senderName: currentUserName || 'Kaam Member',
        voiceDataUrl: dataUrl,
        voiceDurationSec: durationSec,
        voiceTranscript: transcript || undefined,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Voice note could not be sent.');
    } finally {
      setSending(false);
    }
  };

  const handleTranscribeVoiceMessage = async (msg: InboxMessage) => {
    if (!conversation || !msg.voiceDataUrl) return;
    setError('');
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
        conversationId: conversation.id,
        messageId: msg.id,
        voiceTranscript: json.transcript,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Voice note transcription failed.');
    }
  };

  const handleSendPhoto = async (params: {
    photoDataUrl: string;
    photoTag: RepairPhotoTag;
    caption: string;
  }) => {
    if (!conversation) return;
    if (!emailVerified) {
      setError('Please verify your email address before sending repair photos.');
      return;
    }
    setError('');
    setSending(true);
    try {
      await sendInboxPhotoMessage({
        conversation,
        senderId: currentUserId,
        senderName: currentUserName || 'Kaam Member',
        photoDataUrl: params.photoDataUrl,
        photoTag: params.photoTag,
        caption: params.caption,
      });
    } finally {
      setSending(false);
    }
  };

  const handleSendArrivalUpdate = async (params: {
    status: ArrivalCoordinationStatus;
    timeLabel: string;
    etaMinutes: number;
    note: string;
  }) => {
    if (!conversation) return;
    if (!emailVerified) {
      setError('Please verify your email address before sharing arrival updates.');
      return;
    }
    setError('');
    setSending(true);
    try {
      await sendInboxArrivalUpdate({
        conversation,
        senderId: currentUserId,
        senderName: currentUserName || 'Kaam Member',
        status: params.status,
        timeLabel: params.timeLabel,
        etaMinutes: params.etaMinutes,
        note: params.note,
      });
    } finally {
      setSending(false);
    }
  };

  const handleSendQuickReply = async (text: string) => {
    const clean = text.trim();
    if (!clean || !conversation) return;
    if (!emailVerified) {
      setError('Please verify your email address before sending chat messages.');
      return;
    }
    setError('');
    setSending(true);
    try {
      await sendInboxTextMessage({
        conversation,
        senderId: currentUserId,
        senderName: currentUserName || 'Kaam Member',
        text: clean,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Quick reply could not be sent.');
    } finally {
      setSending(false);
    }
  };

  const handleSend = async (e: FormEvent) => {
    e.preventDefault();
    const clean = draft.trim();
    if (!clean || !conversation) return;
    if (!emailVerified) {
      setError('Please verify your email address before sending chat messages.');
      return;
    }

    setError('');
    setSending(true);
    try {
      setDraft('');
      await sendInboxTextMessage({
        conversation,
        senderId: currentUserId,
        senderName: currentUserName || 'Kaam Member',
        text: clean,
      });
    } catch (err) {
      setDraft(clean);
      setError(err instanceof Error ? err.message : 'Message could not be sent.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mt-3 pt-3 border-t border-slate-200 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
            expanded
              ? 'bg-teal-700 text-white border-teal-700'
              : 'bg-teal-50 text-teal-800 border-teal-200 hover:bg-teal-100'
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5 shrink-0" />
          <span>
            Live Chat with {partnerName}
            {messages.length > 0 ? ` (${messages.length})` : ''}
          </span>
          {expanded ? (
            <ChevronUp className="w-3.5 h-3.5 shrink-0" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 shrink-0" />
          )}
        </button>

        {onOpenFullInbox && (
          <button
            type="button"
            onClick={() => onOpenFullInbox(job)}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-800 hover:underline whitespace-nowrap shrink-0"
          >
            <span>Open in Full Inbox</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        )}
      </div>

      {expanded && (
        <div className="rounded-xl border border-slate-200 bg-[#FAFAF9] overflow-hidden">
          <div className="px-3.5 py-2.5 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs">
              <span className="font-bold text-slate-900">{partnerName}</span>
              <span className="text-slate-500">· {partnerRoleLabel}</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-teal-50 border border-teal-200 text-[10px] font-semibold text-teal-800">
                <CheckCircle2 className="w-3 h-3 text-teal-700 shrink-0" aria-hidden="true" />
                Live Sync
              </span>
            </div>
            <span className="text-[11px] font-semibold text-teal-800">
              {formatCurrencyRs(job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice)}
            </span>
          </div>

          {error && (
            <div
              role="alert"
              className="mx-3 mt-2.5 p-2 rounded-lg bg-rose-50 border border-rose-200 text-[11px] text-rose-800 flex items-start gap-1.5"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div
            ref={scrollContainerRef}
            className="p-3.5 space-y-2.5 max-h-72 overflow-y-auto"
          >
            {loading ? (
              <p className="text-xs text-slate-500 py-4 text-center">
                Connecting to real-time Firestore chat...
              </p>
            ) : messages.length === 0 ? (
              <p className="text-xs text-slate-500 py-4 text-center">
                Chat is active! Discuss repair details, share photos, or coordinate your arrival time.
              </p>
            ) : (
              messages.map((msg) => (
                <InboxMessageBubble
                  key={msg.id}
                  message={msg}
                  isMine={msg.senderId === currentUserId}
                  compact
                  onTranscribeVoice={handleTranscribeVoiceMessage}
                />
              ))
            )}
          </div>

          <div className="p-3 bg-white border-t border-slate-200 space-y-2.5">
            <form onSubmit={handleSend} className="flex items-center gap-2">
              <input
                type="text"
                maxLength={800}
                aria-label={`Message ${partnerName}`}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={`Message ${partnerName} about timing, tools, or repair details...`}
                className="flex-1 px-3 py-2 text-xs bg-[#FAFAF9] border border-slate-300 rounded-lg focus:outline-none focus:border-teal-700"
              />
              <button
                type="submit"
                disabled={sending || !draft.trim() || !conversation}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{sending ? 'Sending' : 'Send'}</span>
              </button>
            </form>
            {conversation && (
              <ChatMediaToolbar
                role={isCustomer ? 'customer' : 'worker'}
                compact
                disabled={!emailVerified || !conversation}
                sending={sending}
                onSelectQuickPrompt={(txt) => setDraft(txt)}
                onSendQuickReply={handleSendQuickReply}
                onSendVoiceNote={handleSendVoiceNote}
                onSendPhoto={handleSendPhoto}
                onSendArrivalUpdate={handleSendArrivalUpdate}
                onError={setError}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
