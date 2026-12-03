export type FaqCategory = 'all' | 'booking' | 'payment' | 'service';

export type FaqActionTarget = 'post_task' | 'worker_signup' | 'coverage_map' | 'contact';

export interface FaqActionLink {
  target: FaqActionTarget;
  labelEn: string;
  labelUr: string;
}

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'all'>;
  questionEn: string;
  answerEn: string;
  highlightsEn: string[];
  questionUr: string;
  answerUr: string;
  highlightsUr: string[];
  action?: FaqActionLink;
}

export const LANDING_FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-how-booking-works',
    category: 'booking',
    questionEn: 'How do I book a skilled worker on Kaam?',
    answerEn:
      'Click "Post a Task" or choose a trade such as Plumber, Carpenter, Electrician, AC Repair, Cleaner, or Other. Tick the exact checklist items you need done, enter your neighborhood and starting Rupee offer, and publish. Nearby registered workers immediately view your checklist and send live offers, or you can message a worker directly from the area map.',
    highlightsEn: [
      'Pick a core trade or select Other for specialized repairs',
      'Tick exact checklist items and attach optional photos or a voice note',
      'Compare live Rupee bids and arrival ETAs from nearby workers',
    ],
    questionUr: 'کام (Kaam) پر کسی ہنرمند کاریگر کو کیسے بک کیا جائے؟',
    answerUr:
      'پوسٹ ٹاسک پر کلک کریں یا اپنی سروس منتخب کریں، کام کی چیک لسٹ پر نشان لگائیں، اپنا علاقہ اور ابتدائی بجٹ روپے میں درج کریں اور درخواست شائع کریں۔ قریبی رجسٹرڈ کاریگر فوراً آپ کو آفر بھیجیں گے یا آپ نقشے سے براہ راست کسی کاریگر کو پیغام بھیج سکتے ہیں۔',
    highlightsUr: [
      'اپنی سروس منتخب کریں یا دیگر سروسز میں کسٹم کام درج کریں',
      'کام کی چیک لسٹ پر نشان لگائیں اور تصویر یا وائس نوٹ شامل کریں',
      'قریبی کاریگروں کی لائیو آفرز اور آمد کا وقت موازنہ کریں',
    ],
    action: {
      target: 'post_task',
      labelEn: 'Post a Task Now',
      labelUr: 'ابھی کام پوسٹ کریں',
    },
  },
  {
    id: 'faq-privacy-before-accept',
    category: 'booking',
    questionEn: 'Are my phone number and home address visible to everyone?',
    answerEn:
      'No. When you post a task, nearby workers only see your neighborhood/area name, checklist scope, and offered price. Your exact street address and contact phone number stay private and are unlocked only for the specific worker whose offer you accept.',
    highlightsEn: [
      'Public task listings only display your neighborhood and city name',
      'Phone number and exact house address stay in an isolated private record',
      'Only the single worker you accept receives arrival contact details',
    ],
    questionUr: 'کیا میرا فون نمبر اور گھر کا پتہ سب کو نظر آتا ہے؟',
    answerUr:
      'نہیں۔ کام پوسٹ کرتے وقت قریبی کاریگروں کو صرف آپ کا علاقہ، کام کی تفصیل اور پیش کردہ قیمت نظر آتی ہے۔ آپ کا مکمل پتہ اور فون نمبر صرف اسی کاریگر کو دکھایا جاتا ہے جس کی آفر آپ قبول کرتے ہیں۔',
    highlightsUr: [
      'عوامی فہرست میں صرف محلہ یا علاقے کا نام ظاہر ہوتا ہے',
      'فون نمبر اور گھر کا مکمل پتہ محفوظ پرائیویٹ ریکارڈ میں رہتا ہے',
      'صرف منظور شدہ کاریگر کو ہی رابطہ اور پتہ دکھایا جاتا ہے',
    ],
  },
  {
    id: 'faq-cnic-verification-arrival-pin',
    category: 'booking',
    questionEn: 'How do CNIC verification and the 4-digit arrival PIN keep visits safe?',
    answerEn:
      'Every household and skilled worker account requires name, phone, email, and CNIC Front & Back verification reviewed by Kaam safety staff. Once you accept a bid, a unique 4-digit arrival PIN is generated on your booking card—the worker enters this PIN at your doorstep to officially start work.',
    highlightsEn: [
      'Mandatory CNIC front and back checks reviewed in the Staff Moderation Console',
      '4-digit doorstep arrival PIN verifies the right technician before work starts',
      'Verified worker certification badges appear directly on public profiles',
    ],
    questionUr: 'شناختی کارڈ (CNIC) کی تصدیق اور 4 ہندسوں کا ارائیول پِن حفاظت کیسے یقینی بناتے ہیں؟',
    answerUr:
      'ہر صارف اور کاریگر اکاؤنٹ کے لیے نام، فون، ای میل اور شناختی کارڈ کے دونوں اطراف کی تصدیق لازمی ہے۔ آفر منظور ہونے پر آپ کے آرڈر کارڈ پر 4 ہندسوں کا خاص ارائیول پِن بنتا ہے جو کاریگر کام شروع کرنے سے پہلے دروازے پر درج کرتا ہے۔',
    highlightsUr: [
      'سیفٹی ٹیم کی جانب سے شناختی کارڈ کی لازمی جانچ پڑتال',
      'کام شروع کرنے سے پہلے دروازے پر 4 ہندسوں کے پِن کی تصدیق',
      'تصدیق شدہ کاریگر بیجز براہ راست پروفائل پر نظر آتے ہیں',
    ],
  },
  {
    id: 'faq-worker-registration-kyc',
    category: 'booking',
    questionEn: 'How can skilled workers join Kaam and receive local job alerts?',
    answerEn:
      'Create an account via "Join as a Skilled Worker", select your trades, set your base rate and neighborhood coverage, and switch Worker Mode Online. You receive real-time push alerts (FCM) whenever matching tasks or direct Inbox requests arrive in your city area.',
    highlightsEn: [
      'Publish your trade specialties, experience years, and starting Rupee rate',
      'Toggle Online / Offline availability and opt-in live GPS sharing anytime',
      'Get real-time FCM alerts for new area jobs and direct Inbox offers',
    ],
    questionUr: 'ہنرمند کاریگر کام (Kaam) میں کیسے شامل ہو سکتے ہیں اور قریبی کام کے الرٹس کیسے پائیں؟',
    answerUr:
      '"بطور کاریگر شامل ہوں" کے ذریعے اکاؤنٹ بنائیں، اپنا ہنر، بنیادی ریٹ اور علاقہ منتخب کریں اور ورکر موڈ آن لائن کریں۔ آپ کے علاقے میں نیا کام پوسٹ ہوتے ہی یا ان باکس میں آفر آنے پر آپ کو فوری الرٹ ملتا ہے۔',
    highlightsUr: [
      'اپنے ہنر، تجربے اور بنیادی ریٹ کے ساتھ مکمل پروفائل شائع کریں',
      'کسی بھی وقت آن لائن یا آف لائن ہونے اور لائیو لوکیشن شیئر کرنے کا اختیار',
      'اپنے شہر اور علاقے کے نئے کاموں کے فوری نوٹیفکیشن حاصل کریں',
    ],
    action: {
      target: 'worker_signup',
      labelEn: 'Register as a Worker',
      labelUr: 'بطور کاریگر رجسٹر ہوں',
    },
  },
  {
    id: 'faq-naming-your-price',
    category: 'payment',
    questionEn: 'How does naming my price and paying work?',
    answerEn:
      'You set the initial offer in Rupees based on the typical range shown for your trade. Workers can accept your price, submit a counter-bid with their ETA, or agree on a Custom Offer in your Inbox if additional materials or repairs are needed. You only pay the agreed Rupee amount directly once the work is completed to your satisfaction—with zero hidden platform fees.',
    highlightsEn: [
      'See typical Rupee ranges per trade before posting your starting budget',
      'Compare bids side-by-side by proposed price, arrival ETA, and star rating',
      'Pay the agreed Rupee total directly via Cash, JazzCash, Easypaisa, or Bank Transfer',
    ],
    questionUr: 'اپنی قیمت طے کرنے اور ادائیگی کا طریقہ کار کیا ہے؟',
    answerUr:
      'آپ اپنی سروس کے مطابق روپے میں ابتدائی قیمت مقرر کرتے ہیں۔ کاریگر آپ کی قیمت قبول کر سکتے ہیں یا ان باکس میں کسٹم آفر کے ذریعے حتمی قیمت طے کر سکتے ہیں۔ کام مکمل ہونے پر آپ طے شدہ رقم براہ راست ادا کرتے ہیں—کوئی پوشیدہ فیس نہیں۔',
    highlightsUr: [
      'بجٹ لکھنے سے پہلے ہر سروس کی عام قیمتوں کا اندازہ دیکھیں',
      'آفرز کو قیمت، آمد کے وقت اور ریٹنگ کے مطابق موازنہ کریں',
      'کیش، جیز کیش، ایزی پیسہ یا بینک ٹرانسفر کے ذریعے براہ راست ادائیگی کریں',
    ],
  },
  {
    id: 'faq-zero-commission-earnings',
    category: 'payment',
    questionEn: 'Are there any middleman markups or platform commission fees?',
    answerEn:
      'No. Kaam charges 0% platform commission—100% of the agreed Rupee amount goes directly from the customer to the worker. Once finished, both parties confirm completion and a clean digital receipt is generated with full Completed Works & Earnings records.',
    highlightsEn: [
      '0% commission and zero middleman markups on every job',
      'Downloadable digital job receipt showing agreed tasks and payment method',
      'Workers track real monthly and lifetime paid earnings in their profile',
    ],
    questionUr: 'کیا کام (Kaam) پر کوئی ایجنٹ کمیشن یا پلیٹ فارم فیس کٹتی ہے؟',
    answerUr:
      'نہیں۔ کام پر پلیٹ فارم کمیشن صفر فیصد ہے—طے شدہ پوری رقم صارف براہ راست کاریگر کو ادا کرتا ہے۔ کام مکمل ہونے پر دونوں فریق تصدیق کرتے ہیں اور مکمل کام و آمدنی کے ریکارڈ کے ساتھ ڈیجیٹل رسید تیار ہو جاتی ہے۔',
    highlightsUr: [
      'ہر کام پر صفر فیصد کمیشن اور کوئی ایجنٹ منافع نہیں',
      'مکمل شدہ کاموں اور ادائیگی کے طریقے کی واضح ڈیجیٹل رسید',
      'کاریگر اپنے پروفائل میں ماہانہ اور مجموعی آمدنی کا ریکارڈ دیکھ سکتے ہیں',
    ],
  },
  {
    id: 'faq-materials-and-scope',
    category: 'payment',
    questionEn: 'What if the work needs extra spare parts or takes longer than expected?',
    answerEn:
      'If the worker inspects the job and identifies required spare parts or extra scope, both of you can agree on an updated Custom Offer inside Inbox with the revised Rupee total before any extra work begins—so there are never surprise charges at the door.',
    highlightsEn: [
      'Workers explain spare part or material needs before buying anything',
      'Send or accept a revised Custom Offer in Inbox with updated scope and price',
      'Extra work starts only after both client and worker confirm the offer',
    ],
    questionUr: 'اگر کام کے دوران اضافی پرزوں یا زیادہ وقت کی ضرورت ہو تو کیا ہوگا؟',
    answerUr:
      'اگر معائنے کے بعد اضافی پرزوں یا کام کی ضرورت ہو تو آپ اور کاریگر اضافی کام شروع کرنے سے پہلے ان باکس میں نئی کسٹم آفر پر اتفاق کر سکتے ہیں تاکہ بعد میں کوئی غیر متوقع خرچ نہ ہو۔',
    highlightsUr: [
      'خریداری سے پہلے اضافی پرزوں کی قیمت صارف کے سامنے واضح کی جاتی ہے',
      'ان باکس میں نظرثانی شدہ کسٹم آفر کے ذریعے نئی قیمت طے کی جاتی ہے',
      'دونوں فریقوں کی منظوری کے بغیر کوئی اضافی کام شروع نہیں ہوتا',
    ],
  },
  {
    id: 'faq-live-tracking-progress',
    category: 'service',
    questionEn: 'How do I track the worker and service progress once booked?',
    answerEn:
      'After accepting an offer, your order moves through four clear stages: Pending, Accepted, In Progress, and Completed. You can view the worker’s distance and location on the live neighborhood map, message them anytime in Inbox, and verify each checklist item before marking the job complete.',
    highlightsEn: [
      'Real-time status tracker: Pending -> Accepted -> In Progress -> Completed',
      'Live neighborhood Google Map showing active route, distance (km), and ETA',
      'Instant notifications when a worker accepts or starts traveling to you',
    ],
    questionUr: 'بکنگ کے بعد کاریگر اور کام کی پیشرفت کو کیسے ٹریک کیا جائے؟',
    answerUr:
      'آفر قبول کرنے کے بعد آپ کا آرڈر واضح مراحل (زیرِ التواء، منظور شدہ، کام جاری، مکمل) سے گزرتا ہے۔ آپ لائیو نقشے پر کاریگر کا فاصلہ دیکھ سکتے ہیں، ان باکس میں بات کر سکتے ہیں اور کام مکمل ہونے کی تصدیق کر سکتے ہیں۔',
    highlightsUr: [
      'چار واضح مراحل: زیرِ التواء، منظور شدہ، کام جاری، مکمل',
      'لائیو نقشے پر کاریگر کا راستہ، فاصلہ اور آمد کا اندازاً وقت',
      'کاریگر کے قبول کرنے یا روانہ ہونے پر فوری اطلاع',
    ],
    action: {
      target: 'coverage_map',
      labelEn: 'Explore Coverage Map',
      labelUr: 'علاقائی نقشہ دیکھیں',
    },
  },
  {
    id: 'faq-inbox-photos-voice',
    category: 'service',
    questionEn: 'Can I send repair photos or voice notes to the worker in Inbox?',
    answerEn:
      'Yes. Inside the direct Inbox conversation stream, households and workers can exchange text messages, attach repair/site photos, send quick voice notes, and agree on structured Custom Offers—making explanations easy in English or Urdu.',
    highlightsEn: [
      'Real-time conversation threads between client and assigned/messaged worker',
      'Share quick site photos and audio voice notes for clearer estimates',
      'Keep every agreed price change documented inside the same thread',
    ],
    questionUr: 'کیا میں ان باکس میں مرمت کی تصاویر یا وائس نوٹ بھیج سکتا ہوں؟',
    answerUr:
      'جی ہاں۔ ان باکس چیٹ میں صارفین اور کاریگر تحریری پیغامات کے ساتھ کام کی تصاویر اور وائس نوٹس شیئر کر سکتے ہیں اور کسٹم آفر پر بات کر سکتے ہیں تاکہ کام سمجھانا آسان ہو۔',
    highlightsUr: [
      'صارف اور کاریگر کے درمیان فوری لائیو چیٹ سہولت',
      'درست تخمینے کے لیے کام کی تصاویر اور وائس نوٹس بھیجنے کا آپشن',
      'قیمت اور کام کی تمام تبدیلیاں ایک ہی چیٹ میں محفوظ رہتی ہیں',
    ],
  },
  {
    id: 'faq-custom-service-cancel',
    category: 'service',
    questionEn: 'Can I book a custom task, cancel a request, or report an issue?',
    answerEn:
      'Yes. Choose "Other" in the task builder to pick additional trades like Solar Technician, Appliance Repair, or Car Detailing—or type any custom service name. If your plans change, cancel any pending request before work starts, leave a verified star review after completion, or message Kaam Safety Staff anytime via Contact Us.',
    highlightsEn: [
      'Book 8+ specialized presets or any custom service name under Other',
      'Cancel any open request before work begins with one click',
      'Leave verified 1–5 star ratings or escalate disputes directly to Kaam staff',
    ],
    questionUr: 'کیا میں کسٹم کام بک کر سکتا ہوں، درخواست منسوخ کر سکتا ہوں یا شکایت درج کروا سکتا ہوں؟',
    answerUr:
      'جی ہاں۔ "دیگر خدمات" میں سولر ٹیکنیشن، اپلائنس ریپیئر یا کوئی بھی کسٹم سروس درج کریں۔ کام شروع ہونے سے پہلے آپ زیرِ التواء درخواست منسوخ کر سکتے ہیں، کام کے بعد ریویو دے سکتے ہیں یا کسی مسئلے کی صورت میں رابطہ صفحے سے سیفٹی ٹیم کو شکایت بھیج سکتے ہیں۔',
    highlightsUr: [
      'دیگر خدمات کے تحت 8 سے زائد مخصوص یا کوئی بھی کسٹم کام شامل کریں',
      'کام شروع ہونے سے پہلے کسی بھی وقت درخواست منسوخ کریں',
      'تکمیل کے بعد 1 سے 5 اسٹار ریویو دیں یا سیفٹی ٹیم سے براہ راست رابطہ کریں',
    ],
    action: {
      target: 'contact',
      labelEn: 'Contact Support & Safety',
      labelUr: 'سپورٹ اور سیفٹی سے رابطہ',
    },
  },
];
