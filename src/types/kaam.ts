export type ServiceTradeId =
  | 'plumber'
  | 'carpenter'
  | 'cleaner'
  | 'ironer'
  | 'electrician'
  | 'painter'
  | 'ac_repair'
  | 'handyman'
  | 'other';

export type AppLanguage = 'en' | 'ur';
export type AccountType = 'customer' | 'worker' | 'both';
export type JobUrgency = 'now' | 'today' | 'scheduled';
export type JobStatus = 'open' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';
export type PaymentStatus = 'unpaid' | 'paid';
export type OfferStatus = 'pending' | 'accepted' | 'declined' | 'withdrawn';
export type InboxMessageKind =
  | 'text'
  | 'custom_offer'
  | 'voice_note'
  | 'photo'
  | 'arrival_update';
export type RepairPhotoTag =
  | 'issue_closeup'
  | 'before_repair'
  | 'in_progress'
  | 'after_repair'
  | 'parts_needed';
export type ArrivalCoordinationStatus =
  | 'proposing_time'
  | 'on_the_way'
  | 'arrived'
  | 'rescheduled';
export type InboxOfferStatus = 'none' | 'pending' | 'active' | 'declined';
export type UserVerificationStatus = 'pending' | 'approved' | 'rejected';
export type WorkerVerificationBadgeStatus = 'unverified' | 'pending' | 'verified' | 'rejected';
export type WorkerCredentialDocType =
  | 'cnic_id'
  | 'trade_certificate'
  | 'diploma'
  | 'license'
  | 'experience_letter';
export type JobTimeWindow = 'morning' | 'afternoon' | 'evening' | 'night';
export type JobRecurrence = 'once' | 'weekly' | 'biweekly' | 'monthly';
export type PaymentMethod = 'cash' | 'jazzcash' | 'easypaisa' | 'bank_transfer';
export type StaffRole = 'admin' | 'moderator';
export type DisputeCategory =
  | 'pricing_dispute'
  | 'no_show'
  | 'work_quality'
  | 'safety_conduct'
  | 'payment_issue'
  | 'other';
export type DisputeStatus = 'open' | 'investigating' | 'resolved' | 'dismissed';

export type CancellationReasonCode =
  | 'worker_delayed'
  | 'found_elsewhere'
  | 'price_changed'
  | 'schedule_changed'
  | 'customer_unresponsive'
  | 'safety_concern'
  | 'other';

export interface TrustedContact {
  id: string;
  name: string;
  phone: string;
  relation: string;
}

export interface SavedPlace {
  id: string;
  label: string;
  city: string;
  area: string;
  address: string;
  lat?: number;
  lng?: number;
}

export interface LatLngLiteral {
  lat: number;
  lng: number;
}

export interface ServiceDefinition {
  id: ServiceTradeId;
  nameEn: string;
  nameUr: string;
  tagline: string;
  taglineUr?: string;
  typicalRangeLabel: string;
  suggestedStartPrice: number;
  quickTasks: string[];
  imageUrl?: string;
}

export interface OtherPresetService {
  name: string;
  nameUr: string;
  suggestedStartPrice: number;
  quickTasks: string[];
}

export interface UserAccount {
  uid: string;
  displayName: string;
  email: string;
  phone: string;
  defaultArea: string;
  address: string;
  accountType: AccountType;
  cnicSubmitted?: boolean;
  verificationStatus?: UserVerificationStatus;
  verificationNotes?: string;
  verifiedBy?: string;
  verifiedAt?: unknown;
  favoriteWorkerIds?: string[];
  trustedContacts?: TrustedContact[];
  savedPlaces?: SavedPlace[];
  referralCode?: string;
  referredByCode?: string;
  referralCreditPkr?: number;
  referralCount?: number;
  acceptedTermsAt: unknown;
  createdAt: unknown;
  updatedAt: unknown;
}

export interface ReferralCodeRecord {
  code: string;
  uid: string;
  displayName: string;
  createdAt: unknown;
}

export interface ReferralClaim {
  referredUid: string;
  referredName: string;
  referrerUid: string;
  code: string;
  bonusPkr: number;
  status: 'credited';
  createdAt: unknown;
}

export interface StaffMember {
  uid: string;
  email: string;
  displayName: string;
  role: StaffRole;
  active: boolean;
  addedBy: string;
  createdAt: unknown;
  updatedAt: unknown;
}

export interface DisputeReport {
  id: string;
  jobId: string;
  jobTitle: string;
  reporterId: string;
  reporterName: string;
  reporterRole: 'customer' | 'worker';
  reportedUserId: string;
  reportedUserName: string;
  category: DisputeCategory;
  description: string;
  status: DisputeStatus;
  resolutionNote: string;
  resolvedBy: string;
  createdAt: unknown;
  updatedAt: unknown;
  resolvedAt?: unknown;
}

export interface UserKycDocument {
  uid: string;
  cnicFrontDataUrl: string;
  cnicBackDataUrl: string;
  submittedAt: unknown;
  updatedAt: unknown;
}

export interface WorkerCredentialItem {
  id: string;
  docType: WorkerCredentialDocType;
  title: string;
  issuer: string;
  imageDataUrl: string;
}

export interface WorkerCredentialsRecord {
  uid: string;
  docs: WorkerCredentialItem[];
  status: WorkerVerificationBadgeStatus;
  reviewNote: string;
  reviewedBy: string;
  submittedAt: unknown;
  updatedAt: unknown;
}

export type PushPermissionState = 'default' | 'granted' | 'denied';

export interface WorkerFcmRegistration {
  uid: string;
  token: string;
  permission: PushPermissionState;
  pushEnabled: boolean;
  subscribedTrades: ServiceTradeId[];
  roleMode?: AccountType;
  subscribedCity?: string;
  subscribedArea?: string;
  userAgent: string;
  updatedAt: unknown;
}

export type WorkerNotificationKind =
  | 'new_job_match'
  | 'direct_job_request'
  | 'inbox_offer'
  | 'bid_accepted'
  | 'worker_accepted_task'
  | 'worker_offer_received'
  | 'worker_started_task';

export type PushNotificationKind = WorkerNotificationKind;

export interface WorkerNotificationRecord {
  id: string;
  uid: string;
  kind: WorkerNotificationKind;
  title: string;
  body: string;
  jobId: string;
  conversationId: string;
  read: boolean;
  createdAt: unknown;
  updatedAt: unknown;
}

export interface WorkerProfile {
  uid: string;
  displayName: string;
  workerTitle: string;
  photoUrl: string;
  primaryTrade: ServiceTradeId;
  trades: ServiceTradeId[];
  city: string;
  area: string;
  lat?: number;
  lng?: number;
  locationName?: string;
  baseRate: number;
  experienceYears: number;
  bio: string;
  isAvailable: boolean;
  isVerified?: boolean;
  verificationBadgeStatus?: WorkerVerificationBadgeStatus;
  certificationTitle?: string;
  verificationDocCount?: number;
  verificationFeedback?: string;
  verifiedBy?: string;
  verifiedAt?: unknown;
  completedJobsCount?: number;
  cancelledJobsCount?: number;
  createdAt: unknown;
  updatedAt: unknown;
}

export interface WorkerLiveLocation {
  lat: number;
  lng: number;
  accuracyMeters?: number;
  heading?: number;
  speedKmh?: number;
  updatedAtMs: number;
}

export interface ServiceJob {
  id: string;
  customerId: string;
  customerName: string;
  serviceType: ServiceTradeId;
  customServiceName: string;
  title: string;
  scopeItems: string[];
  description: string;
  city: string;
  area: string;
  lat?: number;
  lng?: number;
  locationName?: string;
  workerLiveLocation?: WorkerLiveLocation;
  urgency: JobUrgency;
  scheduledFor: string;
  offeredPrice: number;
  status: JobStatus;
  paymentStatus: PaymentStatus;
  assignedWorkerId: string;
  assignedWorkerName: string;
  agreedPrice: number;
  preferredWorkerId: string;
  sourceConversationId?: string;
  sourceOfferId?: string;
  siteAccessConfirmed?: boolean;
  equipmentReadyConfirmed?: boolean;
  readinessNote?: string;
  issuePhotoDataUrls?: string[];
  completionPhotoDataUrls?: string[];
  voiceNoteDataUrl?: string;
  voiceNoteDurationSec?: number;
  timeWindow?: JobTimeWindow;
  recurrence?: JobRecurrence;
  verifiedArrivalPin?: string;
  paymentMethod?: PaymentMethod;
  paymentReference?: string;
  boostCount?: number;
  cancellationReason?: CancellationReasonCode;
  cancellationNote?: string;
  cancelledByRole?: 'customer' | 'worker';
  photoVerificationVerdict?: 'looks_completed' | 'unclear' | 'doesnt_match';
  photoVerificationSummary?: string;
  photoVerificationAtMs?: number;
  createdAt: unknown;
  updatedAt: unknown;
}

export interface JobArrivalPin {
  customerId: string;
  assignedWorkerId: string;
  pin: string;
  createdAt: unknown;
  updatedAt: unknown;
}

export interface JobContact {
  customerId: string;
  address: string;
  phone: string;
  notes: string;
  updatedAt: unknown;
}

export interface WorkerOffer {
  workerId: string;
  workerName: string;
  workerTrade: ServiceTradeId;
  jobId: string;
  customerId: string;
  proposedPrice: number;
  etaMinutes: number;
  note: string;
  status: OfferStatus;
  expiresAtMs?: number;
  createdAt: unknown;
  updatedAt: unknown;
}

export interface JobReview {
  jobId: string;
  workerId: string;
  customerId: string;
  customerName: string;
  serviceType: ServiceTradeId;
  rating: number;
  comment: string;
  behaviorRating?: number;
  behaviorComment?: string;
  isPublic: boolean;
  createdAt: unknown;
}

export interface Conversation {
  id: string;
  clientId: string;
  clientName: string;
  workerId: string;
  workerName: string;
  workerTitle: string;
  participantIds: string[];
  lastMessageText: string;
  lastSenderId: string;
  lastMessageAt: unknown;
  createdAt: unknown;
  updatedAt: unknown;
}

export interface InboxMessage {
  id: string;
  conversationId: string;
  clientId: string;
  workerId: string;
  senderId: string;
  senderName: string;
  kind: InboxMessageKind;
  text: string;
  offerServiceType: ServiceTradeId;
  offerCustomServiceName: string;
  offerWorkTitle: string;
  offerWorkDetails: string;
  offerPrice: number;
  offerCity: string;
  offerArea: string;
  clientAccepted: boolean;
  workerAccepted: boolean;
  offerStatus: InboxOfferStatus;
  linkedJobId: string;
  voiceDataUrl?: string;
  voiceDurationSec?: number;
  voiceTranscript?: string;
  photoDataUrl?: string;
  photoTag?: RepairPhotoTag;
  arrivalStatus?: ArrivalCoordinationStatus;
  arrivalTimeLabel?: string;
  arrivalEtaMinutes?: number;
  createdAt: unknown;
  updatedAt: unknown;
}

export interface MarketplaceSearchEntry {
  id: string;
  label: string;
  serviceType?: ServiceTradeId;
  city?: string;
  area?: string;
  keyword?: string;
  savedAt: number;
}

export type ContactMessageCategory =
  | 'complaint'
  | 'safety_report'
  | 'account_support'
  | 'general_inquiry'
  | 'feedback';

export type ContactMessageStatus = 'new' | 'in_review' | 'resolved';

export interface ContactMessage {
  id: string;
  senderUid: string;
  senderName: string;
  senderEmail: string;
  senderPhone: string;
  category: ContactMessageCategory;
  subject: string;
  message: string;
  status: ContactMessageStatus;
  adminNote: string;
  handledBy: string;
  createdAt: unknown;
  updatedAt: unknown;
  resolvedAt?: unknown;
}

export type OccasionThemeId =
  | 'simple'
  | 'christmas'
  | 'iqbal_day'
  | 'quaid_day'
  | 'basant'
  | 'eid'
  | 'independence_day';

export interface SiteThemeConfig {
  occasionTheme: OccasionThemeId;
  customNote: string;
  updatedBy: string;
  updatedAt: unknown;
}

